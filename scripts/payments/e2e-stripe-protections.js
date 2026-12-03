#!/usr/bin/env node
/**
 * e2e-stripe-protections.js — end-to-end test of the 2026-12-03 payment protections on PRODUCTION, in the Stripe
 * SANDBOX (no real money). Runs on the PC (sandbox admin key in ~/.lcs-secrets/stripe-sandbox.txt, puppeteer, SSH).
 *
 *   1. an internal test account stripe-e2e-guard@lcs.internal with a throwaway password (bcrypt, made on the server)
 *   2. it buys the monthly plan in a real sandbox checkout (test card 4242…) → row active, tier full
 *   3. PAYING TWICE: it buys again → the website cancels the second subscription in Stripe and keeps the first
 *   4. REFUND: the first payment is refunded in Stripe → the website raises the "Refund" alert (a [TEST] e-mail to
 *      the operator) and the subscription keeps running (a refund alone does not end it)
 *   5. ACCOUNT DELETION: the account signs in and deletes itself (/api/gdpr/delete) → the website cancels the running
 *      subscription in Stripe FIRST, then deletes the account, and scrubs the stored payment events of the address
 *   6. cleanup: whatever is left (subscriptions in the sandbox, the account) is removed
 * The checkouts carry metadata lcs_canary=1, so the "paid twice" alert is logged, not e-mailed. Prints no secret.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const puppeteer = require(path.resolve(__dirname, '..', '..', 'node_modules', 'puppeteer'));

const API_VERSION = '2025-03-31.basil';
const EMAIL = 'stripe-e2e-guard@lcs.internal';
const SSH = ['-i', path.join(os.homedir(), '.ssh', 'id_ed25519'), 'root@65.108.5.250'];

const S = {};
for (const raw of fs.readFileSync(path.join(os.homedir(), '.lcs-secrets', 'stripe-sandbox.txt'), 'utf8').split(/\r?\n/)) {
  const m = raw.trim().match(/^([A-Z0-9_]+)=(\S+)$/);
  if (m) S[m[1]] = m[2];
}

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
function remote(cmd) {
  return execFileSync('ssh', [...SSH, cmd], { encoding: 'utf8' }).trim();
}
function sql(q) {
  return remote(`cd /opt/lessoncraftstudio && set -a && . ./.deploy-env && set +a && PGPASSWORD="$LCS_DB_PASSWORD" psql -h localhost -U lcs_user -d lessoncraftstudio_prod -At -F '|' -c ${JSON.stringify(q)}`);
}
/** POST JSON to the website itself on the server (127.0.0.1:3000; no Cloudflare in between). */
function sitePost(p, body, bearer) {
  const b64 = Buffer.from(JSON.stringify(body)).toString('base64');
  const auth = bearer ? `-H "Authorization: Bearer ${bearer}"` : '';
  const out = remote(`echo ${b64} | base64 -d | curl -s -m 60 -w '\\n%{http_code}' -X POST -H 'Content-Type: application/json' -H 'User-Agent: lcs-e2e' ${auth} --data-binary @- http://127.0.0.1:3000${p}`);
  const i = out.lastIndexOf('\n');
  return { code: Number(out.slice(i + 1)), body: out.slice(0, i) };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fails = [];
const ok = (cond, msg) => { if (cond) console.log(`  ok   ${msg}`); else { console.log(`  FAIL ${msg}`); fails.push(msg); } };
async function waitFor(fn, label, ms = 60000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const v = await fn();
    if (v) return v;
    await sleep(2500);
  }
  console.log(`  (gave up waiting: ${label})`);
  return null;
}

async function buy(userId, tag) {
  const metadata = { user_id: userId, locale: 'en', source: 'lcs-checkout', lcs_canary: '1' };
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
  const browser = await puppeteer.launch({ headless: true, args: ['--lang=en-US'] });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 1100 });
    await page.goto(session.url, { waitUntil: 'networkidle2', timeout: 60000 });
    const fill = async (sel, text) => {
      const el = await page.waitForSelector(sel, { timeout: 15000 }).catch(() => null);
      if (!el) return false;
      await el.click({ clickCount: 3 });
      await el.type(text, { delay: 20 });
      return true;
    };
    const cardTab = await page.$('[data-testid="card-accordion-item-button"], button[aria-label*="Card"], #payment-method-accordion-item-title-card');
    if (cardTab) await cardTab.click().catch(() => {});
    await sleep(800);
    const filled = [await fill('#cardNumber', '4242424242424242'), await fill('#cardExpiry', '1234'), await fill('#cardCvc', '123'), await fill('#billingName', 'Stripe E2E')];
    if (await page.$('#billingCountry')) await page.select('#billingCountry', 'SE').catch(() => {});
    await fill('#billingPostalCode', '11122').catch(() => {});
    if (filled.includes(false)) throw new Error(`${tag}: the checkout form changed (fields ${JSON.stringify(filled)})`);
    const submit = await page.$('button[type="submit"], .SubmitButton');
    if (!submit) throw new Error(`${tag}: no submit button`);
    await submit.click();
    await page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {});
  } finally {
    await browser.close();
  }
  // the subscription Stripe made for this checkout
  const done = await waitFor(async () => {
    const s = await stripe('GET', `/v1/checkout/sessions/${session.id}`);
    return s.status === 'complete' && s.subscription ? s.subscription : null;
  }, `${tag} checkout complete`, 90000);
  console.log(`${tag}: paid (subscription ${String(done).slice(0, 16)}…)`);
  return done;
}

(async () => {
  // 1. the test account, with a throwaway password the test signs in with
  const password = crypto.randomBytes(18).toString('base64url');
  const hash = remote(`cd /opt/lessoncraftstudio/frontend && node -e "process.stdout.write(require('bcryptjs').hashSync(process.argv[1], 10))" ${password}`);
  const CHECKOUT_EMAIL = EMAIL.replace('@lcs.internal', '@example.com');
  const STARTED = Math.floor(Date.now() / 1000) - 5; // only this run's events count below
  if (!/^\$2[aby]\$/.test(hash)) throw new Error('could not hash the test password on the server');
  sql(`delete from users where email='${EMAIL}'`);
  // the hash holds '$' signs: send it base64-encoded so no shell on the way can expand them
  const hash64 = Buffer.from(hash).toString('base64');
  sql(`insert into users (id, email, password_hash, first_name, last_name, email_verified, email_verified_at, created_at, updated_at) values ('stripe_guard_' || substr(md5(random()::text),1,12), '${EMAIL}', convert_from(decode('${hash64}','base64'),'UTF8'), 'Stripe', 'Guard', true, now(), now(), now())`);
  if (sql(`select password_hash from users where email='${EMAIL}'`) !== hash) throw new Error('the test password hash did not arrive intact');
  const userId = sql(`select id from users where email='${EMAIL}'`);
  console.log(`test account ready (${userId.slice(0, 16)}…)`);
  const made = [];
  try {
    // 2. first purchase
    const sub1 = await buy(userId, 'first purchase');
    made.push(sub1);
    const row1 = await waitFor(() => sql(`select stripe_subscription_id||'|'||status from subscriptions where user_id='${userId}' and stripe_subscription_id is not null`), 'row for the first purchase');
    ok(row1 === `${sub1}|active`, `first purchase filed and active (${row1 ? row1.split('|')[1] : 'no row'})`);
    ok((await waitFor(() => (sql(`select subscription_tier from users where id='${userId}'`) === 'full' ? 'full' : null), 'tier full', 20000)) === 'full', 'tier full');

    // 3. paying twice
    const sub2 = await buy(userId, 'second purchase');
    made.push(sub2);
    const cancelled = await waitFor(async () => ((await stripe('GET', `/v1/subscriptions/${sub2}`)).status === 'canceled' ? 'canceled' : null), 'second subscription cancelled', 60000);
    ok(cancelled === 'canceled', 'the second subscription was cancelled in Stripe by the website');
    ok(sql(`select stripe_subscription_id from subscriptions where user_id='${userId}'`) === sub1, 'the account still holds the first subscription');
    ok(sql(`select status from subscriptions where user_id='${userId}'`) === 'active', 'and it is still active');
    ok(sql(`select count(*) from users where email='${CHECKOUT_EMAIL}'`) === '0', 'no second account was created for the checkout address');
    ok((await stripe('GET', `/v1/subscriptions/${sub1}`)).status === 'active', 'the first subscription still runs in Stripe');

    // 4. refund of the first payment
    const s1 = await stripe('GET', `/v1/subscriptions/${sub1}`);
    const pays = await stripe('GET', '/v1/invoice_payments', { invoice: s1.latest_invoice });
    const pi = pays.data.find((x) => x.status === 'paid')?.payment?.payment_intent;
    ok(!!pi, 'the first payment was found');
    if (pi) {
      const since = Math.floor(Date.now() / 1000);
      await stripe('POST', '/v1/refunds', { payment_intent: pi });
      // processed_at holds UTC wall time; the database session runs in Europe/Berlin
      const seen = await waitFor(() => (Number(sql(`select count(*) from webhook_events where event_type='charge.refunded' and status='processed' and processed_at > (to_timestamp(${since}) at time zone 'UTC')`)) > 0 ? 'yes' : null), 'charge.refunded processed', 60000);
      ok(seen === 'yes', 'the website processed the refund event (alert sent: a [TEST] "Refund" e-mail)');
      ok(sql(`select status from subscriptions where user_id='${userId}'`) === 'active', 'a refund alone does not end the subscription');
    }

    // 5. the account deletes itself
    const signin = sitePost('/api/auth/signin', { email: EMAIL, password, deviceId: 'lcs-e2e-' + crypto.randomBytes(6).toString('hex') });
    const token = (() => { try { return JSON.parse(signin.body).accessToken; } catch { return null; } })();
    ok(signin.code === 200 && !!token, `the test account signed in (HTTP ${signin.code}${signin.code === 200 ? '' : ' ' + signin.body.slice(0, 120)})`);
    if (token) {
      const del = sitePost('/api/gdpr/delete', { confirmEmail: EMAIL.toUpperCase() }, token);
      ok(del.code === 200, `the account deleted itself (HTTP ${del.code} ${del.body.slice(0, 120)})`);
      ok((await stripe('GET', `/v1/subscriptions/${sub1}`)).status === 'canceled', 'its running subscription was cancelled in Stripe before the deletion');
      ok(sql(`select count(*) from users where email='${EMAIL}'`) === '0', 'the account is gone');
      const left = sql(`select count(*) from webhook_events where processed_at > (to_timestamp(${STARTED}) at time zone 'UTC') and position('${CHECKOUT_EMAIL}' in lower(payload::text)) > 0`);
      ok(left === '0', `its stored payment events no longer hold the address (${left} left)`);
    }
  } finally {
    // 6. cleanup
    for (const id of made) {
      const s = await stripe('GET', `/v1/subscriptions/${id}`).catch(() => null);
      if (s && s.status !== 'canceled') await stripe('DELETE', `/v1/subscriptions/${id}`).catch(() => {});
    }
    sql(`delete from users where email in ('${EMAIL}', '${CHECKOUT_EMAIL}')`);
  }
  console.log(fails.length ? `\nPROTECTIONS E2E FAILED: ${fails.length} check(s)` : '\nPROTECTIONS E2E PASSED');
  process.exit(fails.length ? 1 : 0);
})().catch((e) => {
  console.error('ERROR:', e.message);
  sql(`delete from users where email='${EMAIL}'`);
  process.exit(1);
});
