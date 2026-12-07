import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import Link from 'next/link';
import { getHreflangCode, ogLocaleMap, generateStaticPageSchemas } from '@/lib/schema-generator';
import { SUPPORTED_LOCALES } from '@/config/locales';


export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = params.locale || 'en';
  const baseUrl = 'https://www.lessoncraftstudio.com';
  const t = await getTranslations({ locale, namespace: 'terms' });

  // Generate hreflang alternates with proper regional codes (pt-BR, es-MX)
  const locales = SUPPORTED_LOCALES;
  const hreflangAlternates: Record<string, string> = {};
  for (const lang of locales) {
    const hreflangCode = getHreflangCode(lang);
    hreflangAlternates[hreflangCode] = `${baseUrl}/${lang}/terms`;
  }
  hreflangAlternates['x-default'] = `${baseUrl}/en/terms`;

  // SEO: Use dedicated meta keys when available, fallback to content strings for non-EN locales
  // The merged messages fill a missing key from en.json, so t.has() is true in every locale and the legal
  // pages showed the ENGLISH meta title (2026-12-07). Use metaTitle/metaDescription only where the locale's own file has them.
  const ownMessages = (await import(`@/messages/${locale}.json`)).default as Record<string, any>;
  const ownMeta = (k: string) => Boolean(ownMessages?.terms?.[k]);
  const pageTitle = ownMeta('metaTitle') ? t('metaTitle') : `${t('title')}`;
  const pageDescription = ownMeta('metaDescription') ? t('metaDescription') : t('acceptance.content');

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: `${baseUrl}/${locale}/terms`,
      languages: hreflangAlternates
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      type: 'website',
      url: `${baseUrl}/${locale}/terms`,
      siteName: 'LessonCraftStudio',
      locale: ogLocaleMap[locale] || locale,
      alternateLocale: locales.filter(l => l !== locale).map(l => ogLocaleMap[l] || l)
    }
  };
}



export default async function TermsPage({
  params: { locale }
}: {
  params: { locale: string }
}) {
  const t = await getTranslations({ locale, namespace: 'terms' });

  const ownMessages = (await import(`@/messages/${locale}.json`)).default as Record<string, any>;
  const ownMeta = (k: string) => Boolean(ownMessages?.terms?.[k]);
  const pageTitle = ownMeta('metaTitle') ? t('metaTitle') : `${t('title')}`;
  const pageDescription = ownMeta('metaDescription') ? t('metaDescription') : t('acceptance.content');
  const schemas = generateStaticPageSchemas({
    pagePath: '/terms',
    pageName: pageTitle,
    pageDescription,
    locale,
    pageType: 'WebPage',
    dateModified: '2027-02-28'
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('title')}
          </h1>

          <p className="text-gray-600 dark:text-gray-300 mb-8">
            <span className="font-semibold">{t('lastUpdated')}:</span> {t('effectiveDate')}
          </p>

          <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                {t('acceptance.title')}
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                {t('acceptance.content')}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                {t('serviceDescription.title')}
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                {t('serviceDescription.content')}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                {t('userAccounts.title')}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                {t('userAccounts.requirements')}
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-1">
                <li>{t('userAccounts.age')}</li>
                <li>{t('userAccounts.accurate')}</li>
                <li>{t('userAccounts.security')}</li>
                <li>{t('userAccounts.responsible')}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                {t('paymentTerms.title')}
              </h2>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-1">
                <li>{t('paymentTerms.pricing')}</li>
                <li>{t('paymentTerms.billing')}</li>
                <li>{t('paymentTerms.refunds')}</li>
                <li>{t('paymentTerms.changes')}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                {t('acceptableUse.title')}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                {t('acceptableUse.prohibited')}
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-1">
                <li>{t('acceptableUse.illegal')}</li>
                <li>{t('acceptableUse.harmful')}</li>
                <li>{t('acceptableUse.infringement')}</li>
                <li>{t('acceptableUse.system')}</li>
                <li>{t('acceptableUse.resale')}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                {t('intellectualProperty.title')}
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                {t('intellectualProperty.content')}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                {t('termination.title')}
              </h2>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-1">
                <li>{t('termination.user')}</li>
                <li>{t('termination.company')}</li>
                <li>{t('termination.effect')}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                {t('disclaimers.title')}
              </h2>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-1">
                <li>{t('disclaimers.asis')}</li>
                <li>{t('disclaimers.availability')}</li>
                <li>{t('disclaimers.suitability')}</li>
                <li>{t('disclaimers.content')}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                {t('limitationLiability.title')}
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                {t('limitationLiability.content')}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                {t('indemnification.title')}
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                {t('indemnification.content')}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                {t('governingLaw.title')}
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                {t('governingLaw.content')}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                {t('changes.title')}
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                {t('changes.content')}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                {t('contact.title')}
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                {t('contact.content')}
              </p>
            </section>
          </div>

        </div>
      </div>
    </div>
    </>
  );
}