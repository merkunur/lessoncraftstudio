import mergedTopics from '@/content/seo-merged-topics.json';
import { prisma } from './prisma';
import { belongsToTopic, familiesOfTopic, kindOf, varietyPicks } from './topic-kinds';
import { leadsToSearchPage } from './seo/landing-content';
import { Axis, levelKeyToAgeRanges, listAxisKeys, listExerciseModeKeys, exerciseTypeKeysForSubject } from './taxonomy';
import { INTERACTIVE_EXERCISE_TYPES, INTERACTIVE_PRINTABLE_FAMILIES } from '@/config/interactive-exercise-types';
import { INTERACTIVE_LEVEL_SET_TYPES, printOnlyCodesOf } from '@/config/interactive-level-set-types';

export interface TopicDeckSummary {
  id: string;
  slug: string;
  language: string;
  title: any;
  description: any;
  exerciseType: string;
  exerciseMode: string | null;
  ageRange: string;
  subjectTags: string[];
  thumbnailUrl: string;
  pdfUrl: string;
  answerKeyUrl: string | null;
  htmlUrl: string;
  publishedAt: Date | null;
  updatedAt: Date;
}

export const DECK_SELECT = {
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
  answerKeyUrl: true,
  htmlUrl: true,
  publishedAt: true,
  updatedAt: true,
} as const;

/**
 * Monolingual-catalog guard: excludes cross-language (2nd-language vocab) decks
 * (contentLanguage set) from every monolingual browse surface. Cross-language
 * decks live in the /learn ("Languages") category instead. Spread into every
 * topic/browse/variety/breadth-grid `where`.
 */
export const MONOLINGUAL_WHERE = { contentLanguage: null } as const;

// De-orphan (Wave 5): picture-sort "-vs-" pairs carry a single combined "X-vs-Y" subjectTag, so a theme hub for X
// (or Y) must also surface them. getVsKeysForTheme returns the published "-vs-" subjectTags whose split on "-vs-"
// has axisKey as an EXACT component — exact-equality, not substring, so `animals` matches `animals-vs-vehicles`
// but never `zoo_animals-vs-...` or `...-vs-zoo_animals` (the anchor-precision guarantee). Cached at module scope
// (the set is stable; refreshes on instance restart / deploy). Rollback = stop calling themeSubjectTagsWhere.
let _vsKeysCache: string[] | null = null;
async function loadAllVsKeys(): Promise<string[]> {
  if (_vsKeysCache) return _vsKeysCache;
  const rows = await prisma.$queryRaw<{ t: string }[]>`
    SELECT DISTINCT t FROM decks, unnest(subject_tags) AS t WHERE status = 'published' AND content_language IS NULL AND t LIKE '%-vs-%'`;
  _vsKeysCache = rows.map((r) => r.t);
  return _vsKeysCache;
}
async function getVsKeysForTheme(axisKey: string): Promise<string[]> {
  const all = await loadAllVsKeys();
  return all.filter((k) => { const p = k.split('-vs-'); return p.length === 2 && (p[0] === axisKey || p[1] === axisKey); });
}
/** Theme-hub subjectTags WHERE that also matches "-vs-" pairs containing the theme (pure-Prisma, composable). */
async function themeSubjectTagsWhere(
  axisKey: string
): Promise<{ subjectTags: { has: string } } | { subjectTags: { hasSome: string[] } }> {
  const vs = await getVsKeysForTheme(axisKey);
  return vs.length ? { subjectTags: { hasSome: [axisKey, ...vs] } } : { subjectTags: { has: axisKey } };
}

/**
 * Fetch published decks matching the given axis + axis-key + locale.
 *
 * Axis semantics:
 *  - exercise-type: deck.exerciseType matches the axis-key (which equals the
 *    canonical app name 1:1 per CLAUDE.md §14.10).
 *  - theme: deck.subjectTags includes the axis-key.
 *  - educational-level: deck.ageRange maps to the axis-key per
 *    CLAUDE.md §17.8.6 mapping table.
 */
/** The default grid order (matches sort=newest, the canonical no-param view). */
const TOPIC_DEFAULT_ORDER = [{ publishedAt: 'desc' as const }, { id: 'asc' as const }];

/** Does the topic hold any worksheet in this language? One row, never the whole list (a grade holds 10,000: 5 s a page, 2027-01-01). */
export async function axisHasDecks(axis: Axis, axisKey: string, locale: string): Promise<boolean> {
  const where = await axisWhere(axis, axisKey, locale);
  return !!where && (await prisma.deck.findFirst({ where, select: { id: true } })) !== null;
}

export async function fetchDecksForAxis(
  axis: Axis,
  axisKey: string,
  locale: string
): Promise<TopicDeckSummary[]> {
  const where = await axisWhere(axis, axisKey, locale);
  if (!where) return [];
  return prisma.deck.findMany({
    where,
    select: DECK_SELECT,
    orderBy: TOPIC_DEFAULT_ORDER,
  }) as unknown as Promise<TopicDeckSummary[]>;
}

/**
 * The published-deck WHERE for one (axis, axis-key, locale).
 *
 * Extracted from fetchDecksForAxis so the metadata path can ask for just the
 * ONE lead deck without pulling the whole grid (a theme hub can hold hundreds
 * of rows, and generateMetadata runs on every render). Returns null when the
 * axis-key resolves to nothing — callers treat that as "no decks".
 */
/**
 * Worksheet families that get a hub of their OWN: their automatic topic page `/topic/<family>` still answers (the
 * pages of the family link to it), but it is `noindex` and stands in no sitemap, footer or topic index. The readers
 * (Daily Teaching System, Part 8) are books, published as never-indexed pages; their hubs by set and by level are
 * designed pages that come with the first 60 books. Without this, the taxonomy entry alone would create an
 * indexable "Readers" topic page that lists never-indexed books.
 */
export const FAMILIES_WITH_OWN_HUB: ReadonlySet<string> = new Set(['readers']);

/**
 * "One search = one page" for themes (2026-12-24): the topic page of a black-and-white or second picture set of a theme
 * ("Animals BW 3") answers the same search as the page of the theme itself. It stays open for visitors, is `noindex` and
 * leaves the sitemap and hreflang. Data: frontend/content/seo-merged-topics.json (keep = pages that had a search visitor).
 */
export function isMergedTopic(axis: Axis, axisKey: string, locale: string): boolean {
  if (axis !== 'theme' || !(axisKey in mergedTopics.main)) return false;
  return !((mergedTopics.keep as Record<string, string[]>)[locale] ?? []).includes(axisKey);
}

export async function axisWhere(
  axis: Axis,
  axisKey: string,
  locale: string
): Promise<Record<string, unknown> | null> {
  const base = { language: locale, status: 'published', ...MONOLINGUAL_WHERE };
  if (axis === 'exercise-type') return { ...base, exerciseType: axisKey };
  // De-orphan (Wave 5): match the theme exactly OR as a "-vs-" component (see themeSubjectTagsWhere).
  if (axis === 'theme') return { ...base, ...(await themeSubjectTagsWhere(axisKey)) };
  if (axis === 'educational-level') {
    const ageRanges = levelKeyToAgeRanges(axisKey);
    if (ageRanges.length === 0) return null;
    return { ...base, ageRange: { in: ageRanges } };
  }
  return null;
}

/**
 * The first deck a visitor sees on a topic hub — the one whose picture the page
 * should use as its own og:image.
 *
 * Every topic hub used to share a single brand image (`/og-homepage.png`) across
 * ~5,000 pages, on the most-crawled section of the site. Each deck already has a
 * real 1200×630 composite next to it on disk (§17.8.19), so a hub can show
 * something that is genuinely on the page at no asset cost.
 *
 * Cheap by construction: findFirst + a 4-column select, in the same order the
 * grid renders (sort=newest), so the image matches the first card a visitor sees.
 * Returns null for an empty hub — the caller falls back to the brand image.
 */
/**
 * One lead deck slug per exerciseType for a locale, in ONE round-trip.
 *
 * Powers the worksheet-makers hub's 33 specimen thumbnails. fetchMakerSamples
 * is the wrong tool there (2–6+ queries per maker → ~70–150 queries for the
 * full floor, computing per-mode metadata the hub never shows). This is the
 * same narrow-select full-locale fetch the facet helpers below use (~4ms p95
 * at 55K decks per the getFacetCounts measurement), reduced first-per-type in
 * JS so the winning deck matches the first card the maker's own topic grid
 * shows (TOPIC_DEFAULT_ORDER = sort=newest).
 *
 * Thumbnail URLs must be derived from the returned slug via
 * deckAssets()/wwwImg() — never from the DB's thumbnailUrl column (§8.1 drift).
 */
export interface LeadDeckCandidate {
  slug: string;
  /** Primary theme tag (subjectTags[0]) — lets the hub spread themes across
   *  the 33 cards instead of every specimen wearing the newest wave's theme. */
  theme: string | null;
}

export async function fetchLeadDeckCandidatesByExerciseType(
  locale: string,
  perType = 6
): Promise<Map<string, LeadDeckCandidate[]>> {
  const rows = (await prisma.deck.findMany({
    where: { language: locale, status: 'published', ...MONOLINGUAL_WHERE },
    select: { slug: true, exerciseType: true, subjectTags: true },
    orderBy: TOPIC_DEFAULT_ORDER,
  })) as Array<{ slug: string; exerciseType: string; subjectTags: string[] }>;
  const lead = new Map<string, LeadDeckCandidate[]>();
  for (const r of rows) {
    let list = lead.get(r.exerciseType);
    if (!list) {
      list = [];
      lead.set(r.exerciseType, list);
    }
    if (list.length >= perType) continue;
    const theme = r.subjectTags && r.subjectTags.length > 0 ? r.subjectTags[0] : null;
    // keep candidates theme-distinct within a type so the picker has real choice
    if (theme !== null && list.some((c) => c.theme === theme)) continue;
    list.push({ slug: r.slug, theme });
  }
  return lead;
}

export async function fetchLeadDeckForAxes(
  axes: Array<{ axis: Axis; axisKey: string }>,
  locale: string
): Promise<Pick<TopicDeckSummary, 'slug' | 'exerciseType' | 'ageRange' | 'subjectTags' | 'title'> | null> {
  const clauses: Record<string, unknown>[] = [];
  for (const a of axes) {
    const w = await axisWhere(a.axis, a.axisKey, locale);
    if (!w) return null; // an axis that resolves to nothing means an empty hub
    clauses.push(w);
  }
  if (clauses.length === 0) return null;
  // Conjunctive across axes, matching the grid's own multi-axis semantics.
  const where = clauses.length === 1 ? clauses[0] : { AND: clauses };
  return prisma.deck.findFirst({
    where,
    select: { slug: true, exerciseType: true, ageRange: true, subjectTags: true, title: true },
    orderBy: TOPIC_DEFAULT_ORDER,
  }) as unknown as Promise<Pick<TopicDeckSummary, 'slug' | 'exerciseType' | 'ageRange' | 'subjectTags' | 'title'> | null>;
}

/**
 * For a given (axis, locale), find all axis-keys that have ≥1 published deck.
 * Used by generateStaticParams + sitemap + footer wiring to avoid fabricating
 * links to empty topic pages (per Footer.tsx convention §5.6).
 *
 * Single round-trip: groups published decks once per axis/locale, then maps
 * back to taxonomy axis-keys.
 */
export async function listNonEmptyAxisKeys(
  axis: Axis,
  locale: string
): Promise<string[]> {
  if (axis === 'exercise-type') {
    const grouped = await prisma.deck.groupBy({
      by: ['exerciseType'],
      where: { language: locale, status: 'published', contentLanguage: null },
      _count: { _all: true },
    });
    const present = new Set(grouped.map(g => g.exerciseType));
    return listAxisKeys(axis).filter(k => present.has(k) && !FAMILIES_WITH_OWN_HUB.has(k));
  }
  if (axis === 'theme') {
    const decks = await prisma.deck.findMany({
      where: { language: locale, status: 'published', contentLanguage: null },
      select: { subjectTags: true },
    });
    const present = new Set<string>();
    for (const d of decks) {
      for (const tag of d.subjectTags) present.add(tag);
    }
    return listAxisKeys(axis).filter(k => present.has(k));
  }
  if (axis === 'educational-level') {
    const grouped = await prisma.deck.groupBy({
      by: ['ageRange'],
      where: { language: locale, status: 'published', contentLanguage: null },
      _count: { _all: true },
    });
    const presentRanges = new Set(grouped.map(g => g.ageRange));
    return listAxisKeys(axis).filter(k => {
      const ranges = levelKeyToAgeRanges(k);
      return ranges.some(r => presentRanges.has(r));
    });
  }
  return [];
}

/**
 * Same gate as listNonEmptyAxisKeys, but keeps the per-key published-deck
 * count the groupBys already compute (the theme branch delegates to
 * listAllNonEmptyThemesWithCounts, which tallies subjectTags the same way).
 * Order: taxonomy registry order for exercise-type/educational-level (the
 * caller re-sorts by localized name), count-desc for theme.
 * Used by the /topic index hub tiles (count pills). Additive — no existing
 * caller of listNonEmptyAxisKeys changes.
 */
export async function listNonEmptyAxisKeysWithCounts(
  axis: Axis,
  locale: string
): Promise<Array<{ axisKey: string; count: number }>> {
  if (axis === 'exercise-type') {
    const grouped = await prisma.deck.groupBy({
      by: ['exerciseType'],
      where: { language: locale, status: 'published', contentLanguage: null },
      _count: { _all: true },
    });
    const countByType = new Map(grouped.map(g => [g.exerciseType, g._count._all]));
    return listAxisKeys(axis)
      .filter(k => !FAMILIES_WITH_OWN_HUB.has(k))
      .filter(k => countByType.has(k))
      .map(k => ({ axisKey: k, count: countByType.get(k) ?? 0 }));
  }
  if (axis === 'theme') {
    return listAllNonEmptyThemesWithCounts(locale);
  }
  if (axis === 'educational-level') {
    const grouped = await prisma.deck.groupBy({
      by: ['ageRange'],
      where: { language: locale, status: 'published', contentLanguage: null },
      _count: { _all: true },
    });
    const countByRange = new Map(grouped.map(g => [g.ageRange, g._count._all]));
    return listAxisKeys(axis)
      .map(k => ({
        axisKey: k,
        count: levelKeyToAgeRanges(k).reduce((sum, r) => sum + (countByRange.get(r) ?? 0), 0),
      }))
      .filter(x => x.count > 0);
  }
  return [];
}

/**
 * Latest updatedAt across decks matching (axis, axisKey, locale). Used by the
 * sitemap to set `lastmod` on topic URLs — the topic's content changes when
 * its underlying decks change.
 */
export async function topicLastModified(
  axis: Axis,
  axisKey: string,
  locale: string
): Promise<Date | null> {
  const decks = await fetchDecksForAxis(axis, axisKey, locale);
  if (decks.length === 0) return null;
  return decks.reduce<Date>(
    (max, d) => (d.updatedAt > max ? d.updatedAt : max),
    decks[0].updatedAt
  );
}

/**
 * Build a Prisma where-clause fragment for a single (axis, axisKey) filter.
 * Returns null when the axis-key resolves to an empty filter (e.g. unknown
 * educational-level key). Used by both fetchDecksForIntersection and the
 * single-axis fetch above; consolidates the per-axis WHERE shape.
 */
function buildAxisWhere(axis: Axis, axisKey: string): Record<string, unknown> | null {
  if (axis === 'exercise-type') {
    return { exerciseType: axisKey };
  }
  if (axis === 'theme') {
    return { subjectTags: { has: axisKey } };
  }
  if (axis === 'educational-level') {
    const ageRanges = levelKeyToAgeRanges(axisKey);
    if (ageRanges.length === 0) return null;
    return { ageRange: { in: ageRanges } };
  }
  return null;
}

/**
 * Fetch published decks matching BOTH (axis1, axisKey1) AND (axis2, axisKey2)
 * within the given locale. Powers the path-based 2-axis intersection routes
 * at /<locale>/topic/<axis-1-slug>/<axis-2-slug>/ per Arc 6c.
 *
 * Per the per-locale-bounded-fetch convention from BreadthGrid 317cb1a7 +
 * variety-strips 9e83ddff, the WHERE clause is anchored on language + status
 * (hits the (language, status, *) compound indexes); the 2-axis filter
 * applies AND-style on top. Returns at most `take` rows; default 24 covers
 * page-1 of the eventual 6b cursor-pagination layer.
 */
export async function fetchDecksForIntersection(
  axis1: Axis,
  axisKey1: string,
  axis2: Axis,
  axisKey2: string,
  locale: string,
  options?: { take?: number }
): Promise<TopicDeckSummary[]> {
  if (axis1 === axis2) return []; // disjoint axes only
  const w1 = buildAxisWhere(axis1, axisKey1);
  const w2 = buildAxisWhere(axis2, axisKey2);
  if (!w1 || !w2) return [];
  const take = options?.take ?? 24;
  return prisma.deck.findMany({
    where: { language: locale, status: 'published', contentLanguage: null, ...w1, ...w2 },
    select: DECK_SELECT,
    orderBy: [{ publishedAt: 'desc' }, { id: 'asc' }],
    take,
  }) as unknown as Promise<TopicDeckSummary[]>;
}

/**
 * Count published decks matching the 2-axis intersection. Used by the route
 * handler's empty-intersection 404 check (defense-in-depth per §16.6.1) +
 * by the intersection-page header's "<count> decks" line.
 */
export async function countDecksForIntersection(
  axis1: Axis,
  axisKey1: string,
  axis2: Axis,
  axisKey2: string,
  locale: string
): Promise<number> {
  if (axis1 === axis2) return 0;
  const w1 = buildAxisWhere(axis1, axisKey1);
  const w2 = buildAxisWhere(axis2, axisKey2);
  if (!w1 || !w2) return 0;
  return prisma.deck.count({
    where: { language: locale, status: 'published', contentLanguage: null, ...w1, ...w2 },
  });
}

/**
 * Build the WHERE fragment for a subject×grade hub: decks whose exercise_type is
 * in the subject bucket AND whose age_range is in the grade level. `subject` is a
 * bucket over exercise-types (NOT a per-deck column, NOT a formal Axis), so unlike
 * buildAxisWhere this expands to an `exerciseType IN (...)` set. Powers the
 * /<locale>/topic/<subject-slug>/<grade-slug> hubs (e.g. /de/topic/mathe/1-klasse).
 */
function buildSubjectLevelWhere(
  subjectKey: string,
  levelKey: string,
  locale: string,
  playable = false
): Record<string, unknown> | null {
  const types = exerciseTypeKeysForSubject(subjectKey);
  const ageRanges = levelKeyToAgeRanges(levelKey);
  if (types.length === 0 || ageRanges.length === 0) return null;
  if (playable) return { ageRange: { in: ageRanges }, ...playableWhere(types, locale) };
  return { exerciseType: { in: types }, ageRange: { in: ageRanges } };
}

/**
 * The pages of these worksheet types that PLAY on screen, as a database filter: the rule of
 * lib/level-sets.ts `pageIsInteractive`. An indexed page plays when its type is one of the apps or an
 * interactive printable family; a Level Set page (never indexed) plays when its type ships a screen and its
 * variation is not one of the print-only ones (the variation code its slug ends with: `…-k332` or `…-k332-3`).
 *
 * Until 2026-11-13 the online hubs ("N free interactive exercises … play in the browser") counted and listed
 * EVERY page of the subject and grade; measured that day, 40 % of those pages were PDF only, and the science
 * hubs promised interactive exercises where not one page played.
 */
function playableWhere(types: string[], locale: string): Record<string, unknown> {
  const indexed = types.filter((t) => INTERACTIVE_EXERCISE_TYPES.has(t) || INTERACTIVE_PRINTABLE_FAMILIES.has(t));
  const sets = types.filter((t) => INTERACTIVE_LEVEL_SET_TYPES.has(t));
  const codesOf = (t: string) => printOnlyCodesOf(t, locale);
  return {
    OR: [
      { indexable: true, exerciseType: { in: indexed } },
      { indexable: false, exerciseType: { in: sets.filter((t) => codesOf(t).length === 0) } },
      ...sets.filter((t) => codesOf(t).length > 0).map((t) => ({
        indexable: false,
        exerciseType: t,
        NOT: { OR: codesOf(t).flatMap((code) => [{ slug: { endsWith: `-${code}` } }, { slug: { contains: `-${code}-` } }]) },
      })),
    ],
  };
}

/** Fetch published decks for a subject×grade hub (subject bucket × level), monolingual. */
export async function fetchDecksForSubjectLevel(
  subjectKey: string,
  levelKey: string,
  locale: string,
  options?: { take?: number; playable?: boolean }
): Promise<TopicDeckSummary[]> {
  const w = buildSubjectLevelWhere(subjectKey, levelKey, locale, options?.playable);
  if (!w) return [];
  const where = { language: locale, status: 'published', contentLanguage: null, ...w };
  const take = options?.take ?? 24;
  // A hub shows what the grade HAS: one worksheet of every kind, families taking turns (lib/topic-kinds.ts). "The newest 24"
  // alone was 24 copies of whatever was published last (2026-11-13: 24 set copies of one word-problem page on Grade 1).
  const all = await prisma.deck.findMany({ where, select: { id: true, slug: true, exerciseType: true, exerciseMode: true, indexable: true } });
  const ids = varietyPicks(all.map((r) => ({ ...r, indexable: leadsToSearchPage(locale, r.slug) }))).picks.slice(0, take).map((r) => r.id);
  const rows = (await prisma.deck.findMany({ where: { id: { in: ids } }, select: DECK_SELECT })) as unknown as TopicDeckSummary[];
  const at = new Map(ids.map((id, i) => [id, i]));
  return rows.sort((x, y) => (at.get((x as unknown as { id: string }).id) ?? 0) - (at.get((y as unknown as { id: string }).id) ?? 0));
}

/** Latest content update in a subject×grade bucket — the hub's honest "Updated" date (Unit 6). */
export async function latestDeckUpdateForSubjectLevel(
  subjectKey: string,
  levelKey: string,
  locale: string
): Promise<Date | null> {
  const w = buildSubjectLevelWhere(subjectKey, levelKey, locale);
  if (!w) return null;
  const r = await prisma.deck.aggregate({
    where: { language: locale, status: 'published', contentLanguage: null, ...w },
    _max: { updatedAt: true },
  });
  return r._max.updatedAt ?? null;
}

/** Count published decks for a subject×grade hub — empty-guard + header count. */
/**
 * The first deck on a subject×grade hub — its og:image source, same rationale
 * as fetchLeadDeckForAxes (these hubs used the shared brand asset too).
 */
export async function fetchLeadDeckForSubjectLevel(
  subjectKey: string,
  levelKey: string,
  locale: string
): Promise<Pick<TopicDeckSummary, 'slug' | 'exerciseType' | 'ageRange' | 'subjectTags' | 'title'> | null> {
  const w = buildSubjectLevelWhere(subjectKey, levelKey, locale);
  if (!w) return null;
  return prisma.deck.findFirst({
    where: { language: locale, status: 'published', ...MONOLINGUAL_WHERE, ...w },
    select: { slug: true, exerciseType: true, ageRange: true, subjectTags: true, title: true },
    orderBy: TOPIC_DEFAULT_ORDER,
  }) as unknown as Promise<Pick<TopicDeckSummary, 'slug' | 'exerciseType' | 'ageRange' | 'subjectTags' | 'title'> | null>;
}

export async function countDecksForSubjectLevel(
  subjectKey: string,
  levelKey: string,
  locale: string,
  options?: { playable?: boolean }
): Promise<number> {
  const w = buildSubjectLevelWhere(subjectKey, levelKey, locale, options?.playable);
  if (!w) return 0;
  return prisma.deck.count({
    where: { language: locale, status: 'published', contentLanguage: null, ...w },
  });
}

/**
 * Enumerate all non-empty (axisKey1, axisKey2) tuples for a given axis-pair
 * and locale — used by sitemap-generation to emit only intersection URLs
 * that have ≥1 published deck (per §16.6.1 substrate-honesty doctrine).
 *
 * Strategy:
 *   - Fetch all (exerciseType, ageRange, subjectTags) tuples for published
 *     decks in this locale. Project per-deck onto the (axis1, axis2) tuple
 *     space; deduplicate.
 *   - Theme axis fanout: a deck with subjectTags=['animals','vehicles'] yields
 *     one tuple per distinct theme key it carries, joined with the other axis.
 *   - Educational-level axis: collapse ageRange to the level-key via
 *     ageRangeToLevelKey reverse mapping (single mapping per range).
 *   - Filter both keys against the registered taxonomy (skip orphan tags).
 */
export async function listNonEmptyIntersections(
  axis1: Axis,
  axis2: Axis,
  locale: string
): Promise<Array<{ key1: string; key2: string; lastModified: Date | null }>> {
  if (axis1 === axis2) return [];
  // Pull `updatedAt` in the same findMany so callers (sitemap shard 2 per
  // §17.10.1) can derive per-intersection lastmod without a second DB
  // round-trip. Replaces the previous per-intersection
  // intersectionLastModified() N+1 query (1 DB call per tuple × thousands
  // of tuples = static-export worker SIGTERMs at the 5-min budget).
  const decks = await prisma.deck.findMany({
    where: { language: locale, status: 'published', contentLanguage: null },
    select: { exerciseType: true, ageRange: true, subjectTags: true, updatedAt: true },
  });

  // Reverse-map ageRange (e.g. '5-7') to the educational-level axis-key
  // ('kindergarten') per §17.8.6 mapping. levelKeyToAgeRanges is one-to-many;
  // build the inverse here for efficiency.
  const levelKeys = listAxisKeys('educational-level');
  const rangeToLevel = new Map<string, string>();
  for (const lk of levelKeys) {
    for (const r of levelKeyToAgeRanges(lk)) rangeToLevel.set(r, lk);
  }

  const themeRegistry = new Set(listAxisKeys('theme'));
  const exerciseTypeRegistry = new Set(listAxisKeys('exercise-type'));

  function keysFor(axis: Axis, deck: { exerciseType: string; ageRange: string; subjectTags: string[] }): string[] {
    if (axis === 'exercise-type') {
      return exerciseTypeRegistry.has(deck.exerciseType) ? [deck.exerciseType] : [];
    }
    if (axis === 'theme') {
      return deck.subjectTags.filter(t => themeRegistry.has(t));
    }
    if (axis === 'educational-level') {
      const lk = rangeToLevel.get(deck.ageRange);
      return lk ? [lk] : [];
    }
    return [];
  }

  // Aggregate max(updatedAt) per (key1, key2) tuple in one pass.
  const tupleLastMod = new Map<string, Date>();
  for (const d of decks) {
    const ks1 = keysFor(axis1, d);
    const ks2 = keysFor(axis2, d);
    for (const k1 of ks1) {
      for (const k2 of ks2) {
        const key = `${k1}|${k2}`;
        const current = tupleLastMod.get(key);
        if (!current || d.updatedAt > current) {
          tupleLastMod.set(key, d.updatedAt);
        }
      }
    }
  }

  const out: Array<{ key1: string; key2: string; lastModified: Date | null }> = [];
  for (const [key, lastModified] of tupleLastMod) {
    const [k1, k2] = key.split('|');
    out.push({ key1: k1, key2: k2, lastModified });
  }
  return out;
}

/**
 * Latest updatedAt across decks matching the 2-axis intersection. Sitemap
 * lastmod for intersection URLs.
 */
export async function intersectionLastModified(
  axis1: Axis,
  axisKey1: string,
  axis2: Axis,
  axisKey2: string,
  locale: string
): Promise<Date | null> {
  if (axis1 === axis2) return null;
  const w1 = buildAxisWhere(axis1, axisKey1);
  const w2 = buildAxisWhere(axis2, axisKey2);
  if (!w1 || !w2) return null;
  const row = await prisma.deck.findFirst({
    where: { language: locale, status: 'published', contentLanguage: null, ...w1, ...w2 },
    select: { updatedAt: true },
    orderBy: { updatedAt: 'desc' },
  });
  return row?.updatedAt ?? null;
}

/**
 * Sibling-axis listing within the same axis-kind. For SiblingAxisStrip on
 * single-axis topic pages: given (axis=theme, currentAxisKey=animals,
 * locale=en), returns all OTHER theme axis-keys with ≥1 published en deck,
 * sorted by deck-count desc. Caller (UI) caps display per Arc 6a Q2 lock
 * (top 8) with alphabetic-by-localized-name tiebreak.
 *
 * §16.6 substrate-honesty: only siblings with ≥1 published deck for the
 * current locale appear. Single round-trip via prisma.deck.groupBy.
 */
export async function listSiblingAxisKeysWithCounts(
  axis: Axis,
  currentAxisKey: string,
  locale: string
): Promise<Array<{ axisKey: string; count: number }>> {
  if (axis === 'exercise-type') {
    const grouped = await prisma.deck.groupBy({
      by: ['exerciseType'],
      where: { language: locale, status: 'published', contentLanguage: null },
      _count: { _all: true },
    });
    const registry = new Set(listAxisKeys(axis));
    return grouped
      .filter(g => g.exerciseType !== currentAxisKey && registry.has(g.exerciseType))
      .map(g => ({ axisKey: g.exerciseType, count: g._count._all }))
      .sort((a, b) => b.count - a.count);
  }
  if (axis === 'theme') {
    // subjectTags is a String[] column; can't groupBy directly. Pull all rows
    // and tally per tag. Per-locale-bounded by language filter; index hit on
    // (language, status, *) compound prefixes.
    const decks = await prisma.deck.findMany({
      where: { language: locale, status: 'published', contentLanguage: null },
      select: { subjectTags: true },
    });
    const registry = new Set(listAxisKeys(axis));
    const counts = new Map<string, number>();
    for (const d of decks) {
      for (const tag of d.subjectTags) {
        if (tag === currentAxisKey || !registry.has(tag)) continue;
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .map(([axisKey, count]) => ({ axisKey, count }))
      .sort((a, b) => b.count - a.count);
  }
  if (axis === 'educational-level') {
    const grouped = await prisma.deck.groupBy({
      by: ['ageRange'],
      where: { language: locale, status: 'published', contentLanguage: null },
      _count: { _all: true },
    });
    // Aggregate ageRange tallies into educational-level keys (one ageRange
    // typically maps to one level per §17.8.6, but the reverse map allows
    // multi-range levels).
    const levelKeys = listAxisKeys('educational-level');
    const levelCounts = new Map<string, number>();
    for (const lk of levelKeys) {
      if (lk === currentAxisKey) continue;
      const ranges = new Set(levelKeyToAgeRanges(lk));
      let total = 0;
      for (const g of grouped) {
        if (ranges.has(g.ageRange)) total += g._count._all;
      }
      if (total > 0) levelCounts.set(lk, total);
    }
    return Array.from(levelCounts.entries())
      .map(([axisKey, count]) => ({ axisKey, count }))
      .sort((a, b) => b.count - a.count);
  }
  return [];
}

/**
 * Cross-axis pivot listing for CrossAxisPivots. Given 1 or 2 anchor axes,
 * returns 2-axis intersections related to those anchors with ≥1 published
 * deck for the locale. Sorted by deck-count desc; caller applies the
 * limit cap (default 6 per Arc 6a Q1 lock).
 *
 * Single-anchor (single-axis topic page): enumerates intersections that
 * include the anchor axis. e.g. anchor={theme,animals} → returns
 * (theme=animals × any-level) + (theme=animals × any-exercise-type)
 * intersections that have ≥1 deck.
 *
 * Two-anchor (intersection page): enumerates OTHER intersections sharing
 * exactly one axis with the current page. e.g. anchors=[{theme,animals},
 * {educational-level,kindergarten}] → returns (animals × any-other-level)
 * + (animals × any-exercise-type) + (kindergarten × any-other-theme) +
 * (kindergarten × any-exercise-type), excluding the current intersection.
 *
 * Internally delegates to listNonEmptyIntersections for each axis pair the
 * anchor(s) participate in, then projects + filters + sorts.
 */
export async function listRelatedNonEmptyIntersections(
  currentAxes: Array<{ axis: Axis; axisKey: string }>,
  locale: string,
  limit: number = 6
): Promise<Array<{ axis1: Axis; key1: string; axis2: Axis; key2: string; count: number }>> {
  if (currentAxes.length < 1 || currentAxes.length > 2) return [];

  // Canonical axis-pair ordering: theme → educational-level → exercise-type
  // (mirrors Arc 6c URL-routing convention). Pairs always normalize to this
  // order for output.
  const RANK: Record<Axis, number> = { theme: 1, 'educational-level': 2, 'exercise-type': 3 };
  const ALL_AXES: Axis[] = ['theme', 'educational-level', 'exercise-type'];

  // Determine which axis pairs to enumerate. For 1 anchor: pair the anchor's
  // axis with each of the OTHER 2 axes. For 2 anchors: same set but exclude
  // the pair the anchors already form.
  const pairsToEnum: Array<[Axis, Axis]> = [];
  for (let i = 0; i < ALL_AXES.length; i++) {
    for (let j = i + 1; j < ALL_AXES.length; j++) {
      const pair: [Axis, Axis] = [ALL_AXES[i], ALL_AXES[j]];
      const involvesAnchor = currentAxes.some(a => a.axis === pair[0] || a.axis === pair[1]);
      if (involvesAnchor) pairsToEnum.push(pair);
    }
  }

  // Enumerate intersection counts per pair. Reuse listNonEmptyIntersections
  // for the per-pair tuple list, then re-count via groupBy-equivalent in JS
  // (listNonEmptyIntersections returns distinct tuples; we need their
  // deck-counts). Aggregate via a single-pass count fetch per pair.
  const allIntersections: Array<{ axis1: Axis; key1: string; axis2: Axis; key2: string; count: number }> = [];

  for (const [a1, a2] of pairsToEnum) {
    // Pull all decks for the locale once per pair for counting. Per-locale-
    // bounded fetch; index hit on (language, status, *) compound.
    const decks = await prisma.deck.findMany({
      where: { language: locale, status: 'published', contentLanguage: null },
      select: { exerciseType: true, ageRange: true, subjectTags: true },
    });

    const themeRegistry = new Set(listAxisKeys('theme'));
    const exerciseTypeRegistry = new Set(listAxisKeys('exercise-type'));
    const levelKeys = listAxisKeys('educational-level');
    const rangeToLevel = new Map<string, string>();
    for (const lk of levelKeys) {
      for (const r of levelKeyToAgeRanges(lk)) rangeToLevel.set(r, lk);
    }

    function keysFor(axis: Axis, deck: { exerciseType: string; ageRange: string; subjectTags: string[] }): string[] {
      if (axis === 'exercise-type') {
        return exerciseTypeRegistry.has(deck.exerciseType) ? [deck.exerciseType] : [];
      }
      if (axis === 'theme') {
        return deck.subjectTags.filter(t => themeRegistry.has(t));
      }
      if (axis === 'educational-level') {
        const lk = rangeToLevel.get(deck.ageRange);
        return lk ? [lk] : [];
      }
      return [];
    }

    const counts = new Map<string, number>();
    for (const d of decks) {
      const ks1 = keysFor(a1, d);
      const ks2 = keysFor(a2, d);
      for (const k1 of ks1) {
        for (const k2 of ks2) {
          const key = `${k1}|${k2}`;
          counts.set(key, (counts.get(key) ?? 0) + 1);
        }
      }
    }

    for (const [key, count] of counts) {
      const [k1, k2] = key.split('|');
      allIntersections.push({ axis1: a1, key1: k1, axis2: a2, key2: k2, count });
    }
  }

  // Anchor-filter: each intersection MUST include at least one anchor's
  // (axis, axisKey). For 2-anchor case, ALSO exclude the current intersection
  // (where both anchors match in canonical order).
  const anchorMatchesIntersection = (
    inter: { axis1: Axis; key1: string; axis2: Axis; key2: string },
    anchor: { axis: Axis; axisKey: string }
  ): boolean => {
    return (
      (inter.axis1 === anchor.axis && inter.key1 === anchor.axisKey) ||
      (inter.axis2 === anchor.axis && inter.key2 === anchor.axisKey)
    );
  };

  let filtered = allIntersections.filter(inter => {
    return currentAxes.some(a => anchorMatchesIntersection(inter, a));
  });

  if (currentAxes.length === 2) {
    const [a, b] = currentAxes;
    filtered = filtered.filter(inter => {
      const isCurrent =
        (anchorMatchesIntersection(inter, a) && anchorMatchesIntersection(inter, b));
      return !isCurrent;
    });
  }

  // Sort: deck-count desc; caller applies tiebreak via localized-name lookup.
  filtered.sort((x, y) => y.count - x.count);

  return filtered.slice(0, limit);
}

/**
 * Arc 6b — page-size for filter+sort+paginated topic-page surfaces.
 * Locked at 24 per operator Q-page-size adjudication. Compile-time
 * constant; consumers use this rather than hard-coding.
 */
export const TOPIC_PAGE_SIZE = 24;

/**
 * Arc 6b — sort key vocabulary for filter+sort+paginated surfaces.
 * - 'variety': every kind of worksheet once, families taking turns (lib/topic-kinds.ts); the default since 2027-01-01
 * - 'latest': publishedAt DESC + id ASC tiebreak (the default before)
 * - 'alpha-asc': slug ASC + id ASC (slug derives from title per §17.8.5;
 *   slug-alphabetic ≈ title-alphabetic for production decks)
 * - 'alpha-desc': slug DESC + id ASC
 *
 * Bare path = no `?sort` param = variety (default). The old `?sort=newest` redirects to the bare path.
 */
export type TopicSortKey = 'variety' | 'latest' | 'alpha-asc' | 'alpha-desc';

export function orderByForSort(sort: TopicSortKey) {
  if (sort === 'alpha-asc') return [{ slug: 'asc' as const }, { id: 'asc' as const }];
  if (sort === 'alpha-desc') return [{ slug: 'desc' as const }, { id: 'asc' as const }];
  // 'latest' (and every other key)
  return [{ publishedAt: 'desc' as const }, { id: 'asc' as const }];
}

/**
 * The worksheets an exercise-type page takes in: its own family and the kinds of other families that practise the same
 * skill (content/topic-kinds.json). A chosen mode belongs to the page's own family, so then only that family is read; a
 * chosen exercise type narrows the page to that family.
 */
function topicScope(
  primary: Array<{ axis: Axis; axisKey: string }>,
  secondary: Array<{ axis: Axis; axisKey: string }>,
  modeFilter?: string,
): { own?: string; where: Record<string, unknown>; keeps: (d: { slug: string; exerciseType: string }) => boolean } {
  const own = primary.find((a) => a.axis === 'exercise-type')?.axisKey;
  if (!own) return { where: {}, keeps: () => true };
  const chosen = secondary.find((a) => a.axis === 'exercise-type')?.axisKey;
  const families = modeFilter ? [own] : familiesOfTopic(own).filter((f) => !chosen || f === chosen);
  return { own, where: { exerciseType: { in: families } }, keeps: (d) => belongsToTopic(own, d) };
}

/**
 * Arc 6b — paginated + sorted + filtered deck fetch. Powers the
 * filter-sidebar + sort-dropdown + pagination UI on both single-axis
 * and intersection topic pages.
 *
 * primaryAxes carries the path-bound axes (1 anchor for single-axis;
 * 2 anchors for intersection per 6c canonical ordering). secondaryAxes
 * carries the searchParams-driven additional filters (per Q query-string
 * adjudication: universal English-canonical axis-keys).
 *
 * Combines via AND across all axes (operator-locked semantics: stricter
 * filtering as more facets are selected). Per per-locale-bounded fetch
 * convention from 317cb1a7 / 9e83ddff: anchors on language + status
 * (hits compound indexes); axis filters apply on top.
 *
 * Returns: paginated decks + totalCount (for ResultCount) + pageCount
 * (for Pagination). Out-of-range page handling is at the route handler
 * (per Q pagination adjudication: 404 not silent-redirect).
 */
export async function fetchDecksForTopicWithFilters(
  primaryAxes: Array<{ axis: Axis; axisKey: string }>,
  options: {
    secondaryAxes?: Array<{ axis: Axis; axisKey: string }>;
    modeFilter?: string;
    /** One kind only (`?kind=`): then all its worksheets are listed. */
    kind?: string;
    sort?: TopicSortKey;
    page?: number;
    pageSize?: number;
  },
  locale: string
): Promise<{ decks: TopicDeckSummary[]; totalCount: number; pageCount: number; kindCount: number; kinds: Record<string, { key: string; more: number }> }> {
  const sort = options.sort ?? 'variety';
  const page = Math.max(1, options.page ?? 1);
  const pageSize = options.pageSize ?? TOPIC_PAGE_SIZE;

  const allAxes = [...primaryAxes, ...(options.secondaryAxes ?? [])];

  // Build conjunctive WHERE from all axes. Empty filter on any axis aborts
  // (returns 0 results) — defense-in-depth against malformed param input.
  const whereFragments: Array<Record<string, unknown>> = [];
  for (const a of allAxes) {
    let w = buildAxisWhere(a.axis, a.axisKey);
    if (!w) {
      return { decks: [], totalCount: 0, pageCount: 0, kindCount: 0, kinds: {} };
    }
    // De-orphan (Wave 5): the theme axis on the rendered grid must also surface "-vs-" pairs containing the theme.
    if (a.axis === 'theme') {
      w = await themeSubjectTagsWhere(a.axisKey);
    }
    whereFragments.push(w);
  }

  // exercise-mode is subsidiary to exercise-type (only meaningful when path
  // is exercise-type-bound). Not a formal Axis but plumbs into WHERE.
  if (options.modeFilter) {
    whereFragments.push({ exerciseMode: options.modeFilter });
  }

  const scope = topicScope(primaryAxes, options.secondaryAxes ?? [], options.modeFilter);
  const baseWhere = {
    language: locale,
    status: 'published', contentLanguage: null,
    ...whereFragments.reduce((acc, w) => ({ ...acc, ...w }), {}),
    ...scope.where,
  };

  const rows = (await prisma.deck.findMany({
    where: baseWhere,
    select: { id: true, slug: true, exerciseType: true, exerciseMode: true, indexable: true },
    orderBy: orderByForSort(sort),
  })).filter((r) => scope.keeps(r) && (!options.kind || kindOf(r) === options.kind))
    // a card shows the worksheet of its kind whose page is for search (the database mark alone is wider than that list)
    .map((r) => ({ ...r, indexable: leadsToSearchPage(locale, r.slug) }));
  const { picks, sizes } = varietyPicks(rows, scope.own, sort !== 'variety');
  const ordered = options.kind ? rows : picks;
  const ids = ordered.slice((page - 1) * pageSize, page * pageSize).map((r) => r.id);
  const found = (await prisma.deck.findMany({
    where: { id: { in: ids } },
    select: DECK_SELECT,
  })) as unknown as TopicDeckSummary[];
  const byId = new Map(found.map((d) => [d.id, d]));
  const decks = ids.map((id) => byId.get(id)).filter((d): d is TopicDeckSummary => !!d);

  const totalCount = rows.length;
  const pageCount = Math.max(1, Math.ceil(ordered.length / pageSize));
  const shown = new Map<string, number>();
  for (const r of ordered) shown.set(kindOf(r), (shown.get(kindOf(r)) ?? 0) + 1);
  const kinds: Record<string, { key: string; more: number }> = {};
  for (const r of ordered.slice((page - 1) * pageSize, page * pageSize)) {
    const key = kindOf(r);
    kinds[r.id] = { key, more: (sizes.get(key) ?? 0) - (shown.get(key) ?? 0) };
  }
  return { decks, totalCount, pageCount, kindCount: sizes.size, kinds };
}

/**
 * Arc 6b — facet-count aggregation for the filter-sidebar UI.
 *
 * Returns counts per axis-key for the 3 facet axes (theme +
 * exercise-type + educational-level), respecting active filters.
 * Active filters apply via AND-style scoping; counts within an axis
 * reflect "how many decks would match if I add this filter on top of
 * the current selection."
 *
 * primaryAxes: path-bound axes (always applied). activeFilters:
 * additional secondary-axes already selected via searchParams. Counts
 * for the THIRD axis (the one NOT path-bound and NOT active) reflect
 * the cardinality the user would see if they added that axis as a
 * filter.
 *
 * Single round-trip via prisma.deck.findMany + JS aggregation. Could be
 * 3 separate groupBy calls (one per axis) but the JS path is simpler
 * given the theme axis requires unnest-fanout anyway. Per scaling-
 * checkpoint validation at 55K: ~4ms p95 for full-locale fetch + JS
 * aggregation; well under threshold.
 */
export async function getFacetCounts(
  primaryAxes: Array<{ axis: Axis; axisKey: string }>,
  activeFilters: Array<{ axis: Axis; axisKey: string }>,
  locale: string,
  modeFilter?: string,
  kind?: string
): Promise<Record<Axis, Array<{ axisKey: string; count: number }>>> {
  const allAxes = [...primaryAxes, ...activeFilters];
  const whereFragments: Array<Record<string, unknown>> = [];
  for (const a of allAxes) {
    const w = buildAxisWhere(a.axis, a.axisKey);
    if (!w) {
      return { theme: [], 'exercise-type': [], 'educational-level': [] };
    }
    whereFragments.push(w);
  }

  // Mode filter narrows the same way for facet counts (so counts on other
  // axes reflect the post-mode-filter cardinality).
  if (modeFilter) {
    whereFragments.push({ exerciseMode: modeFilter });
  }

  const scope = topicScope(primaryAxes, activeFilters, modeFilter);
  const baseWhere = {
    language: locale,
    status: 'published', contentLanguage: null,
    ...whereFragments.reduce((acc, w) => ({ ...acc, ...w }), {}),
    ...scope.where,
  };

  const decks = (await prisma.deck.findMany({
    where: baseWhere,
    select: { slug: true, exerciseType: true, exerciseMode: true, ageRange: true, subjectTags: true },
  })).filter((d) => scope.keeps(d) && (!kind || kindOf(d) === kind));

  const themeRegistry = new Set(listAxisKeys('theme'));
  const exerciseTypeRegistry = new Set(listAxisKeys('exercise-type'));
  const levelKeys = listAxisKeys('educational-level');
  const rangeToLevel = new Map<string, string>();
  for (const lk of levelKeys) {
    for (const r of levelKeyToAgeRanges(lk)) rangeToLevel.set(r, lk);
  }

  const themeCounts = new Map<string, number>();
  const exerciseTypeCounts = new Map<string, number>();
  const levelCounts = new Map<string, number>();

  for (const d of decks) {
    if (exerciseTypeRegistry.has(d.exerciseType)) {
      exerciseTypeCounts.set(d.exerciseType, (exerciseTypeCounts.get(d.exerciseType) ?? 0) + 1);
    }
    for (const tag of d.subjectTags) {
      if (themeRegistry.has(tag)) {
        themeCounts.set(tag, (themeCounts.get(tag) ?? 0) + 1);
      }
    }
    const lk = rangeToLevel.get(d.ageRange);
    if (lk) {
      levelCounts.set(lk, (levelCounts.get(lk) ?? 0) + 1);
    }
  }

  const toSortedArray = (m: Map<string, number>) =>
    Array.from(m.entries())
      .map(([axisKey, count]) => ({ axisKey, count }))
      .sort((a, b) => b.count - a.count);

  return {
    theme: toSortedArray(themeCounts),
    'exercise-type': toSortedArray(exerciseTypeCounts),
    // the grades stand in their own order, not by size
    'educational-level': levelKeys.filter((k) => levelCounts.has(k)).map((k) => ({ axisKey: k, count: levelCounts.get(k) as number })),
  };
}

/**
 * Exercise-mode facet counts for a specific exercise-type topic page.
 *
 * Mode is subsidiary to exercise-type — only meaningful when the user is
 * already viewing a specific app's topic page (path-bound axis is exercise-
 * type). Counts reflect post-active-filter cardinality so users see how
 * many decks would remain if they layered the mode filter on top.
 *
 * Returns non-null exercise_mode buckets only; null-mode decks (mode-less
 * apps per §17.8.5 default-mode-emits-null contract) don't appear as a
 * filterable option — they show by default when no mode filter is active.
 *
 * Validates against `topics-taxonomy.json axes.exercise-mode` registry —
 * any mode value not registered drops from the result (defensive against
 * future operator-app emit drift; preserves filter-UI integrity).
 */
export async function getExerciseModeCountsForType(
  exerciseTypeKey: string,
  activeFilters: Array<{ axis: Axis; axisKey: string }>,
  locale: string
): Promise<Array<{ axisKey: string; count: number }>> {
  const whereFragments: Array<Record<string, unknown>> = [
    { exerciseType: exerciseTypeKey },
  ];
  for (const a of activeFilters) {
    const w = buildAxisWhere(a.axis, a.axisKey);
    if (!w) return [];
    whereFragments.push(w);
  }

  const baseWhere = {
    language: locale,
    status: 'published', contentLanguage: null,
    exerciseMode: { not: null },
    ...whereFragments.reduce((acc, w) => ({ ...acc, ...w }), {}),
  };

  const decks = await prisma.deck.findMany({
    where: baseWhere,
    select: { exerciseMode: true },
  });

  const modeRegistry = new Set(listExerciseModeKeys());
  const modeCounts = new Map<string, number>();
  for (const d of decks) {
    if (!d.exerciseMode) continue;
    if (!modeRegistry.has(d.exerciseMode)) continue;
    modeCounts.set(d.exerciseMode, (modeCounts.get(d.exerciseMode) ?? 0) + 1);
  }

  return Array.from(modeCounts.entries())
    .map(([axisKey, count]) => ({ axisKey, count }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Arc 6b — full theme axis-key enumeration with deck-counts. Used by
 * FilterSidebar's theme-facet show-more expand (per Q theme-facet
 * adjudication: top-N visible + show-more reveals full alphabetic
 * Tier 2). Returned in deck-count desc order; component slices top-12
 * for Tier 1 + remainder for Tier 2 client-side.
 */
export async function listAllNonEmptyThemesWithCounts(
  locale: string
): Promise<Array<{ axisKey: string; count: number }>> {
  const decks = await prisma.deck.findMany({
    where: { language: locale, status: 'published', contentLanguage: null },
    select: { subjectTags: true },
  });
  const registry = new Set(listAxisKeys('theme'));
  const counts = new Map<string, number>();
  for (const d of decks) {
    for (const tag of d.subjectTags) {
      if (!registry.has(tag)) continue;
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([axisKey, count]) => ({ axisKey, count }))
    .sort((a, b) => b.count - a.count);
}
