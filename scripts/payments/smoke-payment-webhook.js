#!/usr/bin/env node
/**
 * Payment webhook canary — post-deploy self-test of the live Lemon Squeezy payment path.
 *
 * Runs AFTER the release flip (needs the new code serving). Proves, end-to-end, that a
 * real purchase would still activate a subscriber after this deploy:
 *   1. A correctly SIGNED synthetic `subscription_created` (LIVE yearly product id) →
 *      the webhook must return 200 AND create an ACTIVE Subscription AND bridge
 *      user.subscriptionTier -> 'full'. (Verifies signature check + product allowlist +
 *      subscription upsert + the subscriptionTier bridge all still work.)
 *   2. A BAD-signature event → the webhook must return 401 (signature enforcement intact —
 *      a forged webhook is still rejected).
 *   3. [2026-12] The LS-shutdown guard: once the row carries a Stripe subscription id (a subscription Lemon
 *      Squeezy moved to Stripe), a signed LS subscription_cancelled for it → 200 and the row stays ACTIVE with
 *      tier 'full'. Without the guard, LS cancelling every migrated subscription turns each subscriber free.
 *   4. [2026-12] Stripe, when the sandbox webhook secret + product ids are set (LCS_STRIPE_TEST_*): a signed
 *      sandbox customer.subscription.created from our checkout (metadata user_id = the smoke user) → 200, the
 *      row carries the Stripe id + plan, tier 'full'; a replay → 200 and nothing new; a bad signature → 400.
 *      Without those vars it prints SKIP (the Stripe case is required once Stripe sells; see deploy.sh).
 *   [2026-12-03, payment review] With the sandbox set it also proves, on the smoke user's Stripe row:
 *      - a failed renewal (invoice.payment_failed) → past_due with access kept (14-day grace),
 *      - a renewal (invoice.paid) → active again,
 *      - "cancel at the period end" (subscription.updated) → access kept, marked to end,
 *      - the end of the subscription (subscription.deleted) → canceled and tier 'free',
 *      - the sandbox limit: a sandbox event naming a REAL (non-test) account changes nothing.
 *   [2026-12-03] The LIVE webhook secret: a harmless live event signed with LCS_STRIPE_WEBHOOK_SECRET → 200, which
 *      proves the secret the website reads is a working one (a typo there means every real payment is refused).
 *   PORT (default 3000) picks the server: deploy.sh runs this against the NEW release on 3099 before the switch
 *   (scripts/payments/preflip-payment-gate.sh) and against the live site after it.
 *   The canary's sandbox events carry metadata lcs_canary=1, so the alerts they trigger on purpose are logged, not
 *   e-mailed.
 * Then it cleans up its own smoke Subscription + webhook-event rows, leaving only a single
 * bare internal user `deploy-smoke@lcs.internal` (created emailVerified so no setup email is
 * ever sent; the account has a non-bcrypt passwordHash so it can never be logged into).
 *
 * Reads LEMONSQUEEZY_WEBHOOK_SECRET + DATABASE_URL from process.env — deploy.sh sources
 * frontend/.env.production before invoking (same as the deck-url-drift check). Run from the
 * frontend/ cwd so @prisma/client resolves. Exit 0 = payments healthy, 1 = broken.
 *
 * deploy.sh runs this WARN-only (post-flip can't un-deploy); a failure prints a loud
 * "!!! PAYMENT CANARY FAILED" line so it is never silent. See CLAUDE.md §A payment protection.
 */
const crypto = require('crypto');
const http = require('http');
const path = require('path');
// Node resolves modules relative to THIS file's dir (scripts/payments/), not the cwd, and the
// generated Prisma client lives in frontend/node_modules (where `prisma generate` writes it).
// Resolve it explicitly so the canary works when deploy.sh runs it by absolute path.
const { PrismaClient } = require(path.resolve(__dirname, '..', '..', 'frontend', 'node_modules', '@prisma', 'client'));

const SECRET = process.env.LEMONSQUEEZY_WEBHOOK_SECRET;
const STRIPE_TEST_SECRET = process.env.LCS_STRIPE_TEST_WEBHOOK_SECRET;
const STRIPE_LIVE_SECRET = process.env.LCS_STRIPE_WEBHOOK_SECRET;
const GUARD_EMAIL = 'deploy-smoke-guard@lcs-canary.invalid';
const STRIPE_TEST_PRODUCT = String(process.env.LCS_STRIPE_TEST_PRODUCT_IDS || '').split(',').map((x) => x.trim()).filter(Boolean)[0];
const STRIPE_ROUTE = '/api/webhooks/stripe';
const PORT = Number(process.env.PORT) || 3000;
const ROUTE = '/api/webhooks/lemonsqueezy';
const EMAIL = 'deploy-smoke@lcs.internal';
const LIVE_YEARLY_PRODUCT_ID = 1194166; // SUBSCRIPTION_PRODUCT.productId
const LIVE_YEARLY_VARIANT_ID = 1866999;

function post(bodyObj, eventId, { badSig = false } = {}) {
  return new Promise((resolve) => {
    const body = JSON.stringify(bodyObj);
    let sig = crypto.createHmac('sha256', SECRET).update(body).digest('hex');
    if (badSig) {
      // flip the last hex char → guaranteed-different, valid-length signature
      const last = sig.slice(-1);
      sig = sig.slice(0, -1) + (last === 'a' ? 'b' : 'a');
    }
    const req = http.request(
      {
        host: '127.0.0.1', port: PORT, path: ROUTE, method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Signature': sig,
          'X-Event-Id': eventId,
          'Content-Length': Buffer.byteLength(body),
        },
      },
      (res) => { let d = ''; res.on('data', (c) => (d += c)); res.on('end', () => resolve({ code: res.statusCode, body: d.slice(0, 80) })); }
    );
    req.on('error', (e) => resolve({ code: 0, body: e.message }));
    req.write(body);
    req.end();
  });
}

/** POST a Stripe-style event: Stripe-Signature t=<now>,v1=HMAC-SHA256(secret, "<t>.<body>"). */
function postStripe(eventObj, { badSig = false, secret = STRIPE_TEST_SECRET } = {}) {
  return new Promise((resolve) => {
    const body = JSON.stringify(eventObj);
    const t = Math.floor(Date.now() / 1000);
    let sig = crypto.createHmac('sha256', secret).update(t + '.' + body).digest('hex');
    if (badSig) sig = sig.slice(0, -1) + (sig.slice(-1) === 'a' ? 'b' : 'a');
    const req = http.request(
      {
        host: '127.0.0.1', port: PORT, path: STRIPE_ROUTE, method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Stripe-Signature': 't=' + t + ',v1=' + sig, 'Content-Length': Buffer.byteLength(body) },
      },
      (res) => { let d = ''; res.on('data', (c) => (d += c)); res.on('end', () => resolve({ code: res.statusCode, body: d.slice(0, 80) })); }
    );
    req.on('error', (e) => resolve({ code: 0, body: e.message }));
    req.write(body);
    req.end();
  });
}

(async () => {
  if (!SECRET) {
    console.error('PAYMENT CANARY: LEMONSQUEEZY_WEBHOOK_SECRET not present in env — cannot verify payments.');
    process.exit(1);
  }
  const prisma = new PrismaClient();
  const stamp = `canary-${Date.now()}`;
  const lsSubId = `smoke-${Date.now()}`;
  const fails = [];
  try {
    // 1. ensure the fixed internal user exists (verified → no email; non-hash password → no login)
    const user = await prisma.user.upsert({
      where: { email: EMAIL },
      update: {},
      create: {
        email: EMAIL,
        passwordHash: 'x-canary-not-a-real-hash-no-login',
        firstName: 'Deploy',
        lastName: 'Canary',
        emailVerified: true,
        emailVerifiedAt: new Date(),
      },
    });
    await prisma.subscription.deleteMany({ where: { userId: user.id } });

    // 2. correctly-signed subscription_created (LIVE product) → 200 + active + tier full
    const evt = {
      meta: { event_name: 'subscription_created', test_mode: false },
      data: {
        id: lsSubId,
        attributes: {
          product_id: LIVE_YEARLY_PRODUCT_ID,
          variant_id: LIVE_YEARLY_VARIANT_ID,
          user_email: EMAIL,
          user_name: 'Deploy Canary',
          status: 'active',
          renews_at: new Date(Date.now() + 365 * 864e5).toISOString(),
        },
      },
    };
    const r1 = await post(evt, `${stamp}-created`);
    if (r1.code !== 200) fails.push(`signed subscription_created → HTTP ${r1.code} (expected 200): ${r1.body}`);
    await new Promise((r) => setTimeout(r, 800)); // let the handler finish
    const after = await prisma.user.findUnique({ where: { email: EMAIL }, include: { subscription: true } });
    if (!after || !after.subscription || after.subscription.status !== 'active') {
      fails.push(`no ACTIVE subscription created (status=${after && after.subscription && after.subscription.status})`);
    }
    if (!after || after.subscriptionTier !== 'full') {
      fails.push(`subscriptionTier not bridged to 'full' (got '${after && after.subscriptionTier}')`);
    }

    // 2b. a renewal payment on a past_due subscription → 200 + active again, and the period
    //     end is untouched. The smoke id is not a real LS id, so the renews_at lookup
    //     returns nothing: this proves a failed lookup never blocks a renewal (2026-10-30).
    if (after && after.subscription) {
      const periodBefore = after.subscription.currentPeriodEnd;
      await prisma.subscription.update({ where: { id: after.subscription.id }, data: { status: 'past_due', pastDueAt: new Date() } });
      const pay = { meta: { event_name: 'subscription_payment_success', test_mode: false }, data: { id: `inv-${stamp}`, attributes: { subscription_id: lsSubId, status: 'paid' } } };
      const r3 = await post(pay, `${stamp}-paid`);
      if (r3.code !== 200) fails.push(`signed subscription_payment_success → HTTP ${r3.code} (expected 200): ${r3.body}`);
      await new Promise((r) => setTimeout(r, 800));
      const paid = await prisma.subscription.findUnique({ where: { id: after.subscription.id } });
      if (!paid || paid.status !== 'active' || paid.pastDueAt !== null) fails.push(`renewal payment did not reactivate (status=${paid && paid.status})`);
      if (paid && String(paid.currentPeriodEnd) !== String(periodBefore)) fails.push('renewal payment changed the period end although the LS lookup cannot succeed');
    }

    // 3. bad signature → must be rejected 401 (forgery protection intact)
    const r2 = await post(evt, `${stamp}-badsig`, { badSig: true });
    if (r2.code !== 401) fails.push(`bad-signature event → HTTP ${r2.code} (expected 401)`);

    // 4. Stripe (sandbox), when configured: our checkout's subscription for the smoke user. The user holds the LS
    //    row from step 2, so this also proves a Stripe purchase takes over an LS-paid account (the PayPal case).
    const stripeSubId = `sub_smoke${Date.now()}`;
    const stripeEventIds = [];
    if (STRIPE_TEST_SECRET && STRIPE_TEST_PRODUCT) {
      const now = Math.floor(Date.now() / 1000);
      const sevt = {
        id: `evt_smoke${Date.now()}`, type: 'customer.subscription.created', livemode: false, object: 'event',
        data: { object: {
          id: stripeSubId, object: 'subscription', status: 'active', customer: null,
          cancel_at_period_end: false, cancel_at: null, canceled_at: null, trial_end: null,
          metadata: { user_id: user.id, locale: 'en', source: 'lcs-checkout', lcs_canary: '1' },
          items: { data: [{ current_period_start: now, current_period_end: now + 365 * 86400,
            price: { id: 'price_smoke', product: STRIPE_TEST_PRODUCT, recurring: { interval: 'year' } } }] },
        } },
      };
      stripeEventIds.push(sevt.id, `${sevt.id}x`);
      const s1 = await postStripe(sevt);
      if (s1.code !== 200) fails.push(`Stripe signed customer.subscription.created → HTTP ${s1.code} (expected 200): ${s1.body}`);
      await new Promise((r) => setTimeout(r, 800));
      const st = await prisma.user.findUnique({ where: { email: EMAIL }, include: { subscription: true } });
      const row = st && st.subscription;
      if (!row || row.stripeSubscriptionId !== stripeSubId || row.planName !== 'lcs-subscription' || row.status !== 'active') {
        fails.push(`Stripe subscription not filed (stripe id=${row && row.stripeSubscriptionId}, plan=${row && row.planName}, status=${row && row.status})`);
      }
      if (!st || st.subscriptionTier !== 'full') fails.push(`Stripe: tier not 'full' (got '${st && st.subscriptionTier}')`);
      const s2 = await postStripe(sevt);
      if (s2.code !== 200 || !/Already processed/.test(s2.body)) fails.push(`Stripe replay → HTTP ${s2.code} "${s2.body}" (expected 200 Already processed)`);
      const s3 = await postStripe({ ...sevt, id: `${sevt.id}x` }, { badSig: true });
      if (s3.code !== 400) fails.push(`Stripe bad-signature event → HTTP ${s3.code} (expected 400)`);

      // 4b. a failed renewal → past_due, access kept (grace); then the renewal is paid → active again
      const subObj = sevt.data.object;
      const invoice = (type, n) => ({
        id: `evt_smoke${Date.now()}${n}`, type, livemode: false, object: 'event',
        data: { object: {
          id: `in_smoke${Date.now()}${n}`, object: 'invoice', customer: null, metadata: { lcs_canary: '1' },
          parent: { subscription_details: { subscription: stripeSubId } },
          lines: { data: [{ period: { start: now, end: now + 365 * 86400 } }] },
        } },
      });
      const failed = invoice('invoice.payment_failed', 'f');
      stripeEventIds.push(failed.id);
      const f1 = await postStripe(failed);
      if (f1.code !== 200) fails.push(`Stripe invoice.payment_failed → HTTP ${f1.code}: ${f1.body}`);
      await new Promise((r) => setTimeout(r, 500));
      const pd = await prisma.user.findUnique({ where: { email: EMAIL }, include: { subscription: true } });
      if (!pd || !pd.subscription || pd.subscription.status !== 'past_due' || !pd.subscription.pastDueAt) fails.push(`Stripe: a failed renewal did not mark the row past_due (status=${pd && pd.subscription && pd.subscription.status})`);
      if (!pd || pd.subscriptionTier !== 'full') fails.push(`Stripe: a failed renewal took access at once (tier '${pd && pd.subscriptionTier}'; the 14-day grace should keep it)`);
      const paid = invoice('invoice.paid', 'p');
      stripeEventIds.push(paid.id);
      const p1 = await postStripe(paid);
      if (p1.code !== 200) fails.push(`Stripe invoice.paid → HTTP ${p1.code}: ${p1.body}`);
      await new Promise((r) => setTimeout(r, 500));
      const ok = await prisma.subscription.findUnique({ where: { userId: user.id } });
      if (!ok || ok.status !== 'active' || ok.pastDueAt) fails.push(`Stripe: a paid renewal did not make the row active again (status=${ok && ok.status})`);
    } else {
      console.log('PAYMENT CANARY: SKIP Stripe case (LCS_STRIPE_TEST_WEBHOOK_SECRET / LCS_STRIPE_TEST_PRODUCT_IDS not set)');
    }

    // 5. The LS-shutdown guard. Make the row look like one Lemon Squeezy moved to Stripe (if step 4 did not already),
    //    then send LS's own cancellation for it: the row must stay active and the tier full.
    const rowNow = await prisma.subscription.findUnique({ where: { userId: user.id } });
    if (rowNow) {
      if (!rowNow.stripeSubscriptionId) {
        await prisma.subscription.update({ where: { id: rowNow.id }, data: { stripeSubscriptionId: stripeSubId, planName: 'lcs-subscription', status: 'active', pastDueAt: null } });
      }
      const cancel = { meta: { event_name: 'subscription_cancelled', test_mode: false }, data: { id: lsSubId, attributes: { product_id: LIVE_YEARLY_PRODUCT_ID, variant_id: LIVE_YEARLY_VARIANT_ID, status: 'cancelled', user_email: EMAIL, ends_at: new Date().toISOString() } } };
      const r4 = await post(cancel, `${stamp}-guard`);
      if (r4.code !== 200) fails.push(`LS subscription_cancelled on a Stripe row → HTTP ${r4.code} (expected 200): ${r4.body}`);
      await new Promise((r) => setTimeout(r, 800));
      const guarded = await prisma.user.findUnique({ where: { email: EMAIL }, include: { subscription: true } });
      const g = guarded && guarded.subscription;
      if (!g || g.status !== 'active' || g.cancelAtPeriodEnd || g.canceledAt) {
        fails.push(`LS-shutdown guard: an LS cancellation changed a Stripe row (status=${g && g.status}, cancelAtPeriodEnd=${g && g.cancelAtPeriodEnd})`);
      }
      if (!guarded || guarded.subscriptionTier !== 'full') fails.push(`LS-shutdown guard: tier changed to '${guarded && guarded.subscriptionTier}'`);
    } else {
      fails.push('no subscription row left to test the LS-shutdown guard on');
    }

    if (STRIPE_TEST_SECRET && STRIPE_TEST_PRODUCT) {
      const now = Math.floor(Date.now() / 1000);
      const base = {
        id: stripeSubId, object: 'subscription', customer: null, canceled_at: null, trial_end: null, cancel_at: null,
        metadata: { user_id: user.id, locale: 'en', source: 'lcs-checkout', lcs_canary: '1' },
        items: { data: [{ current_period_start: now, current_period_end: now + 365 * 86400,
          price: { id: 'price_smoke', product: STRIPE_TEST_PRODUCT, recurring: { interval: 'year' } } }] },
      };
      // 6. the teacher cancels at the period end → access kept, marked to end
      const upd = { id: `evt_smoke${Date.now()}u`, type: 'customer.subscription.updated', livemode: false, object: 'event',
        data: { object: { ...base, status: 'active', cancel_at_period_end: true } } };
      stripeEventIds.push(upd.id);
      const u1 = await postStripe(upd);
      if (u1.code !== 200) fails.push(`Stripe subscription.updated → HTTP ${u1.code}: ${u1.body}`);
      await new Promise((r) => setTimeout(r, 500));
      const cu = await prisma.user.findUnique({ where: { email: EMAIL }, include: { subscription: true } });
      if (!cu || !cu.subscription || !cu.subscription.cancelAtPeriodEnd || cu.subscription.status !== 'active') fails.push('Stripe: "cancel at the period end" was not recorded');
      if (!cu || cu.subscriptionTier !== 'full') fails.push(`Stripe: "cancel at the period end" took access at once (tier '${cu && cu.subscriptionTier}')`);
      // 7. the subscription ends → canceled, no access
      const del = { id: `evt_smoke${Date.now()}d`, type: 'customer.subscription.deleted', livemode: false, object: 'event',
        data: { object: { ...base, status: 'canceled', cancel_at_period_end: false, canceled_at: now, ended_at: now } } };
      stripeEventIds.push(del.id);
      const d1 = await postStripe(del);
      if (d1.code !== 200) fails.push(`Stripe subscription.deleted → HTTP ${d1.code}: ${d1.body}`);
      await new Promise((r) => setTimeout(r, 500));
      const cd = await prisma.user.findUnique({ where: { email: EMAIL }, include: { subscription: true } });
      if (!cd || !cd.subscription || cd.subscription.status !== 'canceled') fails.push(`Stripe: an ended subscription is not canceled (status=${cd && cd.subscription && cd.subscription.status})`);
      if (!cd || cd.subscriptionTier !== 'free') fails.push(`Stripe: an ended subscription kept access (tier '${cd && cd.subscriptionTier}')`);

      // 8. the sandbox limit: a sandbox event naming a REAL (non-test) account changes nothing
      const guard = await prisma.user.upsert({
        where: { email: GUARD_EMAIL },
        update: {},
        create: { email: GUARD_EMAIL, passwordHash: 'x-canary-not-a-real-hash-no-login', emailVerified: true, emailVerifiedAt: new Date() },
      });
      try {
        const gsub = `sub_smokeguard${Date.now()}`;
        const gevt = { id: `evt_smoke${Date.now()}g`, type: 'customer.subscription.created', livemode: false, object: 'event',
          data: { object: { ...base, id: gsub, status: 'active', cancel_at_period_end: false,
            metadata: { user_id: guard.id, locale: 'en', source: 'lcs-checkout', lcs_canary: '1' } } } };
        stripeEventIds.push(gevt.id);
        const g1 = await postStripe(gevt);
        if (g1.code !== 200) fails.push(`Stripe sandbox-limit event → HTTP ${g1.code}: ${g1.body}`);
        await new Promise((r) => setTimeout(r, 500));
        const gr = await prisma.subscription.findUnique({ where: { userId: guard.id } });
        if (gr) fails.push('SANDBOX LIMIT BROKEN: a sandbox (test) event gave a real account a subscription');
      } finally {
        await prisma.subscription.deleteMany({ where: { userId: guard.id } });
        await prisma.user.delete({ where: { id: guard.id } }).catch(() => {});
      }
    }

    // 9. the LIVE webhook secret works: a harmless live event (a type the webhook ignores) must be accepted
    if (STRIPE_LIVE_SECRET) {
      const ping = { id: `evt_lcscanaryping${Date.now()}`, type: 'lcs.canary.ping', livemode: true, object: 'event', data: { object: {} } };
      stripeEventIds.push(ping.id);
      const l1 = await postStripe(ping, { secret: STRIPE_LIVE_SECRET });
      if (l1.code !== 200) fails.push(`the LIVE webhook secret does not work: a live event signed with LCS_STRIPE_WEBHOOK_SECRET → HTTP ${l1.code} ${l1.body} (every real Stripe payment would be refused)`);
    } else {
      fails.push('LCS_STRIPE_WEBHOOK_SECRET is not in the environment');
    }

    // 4. cleanup — remove the smoke subscription, reset the bridged tier, drop this run's
    //    event rows; leave only a bare internal free-tier user (no active-sub/full-tier drift).
    await prisma.subscription.deleteMany({ where: { userId: user.id } });
    await prisma.user.update({ where: { id: user.id }, data: { subscriptionTier: 'free', stripeCustomerId: null } });
    try {
      await prisma.lSWebhookEvent.deleteMany({
        where: { eventId: { in: [`ls_event_${stamp}-created`, `ls_event_${stamp}-paid`, `ls_event_${stamp}-badsig`, `ls_event_${stamp}-guard`] } },
      });
      if (stripeEventIds.length) await prisma.webhookEvent.deleteMany({ where: { stripeEventId: { in: stripeEventIds } } });
    } catch (_) { /* event-log cleanup is best-effort */ }
  } catch (e) {
    fails.push(`canary threw: ${e.message}`);
  } finally {
    await prisma.$disconnect();
  }

  if (fails.length) {
    console.error('PAYMENT CANARY FAILED:\n  - ' + fails.join('\n  - '));
    process.exit(1);
  }
  console.log(`PAYMENT CANARY: OK on port ${PORT} — LS activation + tier-bridge + renewal reactivation + bad-signature rejection + LS-shutdown guard` + (STRIPE_TEST_SECRET && STRIPE_TEST_PRODUCT ? ' + Stripe sandbox activation/replay/bad-signature/failed payment/renewal/cancel at period end/end/sandbox limit' : '') + ' + live webhook secret verified.');
  process.exit(0);
})();
