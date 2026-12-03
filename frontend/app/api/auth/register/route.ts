import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';
import { queueEmail } from '@/lib/email/queue';
import { VerificationEmail } from '@/lib/email/templates';
import { render } from '@react-email/render';
import { generateVerificationToken } from '@/lib/auth-utils';

export const dynamic = 'force-dynamic';

// Validation schema
const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  locale: z.string().optional().default('en'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate input. The address is stored in lower case: sign-in, password reset and the payment webhooks look it
    // up in lower case, so an address stored with capitals could never sign in (189 such accounts, 2026-12-03).
    const parsedData = registerSchema.parse(body);
    const validatedData = { ...parsedData, email: parsedData.email.trim().toLowerCase() };
    
    // Check if user already exists (capital letters ignored)
    const existingUser = await prisma.user.findFirst({
      where: { email: { equals: validatedData.email, mode: 'insensitive' } }
    });
    
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      );
    }
    
    // Hash password
    const passwordHash = await bcrypt.hash(validatedData.password, 12);
    
    // Generate verification token
    // the link carries the time it was sent: it is good for 24 hours from then (lib/auth-utils.ts)
    const verificationToken = generateVerificationToken();
    
    // Create user
    const user = await prisma.user.create({
      data: {
        email: validatedData.email,
        passwordHash,
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        language: validatedData.locale,
        verificationToken,
        subscriptionTier: 'free',
        emailVerified: false, // For development, set to true to skip email verification
      }
    });
    
    // Send verification email
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.lessoncraftstudio.com';
    // the page in the language the teacher signed up in (without it everyone got the English page)
    const pageLang = /^[a-z]{2}$/.test(validatedData.locale) ? validatedData.locale : 'en';
    const verificationUrl = `${appUrl}/${pageLang}/auth/verify-email?token=${verificationToken}`;

    try {
      const emailHtml = await render(
        VerificationEmail({
          firstName: validatedData.firstName,
          verificationUrl,
          language: validatedData.locale,
        })
      );

      await queueEmail({
        to: user.email,
        subject: validatedData.locale === 'de' ? 'Bestätigen Sie Ihre E-Mail-Adresse' :
                 validatedData.locale === 'fr' ? 'Vérifiez votre adresse email' :
                 validatedData.locale === 'es' ? 'Verifica tu dirección de correo' :
                 validatedData.locale === 'nl' ? 'Bevestig je e-mailadres' :
                 'Verify your email address',
        html: emailHtml,
        metadata: {
          type: 'verification',
          userId: user.id,
        },
      }, { priority: 'high' });

      console.log(`[Register] Verification email queued for ${user.email}`);
    } catch (emailError) {
      console.error('[Register] Failed to queue verification email:', emailError);
      // Don't fail registration if email fails - user can request resend
    }
    
    return NextResponse.json({
      message: 'Registration successful',
      userId: user.id
    }, { status: 201 });
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.flatten() },
        { status: 400 }
      );
    }
    
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}