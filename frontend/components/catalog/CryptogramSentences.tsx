import { getTranslations } from 'next-intl/server';
import { cryptogramSentences } from '@/lib/deck-names';

/**
 * For the teacher, under the worksheets of the cryptogram page: what every puzzle says once it is solved. Folded away, because
 * the page is also open on a child's screen. The numbers are those of the cards above (lib/deck-names.ts).
 */
export default async function CryptogramSentences({ locale }: { locale: string }) {
  const rows = await cryptogramSentences(locale).catch(() => []);
  if (rows.length < 2) return null;
  const t = await getTranslations({ locale, namespace: 'topicPage.puzzleSentences' });
  return (
    <section className="mt-12 print:hidden">
      <details className="rounded-lg border border-cream-300 bg-white p-5">
        <summary className="cursor-pointer font-display text-xl font-semibold text-ink-900">{t('heading')}</summary>
        <p className="mt-3 max-w-3xl text-ink-700">{t('intro')}</p>
        <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((r) => (
            <li key={r.slug} className="text-[15px] text-ink-700">
              <a href={`/${locale}/decks/${r.slug}/`} className="hover:text-leaf-700 hover:underline">
                <span className="font-semibold text-ink-900">{r.n}.</span> {r.text}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
