'use client';

/**
 * The password page, in the reader's language (2026-12-03; it was English in every locale). It serves a teacher who
 * asked for a reset and a buyer whose account the checkout created, so the text says neither "reset" nor "new
 * account" (strings.ts). Language: the [locale] segment, else ?lang=, else English.
 *
 * It posts to /api/auth/reset-password itself rather than through useAuth().resetPassword, whose toasts are English
 * and whose error text is the server's English message; the request and the redirect to sign-in are the same.
 */

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'react-hot-toast';
import { Lock, Eye, EyeOff, Loader2, Check, AlertCircle } from 'lucide-react';
import { resetPasswordLocale, RESET_PASSWORD_TEXT } from './strings';

function ResetPasswordPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const params = useParams();
  const locale = resetPasswordLocale((params as Record<string, unknown> | null)?.locale || searchParams.get('lang'));
  const t = RESET_PASSWORD_TEXT[locale];

  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tokenError, setTokenError] = useState('');

  const token = searchParams.get('token');

  useEffect(() => {
    if (!token) setTokenError(t.missingText);
  }, [token, t.missingText]);

  // Same four rules as lib/auth-utils.ts validatePasswordStrength (the server checks them again).
  const passwordRequirements = [
    { regex: /.{8,}/, text: t.reqLength },
    { regex: /[A-Z]/, text: t.reqUpper },
    { regex: /[a-z]/, text: t.reqLower },
    { regex: /[0-9]/, text: t.reqNumber },
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.password) {
      newErrors.password = t.errRequired;
    } else if (passwordRequirements.some((req) => !req.regex.test(formData.password))) {
      newErrors.password = t.errRequirements;
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = t.errConfirm;
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = t.errMismatch;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token) {
      setTokenError(t.missingText);
      return;
    }
    if (!validateForm()) return;

    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password: formData.password }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        toast.success(t.saved);
        router.push(`/${locale}/auth/signin`);
        return;
      }
      if (response.status === 400 && /token/i.test(String(data?.error || ''))) {
        setTokenError(t.invalidText);
        return;
      }
      if (response.status === 400 && /requirement|password/i.test(String(data?.error || ''))) {
        setErrors({ password: t.errRequirements });
        return;
      }
      toast.error(response.status === 403 ? t.errSuspended : t.errGeneric);
    } catch (error) {
      console.error('Reset password error:', error);
      toast.error(t.errGeneric);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  if (tokenError) {
    return (
      <div lang={locale} className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <div className="bg-white shadow-lg rounded-lg p-8">
            <div className="text-center">
              <AlertCircle className="h-16 w-16 text-red-500 mx-auto" />
              <h2 className="mt-4 text-2xl font-bold text-gray-900">{t.invalidTitle}</h2>
              <p className="mt-2 text-gray-600">{tokenError}</p>
              <div className="mt-6 space-y-3">
                <Link
                  href={`/${locale}/auth/forgot-password`}
                  className="block w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  {t.requestNew}
                </Link>
                <Link
                  href={`/${locale}/auth/signin`}
                  className="block w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                >
                  {t.backToSignIn}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div lang={locale} className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">{t.title}</h2>
          <p className="mt-2 text-center text-sm text-gray-600">{t.subtitle}</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Password field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                {t.newPassword}
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className={`appearance-none block w-full px-3 py-2 pl-10 pr-10 border ${
                    errors.password ? 'border-red-300' : 'border-gray-300'
                  } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
                  placeholder={t.newPasswordPlaceholder}
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isSubmitting}
                  aria-label={showPassword ? t.hidePassword : t.showPassword}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
              {errors.password && <p className="mt-2 text-sm text-red-600">{errors.password}</p>}

              {/* Password requirements */}
              <div className="mt-2 space-y-1">
                {passwordRequirements.map((req, index) => (
                  <div key={index} className="flex items-center text-xs">
                    <Check
                      className={`h-4 w-4 mr-1 ${req.regex.test(formData.password) ? 'text-green-500' : 'text-gray-300'}`}
                    />
                    <span className={req.regex.test(formData.password) ? 'text-green-700' : 'text-gray-500'}>
                      {req.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Confirm password field */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                {t.confirmPassword}
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`appearance-none block w-full px-3 py-2 pl-10 pr-10 border ${
                    errors.confirmPassword ? 'border-red-300' : 'border-gray-300'
                  } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
                  placeholder={t.confirmPasswordPlaceholder}
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  disabled={isSubmitting}
                  aria-label={showConfirmPassword ? t.hidePassword : t.showPassword}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-2 text-sm text-red-600">{errors.confirmPassword}</p>}
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  {t.submitting}
                </>
              ) : (
                t.submit
              )}
            </button>
          </div>

          <div className="text-center">
            <Link href={`/${locale}/auth/signin`} className="text-sm text-gray-600 hover:text-gray-900">
              {t.backToSignIn}
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ResetPasswordPageContent;
