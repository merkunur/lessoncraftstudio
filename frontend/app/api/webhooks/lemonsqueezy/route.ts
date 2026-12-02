/**
 * Lemon Squeezy Webhook Handler
 *
 * POST /api/webhooks/lemonsqueezy
 *
 * Handles (Pass 7+ — subscription only):
 * - subscription_created → create Subscription + auto-create user account
 * - subscription_updated → update Subscription period / status
 * - subscription_cancelled → mark Subscription canceled
 * - subscription_payment_success → refresh Subscription period; ensure status active
 * - subscription_payment_failed → mark Subscription past_due
 *
 * Subscription handling per HOMEPAGE-IMPLEMENTATION-PROMPT.md §5.5 + SUBSCRIPTION-SCOPE.md.
 * Reuses verifyWebhookSignature (LEMONSQUEEZY_WEBHOOK_SECRET) and the user-resolve-or-create
 * pattern. The Subscription row is keyed by lsSubscriptionId; the is-LCS-subscription-active
 * predicate at lib/subscription-helpers.ts matches on lsSubscriptionId IS NOT NULL AND
 * status = 'active'.
 *
 * [2026-12] Stripe Managed Payments takes over (LS stops processing on 31 Mar 2027). LS cancels every subscription it
 * hands to Stripe; a row that already carries a stripeSubscriptionId belongs to Stripe, so every LS event for it is
 * logged and changes nothing (rowMovedToStripe below). Without that guard every migrated subscriber would turn free.
 * The account/e-mail/tier helpers now live in lib/subscription-sync.ts, shared with the Stripe webhook.
 *
 * Removed Pass 7: order_created / order_refunded handlers (seller-era one-time-purchase
 * events). Storefront is off; no real seller customers ever existed (Pass 1 §8 confirmed
 * purchases table = 0 rows). Inbound legacy events log-and-ignore via the default case.
 */

import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { prisma } from '@/lib/prisma';
import { SUBSCRIPTION_PRODUCT, isLcsSubscriptionProduct } from '@/config/lemonsqueezy-product-config';
import { resolveSubscriber, sendAccountSetupEmail, syncUserTierForUser } from '@/lib/subscription-sync';

export const dynamic = 'force-dynamic';

// ==========================================
// SIGNATURE VERIFICATION
// ==========================================

function verifyWebhookSignature(rawBody: string, signature: string): boolean {
  const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET;
  if (!secret) {
    console.error('LEMONSQUEEZY_WEBHOOK_SECRET not set');
    return false;
  }

  const hmac = crypto.createHmac('sha256', secret);
  const digest = hmac.update(rawBody).digest('hex');

  try {
    return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(digest));
  } catch {
    return false;
  }
}

// ==========================================
// WEBHOOK HANDLER
// ==========================================

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-signature') || '';

    // Verify signature
    if (!verifyWebhookSignature(rawBody, signature)) {
      console.error('LS webhook: invalid signature');
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }

    const payload = JSON.parse(rawBody);
    const eventName = payload.meta?.event_name;
    const orderId = String(payload.data?.id || '');

    // Idempotency key: prefer LS's per-delivery X-Event-Id header (unique UUID per webhook
    // delivery, regardless of underlying entity) so subscription events that re-fire for the
    // same subscription (subscription_updated, subscription_payment_success, etc.) are not
    // blocked by the entity-level eventId pattern. Fall back to the legacy
    // ls_${eventName}_${orderId} pattern for older event types where the header is absent.
    const xEventId = request.headers.get('x-event-id') || '';
    const eventId = xEventId ? `ls_event_${xEventId}` : `ls_${eventName}_${orderId}`;

    // Idempotency check
    const existing = await prisma.lSWebhookEvent.findUnique({
      where: { eventId },
    });
    if (existing) {
      return NextResponse.json({ message: 'Already processed' }, { status: 200 });
    }

    // Record webhook event
    await prisma.lSWebhookEvent.create({
      data: {
        eventId,
        eventType: eventName,
        orderId,
        payload: payload as any,
        status: 'processing',
      },
    });

    // A subscription Lemon Squeezy handed to Stripe: LS still reports on it (above all its own cancellation once
    // the move is done), but Stripe is now the truth for that row. Record the event and change nothing.
    const attrsForGuard = payload.data?.attributes || {};
    const guardSubId = String(
      String(eventName || '').startsWith('subscription_payment_') ? attrsForGuard.subscription_id || '' : payload.data?.id || ''
    );
    if (String(eventName || '').startsWith('subscription_') && (await rowMovedToStripe(guardSubId))) {
      console.info(`[webhooks/lemonsqueezy] ${eventName} for LS subscription ${guardSubId} ignored: the row now belongs to Stripe`);
      await prisma.lSWebhookEvent.update({
        where: { eventId },
        data: { status: 'processed', errorMessage: 'ignored: subscription moved to Stripe' },
      });
      return NextResponse.json({ message: 'OK' }, { status: 200 });
    }

    // Route event
    switch (eventName) {
      case 'subscription_created':
        await handleSubscriptionCreated(payload, eventId);
        break;
      case 'subscription_updated':
        await handleSubscriptionUpdated(payload, eventId);
        break;
      case 'subscription_cancelled':
        await handleSubscriptionCancelled(payload, eventId);
        break;
      case 'subscription_payment_success':
        await handleSubscriptionPaymentSuccess(payload, eventId);
        break;
      case 'subscription_payment_failed':
        await handleSubscriptionPaymentFailed(payload, eventId);
        break;
      case 'order_created':
      case 'order_refunded':
        // Seller-era one-time-purchase events. Handlers removed Pass 7; storefront off,
        // no real seller customers ever existed. Log-and-ignore so LS doesn't retry.
        console.info(
          `[webhooks/lemonsqueezy] Ignoring legacy event ${eventName}; ` +
          `seller-era purchase handling removed Pass 7.`
        );
        await prisma.lSWebhookEvent.update({
          where: { eventId },
          data: { status: 'processed' },
        });
        break;
      default:
        console.info(
          `[webhooks/lemonsqueezy] Unhandled event ${eventName}; marking processed.`
        );
        await prisma.lSWebhookEvent.update({
          where: { eventId },
          data: { status: 'processed' },
        });
    }

    return NextResponse.json({ message: 'OK' }, { status: 200 });
  } catch (error: any) {
    console.error('LS webhook error:', error);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}

// ==========================================
// SUBSCRIPTION HANDLERS
// ==========================================

/**
 * Map a Lemon Squeezy subscription status onto the existing schema's status enum.
 * LS statuses: on_trial, active, paused, past_due, unpaid, cancelled, expired.
 * Our schema (planName comment at schema.prisma:193): "active", "past_due", "canceled",
 * "incomplete", "unpaid". Note American spelling 'canceled' — preserved from existing schema.
 */
function mapLsStatusToSchemaStatus(lsStatus: string): string {
  switch (lsStatus) {
    case 'on_trial':
    case 'active':
      return 'active';
    case 'paused':
    case 'past_due':
    case 'unpaid':
      return 'past_due';
    case 'cancelled':
    case 'expired':
      return 'canceled';
    default:
      return lsStatus;
  }
}

/**
 * True when our row for this LS subscription already carries a Stripe subscription id — the subscription moved to
 * Stripe Managed Payments (2026-12), so LS events must no longer touch it.
 */
async function rowMovedToStripe(lsSubscriptionId: string): Promise<boolean> {
  if (!lsSubscriptionId) return false;
  const row = await (prisma.subscription as any).findFirst({
    where: { lsSubscriptionId, stripeSubscriptionId: { not: null } },
    select: { id: true },
  });
  return !!row;
}

/** The tier bridge (lib/subscription-sync.ts) for the account holding this LS subscription. */
async function syncUserTierForSubscription(lsSubscriptionId: string) {
  if (!lsSubscriptionId) return;
  const sub = await (prisma.subscription as any).findUnique({
    where: { lsSubscriptionId },
    select: { userId: true },
  });
  if (sub?.userId) await syncUserTierForUser(sub.userId, `LS (sub ${lsSubscriptionId})`);
}

async function handleSubscriptionCreated(payload: any, eventId: string) {
  try {
    const attrs = payload.data?.attributes || {};
    const lsSubscriptionId = String(payload.data?.id || '');
    const lsProductId = String(attrs.product_id || '');
    const lsVariantId = String(attrs.variant_id || '');
    const buyerEmail = (attrs.customer_email || attrs.user_email || '').toLowerCase().trim();
    const buyerName = attrs.user_name || null;
    const lsStatus = String(attrs.status || 'active');
    // Buyer locale rides in checkout custom data (the pricing page appends
    // checkout[custom][locale]=<locale> to the buy link); fallback en.
    const rawLocale = String(payload.meta?.custom_data?.locale || '').toLowerCase();
    const buyerLocale = ['en','de','fr','es','it','pt','nl','sv','da','no','fi'].includes(rawLocale) ? rawLocale : 'en';
    const renewsAt = attrs.renews_at ? new Date(attrs.renews_at) : null;
    const trialEndsAt = attrs.trial_ends_at ? new Date(attrs.trial_ends_at) : null;

    if (!lsSubscriptionId || !lsProductId || !buyerEmail) {
      throw new Error(`Missing data: subId=${lsSubscriptionId}, productId=${lsProductId}, email=${buyerEmail}`);
    }

    // Verify this is one of OUR LCS subscription products (yearly OR monthly).
    if (!isLcsSubscriptionProduct({ productId: lsProductId })) {
      console.warn(`LS subscription_created: ignoring non-LCS product ${lsProductId}`);
      await prisma.lSWebhookEvent.update({ where: { eventId }, data: { status: 'processed' } });
      return;
    }
    // Interval from which product fired (separate monthly + yearly products).
    const billingInterval = Number(lsProductId) === SUBSCRIPTION_PRODUCT.monthlyProductId ? 'monthly' : 'yearly';

    const customUserId = String(payload.meta?.custom_data?.user_id || '').trim();
    const { user, isNewAccount } = await resolveSubscriber({
      customUserId,
      buyerEmail,
      buyerName,
      holdsThis: (held) => held.lsSubscriptionId === lsSubscriptionId,
      source: 'LS subscription_created',
    });

    // The account's row already belongs to a Stripe subscription that still grants access: do not overwrite it.
    const existingRow = await (prisma.subscription as any).findUnique({ where: { userId: user.id } });
    if (existingRow?.stripeSubscriptionId && existingRow.planName === SUBSCRIPTION_PRODUCT.slug && existingRow.status === 'active') {
      console.warn(`LS subscription_created: user ${user.id} already holds Stripe subscription ${existingRow.stripeSubscriptionId}; LS subscription ${lsSubscriptionId} not filed`);
      await prisma.lSWebhookEvent.update({ where: { eventId }, data: { status: 'processed', errorMessage: 'not filed: account holds a Stripe subscription' } });
      return;
    }

    // Upsert the Subscription row keyed by userId (User has @unique on userId in Subscription).
    // The lsSubscriptionId @unique constraint also catches duplicate-create races.
    // Cast `data` as any: the local Prisma client predates the migration; production builds
    // regenerate the client and the cast becomes harmless.
    await (prisma.subscription as any).upsert({
      where: { userId: user.id },
      create: {
        userId: user.id,
        lsSubscriptionId,
        lsVariantId,
        planName: SUBSCRIPTION_PRODUCT.slug,
        status: mapLsStatusToSchemaStatus(lsStatus),
        billingInterval,
        currentPeriodStart: new Date(),
        currentPeriodEnd: renewsAt,
        trialEnd: trialEndsAt,
      },
      update: {
        lsSubscriptionId,
        lsVariantId,
        planName: SUBSCRIPTION_PRODUCT.slug,
        status: mapLsStatusToSchemaStatus(lsStatus),
        billingInterval,
        currentPeriodEnd: renewsAt,
        trialEnd: trialEndsAt,
        canceledAt: null,
        cancelAtPeriodEnd: false,
      },
    });

    console.log(`LS subscription_created: ${buyerEmail} subscribed to ${SUBSCRIPTION_PRODUCT.slug} (user: ${user.id}, sub: ${lsSubscriptionId})`);

    if (isNewAccount) {
      await sendAccountSetupEmail({
        userId: user.id,
        firstName: user.firstName,
        buyerEmail,
        locale: buyerLocale,
        source: 'LS subscription webhook',
      });
    }

    await syncUserTierForSubscription(lsSubscriptionId);
    await prisma.lSWebhookEvent.update({ where: { eventId }, data: { status: 'processed' } });
  } catch (error: any) {
    console.error('LS subscription_created error:', error);
    await prisma.lSWebhookEvent.update({
      where: { eventId },
      data: { status: 'failed', errorMessage: error.message },
    });
  }
}

async function handleSubscriptionUpdated(payload: any, eventId: string) {
  try {
    const attrs = payload.data?.attributes || {};
    const lsSubscriptionId = String(payload.data?.id || '');
    const lsStatus = String(attrs.status || '');
    const renewsAt = attrs.renews_at ? new Date(attrs.renews_at) : null;
    const endsAt = attrs.ends_at ? new Date(attrs.ends_at) : null;
    const cancelled = !!attrs.cancelled;

    if (!lsSubscriptionId) {
      throw new Error('Missing data: subscriptionId');
    }

    // Update the Subscription row keyed by lsSubscriptionId. If no row exists, log and skip
    // (webhook ordering issue: subscription_created should arrive first).
    const result = await (prisma.subscription as any).updateMany({
      // stripeSubscriptionId: null — a row that moved to Stripe is never changed by LS (see rowMovedToStripe)
      where: { lsSubscriptionId, stripeSubscriptionId: null },
      data: {
        status: mapLsStatusToSchemaStatus(lsStatus),
        currentPeriodEnd: renewsAt,
        cancelAtPeriodEnd: cancelled,
        canceledAt: cancelled && endsAt ? endsAt : null,
      },
    });

    if (result.count === 0) {
      console.warn(`LS subscription_updated: no Subscription row for lsSubscriptionId=${lsSubscriptionId} (webhook ordering issue?)`);
    } else {
      console.log(`LS subscription_updated: ${lsSubscriptionId} → ${mapLsStatusToSchemaStatus(lsStatus)} (renewsAt=${renewsAt?.toISOString() || 'null'})`);
    }

    await syncUserTierForSubscription(lsSubscriptionId);
    await prisma.lSWebhookEvent.update({ where: { eventId }, data: { status: 'processed' } });
  } catch (error: any) {
    console.error('LS subscription_updated error:', error);
    await prisma.lSWebhookEvent.update({
      where: { eventId },
      data: { status: 'failed', errorMessage: error.message },
    });
  }
}

async function handleSubscriptionCancelled(payload: any, eventId: string) {
  try {
    const attrs = payload.data?.attributes || {};
    const lsSubscriptionId = String(payload.data?.id || '');
    const endsAt = attrs.ends_at ? new Date(attrs.ends_at) : null;
    const cancelReason = attrs.cancel_reason || null;

    if (!lsSubscriptionId) {
      throw new Error('Missing data: subscriptionId');
    }

    // Per LS subscription lifecycle: 'cancelled' status means the user cancelled but
    // access continues until ends_at. Mark cancelAtPeriodEnd=true; status flips to
    // 'canceled' only at expiry (which fires a separate subscription_updated event with
    // status='expired', mapped to our 'canceled').
    const result = await (prisma.subscription as any).updateMany({
      // stripeSubscriptionId: null — a row that moved to Stripe is never changed by LS (see rowMovedToStripe)
      where: { lsSubscriptionId, stripeSubscriptionId: null },
      data: {
        status: mapLsStatusToSchemaStatus(String(attrs.status || 'cancelled')),
        cancelAtPeriodEnd: true,
        canceledAt: new Date(),
        cancelReason,
        currentPeriodEnd: endsAt,
      },
    });

    if (result.count === 0) {
      console.warn(`LS subscription_cancelled: no Subscription row for lsSubscriptionId=${lsSubscriptionId}`);
    } else {
      console.log(`LS subscription_cancelled: ${lsSubscriptionId} cancelled (endsAt=${endsAt?.toISOString() || 'null'}, reason=${cancelReason || 'unspecified'})`);
    }

    await syncUserTierForSubscription(lsSubscriptionId);
    await prisma.lSWebhookEvent.update({ where: { eventId }, data: { status: 'processed' } });
  } catch (error: any) {
    console.error('LS subscription_cancelled error:', error);
    await prisma.lSWebhookEvent.update({
      where: { eventId },
      data: { status: 'failed', errorMessage: error.message },
    });
  }
}

/**
 * The subscription's next renewal date, read from the LS API (`renews_at`).
 * Returns null — never throws — on a missing key, a non-200, a timeout or a bad date,
 * so a renewal payment is never blocked by this lookup.
 */
async function fetchLsRenewsAt(lsSubscriptionId: string): Promise<Date | null> {
  const key = process.env.LEMONSQUEEZY_API_KEY;
  if (!key || !/^\d+$/.test(lsSubscriptionId)) return null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(`https://api.lemonsqueezy.com/v1/subscriptions/${lsSubscriptionId}`, {
      headers: { Authorization: `Bearer ${key}`, Accept: 'application/vnd.api+json' },
      signal: ctrl.signal,
      cache: 'no-store',
    });
    if (!res.ok) {
      console.warn(`LS renews_at lookup: HTTP ${res.status} for subscription ${lsSubscriptionId}`);
      return null;
    }
    const json: any = await res.json();
    const raw = json?.data?.attributes?.renews_at;
    const d = raw ? new Date(raw) : null;
    return d && !isNaN(d.getTime()) ? d : null;
  } catch (e: any) {
    console.warn(`LS renews_at lookup failed for subscription ${lsSubscriptionId}: ${e?.message || e}`);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function handleSubscriptionPaymentSuccess(payload: any, eventId: string) {
  try {
    const attrs = payload.data?.attributes || {};
    // LS subscription_payment_success payload has subscription_id at the top of attrs;
    // data.id is the invoice id, NOT the subscription id (per LS docs).
    const lsSubscriptionId = String(attrs.subscription_id || '');
    const lsStatus = String(attrs.status || 'paid');

    if (!lsSubscriptionId) {
      throw new Error('Missing data: subscription_id in payment_success payload');
    }

    // On successful renewal payment, ensure the subscription is marked active and clear any
    // past_due status.
    //
    // [2026-10-30] The renewal date is fetched here. This handler used to assume a
    // subscription_updated event "also fires with the new renews_at"; measured on every
    // renewal since August, LS sends ONLY subscription_payment_success, so currentPeriodEnd
    // never advanced and the workspace showed "Renews on" a date already past. The lookup
    // never throws: if the API is slow or down, the subscription still turns active and only
    // the date waits for the next event (scripts/payments/resync-period-end.js repairs rows).
    const renewsAt = await fetchLsRenewsAt(lsSubscriptionId);
    const result = await (prisma.subscription as any).updateMany({
      // stripeSubscriptionId: null — a row that moved to Stripe is never changed by LS (see rowMovedToStripe)
      where: { lsSubscriptionId, stripeSubscriptionId: null },
      data: {
        status: 'active',
        pastDueAt: null,
        unpaidInvoiceId: null,
        ...(renewsAt ? { currentPeriodEnd: renewsAt } : {}),
      },
    });

    if (result.count === 0) {
      console.warn(`LS subscription_payment_success: no Subscription row for lsSubscriptionId=${lsSubscriptionId}`);
    } else {
      console.log(`LS subscription_payment_success: ${lsSubscriptionId} → active (lsStatus=${lsStatus})`);
    }

    await syncUserTierForSubscription(lsSubscriptionId);
    await prisma.lSWebhookEvent.update({ where: { eventId }, data: { status: 'processed' } });
  } catch (error: any) {
    console.error('LS subscription_payment_success error:', error);
    await prisma.lSWebhookEvent.update({
      where: { eventId },
      data: { status: 'failed', errorMessage: error.message },
    });
  }
}

async function handleSubscriptionPaymentFailed(payload: any, eventId: string) {
  try {
    const attrs = payload.data?.attributes || {};
    const lsSubscriptionId = String(attrs.subscription_id || '');
    const invoiceId = String(payload.data?.id || '');

    if (!lsSubscriptionId) {
      throw new Error('Missing data: subscription_id in payment_failed payload');
    }

    const result = await (prisma.subscription as any).updateMany({
      // stripeSubscriptionId: null — a row that moved to Stripe is never changed by LS (see rowMovedToStripe)
      where: { lsSubscriptionId, stripeSubscriptionId: null },
      data: {
        status: 'past_due',
        pastDueAt: new Date(),
        unpaidInvoiceId: invoiceId,
      },
    });

    if (result.count === 0) {
      console.warn(`LS subscription_payment_failed: no Subscription row for lsSubscriptionId=${lsSubscriptionId}`);
    } else {
      console.log(`LS subscription_payment_failed: ${lsSubscriptionId} → past_due (invoice ${invoiceId})`);
    }

    await syncUserTierForSubscription(lsSubscriptionId);
    await prisma.lSWebhookEvent.update({ where: { eventId }, data: { status: 'processed' } });
  } catch (error: any) {
    console.error('LS subscription_payment_failed error:', error);
    await prisma.lSWebhookEvent.update({
      where: { eventId },
      data: { status: 'failed', errorMessage: error.message },
    });
  }
}
