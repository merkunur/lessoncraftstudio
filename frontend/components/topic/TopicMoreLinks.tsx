import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { strongPages } from '@/lib/seo/landing-content';

const LANGUAGE: Record<string, string> = {
  en: 'English', de: 'Deutsch', fr: 'Français', es: 'Español', pt: 'Português', it: 'Italiano',
  nl: 'Nederlands', sv: 'Svenska', da: 'Dansk', no: 'Norsk', fi: 'Suomi',
};

/**
 * The last two link blocks of a topic page (31 Dec 2026). They replace three strips of worksheet cards that led to other
 * languages, to pages closed to Google, and showed raw addresses instead of names. Now: our strongest pages of the same
 * language (seo-priority.json, other ones on every topic page), and the same topic page in the other languages.
 */
export default async function TopicMoreLinks({ locale, topicName, seed, current, languages }: {
  locale: string; topicName: string; seed: string; current: string;
  languages: { locale: string; slug: string; name: string }[];
}) {
  const t = await getTranslations({ locale, namespace: 'topicPage.variety' });
  const pages = strongPages(locale, seed, current);
  const link = 'text-ink-600 hover:text-[#146B5E] hover:underline';
  return (
    <>
      {pages.length > 1 && (
        <section className="mt-10 max-w-5xl print:hidden">
          <h2 className="font-display font-bold text-lg text-[#146B5E] mb-3">{t('catalogHighlights')}</h2>
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm leading-relaxed">
            {pages.map((p) => <li key={p.href}><Link href={p.href} prefetch={false} className={link}>{p.name}</Link></li>)}
          </ul>
        </section>
      )}
      {languages.length > 0 && (
        <section className="mt-10 max-w-5xl print:hidden">
          <h2 className="font-display font-bold text-lg text-[#146B5E] mb-3">{t('sameAxisKeyOtherLocales', { topic: topicName })}</h2>
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm leading-relaxed">
            {languages.map((l) => (
              <li key={l.locale}>
                <a href={`/${l.locale}/topic/${l.slug}`} hrefLang={l.locale === 'pt' ? 'pt-BR' : l.locale} className={link}>
                  <span className="text-ink-500">{LANGUAGE[l.locale]}:</span> <span lang={l.locale === 'pt' ? 'pt-BR' : l.locale}>{l.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
