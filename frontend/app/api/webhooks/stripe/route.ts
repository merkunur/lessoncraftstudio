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
 * - charge.refunded                 → e-mail the operator (a refund does not stop the subscription by itself)
 * - charge.dispute.created          → e-mail the operator (a bank dispute must be answered in Stripe)
 *
 * Protections (2026-12-03 payment review, docs/ops/payments-runbook.md):
 * - Events can arrive out of order: every subscription write uses the subscription as Stripe has it NOW (fetched),
 *   the event's own copy only when the fetch fails.
 * - Paying twice: a purchase on an account that already has a subscription which still bills is never filed over it;
 *   the new one is cancelled at once (or the operator is told to) and the operator is asked to refund it.
 * - Sandbox (test-mode) events change only test accounts: an admin, or an internal @lcs.internal account.
 * - A delivery that is still being processed answers 503, so Stripe retries instead of running it twice at once.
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
  stillBills,
  StripeApiError,
} from '@/lib/stripe';
import { isLcsStripeProduct } from '@/config/stripe-product-config';
import { LCS_PLAN_SLUG, isSubscriptionUsable } from '@/lib/entitlements';
import { cancelLemonSqueezyRenewal, findUserByEmailInsensitive, resolveSubscriber, sendAccountSetupEmail, syncUserTierForUser } from '@/lib/subscription-sync';
import { sendEmail } from '@/lib/email';
import { alertOperator } from '@/lib/payment-alerts';

export const dynamic = 'force-dynamic';

const SOURCE_MARKER = 'lcs-checkout';
/** A delivery still `processing` this recently is in progress elsewhere: answer 503 and let Stripe retry. */
const IN_FLIGHT_MS = 120_000;

/** What every handler needs to know about the event it handles. */
interface Ctx {
  mode: StripeMode;
  /** The deploy canary's own sandbox events (metadata lcs_canary=1): alerts are logged, not e-mailed. */
  quiet: boolean;
}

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
  // Another delivery of this event is being processed right now: running it twice at once could file one purchase
  // twice. Stripe retries a 503 later. A row stuck in `processing` for longer (a crash) is processed again.
  if (existing?.status === 'processing' && Date.now() - new Date(existing.processedAt).getTime() < IN_FLIGHT_MS) {
    return NextResponse.json({ message: 'In progress, retry later' }, { status: 503 });
  }
  if (!existing) {
    try {
      await prisma.webhookEvent.create({
        data: { stripeEventId: eventId, eventType, status: 'processing', payload: event as any },
      });
    } catch {
      // a parallel delivery of the same event created the row first and is processing it
      return NextResponse.json({ message: 'In progress, retry later' }, { status: 503 });
    }
  } else {
    // claim it: only one of two simultaneous retries of a failed or stuck event gets through
    const claimed = await prisma.webhookEvent.updateMany({
      where: { stripeEventId: eventId, status: existing.status, processedAt: existing.processedAt },
      data: { status: 'processing', processedAt: new Date() },
    });
    if (claimed.count === 0) return NextResponse.json({ message: 'In progress, retry later' }, { status: 503 });
  }

  try {
    const obj = event?.data?.object || {};
    const ctx: Ctx = { mode, quiet: mode === 'test' && String(obj?.metadata?.lcs_canary || '') === '1' };
    let note: string | null = null;
    switch (eventType) {
      case 'checkout.session.completed':
        note = await handleCheckoutCompleted(obj, ctx);
        break;
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted':
        note = await handleSubscriptionEvent(obj, ctx, eventType);
        break;
      case 'invoice.paid':
        note = await handleInvoicePaid(obj, ctx);
        break;
      case 'invoice.payment_failed':
        note = await handleInvoicePaymentFailed(obj, ctx);
        break;
      case 'charge.refunded':
        note = await handleChargeRefunded(obj, ctx);
        break;
      case 'charge.dispute.created':
        note = await handleDisputeCreated(obj, ctx);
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
 * Sandbox (test-mode) events may change only test accounts: an admin (the operator's own test purchases) or an
 * internal @lcs.internal account (the deploy canary, scripts/payments/e2e-stripe-sandbox.js). Without this, anyone who
 * learned the sandbox signing secret could give any real account a free subscription.
 */
async function sandboxMayChange(userId: string): Promise<boolean> {
  const u = await prisma.user.findUnique({ where: { id: userId }, select: { isAdmin: true, email: true } });
  return !!u && (u.isAdmin || /@lcs\.internal$/i.test(u.email));
}

/**
 * Write a Stripe subscription's state onto the user's single Subscription row (create it if the user has none).
 * lsSubscriptionId is left as it is: on a migrated row it stays as history. Returns false (and writes nothing) for a
 * sandbox event aimed at a real account.
 */
async function writeStripeSubscription(userId: string, sub: any, label: string, ctx: Ctx): Promise<boolean> {
  if (ctx.mode === 'test' && !(await sandboxMayChange(userId))) {
    await alertOperator('A test payment tried to change a real account', [
      `A sandbox (test-mode) event for subscription ${sub?.id} named the real account ${userId}. It was ignored: test payments may only change admin or internal test accounts.`,
      'If you did not run a test purchase yourself, the sandbox webhook secret may have leaked: ask Claude to roll the sandbox webhook secret in Stripe.',
    ], { test: true, quiet: ctx.quiet });
    return false;
  }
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
  return true;
}

const SANDBOX_IGNORED = 'sandbox event for a real account: ignored';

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
 * The subscription as Stripe has it now, or the event's own copy when the API cannot be reached. Stripe does not
 * deliver events in order: writing an older copy (a late "updated" or "payment failed" after a newer "paid") could
 * take access from a teacher who has paid.
 */
async function currentSubscription(mode: StripeMode, eventCopy: any): Promise<any> {
  if (!eventCopy?.id) return eventCopy;
  try {
    const fresh = await fetchSubscription(mode, String(eventCopy.id));
    if (fresh?.id) return fresh;
  } catch (e: any) {
    console.warn(`Stripe: could not fetch ${eventCopy.id} (${e?.message || e}); using the event's copy`);
  }
  return eventCopy;
}

function dashboardUrl(mode: StripeMode, kind: string, id: string) {
  return `https://dashboard.stripe.com/${mode === 'test' ? 'test/' : ''}${kind}/${id}`;
}

function money(cents: number, currency: string) {
  const cur = String(currency || 'usd').toUpperCase();
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: cur }).format(cents / 100);
  } catch {
    return `${(cents / 100).toFixed(2)} ${cur}`;
  }
}

/**
 * Cancel a Stripe subscription at once (it takes no more money). Needs the website key to be allowed to change
 * subscriptions; returns the reason when it could not.
 */
async function cancelStripeSubscription(mode: StripeMode, subscriptionId: string): Promise<string | null> {
  try {
    await stripeRequest(mode, 'DELETE', `/v1/subscriptions/${encodeURIComponent(subscriptionId)}`, {}, { idempotencyKey: `lcs-cancel-dup-${subscriptionId}` });
    console.log(`Stripe: cancelled duplicate subscription ${subscriptionId}`);
    return null;
  } catch (e: any) {
    const why = e instanceof StripeApiError && e.status === 403 ? 'the website key is not allowed to cancel subscriptions' : String(e?.message || e);
    console.warn(`Stripe: could not cancel ${subscriptionId}: ${why}`);
    return why;
  }
}

/**
 * Does the subscription this account already holds still take money (so a new purchase would make the teacher pay
 * twice)? Asked of Stripe, not our row: the row may hold a subscription of the other mode (an admin's sandbox test),
 * which Stripe answers 404 for. 'unknown' = Stripe could not be asked.
 */
async function heldStillBills(mode: StripeMode, heldId: string): Promise<'yes' | 'no' | 'unknown'> {
  try {
    const held = await fetchSubscription(mode, heldId);
    if (!isLcsStripeProduct(productIdOf(held), mode)) return 'no';
    return stillBills(held) ? 'yes' : 'no';
  } catch (e: any) {
    if (e instanceof StripeApiError && e.status === 404) return 'no';
    return 'unknown';
  }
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

async function handleCheckoutCompleted(session: any, ctx: Ctx): Promise<string | null> {
  const { mode } = ctx;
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

  // A sandbox purchase is filed only on a test account, and never creates an account for a real address.
  if (mode === 'test') {
    const allowed = customUserId ? await sandboxMayChange(customUserId) : /@lcs\.internal$/i.test(buyerEmail);
    if (!allowed) {
      await alertOperator('A test payment tried to change a real account', [
        `A sandbox (test-mode) purchase ${session.id} was not filed: it named ${customUserId ? `the real account ${customUserId}` : `the address ${buyerEmail}`}. Test payments may only change admin or internal test accounts.`,
      ], { test: true, quiet: ctx.quiet });
      return SANDBOX_IGNORED;
    }
  }

  // Paying twice while signed in: the pricing page refuses a signed-in subscriber (409), so a signed-in account that
  // already holds ANOTHER usable subscription here means two checkouts were opened before the first one finished.
  // resolveSubscriber would skip that account and file the purchase under the checkout address — a second account,
  // charging, nobody told (found by the sandbox end-to-end test, 2026-12-03). Treat it as the double purchase it is.
  if (customUserId) {
    const signedIn = await prisma.user.findUnique({ where: { id: customUserId }, include: { subscription: true } });
    const held = signedIn?.subscription as any;
    if (signedIn && held?.stripeSubscriptionId && held.stripeSubscriptionId !== subscriptionId && held.planName === LCS_PLAN_SLUG && isSubscriptionUsable({ subscription: held })) {
      const stillBills = await heldStillBills(mode, held.stripeSubscriptionId);
      if (stillBills !== 'no') return handleDuplicatePurchase(session, sub, ctx, signedIn.email, held.stripeSubscriptionId, stillBills);
    }
  }

  const { user, isNewAccount } = await resolveSubscriber({
    customUserId,
    buyerEmail,
    buyerName,
    holdsThis: checkoutHoldsThis(subscriptionId),
    source: 'Stripe checkout.session.completed',
  });

  const before = await (prisma.subscription as any).findUnique({ where: { userId: user.id } });

  // Paying twice: this account already holds ANOTHER Stripe subscription. Filing the new one over it would leave the
  // old one charging with no record here (a buyer who was signed out and bought again; the checkout route refuses
  // signed-in subscribers with 409, but an anonymous buyer is matched by e-mail only here).
  if (before?.stripeSubscriptionId && before.stripeSubscriptionId !== subscriptionId && before.planName === LCS_PLAN_SLUG) {
    const held = await heldStillBills(mode, before.stripeSubscriptionId);
    if (held !== 'no') return handleDuplicatePurchase(session, sub, ctx, user.email, before.stripeSubscriptionId, held);
  }

  const lsToStop = lsSubscriptionToStop(before, mode);

  if (!(await writeStripeSubscription(user.id, sub, 'checkout', ctx))) return SANDBOX_IGNORED;
  await rememberCustomer(user.id, customerIdOf(session) || customerIdOf(sub));

  let note: string | null = null;
  if (isNewAccount && buyerEmail) {
    const sent = await sendAccountSetupEmail({
      userId: user.id,
      firstName: user.firstName,
      buyerEmail,
      locale,
      source: 'Stripe webhook',
    });
    if (!sent) {
      note = 'setup e-mail FAILED';
      await alertOperator('A new subscriber did not get their password e-mail', [
        `${buyerEmail} paid and has a new account, but the "choose a password" e-mail could not be sent, so they cannot sign in yet.`,
        `What to do: ask Claude to send ${buyerEmail} a new password link (or they can use "Forgot password" on the sign-in page with this address).`,
      ], { test: mode === 'test', quiet: ctx.quiet, replyTo: buyerEmail });
    }
  }
  if (lsToStop) await cancelLemonSqueezySubscription(lsToStop);

  await syncUserTierForUser(user.id, `Stripe (sub ${subscriptionId})`);
  await notifyOperatorOfSale(session, sub, mode, {
    isNewAccount,
    locale,
    buyerEmail,
    accountEmail: user.email,
    replacedLs: !!lsToStop,
    lsPaidUntil: lsToStop ? before?.currentPeriodEnd || null : null,
  });
  return note;
}

/**
 * A second purchase on an account that already pays. The new subscription is not filed; it is cancelled at once so
 * it takes no more money, and the operator is asked to refund today's charge. When Stripe could not be asked whether
 * the old one still bills ('unknown'), nothing is cancelled and the operator is asked to look.
 */
async function handleDuplicatePurchase(session: any, sub: any, ctx: Ctx, accountEmail: string, heldId: string, held: 'yes' | 'unknown') {
  const { mode } = ctx;
  const charged = money(Number(session?.amount_total ?? 0), session?.currency || sub?.items?.data?.[0]?.price?.currency);
  const lines = [
    `The account ${accountEmail} already has a subscription (${dashboardUrl(mode, 'subscriptions', heldId)}) and paid again today (${charged}) for a second one (${dashboardUrl(mode, 'subscriptions', String(sub.id))}). This usually happens when a subscriber is signed out and buys again.`,
  ];
  if (held === 'yes') {
    const why = await cancelStripeSubscription(mode, String(sub.id));
    lines.push(
      why
        ? `The second subscription could NOT be cancelled automatically (${why}). Please cancel it in Stripe (second link above, "Cancel subscription", "Immediately"), or ask Claude to.`
        : 'The second subscription was cancelled automatically, so it will not charge again. The teacher keeps their access through the first one.',
      `Please refund today's ${charged}: open the second link above, click the payment and choose "Refund" (or ask Claude to).`,
    );
  } else {
    lines.push(
      'Stripe could not be asked whether the first subscription is still running, so nothing was cancelled. The teacher keeps their access through the first one.',
      'Please check both links: if both are active, cancel the second one immediately and refund its payment (or ask Claude to).',
    );
  }
  await alertOperator('A teacher paid twice', lines, { test: mode === 'test', quiet: ctx.quiet, replyTo: accountEmail });
  return `duplicate purchase: not filed (account already holds ${heldId}; held=${held})`;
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
  info: { isNewAccount: boolean; locale: string; buyerEmail: string; accountEmail: string; replacedLs: boolean; lsPaidUntil: Date | null },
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
    if (info.replacedLs && !trialEnd && info.lsPaidUntil && info.lsPaidUntil.getTime() > Date.now()) {
      rows.push(['Paid twice?', `Lemon Squeezy had already been paid until ${info.lsPaidUntil.toISOString().slice(0, 10)} and they were charged again today (they bought while signed out, so no free period was given). Consider refunding the overlap.`]);
    }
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
    }, { immediate: true });
  } catch (e: any) {
    console.error(`Stripe: could not send the new-subscriber notice for ${sub?.id}: ${e?.message || e}`);
  }
}

async function handleSubscriptionEvent(eventSub: any, ctx: Ctx, eventType: string): Promise<string | null> {
  const { mode } = ctx;
  const sub = await currentSubscription(mode, eventSub);
  if (!isLcsStripeProduct(productIdOf(sub), mode)) {
    console.warn(`Stripe ${eventType}: product ${productIdOf(sub)} of ${sub?.id} is not an LCS product — ignored`);
    return 'not an LCS product';
  }
  const label = eventType.replace('customer.subscription.', 'subscription.');

  // 1. A subscription we already know.
  const known = await (prisma.subscription as any).findUnique({ where: { stripeSubscriptionId: String(sub.id) } });
  if (known) {
    if (!(await writeStripeSubscription(known.userId, sub, label, ctx))) return SANDBOX_IGNORED;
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
    if (!(await writeStripeSubscription(user.id, sub, label, ctx))) return SANDBOX_IGNORED;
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
  let customerEmail = '';
  if (!user && customerId) {
    const customer: any = await stripeRequest(mode, 'GET', `/v1/customers/${encodeURIComponent(customerId)}`).catch(() => null);
    customerEmail = String(customer?.email || '').toLowerCase().trim();
    if (customerEmail) {
      user = (await findUserByEmailInsensitive(customerEmail)).user;
      via = 'e-mail';
    }
  }
  const running = stillBills(sub);
  if (!user) {
    console.warn(`Stripe ${label}: migrated subscription ${sub.id} (customer ${customerId}) matches no user here — run scripts/payments/link-stripe-migration.js subscriptions`);
    if (eventType === 'customer.subscription.created' && running) {
      await alertOperator('A paying subscriber is not linked to an account', [
        `Stripe has a running subscription (${dashboardUrl(mode, 'subscriptions', String(sub.id))}, customer ${customerEmail || customerId}) that matches no account here, so that teacher pays but has no access.`,
        'This is expected only for subscriptions moved from Lemon Squeezy. What to do: ask Claude to run the migration linker (link-stripe-migration.js subscriptions); the hourly payment check also retries it.',
      ], { test: mode === 'test', quiet: ctx.quiet });
    }
    return 'unlinked migrated subscription';
  }
  const held = user.subscription as any;
  if (held?.stripeSubscriptionId && held.stripeSubscriptionId !== String(sub.id) && isSubscriptionUsable({ subscription: held })) {
    console.warn(`Stripe ${label}: user ${user.id} already holds Stripe subscription ${held.stripeSubscriptionId}; migrated ${sub.id} not linked`);
    if (eventType === 'customer.subscription.created' && running) {
      await alertOperator('A teacher may be paying twice', [
        `The account ${user.email} already has a subscription (${dashboardUrl(mode, 'subscriptions', held.stripeSubscriptionId)}), and a second one moved from Lemon Squeezy belongs to it too (${dashboardUrl(mode, 'subscriptions', String(sub.id))}). The second one was not linked.`,
        'What to do: if both are active, cancel one immediately and refund its latest payment (or ask Claude to).',
      ], { test: mode === 'test', quiet: ctx.quiet, replyTo: user.email });
    }
    return 'account already holds another Stripe subscription';
  }
  if (!(await writeStripeSubscription(user.id, sub, `${label} (migrated, matched by ${via})`, ctx))) return SANDBOX_IGNORED;
  await rememberCustomer(user.id, customerId);
  await syncUserTierForUser(user.id, `Stripe (sub ${sub.id})`);
  return `linked migrated subscription by ${via}`;
}

async function handleInvoicePaid(invoice: any, ctx: Ctx): Promise<string | null> {
  const { mode } = ctx;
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
    if (!(await writeStripeSubscription(known.userId, sub, 'invoice.paid', ctx))) return SANDBOX_IGNORED;
  } else {
    if (mode === 'test' && !(await sandboxMayChange(known.userId))) return SANDBOX_IGNORED;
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

async function handleInvoicePaymentFailed(invoice: any, ctx: Ctx): Promise<string | null> {
  const { mode } = ctx;
  const subscriptionId = subscriptionIdOfInvoice(invoice);
  if (!subscriptionId) return 'invoice without subscription';
  const known = await (prisma.subscription as any).findUnique({ where: { stripeSubscriptionId: subscriptionId } });
  if (!known) return 'invoice for an unknown subscription';
  if (mode === 'test' && !(await sandboxMayChange(known.userId))) return SANDBOX_IGNORED;

  // A late "payment failed" after the card was charged successfully on a retry: Stripe now shows the subscription
  // active, and marking it past_due would start the 14-day countdown on a teacher who has paid.
  let sub: any = null;
  try {
    sub = await fetchSubscription(mode, subscriptionId);
  } catch (e: any) {
    console.warn(`Stripe invoice.payment_failed: could not fetch ${subscriptionId}: ${e?.message || e}`);
  }
  if (sub && isLcsStripeProduct(productIdOf(sub), mode) && mapStripeStatus(sub.status) === 'active') {
    await writeStripeSubscription(known.userId, sub, 'invoice.payment_failed (paid since)', ctx);
    await syncUserTierForUser(known.userId, `Stripe (sub ${subscriptionId})`);
    return 'payment failed earlier, but Stripe shows the subscription active now: kept active';
  }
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
// REFUNDS AND DISPUTES: tell the operator
// ==========================================

/**
 * A refund (from the Stripe dashboard, or by Claude with the admin key). A refund does NOT stop the subscription: it
 * renews unless it is cancelled too. Our refund rule (Terms §4): the first payment in full within 14 days, on request;
 * a refund then normally goes with cancelling the subscription.
 */
async function handleChargeRefunded(charge: any, ctx: Ctx): Promise<string | null> {
  const { mode } = ctx;
  const customerId = customerIdOf(charge);
  const user: any = customerId
    ? await prisma.user.findUnique({ where: { stripeCustomerId: customerId }, include: { subscription: true } })
    : null;
  const email = user?.email || charge?.billing_details?.email || charge?.receipt_email || 'unknown buyer';
  const currency = charge?.currency || 'usd';
  const full = charge?.refunded === true;
  const sub = user?.subscription as any;
  const lines = [
    `A payment of ${money(Number(charge?.amount || 0), currency)} by ${email} was refunded ${full ? 'in full' : `in part (${money(Number(charge?.amount_refunded || 0), currency)})`}.`,
  ];
  if (sub?.stripeSubscriptionId && isSubscriptionUsable({ subscription: sub }) && !sub.cancelAtPeriodEnd && sub.status !== 'canceled') {
    lines.push(
      `Their subscription is still running and will charge again${sub.currentPeriodEnd ? ` on ${new Date(sub.currentPeriodEnd).toISOString().slice(0, 10)}` : ''}. If the refund means they leave, cancel it: ${dashboardUrl(mode, 'subscriptions', sub.stripeSubscriptionId)} ("Cancel subscription", "Immediately"), or ask Claude to.`,
    );
  } else if (sub?.stripeSubscriptionId) {
    lines.push('Their subscription is already cancelled or ending, so nothing more is needed.');
  } else {
    lines.push('No subscription here belongs to this customer, so nothing more is needed.');
  }
  lines.push(`The payment in Stripe: ${dashboardUrl(mode, 'payments', String(charge?.payment_intent || charge?.id || ''))}`);
  await alertOperator(`Refund: ${money(Number(charge?.amount_refunded || 0), currency)} to ${email}`, lines, { test: mode === 'test', quiet: ctx.quiet, replyTo: user?.email });
  return 'refund: operator told';
}

/** A bank dispute (chargeback). The money can be taken back unless it is answered in Stripe before the due date. */
async function handleDisputeCreated(dispute: any, ctx: Ctx): Promise<string | null> {
  const { mode } = ctx;
  const due = Number(dispute?.evidence_details?.due_by || 0);
  await alertOperator(`A bank dispute was opened (${money(Number(dispute?.amount || 0), dispute?.currency || 'usd')})`, [
    `A buyer's bank opened a dispute (chargeback) for ${money(Number(dispute?.amount || 0), dispute?.currency || 'usd')}, reason "${String(dispute?.reason || 'not given').replace(/_/g, ' ')}". The bank can take the money back.`,
    `What to do${due ? ` before ${new Date(due * 1000).toISOString().slice(0, 10)}` : ''}: open it in Stripe and either accept it or send the evidence Stripe asks for (ask Claude to prepare it): ${dashboardUrl(mode, 'disputes', String(dispute?.id || ''))}`,
    'Cancel that subscription too, so the same card is not charged again.',
  ], { test: mode === 'test', quiet: ctx.quiet });
  return 'dispute: operator told';
}

// ==========================================
// LEMON SQUEEZY: stop a renewal
// ==========================================

/**
 * Cancel a Lemon Squeezy subscription (it stays paid up to its period end and does not renew). Used when a
 * subscriber still on LS subscribes again through Stripe. Never throws: the Stripe purchase is already recorded; a
 * failure is sent to the operator, because the teacher would otherwise pay both.
 */
async function cancelLemonSqueezySubscription(lsSubscriptionId: string) {
  if (await cancelLemonSqueezyRenewal(lsSubscriptionId, 'Stripe checkout')) return;
  await alertOperator('A Lemon Squeezy renewal could not be stopped', [
    `A subscriber moved to Stripe, but their old Lemon Squeezy subscription ${lsSubscriptionId} could not be set to end, so they may be charged by both.`,
    'What to do: cancel it in the Lemon Squeezy dashboard (Subscriptions, search the id, Cancel), or ask Claude to.',
  ]);
}
