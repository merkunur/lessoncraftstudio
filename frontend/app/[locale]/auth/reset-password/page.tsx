import { Suspense } from 'react';
import { Metadata } from 'next';
import ResetPasswordPageContent from '@/app/auth/reset-password/client';
import { resetPasswordText } from '@/app/auth/reset-password/strings';

export const dynamic = 'force-dynamic';

// SEO: Auth pages should not be indexed. The tab title follows the page's language (strings.ts).
export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return {
    title: resetPasswordText(params?.locale).metaTitle,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    }>
      <ResetPasswordPageContent />
    </Suspense>
  );
}
