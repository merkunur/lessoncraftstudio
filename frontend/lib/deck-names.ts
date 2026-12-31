import cryptogram from '@/content/deck-details/cryptogram.json';
import { prisma } from './prisma';
import { searchDeckSlugs } from './seo/landing-content';
import type { Axis } from './taxonomy';
import { axisWhere } from './topic-decks';
import { deckVocabNames } from './seo/deck-vocab';

/**
 * Names for worksheets that share one title (2026-12-31). 703 series of single worksheets carried one title each (about 100
 * "Cryptogram Practice" in every language), so a topic page showed 24 cards with the same name: a teacher could not tell
 * them apart and Google saw 24 times the same link text. A repeated title now gets its number in the series ("Cryptogram
 * Practice 12") and, when we know them, the words that stand on the sheet (content/deck-vocab, traced to the deck itself).
 * The number is the place among the published worksheets of that title and language, by address, so it is the same on every
 * page that lists the worksheet. Numbered titles stand on our own pages only; the title of the worksheet itself is unchanged.
 */
type Row = { slug: string; title: unknown };
const TTL_MS = 60 * 60 * 1000;
const cache = new Map<string, { at: number; numbers: Map<string, number> }>();

const titleIn = (title: unknown, locale: string): string =>
  title && typeof title === 'object' ? ((title as Record<string, string>)[locale] ?? '') : '';

/** slug -> number, only for worksheets whose title is shared by another one of the same type and language. */
async function seriesNumbers(locale: string, exerciseType: string): Promise<Map<string, number>> {
  const key = `${locale}|${exerciseType}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.numbers;
  const rows = (await prisma.deck.findMany({
    where: { language: locale, status: 'published', contentLanguage: null, exerciseType },
    select: { slug: true, title: true },
  })) as Row[];
  const numbers = numberSeries(rows, locale);
  cache.set(key, { at: Date.now(), numbers });
  return numbers;
}

export function numberSeries(rows: Row[], locale: string): Map<string, number> {
  const series = new Map<string, string[]>();
  for (const r of rows) {
    const t = titleIn(r.title, locale);
    if (t) series.set(t, [...(series.get(t) ?? []), r.slug]);
  }
  const numbers = new Map<string, number>();
  for (const slugs of Array.from(series.values())) {
    if (slugs.length < 2) continue;
    slugs.sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).forEach((s, i) => numbers.set(s, i + 1));
  }
  return numbers;
}

/** "Sudoku" + 3 -> "Sudoku 3"; after a digit or a sign the number stands in brackets ("Add to 10 (3)"). */
export function numberedTitle(title: string, n: number): string {
  return /\p{L}$/u.test(title) ? `${title} ${n}` : `${title} (${n})`;
}

export interface DeckCardName { title: string; detail?: string; n: number; series: string }

export async function deckCardNames(
  decks: Array<{ id: string; slug: string; exerciseType: string; title: unknown }>,
  locale: string,
): Promise<Map<string, DeckCardName>> {
  const out = new Map<string, DeckCardName>();
  try {
    const types = Array.from(new Set(decks.map((d) => d.exerciseType)));
    const byType = new Map(await Promise.all(types.map(async (t) => [t, await seriesNumbers(locale, t)] as const)));
    for (const d of decks) {
      const n = byType.get(d.exerciseType)?.get(d.slug);
      const title = titleIn(d.title, locale);
      if (n && title) out.set(d.id, { n, series: title, title: numberedTitle(title, n), detail: deckVocabNames(locale, d.slug)?.join(', ') });
    }
  } catch { /* without the names a card keeps its plain title */ }
  return out;
}

/** The worksheets of one page with every series in the order of its numbers (1, 2, 3 …); each series keeps its places. */
export function inSeriesOrder<T extends { id: string }>(decks: T[], names: Map<string, DeckCardName>): T[] {
  const series = new Map<string, T[]>();
  for (const d of decks) { const s = names.get(d.id)?.series; if (s) series.set(s, [...(series.get(s) ?? []), d]); }
  for (const list of Array.from(series.values())) list.sort((a, b) => (names.get(a.id)?.n ?? 0) - (names.get(b.id)?.n ?? 0));
  return decks.map((d) => { const s = names.get(d.id)?.series; return s ? (series.get(s)!.shift() as T) : d; });
}

/** The single worksheets of a topic that are a page for search (seo-decks-for-search.json), with their names; for the link list. */
export async function searchDecksOfTopic(axis: Axis, axisKey: string, locale: string): Promise<{ slug: string; h1: string; href: string }[]> {
  try {
    const where = await axisWhere(axis, axisKey, locale);
    const slugs = searchDeckSlugs(locale);
    if (!where || !slugs.length) return [];
    const rows = await prisma.deck.findMany({
      where: { ...where, slug: { in: slugs } }, select: { id: true, slug: true, title: true, exerciseType: true }, orderBy: { slug: 'asc' }, take: 40,
    });
    const names = await deckCardNames(rows, locale);
    return rows.map((r) => {
      const n = names.get(r.id);
      return { slug: r.slug, h1: n ? (n.detail ? `${n.title}: ${n.detail}` : n.title) : titleIn(r.title, locale), href: `/${locale}/decks/${r.slug}/` };
    }).filter((r) => r.h1);
  } catch { return []; }
}

export interface PuzzleSentence { n: number; slug: string; text: string }

/** The hidden sentence of every cryptogram of a language, in the order of the card numbers; [] when unknown. */
export async function cryptogramSentences(locale: string): Promise<PuzzleSentence[]> {
  const known = (cryptogram as Record<string, Record<string, string>>)[locale];
  if (!known) return [];
  const numbers = await seriesNumbers(locale, 'cryptogram');
  return Object.entries(known)
    .filter(([slug]) => numbers.has(slug))
    .map(([slug, text]) => ({ n: numbers.get(slug) as number, slug, text }))
    .sort((a, b) => a.n - b.n);
}
