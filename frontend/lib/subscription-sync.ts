/**
 * Shared by the two subscription webhooks (Lemon Squeezy, and from 2026-12 Stripe Managed Payments): which account a
 * purchase belongs to, the account-setup e-mail for a buyer who had none, and the bridge onto the legacy
 * `user.subscriptionTier`. Moved out of app/api/webhooks/lemonsqueezy/route.ts unchanged in behaviour so both routes
 * follow the same rules.
 */
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { generatePasswordResetToken, hashToken } from '@/lib/auth-utils';
import { render } from '@react-email/render';
import { sendEmail } from '@/lib/email';
import { AccountSetupEmail, accountSetupText } from '@/lib/email/templates/account-setup-email';
import { SITE_LOCALES, StripeApiError, stillBills, stripeRequest, type StripeMode } from '@/lib/stripe';
import { isSubscriptionUsable } from '@/lib/entitlements';
import { alertOperator } from '@/lib/payment-alerts';

/**
 * The account for an e-mail address, ignoring capital letters. Registration used to store the address as typed while
 * sign-in looks it up in lower case, so 189 accounts carry capitals (measured 2026-12-03) and 25 addresses exist
 * twice, once with capitals. An exact lower-case match wins; otherwise the account used most recently. `ambiguous`
 * says that more than one account matched.
 */
export async function findUserByEmailInsensitive(email: string) {
  const wanted = String(email || '').trim();
  if (!wanted) return { user: null, ambiguous: false };
  const matches = await prisma.user.findMany({
    where: { email: { equals: wanted, mode: 'insensitive' } },
    include: { subscription: true },
    take: 5,
  });
  if (matches.length <= 1) return { user: matches[0] || null, ambiguous: false };
  const lower = wanted.toLowerCase();
  const exact = matches.find((u) => u.email === lower);
  const byUse = [...matches].sort(
    (a: any, b: any) => (b.lastLoginAt?.getTime?.() || 0) - (a.lastLoginAt?.getTime?.() || 0) || (b.updatedAt?.getTime?.() || 0) - (a.updatedAt?.getTime?.() || 0),
  );
  return { user: exact || byUse[0], ambiguous: true };
}

/**
 * Resolve-or-create a user account by buyer email. A buyer may subscribe without an account; the webhook makes one
 * (verified, random password) and the setup e-mail lets them choose a password. The account name stays empty: the
 * name at checkout is the CARDHOLDER's (in capitals, and maybe another person's), not the teacher's.
 */
export async function resolveOrCreateUserByEmail(buyerEmail: string, _buyerName: string | null, source: string) {
  const email = String(buyerEmail || '').toLowerCase().trim();
  const found = await findUserByEmailInsensitive(email);
  let user: any = found.user;
  let isNewAccount = false;

  if (found.ambiguous) {
    await alertOperator('A payment matched two accounts', [
      `A payment from ${email} was filed under the account ${user.email}, but more than one account uses this address (one of them with capital letters).`,
      `Nothing is wrong for the teacher if they sign in with ${user.email}. If they write that they paid but have no access, their subscription is on that account.`,
    ]);
  }

  if (!user) {
    const tempPassword = crypto.randomBytes(24).toString('hex');
    const passwordHash = await bcrypt.hash(tempPassword, 12);

    user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        firstName: null,
        lastName: null,
        emailVerified: true,
        emailVerifiedAt: new Date(),
      },
    });
    isNewAccount = true;
    console.log(`${source}: created account for ${email}`);
  }

  return { user, isNewAccount };
}

/**
 * The account a new subscription belongs to. The pricing page sends the signed-in account's id with the checkout;
 * when it names an existing account, that account gets the subscription whatever email the buyer typed at checkout.
 * Without it a buyer who typed another address got a second, unused account holding the subscription while the one
 * they sign in with stayed walled (2026-11-03). The account is skipped when it already holds a DIFFERENT
 * subscription that still grants access (a second purchase must not overwrite a live one) — the email path files
 * that one. `holdsThis(row)` says whether the account's row already IS this subscription.
 */
export async function resolveSubscriber(opts: {
  customUserId: string;
  buyerEmail: string;
  buyerName: string | null;
  holdsThis: (held: any) => boolean;
  source: string;
}) {
  const { customUserId, buyerEmail, buyerName, holdsThis, source } = opts;
  if (customUserId) {
    const signedIn = await prisma.user.findUnique({ where: { id: customUserId }, include: { subscription: true } });
    const held = signedIn?.subscription as any;
    if (signedIn && (!held || holdsThis(held) || !isSubscriptionUsable({ subscription: held }))) {
      if (buyerEmail && signedIn.email.toLowerCase() !== buyerEmail) {
        console.log(`${source}: checkout email ${buyerEmail} differs from the signed-in account ${signedIn.email} — filing under the signed-in account`);
      }
      return { user: signedIn, isNewAccount: false };
    }
    if (!signedIn) console.warn(`${source}: checkout user_id ${customUserId} is unknown — falling back to ${buyerEmail}`);
  }
  if (!buyerEmail) throw new Error(`${source}: nowhere to file the subscription (unknown user id and no buyer email)`);
  return resolveOrCreateUserByEmail(buyerEmail, buyerName, source);
}

/**
 * The account-setup (password) e-mail for an account the webhook just created, in the buyer's language.
 * Sent AT ONCE, not queued: the e-mail queue lives in memory and every deploy restart empties it, which left a paying
 * buyer with an account nobody could open. Never throws (the subscription is already recorded); returns whether the
 * e-mail went out, so the caller can alert the operator when it did not.
 */
export async function sendAccountSetupEmail(opts: {
  userId: string;
  /** Kept for callers; the email greets without a name (it would be the cardholder name). */
  firstName?: string | null;
  buyerEmail: string;
  locale: string;
  source: string;
}): Promise<boolean> {
  const { userId, buyerEmail, locale, source } = opts;
  try {
    const resetToken = generatePasswordResetToken();
    const hashedToken = hashToken(resetToken);

    await prisma.passwordReset.create({
      data: {
        userId,
        token: hashedToken,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    });

    // Its own email, not the password-RESET one: the buyer asked for nothing, they subscribed. The link opens the
    // password page in the buyer's language; the token lasts 24 hours (the text says so).
    const language = (SITE_LOCALES as readonly string[]).includes(locale) ? locale : 'en';
    const setupUrl = `${process.env.NEXT_PUBLIC_APP_URL}/${language}/auth/reset-password?token=${resetToken}`;
    const html = await render(AccountSetupEmail({ setupUrl, language }));
    await sendEmail({ to: buyerEmail, subject: accountSetupText(language).subject, html }, { immediate: true });

    console.log(`${source}: sent password setup email to ${buyerEmail}`);
    return true;
  } catch (emailErr) {
    console.error(`${source}: failed to send email to ${buyerEmail}:`, emailErr);
    return false;
  }
}

/**
 * Bridge the user's Subscription row onto the legacy `user.subscriptionTier` field.
 *
 * The admin panel, the me-route limits and ~50 other legacy surfaces still read `user.subscriptionTier`
 * (free/core/full). Without this bridge a paying subscriber keeps displaying as "free" everywhere. The top tier value
 * 'full' is reused, and the grace-aware `isSubscriptionUsable` predicate decides: active / dunning-grace /
 * paid-through-cancel → 'full', otherwise 'free'. Non-fatal: the Subscription row stays authoritative.
 */
export async function syncUserTierForUser(userId: string, label: string) {
  try {
    if (!userId) return;
    const sub = await (prisma.subscription as any).findUnique({
      where: { userId },
      select: {
        userId: true,
        status: true,
        lsSubscriptionId: true,
        stripeSubscriptionId: true,
        planName: true,
        pastDueAt: true,
        currentPeriodEnd: true,
      },
    });
    if (!sub?.userId) return;
    const tier = isSubscriptionUsable({ subscription: sub }) ? 'full' : 'free';
    await prisma.user.update({
      where: { id: sub.userId },
      data: { subscriptionTier: tier },
    });
    console.log(`${label} tier bridge: user ${sub.userId} → subscriptionTier='${tier}' (status=${sub.status})`);
  } catch (err) {
    console.error(`${label} tier bridge: failed to sync subscriptionTier for user ${userId}:`, err);
  }
}

/**
 * Stop a Lemon Squeezy renewal (the subscription stays paid up to its period end). True when LS confirmed it.
 * Lemon Squeezy stops processing payments on 31 Mar 2027; after that this is never needed.
 */
export async function cancelLemonSqueezyRenewal(lsSubscriptionId: string, label: string): Promise<boolean> {
  const key = process.env.LEMONSQUEEZY_API_KEY;
  if (!key || !/^\d+$/.test(lsSubscriptionId)) {
    console.warn(`${label}: LS subscription ${lsSubscriptionId} NOT cancelled (no API key or odd id) — cancel it by hand`);
    return false;
  }
  try {
    const res = await fetch(`https://api.lemonsqueezy.com/v1/subscriptions/${lsSubscriptionId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${key}`, Accept: 'application/vnd.api+json' },
      cache: 'no-store',
    });
    if (!res.ok) {
      console.warn(`${label}: LS cancel of ${lsSubscriptionId} answered HTTP ${res.status} — cancel it by hand`);
      return false;
    }
    console.log(`${label}: LS subscription ${lsSubscriptionId} set to end at its period end`);
    return true;
  } catch (e: any) {
    console.warn(`${label}: LS cancel of ${lsSubscriptionId} failed (${e?.message || e}) — cancel it by hand`);
    return false;
  }
}

/**
 * Before an account is deleted (by the teacher, GDPR, or by an admin): stop the billing that belongs to it, so nobody
 * keeps paying for an account that no longer exists. Until 2026-12-03 both delete routes removed the account and left
 * the Stripe / Lemon Squeezy subscription charging.
 *
 * A Stripe subscription that still bills is cancelled at once (asked in live mode, then sandbox mode for an admin's
 * test subscription). A Lemon Squeezy one that still renews is set to end. `ok: false` means billing could NOT be
 * stopped: the caller must NOT delete the account (the operator is alerted with what to do).
 */
export async function stopBillingBeforeAccountDeletion(userId: string, label: string): Promise<{ ok: boolean; reason?: string }> {
  const user: any = await prisma.user.findUnique({ where: { id: userId }, include: { subscription: true } });
  const row: any = user?.subscription;
  if (!row) return { ok: true };
  const problems: string[] = [];

  if (row.stripeSubscriptionId) {
    for (const mode of ['live', 'test'] as StripeMode[]) {
      let sub: any = null;
      try {
        sub = await stripeRequest(mode, 'GET', `/v1/subscriptions/${encodeURIComponent(row.stripeSubscriptionId)}`);
      } catch (e: any) {
        if (e instanceof StripeApiError && (e.status === 404 || e.code === 'missing_key')) continue;
        problems.push(`Stripe could not be asked about subscription ${row.stripeSubscriptionId} (${e?.message || e})`);
        break;
      }
      if (sub && stillBills(sub)) {
        try {
          await stripeRequest(mode, 'DELETE', `/v1/subscriptions/${encodeURIComponent(row.stripeSubscriptionId)}`, {}, { idempotencyKey: `lcs-delete-account-${row.stripeSubscriptionId}` });
          console.log(`${label}: cancelled Stripe subscription ${row.stripeSubscriptionId} before deleting user ${userId}`);
        } catch (e: any) {
          problems.push(
            e instanceof StripeApiError && e.status === 403
              ? `the website key is not allowed to cancel the Stripe subscription ${row.stripeSubscriptionId}`
              : `cancelling the Stripe subscription ${row.stripeSubscriptionId} failed (${e?.message || e})`,
          );
        }
      }
      break;
    }
  } else if (row.lsSubscriptionId && row.status !== 'canceled' && !row.cancelAtPeriodEnd && isSubscriptionUsable({ subscription: row })) {
    if (!(await cancelLemonSqueezyRenewal(String(row.lsSubscriptionId), label))) {
      problems.push(`the Lemon Squeezy subscription ${row.lsSubscriptionId} could not be set to end`);
    }
  }

  if (problems.length) {
    await alertOperator('An account deletion was stopped: its subscription is still charging', [
      `${user.email} asked for their account to be deleted (${label}), but ${problems.join('; ')}. The account was NOT deleted, so nobody pays for an account that no longer exists.`,
      'What to do: cancel the subscription in Stripe (or Lemon Squeezy) and then delete the account again, or ask Claude to do both.',
    ], { replyTo: user.email });
    return { ok: false, reason: problems.join('; ') };
  }
  return { ok: true };
}

/**
 * After an account is deleted: remove the person's data from the stored payment events. The events stay as the
 * record of what happened (id, type, status), but every event that names the address loses its body (name, address,
 * country, e-mail). Never throws.
 */
export async function scrubPaymentEventsFor(email: string, label: string, otherIds: Array<string | null | undefined> = []) {
  // The account's address, plus its Stripe customer id and its account id: a buyer may have typed another address
  // at checkout, and those events name the customer id or carry the account id (client_reference_id, metadata
  // user_id), not the account's address (2026-12-03).
  const needles = [email, ...otherIds]
    .map((n) => String(n || '').toLowerCase().trim())
    .filter((n, i, all) => n.length >= 8 && all.indexOf(n) === i);
  if (!needles.length) return;
  let stripeRows = 0;
  let lsRows = 0;
  try {
    for (const needle of needles) {
      stripeRows += await prisma.$executeRaw`
        UPDATE webhook_events
           SET payload = jsonb_build_object('scrubbed', true, 'id', payload->'id', 'type', payload->'type')
         WHERE payload IS NOT NULL AND NOT (payload ? 'scrubbed') AND position(${needle} in lower(payload::text)) > 0`;
      lsRows += await prisma.$executeRaw`
        UPDATE ls_webhook_events
           SET payload = jsonb_build_object('scrubbed', true, 'meta', jsonb_build_object('event_name', payload->'meta'->'event_name'))
         WHERE payload IS NOT NULL AND NOT (payload ? 'scrubbed') AND position(${needle} in lower(payload::text)) > 0`;
    }
    console.log(`${label}: scrubbed personal data from ${stripeRows} Stripe and ${lsRows} Lemon Squeezy payment events`);
  } catch (e: any) {
    console.error(`${label}: could not scrub payment events: ${e?.message || e}`);
  }
}
