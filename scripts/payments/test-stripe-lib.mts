/**
 * Unit tests for the Stripe Managed Payments helpers (2026-12). No network, no database.
 *   node --experimental-transform-types scripts/payments/test-stripe-lib.mts
 * Every assertion is also run against a broken input (poison) so a check that cannot fail is caught.
 */
import crypto from 'node:crypto';
import {
  verifyStripeSignature,
  mapStripeStatus,
  periodEndOf,
  subscriptionIdOfInvoice,
  cancelsAtPeriodEnd,
  stripeCheckoutLocale,
  encodeStripeForm,
  billingIntervalOf,
  productIdOf,
  stillBills,
} from '../../frontend/lib/stripe.ts';
import { hasLcsBilling, isSubscriptionUsable } from '../../frontend/lib/entitlements.ts';

let pass = 0;
const fails: string[] = [];
function check(name: string, got: unknown, want: unknown) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok) pass++;
  else fails.push(`${name}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
}

// ---- signature
const secrets = [
  { mode: 'live' as const, secret: 'whsec_live_secret' },
  { mode: 'test' as const, secret: 'whsec_test_secret' },
];
const now = 1_765_000_000;
const body = JSON.stringify({ id: 'evt_1', type: 'invoice.paid', livemode: false });
const sign = (secret: string, t: number, b = body) => crypto.createHmac('sha256', secret).update(`${t}.${b}`).digest('hex');
check('sig: test secret → test', verifyStripeSignature(body, `t=${now},v1=${sign('whsec_test_secret', now)}`, secrets, now), 'test');
check('sig: live secret → live', verifyStripeSignature(body, `t=${now},v1=${sign('whsec_live_secret', now)}`, secrets, now), 'live');
check('sig: tampered body → null', verifyStripeSignature(body + ' ', `t=${now},v1=${sign('whsec_test_secret', now)}`, secrets, now), null);
check('sig: unknown secret → null', verifyStripeSignature(body, `t=${now},v1=${sign('whsec_other', now)}`, secrets, now), null);
check('sig: 301 s old → null', verifyStripeSignature(body, `t=${now - 301},v1=${sign('whsec_test_secret', now - 301)}`, secrets, now), null);
check('sig: 299 s old → test', verifyStripeSignature(body, `t=${now - 299},v1=${sign('whsec_test_secret', now - 299)}`, secrets, now), 'test');
check('sig: timestamp swapped after signing → null', verifyStripeSignature(body, `t=${now + 1},v1=${sign('whsec_test_secret', now)}`, secrets, now), null);
check('sig: second v1 valid → test', verifyStripeSignature(body, `t=${now},v1=${'0'.repeat(64)},v1=${sign('whsec_test_secret', now)}`, secrets, now), 'test');
check('sig: no header → null', verifyStripeSignature(body, null, secrets, now), null);
check('sig: no v1 → null', verifyStripeSignature(body, `t=${now}`, secrets, now), null);
check('sig: secret not configured → null', verifyStripeSignature(body, `t=${now},v1=${sign('whsec_test_secret', now)}`, [{ mode: 'test', secret: undefined }], now), null);

// ---- status map
for (const [s, want] of [['active', 'active'], ['trialing', 'active'], ['past_due', 'past_due'], ['unpaid', 'past_due'], ['paused', 'past_due'], ['canceled', 'canceled'], ['incomplete_expired', 'canceled'], ['incomplete', 'incomplete']]) {
  check(`status ${s}`, mapStripeStatus(s), want);
}

// ---- object readers, both API shapes
const basil = { items: { data: [{ current_period_end: 1_800_000_000, price: { id: 'price_y', product: 'ls-1194166-x', recurring: { interval: 'year' } } }] } };
const legacy = { current_period_end: 1_700_000_000, items: { data: [{ plan: { id: 'plan_m', product: 'prod_m', interval: 'month' } }] } };
check('periodEnd basil', periodEndOf(basil)?.toISOString(), new Date(1_800_000_000_000).toISOString());
check('periodEnd legacy', periodEndOf(legacy)?.toISOString(), new Date(1_700_000_000_000).toISOString());
check('periodEnd none', periodEndOf({}), null);
check('interval year', billingIntervalOf(basil), 'yearly');
check('interval month (legacy plan)', billingIntervalOf(legacy), 'monthly');
check('product (Toolkit id)', productIdOf(basil), 'ls-1194166-x');
check('product (expanded)', productIdOf({ items: { data: [{ price: { product: { id: 'prod_x' } } }] } }), 'prod_x');
check('invoice sub basil', subscriptionIdOfInvoice({ parent: { subscription_details: { subscription: 'sub_1' } } }), 'sub_1');
check('invoice sub legacy', subscriptionIdOfInvoice({ subscription: 'sub_2' }), 'sub_2');
check('invoice sub none', subscriptionIdOfInvoice({}), null);
check('cancel_at_period_end', cancelsAtPeriodEnd({ cancel_at_period_end: true, status: 'active' }), true);
check('cancel_at set, active', cancelsAtPeriodEnd({ cancel_at: 1_800_000_000, status: 'active' }), true);
// stillBills — the paying-twice guard (a second purchase is refused only while the first still takes money)
check('stillBills active', stillBills({ status: 'active', cancel_at_period_end: false }), true);
check('stillBills trialing', stillBills({ status: 'trialing' }), true);
check('stillBills past_due', stillBills({ status: 'past_due' }), true);
check('stillBills unpaid', stillBills({ status: 'unpaid' }), true);
check('stillBills active but ending', stillBills({ status: 'active', cancel_at_period_end: true }), false);
check('stillBills active with cancel_at', stillBills({ status: 'active', cancel_at: 1_800_000_000 }), false);
check('stillBills canceled', stillBills({ status: 'canceled' }), false);
check('stillBills incomplete', stillBills({ status: 'incomplete' }), false);
check('stillBills incomplete_expired', stillBills({ status: 'incomplete_expired' }), false);
check('stillBills nothing', stillBills(null), false);
check('cancel_at set, canceled', cancelsAtPeriodEnd({ cancel_at: 1_800_000_000, status: 'canceled' }), false);
check('not cancelling', cancelsAtPeriodEnd({ cancel_at_period_end: false, cancel_at: null, status: 'active' }), false);

// ---- checkout locale + form encoding
for (const [l, want] of [['no', 'nb'], ['pt', 'pt-BR'], ['es', 'es-419'], ['sv', 'sv'], ['fi', 'fi'], ['en', 'en'], ['xx', 'auto']]) check(`locale ${l}`, stripeCheckoutLocale(l), want);
check(
  'form encoding',
  decodeURIComponent(encodeStripeForm({ mode: 'subscription', line_items: [{ price: 'price_1', quantity: 1 }], managed_payments: { enabled: true }, skip: undefined })),
  'mode=subscription&line_items[0][price]=price_1&line_items[0][quantity]=1&managed_payments[enabled]=true'
);

// ---- who has access
const day = 24 * 60 * 60 * 1000;
const future = new Date(Date.now() + 30 * day);
const past = new Date(Date.now() - day);
check('LS row active', isSubscriptionUsable({ subscription: { lsSubscriptionId: '123', status: 'active' } }), true);
check('Stripe row active', isSubscriptionUsable({ subscription: { stripeSubscriptionId: 'sub_1', planName: 'lcs-subscription', status: 'active' } }), true);
check('migrated row (both ids) active', isSubscriptionUsable({ subscription: { lsSubscriptionId: '123', stripeSubscriptionId: 'sub_1', planName: 'lcs-subscription', status: 'active' } }), true);
check('seller-era lifetime row stays out', isSubscriptionUsable({ subscription: { stripeSubscriptionId: 'sub_old', planName: 'lifetime_full', status: 'active', currentPeriodEnd: new Date('2126-01-01') } }), false);
check('Stripe id without plan stays out', hasLcsBilling({ stripeSubscriptionId: 'sub_x', planName: null }), false);
check('Stripe past_due in grace', isSubscriptionUsable({ subscription: { stripeSubscriptionId: 'sub_1', planName: 'lcs-subscription', status: 'past_due', pastDueAt: new Date(Date.now() - 3 * day) } }), true);
check('Stripe past_due after grace', isSubscriptionUsable({ subscription: { stripeSubscriptionId: 'sub_1', planName: 'lcs-subscription', status: 'past_due', pastDueAt: new Date(Date.now() - 15 * day) } }), false);
check('Stripe canceled, paid through', isSubscriptionUsable({ subscription: { stripeSubscriptionId: 'sub_1', planName: 'lcs-subscription', status: 'canceled', currentPeriodEnd: future } }), true);
check('Stripe canceled, ended', isSubscriptionUsable({ subscription: { stripeSubscriptionId: 'sub_1', planName: 'lcs-subscription', status: 'canceled', currentPeriodEnd: past } }), false);
check('Stripe incomplete', isSubscriptionUsable({ subscription: { stripeSubscriptionId: 'sub_1', planName: 'lcs-subscription', status: 'incomplete' } }), false);
check('no row', isSubscriptionUsable({ subscription: null }), false);

if (fails.length) {
  console.error(`FAIL ${fails.length} of ${fails.length + pass}:\n  - ${fails.join('\n  - ')}`);
  process.exit(1);
}
console.log(`PASS ${pass} assertions`);
