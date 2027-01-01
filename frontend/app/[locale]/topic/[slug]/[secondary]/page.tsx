import { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { notFound, redirect } from 'next/navigation';
import { getHreflangCode, ogLocaleMap } from '@/lib/schema-generator';
import { CANONICAL_HOST, canonicalUrl, localePath } from '@/lib/seo/url';
import { buildBreadcrumbSchema, BreadcrumbCrumb } from '@/lib/seo/breadcrumb-schema';
import { PublisherJsonLd } from '@/components/seo/PublisherJsonLd';
import { setsIndexPath } from '@/lib/level-sets';
import { loadLadders } from '@/lib/level-sets-db';
import { ladderCardProps } from '@/lib/level-sets-view';
import { pathwayFor, GRADE_ORDER, type GradeKey } from '@/lib/level-set-pathways';
import PathwaySection from '@/components/worksheets/PathwaySection';
import {
  Axis,
  getAxisName,
  getAxisSlug,
  getExerciseModeName,
  listAxisKeys,
  resolveTopicSlug,
  getSubjectName,
  getSubjectSlugStrict,
  listSubjectKeys,
  exerciseTypeKeysForSubject,
} from '@/lib/taxonomy';
import {
  fetchDecksForIntersection,
  countDecksForIntersection,
  fetchDecksForTopicWithFilters,
  fetchDecksForSubjectLevel,
  fetchLeadDeckForSubjectLevel,
  countDecksForSubjectLevel,
  latestDeckUpdateForSubjectLevel,
  getExerciseModeCountsForType,
  getFacetCounts,
  listAllNonEmptyThemesWithCounts,
  TopicDeckSummary,
  TOPIC_PAGE_SIZE,
  TopicSortKey,
} from '@/lib/topic-decks';
import { topicOgImage, ogImageFromLeadDeck } from '@/lib/seo/topic-og-image';
import {
  resolveSubjectGrade,
  subjectHubTitle,
  subjectHubH1,
  subjectHubDescription,
  subjectHubIntro,
  MIN_INDEXABLE_SUBJECT_HUB_DECKS,
  HUB_GRADE_KEYS,
  isSubjectHubAllowed,
  subjectHubGradeLabel,
  isOnlineHubAvailable,
  onlineHubLinkLabel,
  getSubjectHubDeepCopy,
} from '@/lib/subject-hub';
import { landingSlugForDeck, canonicalDeckAssets, landingsForIntersection } from '@/lib/seo/landing-content';
import { nameInSentence, renderTopicTitle } from '@/lib/seo/topic-title-format';
import TopicLandingLinks from '@/components/topic/TopicLandingLinks';
import { isSeasonalHubUpgraded, seasonalGradeTitle, SeasonalKey } from '@/lib/seasonal-hub';
import { getIntersectionOverride } from '@/lib/seo/topic-overrides';
import Breadcrumbs from '@/components/catalog/Breadcrumbs';
import CrossAxisPivots from '@/components/catalog/CrossAxisPivots';
import TopicProseContainer, { intentForAxis } from '@/components/catalog/TopicProseContainer';
import MakerRibbon from '@/components/maker-ribbon/MakerRibbon';
import TopicTeachingBand from '@/components/topic/TopicTeachingBand';
import PageUsageBlock from '@/components/catalog/PageUsageBlock';
import TopicFaq from '@/components/catalog/TopicFaq';
import ResultCount from '@/components/catalog/ResultCount';
import FilterSidebar, { FacetGroup } from '@/components/catalog/FilterSidebar';
import MobileFilterDrawer from '@/components/catalog/MobileFilterDrawer';
import SortDropdown from '@/components/catalog/SortDropdown';
import ActiveFilterChips from '@/components/catalog/ActiveFilterChips';
import EmptyDecksState from '@/components/catalog/EmptyDecksState';
import { isKindKey } from '@/lib/topic-kinds';
import Pagination from '@/components/catalog/Pagination';
import { buildFilterUrl } from '@/components/catalog/filterUrl';
import { deckCardNames, inSeriesOrder } from '@/lib/deck-names';
import DeckGridClient, { TopicDeckCardData } from '../DeckGridClient';
import { buildDeckThumbAlt } from '@/lib/seo/deck-vocab';

// Arc 6b — searchParams validation. Reused per the [slug]/page.tsx pattern;
// duplicated here rather than imported because the route files are siblings
// under separate App Router segments.

const VALID_SORTS: TopicSortKey[] = ['variety', 'latest', 'alpha-asc', 'alpha-desc'];
const VALID_LEVEL_KEYS = new Set(listAxisKeys('educational-level'));
const VALID_THEME_KEYS = new Set(listAxisKeys('theme'));
const VALID_TYPE_KEYS = new Set(listAxisKeys('exercise-type'));

interface ParsedFilters {
  sort: TopicSortKey;
  page: number;
  level?: string;
  theme?: string;
  type?: string;
  mode?: string;
  /** one kind of worksheet (lib/topic-kinds.ts) */
  kind?: string;
}

function parseSearchParams(
  searchParams: { [key: string]: string | string[] | undefined },
  basePath: string,
): { parsed: ParsedFilters; canonicalRedirect: string | null; notFound: boolean } {
  const get = (key: string): string | undefined => {
    const v = searchParams[key];
    if (Array.isArray(v)) return v[0];
    return v;
  };

  const sortRaw = get('sort');
  const pageRaw = get('page');
  const level = get('level');
  const theme = get('theme');
  const type = get('type');
  const mode = get('mode');
  const kind = get('kind');

  const sort: TopicSortKey =
    sortRaw && (VALID_SORTS as string[]).includes(sortRaw)
      ? (sortRaw as TopicSortKey)
      : 'variety';
  const pageNum = pageRaw ? parseInt(pageRaw, 10) : 1;

  if (level && !VALID_LEVEL_KEYS.has(level)) return { parsed: {} as ParsedFilters, canonicalRedirect: null, notFound: true };
  if (theme && !VALID_THEME_KEYS.has(theme)) return { parsed: {} as ParsedFilters, canonicalRedirect: null, notFound: true };
  if (kind && !isKindKey(kind)) return { parsed: {} as ParsedFilters, canonicalRedirect: null, notFound: true };
  if (type && !VALID_TYPE_KEYS.has(type)) return { parsed: {} as ParsedFilters, canonicalRedirect: null, notFound: true };
  if (pageRaw && (!Number.isInteger(pageNum) || pageNum < 1)) {
    return { parsed: {} as ParsedFilters, canonicalRedirect: null, notFound: true };
  }

  const sp = new URLSearchParams();
  if (sort !== 'variety') sp.set('sort', sort);
  if (pageNum !== 1) sp.set('page', String(pageNum));
  if (kind) sp.set('kind', kind);
  if (level) sp.set('level', level);
  if (mode) sp.set('mode', mode);
  if (theme) sp.set('theme', theme);
  if (type) sp.set('type', type);
  // Local name `canonicalForm` avoids shadowing the imported `canonicalUrl`
  // helper from `@/lib/seo/url`. The two have different semantics: this is
  // the canonical filter-URL form (path + sorted query string); the import
  // builds absolute canonical URLs with no trailing slash.
  const canonicalForm = buildFilterUrl(basePath, sp);

  // Detect non-canonical input — see [slug]/page.tsx for rationale.
  const rawCurrentSp = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (typeof value === 'string') rawCurrentSp.set(key, value);
  }
  const rawCurrentUrl = rawCurrentSp.toString()
    ? `${basePath}?${rawCurrentSp.toString()}`
    : basePath;

  const canonicalRedirect = rawCurrentUrl !== canonicalForm ? canonicalForm : null;

  return {
    parsed: { sort, page: pageNum, level, theme, type, mode, kind },
    canonicalRedirect,
    notFound: false,
  };
}

// Arc 6c — path-based 2-axis intersection topic pages.
//
// Route shape: /<locale>/topic/<axis-1-slug>/<axis-2-slug>/
//   Examples:  /it/topic/animali/grado-2/      (theme × educational-level)
//              /en/topic/animals/wordsearch/   (theme × exercise-type)
//              /de/topic/kindergarten/sudoku/  (educational-level × exercise-type)
//
// Axis-ordering convention (locked): theme → educational-level → exercise-type
// (most-concrete to most-abstract). The route emits a 301 canonical redirect
// when slugs are passed in the wrong order — protects SEO signal against
// external links written in either order.

// Topic-page locales — single source of truth at frontend/config/topic-locales.ts.
// Mirrors single-axis topic page locale set.
import { TOPIC_ENABLED_LOCALES, TopicEnabledLocale } from '@/config/topic-locales';
const TOPIC_LOCALES = TOPIC_ENABLED_LOCALES;
type TopicLocale = TopicEnabledLocale;

// SEO URLs go through `canonicalUrl()` / `localePath()` from `@/lib/seo/url`
// to enforce the no-trailing-slash invariant. `BASE_URL` retained as alias of
// `CANONICAL_HOST` for non-URL string usage (schema @id refs, etc.).
const BASE_URL = CANONICAL_HOST;

// Per-axis canonical-order rank; lower wins primary slot.
const AXIS_ORDER_RANK: Record<Axis, number> = {
  theme: 1,
  'educational-level': 2,
  'exercise-type': 3,
};

export const revalidate = 3600;

interface IntersectionParams {
  locale: string;
  slug: string; // axis-1 slug
  secondary: string; // axis-2 slug
}

interface IntersectionResolution {
  axis1: Axis;
  axisKey1: string;
  axis2: Axis;
  axisKey2: string;
  locale: TopicLocale;
}

function isTopicLocale(l: string): l is TopicLocale {
  return (TOPIC_LOCALES as readonly string[]).includes(l);
}

/**
 * Resolves both slugs to their (axis, axisKey) tuples. Returns null when
 * either slug doesn't resolve, when the two slugs map to the same axis, or
 * when the resolved order is non-canonical (caller redirects in that case).
 *
 * The return shape always presents the canonical ordering — i.e. axis1 has
 * lower AXIS_ORDER_RANK than axis2.
 */
function resolveIntersection(
  primarySlug: string,
  secondarySlug: string,
  locale: string
):
  | { kind: 'ok'; resolved: Omit<IntersectionResolution, 'locale'> }
  | { kind: 'redirect'; canonicalPrimarySlug: string; canonicalSecondarySlug: string }
  | { kind: 'notfound' } {
  const a = resolveTopicSlug(primarySlug, locale);
  const b = resolveTopicSlug(secondarySlug, locale);
  if (!a || !b) return { kind: 'notfound' };
  if (a.axis === b.axis) return { kind: 'notfound' };

  const rankA = AXIS_ORDER_RANK[a.axis];
  const rankB = AXIS_ORDER_RANK[b.axis];

  if (rankA <= rankB) {
    return {
      kind: 'ok',
      resolved: {
        axis1: a.axis,
        axisKey1: a.axisKey,
        axis2: b.axis,
        axisKey2: b.axisKey,
      },
    };
  }
  // Non-canonical ordering — caller responds with a 301 redirect.
  return {
    kind: 'redirect',
    canonicalPrimarySlug: secondarySlug,
    canonicalSecondarySlug: primarySlug,
  };
}

async function resolveOrThrow(params: IntersectionParams): Promise<IntersectionResolution> {
  if (!isTopicLocale(params.locale)) notFound();
  const r = resolveIntersection(params.slug, params.secondary, params.locale);
  if (r.kind === 'notfound') notFound();
  if (r.kind === 'redirect') {
    // Only redirect to a target that actually EXISTS. This used to redirect
    // unconditionally, so a wrong-order URL for a combination with no decks cost a
    // hop and then 404'd anyway (measured 2026-07-31:
    // /en/topic/addition/grade-1 → 1 hop → 404). Every such URL is unbounded crawl
    // space on a domain that is already crawl-starved. Resolve the canonical order
    // first and 404 directly when it is empty; a real combination still 301s.
    const canonical = resolveIntersection(
      r.canonicalPrimarySlug,
      r.canonicalSecondarySlug,
      params.locale,
    );
    if (canonical.kind !== 'ok') notFound();
    const canonicalCount = await countDecksForIntersection(
      canonical.resolved.axis1,
      canonical.resolved.axisKey1,
      canonical.resolved.axis2,
      canonical.resolved.axisKey2,
      params.locale,
    );
    if (canonicalCount === 0) notFound();
    redirect(localePath(params.locale, 'topic', r.canonicalPrimarySlug, r.canonicalSecondarySlug));
  }
  // Confirm the intersection has ≥1 published deck (defense-in-depth per
  // §16.6.1 — sitemap pruning prevents most empty hits but external links
  // could land here for stale axis pairs).
  const count = await countDecksForIntersection(
    r.resolved.axis1,
    r.resolved.axisKey1,
    r.resolved.axis2,
    r.resolved.axisKey2,
    params.locale
  );
  if (count === 0) notFound();
  return { ...r.resolved, locale: params.locale };
}

function deckTitleFor(deck: TopicDeckSummary, locale: string): string {
  const t = deck.title;
  if (t && typeof t === 'object') {
    return (t as Record<string, string>)[locale] ?? (t as Record<string, string>).en ?? deck.slug;
  }
  return deck.slug;
}

function deckLinkFor(deck: TopicDeckSummary): string {
  // Conditional repoint: landing IFF published for this deck's coordinate, else /decks/ asset.
  const lp = landingSlugForDeck(deck.language, deck.slug);
  return lp ? `/${deck.language}/worksheets/${lp}` : `/${deck.language}/decks/${deck.slug}/`;
}

/**
 * Resolve intersection prose for the (a1, a2) pair from topicProse namespace.
 * Per §16.7.2 alphabetic-key convention: keys are stored as `<sortedA>__<sortedB>`.
 * Returns null when no prose authored (long-tail intersections per §16.7.3 Path B).
 */
async function getIntersectionProse(locale: string, axisKey1: string, axisKey2: string): Promise<string | null> {
  // Demand-keyed override (topic-seo-overrides content JSON) wins — the 2026-07
  // long-tail program authors intersection flips there. Falls through to the
  // messages namespace. Stays in lockstep with intersectionIsAuthored (SoT).
  const ovProse = getIntersectionOverride(locale, axisKey1, axisKey2)?.prose;
  if (ovProse && ovProse.trim()) return ovProse;
  try {
    const tp = await getTranslations({ locale, namespace: 'topicProse' });
    const sorted = [axisKey1, axisKey2].sort().join('__');
    // Probe with has() first: next-intl 4 logs a full MISSING_MESSAGE stack for
    // every t() miss, and this runs for every unauthored pair a crawler hits
    // (measured 2026-09-11: ~38k traces/hour, 60 MB/h of pm2 log).
    if (!tp.has(sorted)) return null;
    const v = tp(sorted);
    // Reject both next-intl miss forms — bare-key + namespaced-path.
    if (!v || v === sorted || v === 'topicProse.' + sorted) return null;
    return v;
  } catch {
    return null;
  }
}

/**
 * Resolve purpose-built SEO meta description for the (a1, a2) intersection
 * from the topicMeta namespace. Same alphabetic-key convention as prose.
 * Returns null when no entry — chain falls through to prose first-sentence,
 * then template fallback. Authored per §A.13.48 cadence.
 */
async function getIntersectionMeta(locale: string, axisKey1: string, axisKey2: string): Promise<string | null> {
  // Demand-keyed override wins over the messages namespace.
  const ovMeta = getIntersectionOverride(locale, axisKey1, axisKey2)?.metaDescription;
  if (ovMeta && ovMeta.trim()) return ovMeta;
  try {
    const tm = await getTranslations({ locale, namespace: 'topicMeta' });
    const sorted = [axisKey1, axisKey2].sort().join('__');
    if (!tm.has(sorted)) return null; // has() first — see resolveIntersectionProse (MISSING_MESSAGE trace per miss)
    const v = tm(sorted);
    if (!v || v === sorted || v === 'topicMeta.' + sorted) return null;
    return v;
  } catch {
    return null;
  }
}

// Rendered length of a meta-description string as it appears in the HTML
// `<meta content="...">` attribute: apostrophe → &#x27; (+5), & → &amp; (+4),
// " → &quot; (+5), < / > → &lt; / &gt; (+3). Accented chars render literally
// (1 each). Mirrors the C11/C12 single-axis rendered-length discipline.
const INTERSECTION_RENDER_MAX = 170;
function renderedMetaLen(s: string): number {
  let n = s.length;
  n += (s.match(/'/g) || []).length * 5;
  n += (s.match(/&/g) || []).length * 4;
  n += (s.match(/"/g) || []).length * 5;
  n += (s.match(/</g) || []).length * 3;
  n += (s.match(/>/g) || []).length * 3;
  return n;
}

type IntersectionMetaT = (key: string, vars?: Record<string, string>) => string;

/**
 * Compose a pair-aware, axis-name-driven meta description for an intersection
 * page — the universal long-tail fallback per §16.7.3 Path B. Canonical axis
 * ordering (theme=1 → educational-level=2 → exercise-type=3) means only three
 * pairs occur; each gets a per-pair ICU template with NAMED vars so the
 * preposition/article grammar is right (positional primary/secondary would
 * garble it). Picks a SHORT variant when the base exceeds the rendered ceiling
 * (long IT/PT level names + long themes); hard-truncates only in the
 * pathological case where even the short variant overflows.
 */
function composeIntersectionDescription(
  axis1: Axis,
  axis2: Axis,
  name1: string,
  name2: string,
  ti: IntersectionMetaT,
): string {
  let baseKey: string;
  let shortKey: string;
  let vars: Record<string, string>;
  if (axis1 === 'theme' && axis2 === 'educational-level') {
    baseKey = 'themeLevel';
    shortKey = 'themeLevelShort';
    vars = { theme: name1, level: name2 };
  } else if (axis1 === 'theme' && axis2 === 'exercise-type') {
    baseKey = 'themeType';
    shortKey = 'themeTypeShort';
    vars = { theme: name1, type: name2 };
  } else {
    // educational-level × exercise-type (canonical order: level is primary).
    baseKey = 'levelType';
    shortKey = 'levelTypeShort';
    vars = { level: name1, type: name2 };
  }
  const base = ti(baseKey, vars);
  if (renderedMetaLen(base) <= INTERSECTION_RENDER_MAX) return base;
  const short = ti(shortKey, vars);
  if (renderedMetaLen(short) <= INTERSECTION_RENDER_MAX) return short;
  // Pathological: even the short variant overflows. Trim to the ceiling at a
  // word/punctuation boundary and append an ellipsis.
  let trimmed = short.slice(0, INTERSECTION_RENDER_MAX - 3);
  const lastBreak = Math.max(trimmed.lastIndexOf(' '), trimmed.lastIndexOf('·'));
  if (lastBreak > (INTERSECTION_RENDER_MAX - 3) * 0.7) trimmed = trimmed.slice(0, lastBreak);
  return trimmed.replace(/[\s,;:·—-]+$/, '') + '…';
}

/**
 * Extract first sentence from prose for use as meta description (mirrors
 * the single-axis topic page helper for consistency).
 */
function firstSentenceOf(prose: string | null | undefined, maxLen = 155): string | null {
  if (!prose) return null;
  const trimmed = prose.trim();
  if (!trimmed) return null;
  const m = trimmed.match(/^[\s\S]+?[.!?](?=\s|$)/);
  let candidate = m ? m[0].trim() : trimmed;
  if (candidate.length > maxLen) {
    candidate = candidate.slice(0, maxLen);
    const lastSpace = candidate.lastIndexOf(' ');
    if (lastSpace > maxLen * 0.7) candidate = candidate.slice(0, lastSpace);
    candidate = candidate.replace(/[,;:]+$/, '') + '…';
  }
  return candidate;
}

/**
 * Prose-derived intersection meta with a guaranteed 120-char floor (C15).
 *
 * The legacy first-sentence path (firstSentenceOf) returns a single short
 * sentence as-is, which can fall under the 120-char SEO floor for the ~35
 * authored intersection prose entries whose opening sentence is terse
 * ("Animal-themed shadow-match worksheets pair each creature picture with its
 * silhouette." = 85 chars). This wrapper preserves the legacy output VERBATIM
 * when the first sentence already renders ≥120 (zero churn for the passing
 * majority), otherwise accumulates following sentences from the same authored
 * prose until the floor is reached (capped at MULTI_CAP rendered, word-boundary
 * + ellipsis). Returns null when the prose is too short even when fully
 * consumed — the chain then falls through to composeIntersectionDescription,
 * which is proven to always land 120-170.
 *
 * Reuses authored prose; introduces no new copy. Affects only the intersection
 * route (the single-axis route has its own helper and is gated by topicMeta).
 */
function intersectionProseMeta(prose: string | null | undefined): string | null {
  const FLOOR = 120;
  const MULTI_CAP = 168;
  const legacy = firstSentenceOf(prose, 155);
  if (!legacy) return null;
  if (renderedMetaLen(legacy) >= FLOOR) return legacy;
  const sentences = String(prose || '').trim().match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) || [];
  let acc = '';
  for (const s of sentences) {
    acc = acc ? acc + ' ' + s.trim() : s.trim();
    if (renderedMetaLen(acc) >= FLOOR) break;
  }
  if (renderedMetaLen(acc) < FLOOR) return null;
  if (renderedMetaLen(acc) <= MULTI_CAP) return acc;
  let cut = acc;
  while (renderedMetaLen(cut) > MULTI_CAP - 1 && cut.length > 0) cut = cut.slice(0, -1);
  const lastSpace = cut.lastIndexOf(' ');
  if (lastSpace > cut.length * 0.7) cut = cut.slice(0, lastSpace);
  return cut.replace(/[\s,;:·—-]+$/, '') + '…';
}

// Title-segment casing (mirror single-axis page.tsx): uppercase only the first
// char (Unicode-aware), preserving the rest.
function capFirst(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

// Subject×grade hub metadata (e.g. /de/topic/mathe/1-klasse). Genuinely-unique
// aggregate pages → indexable when they clear the deck-count floor.
async function subjectHubMetadata(
  locale: TopicLocale,
  slug: string,
  secondary: string,
  subjectKey: string,
  levelKey: string,
): Promise<Metadata> {
  const count = await countDecksForSubjectLevel(subjectKey, levelKey, locale);
  const title = subjectHubTitle(locale, subjectKey, levelKey);
  const description = subjectHubDescription(locale, subjectKey, levelKey, count);
  const canonical = canonicalUrl(localePath(locale, 'topic', slug, secondary));

  // Honest hreflang: only locales that define the subject AND have an indexable
  // hub for it at this level (native slugs differ per §17.4).
  const hreflangAlternates: Record<string, string> = {};
  for (const sib of TOPIC_LOCALES) {
    const subjSlug = getSubjectSlugStrict(subjectKey, sib);
    const gradeSlug = getAxisSlug('educational-level', levelKey, sib);
    if (!subjSlug || !gradeSlug) continue;
    const c = await countDecksForSubjectLevel(subjectKey, levelKey, sib);
    if (c < MIN_INDEXABLE_SUBJECT_HUB_DECKS) continue;
    hreflangAlternates[getHreflangCode(sib)] = canonicalUrl(localePath(sib, 'topic', subjSlug, gradeSlug));
  }
  const enHref = hreflangAlternates[getHreflangCode('en')];
  if (enHref) hreflangAlternates['x-default'] = enHref;

  const indexable = count >= MIN_INDEXABLE_SUBJECT_HUB_DECKS;
  // Per-hub social image from this hub's own first deck (see topicOgImage).
  const sgAltT = await getTranslations({ locale, namespace: 'seo.ogImageAlt' });
  const ogImage = ogImageFromLeadDeck(
    await fetchLeadDeckForSubjectLevel(subjectKey, levelKey, locale),
    locale,
    (key, p) => sgAltT(key as never, p as never),
  );
  return {
    title,
    description,
    ...(indexable ? {} : { robots: { index: false, follow: true } }),
    alternates: { canonical, languages: hreflangAlternates },
    openGraph: {
      title, description, type: 'website', url: canonical, siteName: 'LessonCraftStudio',
      locale: ogLocaleMap[locale] || locale,
      images: [ogImage],
    },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage.url] },
  };
}

export async function generateMetadata({
  params,
}: {
  params: IntersectionParams;
}): Promise<Metadata> {
  // Subject×grade hub branch — MUST run before resolveOrThrow (which would 404
  // a subject slug). Subject slugs are disjoint from all axis slugs, so real
  // intersection URLs never enter here.
  if (isTopicLocale(params.locale)) {
    const sg = resolveSubjectGrade(params.slug, params.secondary, params.locale);
    if (sg?.kind === 'ok') {
      return subjectHubMetadata(params.locale, params.slug, params.secondary, sg.subjectKey, sg.levelKey);
    }
    if (sg?.kind === 'redirect') {
      const target = canonicalUrl(localePath(params.locale, 'topic', sg.subjectSlug, sg.gradeSlug));
      return { alternates: { canonical: target }, robots: { index: false, follow: true } };
    }
  }

  const resolution = await resolveOrThrow(params);
  const { axis1, axisKey1, axis2, axisKey2, locale } = resolution;

  const t = await getTranslations({ locale, namespace: 'topicPage.meta' });
  const name1 = getAxisName(axis1, axisKey1, locale) ?? params.slug;
  const name2 = getAxisName(axis2, axisKey2, locale) ?? params.secondary;

  // Title: type-first, em-dash join (matches the deck-title segment style +
  // disambiguates from the brand "·" the root template appends). The exercise-type
  // axis (always axis2 in the canonical theme→level→type ordering when present) is
  // the primary keyword head and reuses each locale's single-axis "{primary}
  // worksheets" grammar; the other axis is appended as the secondary segment.
  const primaryIsAxis2 = axis2 === 'exercise-type';
  const primaryName = capFirst(primaryIsAxis2 ? name2 : name1);
  const secondaryName = capFirst(primaryIsAxis2 ? name1 : name2);
  // the same grammar as the single-axis pages (topic-title-format.ts): "Fiches d'addition", "Manglende brikker: arbejdsark"
  const primaryTitle = renderTopicTitle(locale, t, 'title', primaryName, primaryIsAxis2 ? 'exerciseType' : undefined);
  const withSecondary = `${primaryTitle} — ${secondaryName}`;
  // Keep the full rendered title (incl. root brand " · LessonCraftStudio" ≈ 19 chars)
  // ≤ 70; on overflow drop the secondary segment (rare; long type+theme in a verbose locale).
  let pageTitle = withSecondary.length + 19 <= 70 ? withSecondary : primaryTitle;

  // Seasonal-hub override (2026-07-06): season×grade children of an upgraded
  // seasonal theme page carry the demand-keyed title (native query composition
  // incl. the kostenlos/para-imprimir modifiers the auto-composed title lacks).
  // Indexability/sitemap/hreflang are untouched — they ride intersectionIsAuthored.
  // Canonical ordering puts theme first, but handle both orders defensively.
  {
    const themeFirst = axis1 === 'theme' && axis2 === 'educational-level';
    const levelFirst = axis1 === 'educational-level' && axis2 === 'theme';
    const themeKey = themeFirst ? axisKey1 : levelFirst ? axisKey2 : null;
    const levelKey = themeFirst ? axisKey2 : levelFirst ? axisKey1 : null;
    if (themeKey && levelKey && isSeasonalHubUpgraded(locale, themeKey)) {
      pageTitle = seasonalGradeTitle(locale, themeKey as SeasonalKey, levelKey);
    } else {
      // Demand-keyed override (2026-07 long-tail program): final-form title
      // authored per (pair, locale) from the demand maps. Seasonal keeps
      // precedence; the validator forbids authoring overrides for upgraded
      // season×grade pairs, so the two mechanisms never contend.
      const ovTitle = getIntersectionOverride(locale, axisKey1, axisKey2)?.title;
      if (ovTitle) pageTitle = ovTitle;
    }
  }

  // Hreflang alternates: only the locales where the same intersection exists.
  // Each sibling-locale's slugs differ per §17.4 native-language doctrine.
  const hreflangAlternates: Record<string, string> = {};
  for (const sibLocale of TOPIC_LOCALES) {
    const slug1 = getAxisSlug(axis1, axisKey1, sibLocale);
    const slug2 = getAxisSlug(axis2, axisKey2, sibLocale);
    if (!slug1 || !slug2) continue;
    const sibCount = await countDecksForIntersection(axis1, axisKey1, axis2, axisKey2, sibLocale);
    if (sibCount === 0) continue;
    hreflangAlternates[getHreflangCode(sibLocale)] =
      canonicalUrl(localePath(sibLocale, 'topic', slug1, slug2));
  }
  const enHref = hreflangAlternates[getHreflangCode('en')];
  if (enHref) hreflangAlternates['x-default'] = enHref;

  const canonical = canonicalUrl(localePath(locale, 'topic', params.slug, params.secondary));

  // Description chain (3 levels, most specific to most generic):
  //   1. topicMeta.<a1>__<a2>            — alphabetic-key, purpose-built SEO copy (C15+ top-N)
  //   2. firstSentenceOf(topicProse)     — first sentence of authored prose
  //   3. composeIntersectionDescription  — pair-aware axis-name-composed template (§16.7.3 Path B; C14)
  // Cross-reference single-axis page.tsx comment for arc context. Level 3 was
  // previously the thin single-axis generic (`topicPage.meta.description` with a
  // "·"-joined composite); replaced by the composed per-pair template in C14.
  const ti = await getTranslations({ locale, namespace: 'topicPage.intersection.meta' });
  const intersectionMeta = await getIntersectionMeta(locale, axisKey1, axisKey2);
  const intersectionProse = await getIntersectionProse(locale, axisKey1, axisKey2);
  // C15: prose path now guarantees the 120-char floor (accumulates sentences),
  // returning null when the authored prose is too short — chain then composes.
  const prosePreview = intersectionProseMeta(intersectionProse);
  const description =
    intersectionMeta ?? prosePreview ?? composeIntersectionDescription(axis1, axis2, nameInSentence(locale, axisKey1, name1), nameInSentence(locale, axisKey2, name2), ti);

  // SEO RESCUE Part 2 W1: a 2-axis intersection is GENUINELY UNIQUE only when it
  // has authored topicProse OR topicMeta; otherwise it's a thin generic-template
  // page (the GSC not-indexed long tail) → noindex,follow (stays live + crawlable,
  // link equity flows; not indexed). Re-promote later by authoring its prose/meta
  // key — no code change. Single SoT mirrored by sitemap shard 2.
  const intersectionAuthored = !!(intersectionMeta || intersectionProse);

  // Per-hub social image from the first deck of this intersection (see topicOgImage).
  const ixAltT = await getTranslations({ locale, namespace: 'seo.ogImageAlt' });
  const ogImage = await topicOgImage(
    [{ axis: axis1, axisKey: axisKey1 }, { axis: axis2, axisKey: axisKey2 }],
    locale,
    (key, p) => ixAltT(key as never, p as never),
  );

  return {
    title: pageTitle,
    description,
    ...(intersectionAuthored ? {} : { robots: { index: false, follow: true } }),
    alternates: {
      canonical,
      languages: hreflangAlternates,
    },
    openGraph: {
      title: pageTitle,
      description,
      type: 'website',
      url: canonical,
      siteName: 'LessonCraftStudio',
      locale: ogLocaleMap[locale] || locale,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description,
      images: [ogImage.url],
    },
  };
}

function buildCollectionSchema(
  locale: TopicLocale,
  topicName: string,
  canonical: string,
  decks: TopicDeckSummary[],
  proseDescription?: string | null,
  names: Map<string, { title: string }> = new Map()
) {
  let description: string | undefined;
  if (proseDescription) {
    const trimmed = proseDescription.trim();
    description = trimmed.length > 500
      ? trimmed.slice(0, 497).replace(/[\s,;:]+$/, '') + '…'
      : trimmed;
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': canonical,
    url: canonical,
    name: topicName,
    ...(description ? { description } : {}),
    inLanguage: locale,
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      url: BASE_URL,
      name: 'LessonCraftStudio',
    },
    hasPart: {
      '@type': 'ItemList',
      itemListOrder: 'https://schema.org/ItemListOrderDescending',
      numberOfItems: decks.length,
      itemListElement: decks.map((deck, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${BASE_URL}${deckLinkFor(deck)}`,
        item: {
          '@type': 'LearningResource',
          '@id': `${BASE_URL}${deckLinkFor(deck)}`,
          url: `${BASE_URL}${deckLinkFor(deck)}`,
          name: names.get(deck.id)?.title ?? deckTitleFor(deck, locale),
          inLanguage: deck.language,
          learningResourceType: 'Worksheet',
          isAccessibleForFree: true,
        },
      })),
    },
  };
}

// Subject×grade hub render (e.g. /de/topic/mathe/1-klasse). A curated aggregate
// of every deck in the subject bucket at the grade level, with an internal-link
// mesh to sibling hubs (other grades of the subject; other subjects at the grade).
async function renderSubjectGradeHub(
  locale: TopicLocale,
  slug: string,
  secondary: string,
  subjectKey: string,
  levelKey: string,
) {
  const count = await countDecksForSubjectLevel(subjectKey, levelKey, locale);
  if (count === 0) notFound();
  const fetchedDecks = await fetchDecksForSubjectLevel(subjectKey, levelKey, locale, { take: 24 });
  const cardNames = await deckCardNames(fetchedDecks, locale);
  const decks = inSeriesOrder(fetchedDecks, cardNames);
  // the link to the online hub stands only where enough pages PLAY on screen (the online hub's own floor)
  const playableCount = await countDecksForSubjectLevel(subjectKey, levelKey, locale, { playable: true });

  const t = await getTranslations({ locale, namespace: 'topicPage' });
  const tDeckAlt = await getTranslations({ locale, namespace: 'seo.deckCardAlt' });
  const tMainAlt = await getTranslations({ locale, namespace: 'seo.worksheetMainAlt' });
  const tBreadcrumb = await getTranslations({ locale, namespace: 'topicPage.breadcrumb' });

  const h1 = subjectHubH1(locale, subjectKey, levelKey);
  const intro = subjectHubIntro(locale, subjectKey, levelKey, count);
  const canonical = canonicalUrl(localePath(locale, 'topic', slug, secondary));
  const gradeLevelSlug = getAxisSlug('educational-level', levelKey, locale);
  const gradeName = subjectHubGradeLabel(locale, levelKey);
  const subjectName = getSubjectName(subjectKey, locale) ?? subjectKey;

  // Tier-3 crawl-channeling (2026-07-21): this subject×grade hub is a high-crawl surface that
  // linked ~2 landings while thousands exist. Feed its crawl into the landing tier — the subject's
  // exercise-types × this level → on-coordinate landings, deduped against the deck cards above.
  const hubShownLandingSlugs = new Set(
    decks.map((d) => landingSlugForDeck(d.language, d.slug)).filter(Boolean) as string[],
  );
  // Landing coordinate.level is LOCALIZED (de = "1-klasse", not the canonical "grade-1"); theme/type
  // are canonical. Convert the level to this locale's value before matching.
  const hubLandingLevel = getAxisSlug('educational-level', levelKey, locale) || levelKey;
  const hubLandingLinks = landingsForIntersection(
    locale,
    { types: exerciseTypeKeysForSubject(subjectKey), level: hubLandingLevel },
    60,
  ).filter((l) => !hubShownLandingSlugs.has(l.slug));

  /* Level Sets v2 (2026-10-15, operator decision 1): an ADDITIVE "Level Sets"
     section — the ladders (easy / core / hard pages of one worksheet face) of
     this subject's types at THIS grade (landing level = the locale's slug, as
     hubLandingLevel above). Title / meta / h1 / canonical untouched. */
  /* Phase 3 (2026-10-15): the section is the ORDERED PATHWAY of this subject at this grade —
     strands in teaching order (content/level-set-pathways/sequence.json), each capped at 4 cards
     with a link to the rest on the sets index. A ladder's grade = its landing level, else its
     catalogue-id prefix (lib/level-set-pathways.ts). */
  const gradeKey = (GRADE_ORDER as readonly string[]).includes(levelKey) ? (levelKey as GradeKey) : null;
  const pathway = gradeKey ? pathwayFor(locale, await loadLadders(locale), subjectKey, gradeKey) : [];
  let levelSetsSection: ReactNode = null;
  if (pathway.length > 0 && gradeKey) {
    const [tLs, tWsCard] = await Promise.all([
      getTranslations({ locale, namespace: 'levelSets' }),
      getTranslations({ locale, namespace: 'worksheetsPage.card' }),
    ]);
    const lsStrings = { interactiveMark: tWsCard('interactiveMark'), printOnly: tWsCard('printOnly') };
    const PER_STRAND = 4;
    levelSetsSection = (
      <PathwaySection
        heading={`${tLs('heading')} · ${h1}`}
        intro={tLs('hubIntro')}
        strands={pathway.map((s, si) => ({
          key: s.strand,
          heading: s.strandLabel,
          total: s.ladders.length,
          cards: s.ladders.slice(0, PER_STRAND).map((l, i) => ladderCardProps(l, locale, tLs, lsStrings, si === 0 && i < 4)),
        }))}
        allHref={`${setsIndexPath(locale)}?subject=${encodeURIComponent(subjectKey)}`}
        allLabel={tLs('backToHub')}
      />
    );
  }

  // Internal-link mesh — the money links that concentrate PageRank on the hubs.
  const otherGrades: Array<{ label: string; href: string }> = [];
  for (const g of HUB_GRADE_KEYS) {
    if (g === levelKey) continue;
    if (!isSubjectHubAllowed(locale, subjectKey, g)) continue;
    const gSlug = getAxisSlug('educational-level', g, locale);
    if (!gSlug) continue;
    const c = await countDecksForSubjectLevel(subjectKey, g, locale);
    if (c < MIN_INDEXABLE_SUBJECT_HUB_DECKS) continue;
    otherGrades.push({ label: subjectHubGradeLabel(locale, g), href: `/${locale}/topic/${slug}/${gSlug}` });
  }
  const otherSubjects: Array<{ label: string; href: string }> = [];
  for (const s of listSubjectKeys()) {
    if (s === subjectKey) continue;
    if (!isSubjectHubAllowed(locale, s, levelKey)) continue;
    const sSlug = getSubjectSlugStrict(s, locale);
    if (!sSlug || !gradeLevelSlug) continue;
    const c = await countDecksForSubjectLevel(s, levelKey, locale);
    if (c < MIN_INDEXABLE_SUBJECT_HUB_DECKS) continue;
    otherSubjects.push({ label: getSubjectName(s, locale) ?? s, href: `/${locale}/topic/${sSlug}/${gradeLevelSlug}` });
  }

  const schema = buildCollectionSchema(locale, h1, canonical, decks, intro, cardNames);
  const breadcrumbTrail: BreadcrumbCrumb[] = [
    { name: tBreadcrumb('home'), path: localePath(locale) },
    ...(gradeLevelSlug ? [{ name: gradeName, path: localePath(locale, 'topic', gradeLevelSlug) }] : []),
    { name: h1, path: localePath(locale, 'topic', slug, secondary) },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbTrail);

  // Unit 6 (2026-07-06): hand-authored deep copy + FAQ + honest updated-date.
  const deepCopy = getSubjectHubDeepCopy(locale, subjectKey, levelKey);
  const latestUpdate = await latestDeckUpdateForSubjectLevel(subjectKey, levelKey, locale);
  const UPDATED_PREFIX: Record<string, (d: string) => string> = {
    de: (d) => `Zuletzt aktualisiert am ${d}`, en: (d) => `Last updated ${d}`,
    nl: (d) => `Laatst bijgewerkt op ${d}`, es: (d) => `Última actualización: ${d}`,
    fr: (d) => `Dernière mise à jour : ${d}`, pt: (d) => `Atualizado em ${d}`,
    it: (d) => `Ultimo aggiornamento: ${d}`, sv: (d) => `Senast uppdaterad ${d}`,
    da: (d) => `Senest opdateret ${d}`, no: (d) => `Sist oppdatert ${d}`,
    fi: (d) => `Päivitetty ${d}`,
  };
  let updatedLine: string | null = null;
  if (latestUpdate) {
    try {
      const d = new Intl.DateTimeFormat(getHreflangCode(locale), { year: 'numeric', month: 'long', day: 'numeric' }).format(latestUpdate);
      updatedLine = (UPDATED_PREFIX[locale] ?? UPDATED_PREFIX.en)(d);
    } catch { /* non-critical */ }
  }
  const faqSchema = deepCopy && deepCopy.faq.length >= 2 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: deepCopy.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null;
  const FAQ_HEADINGS: Record<string, string> = {
    de: 'Häufige Fragen', en: 'Frequently asked questions', nl: 'Veelgestelde vragen',
    es: 'Preguntas frecuentes', fr: 'Questions fréquentes', pt: 'Perguntas frequentes',
    it: 'Domande frequenti', sv: 'Vanliga frågor', da: 'Ofte stillede spørgsmål',
    no: 'Ofte stilte spørsmål', fi: 'Usein kysytyt kysymykset',
  };
  const faqHeading = FAQ_HEADINGS[locale] ?? FAQ_HEADINGS.en;

  const moreSubjectsLabel = locale === 'de' ? `Weitere Fächer für ${gradeName}` : `More subjects for ${gradeName}`;
  const otherGradesLabel = locale === 'de' ? `${subjectName} für andere Klassenstufen` : `${subjectName} for other grades`;
  const showAllLabel = locale === 'de' ? `Alle Arbeitsblätter für ${gradeName} ansehen →` : `Browse all worksheets for ${gradeName} →`;
  const linkCls = 'text-ink-900 underline underline-offset-2 hover:no-underline';

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <PublisherJsonLd locale={locale} />
      <main className="container mx-auto px-4 max-w-6xl py-12">
        <nav className="text-sm text-ink-500 mb-4" aria-label="Breadcrumb">
          {breadcrumbTrail.map((c, i) => (
            <span key={c.path}>
              {i > 0 && <span className="mx-1">›</span>}
              {i < breadcrumbTrail.length - 1
                ? <a href={c.path} className="hover:underline">{c.name}</a>
                : <span aria-current="page">{c.name}</span>}
            </span>
          ))}
        </nav>

        <MakerRibbon locale={locale} axes={[{ axis: 'subject', axisKey: subjectKey }, { axis: 'educational-level', axisKey: levelKey }]} />

        <header className="mb-6">
          <h1 className="font-display text-3xl md:text-4xl font-semibold text-ink-900 mb-3">{h1}</h1>
          <ResultCount locale={locale} count={count} />
          <p className="mt-3 text-ink-700 max-w-3xl leading-relaxed">{intro}</p>
          {isOnlineHubAvailable(locale, subjectKey) && playableCount >= MIN_INDEXABLE_SUBJECT_HUB_DECKS && onlineHubLinkLabel(locale) && (
            <p className="mt-3">
              <a href={`/${locale}/topic/${slug}/${secondary}/online`} className={`font-medium ${linkCls}`}>
                {onlineHubLinkLabel(locale)}
              </a>
            </p>
          )}
          {deepCopy && deepCopy.paragraphs.map((p, i) => (
            <p key={i} className="mt-3 text-ink-700 max-w-3xl leading-relaxed">{p}</p>
          ))}
          {updatedLine && <p className="mt-3 text-sm text-ink-500">{updatedLine}</p>}
        </header>

        {/* the teaching system on this page: the units of the grade, and the Teacher plan (Part 11.6) */}
        <TopicTeachingBand locale={locale} axes={[{ axis: 'educational-level', axisKey: levelKey }]} />

        {levelSetsSection}

        {decks.length > 0 && (
          <DeckGridClient
            decks={decks.map<TopicDeckCardData>(deck => {
              const named = cardNames.get(deck.id);
              const title = named?.title ?? deckTitleFor(deck, locale);
              return {
                detail: named?.detail,
                id: deck.id,
                slug: deck.slug,
                language: deck.language,
                title,
                richAlt: buildDeckThumbAlt(
                  { slug: deck.slug, exerciseType: deck.exerciseType, subjectTags: deck.subjectTags, ageRange: deck.ageRange, title },
                  locale,
                  (key, p) => tMainAlt(key as never, p as never),
                  (key, p) => tDeckAlt(key, p),
                ),
                href: deckLinkFor(deck),
                ...canonicalDeckAssets(deck),
              };
            })}
            labels={{ playLink: t('deckCard.playLink'), pdfLink: t('deckCard.pdfLink'), answerKeyLink: t('deckCard.answerKeyLink') }}
          />
        )}

        {count > decks.length && gradeLevelSlug && (
          <p className="mt-6">
            <a href={`/${locale}/topic/${gradeLevelSlug}`} className={`font-medium ${linkCls}`}>{showAllLabel}</a>
          </p>
        )}

        <TopicLandingLinks locale={locale} landings={hubLandingLinks} />

        {(otherSubjects.length > 0 || otherGrades.length > 0) && (
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {otherSubjects.length > 0 && (
              <section>
                <h2 className="font-display text-lg font-semibold text-ink-900 mb-3">{moreSubjectsLabel}</h2>
                <ul className="space-y-1">
                  {otherSubjects.map(l => <li key={l.href}><a href={l.href} className={linkCls}>{l.label}</a></li>)}
                </ul>
              </section>
            )}
            {otherGrades.length > 0 && (
              <section>
                <h2 className="font-display text-lg font-semibold text-ink-900 mb-3">{otherGradesLabel}</h2>
                <ul className="space-y-1">
                  {otherGrades.map(l => <li key={l.href}><a href={l.href} className={linkCls}>{l.label}</a></li>)}
                </ul>
              </section>
            )}
          </div>
        )}

        {deepCopy && deepCopy.faq.length > 0 && (
          <section className="mt-12 max-w-3xl">
            <h2 className="font-display text-xl font-semibold text-ink-900 mb-4">{faqHeading}</h2>
            <dl className="space-y-5">
              {deepCopy.faq.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-ink-900">{f.q}</dt>
                  <dd className="mt-1 text-ink-700 leading-relaxed">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </main>
    </>
  );
}

export default async function IntersectionPage({
  params,
  searchParams,
}: {
  params: IntersectionParams;
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  // Subject×grade hub branch — before resolveOrThrow (which 404s a subject slug).
  if (isTopicLocale(params.locale)) {
    const sg = resolveSubjectGrade(params.slug, params.secondary, params.locale);
    if (sg?.kind === 'redirect') redirect(localePath(params.locale, 'topic', sg.subjectSlug, sg.gradeSlug));
    if (sg?.kind === 'ok') return renderSubjectGradeHub(params.locale, params.slug, params.secondary, sg.subjectKey, sg.levelKey);
  }

  const resolution = await resolveOrThrow(params);
  const { axis1, axisKey1, axis2, axisKey2, locale } = resolution;

  const t = await getTranslations({ locale, namespace: 'topicPage' });
  const tDeckAlt = await getTranslations({ locale, namespace: 'seo.deckCardAlt' });
  const tMainAlt = await getTranslations({ locale, namespace: 'seo.worksheetMainAlt' });
  const name1 = getAxisName(axis1, axisKey1, locale) ?? params.slug;
  const name2 = getAxisName(axis2, axisKey2, locale) ?? params.secondary;
  const compositeName = `${name1} · ${name2}`;
  // No trailing slash — Next.js routes per `next.config.js: trailingSlash: false`.
  // basePath flows to canonical and to buildFilterUrl; both must emit no-slash.
  const basePath = `/${locale}/topic/${params.slug}/${params.secondary}`;

  // Arc 6b — searchParams parse + canonical-redirect + 404 for invalid input
  const sp = parseSearchParams(searchParams, basePath);
  if (sp.notFound) notFound();
  if (sp.canonicalRedirect) redirect(sp.canonicalRedirect);
  const filters = sp.parsed;

  // Resolve secondary axes from searchParams. Path-bound axes (axis1, axis2)
  // are excluded — only the THIRD unanchored axis can be a filter.
  const secondaryAxes: Array<{ axis: Axis; axisKey: string }> = [];
  const pathAxes = new Set<Axis>([axis1, axis2]);
  if (filters.level && !pathAxes.has('educational-level')) {
    secondaryAxes.push({ axis: 'educational-level', axisKey: filters.level });
  }
  if (filters.theme && !pathAxes.has('theme')) {
    secondaryAxes.push({ axis: 'theme', axisKey: filters.theme });
  }
  if (filters.type && !pathAxes.has('exercise-type')) {
    secondaryAxes.push({ axis: 'exercise-type', axisKey: filters.type });
  }

  const primaryAxes = [
    { axis: axis1, axisKey: axisKey1 },
    { axis: axis2, axisKey: axisKey2 },
  ];

  // Exercise-mode filter — only meaningful when one of the path-bound axes
  // IS exercise-type. Identifies the path-bound exercise-type axis-key so
  // the mode facet can be scoped to that app.
  const pathBoundExerciseTypeKey =
    axis1 === 'exercise-type' ? axisKey1 :
    axis2 === 'exercise-type' ? axisKey2 : null;
  const modeFilter = (pathBoundExerciseTypeKey && filters.mode) ? filters.mode : undefined;

  const { decks: fetchedDecks, totalCount, pageCount, kindCount, kinds } = await fetchDecksForTopicWithFilters(
    primaryAxes,
    {
      secondaryAxes: secondaryAxes.length > 0 ? secondaryAxes : undefined,
      modeFilter,
      kind: filters.kind,
      sort: filters.sort,
      page: filters.page,
      pageSize: TOPIC_PAGE_SIZE,
    },
    locale,
  );
  const moreOf = (id: string): { label: string; href: string } | undefined => {
    const k = kinds[id];
    if (filters.kind || !k || k.more < 1) return undefined;
    const q = new URLSearchParams(childSpString); q.delete('page'); q.set('kind', k.key);
    return { label: t('kinds.more', { n: k.more }), href: buildFilterUrl(basePath, q) };
  };
  const cardNames = await deckCardNames(fetchedDecks, locale);
  const decks = inSeriesOrder(fetchedDecks, cardNames);

  if (filters.page > pageCount && pageCount > 0) notFound();

  // Tier-3 crawl-channeling (2026-07-21): the 2-segment intersection pages are the highest-crawl
  // /topic surface yet linked ~2 landings. Map the two axes → a landing filter and feed the crawl
  // into the crawl-starved landing tier, deduped against the deck cards on this page.
  // theme/type match canonical axis-keys directly; landing coordinate.level is LOCALIZED
  // (de = "1-klasse"), so convert the level axis-key to this locale's value.
  const ixFilter: { theme?: string; type?: string; level?: string } = {};
  for (const [ax, key] of [[axis1, axisKey1], [axis2, axisKey2]] as [Axis, string][]) {
    if (ax === 'theme') ixFilter.theme = key;
    else if (ax === 'educational-level') ixFilter.level = getAxisSlug('educational-level', key, locale) || key;
    else if (ax === 'exercise-type') ixFilter.type = key;
  }
  const ixShownLandingSlugs = new Set(
    decks.map((d) => landingSlugForDeck(d.language, d.slug)).filter(Boolean) as string[],
  );
  const ixLandingLinks = landingsForIntersection(locale, ixFilter, 60).filter(
    (l) => !ixShownLandingSlugs.has(l.slug),
  );

  const facetCounts = await getFacetCounts(primaryAxes, secondaryAxes, locale, modeFilter, filters.kind);

  // Mode facet — appears only when path bound to exercise-type via axis1 or axis2
  const modeFacetOptions = pathBoundExerciseTypeKey
    ? await getExerciseModeCountsForType(pathBoundExerciseTypeKey, secondaryAxes, locale)
    : [];

  // Build active-filter chip descriptors (only the third unanchored axis can
  // be active on intersection pages — except mode, which is subsidiary to
  // exercise-type and shows when exercise-type is path-bound).
  type ChipKey = 'level' | 'theme' | 'type' | 'mode' | 'kind';
  type Chip = { paramKey: ChipKey; axisKey: string; label: string };
  const activeChips: Chip[] = [];
  if (filters.level && !pathAxes.has('educational-level')) {
    const name = getAxisName('educational-level', filters.level, locale);
    if (name) activeChips.push({ paramKey: 'level', axisKey: filters.level, label: name });
  }
  if (filters.theme && !pathAxes.has('theme')) {
    const name = getAxisName('theme', filters.theme, locale);
    if (name) activeChips.push({ paramKey: 'theme', axisKey: filters.theme, label: name });
  }
  if (filters.type && !pathAxes.has('exercise-type')) {
    const name = getAxisName('exercise-type', filters.type, locale);
    if (name) activeChips.push({ paramKey: 'type', axisKey: filters.type, label: name });
  }
  if (modeFilter) {
    const name = getExerciseModeName(modeFilter, locale);
    if (name) activeChips.push({ paramKey: 'mode', axisKey: modeFilter, label: name });
  }

  if (filters.kind && decks[0]) {
    activeChips.push({ paramKey: 'kind', axisKey: filters.kind, label: deckTitleFor(decks[0], locale).split(' — ')[0] });
  }

  // Build facet group(s) — only the unanchored axis renders as a facet
  const tFacets = await getTranslations({ locale, namespace: 'topicPage.facets' });
  const facetGroups: FacetGroup[] = [];
  if (!pathAxes.has('educational-level')) {
    const opts = facetCounts['educational-level'].map(c => ({
      axisKey: c.axisKey,
      label: getAxisName('educational-level', c.axisKey, locale) ?? c.axisKey,
      count: c.count,
    }));
    facetGroups.push({ paramKey: 'level', heading: tFacets('educationalLevel'), options: opts });
  }
  if (!pathAxes.has('theme')) {
    const allThemes = await listAllNonEmptyThemesWithCounts(locale);
    const counts = new Map(facetCounts['theme'].map(c => [c.axisKey, c.count]));
    const opts = allThemes
      .map(t2 => ({
        axisKey: t2.axisKey,
        label: getAxisName('theme', t2.axisKey, locale) ?? t2.axisKey,
        count: counts.get(t2.axisKey) ?? 0,
      }))
      .filter(o => o.count > 0);
    facetGroups.push({
      paramKey: 'theme',
      heading: tFacets('theme.heading'),
      options: opts,
      isThemeWithExpand: true,
      themeTier1Count: 12,
    });
  }
  if (!pathAxes.has('exercise-type')) {
    const opts = facetCounts['exercise-type'].map(c => ({
      axisKey: c.axisKey,
      label: getAxisName('exercise-type', c.axisKey, locale) ?? c.axisKey,
      count: c.count,
    }));
    facetGroups.push({ paramKey: 'type', heading: tFacets('exerciseType'), options: opts });
  }
  // Exercise-mode facet — appears only when one of the path-bound axes is
  // exercise-type (mode is subsidiary to exercise-type per §17.8.5).
  if (pathBoundExerciseTypeKey && modeFacetOptions.length > 0) {
    const opts = modeFacetOptions.map(c => ({
      axisKey: c.axisKey,
      label: getExerciseModeName(c.axisKey, locale) ?? c.axisKey,
      count: c.count,
    }));
    facetGroups.push({ paramKey: 'mode', heading: tFacets('exerciseMode'), options: opts });
  }

  const childSpString = (() => {
    const out = new URLSearchParams();
    if (filters.sort !== 'variety') out.set('sort', filters.sort);
    if (filters.page !== 1) out.set('page', String(filters.page));
    if (filters.kind) out.set('kind', filters.kind);
    if (filters.level) out.set('level', filters.level);
    if (modeFilter) out.set('mode', modeFilter);
    if (filters.theme) out.set('theme', filters.theme);
    if (filters.type) out.set('type', filters.type);
    return out.toString();
  })();

  const canonical = canonicalUrl(basePath);
  const intersectionProseForSchema = await getIntersectionProse(locale, axisKey1, axisKey2);
  const schema = buildCollectionSchema(locale, compositeName, canonical, decks, intersectionProseForSchema, cardNames);

  // BreadcrumbList JSON-LD — 3-level shape mirrors visible <Breadcrumbs>:
  //   Home › <axis1-name> › <axis1-name · axis2-name>
  const homeLabel = await (async () => {
    const tBreadcrumb = await getTranslations({ locale, namespace: 'topicPage.breadcrumb' });
    return tBreadcrumb('home');
  })();
  const breadcrumbTrail: BreadcrumbCrumb[] = [
    { name: homeLabel, path: localePath(locale) },
    { name: name1, path: localePath(locale, 'topic', params.slug) },
    { name: compositeName, path: localePath(locale, 'topic', params.slug, params.secondary) },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbTrail);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PublisherJsonLd locale={locale} />

      <main className="container mx-auto px-4 max-w-6xl py-12">
        {/* Arc 6a — depth-UI overlay: 3-level breadcrumbs above h1;
            result-count + prose container below h1; cross-axis pivots
            below deck grid. */}
        <Breadcrumbs
          locale={locale}
          axisName1={name1}
          slug1={params.slug}
          axisName2={name2}
          slug2={params.secondary}
        />

        <header className="mb-6">
          <h1 className="font-display text-3xl md:text-4xl font-semibold text-ink-900 mb-3">
            {getIntersectionOverride(locale, axisKey1, axisKey2)?.h1
              ?? t('intersection.heading', { primary: name1, secondary: name2 })}
          </h1>
          <ResultCount locale={locale} count={totalCount} kinds={kindCount} />
        </header>

        {/* the teaching system on this page (Part 11.6): by the grade when the page has one, else by the worksheet type */}
        <TopicTeachingBand locale={locale} axes={[{ axis: axis1, axisKey: axisKey1 }, { axis: axis2, axisKey: axisKey2 }]} />

        <TopicProseContainer
          locale={locale}
          axisKey1={axisKey1}
          intent1={intentForAxis(axis1)}
          axisKey2={axisKey2}
          intent2={intentForAxis(axis2)}
          topicName1={name1}
          topicName2={name2}
          count={totalCount}
        />

        {/* Arc 6b — Filter sidebar (only the third unanchored axis renders
            as a facet on intersection pages) + main content. */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <FilterSidebar
            basePath={basePath}
            facetGroups={facetGroups}
          />
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <MobileFilterDrawer basePath={basePath} facetGroups={facetGroups} />
              <SortDropdown basePath={basePath} />
            </div>
            <ActiveFilterChips basePath={basePath} chips={activeChips} />
            {decks.length === 0 ? (
              <EmptyDecksState
                locale={locale}
                basePath={basePath}
                searchParamsString={childSpString}
              />
            ) : (
              <DeckGridClient
                decks={decks.map<TopicDeckCardData>(deck => {
                  const named = cardNames.get(deck.id);
                  const title = named?.title ?? deckTitleFor(deck, locale);
                  return {
                    detail: named?.detail,
                    more: moreOf(deck.id),
                    id: deck.id,
                    slug: deck.slug,
                    language: deck.language,
                    title,
                    richAlt: buildDeckThumbAlt(
                      {
                        slug: deck.slug,
                        exerciseType: deck.exerciseType,
                        subjectTags: deck.subjectTags,
                        ageRange: deck.ageRange,
                        title,
                      },
                      locale,
                      (key, params) => tMainAlt(key as never, params as never),
                      (key, params) => tDeckAlt(key, params),
                    ),
                    href: deckLinkFor(deck),
                    // SEO-recovery 2026-06-25: derive asset URLs from slug (canonical,
                    // drift-proof) instead of the drifted DB columns. See canonicalDeckAssets.
                    ...canonicalDeckAssets(deck),
                  };
                })}
                labels={{
                  playLink: t('deckCard.playLink'),
                  pdfLink: t('deckCard.pdfLink'),
                  answerKeyLink: t('deckCard.answerKeyLink'),
                }}
              />
            )}
            <Pagination
              locale={locale}
              currentPage={filters.page}
              pageCount={pageCount}
              basePath={basePath}
              searchParamsString={childSpString}
            />
          </div>
        </div>

        <TopicLandingLinks locale={locale} landings={ixLandingLinks} />

        {/* a look at real pages of the plan's files, under the worksheets (Part 11.6) */}
        <TopicTeachingBand part="look" locale={locale} axes={[{ axis: axis1, axisKey: axisKey1 }, { axis: axis2, axisKey: axisKey2 }]} />

        {/* below the worksheets since Part 11.6: the band of the worksheet makers and the box that says how to use the page */}
        <div className="mt-10">
          <MakerRibbon locale={locale} axes={[{ axis: axis1, axisKey: axisKey1 }, { axis: axis2, axisKey: axisKey2 }]} />
        </div>

        <PageUsageBlock
          locale={locale}
          variant="intersection"
          overrideKey={[axisKey1, axisKey2].sort().join('__')}
          primary={name1}
          secondary={name2}
        />

        <CrossAxisPivots
          locale={locale}
          currentAxes={[
            { axis: axis1, axisKey: axisKey1 },
            { axis: axis2, axisKey: axisKey2 },
          ]}
        />

        <TopicFaq
          locale={locale}
          variant="intersection"
          axisKey1={axisKey1}
          axisKey2={axisKey2}
          topicName1={name1}
          topicName2={name2}
          count={totalCount}
          pageUrl={canonical}
        />
      </main>
    </>
  );
}
