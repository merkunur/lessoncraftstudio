import { prisma } from './prisma';
import { Axis, ageRangeToLevelKey } from './taxonomy';
import { TopicDeckSummary } from './topic-decks';

// Catalog variety Arc 1 helpers per CLAUDE.md §16.2 + §17.4 + §1 (path 2):
// algorithmic below-the-fold variety strips on topic pages + numeric scale
// copy on the homepage. ISR-cached at the calling page level (topic page
// revalidate=3600). All queries respect status='published' + §16.6 honesty.
//
// Since 31 Dec 2026 only the strip "for other ages" is left (max 1 deck per educational level).

const DECK_SELECT = {
  id: true,
  slug: true,
  language: true,
  title: true,
  description: true,
  exerciseType: true,
  exerciseMode: true,
  contentLanguage: true,
  ageRange: true,
  subjectTags: true,
  thumbnailUrl: true,
  pdfUrl: true,
  htmlUrl: true,
  publishedAt: true,
  updatedAt: true,
} as const;

/**
 * Strip 3 — other educational-levels at the same axis-key (cross-axis).
 * Only valid when the current page's axis is theme or exercise-type. Educational-
 * level pages skip this strip (guard at caller too).
 * Diversity-shuffle: max 1 deck per educational-level.
 *
 * At n=116 this typically self-skips because each (locale, exercise_type) tuple
 * has exactly one deck — only 1 educational-level represented. Becomes
 * meaningful as inventory grows past 1-deck-per-tuple.
 */
export async function fetchDecksOtherAges(
  axis: Axis,
  axisKey: string,
  currentLocale: string,
  limit: number = 6
): Promise<TopicDeckSummary[]> {
  if (axis === 'educational-level') return [];

  let where: Record<string, unknown>;
  if (axis === 'exercise-type') {
    where = { exerciseType: axisKey, language: currentLocale, status: 'published', contentLanguage: null };
  } else if (axis === 'theme') {
    where = { subjectTags: { has: axisKey }, language: currentLocale, status: 'published', contentLanguage: null };
  } else {
    return [];
  }

  const decks = (await prisma.deck.findMany({
    where,
    select: DECK_SELECT,
    orderBy: [{ publishedAt: 'desc' }, { id: 'asc' }],
  })) as unknown as TopicDeckSummary[];

  const seenLevels = new Set<string>();
  const out: TopicDeckSummary[] = [];
  for (const d of decks) {
    const level = ageRangeToLevelKey(d.ageRange);
    if (!level || seenLevels.has(level)) continue;
    seenLevels.add(level);
    out.push(d);
    if (out.length >= limit) break;
  }
  return out;
}
