'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useAuth } from '@/contexts/auth-context';
import { startCheckout, type CheckoutInterval } from '@/lib/checkout';
import { SUBSCRIPTION_PRODUCT } from '@/config/lemonsqueezy-product-config';
import { pinterestEvents } from '@/components/tracking/PinterestTag';
import { pathFrom } from '@/components/tracking/PathEvents';

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, unknown>) => void };
  }
}

/**
 * The pricing page's buy buttons (commission #2; Stripe Managed Payments from 2026-12, see lib/checkout.ts).
 * A click asks the server for a hosted Stripe Checkout page and goes there; buying works signed out too (the
 * webhook makes the account from the checkout email), and a signed-in teacher's purchase is filed under their account.
 * An admin can open the Stripe sandbox with `?stripe=test` on the pricing page (the server ignores it for others).
 */
/** `top`: the copy directly under the price (the buttons used to stand only at the end of a long card); it leaves out the small print, which the copy at the end keeps */
export default function CheckoutButtons({ top = false }: { top?: boolean } = {}) {
  const t = useTranslations('pricingPage');
  const locale = useLocale();
  const { refreshToken } = useAuth();
  const [busy, setBusy] = useState<CheckoutInterval | null>(null);
  const [notice, setNotice] = useState<'error' | 'already_subscribed' | null>(null);

  function track(interval: CheckoutInterval) {
    try {
      pinterestEvents.checkoutStarted(
        SUBSCRIPTION_PRODUCT.slug,
        interval === 'yearly' ? SUBSCRIPTION_PRODUCT.priceUsd : SUBSCRIPTION_PRODUCT.monthlyPriceUsd
      );
    } catch {
      /* tracking must never block checkout */
    }
    window.umami?.track('checkout-started', { interval, locale, from: pathFrom() });   // from: where the wall or the gate sent the visitor (Part 11.1)
  }

  async function onCheckoutClick(interval: CheckoutInterval) {
    if (busy) return;
    setBusy(interval);
    setNotice(null);
    track(interval);
    const test = new URLSearchParams(window.location.search).get('stripe') === 'test';
    const outcome = await startCheckout({ interval, locale, test, refreshSession: refreshToken });
    if (outcome !== 'redirecting') {
      setNotice(outcome);
      setBusy(null);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={() => onCheckoutClick('yearly')}
        disabled={busy !== null}
        aria-busy={busy === 'yearly'}
        className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-terracotta-400 text-cream-50 font-semibold hover:bg-terracotta-500 transition disabled:opacity-70 disabled:cursor-wait"
      >
        {t('tier.ctaAnnual')}
      </button>
      <button
        type="button"
        onClick={() => onCheckoutClick('monthly')}
        disabled={busy !== null}
        aria-busy={busy === 'monthly'}
        className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-terracotta-400 text-terracotta-500 font-semibold hover:bg-cream-100 transition disabled:opacity-70 disabled:cursor-wait"
      >
        {t('tier.ctaMonthly')}
      </button>
      <p role="status" aria-live="polite" className={notice ? 'text-sm font-semibold text-terracotta-500 leading-relaxed' : 'sr-only'}>
        {notice === 'already_subscribed' ? t('tier.alreadySubscribed') : notice === 'error' ? t('tier.checkoutError') : ''}
      </p>
      {top ? null : <p className="text-sm text-ink-500 leading-relaxed">{t('tier.microcopy')}</p>}
    </div>
  );
}
