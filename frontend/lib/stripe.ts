/**
 * Stripe (Managed Payments) helpers — server only. Added 2026-12 for the move off Lemon Squeezy, which stops
 * processing payments on 31 Mar 2027 (plan: ~/.claude/plans/lemon-squeezy-is-closing-serialized-kahn-…md).
 *
 * No Stripe npm package (CLAUDE.md §10.3): the REST API is called with fetch and form-encoded bodies, and webhook
 * signatures are checked by hand, the same way the Lemon Squeezy route checks its own.
 *
 * Two modes run side by side on production:
 *   live — LCS_STRIPE_SECRET_KEY / LCS_STRIPE_WEBHOOK_SECRET, every real buyer;
 *   test — LCS_STRIPE_TEST_SECRET_KEY / LCS_STRIPE_TEST_WEBHOOK_SECRET, the Stripe sandbox, reachable only by an admin who
 *          asks for it (pricing page ?stripe=test) and by the deploy canary.
 * A webhook event says which mode it belongs to (`livemode`); it must also carry that mode's signature.
 * The names are LCS_-prefixed because the seller era (Oct 2025 - Feb 2026, same Stripe account) left stale
 * STRIPE_SECRET_KEY / STRIPE_WEBHOOK_SECRET values in the server env; these names can never pick them up.
 */
import crypto from 'crypto';

export type StripeMode = 'live' | 'test';

/**
 * Managed Payments needs API version 2025-03-31.basil or later. From basil on, a subscription's period dates live on
 * its items and an invoice's subscription id under `parent.subscription_details`; the readers below accept both the
 * old and the new place, so the webhook endpoint's own version (set in the Stripe dashboard) may differ from this one.
 */
export const STRIPE_API_VERSION = process.env.LCS_STRIPE_API_VERSION || '2025-03-31.basil';

export const SITE_URL = 'https://www.lessoncraftstudio.com';

const SIGNATURE_TOLERANCE_SECONDS = 300;

export function stripeSecretKey(mode: StripeMode): string | undefined {
  return mode === 'live' ? process.env.LCS_STRIPE_SECRET_KEY : process.env.LCS_STRIPE_TEST_SECRET_KEY;
}

// ==========================================
// REST
// ==========================================

/** Flattens nested params into Stripe's form encoding: a[b][0][c]=v. Undefined/null values are left out. */
export function encodeStripeForm(params: Record<string, unknown>): string {
  const pairs: string[] = [];
  const walk = (prefix: string, value: unknown) => {
    if (value === undefined || value === null) return;
    if (Array.isArray(value)) {
      value.forEach((v, i) => walk(`${prefix}[${i}]`, v));
    } else if (typeof value === 'object' && !(value instanceof Date)) {
      for (const [k, v] of Object.entries(value as Record<string, unknown>)) walk(prefix ? `${prefix}[${k}]` : k, v);
    } else {
      const v = value instanceof Date ? Math.floor(value.getTime() / 1000) : value;
      pairs.push(`${encodeURIComponent(prefix)}=${encodeURIComponent(String(v))}`);
    }
  };
  walk('', params);
  return pairs.join('&');
}

export class StripeApiError extends Error {
  constructor(message: string, public status: number, public code?: string) {
    super(message);
  }
}

/** One Stripe API call. Throws StripeApiError on a non-2xx answer, a missing key, or a 15-second timeout. */
export async function stripeRequest<T = any>(
  mode: StripeMode,
  method: 'GET' | 'POST' | 'DELETE',
  path: string,
  params?: Record<string, unknown>,
  opts: { idempotencyKey?: string } = {}
): Promise<T> {
  const key = stripeSecretKey(mode);
  if (!key) throw new StripeApiError(`Stripe ${mode} secret key is not set`, 0, 'missing_key');
  const body = params ? encodeStripeForm(params) : '';
  const url = method === 'GET' && body ? `https://api.stripe.com${path}?${body}` : `https://api.stripe.com${path}`;
  const headers: Record<string, string> = {
    Authorization: `Bearer ${key}`,
    'Stripe-Version': STRIPE_API_VERSION,
  };
  if (method !== 'GET') headers['Content-Type'] = 'application/x-www-form-urlencoded';
  if (opts.idempotencyKey) headers['Idempotency-Key'] = opts.idempotencyKey;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(url, {
      method,
      headers,
      body: method === 'GET' ? undefined : body,
      signal: ctrl.signal,
      cache: 'no-store',
    });
    const json: any = await res.json().catch(() => null);
    if (!res.ok) {
      const err = json?.error || {};
      throw new StripeApiError(err.message || `Stripe HTTP ${res.status}`, res.status, err.code || err.type);
    }
    return json as T;
  } catch (e: any) {
    if (e instanceof StripeApiError) throw e;
    throw new StripeApiError(`Stripe request failed: ${e?.message || e}`, 0, 'network');
  } finally {
    clearTimeout(timer);
  }
}

// ==========================================
// WEBHOOK SIGNATURE
// ==========================================

/**
 * Checks a `Stripe-Signature` header (t=<unix>,v1=<hex>[,v1=…]) against each configured secret: HMAC-SHA256 of
 * `<t>.<raw body>`, constant-time compare, timestamp within 5 minutes. Returns the mode whose secret signed the body,
 * or null. `nowSeconds` is injectable for tests.
 */
export function verifyStripeSignature(
  rawBody: string,
  header: string | null | undefined,
  secrets: { mode: StripeMode; secret: string | undefined }[],
  nowSeconds: number = Math.floor(Date.now() / 1000)
): StripeMode | null {
  if (!header) return null;
  let timestamp = '';
  const signatures: string[] = [];
  for (const part of header.split(',')) {
    const eq = part.indexOf('=');
    if (eq < 0) continue;
    const k = part.slice(0, eq).trim();
    const v = part.slice(eq + 1).trim();
    if (k === 't') timestamp = v;
    else if (k === 'v1') signatures.push(v);
  }
  if (!/^\d+$/.test(timestamp) || signatures.length === 0) return null;
  if (Math.abs(nowSeconds - Number(timestamp)) > SIGNATURE_TOLERANCE_SECONDS) return null;

  for (const { mode, secret } of secrets) {
    if (!secret) continue;
    const expected = crypto.createHmac('sha256', secret).update(`${timestamp}.${rawBody}`).digest('hex');
    for (const sig of signatures) {
      if (sig.length !== expected.length) continue;
      if (crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return mode;
    }
  }
  return null;
}

/** The two configured webhook secrets, in the order they are tried. */
export function stripeWebhookSecrets(): { mode: StripeMode; secret: string | undefined }[] {
  return [
    { mode: 'live', secret: process.env.LCS_STRIPE_WEBHOOK_SECRET },
    { mode: 'test', secret: process.env.LCS_STRIPE_TEST_WEBHOOK_SECRET },
  ];
}

// ==========================================
// OBJECT READERS (old and new API shapes)
// ==========================================

function idOf(v: any): string | null {
  if (!v) return null;
  if (typeof v === 'string') return v;
  return typeof v.id === 'string' ? v.id : null;
}

function dateFromUnix(v: any): Date | null {
  return typeof v === 'number' && Number.isFinite(v) && v > 0 ? new Date(v * 1000) : null;
}

function firstItem(sub: any): any {
  return sub?.items?.data?.[0] || null;
}

/** Period end: on the subscription item since API basil, on the subscription itself before. */
export function periodEndOf(sub: any): Date | null {
  return dateFromUnix(firstItem(sub)?.current_period_end) || dateFromUnix(sub?.current_period_end);
}

export function periodStartOf(sub: any): Date | null {
  return dateFromUnix(firstItem(sub)?.current_period_start) || dateFromUnix(sub?.current_period_start);
}

export function priceIdOf(sub: any): string | null {
  return idOf(firstItem(sub)?.price) || idOf(firstItem(sub)?.plan);
}

export function productIdOf(sub: any): string | null {
  const item = firstItem(sub);
  return idOf(item?.price?.product) || idOf(item?.plan?.product);
}

/** 'yearly' | 'monthly' from the price's recurring interval (migrated subscriptions carry their own prices). */
export function billingIntervalOf(sub: any): 'yearly' | 'monthly' | null {
  const item = firstItem(sub);
  const interval = item?.price?.recurring?.interval || item?.plan?.interval;
  if (interval === 'year') return 'yearly';
  if (interval === 'month') return 'monthly';
  return null;
}

export function customerIdOf(obj: any): string | null {
  return idOf(obj?.customer);
}

/** An invoice's subscription id: under parent.subscription_details since API basil, top-level before. */
export function subscriptionIdOfInvoice(invoice: any): string | null {
  return idOf(invoice?.parent?.subscription_details?.subscription) || idOf(invoice?.subscription);
}

/** True when the subscriber has asked to stop at the end of the paid period (either way Stripe records it). */
export function cancelsAtPeriodEnd(sub: any): boolean {
  return sub?.cancel_at_period_end === true || (typeof sub?.cancel_at === 'number' && sub?.status !== 'canceled');
}

/**
 * True when a subscription will still take money: it is running (active, trialing, past_due or unpaid) and has not
 * been set to stop at the end of its period. Two of these on one account = the teacher pays twice.
 */
export function stillBills(sub: any): boolean {
  return ['active', 'trialing', 'past_due', 'unpaid'].includes(String(sub?.status || '')) && !cancelsAtPeriodEnd(sub);
}

export function canceledAtOf(sub: any): Date | null {
  return dateFromUnix(sub?.canceled_at);
}

export function trialEndOf(sub: any): Date | null {
  return dateFromUnix(sub?.trial_end);
}

/**
 * Stripe subscription status → the schema's status (the same set the Lemon Squeezy route writes):
 * active/trialing → active; past_due/unpaid/paused → past_due; canceled/incomplete_expired → canceled;
 * incomplete → incomplete (a first payment that has not gone through grants nothing).
 */
export function mapStripeStatus(status: string | null | undefined): string {
  switch (status) {
    case 'active':
    case 'trialing':
      return 'active';
    case 'past_due':
    case 'unpaid':
    case 'paused':
      return 'past_due';
    case 'canceled':
    case 'incomplete_expired':
      return 'canceled';
    case 'incomplete':
      return 'incomplete';
    default:
      return String(status || 'incomplete');
  }
}

// ==========================================
// CHECKOUT LOCALE
// ==========================================

/**
 * Site locale → Stripe Checkout locale. Norwegian is bokmål (nb), Portuguese is Brazilian (pt-BR) and Spanish is
 * Mexican, for which Stripe's Latin-American Spanish (es-419) is the closest; the others are the plain codes.
 */
export function stripeCheckoutLocale(siteLocale: string): string {
  switch (siteLocale) {
    case 'no':
      return 'nb';
    case 'pt':
      return 'pt-BR';
    case 'es':
      return 'es-419';
    case 'en':
    case 'de':
    case 'fr':
    case 'it':
    case 'nl':
    case 'sv':
    case 'da':
    case 'fi':
      return siteLocale;
    default:
      return 'auto';
  }
}

export const SITE_LOCALES = ['en', 'de', 'fr', 'es', 'it', 'pt', 'nl', 'sv', 'da', 'no', 'fi'];

export function siteLocaleOr(raw: unknown, fallback = 'en'): string {
  const l = String(raw || '').toLowerCase();
  return SITE_LOCALES.includes(l) ? l : fallback;
}
