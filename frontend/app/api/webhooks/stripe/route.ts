/**
 * Stripe (Managed Payments) Webhook Handler — 2026-12, the move off Lemon Squeezy.
 *
 * POST /api/webhooks/stripe
 *
 * Handles:
 * - checkout.session.completed      → a new purchase from our checkout (/api/checkout): file it under the right
 *                                     account (creating one + the setup e-mail for a buyer who had none)
 * - customer.subscription.created   → our own checkout: as above when the account is known; a subscription that
 *                                     Lemon Squeezy's Migration Toolkit moved here: link it to the account that held
 *                                     the LS subscription (never creates an account)
 * - customer.subscription.updated   → status / period / cancel-at-period-end
 * - customer.subscription.deleted   → canceled
 * - invoice.paid                    → renewal: active again, new period end
 * - invoice.payment_failed          → past_due (14-day grace, lib/entitlements.ts)
 *
 * Every user has ONE Subscription row (userId unique). A Stripe subscription writes stripeSubscriptionId,
 * stripePriceId and planName 'lcs-subscription' onto it; a migrated row keeps its lsSubscriptionId as history, and
 * from then on the Lemon Squeezy route leaves it alone (rowMovedToStripe there).
 *
 * Idempotency: the WebhookEvent table (stripe_event_id unique). A handler failure answers 500 so Stripe retries
 * (it does, for 3 days); a retry of a failed event is processed again, a processed one is answered 200 at once.
 */
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import {
  type StripeMode,
  verifyStripeSignature,
  stripeWebhookSecrets,
  stripeRequest,
  mapStripeStatus,
  periodEndOf,
  periodStartOf,
  priceIdOf,
  productIdOf,
  billingIntervalOf,
  customerIdOf,
  subscriptionIdOfInvoice,
  cancelsAtPeriodEnd,
  canceledAtOf,
  trialEndOf,
  siteLocaleOr,
} from '@/lib/stripe';
import { isLcsStripeProduct } from '@/config/stripe-product-config';
import { LCS_PLAN_SLUG, isSubscriptionUsable } from '@/lib/entitlements';
import { resolveSubscriber, sendAccountSetupEmail, syncUserTierForUser } from '@/lib/subscription-sync';
import { sendEmail } from '@/lib/email';

export const dynamic = 'force-dynamic';

const SOURCE_MARKER = 'lcs-checkout';

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const mode = verifyStripeSignature(rawBody, request.headers.get('stripe-signature'), stripeWebhookSecrets());
  if (!mode) {
    console.error('Stripe webhook: invalid signature');
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  let event: any;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }
  // A sandbox event must carry the sandbox signature and a live event the live one.
  if ((event?.livemode === true) !== (mode === 'live')) {
    console.error(`Stripe webhook: event ${event?.id} livemode=${event?.livemode} signed with the ${mode} secret`);
    return NextResponse.json({ error: 'Mode mismatch' }, { status: 400 });
  }
  const eventId = String(event?.id || '');
  const eventType = String(event?.type || '');
  if (!eventId) return NextResponse.json({ error: 'Missing event id' }, { status: 400 });

  const existing = await prisma.webhookEvent.findUnique({ where: { stripeEventId: eventId } });
  if (existing?.status === 'processed') {
    return NextResponse.json({ message: 'Already processed' }, { status: 200 });
  }
  if (!existing) {
    try {
      await prisma.webhookEvent.create({
        data: { stripeEventId: eventId, eventType, status: 'processing', payload: event as any },
      });
    } catch {
      // a parallel delivery of the same event created it first; the handlers below are idempotent
    }
  }

  try {
    const obj = event?.data?.object || {};
    let note: string | null = null;
    switch (eventType) {
      case 'checkout.session.completed':
        note = await handleCheckoutCompleted(obj, mode);
        break;
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted':
        note = await handleSubscriptionEvent(obj, mode, eventType);
        break;
      case 'invoice.paid':
        note = await handleInvoicePaid(obj, mode);
        break;
      case 'invoice.payment_failed':
        note = await handleInvoicePaymentFailed(obj, mode);
        break;
      default:
        note = 'unhandled event type';
    }
    await prisma.webhookEvent.update({
      where: { stripeEventId: eventId },
      data: { status: 'processed', errorMessage: note },
    });
    return NextResponse.json({ message: 'OK' }, { status: 200 });
  } catch (error: any) {
    console.error(`Stripe webhook ${eventType} ${eventId} error:`, error);
    await prisma.webhookEvent
      .update({ where: { stripeEventId: eventId }, data: { status: 'failed', errorMessage: String(error?.message || error) } })
      .catch(() => {});
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}

// ==========================================
// WRITING THE ROW
// ==========================================

/**
 * Write a Stripe subscription's state onto the user's single Subscription row (create it if the user has none).
 * lsSubscriptionId is left as it is: on a migrated row it stays as history.
 */
async function writeStripeSubscription(userId: string, sub: any, label: string) {
  const status = mapStripeStatus(sub?.status);
  const current = await (prisma.subscription as any).findUnique({ where: { userId } });
  const pastDueAt = status === 'past_due' ? current?.pastDueAt || new Date() : null;
  // A Stripe subscription only reaches status `canceled` when it has ENDED (a cancel-at-period-end one stays `active`
  // until then). Its item period still names the old renewal date, and our predicate grants access to a canceled row
  // until currentPeriodEnd — so an immediate cancel or a refund + cancel kept access for the rest of the month
  // (measured 2026-12-03 on the live test purchase). For an ended subscription access stops when it ended.
  let periodEnd: Date | null = periodEndOf(sub) || current?.currentPeriodEnd || null;
  if (status === 'canceled') {
    const endedSec = Number(sub?.ended_at || sub?.canceled_at || 0);
    const ended = endedSec > 0 ? new Date(endedSec * 1000) : new Date();
    if (!periodEnd || ended < periodEnd) periodEnd = ended;
  }
  const data = {
    stripeSubscriptionId: String(sub.id),
    stripePriceId: priceIdOf(sub),
    planName: LCS_PLAN_SLUG,
    status,
    billingInterval: billingIntervalOf(sub) || current?.billingInterval || null,
    currentPeriodStart: periodStartOf(sub) || current?.currentPeriodStart || null,
    currentPeriodEnd: periodEnd,
    trialEnd: trialEndOf(sub),
    cancelAtPeriodEnd: cancelsAtPeriodEnd(sub),
    canceledAt: canceledAtOf(sub),
    pastDueAt,
    unpaidInvoiceId: status === 'past_due' ? current?.unpaidInvoiceId || null : null,
  };
  await (prisma.subscription as any).upsert({
    where: { userId },
    create: { userId, ...data },
    update: data,
  });
  console.log(`Stripe ${label}: user ${userId} ← ${sub.id} (${sub.status} → ${status}, ends ${data.currentPeriodEnd?.toISOString?.() || 'null'})`);
}

/** Remember the Stripe customer on the user (unique column: a clash is logged, never fatal). */
async function rememberCustomer(userId: string, customerId: string | null) {
  if (!customerId) return;
  try {
    await prisma.user.updateMany({ where: { id: userId, stripeCustomerId: null }, data: { stripeCustomerId: customerId } });
  } catch (e: any) {
    console.warn(`Stripe: could not store customer ${customerId} on user ${userId}: ${e?.message || e}`);
  }
}

/** The latest state of a subscription from the API (events can arrive out of order). */
async function fetchSubscription(mode: StripeMode, subscriptionId: string) {
  return stripeRequest(mode, 'GET', `/v1/subscriptions/${encodeURIComponent(subscriptionId)}`);
}

/**
 * A Stripe purchase from our checkout may take over the signed-in account unless that account already holds ANOTHER
 * Stripe subscription that still grants access (the checkout route refuses that case with 409 too). An account
 * still paid through Lemon Squeezy (the PayPal subscribers LS could not move) is taken over: /api/checkout gave the
 * Stripe subscription a trial up to the date already paid for, and the LS renewal is stopped (lsSubscriptionToStop).
 */
function checkoutHoldsThis(subscriptionId: string) {
  return (held: any) => held.stripeSubscriptionId === subscriptionId || !held.stripeSubscriptionId;
}

/**
 * The live Lemon Squeezy subscription a Stripe purchase is about to replace on this row, if any. Read BEFORE the
 * Stripe write: whichever of checkout.session.completed / customer.subscription.created arrives first replaces the
 * row, and that one stops the LS renewal.
 */
function lsSubscriptionToStop(row: any, mode: StripeMode): string | null {
  if (mode !== 'live' || !row?.lsSubscriptionId || row.stripeSubscriptionId) return null;
  return isSubscriptionUsable({ subscription: row }) ? String(row.lsSubscriptionId) : null;
}

// ==========================================
// HANDLERS
// ==========================================

async function handleCheckoutCompleted(session: any, mode: StripeMode): Promise<string | null> {
  if (session?.mode !== 'subscription') return 'not a subscription checkout';
  const subscriptionId = typeof session.subscription === 'string' ? session.subscription : session.subscription?.id;
  if (!subscriptionId) throw new Error(`checkout ${session?.id}: no subscription id`);

  const sub = await fetchSubscription(mode, subscriptionId);
  if (!isLcsStripeProduct(productIdOf(sub), mode)) {
    console.warn(`Stripe checkout ${session.id}: product ${productIdOf(sub)} is not an LCS product — ignored`);
    return 'not an LCS product';
  }

  const customUserId = String(session.client_reference_id || session.metadata?.user_id || '').trim();
  const buyerEmail = String(session.customer_details?.email || session.customer_email || '').toLowerCase().trim();
  const buyerName = session.customer_details?.name || null;
  const locale = siteLocaleOr(session.metadata?.locale);

  const { user, isNewAccount } = await resolveSubscriber({
    customUserId,
    buyerEmail,
    buyerName,
    holdsThis: checkoutHoldsThis(subscriptionId),
    source: 'Stripe checkout.session.completed',
  });

  const before = await (prisma.subscription as any).findUnique({ where: { userId: user.id } });
  const lsToStop = lsSubscriptionToStop(before, mode);

  await writeStripeSubscription(user.id, sub, 'checkout');
  await rememberCustomer(user.id, customerIdOf(session) || customerIdOf(sub));

  if (isNewAccount && buyerEmail) {
    await sendAccountSetupEmail({
      userId: user.id,
      firstName: user.firstName,
      buyerEmail,
      locale,
      source: 'Stripe webhook',
    });
  }
  if (lsToStop) await cancelLemonSqueezySubscription(lsToStop);

  await syncUserTierForUser(user.id, `Stripe (sub ${subscriptionId})`);
  await notifyOperatorOfSale(session, sub, mode, { isNewAccount, locale, buyerEmail, accountEmail: user.email, replacedLs: !!lsToStop });
  return null;
}

/**
 * One e-mail to the operator per new paid subscription, as Lemon Squeezy sent one per order (Stripe sends none by
 * default). A sandbox purchase (admin test, scripts/payments/e2e-stripe-sandbox.js) sends it marked [TEST]; the deploy
 * canary sends no checkout event, and migrated subscriptions never come through checkout, so neither triggers it. Goes to EMAIL_REPLY_TO (support@ → the operator's inbox) with the
 * buyer as reply-to. Never throws: the sale is already recorded.
 */
async function notifyOperatorOfSale(
  session: any,
  sub: any,
  mode: StripeMode,
  info: { isNewAccount: boolean; locale: string; buyerEmail: string; accountEmail: string; replacedLs: boolean },
) {
  const to = process.env.EMAIL_REPLY_TO || 'support@lessoncraftstudio.com';
  try {
    const price = sub?.items?.data?.[0]?.price;
    const currency = String(price?.currency || session?.currency || 'usd').toUpperCase();
    const money = (cents: number) => {
      try {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(cents / 100);
      } catch {
        return `${(cents / 100).toFixed(2)} ${currency}`;
      }
    };
    const interval = billingIntervalOf(sub) === 'yearly' ? 'year' : 'month';
    const planPrice = `${money(Number(price?.unit_amount || 0))} / ${interval}`;
    const charged = Number(session?.amount_total ?? 0);
    const trialEnd = trialEndOf(sub);
    const countryCode = String(session?.customer_details?.address?.country || '').toUpperCase();
    let country = countryCode || 'unknown';
    try {
      if (countryCode) country = `${new Intl.DisplayNames(['en'], { type: 'region' }).of(countryCode)} (${countryCode})`;
    } catch {
      /* keep the code */
    }
    const rows: Array<[string, string]> = [
      ['Plan', planPrice],
      ['Charged today', trialEnd ? `${money(charged)} (free until ${trialEnd.toISOString().slice(0, 10)})` : `${money(charged)} incl. VAT`],
      ['Country', country],
      ['Site language', info.locale],
      ['Buyer e-mail', info.buyerEmail || '-'],
      ['Account', info.isNewAccount ? 'new account (a "choose a password" e-mail was sent)' : `existing account ${info.accountEmail}`],
    ];
    if (info.replacedLs) rows.push(['Lemon Squeezy', 'the old Lemon Squeezy renewal was stopped (moved to Stripe)']);
    rows.push(['Stripe', `https://dashboard.stripe.com/subscriptions/${sub?.id}`]);
    const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const html =
      `<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;color:#222">` +
      `<h2 style="color:#146B5E">New subscriber</h2><table cellpadding="6" style="border-collapse:collapse">` +
      rows.map(([k, v]) => `<tr><td style="font-weight:bold;border-bottom:1px solid #ddd">${esc(k)}</td><td style="border-bottom:1px solid #ddd">${esc(v)}</td></tr>`).join('') +
      `</table><p style="color:#666;font-size:13px">Sent by the website for every new paid subscription. Reply to write to the buyer.</p></body></html>`;
    const text = `New subscriber\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n`;
    await sendEmail({
      to,
      subject: `${mode === 'live' ? '' : '[TEST] '}New subscriber: ${planPrice}${countryCode ? ` (${country.replace(/ \([A-Z]{2}\)$/, '')})` : ''}`,
      html,
      text,
      replyTo: info.buyerEmail || undefined,
      metadata: { source: 'stripe_new_subscriber' },
    });
  } catch (e: any) {
    console.error(`Stripe: could not send the new-subscriber notice for ${sub?.id}: ${e?.message || e}`);
  }
}

async function handleSubscriptionEvent(sub: any, mode: StripeMode, eventType: string): Promise<string | null> {
  if (!isLcsStripeProduct(productIdOf(sub), mode)) {
    console.warn(`Stripe ${eventType}: product ${productIdOf(sub)} of ${sub?.id} is not an LCS product — ignored`);
    return 'not an LCS product';
  }
  const label = eventType.replace('customer.subscription.', 'subscription.');

  // 1. A subscription we already know.
  const known = await (prisma.subscription as any).findUnique({ where: { stripeSubscriptionId: String(sub.id) } });
  if (known) {
    await writeStripeSubscription(known.userId, sub, label);
    await rememberCustomer(known.userId, customerIdOf(sub));
    await syncUserTierForUser(known.userId, `Stripe (sub ${sub.id})`);
    return null;
  }
  if (eventType === 'customer.subscription.deleted') return 'unknown subscription deleted';

  // 2. Our own checkout. With a known account it is filed here (the checkout event may come second); without one
  //    (an anonymous buyer) checkout.session.completed creates the account and files it.
  if (sub?.metadata?.source === SOURCE_MARKER) {
    const customUserId = String(sub.metadata?.user_id || '').trim();
    if (!customUserId) return 'anonymous checkout: filed by checkout.session.completed';
    const { user } = await resolveSubscriber({
      customUserId,
      buyerEmail: '',
      buyerName: null,
      holdsThis: checkoutHoldsThis(String(sub.id)),
      source: `Stripe ${label}`,
    }).catch(() => ({ user: null as any }));
    if (!user) return 'checkout account not usable here: filed by checkout.session.completed';
    const lsToStop = lsSubscriptionToStop(user.subscription, mode);
    await writeStripeSubscription(user.id, sub, label);
    await rememberCustomer(user.id, customerIdOf(sub));
    if (lsToStop) await cancelLemonSqueezySubscription(lsToStop);
    await syncUserTierForUser(user.id, `Stripe (sub ${sub.id})`);
    return null;
  }

  // 3. A subscription Lemon Squeezy's Migration Toolkit moved here. It belongs to the account that held the LS
  //    subscription: found by the Stripe customer (pre-filled from the customer mapping report by
  //    scripts/payments/prefill-stripe-customers.js), else by the customer's e-mail. Never creates an account.
  const customerId = customerIdOf(sub);
  let user: any = customerId
    ? await prisma.user.findUnique({ where: { stripeCustomerId: customerId }, include: { subscription: true } })
    : null;
  let via = 'customer id';
  if (!user && customerId) {
    const customer: any = await stripeRequest(mode, 'GET', `/v1/customers/${encodeURIComponent(customerId)}`).catch(() => null);
    const email = String(customer?.email || '').toLowerCase().trim();
    if (email) {
      user = await prisma.user.findUnique({ where: { email }, include: { subscription: true } });
      via = 'e-mail';
    }
  }
  if (!user) {
    console.warn(`Stripe ${label}: migrated subscription ${sub.id} (customer ${customerId}) matches no user here — run scripts/payments/link-stripe-migration.js subscriptions`);
    return 'unlinked migrated subscription';
  }
  const held = user.subscription as any;
  if (held?.stripeSubscriptionId && held.stripeSubscriptionId !== String(sub.id) && isSubscriptionUsable({ subscription: held })) {
    console.warn(`Stripe ${label}: user ${user.id} already holds Stripe subscription ${held.stripeSubscriptionId}; migrated ${sub.id} not linked`);
    return 'account already holds another Stripe subscription';
  }
  await writeStripeSubscription(user.id, sub, `${label} (migrated, matched by ${via})`);
  await rememberCustomer(user.id, customerId);
  await syncUserTierForUser(user.id, `Stripe (sub ${sub.id})`);
  return `linked migrated subscription by ${via}`;
}

async function handleInvoicePaid(invoice: any, mode: StripeMode): Promise<string | null> {
  const subscriptionId = subscriptionIdOfInvoice(invoice);
  if (!subscriptionId) return 'invoice without subscription';
  const known = await (prisma.subscription as any).findUnique({ where: { stripeSubscriptionId: subscriptionId } });
  if (!known) return 'invoice for an unknown subscription (the subscription events file it)';

  let sub: any = null;
  try {
    sub = await fetchSubscription(mode, subscriptionId);
  } catch (e: any) {
    console.warn(`Stripe invoice.paid: could not fetch ${subscriptionId}: ${e?.message || e}`);
  }
  if (sub && isLcsStripeProduct(productIdOf(sub), mode)) {
    await writeStripeSubscription(known.userId, sub, 'invoice.paid');
  } else {
    // The lookup failed: the renewal still turns the subscription active; the date waits for the next event.
    const lineEnd = invoice?.lines?.data?.[0]?.period?.end;
    await (prisma.subscription as any).update({
      where: { id: known.id },
      data: {
        status: 'active',
        pastDueAt: null,
        unpaidInvoiceId: null,
        ...(typeof lineEnd === 'number' ? { currentPeriodEnd: new Date(lineEnd * 1000) } : {}),
      },
    });
  }
  await syncUserTierForUser(known.userId, `Stripe (sub ${subscriptionId})`);
  return null;
}

async function handleInvoicePaymentFailed(invoice: any, _mode: StripeMode): Promise<string | null> {
  const subscriptionId = subscriptionIdOfInvoice(invoice);
  if (!subscriptionId) return 'invoice without subscription';
  const known = await (prisma.subscription as any).findUnique({ where: { stripeSubscriptionId: subscriptionId } });
  if (!known) return 'invoice for an unknown subscription';
  await (prisma.subscription as any).update({
    where: { id: known.id },
    data: {
      status: 'past_due',
      pastDueAt: known.pastDueAt || new Date(),
      unpaidInvoiceId: String(invoice?.id || '') || null,
    },
  });
  console.log(`Stripe invoice.payment_failed: ${subscriptionId} → past_due (invoice ${invoice?.id})`);
  await syncUserTierForUser(known.userId, `Stripe (sub ${subscriptionId})`);
  return null;
}

// ==========================================
// LEMON SQUEEZY: stop a renewal
// ==========================================

/**
 * Cancel a Lemon Squeezy subscription (it stays paid up to its period end and does not renew). Used when a
 * subscriber still on LS subscribes again through Stripe. Never throws: the Stripe purchase is already recorded, and
 * a failure is logged for a manual cancel in the LS dashboard.
 */
async function cancelLemonSqueezySubscription(lsSubscriptionId: string) {
  const key = process.env.LEMONSQUEEZY_API_KEY;
  if (!key || !/^\d+$/.test(lsSubscriptionId)) {
    console.warn(`Stripe checkout: LS subscription ${lsSubscriptionId} NOT cancelled (no API key or odd id) — cancel it by hand`);
    return;
  }
  try {
    const res = await fetch(`https://api.lemonsqueezy.com/v1/subscriptions/${lsSubscriptionId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${key}`, Accept: 'application/vnd.api+json' },
      cache: 'no-store',
    });
    if (!res.ok) {
      console.warn(`Stripe checkout: LS cancel of ${lsSubscriptionId} answered HTTP ${res.status} — cancel it by hand`);
    } else {
      console.log(`Stripe checkout: LS subscription ${lsSubscriptionId} set to end at its period end`);
    }
  } catch (e: any) {
    console.warn(`Stripe checkout: LS cancel of ${lsSubscriptionId} failed (${e?.message || e}) — cancel it by hand`);
  }
}
