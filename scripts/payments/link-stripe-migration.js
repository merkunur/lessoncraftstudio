#!/usr/bin/env node
/**
 * link-stripe-migration.js — ties the subscribers Lemon Squeezy moves to Stripe (Migration Toolkit, Dec 2026) to
 * their accounts. Runs ON THE SERVER (needs DATABASE_URL + LCS_STRIPE_SECRET_KEY, the website's restricted key:
 * Customers + Subscriptions read are enough). Dry run by default; --apply writes.
 *
 *   node scripts/payments/link-stripe-migration.js customers [--apply]
 *       Before the subscriptions move (≈16 Dec): User.stripeCustomerId for every account whose LS subscription has a
 *       migrated Stripe customer, so the webhook links each migrated subscription by customer id, not by e-mail
 *       (a buyer may have paid with another address than the account's).
 *   node scripts/payments/link-stripe-migration.js subscriptions [--apply]
 *       After they move: any account with a Stripe customer but no stripeSubscriptionId gets its migrated
 *       subscription written onto its row (what the webhook would have done), and every LS subscriber still
 *       unlinked is listed.
 *
 * The link (measured 2026-12-03): the Toolkit stores the Lemon Squeezy USER number on each Stripe customer as
 * metadata.user_id. That number is not LS's customer_id; it sits in the signed links of every LS subscription
 * event we stored (…&user=<n>&signature=…), next to the subscription id (data.id). So:
 *   our Subscription.lsSubscriptionId → ls_webhook_events (data.id) → user=<n> → Stripe customer metadata.user_id.
 * Prints ids and counts only, never e-mails or names.
 */
const path = require('path');
const { PrismaClient } = require(path.resolve(__dirname, '..', '..', 'frontend', 'node_modules', '@prisma', 'client'));

const KEY = process.env.LCS_STRIPE_SECRET_KEY;
const PRODUCTS = String(process.env.LCS_STRIPE_PRODUCT_IDS || '').split(',').map((s) => s.trim()).filter(Boolean);
const API_VERSION = '2025-03-31.basil';
const [phase] = process.argv.slice(2);
const APPLY = process.argv.includes('--apply');

async function stripeGet(p, params = {}) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`https://api.stripe.com${p}${qs ? `?${qs}` : ''}`, {
    headers: { Authorization: `Bearer ${KEY}`, 'Stripe-Version': API_VERSION },
  });
  const json = await res.json().catch(() => null);
  if (!res.ok) throw new Error(`GET ${p} → HTTP ${res.status}: ${json?.error?.message || ''}`);
  return json;
}

async function listAll(p, params = {}) {
  const out = [];
  let after;
  for (;;) {
    const page = await stripeGet(p, { limit: '100', ...params, ...(after ? { starting_after: after } : {}) });
    out.push(...page.data);
    if (!page.has_more || !page.data.length) return out;
    after = page.data[page.data.length - 1].id;
  }
}

/** lsSubscriptionId → LS user number, from the stored LS subscription events. */
async function lsUserBySubscription(prisma) {
  const rows = await prisma.$queryRaw`
    select distinct payload->'data'->>'id' as ls_sub, substring(payload::text from '[?&]user=([0-9]+)') as ls_user
    from ls_webhook_events
    where event_type like 'subscription_%' and event_type not like 'subscription_payment%'`;
  const map = new Map();
  for (const r of rows) if (r.ls_sub && r.ls_user) map.set(String(r.ls_sub), String(r.ls_user));
  return map;
}

function periodEnd(sub) {
  const v = sub?.items?.data?.[0]?.current_period_end ?? sub?.current_period_end;
  return typeof v === 'number' ? new Date(v * 1000) : null;
}
function periodStart(sub) {
  const v = sub?.items?.data?.[0]?.current_period_start ?? sub?.current_period_start;
  return typeof v === 'number' ? new Date(v * 1000) : null;
}
function mapStatus(s) {
  return { active: 'active', trialing: 'active', past_due: 'past_due', unpaid: 'past_due', paused: 'past_due', canceled: 'canceled', incomplete_expired: 'canceled' }[s] || 'incomplete';
}
function productOf(sub) {
  const pr = sub?.items?.data?.[0]?.price;
  return typeof pr?.product === 'string' ? pr.product : pr?.product?.id || null;
}

(async () => {
  if (!['customers', 'subscriptions'].includes(phase)) {
    console.error('usage: link-stripe-migration.js <customers|subscriptions> [--apply]');
    process.exit(2);
  }
  if (!KEY) throw new Error('LCS_STRIPE_SECRET_KEY is not set (source frontend/.env.production)');
  const prisma = new PrismaClient();
  try {
    const customers = await listAll('/v1/customers');
    const customerByLsUser = new Map();
    for (const c of customers) if (c.metadata?.user_id && /^\d+$/.test(c.metadata.user_id)) customerByLsUser.set(c.metadata.user_id, c.id);
    const lsUser = await lsUserBySubscription(prisma);
    const rows = await prisma.subscription.findMany({
      where: { lsSubscriptionId: { not: null } },
      select: { id: true, userId: true, status: true, lsSubscriptionId: true, stripeSubscriptionId: true, user: { select: { stripeCustomerId: true } } },
    });
    console.log(`${APPLY ? 'APPLY' : 'DRY RUN'} · ${phase} · Stripe customers with an LS user number: ${customerByLsUser.size} · LS subscription rows: ${rows.length}`);

    if (phase === 'customers') {
      const tally = { set: 0, already: 0, conflict: 0, noLsUser: 0, notMigrated: 0 };
      for (const r of rows) {
        const n = lsUser.get(String(r.lsSubscriptionId));
        if (!n) { tally.noLsUser++; console.log(`  ${r.status.padEnd(9)} ls ${r.lsSubscriptionId}: no LS user number in the stored events`); continue; }
        const cus = customerByLsUser.get(n);
        if (!cus) { tally.notMigrated++; if (r.status !== 'canceled') console.log(`  ${r.status.padEnd(9)} ls ${r.lsSubscriptionId}: no migrated Stripe customer (PayPal, or not moved)`); continue; }
        const held = r.user?.stripeCustomerId;
        if (held === cus) { tally.already++; continue; }
        if (held) { tally.conflict++; console.log(`  ${r.status.padEnd(9)} ls ${r.lsSubscriptionId}: account already holds Stripe customer ${held}; migrated customer is ${cus} — left as is`); continue; }
        const owner = await prisma.user.findUnique({ where: { stripeCustomerId: cus }, select: { id: true } });
        if (owner && owner.id !== r.userId) { tally.conflict++; console.log(`  ls ${r.lsSubscriptionId}: Stripe customer ${cus} already belongs to another account — left as is`); continue; }
        tally.set++;
        console.log(`  ${r.status.padEnd(9)} ls ${r.lsSubscriptionId} → ${cus}${APPLY ? '' : ' (would set)'}`);
        if (APPLY) await prisma.user.update({ where: { id: r.userId }, data: { stripeCustomerId: cus } });
      }
      console.log(`\nresult: ${JSON.stringify(tally)}`);
      return;
    }

    // phase === 'subscriptions'
    const tally = { linked: 0, alreadyLinked: 0, noStripeSubYet: 0, unlinkedLive: 0 };
    for (const r of rows) {
      if (r.stripeSubscriptionId) { tally.alreadyLinked++; continue; }
      const cus = r.user?.stripeCustomerId || customerByLsUser.get(lsUser.get(String(r.lsSubscriptionId)) || '');
      if (!cus) { if (r.status !== 'canceled') { tally.unlinkedLive++; console.log(`  ${r.status.padEnd(9)} ls ${r.lsSubscriptionId}: no Stripe customer — still on Lemon Squeezy (PayPal?)`); } continue; }
      const subs = (await listAll('/v1/subscriptions', { customer: cus, status: 'all' })).filter((s) => !PRODUCTS.length || PRODUCTS.includes(productOf(s)));
      const live = subs.find((s) => ['active', 'trialing', 'past_due', 'unpaid'].includes(s.status)) || subs[0];
      if (!live) { tally.noStripeSubYet++; if (r.status !== 'canceled') console.log(`  ${r.status.padEnd(9)} ls ${r.lsSubscriptionId}: customer ${cus} has no Stripe subscription yet`); continue; }
      tally.linked++;
      const item = live.items?.data?.[0];
      const data = {
        stripeSubscriptionId: live.id,
        stripePriceId: item?.price?.id || null,
        planName: 'lcs-subscription',
        status: mapStatus(live.status),
        billingInterval: item?.price?.recurring?.interval === 'year' ? 'yearly' : item?.price?.recurring?.interval === 'month' ? 'monthly' : undefined,
        currentPeriodStart: periodStart(live) || undefined,
        currentPeriodEnd: periodEnd(live) || undefined,
        cancelAtPeriodEnd: live.cancel_at_period_end === true || (typeof live.cancel_at === 'number' && live.status !== 'canceled'),
        pastDueAt: mapStatus(live.status) === 'past_due' ? new Date() : null,
      };
      console.log(`  ${r.status.padEnd(9)} ls ${r.lsSubscriptionId} → ${live.id} (${live.status}, ends ${data.currentPeriodEnd?.toISOString().slice(0, 10)})${APPLY ? '' : ' (would link)'}`);
      if (APPLY) {
        await prisma.subscription.update({ where: { id: r.id }, data });
        if (!r.user?.stripeCustomerId) await prisma.user.update({ where: { id: r.userId }, data: { stripeCustomerId: cus } }).catch(() => {});
        await prisma.user.update({ where: { id: r.userId }, data: { subscriptionTier: data.status === 'active' || data.status === 'past_due' ? 'full' : 'free' } });
      }
    }
    console.log(`\nresult: ${JSON.stringify(tally)}`);
  } finally {
    await prisma.$disconnect();
  }
})().catch((e) => {
  console.error('ERROR:', e.message);
  process.exit(1);
});
