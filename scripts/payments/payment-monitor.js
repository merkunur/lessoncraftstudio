#!/usr/bin/env node
/**
 * payment-monitor.js — watches the payment system between deploys and repairs what it can (server, cron).
 *
 * Deploy checks only run when someone deploys. Payments can break on their own: Cloudflare or nginx changes, an
 * expired or revoked key, a price changed in the Stripe dashboard, a wrong server clock, a webhook Stripe could not
 * deliver, an event that failed. This finds those and e-mails the operator in plain words (scripts/ops/notify-operator.js,
 * de-duplicated; a "back to normal" e-mail when a problem clears).
 *
 *   --quick       (every 15 min) Stripe can reach the webhook from the internet; the site answers; the Stripe key
 *                 works; both prices are active, in USD, VAT-inclusive and equal to the prices the pricing page shows;
 *                 the server clock agrees with Stripe's; no payment event failed or got stuck.
 *   --reconcile   (hourly) compares every live Stripe subscription with the database. A subscription that is not
 *                 recorded, or recorded with an old state, is REPAIRED by sending its current state from Stripe to
 *                 the website's own webhook (signed, on 127.0.0.1), so the same code that handles Stripe's own
 *                 deliveries does the writing. A purchase that was never filed is replayed from its checkout. Also
 *                 reports a customer paying for two subscriptions, and accounts whose access does not match their
 *                 subscription. --dry-run shows what it would repair and changes nothing.
 *   --checkout    (daily) opens and closes a live checkout page for each plan (probe-checkout.js).
 *
 * A repair is tried at most once a day per subscription; if it does not take, the operator is e-mailed.
 * Env: source frontend/.env.production (LCS_STRIPE_*, DATABASE_URL, SMTP_*). Output: one summary line per run.
 */
const crypto = require('crypto');
const fs = require('fs');
const http = require('http');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const { PrismaClient } = require(path.join(ROOT, 'frontend', 'node_modules', '@prisma', 'client'));
const { notify, clear } = require(path.join(ROOT, 'scripts', 'ops', 'notify-operator.js'));
const { probeCheckout, displayedPrices } = require(path.join(__dirname, 'probe-checkout.js'));

const API_VERSION = '2025-03-31.basil';
const SITE = 'https://www.lessoncraftstudio.com';
const STATE_FILE = path.join(process.env.LCS_ALERT_STATE_DIR || '/var/lib/lcs-alerts', 'reconcile.json');
const REPLAY_EVERY_MS = 24 * 3600 * 1000;
const GRACE_MS = 14 * 24 * 3600 * 1000;
const LCS_PLAN = 'lcs-subscription';
const DRY = process.argv.includes('--dry-run');
// Poison switches, for proving the checks fire (never set in cron): clock = pretend the clock is 400 s fast;
// hide-rows = pretend the database knows none of the Stripe subscriptions (only together with --dry-run).
const POISON = process.env.LCS_MONITOR_POISON || '';

const env = (k) => String(process.env[k] || '').trim();
const PRODUCT_IDS = env('LCS_STRIPE_PRODUCT_IDS').split(',').map((s) => s.trim()).filter(Boolean);

// ---------- small helpers ----------

async function stripe(method, p, params) {
  const key = env('LCS_STRIPE_SECRET_KEY');
  if (!key) throw Object.assign(new Error('LCS_STRIPE_SECRET_KEY is not set'), { status: 0 });
  const qs = params ? new URLSearchParams(params).toString() : '';
  const res = await fetch(`https://api.stripe.com${p}${method === 'GET' && qs ? `?${qs}` : ''}`, {
    method,
    headers: { Authorization: `Bearer ${key}`, 'Stripe-Version': API_VERSION, ...(method === 'GET' ? {} : { 'Content-Type': 'application/x-www-form-urlencoded' }) },
    body: method === 'GET' ? undefined : qs,
  });
  const json = await res.json().catch(() => null);
  if (!res.ok) throw Object.assign(new Error(`Stripe ${method} ${p} → HTTP ${res.status}: ${json?.error?.message || ''}`), { status: res.status });
  return { json, date: res.headers.get('date') };
}

const idOf = (v) => (!v ? null : typeof v === 'string' ? v : typeof v.id === 'string' ? v.id : null);
const item = (s) => s?.items?.data?.[0] || null;
const productIdOf = (s) => idOf(item(s)?.price?.product) || idOf(item(s)?.plan?.product);
const periodEndOf = (s) => {
  const v = item(s)?.current_period_end ?? s?.current_period_end;
  return typeof v === 'number' && v > 0 ? new Date(v * 1000) : null;
};
const cancelsAtPeriodEnd = (s) => s?.cancel_at_period_end === true || (typeof s?.cancel_at === 'number' && s?.status !== 'canceled');
const stillBills = (s) => ['active', 'trialing', 'past_due', 'unpaid'].includes(String(s?.status || '')) && !cancelsAtPeriodEnd(s);
function mapStatus(st) {
  if (st === 'active' || st === 'trialing') return 'active';
  if (st === 'past_due' || st === 'unpaid' || st === 'paused') return 'past_due';
  if (st === 'canceled' || st === 'incomplete_expired') return 'canceled';
  return st === 'incomplete' ? 'incomplete' : String(st || 'incomplete');
}
/** Mirror of lib/entitlements.ts isSubscriptionUsable (admins aside). */
function usable(row) {
  if (!row) return false;
  const billed = !!row.lsSubscriptionId || (!!row.stripeSubscriptionId && row.planName === LCS_PLAN);
  if (!billed) return false;
  if (row.status === 'active') return true;
  if (row.status === 'past_due') return !!row.pastDueAt && Date.now() - new Date(row.pastDueAt).getTime() < GRACE_MS;
  if (row.status === 'canceled') return !!row.currentPeriodEnd && new Date(row.currentPeriodEnd).getTime() > Date.now();
  return false;
}
const dash = (kind, id) => `https://dashboard.stripe.com/${kind}/${id}`;

function loadState() {
  try {
    return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
  } catch {
    return {};
  }
}
function saveState(s) {
  try {
    fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });
    fs.writeFileSync(STATE_FILE, JSON.stringify(s, null, 2));
  } catch (e) {
    console.error(`payment-monitor: could not save ${STATE_FILE}: ${e.message}`);
  }
}

/** Raise or clear one alert; never throws (a broken mailer must not stop the other checks). */
async function report(key, problem, subject, lines) {
  try {
    if (problem) {
      const r = await notify({ key, subject, lines });
      console.log(`  ALERT ${key}: ${subject} (${r})`);
    } else {
      const r = await clear(key);
      if (r === 'cleared') console.log(`  CLEARED ${key}`);
    }
  } catch (e) {
    console.error(`  ALERT ${key}: could not e-mail (${e.message}): ${subject} :: ${lines.join(' | ')}`);
  }
}

function postLocal(port, pathName, body, headers = {}) {
  return new Promise((resolve) => {
    const req = http.request(
      { host: '127.0.0.1', port, path: pathName, method: 'POST', timeout: 60000, headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body), ...headers } },
      (res) => {
        let d = '';
        res.on('data', (c) => (d += c));
        res.on('end', () => resolve({ code: res.statusCode, body: d.slice(0, 200) }));
      },
    );
    req.on('timeout', () => req.destroy(new Error('timeout')));
    req.on('error', (e) => resolve({ code: 0, body: e.message }));
    req.write(body);
    req.end();
  });
}

/** Send Stripe's current state of an object to our own webhook as a signed live event (the repair). */
async function replay(type, object, tag) {
  const secret = env('LCS_STRIPE_WEBHOOK_SECRET');
  const hour = new Date().toISOString().slice(0, 13).replace(/\D/g, '');
  const evt = { id: `evt_lcsrepair_${tag}_${hour}`, object: 'event', type, livemode: true, created: Math.floor(Date.now() / 1000), data: { object } };
  const body = JSON.stringify(evt);
  const t = Math.floor(Date.now() / 1000);
  const sig = crypto.createHmac('sha256', secret).update(`${t}.${body}`).digest('hex');
  return postLocal(3000, '/api/webhooks/stripe', body, { 'Stripe-Signature': `t=${t},v1=${sig}` });
}

// ---------- --quick ----------

async function quick(prisma) {
  const out = [];
  // 1. Stripe can reach the webhook through Cloudflare + nginx (a bad signature must get the app's own 400)
  let pathOk = false;
  let pathWhy = '';
  try {
    const res = await fetch(`${SITE}/api/webhooks/stripe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Stripe-Signature': 't=1,v1=00', 'User-Agent': 'Stripe/1.0 (+https://stripe.com/docs/webhooks)' },
      body: '{}',
      signal: AbortSignal.timeout(20000),
    });
    const text = await res.text();
    pathOk = res.status === 400 && /Invalid signature/.test(text);
    pathWhy = `HTTP ${res.status} ${text.replace(/\s+/g, ' ').slice(0, 80)}`;
  } catch (e) {
    pathWhy = e.message;
  }
  out.push(pathOk ? 'webhook path ok' : `webhook path BROKEN (${pathWhy})`);
  await report('pm-webhook-path', !pathOk, 'Stripe may not be able to reach the website', [
    `A test call to the payment webhook from outside did not get the website's own answer (${pathWhy}). If Stripe cannot reach it, new purchases and renewals are not recorded (Stripe keeps retrying for 3 days).`,
    'What to do: ask Claude to check Cloudflare (scripts/ops/cloudflare-rules.js --check), nginx and the website.',
  ]);

  // 2. the site answers on the server
  let siteOk = false;
  try {
    const r = await fetch('http://127.0.0.1:3000/api/health/database', { signal: AbortSignal.timeout(15000) });
    siteOk = r.ok;
  } catch {
    /* below */
  }
  out.push(siteOk ? 'site ok' : 'site DOWN');
  await report('pm-site-down', !siteOk, 'The website is not answering on the server', [
    'The website did not answer its own health check, so payments cannot be recorded right now.',
    'What to do: ask Claude to look at it now (pm2 status, the last deploy).',
  ]);

  // 3. the key works, both prices are what the pricing page shows, and the clock agrees with Stripe's
  const want = displayedPrices();
  const priceProblems = [];
  let skewSec = null;
  let keyProblem = null;
  for (const [interval, priceVar, recur] of [['monthly', 'LCS_STRIPE_PRICE_MONTHLY', 'month'], ['yearly', 'LCS_STRIPE_PRICE_YEARLY', 'year']]) {
    try {
      const { json: p, date } = await stripe('GET', `/v1/prices/${encodeURIComponent(env(priceVar))}`);
      if (date && skewSec === null) skewSec = Math.round((Date.now() + (POISON === 'clock' ? 400000 : 0) - Date.parse(date)) / 1000);
      if (!p.active) priceProblems.push(`the ${interval} price is archived in Stripe (checkout cannot sell it)`);
      if (p.currency !== 'usd') priceProblems.push(`the ${interval} price is in ${p.currency}, not US dollars`);
      if (p.unit_amount !== want[interval]) priceProblems.push(`the ${interval} price in Stripe is ${p.unit_amount / 100} but the pricing page shows ${want[interval] / 100}`);
      if (p.tax_behavior !== 'inclusive') priceProblems.push(`the ${interval} price no longer includes VAT (tax_behavior ${p.tax_behavior}): buyers would pay more than the page says`);
      if (p.recurring?.interval !== recur) priceProblems.push(`the ${interval} price renews every ${p.recurring?.interval || '?'}`);
      if (PRODUCT_IDS.length && !PRODUCT_IDS.includes(idOf(p.product))) priceProblems.push(`the ${interval} price belongs to a product the website does not know`);
    } catch (e) {
      if (e.status === 401 || e.status === 403) keyProblem = `Stripe refused the website's key (HTTP ${e.status}): it may be expired, rolled or restricted`;
      else priceProblems.push(`the ${interval} price could not be read (${e.message})`);
    }
  }
  out.push(keyProblem ? 'stripe key BROKEN' : 'stripe key ok', priceProblems.length ? `prices WRONG (${priceProblems.length})` : 'prices ok');
  await report('pm-stripe-key', !!keyProblem, 'Stripe refuses the website key', [
    `${keyProblem || ''}. Without it no checkout opens and no renewal can be checked.`,
    'What to do: ask Claude to make a new restricted key in Stripe and put it on the server (LCS_STRIPE_SECRET_KEY).',
  ]);
  await report('pm-prices', priceProblems.length > 0, 'The Stripe prices do not match the pricing page', [
    ...priceProblems.map((p) => `• ${p}`),
    'What to do: ask Claude to compare the prices in Stripe with frontend/config/lemonsqueezy-product-config.ts and fix whichever is wrong.',
  ]);
  const skewBad = skewSec !== null && Math.abs(skewSec) > 120;
  out.push(skewSec === null ? 'clock ?' : `clock ${skewSec >= 0 ? '+' : ''}${skewSec}s`);
  await report('pm-clock', skewBad, "The server's clock is wrong", [
    `The server clock is ${skewSec} seconds off Stripe's. Above 300 seconds every Stripe webhook is refused as too old.`,
    'What to do: ask Claude to fix the time sync on the server (timedatectl / chrony).',
  ]);

  // 4. no payment event failed or got stuck in the last 3 days. processed_at holds UTC wall time (Prisma) while the
  //    database session runs in Europe/Berlin, so compare against now() AT TIME ZONE 'UTC' (a bare now() is 1-2 h off).
  const stuck = await prisma.$queryRaw`
    SELECT stripe_event_id AS id, event_type AS type, status, error_message AS err, processed_at AS at
      FROM webhook_events
     WHERE processed_at > (now() AT TIME ZONE 'UTC') - interval '3 days'
       AND (status = 'failed' OR (status = 'processing' AND processed_at < (now() AT TIME ZONE 'UTC') - interval '10 minutes'))
     ORDER BY processed_at DESC LIMIT 10`;
  const lsStuck = await prisma.$queryRaw`
    SELECT event_id AS id, event_type AS type, status, error_message AS err FROM ls_webhook_events
     WHERE status = 'failed' AND processed_at > (now() AT TIME ZONE 'UTC') - interval '3 days' LIMIT 5`;
  const all = [...stuck.map((e) => ({ ...e, src: 'Stripe' })), ...lsStuck.map((e) => ({ ...e, src: 'Lemon Squeezy' }))];
  out.push(all.length ? `events FAILED (${all.length})` : 'events ok');
  await report('pm-events', all.length > 0, 'A payment event could not be processed', [
    `${all.length} payment event(s) failed or got stuck in the last 3 days, so a purchase, renewal or cancellation may not be recorded:`,
    ...all.map((e) => `• ${e.src} ${e.type} ${e.id}: ${e.status}${e.err ? ` (${String(e.err).slice(0, 140)})` : ''}`),
    'Stripe retries failed deliveries for 3 days and the hourly check repairs subscriptions from Stripe. What to do if this stays: ask Claude to look at the error.',
  ]);
  return out;
}

// ---------- --reconcile ----------

async function listLiveSubscriptions() {
  const subs = [];
  let after = null;
  for (let page = 0; page < 50; page++) {
    const params = { status: 'all', limit: '100', ...(after ? { starting_after: after } : {}) };
    const { json } = await stripe('GET', '/v1/subscriptions', params);
    subs.push(...json.data);
    if (!json.has_more || !json.data.length) break;
    after = json.data[json.data.length - 1].id;
  }
  return subs.filter((s) => PRODUCT_IDS.includes(productIdOf(s)));
}

function rowMatches(row, s) {
  const st = mapStatus(s.status);
  if (row.status !== st) return `status ${row.status} → ${st}`;
  if (!!row.cancelAtPeriodEnd !== cancelsAtPeriodEnd(s)) return `cancel-at-period-end ${!!row.cancelAtPeriodEnd} → ${cancelsAtPeriodEnd(s)}`;
  if (st !== 'canceled') {
    const pe = periodEndOf(s);
    if (pe && (!row.currentPeriodEnd || Math.abs(new Date(row.currentPeriodEnd).getTime() - pe.getTime()) > 86400 * 1000)) {
      return `period end ${row.currentPeriodEnd ? new Date(row.currentPeriodEnd).toISOString().slice(0, 10) : 'none'} → ${pe.toISOString().slice(0, 10)}`;
    }
  }
  return null;
}

async function reconcile(prisma) {
  const state = loadState();
  const out = [];
  const subs = await listLiveSubscriptions();
  const rows = await prisma.subscription.findMany({ where: { stripeSubscriptionId: { not: null } }, include: { user: { select: { id: true, email: true, isAdmin: true, subscriptionTier: true } } } });
  const byStripeId = new Map((DRY && POISON === 'hide-rows' ? [] : rows).map((r) => [r.stripeSubscriptionId, r]));
  const repairs = [];
  const unresolved = [];

  for (const s of subs) {
    const row = byStripeId.get(s.id);
    if (row) {
      const diff = rowMatches(row, s);
      if (diff) repairs.push({ s, why: `recorded with an old state (${diff})`, type: 'customer.subscription.updated', object: s });
      continue;
    }
    if (!stillBills(s)) continue; // ended or ending, never ours to file (old seller-era ones, refunded duplicates)
    if (s.metadata?.source === 'lcs-checkout' && !s.metadata?.user_id) {
      // an anonymous purchase whose checkout was never filed: replay the checkout itself (creates the account + e-mail)
      let session = null;
      try {
        session = (await stripe('GET', '/v1/checkout/sessions', { subscription: s.id, limit: '1' })).json.data[0] || null;
      } catch (e) {
        unresolved.push({ s, why: `not recorded, and its checkout could not be read (${e.message})` });
        continue;
      }
      if (session) repairs.push({ s, why: 'paid but never recorded (anonymous checkout)', type: 'checkout.session.completed', object: session });
      else unresolved.push({ s, why: 'paid but never recorded, and no checkout found for it' });
    } else {
      repairs.push({ s, why: s.metadata?.source === 'lcs-checkout' ? 'paid but never recorded' : 'moved from Lemon Squeezy but not linked yet', type: 'customer.subscription.created', object: s });
    }
  }

  // repair (at most once a day per subscription), then look again
  const now = Date.now();
  for (const r of repairs) {
    const last = state[r.s.id] || 0;
    if (now - last < REPLAY_EVERY_MS) {
      unresolved.push({ s: r.s, why: `${r.why}; a repair was already tried ${Math.round((now - last) / 3600000)} h ago` });
      continue;
    }
    if (DRY) {
      console.log(`  DRY-RUN would repair ${r.s.id}: ${r.why} (replay ${r.type})`);
      continue;
    }
    const res = await replay(r.type, r.object, r.s.id);
    state[r.s.id] = now;
    console.log(`  REPAIR ${r.s.id}: ${r.why} → replayed ${r.type}: HTTP ${res.code} ${res.body}`);
    if (res.code !== 200) unresolved.push({ s: r.s, why: `${r.why}; the repair was refused (HTTP ${res.code} ${res.body})` });
  }
  saveState(state);
  if (!DRY && repairs.length) {
    await new Promise((res) => setTimeout(res, 3000));
    const after = await prisma.subscription.findMany({ where: { stripeSubscriptionId: { in: repairs.map((r) => r.s.id) } } });
    const fixed = new Map(after.map((r) => [r.stripeSubscriptionId, r]));
    for (const r of repairs) {
      if (unresolved.some((u) => u.s.id === r.s.id)) continue;
      const row = fixed.get(r.s.id);
      if (!row) unresolved.push({ s: r.s, why: `${r.why}; still not recorded after the repair` });
      else if (rowMatches(row, r.s)) unresolved.push({ s: r.s, why: `${r.why}; still different after the repair (${rowMatches(row, r.s)})` });
    }
  }

  // database rows that claim a running Stripe subscription Stripe does not have (live mode; admin / internal test rows aside)
  const liveIds = new Set(subs.map((s) => s.id));
  const ghosts = rows.filter((r) => r.planName === LCS_PLAN && usable(r) && !liveIds.has(r.stripeSubscriptionId) && !r.user?.isAdmin && !/@lcs\.internal$/i.test(r.user?.email || ''));

  // paying twice: one customer, two subscriptions that both still bill
  const byCustomer = new Map();
  for (const s of subs.filter(stillBills)) {
    const c = idOf(s.customer);
    byCustomer.set(c, [...(byCustomer.get(c) || []), s]);
  }
  const doubles = [...byCustomer.entries()].filter(([, list]) => list.length > 1);

  // access that does not match the subscription (LCS rows only; admins and legacy plans aside)
  const drift = await prisma.user.findMany({
    where: { isAdmin: false, subscription: { isNot: null } },
    select: { id: true, email: true, subscriptionTier: true, subscription: true },
  });
  const noAccess = drift.filter((u) => usable(u.subscription) && u.subscriptionTier !== 'full');
  const freeAccess = drift.filter((u) => {
    const s = u.subscription;
    const lcs = !!s.lsSubscriptionId || (!!s.stripeSubscriptionId && s.planName === LCS_PLAN);
    return lcs && !usable(s) && u.subscriptionTier === 'full';
  });

  out.push(`${subs.length} live subscriptions`, `${repairs.length} repair(s)${DRY ? ' (dry run)' : ''}`, `${unresolved.length} unresolved`, `${ghosts.length} ghost row(s)`, `${doubles.length} paying twice`, `${noAccess.length} paying without access`, `${freeAccess.length} access without paying`);
  if (DRY) {
    for (const u of unresolved) console.log(`  UNRESOLVED ${u.s.id}: ${u.why}`);
    for (const g of ghosts) console.log(`  GHOST ${g.stripeSubscriptionId} (${g.user?.email}): active here, unknown to Stripe live`);
    for (const [c, list] of doubles) console.log(`  DOUBLE customer ${c}: ${list.map((s) => s.id).join(', ')}`);
    for (const u of noAccess) console.log(`  NO-ACCESS ${u.email}: subscription usable, tier ${u.subscriptionTier}`);
    for (const u of freeAccess) console.log(`  FREE-ACCESS ${u.email}: subscription not usable (${u.subscription.status}), tier full`);
    if (noAccess.length + freeAccess.length > 20) console.log('  (more than 20 tier changes: a real run would alert and change nothing)');
    return out;
  }
  await report('pm-unrecorded', unresolved.length > 0, 'A paying subscriber may have no access', [
    `${unresolved.length} Stripe subscription(s) could not be matched to the website automatically:`,
    ...unresolved.map((u) => `• ${dash('subscriptions', u.s.id)}: ${u.why}`),
    'What to do: ask Claude to link them (scripts/payments/link-stripe-migration.js subscriptions, or by hand).',
  ]);
  await report('pm-ghosts', ghosts.length > 0, 'An account has access from a subscription Stripe does not know', [
    ...ghosts.map((g) => `• ${g.user?.email}: subscription ${g.stripeSubscriptionId} is active here but not in Stripe (live).`),
    'What to do: ask Claude to check these accounts; they may have free access by mistake.',
  ]);
  await report('pm-doubles', doubles.length > 0, 'A customer is paying for two subscriptions', [
    ...doubles.map(([c, list]) => `• customer ${dash('customers', c)}: ${list.map((s) => dash('subscriptions', s.id)).join(' and ')}`),
    'What to do: cancel the newer one immediately and refund its latest payment (or ask Claude to).',
  ]);
  // The tier is DERIVED from the subscription (subscription-sync.ts syncUserTierForUser) but only re-derived when a
  // payment event arrives, and nothing arrives when a cancelled subscription simply runs out or a failed payment's
  // 14-day grace ends: those accounts kept 'full' (6 found on 2026-12-03). Re-derive it here. More than 20 at once
  // would point at a bug in this check rather than at real accounts: then alert only, change nothing.
  const tierFixes = [...noAccess.map((u) => ({ u, to: 'full' })), ...freeAccess.map((u) => ({ u, to: 'free' }))];
  let tierFailed = [];
  if (tierFixes.length && tierFixes.length <= 20) {
    for (const { u, to } of tierFixes) {
      try {
        await prisma.user.update({ where: { id: u.id }, data: { subscriptionTier: to } });
        console.log(`  TIER ${u.email}: ${u.subscriptionTier} → ${to} (subscription ${u.subscription.status})`);
      } catch (e) {
        tierFailed.push(`${u.email}: ${e.message}`);
      }
    }
  } else if (tierFixes.length) {
    tierFailed = tierFixes.map(({ u, to }) => `${u.email} should be ${to}`);
  }
  await report('pm-tier', tierFailed.length > 0, "Some accounts' access does not match their subscription", [
    tierFixes.length > 20 ? `${tierFixes.length} accounts would change at once, which looks like a fault in the check, so nothing was changed:` : 'These accounts could not be corrected automatically:',
    ...tierFailed.slice(0, 25).map((x) => `• ${x}`),
    'What to do: ask Claude to look at it.',
  ]);
  return out;
}

// ---------- main ----------

(async () => {
  const mode = ['--quick', '--reconcile', '--checkout'].find((m) => process.argv.includes(m));
  if (!mode) {
    console.error('usage: payment-monitor.js --quick | --reconcile [--dry-run] | --checkout');
    process.exit(2);
  }
  const prisma = new PrismaClient();
  const stamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
  try {
    let out;
    if (mode === '--quick') out = await quick(prisma);
    else if (mode === '--reconcile') out = await reconcile(prisma);
    else {
      const { problems, summary } = await probeCheckout(3000);
      out = problems.length ? [`checkout FAILED: ${problems.join('; ')}`] : [`checkout ok: ${summary.join('; ')}`];
      await report('pm-checkout', problems.length > 0, 'A buyer may not be able to pay', [
        'The daily test could not open a checkout page the way the pricing button does:',
        ...problems.map((p) => `• ${p}`),
        'What to do: ask Claude to look at it now.',
      ]);
    }
    console.log(`${stamp} payment-monitor ${mode}${DRY ? ' --dry-run' : ''}: ${out.join(' · ')}`);
  } catch (e) {
    console.error(`${stamp} payment-monitor ${mode}: the check itself failed: ${e.message}`);
    await report('pm-monitor-broken', true, 'The payment check itself is failing', [
      `The automatic payment check (${mode}) could not run: ${e.message}.`,
      'Payments may be fine, but nothing is watching them until this is fixed. What to do: ask Claude to look at it.',
    ]);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
  if (!process.exitCode) await clear(`pm-monitor-broken`).catch(() => {});
})();
