/**
 * Stripe product config — LessonCraftStudio Teacher subscription on Stripe Managed Payments (from 2026-12).
 *
 * The products were copied from Lemon Squeezy by LS's Migration Toolkit: one Yearly and one Monthly product, as in
 * LS (config/lemonsqueezy-product-config.ts). Ids come from env so the sandbox and live differ by env only:
 *   live: LCS_STRIPE_PRICE_YEARLY, LCS_STRIPE_PRICE_MONTHLY, LCS_STRIPE_PRODUCT_IDS (comma-separated)
 *   test: LCS_STRIPE_TEST_PRICE_YEARLY, LCS_STRIPE_TEST_PRICE_MONTHLY, LCS_STRIPE_TEST_PRODUCT_IDS
 * (LCS_-prefixed: the seller era left stale STRIPE_SECRET_KEY / STRIPE_WEBHOOK_SECRET / STRIPE_PRICE_* values in the
 * server env; these names can never pick them up.)
 *
 * The Toolkit gives the products custom ids (ls-<LS product id>-<LS buy-link uuid>), not prod_…; any plain id is accepted.
 * New sales use VAT-INCLUSIVE prices made on 3 Dec 2026 (operator: "VAT included"); the Toolkit's copied prices are
 * tax-exclusive and stay for what was already sold on them.
 *
 * A subscription is ours when its PRODUCT is listed. Prices cannot decide: every subscription the Toolkit migrates
 * gets its own new price (so it keeps the amount it was paying), on the same product. Server only (reads env).
 */
import type { StripeMode } from '@/lib/stripe';

export interface StripeProductIds {
  priceYearly: string | null;
  priceMonthly: string | null;
  productIds: string[];
}

function list(raw: string | undefined): string[] {
  return (raw || '')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => /^[A-Za-z0-9][A-Za-z0-9_-]{2,}$/.test(s));
}

function priceOrNull(raw: string | undefined): string | null {
  const v = (raw || '').trim();
  return /^price_[A-Za-z0-9]+$/.test(v) ? v : null;
}

export function stripeProductIds(mode: StripeMode): StripeProductIds {
  if (mode === 'live') {
    return {
      priceYearly: priceOrNull(process.env.LCS_STRIPE_PRICE_YEARLY),
      priceMonthly: priceOrNull(process.env.LCS_STRIPE_PRICE_MONTHLY),
      productIds: list(process.env.LCS_STRIPE_PRODUCT_IDS),
    };
  }
  return {
    priceYearly: priceOrNull(process.env.LCS_STRIPE_TEST_PRICE_YEARLY),
    priceMonthly: priceOrNull(process.env.LCS_STRIPE_TEST_PRICE_MONTHLY),
    productIds: list(process.env.LCS_STRIPE_TEST_PRODUCT_IDS),
  };
}

/** True if a Stripe subscription's product is one of the LCS Teacher products of that mode. */
export function isLcsStripeProduct(productId: string | null | undefined, mode: StripeMode): boolean {
  if (!productId) return false;
  return stripeProductIds(mode).productIds.includes(productId);
}
