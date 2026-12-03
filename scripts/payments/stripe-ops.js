#!/usr/bin/env node
/**
 * stripe-ops.js — operator/Claude tool for the Stripe Managed Payments account (2026-12). Runs on the PC only.
 *
 * Reads the admin key from C:\Users\rkgen\.lcs-secrets\stripe-<live|sandbox>.txt (line STRIPE_ADMIN_KEY=…; the
 * live file also holds the website's restricted key). Never prints a secret: keys are shown as prefix…last4.
 *
 *   node scripts/payments/stripe-ops.js <live|sandbox> overview
 *       account, API version, products + prices (tax behaviour, tax code), webhook endpoints, portal configs
 *   node scripts/payments/stripe-ops.js <live|sandbox> get </v1/path> [k=v …]
 *   node scripts/payments/stripe-ops.js <live|sandbox> post </v1/path> k=v [k=v …]   (writes; say what and why first)
 *   node scripts/payments/stripe-ops.js <live|sandbox> refund-and-cancel <sub_…> [--confirm]
 *       a refund request (the 14-day rule, or a double purchase): ends the subscription NOW and refunds its latest
 *       payment in full. Without --confirm it only shows what it would do. A refund alone does NOT stop renewals or
 *       access, so the two always go together (docs/ops/payments-runbook.md).
 *
 * The website itself never uses this key; it holds LCS_STRIPE_SECRET_KEY (restricted) in the server env.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');

const API_VERSION = '2025-03-31.basil';

function readSecrets(mode) {
  const file = path.join(os.homedir(), '.lcs-secrets', mode === 'live' ? 'stripe-live.txt' : 'stripe-sandbox.txt');
  const out = {};
  for (const raw of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const m = line.match(/^([A-Za-z0-9_-]+)\s*[:=]\s*(\S+)$/);
    if (m) out[m[1].toUpperCase().replace(/-/g, '_')] = m[2];
  }
  return out;
}

function mask(v) {
  return v ? `${String(v).slice(0, 8)}…${String(v).slice(-4)}` : '(none)';
}

function encode(params, prefix = '', pairs = []) {
  for (const [k, v] of Object.entries(params)) {
    const key = prefix ? `${prefix}[${k}]` : k;
    if (v === undefined || v === null) continue;
    if (typeof v === 'object') encode(v, key, pairs);
    else pairs.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(v))}`);
  }
  return pairs;
}

async function stripe(key, method, p, params = {}) {
  const body = encode(params).join('&');
  const url = `https://api.stripe.com${p}${method === 'GET' && body ? `?${body}` : ''}`;
  const res = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${key}`,
      'Stripe-Version': API_VERSION,
      ...(method === 'GET' ? {} : { 'Content-Type': 'application/x-www-form-urlencoded' }),
    },
    body: method === 'GET' ? undefined : body,
  });
  const json = await res.json().catch(() => null);
  if (!res.ok) throw new Error(`${method} ${p} → HTTP ${res.status}: ${json?.error?.message || ''} (${json?.error?.code || json?.error?.type || ''})`);
  return json;
}

/** k=v pairs; dotted keys (a.b=1) become nested a[b]=1; numeric segments index arrays. */
function parseKv(args) {
  const o = {};
  for (const a of args) {
    const i = a.indexOf('=');
    if (i < 0) continue;
    const parts = a.slice(0, i).split('.');
    let cur = o;
    parts.forEach((pt, j) => {
      if (j === parts.length - 1) cur[pt] = a.slice(i + 1);
      else cur = cur[pt] = cur[pt] || {};
    });
  }
  return o;
}

async function overview(key) {
  const acct = await stripe(key, 'GET', '/v1/account').catch((e) => ({ error: e.message }));
  console.log('ACCOUNT:', acct.error || `${acct.id} · ${acct.business_profile?.name || acct.settings?.dashboard?.display_name || ''} · country ${acct.country} · default ${acct.default_currency} · descriptor "${acct.settings?.payments?.statement_descriptor || ''}" · support ${acct.business_profile?.support_email || '(none)'}`);
  const products = await stripe(key, 'GET', '/v1/products', { limit: 100, active: 'true' });
  console.log(`\nPRODUCTS (${products.data.length} active):`);
  for (const p of products.data) {
    console.log(`  ${p.id} · "${p.name}" · tax_code ${p.tax_code?.id || p.tax_code || '(none)'} · default_price ${p.default_price || '-'} · metadata ${JSON.stringify(p.metadata)}`);
    const prices = await stripe(key, 'GET', '/v1/prices', { product: p.id, limit: 100 });
    for (const pr of prices.data) {
      console.log(`      ${pr.id} · ${pr.active ? 'active' : 'inactive'} · ${(pr.unit_amount ?? 0) / 100} ${pr.currency} · ${pr.recurring ? `every ${pr.recurring.interval_count} ${pr.recurring.interval}` : 'one-off'} · tax_behavior ${pr.tax_behavior} · nickname ${pr.nickname || '-'} · created ${new Date(pr.created * 1000).toISOString().slice(0, 10)}`);
    }
  }
  const hooks = await stripe(key, 'GET', '/v1/webhook_endpoints', { limit: 100 });
  console.log(`\nWEBHOOK ENDPOINTS (${hooks.data.length}):`);
  for (const h of hooks.data) console.log(`  ${h.id} · ${h.status} · ${h.url} · api ${h.api_version || 'account default'} · events ${h.enabled_events.join(',')}`);
  const portal = await stripe(key, 'GET', '/v1/billing_portal/configurations', { limit: 10 }).catch((e) => ({ error: e.message }));
  console.log(`\nPORTAL CONFIGS:`, portal.error || '');
  for (const c of portal.data || []) console.log(`  ${c.id} · default ${c.is_default} · active ${c.active} · cancel ${c.features?.subscription_cancel?.enabled} · payment_method_update ${c.features?.payment_method_update?.enabled} · invoice_history ${c.features?.invoice_history?.enabled}`);
  const subs = await stripe(key, 'GET', '/v1/subscriptions', { limit: 100, status: 'all' });
  const byStatus = {};
  for (const s of subs.data) byStatus[s.status] = (byStatus[s.status] || 0) + 1;
  console.log(`\nSUBSCRIPTIONS (first 100): ${JSON.stringify(byStatus)}`);
  const cust = await stripe(key, 'GET', '/v1/customers', { limit: 100 });
  console.log(`CUSTOMERS (first 100): ${cust.data.length}${cust.has_more ? '+' : ''}`);
}

async function refundAndCancel(key, subId, confirm) {
  if (!/^sub_[A-Za-z0-9]+$/.test(String(subId || ''))) throw new Error('give a subscription id: refund-and-cancel sub_… [--confirm]');
  const sub = await stripe(key, 'GET', `/v1/subscriptions/${subId}`, { 'expand[]': 'customer' });
  const inv = sub.latest_invoice ? await stripe(key, 'GET', `/v1/invoices/${sub.latest_invoice}`) : null;
  const pays = inv ? await stripe(key, 'GET', '/v1/invoice_payments', { invoice: inv.id }) : { data: [] };
  const paid = pays.data.find((x) => x.status === 'paid' && x.payment?.payment_intent);
  const pi = paid ? paid.payment.payment_intent : null;
  const amount = inv ? `${(inv.amount_paid / 100).toFixed(2)} ${String(inv.currency).toUpperCase()}` : '-';
  const charge = pi ? (await stripe(key, 'GET', `/v1/payment_intents/${pi}`, { 'expand[]': 'latest_charge' })).latest_charge : null;
  const left = charge ? charge.amount - (charge.amount_refunded || 0) : 0;
  const leftText = `${(left / 100).toFixed(2)} ${String(charge?.currency || inv?.currency || '').toUpperCase()}`;
  console.log(`subscription ${sub.id}: status ${sub.status}${sub.cancel_at_period_end ? ' (ends at period end)' : ''}, customer ${sub.customer?.email || sub.customer?.id}`);
  console.log(`latest invoice ${inv ? inv.id : '-'}: paid ${amount} on ${inv?.status_transitions?.paid_at ? new Date(inv.status_transitions.paid_at * 1000).toISOString().slice(0, 10) : '-'}; payment ${pi || 'none found'}${charge?.amount_refunded ? `; already refunded ${(charge.amount_refunded / 100).toFixed(2)}` : ''}`);
  if (!confirm) {
    console.log(`
would: ${sub.status === 'canceled' ? 'leave the subscription (already ended)' : 'end the subscription now'}; ${left > 0 ? `refund ${leftText} (everything not yet refunded)` : 'refund nothing (no payment, or already refunded in full)'}`);
    console.log('run again with --confirm to do it');
    return;
  }
  if (sub.status !== 'canceled') {
    const c = await stripe(key, 'DELETE', `/v1/subscriptions/${sub.id}`, { prorate: 'false' });
    console.log(`ended the subscription: status ${c.status}`);
  }
  if (pi && left > 0) {
    const r = await stripe(key, 'POST', '/v1/refunds', { payment_intent: pi, 'metadata[reason]': 'lcs refund-and-cancel' });
    console.log(`refund ${r.id}: ${r.status}, ${(r.amount / 100).toFixed(2)} ${String(r.currency).toUpperCase()}`);
  }
}

(async () => {
  const [mode, cmd, p, ...rest] = process.argv.slice(2);
  if (!['live', 'sandbox'].includes(mode) || !cmd) {
    console.error('usage: stripe-ops.js <live|sandbox> <overview|get|post|delete|refund-and-cancel> [path|sub_…] [k=v …|--confirm]');
    process.exit(2);
  }
  const secrets = readSecrets(mode);
  const key = secrets.STRIPE_ADMIN_KEY;
  if (!key) throw new Error(`no STRIPE_ADMIN_KEY in the ${mode} file`);
  console.log(`[${mode}] admin key ${mask(key)}; other entries: ${Object.keys(secrets).filter((k) => k !== 'STRIPE_ADMIN_KEY').map((k) => `${k}=${mask(secrets[k])}`).join(', ') || '(none)'}\n`);
  if (cmd === 'overview') return overview(key);
  if (cmd === 'refund-and-cancel') return refundAndCancel(key, p, rest.includes('--confirm'));
  if (cmd === 'get' || cmd === 'post' || cmd === 'delete') {
    // Git Bash rewrites a leading /v1/… into a Windows path (C:/Program Files/Git/v1/…): keep only the API path.
    const slashed = String(p || '').split('\\').join('/');
    const at = slashed.indexOf('v1/');
    if (at < 0) throw new Error(`path must contain v1/…, got ${p}`);
    const apiPath = '/' + slashed.slice(at);
    const json = await stripe(key, cmd.toUpperCase(), apiPath, parseKv(rest));
    console.log(JSON.stringify(json, null, 2));
    return;
  }
  throw new Error(`unknown command ${cmd}`);
})().catch((e) => {
  console.error('ERROR:', e.message, e.cause ? `(cause: ${e.cause.code || ''} ${e.cause.message || e.cause})` : '');
  process.exit(1);
});
