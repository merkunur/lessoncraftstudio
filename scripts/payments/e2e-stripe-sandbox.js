#!/usr/bin/env node
/**
 * e2e-stripe-sandbox.js — end-to-end test of the Stripe purchase path on PRODUCTION, in the Stripe SANDBOX (no real
 * money). Runs on the PC (needs the sandbox key in ~/.lcs-secrets/stripe-sandbox.txt, puppeteer, and SSH to the server
 * for the database checks).
 *
 *   1. find/create the internal test account stripe-e2e@lcs.internal on production (verified, cannot log in)
 *   2. create a sandbox Checkout Session exactly as /api/checkout does (managed_payments, VAT-included price,
 *      client_reference_id + metadata user_id), open it in headless Chrome and pay with the test card 4242…
 *   3. wait for the sandbox webhook → production: the account's row must carry the Stripe ids, status active,
 *      tier full
 *   4. cancel at period end (API) → row cancelAtPeriodEnd true, still usable
 *   5. delete the subscription (API) → row canceled
 *   6. clean up: subscription row deleted, tier free, stripeCustomerId cleared (the user stays, bare)
 * Prints no secret and no personal data.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const puppeteer = require(path.resolve(__dirname, '..', '..', 'node_modules', 'puppeteer'));

const API_VERSION = '2025-03-31.basil';
const EMAIL = 'stripe-e2e@lcs.internal';
const SSH = ['-i', path.join(os.homedir(), '.ssh', 'id_ed25519'), 'root@65.108.5.250'];

function secrets() {
  const out = {};
  for (const raw of fs.readFileSync(path.join(os.homedir(), '.lcs-secrets', 'stripe-sandbox.txt'), 'utf8').split(/\r?\n/)) {
    const m = raw.trim().match(/^([A-Z0-9_]+)=(\S+)$/);
    if (m) out[m[1]] = m[2];
  }
  return out;
}
const S = secrets();

function enc(o, p = '', a = []) {
  for (const [k, v] of Object.entries(o)) {
    const key = p ? `${p}[${k}]` : k;
    if (v === undefined || v === null) continue;
    if (Array.isArray(v)) v.forEach((x, i) => (typeof x === 'object' ? enc(x, `${key}[${i}]`, a) : a.push(`${encodeURIComponent(`${key}[${i}]`)}=${encodeURIComponent(x)}`)));
    else if (typeof v === 'object') enc(v, key, a);
    else a.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(v))}`);
  }
  return a.join('&');
}
async function stripe(method, p, params) {
  const body = params ? enc(params) : '';
  const res = await fetch(`https://api.stripe.com${p}${method === 'GET' && body ? `?${body}` : ''}`, {
    method,
    headers: { Authorization: `Bearer ${S.STRIPE_ADMIN_KEY}`, 'Stripe-Version': API_VERSION, ...(method === 'GET' ? {} : { 'Content-Type': 'application/x-www-form-urlencoded' }) },
    body: method === 'GET' ? undefined : body,
  });
  const j = await res.json().catch(() => null);
  if (!res.ok) throw new Error(`${method} ${p} → ${res.status} ${j?.error?.message}`);
  return j;
}

/** Runs SQL on production (read the env there) and returns rows as 'a|b|c' lines. */
function sql(q) {
  const cmd = `cd /opt/lessoncraftstudio && set -a && . ./.deploy-env && set +a && PGPASSWORD="$LCS_DB_PASSWORD" psql -h localhost -U lcs_user -d lessoncraftstudio_prod -At -F '|' -c ${JSON.stringify(q)}`;
  return execFileSync('ssh', [...SSH, cmd], { encoding: 'utf8' }).trim();
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fails = [];
const ok = (cond, msg) => { if (cond) console.log(`  ok   ${msg}`); else { console.log(`  FAIL ${msg}`); fails.push(msg); } };

async function waitFor(fn, label, ms = 60000) {
  const end = Date.now() + ms;
  let last;
  while (Date.now() < end) {
    last = fn();
    if (last) return last;
    await sleep(2000);
  }
  console.log(`  (gave up waiting: ${label})`);
  return null;
}

(async () => {
  // 1. the internal test account
  let userId = sql(`select id from users where email='${EMAIL}'`);
  if (!userId) {
    sql(`insert into users (id, email, password_hash, first_name, last_name, email_verified, email_verified_at, created_at, updated_at) values ('stripe_e2e_' || substr(md5(random()::text),1,12), '${EMAIL}', 'x-e2e-not-a-real-hash-no-login', 'Stripe', 'E2E', true, now(), now(), now())`);
    userId = sql(`select id from users where email='${EMAIL}'`);
  }
  sql(`delete from subscriptions where user_id='${userId}'; update users set subscription_tier='free', stripe_customer_id=null where id='${userId}'`);
  console.log(`test account ready (${userId.slice(0, 14)}…)`);

  // 2. a sandbox checkout made like /api/checkout, paid with the test card
  const metadata = { user_id: userId, locale: 'en', source: 'lcs-checkout' };
  const session = await stripe('POST', '/v1/checkout/sessions', {
    mode: 'subscription',
    line_items: [{ price: S.STRIPE_PRICE_MONTHLY, quantity: 1 }],
    managed_payments: { enabled: true },
    success_url: 'https://www.lessoncraftstudio.com/en/subscribe/thanks',
    cancel_url: 'https://www.lessoncraftstudio.com/en/pricing',
    locale: 'en',
    client_reference_id: userId,
    customer_email: EMAIL.replace('@lcs.internal', '@example.com'),
    metadata,
    subscription_data: { metadata },
  });
  console.log(`sandbox checkout ${session.id.slice(0, 20)}…`);

  const browser = await puppeteer.launch({ headless: true, args: ['--lang=en-US'] });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 1100 });
    await page.goto(session.url, { waitUntil: 'networkidle2', timeout: 60000 });
    const shotDir = path.join(os.tmpdir(), 'lcs-stripe-e2e');
    fs.mkdirSync(shotDir, { recursive: true });
    await page.screenshot({ path: path.join(shotDir, '1-checkout.png'), fullPage: true });
    const fill = async (sel, text) => {
      const el = await page.waitForSelector(sel, { timeout: 15000 }).catch(() => null);
      if (!el) return false;
      await el.click({ clickCount: 3 });
      await el.type(text, { delay: 20 });
      return true;
    };
    // Card tab may need opening when other methods are listed first
    const cardTab = await page.$('[data-testid="card-accordion-item-button"], button[aria-label*="Card"], #payment-method-accordion-item-title-card');
    if (cardTab) await cardTab.click().catch(() => {});
    await sleep(800);
    const filled = {
      number: await fill('#cardNumber', '4242424242424242'),
      expiry: await fill('#cardExpiry', '1234'),
      cvc: await fill('#cardCvc', '123'),
      name: await fill('#billingName', 'Stripe E2E'),
    };
    const country = await page.$('#billingCountry');
    if (country) await page.select('#billingCountry', 'SE').catch(() => {});
    await fill('#billingPostalCode', '11122').catch(() => {});
    console.log(`form fields found: ${JSON.stringify(filled)}`);
    await page.screenshot({ path: path.join(shotDir, '2-filled.png'), fullPage: true });
    const submit = await page.$('button[type="submit"], .SubmitButton');
    if (!submit) throw new Error(`no submit button (screenshots in ${shotDir})`);
    await submit.click();
    await page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {});
    await page.screenshot({ path: path.join(shotDir, '3-after-pay.png'), fullPage: true });
    console.log(`after paying, the browser is on ${new URL(page.url()).host}${new URL(page.url()).pathname}`);
  } finally {
    await browser.close();
  }

  // 3. the webhook files it
  const row = await waitFor(() => sql(`select stripe_subscription_id, plan_name, status, billing_interval, to_char(current_period_end,'YYYY-MM-DD') from subscriptions where user_id='${userId}' and stripe_subscription_id is not null`), 'subscription row');
  ok(!!row, 'webhook created the subscription row');
  let subId = null;
  if (row) {
    const [sid, plan, status, interval, end] = row.split('|');
    subId = sid;
    ok(plan === 'lcs-subscription', `plan lcs-subscription (${plan})`);
    ok(status === 'active', `status active (${status})`);
    ok(interval === 'monthly', `interval monthly (${interval})`);
    ok(!!end, `period end set (${end})`);
  }
  const tier = await waitFor(() => (sql(`select subscription_tier from users where id='${userId}'`) === 'full' ? 'full' : null), 'tier full', 20000);
  ok(tier === 'full', 'tier full');
  ok(!!sql(`select stripe_customer_id from users where id='${userId}'`), 'Stripe customer stored on the account');

  if (subId) {
    // 4. cancel at period end
    await stripe('POST', `/v1/subscriptions/${subId}`, { cancel_at_period_end: 'true' });
    const cancelling = await waitFor(() => (sql(`select cancel_at_period_end from subscriptions where user_id='${userId}'`) === 't' ? 't' : null), 'cancel_at_period_end', 40000);
    ok(cancelling === 't', 'cancel at period end recorded');
    ok(sql(`select subscription_tier from users where id='${userId}'`) === 'full', 'still full while paid through');
    // 5. end it now
    await stripe('DELETE', `/v1/subscriptions/${subId}`);
    const ended = await waitFor(() => (sql(`select status from subscriptions where user_id='${userId}'`) === 'canceled' ? 'canceled' : null), 'canceled', 40000);
    ok(ended === 'canceled', 'deleted subscription → canceled');
    // An ended subscription grants nothing, even though its item period still names next month (a refunded live
    // buyer kept access until the old renewal date before this was checked, 2026-12-03).
    const freed = await waitFor(() => (sql(`select subscription_tier from users where id='${userId}'`) === 'free' ? 'free' : null), 'tier free after delete', 20000);
    ok(freed === 'free', 'access ends when the subscription is deleted (tier free)');
    const end = sql(`select current_period_end < now() + interval '1 minute' from subscriptions where user_id='${userId}'`);
    ok(end === 't', 'period end moved to the moment it ended');
  }

  // 6. clean up
  sql(`delete from subscriptions where user_id='${userId}'; update users set subscription_tier='free', stripe_customer_id=null where id='${userId}'`);
  console.log(fails.length ? `\nE2E FAILED: ${fails.length} check(s)` : '\nE2E PASSED');
  process.exit(fails.length ? 1 : 0);
})().catch((e) => {
  console.error('ERROR:', e.message);
  process.exit(1);
});
