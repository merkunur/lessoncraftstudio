#!/usr/bin/env node
/**
 * probe-checkout.js — can a buyer open checkout right now, at the price the website shows? (server; deploy + daily)
 *
 * Asks the website itself (http://127.0.0.1:<port>/api/checkout, the same call the pricing button makes, signed out)
 * for a monthly and a yearly checkout page, then closes each page at once through Stripe (expire), so nothing is
 * left open and nobody is charged. Checks that:
 *   - the website answers with a live Stripe checkout page (key, price ids and Managed Payments all work),
 *   - the amount on that page is the price the pricing page shows (frontend/config/lemonsqueezy-product-config.ts:
 *     priceUsd / monthlyPriceUsd), in US dollars — a price changed in the Stripe dashboard shows up here,
 *   - the page could be closed (the website key still works).
 * Called on 127.0.0.1 because Cloudflare's bot protection challenges command-line requests (real browsers pass).
 *
 * Env: LCS_STRIPE_SECRET_KEY (source frontend/.env.production).
 *   node scripts/payments/probe-checkout.js [--port=3000]        exit 0 = both OK, 1 = a problem (printed)
 */
const fs = require('fs');
const http = require('http');
const path = require('path');

const API_VERSION = '2025-03-31.basil';

function displayedPrices() {
  const src = fs.readFileSync(path.resolve(__dirname, '..', '..', 'frontend', 'config', 'lemonsqueezy-product-config.ts'), 'utf8');
  const y = src.match(/\bpriceUsd:\s*([\d.]+)/);
  const m = src.match(/\bmonthlyPriceUsd:\s*([\d.]+)/);
  if (!y || !m) throw new Error('could not read priceUsd / monthlyPriceUsd from lemonsqueezy-product-config.ts');
  return { yearly: Math.round(Number(y[1]) * 100), monthly: Math.round(Number(m[1]) * 100) };
}

function postLocal(port, pathName, bodyObj) {
  return new Promise((resolve) => {
    const body = JSON.stringify(bodyObj);
    const req = http.request(
      { host: '127.0.0.1', port, path: pathName, method: 'POST', timeout: 30000, headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } },
      (res) => {
        let d = '';
        res.on('data', (c) => (d += c));
        res.on('end', () => resolve({ code: res.statusCode, body: d }));
      },
    );
    req.on('timeout', () => req.destroy(new Error('timeout')));
    req.on('error', (e) => resolve({ code: 0, body: e.message }));
    req.write(body);
    req.end();
  });
}

async function expire(sessionId) {
  const key = process.env.LCS_STRIPE_SECRET_KEY;
  if (!key) throw new Error('LCS_STRIPE_SECRET_KEY is not in the environment');
  const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}/expire`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Stripe-Version': API_VERSION, 'Content-Type': 'application/x-www-form-urlencoded' },
  });
  const json = await res.json().catch(() => null);
  if (!res.ok) throw new Error(`Stripe answered HTTP ${res.status} when closing the page: ${json?.error?.message || ''}`);
  return json;
}

/** Returns a list of problems (empty = OK) and a one-line summary per plan. */
async function probeCheckout(port = 3000) {
  const problems = [];
  const summary = [];
  const want = displayedPrices();
  for (const interval of ['monthly', 'yearly']) {
    const r = await postLocal(port, '/api/checkout', { interval, locale: 'en' });
    let url = null;
    try {
      url = JSON.parse(r.body).url;
    } catch {
      /* below */
    }
    const id = url && (String(url).match(/cs_live_[A-Za-z0-9]+/) || [])[0];
    if (r.code !== 200 || !id) {
      problems.push(`the ${interval} checkout did not open: the website answered HTTP ${r.code} ${String(r.body).slice(0, 120)}`);
      continue;
    }
    try {
      const s = await expire(id);
      const amount = Number(s.amount_total ?? s.amount_subtotal ?? -1);
      const currency = String(s.currency || '').toLowerCase();
      if (s.status !== 'expired') problems.push(`the ${interval} checkout page could not be closed (status ${s.status})`);
      if (currency !== 'usd') problems.push(`the ${interval} checkout is in ${currency || '?'} instead of US dollars`);
      if (amount !== want[interval]) problems.push(`the ${interval} checkout charges ${amount / 100} but the pricing page shows ${want[interval] / 100}`);
      summary.push(`${interval} ${amount / 100} ${currency} (closed)`);
    } catch (e) {
      problems.push(`the ${interval} checkout opened but checking it failed: ${e.message}`);
    }
  }
  return { problems, summary };
}

module.exports = { probeCheckout, displayedPrices };

if (require.main === module) {
  const portArg = process.argv.find((a) => a.startsWith('--port='));
  const port = portArg ? Number(portArg.slice(7)) : 3000;
  probeCheckout(port).then(({ problems, summary }) => {
    if (problems.length) {
      console.error(`CHECKOUT PROBE FAILED (port ${port}):\n  - ${problems.join('\n  - ')}`);
      process.exit(1);
    }
    console.log(`CHECKOUT PROBE: OK on port ${port} — ${summary.join('; ')}`);
  });
}
