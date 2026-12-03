#!/usr/bin/env node
/**
 * check-payment-env.js — the payment settings in frontend/.env.production have the right SHAPE (deploy.sh, pre-build).
 *
 * deploy.sh already refuses to build when a payment variable is missing. This catches the subtler breakages a hand
 * edit of the file can make, none of which shows until a real buyer pays:
 *   - a value in quotes or with spaces (the key or secret then never matches),
 *   - a sandbox key in the live slot or the other way round,
 *   - a value that is not a key / webhook secret / price id at all,
 *   - the same variable written twice (deploy.sh reads the first, the website the last),
 *   - e-mail in "console" mode (no setup e-mails, no sale notices, no alerts would go out),
 *   - the file readable by other accounts on the server (it holds the payment secrets).
 * Prints names and masked prefixes only, never a value.
 *
 *   node scripts/payments/check-payment-env.js [--file=<path>] [--skip-mode]   exit 0 = OK, 1 = a problem
 *   node scripts/payments/check-payment-env.js --poison                        proves every check can fail
 */
const fs = require('fs');
const path = require('path');

const DEFAULT_FILE = path.resolve(__dirname, '..', '..', 'frontend', '.env.production');

const RULES = [
  { name: 'LCS_STRIPE_SECRET_KEY', re: /^(rk|sk)_live_[A-Za-z0-9]{20,}$/, required: true, what: 'a LIVE Stripe key (rk_live_… or sk_live_…)' },
  { name: 'LCS_STRIPE_WEBHOOK_SECRET', re: /^whsec_[A-Za-z0-9]{20,}$/, required: true, what: 'a webhook signing secret (whsec_…)' },
  { name: 'LCS_STRIPE_PRICE_YEARLY', re: /^price_[A-Za-z0-9]{8,}$/, required: true, what: 'a price id (price_…)' },
  { name: 'LCS_STRIPE_PRICE_MONTHLY', re: /^price_[A-Za-z0-9]{8,}$/, required: true, what: 'a price id (price_…)' },
  { name: 'LCS_STRIPE_PRODUCT_IDS', re: /^[A-Za-z0-9][A-Za-z0-9_-]{2,}(,[A-Za-z0-9][A-Za-z0-9_-]{2,})*$/, required: true, what: 'a comma-separated list of product ids' },
  { name: 'LCS_STRIPE_TEST_SECRET_KEY', re: /^(rk|sk)_test_[A-Za-z0-9]{20,}$/, required: false, what: 'a SANDBOX Stripe key (rk_test_… or sk_test_…)' },
  { name: 'LCS_STRIPE_TEST_WEBHOOK_SECRET', re: /^whsec_[A-Za-z0-9]{20,}$/, required: false, what: 'a webhook signing secret (whsec_…)' },
  { name: 'LCS_STRIPE_TEST_PRICE_YEARLY', re: /^price_[A-Za-z0-9]{8,}$/, required: false, what: 'a price id (price_…)' },
  { name: 'LCS_STRIPE_TEST_PRICE_MONTHLY', re: /^price_[A-Za-z0-9]{8,}$/, required: false, what: 'a price id (price_…)' },
  { name: 'LCS_STRIPE_TEST_PRODUCT_IDS', re: /^[A-Za-z0-9][A-Za-z0-9_-]{2,}(,[A-Za-z0-9][A-Za-z0-9_-]{2,})*$/, required: false, what: 'a comma-separated list of product ids' },
  { name: 'LEMONSQUEEZY_WEBHOOK_SECRET', re: /^\S{8,}$/, required: true, what: 'the Lemon Squeezy signing secret' },
  { name: 'LEMONSQUEEZY_API_KEY', re: /^\S{20,}$/, required: true, what: 'the Lemon Squeezy API key' },
  { name: 'LEMONSQUEEZY_STORE_ID', re: /^\d+$/, required: true, what: 'the Lemon Squeezy store number' },
  { name: 'EMAIL_PROVIDER', re: /^(?!console$)\S+$/, required: true, what: 'a real e-mail provider (not "console")' },
  { name: 'SMTP_HOST', re: /^\S+$/, required: true, what: 'the SMTP host' },
  { name: 'SMTP_PASSWORD', re: /^\S+$/, required: true, what: 'the SMTP password' },
  { name: 'EMAIL_REPLY_TO', re: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, required: true, what: 'the address alerts go to' },
];

function mask(v) {
  return v ? `${String(v).slice(0, 8)}…(${String(v).length} chars)` : '(empty)';
}

/** All definitions of each variable, in file order (raw value, quotes and spaces kept). */
function parse(text) {
  const defs = {};
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=(.*)$/);
    if (!m) continue;
    (defs[m[1]] = defs[m[1]] || []).push(m[2]);
  }
  return defs;
}

/** Problems in the file's text (no file-mode check). */
function checkText(text) {
  const defs = parse(text);
  const problems = [];
  for (const r of RULES) {
    const vals = defs[r.name] || [];
    if (!vals.length) {
      if (r.required) problems.push(`${r.name} is missing (should be ${r.what})`);
      continue;
    }
    if (vals.length > 1) problems.push(`${r.name} is written ${vals.length} times (deploy.sh reads the first, the website the last): keep one`);
    for (const raw of vals) {
      if (raw !== raw.trim()) problems.push(`${r.name} has spaces around its value`);
      if (/^["']|["']$/.test(raw.trim())) problems.push(`${r.name} is in quotes: remove them`);
      const v = raw.trim().replace(/^["']|["']$/g, '');
      if (!r.re.test(v)) problems.push(`${r.name} is not ${r.what}: got ${mask(v)}`);
    }
  }
  const live = (defs.LCS_STRIPE_SECRET_KEY || [''])[0].trim();
  const test = (defs.LCS_STRIPE_TEST_SECRET_KEY || [''])[0].trim();
  if (live && test && live === test) problems.push('the live and the sandbox Stripe keys are the same value');
  const lw = (defs.LCS_STRIPE_WEBHOOK_SECRET || [''])[0].trim();
  const tw = (defs.LCS_STRIPE_TEST_WEBHOOK_SECRET || [''])[0].trim();
  if (lw && tw && lw === tw) problems.push('the live and the sandbox webhook secrets are the same value');
  return problems;
}

function checkMode(file) {
  if (process.platform === 'win32') return [];
  const mode = fs.statSync(file).mode & 0o777;
  return mode & 0o077 ? [`${file} is readable by other accounts (mode ${mode.toString(8)}): run chmod 600 on it`] : [];
}

function poison() {
  const good = [
    'LCS_STRIPE_SECRET_KEY=rk_live_' + 'A'.repeat(40),
    'LCS_STRIPE_WEBHOOK_SECRET=whsec_' + 'B'.repeat(32),
    'LCS_STRIPE_PRICE_YEARLY=price_1AbCdEfGhIjK',
    'LCS_STRIPE_PRICE_MONTHLY=price_1ZyXwVuTsRqP',
    'LCS_STRIPE_PRODUCT_IDS=ls-1194166-abc,ls-1194171-def',
    'LCS_STRIPE_TEST_SECRET_KEY=sk_test_' + 'C'.repeat(40),
    'LCS_STRIPE_TEST_WEBHOOK_SECRET=whsec_' + 'D'.repeat(32),
    'LEMONSQUEEZY_WEBHOOK_SECRET=abcdefgh123',
    'LEMONSQUEEZY_API_KEY=' + 'E'.repeat(40),
    'LEMONSQUEEZY_STORE_ID=12345',
    'EMAIL_PROVIDER=resend',
    'SMTP_HOST=smtp.resend.com',
    'SMTP_PASSWORD=re_xyz',
    'EMAIL_REPLY_TO=support@lessoncraftstudio.com',
  ].join('\n');
  const cases = [
    ['a clean file passes', good, 0],
    ['a quoted value', good.replace('LCS_STRIPE_WEBHOOK_SECRET=whsec_', 'LCS_STRIPE_WEBHOOK_SECRET="whsec_') + '"', 1],
    ['a sandbox key in the live slot', good.replace('LCS_STRIPE_SECRET_KEY=rk_live_', 'LCS_STRIPE_SECRET_KEY=rk_test_'), 1],
    ['a live key in the sandbox slot', good.replace('LCS_STRIPE_TEST_SECRET_KEY=sk_test_', 'LCS_STRIPE_TEST_SECRET_KEY=sk_live_'), 1],
    ['a variable written twice', good + '\nLCS_STRIPE_PRICE_YEARLY=price_1Other', 1],
    ['a missing live price', good.replace(/^LCS_STRIPE_PRICE_MONTHLY=.*$/m, ''), 1],
    ['a trailing space', good.replace('LEMONSQUEEZY_STORE_ID=12345', 'LEMONSQUEEZY_STORE_ID=12345 '), 1],
    ['e-mail in console mode', good.replace('EMAIL_PROVIDER=resend', 'EMAIL_PROVIDER=console'), 1],
    ['a product id that is a price', good.replace('LCS_STRIPE_PRICE_YEARLY=price_1AbCdEfGhIjK', 'LCS_STRIPE_PRICE_YEARLY=prod_1AbCdEfGhIjK'), 1],
  ];
  let bad = 0;
  for (const [label, text, expectFail] of cases) {
    const n = checkText(text).length;
    const ok = expectFail ? n > 0 : n === 0;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}: ${n} problem(s)`);
    if (!ok) bad++;
  }
  if (process.platform !== 'win32') {
    const tmp = path.join(require('os').tmpdir(), `lcs-env-poison-${process.pid}`);
    fs.writeFileSync(tmp, good, { mode: 0o644 });
    fs.chmodSync(tmp, 0o644);
    const loose = checkMode(tmp).length > 0;
    fs.chmodSync(tmp, 0o600);
    const tight = checkMode(tmp).length === 0;
    fs.unlinkSync(tmp);
    console.log(`${loose && tight ? 'PASS' : 'FAIL'}  file mode: 644 fails, 600 passes`);
    if (!(loose && tight)) bad++;
  }
  return bad;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.includes('--poison')) {
    const bad = poison();
    console.log(bad ? `check-payment-env --poison: ${bad} check(s) could not fail or pass as they should` : 'check-payment-env --poison: every check fails on its poison and passes a clean file');
    process.exit(bad ? 1 : 0);
  }
  const fileArg = args.find((a) => a.startsWith('--file='));
  const file = fileArg ? fileArg.slice(7) : DEFAULT_FILE;
  if (!fs.existsSync(file)) {
    console.error(`check-payment-env: ${file} does not exist`);
    process.exit(1);
  }
  const problems = [...checkText(fs.readFileSync(file, 'utf8')), ...(args.includes('--skip-mode') ? [] : checkMode(file))];
  if (problems.length) {
    console.error(`⛔ Payment settings problem(s) in ${file}:\n  - ${problems.join('\n  - ')}`);
    process.exit(1);
  }
  console.log(`✅ Payment settings have the right shape (${RULES.length} variables checked${args.includes('--skip-mode') ? '' : ', file mode 600'})`);
}

module.exports = { checkText, checkMode };
