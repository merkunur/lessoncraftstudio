/**
 * POST /api/billing/portal — a Stripe customer-portal session for a Stripe-billed subscriber (2026-12).
 *
 * Body: { locale } · Answer: { url }. The workspace's "Manage billing" sends the browser there; the portal returns to
 * the workspace. Subscribers still billed by Lemon Squeezy keep the LS link (WorkspaceShell). Managed Payments
 * customers can also manage everything at link.com, which the workspace uses as the fallback.
 */
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuthenticatedUser } from '@/lib/subscriber-api-gate';
import { type StripeMode, stripeRequest, stripeCheckoutLocale, siteLocaleOr, SITE_URL } from '@/lib/stripe';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const gate = await requireAuthenticatedUser(request);
  if (gate instanceof NextResponse) return gate;

  let body: any = {};
  try {
    body = await request.json();
  } catch {
    /* defaults */
  }
  const locale = siteLocaleOr(body?.locale);

  const user = await prisma.user.findUnique({
    where: { id: gate.userId },
    select: { stripeCustomerId: true, isAdmin: true },
  });
  if (!user?.stripeCustomerId) {
    return NextResponse.json({ error: 'no_stripe_customer' }, { status: 404 });
  }

  // Live first; an admin may hold a sandbox customer from the pre-launch tests.
  const modes: StripeMode[] = user.isAdmin ? ['live', 'test'] : ['live'];
  for (const mode of modes) {
    try {
      const session: any = await stripeRequest(mode, 'POST', '/v1/billing_portal/sessions', {
        customer: user.stripeCustomerId,
        return_url: `${SITE_URL}/${locale}/workspace`,
        locale: stripeCheckoutLocale(locale),
      });
      if (session?.url) return NextResponse.json({ url: session.url });
    } catch (e: any) {
      console.warn(`billing portal (${mode}) for user ${gate.userId}: ${e?.message || e}`);
    }
  }
  return NextResponse.json({ error: 'portal_unavailable' }, { status: 502 });
}
