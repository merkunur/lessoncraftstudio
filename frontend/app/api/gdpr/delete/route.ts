import { NextRequest, NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/server-auth';
import { prisma } from '@/lib/prisma';
import { scrubPaymentEventsFor, stopBillingBeforeAccountDeletion } from '@/lib/subscription-sync';

export const dynamic = 'force-dynamic';

/**
 * POST /api/gdpr/delete
 *
 * GDPR Article 17: Right to Erasure
 * Permanently delete user account and associated data
 *
 * Body: { confirmEmail: string }
 */
export async function POST(req: NextRequest) {
  try {
    // Verify authenticated user
    const currentUser = await getAuthUser(req);
    if (!currentUser) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Parse request body
    const { confirmEmail } = await req.json();

    // Verify email confirmation (capital letters ignored: sign-in ignores them too)
    if (String(confirmEmail || '').trim().toLowerCase() !== String(currentUser.email || '').toLowerCase()) {
      return NextResponse.json(
        {
          success: false,
          error: 'Email confirmation does not match. Account deletion requires exact email match.',
        },
        { status: 400 }
      );
    }

    // Get user data before deletion
    const user = await prisma.user.findUnique({
      where: { id: currentUser.id },
      include: {
        subscription: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    // Stop the subscription first: an account that no longer exists must not keep being charged. When billing
    // cannot be stopped the account is NOT deleted (the operator is alerted and does it by hand).
    const billing = await stopBillingBeforeAccountDeletion(currentUser.id, 'GDPR delete');
    if (!billing.ok) {
      return NextResponse.json(
        {
          success: false,
          error: 'subscription_active',
          message:
            'Your subscription could not be stopped automatically, so your account was not deleted yet. Please cancel it first under "Manage subscription" in your workspace, or wait for us: we have been notified and will cancel it and delete your account.',
        },
        { status: 409 }
      );
    }

    // Log deletion request before performing deletion
    try {
      await prisma.activityLog.create({
        data: {
          userId: currentUser.id,
          action: 'GDPR_ACCOUNT_DELETION_REQUESTED',
          details: `Account deletion requested for ${user.email}`,
          metadata: {
            email: user.email,
            timestamp: new Date().toISOString(),
          },
          ipAddress: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip'),
          userAgent: req.headers.get('user-agent'),
        },
      });
    } catch (err) {
      console.log('Could not log deletion request:', err);
    }

    // Step 1: Anonymize payment records (must retain for 7 years for tax/legal)
    await prisma.payment.updateMany({
      where: { userId: currentUser.id },
      data: {
        userId: 'DELETED_USER',
        // Keep transaction data but remove user link
      },
    });

    // Step 2: Delete user-specific data (cascade will handle related records)
    // This will delete:
    // - User record
    // - Sessions
    // - Subscriptions (except payment records which are anonymized)
    // - Activity logs
    // - Any other related data with cascade delete
    await prisma.user.delete({
      where: { id: currentUser.id },
    });

    // Remove the person's name, address and e-mail from the stored payment events (the events stay as the record)
    await scrubPaymentEventsFor(user.email, 'GDPR delete', [user.stripeCustomerId, user.id]);

    // Return success
    return NextResponse.json({
      success: true,
      message: 'Account successfully deleted',
      deletionDetails: {
        userId: currentUser.id,
        email: user.email,
        deletedAt: new Date().toISOString(),
        dataRetention: {
          personalData: 'Immediately deleted',
          paymentRecords: 'Anonymized and retained for 7 years (legal requirement)',
        },
      },
    });
  } catch (error) {
    console.error('Error deleting user account:', error);

    // Special handling for user not found (might have been deleted already)
    if (error instanceof Error && error.message.includes('Record to delete does not exist')) {
      return NextResponse.json(
        {
          success: false,
          error: 'Account has already been deleted',
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete account. Please contact support.',
      },
      { status: 500 }
    );
  }
}
