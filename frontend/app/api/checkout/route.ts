/**
 * POST /api/checkout — start a Teacher subscription on Stripe Managed Payments (2026-12; Lemon Squeezy closed to new
 * orders on 2 Dec 2026 when its subscription migration started).
 *
 * Body: { interval: 'yearly' | 'monthly', locale: '<site locale>', test?: true }
 * Answer: { url } — the hosted Stripe Checkout page; the pricing page sends the browser there.
 *
 * Signing in is optional, as it was with Lemon Squeezy: a signed-in teacher's id rides the checkout
 * (client_reference_id + metadata) so the webhook files the subscription under that account whatever email is typed;
 * an anonymous buyer gets an account made from the checkout email. `test: true` uses the Stripe sandbox and is
 * honoured for admins only.
 *
 * Managed Payments rules (docs.stripe.com/payments/managed-payments): `managed_payments[enabled]=true`; NOT allowed:
 * automatic_tax, payment_method_types, tax_id_collection, invoice_creation, customer_update[name|address],
 * subscription_data.invoice_settings / default_tax_rates. Stripe is the seller and handles VAT.
 */
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { extractBearerToken, verifyAccessToken } from '@/lib/auth-utils';
import { type StripeMode, stripeRequest, stripeCheckoutLocale, siteLocaleOr, SITE_URL, StripeApiError } from '@/lib/stripe';
import { stripeProductIds } from '@/config/stripe-product-config';
import { hasLcsBilling, isSubscriptionUsable } from '@/lib/entitlements';

export const dynamic = 'force-dynamic';

/** Stripe requires a trial to end at least 48 hours ahead; a shorter remainder is simply not carried over. */
const MIN_TRIAL_SECONDS = 2 * 24 * 60 * 60 + 300;

/**
 * The signed-in user. No token → anonymous (allowed). A token that no longer verifies → 'invalid': the browser
 * refreshes its session and asks again, so a signed-in teacher's purchase is never filed under a fresh account
 * just because their access token expired on the pricing page.
 */
async function optionalUser(request: NextRequest) {
  const token = extractBearerToken(request.headers.get('authorization'));
  if (!token) return null;
  const payload = verifyAccessToken(token);
  if (!payload) return 'invalid' as const;
  const session = await prisma.session.findFirst({
    where: { token, userId: payload.userId, expiresAt: { gt: new Date() } },
    select: { id: true },
  });
  if (!session) return 'invalid' as const;
  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    select: { id: true, email: true, isAdmin: true, stripeCustomerId: true, subscription: true },
  });
  return user || ('invalid' as const);
}

export async function POST(request: NextRequest) {
  let body: any = {};
  try {
    body = await request.json();
  } catch {
    /* empty body → defaults */
  }
  const interval: 'yearly' | 'monthly' = body?.interval === 'monthly' ? 'monthly' : 'yearly';
  const locale = siteLocaleOr(body?.locale);

  const signedIn = await optionalUser(request);
  if (signedIn === 'invalid') return NextResponse.json({ error: 'session_invalid' }, { status: 401 });
  const user = signedIn;
  const isAdmin = !!user?.isAdmin || user?.email?.toLowerCase() === 'admin@lessoncraftstudio.com';
  const mode: StripeMode = body?.test === true && isAdmin ? 'test' : 'live';

  const ids = stripeProductIds(mode);
  const price = interval === 'monthly' ? ids.priceMonthly : ids.priceYearly;
  if (!price) {
    console.error(`checkout: no ${mode} Stripe price configured for ${interval}`);
    return NextResponse.json({ error: 'checkout_unavailable' }, { status: 503 });
  }

  const held = user?.subscription as any;
  // Already paying through Stripe: a second subscription would charge twice.
  if (mode === 'live' && held?.stripeSubscriptionId && hasLcsBilling(held) && isSubscriptionUsable({ subscription: held }) && held.status !== 'canceled') {
    return NextResponse.json({ error: 'already_subscribed' }, { status: 409 });
  }

  // Still paid up through Lemon Squeezy (the PayPal subscribers LS could not move): the Stripe subscription starts
  // with a trial up to the date already paid for, and the webhook stops the LS renewal. Nobody pays twice.
  let trialEnd: number | undefined;
  if (held?.lsSubscriptionId && !held?.stripeSubscriptionId && isSubscriptionUsable({ subscription: held }) && held.currentPeriodEnd) {
    const end = Math.floor(new Date(held.currentPeriodEnd).getTime() / 1000);
    if (end - Math.floor(Date.now() / 1000) > MIN_TRIAL_SECONDS) trialEnd = end;
  }

  const metadata: Record<string, string> = { locale, source: 'lcs-checkout' };
  if (user?.id) metadata.user_id = user.id;

  const params: Record<string, unknown> = {
    mode: 'subscription',
    line_items: [{ price, quantity: 1 }],
    managed_payments: { enabled: true },
    success_url: `${SITE_URL}/${locale}/subscribe/thanks`,
    cancel_url: `${SITE_URL}/${locale}/pricing`,
    locale: stripeCheckoutLocale(locale),
    client_reference_id: user?.id,
    metadata,
    subscription_data: { metadata, ...(trialEnd ? { trial_end: trialEnd } : {}) },
  };

  // A returning Stripe customer keeps their customer record; otherwise the account email is prefilled.
  const withCustomer = mode === 'live' && user?.stripeCustomerId ? { ...params, customer: user.stripeCustomerId } : null;
  const withEmail = user?.email ? { ...params, customer_email: user.email } : params;

  try {
    let session: any;
    try {
      session = await stripeRequest(mode, 'POST', '/v1/checkout/sessions', withCustomer || withEmail);
    } catch (e) {
      if (!withCustomer) throw e;
      console.warn(`checkout: session with customer ${user?.stripeCustomerId} failed (${(e as Error).message}); retrying with the email`);
      session = await stripeRequest(mode, 'POST', '/v1/checkout/sessions', withEmail);
    }
    if (!session?.url) throw new Error('Stripe returned no checkout url');
    return NextResponse.json({ url: session.url });
  } catch (e: any) {
    const detail = e instanceof StripeApiError ? `${e.status} ${e.code || ''} ${e.message}` : String(e?.message || e);
    console.error(`checkout: could not create a ${mode} ${interval} session: ${detail}`);
    return NextResponse.json({ error: 'checkout_failed' }, { status: 502 });
  }
}
