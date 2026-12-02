/**
 * Starting a Teacher subscription from the browser (client helper).
 *
 * 2026-12: Lemon Squeezy closed to new orders (its subscription migration to Stripe started on 2 Dec 2026), so the
 * pricing page buys through Stripe Managed Payments. The browser asks /api/checkout for a hosted Stripe Checkout
 * page and goes there. The server carries the signed-in account (from the session, never from the browser), the
 * buyer's language and the per-locale thank-you page into the checkout; the Stripe webhook files the subscription.
 *
 * `checkout_unavailable` (no Stripe price configured on the server — only before launch) falls back to the old Lemon
 * Squeezy link, whose "sales closed" page can redirect to Stripe. Commission #2's LS link builder (2026-07-03) is kept
 * for that fallback only.
 */
import { SUBSCRIPTION_PRODUCT } from '@/config/lemonsqueezy-product-config';

export type CheckoutInterval = 'yearly' | 'monthly';
export type CheckoutOutcome = 'redirecting' | 'already_subscribed' | 'error';

async function askForCheckout(body: Record<string, unknown>): Promise<Response> {
  const token = typeof window !== 'undefined' ? window.localStorage.getItem('accessToken') : null;
  return fetch('/api/checkout', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });
}

/**
 * Opens the checkout for `interval`. Resolves 'redirecting' once the browser is on its way, or the reason it is not.
 * `refreshSession` is the auth context's refreshToken: called once if the server says the session went stale.
 */
export async function startCheckout(opts: {
  interval: CheckoutInterval;
  locale: string;
  test?: boolean;
  refreshSession?: () => Promise<unknown>;
}): Promise<CheckoutOutcome> {
  const body = { interval: opts.interval, locale: opts.locale, ...(opts.test ? { test: true } : {}) };
  try {
    let res = await askForCheckout(body);
    if (res.status === 401 && opts.refreshSession) {
      try {
        await opts.refreshSession();
      } catch {
        /* a definitive failure signs the browser out; the retry then buys as a guest */
      }
      res = await askForCheckout(body);
    }
    const json: any = await res.json().catch(() => null);
    if (res.ok && typeof json?.url === 'string') {
      window.location.href = json.url;
      return 'redirecting';
    }
    if (json?.error === 'already_subscribed') return 'already_subscribed';
    if (json?.error === 'checkout_unavailable') {
      const fallback = lemonSqueezyFallbackUrl(opts.locale, opts.interval);
      if (fallback) {
        window.location.href = fallback;
        return 'redirecting';
      }
    }
    return 'error';
  } catch {
    return 'error';
  }
}

/** The pre-Stripe Lemon Squeezy buy link (commission #2), used only when the server has no Stripe price yet. */
function lemonSqueezyFallbackUrl(locale: string, interval: CheckoutInterval): string | null {
  const base = interval === 'monthly' ? SUBSCRIPTION_PRODUCT.monthlyBuyNowUrl : SUBSCRIPTION_PRODUCT.buyNowUrl;
  if (!base) return null;
  const url = new URL(base);
  url.searchParams.set('checkout[redirect_url]', `https://www.lessoncraftstudio.com/${locale}/subscribe/thanks`);
  url.searchParams.set('checkout[custom][locale]', locale);
  return url.toString();
}
