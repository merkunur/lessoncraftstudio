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
import { SITE_LOCALES } from '@/lib/stripe';
import { isSubscriptionUsable } from '@/lib/entitlements';

/**
 * Resolve-or-create a user account by buyer email. A buyer may subscribe without an account; the webhook makes one
 * (verified, random password) and the setup e-mail lets them choose a password.
 */
export async function resolveOrCreateUserByEmail(buyerEmail: string, buyerName: string | null, source: string) {
  let user = await prisma.user.findUnique({ where: { email: buyerEmail } });
  let isNewAccount = false;

  if (!user) {
    const nameParts = (buyerName || '').trim().split(/\s+/);
    const tempPassword = crypto.randomBytes(24).toString('hex');
    const passwordHash = await bcrypt.hash(tempPassword, 12);

    user = await prisma.user.create({
      data: {
        email: buyerEmail,
        passwordHash,
        firstName: nameParts[0] || null,
        lastName: nameParts.slice(1).join(' ') || null,
        emailVerified: true,
        emailVerifiedAt: new Date(),
      },
    });
    isNewAccount = true;
    console.log(`${source}: created account for ${buyerEmail}`);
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
 * Never throws: the subscription is already recorded.
 */
export async function sendAccountSetupEmail(opts: {
  userId: string;
  /** Kept for callers; the email greets without a name (it would be the cardholder name). */
  firstName?: string | null;
  buyerEmail: string;
  locale: string;
  source: string;
}) {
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
    await sendEmail({ to: buyerEmail, subject: accountSetupText(language).subject, html });

    console.log(`${source}: sent password setup email to ${buyerEmail}`);
  } catch (emailErr) {
    console.error(`${source}: failed to send email to ${buyerEmail}:`, emailErr);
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
