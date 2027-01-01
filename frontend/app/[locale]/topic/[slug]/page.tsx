import { Metadata } from 'next';
import { cache, type ReactNode } from 'react';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { notFound, permanentRedirect, redirect } from 'next/navigation';
import { getHreflangCode, ogLocaleMap } from '@/lib/schema-generator';
import { CANONICAL_HOST, canonicalUrl, localePath } from '@/lib/seo/url';
import { renderTopicTitle } from '@/lib/seo/topic-title-format';
import { buildBreadcrumbSchema, BreadcrumbCrumb } from '@/lib/seo/breadcrumb-schema';
import { PublisherJsonLd } from '@/components/seo/PublisherJsonLd';
import {
  Axis,
  getAxisName,
  getAxisSlug,
  getExerciseModeName,
  listAxisKeys,
  resolveAxisKeyAlias,
  resolveTopicSlug,
} from '@/lib/taxonomy';
import {
  fetchDecksForAxis,
  fetchDecksForTopicWithFilters,
  getExerciseModeCountsForType,
  getFacetCounts,
  listAllNonEmptyThemesWithCounts,
  listNonEmptyAxisKeys,
  FAMILIES_WITH_OWN_HUB,
  isMergedTopic,
  TopicDeckSummary,
  TOPIC_PAGE_SIZE,
  TopicSortKey,
  topicLastModified,
} from '@/lib/topic-decks';
import { topicOgImage } from '@/lib/seo/topic-og-image';
import { landingSlugForDeck, canonicalDeckAssets, getLandingsByType, getMergedLandingsByType, getLandingsByTheme, getLandingsByLevel } from '@/lib/seo/landing-content';
import { laddersOfType, setsIndexPath } from '@/lib/level-sets';
import { loadLadders } from '@/lib/level-sets-db';
import { ladderCardProps } from '@/lib/level-sets-view';
import LevelSetsSection from '@/components/worksheets/LevelSetsSection';
import TopicLandingLinks from '@/components/topic/TopicLandingLinks';
import RelatedActivitiesStrip from '@/components/activities/RelatedActivitiesStrip';
import { listActivitiesByGrade, type ActivityRow } from '@/lib/activities';
import { buildDeckThumbAlt } from '@/lib/seo/deck-vocab';
import {
  isSeasonalHubUpgraded,
  seasonalHubTitle,
  seasonalHubH1,
  getSeasonalDeepCopy,
  SeasonalKey,
} from '@/lib/seasonal-hub';
import { getSingleAxisOverride } from '@/lib/seo/topic-overrides';
import { subjectHubGradeLabel, HUB_GRADE_KEYS } from '@/lib/subject-hub';
import { intersectionIsAuthored } from '@/lib/seo/intersection-authored';
import VarietyStrip from '@/components/catalog/VarietyStrip';
import TopicMoreLinks from '@/components/topic/TopicMoreLinks';
import CryptogramSentences from '@/components/catalog/CryptogramSentences';
import { deckCardNames, inSeriesOrder, searchDecksOfTopic, type DeckCardName } from '@/lib/deck-names';
import MakerRibbon from '@/components/maker-ribbon/MakerRibbon';
import TeachingBand from '@/components/topic/TeachingBand';
import TeachingLook from '@/components/topic/TeachingLook';
import { teachingForTopic } from '@/lib/topic-teaching';
import Breadcrumbs from '@/components/catalog/Breadcrumbs';
import SiblingAxisStrip from '@/components/catalog/SiblingAxisStrip';
import CrossAxisPivots from '@/components/catalog/CrossAxisPivots';
import TopicProseContainer, { intentForAxis } from '@/components/catalog/TopicProseContainer';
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
import { buildFilterUrl, clearFilters } from '@/components/catalog/filterUrl';
import DeckGridClient, { TopicDeckCardData } from './DeckGridClient';

// Topic-page locales — single source of truth at frontend/config/topic-locales.ts.
// Per Footer.tsx convention §5.6 + §16.6.1 honesty discipline: per-(axis,key,locale)
// tuple URL emission gated by fetchDecksForAxis() so empty tuples never render.
import { TOPIC_ENABLED_LOCALES, TopicEnabledLocale } from '@/config/topic-locales';
const TOPIC_LOCALES = TOPIC_ENABLED_LOCALES;
type TopicLocale = TopicEnabledLocale;

// SEO URLs go through `canonicalUrl()` / `localePath()` from `@/lib/seo/url`
// to enforce the no-trailing-slash invariant. `BASE_URL` retained as alias of
// `CANONICAL_HOST` for any non-URL string usage that still references it.
const BASE_URL = CANONICAL_HOST;

// Topic pages revalidate hourly to pick up newly-published decks without a
// rebuild. Static at build time + ISR.
export const revalidate = 3600;

interface TopicParams {
  locale: string;
  slug: string;
}

interface TopicResolution {
  axis: Axis;
  axisKey: string;
  locale: TopicLocale;
}

function isTopicLocale(l: string): l is TopicLocale {
  return (TOPIC_LOCALES as readonly string[]).includes(l);
}

function intentKey(axis: Axis): 'exerciseType' | 'theme' | 'educationalLevel' {
  if (axis === 'exercise-type') return 'exerciseType';
  if (axis === 'theme') return 'theme';
  return 'educationalLevel';
}

/**
 * For an axis-key, return all Tier-1 locales where the page actually exists
 * (i.e. has ≥1 published deck and a localized slug). Drives hreflang
 * alternates honestly — only siblings that exist are declared.
 */
const getTopicSiblings = cache(async (
  axis: Axis,
  axisKey: string
): Promise<Array<{ locale: TopicLocale; slug: string }>> => {
  const out: Array<{ locale: TopicLocale; slug: string }> = [];
  for (const locale of TOPIC_LOCALES) {
    const slug = getAxisSlug(axis, axisKey, locale);
    if (!slug) continue;
    const decks = await fetchDecksForAxis(axis, axisKey, locale);
    if (decks.length > 0) out.push({ locale, slug });
  }
  return out;
});

export async function generateStaticParams(): Promise<TopicParams[]> {
  // Build-time DB unreachability is tolerated: ISR fills the static map on
  // first hit. See SESSION-STATE.md §10 — local Postgres is intentionally
  // not connected during dev builds.
  try {
    const params: TopicParams[] = [];
    const axes: Axis[] = ['exercise-type', 'theme', 'educational-level'];

    for (const locale of TOPIC_LOCALES) {
      for (const axis of axes) {
        const nonEmpty = await listNonEmptyAxisKeys(axis, locale);
        for (const axisKey of nonEmpty) {
          const slug = getAxisSlug(axis, axisKey, locale);
          if (slug) params.push({ locale, slug });
        }
      }
    }
    return params;
  } catch (err) {
    console.warn('[topic/[slug]] generateStaticParams DB unreachable; falling back to ISR:', (err as Error).message);
    return [];
  }
}

async function resolveOrNotFound(params: TopicParams): Promise<TopicResolution> {
  if (!isTopicLocale(params.locale)) notFound();
  const resolved = resolveTopicSlug(params.slug, params.locale);
  if (!resolved) {
    // Axis-key alias (§22.2): /en/topic/sudoku → /en/topic/picture-sudoku etc.
    // Raw axis KEYS reach us from old links/index residue; canonicalize with a 308.
    const aliasSlug = resolveAxisKeyAlias(params.slug, params.locale);
    if (aliasSlug) permanentRedirect(`/${params.locale}/topic/${aliasSlug}`);
    notFound();
  }
  // Confirm the axis actually has decks for this locale — guard against
  // direct hits to a slug that exists in taxonomy but has no catalog content.
  const decks = await fetchDecksForAxis(resolved.axis, resolved.axisKey, params.locale);
  if (decks.length === 0) notFound();
  return { ...resolved, locale: params.locale };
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
 * Extract first sentence from prose for use as meta description.
 * Truncates at sentence boundary; falls back to character truncation if
 * no sentence punctuation found within max chars.
 */
function firstSentenceOf(prose: string | null | undefined, maxLen = 155): string | null {
  if (!prose) return null;
  const trimmed = prose.trim();
  if (!trimmed) return null;
  // Match first sentence ending in . ! ? followed by space or end-of-string
  const m = trimmed.match(/^[\s\S]+?[.!?](?=\s|$)/);
  let candidate = m ? m[0].trim() : trimmed;
  if (candidate.length > maxLen) {
    // Truncate at last word boundary before maxLen
    candidate = candidate.slice(0, maxLen);
    const lastSpace = candidate.lastIndexOf(' ');
    if (lastSpace > maxLen * 0.7) candidate = candidate.slice(0, lastSpace);
    candidate = candidate.replace(/[,;:]+$/, '') + '…';
  }
  return candidate;
}

/**
 * Resolve topic prose for the given axis-key from the topicProse namespace.
 * Returns null when no prose authored (long-tail axis-keys per §16.7.3 Path B).
 */
async function getTopicProse(locale: string, axisKey: string): Promise<string | null> {
  // Demand-keyed override (topic-seo-overrides content JSON) wins over the
  // messages namespace; falls through when the axis-key has no override.
  const ovProse = getSingleAxisOverride(locale, axisKey)?.prose;
  if (ovProse && ovProse.trim()) return ovProse;
  try {
    const tp = await getTranslations({ locale, namespace: 'topicProse' });
    // Probe with has() first: next-intl 4 logs a full MISSING_MESSAGE stack for
    // every t() miss, and the topic/sitemap routes probe thousands of unauthored
    // keys per fetch (measured 2026-09-11: ~38k traces/hour, 60 MB/h of pm2 log).
    if (!tp.has(axisKey)) return null;
    const v = tp(axisKey);
    // next-intl returns the key itself OR the namespaced path on missing key.
    // Both forms must be treated as "no prose" — without the namespaced check
    // the literal `topicProse.<axisKey>` string leaks into meta descriptions.
    if (!v || v === axisKey || v === 'topicProse.' + axisKey) return null;
    return v;
  } catch {
    return null;
  }
}

/**
 * Resolve purpose-built SEO meta description from the topicMeta namespace.
 * Authored per (axis-key, locale) as tight 120-170 char copy. Returns null
 * when no entry — falls through to topicProse first-sentence, then template
 * fallback per generateMetadata description chain.
 */
async function getTopicMeta(locale: string, axisKey: string): Promise<string | null> {
  // Demand-keyed override wins over the messages namespace (research-grounded
  // per-locale copy from docs/SEO/demand-map-<locale>.md).
  const ovMeta = getSingleAxisOverride(locale, axisKey)?.metaDescription;
  if (ovMeta && ovMeta.trim()) return ovMeta;
  try {
    const tm = await getTranslations({ locale, namespace: 'topicMeta' });
    if (!tm.has(axisKey)) return null; // has() first — see getTopicProse (MISSING_MESSAGE trace per miss)
    const v = tm(axisKey);
    // Defensive against both missing-key return forms from next-intl. See
    // getTopicProse comment for why both checks matter.
    if (!v || v === axisKey || v === 'topicMeta.' + axisKey) return null;
    return v;
  } catch {
    return null;
  }
}

// Title casing + FR elision now live in @/lib/seo/topic-title-format
// (renderTopicTitle), shared by the <title>, OG title, and <h1>.

export async function generateMetadata({
  params,
}: {
  params: TopicParams;
}): Promise<Metadata> {
  const resolution = await resolveOrNotFound(params);
  const { axis, axisKey, locale } = resolution;

  const t = await getTranslations({ locale, namespace: 'topicPage.meta' });
  const topicName = getAxisName(axis, axisKey, locale) ?? params.slug;
  // Seasonal-hub override (2026-07-06): upgraded seasonal theme pages carry a
  // demand-keyed final-form title (native query composition, e.g. de
  // "Arbeitsblätter Weihnachten – kostenlos zum Ausdrucken") instead of the
  // generic template. Fails closed to renderTopicTitle for everything else.
  // R14c: per-locale casing + FR elision (replaces the bare capFirst).
  // Precedence: seasonal final-form > demand-keyed override > ICU template.
  const renderedTitle = (axis === 'theme' && isSeasonalHubUpgraded(locale, axisKey))
    ? seasonalHubTitle(locale, axisKey as SeasonalKey)
    : (getSingleAxisOverride(locale, axisKey)?.title
        ?? renderTopicTitle(locale, t, 'title', topicName, intentForAxis(axis)));

  const siblings = (await getTopicSiblings(axis, axisKey)).filter((s) => !isMergedTopic(axis, axisKey, s.locale));
  const hreflangAlternates: Record<string, string> = {};
  for (const sib of siblings) {
    hreflangAlternates[getHreflangCode(sib.locale)] =
      canonicalUrl(localePath(sib.locale, 'topic', sib.slug));
  }
  const enSibling = siblings.find(s => s.locale === 'en');
  const xDefault = enSibling ?? siblings[0];
  if (xDefault) {
    hreflangAlternates['x-default'] = canonicalUrl(localePath(xDefault.locale, 'topic', xDefault.slug));
  }

  const canonical = canonicalUrl(localePath(locale, 'topic', params.slug));
  const otherSiblings = siblings.filter(s => s.locale !== locale);

  // Description chain (3 levels, most specific to most generic):
  //   1. topicMeta.<axisKey>           — purpose-built 120-170 char SEO copy
  //   2. firstSentenceOf(topicProse)   — first sentence of authored prose
  //   3. topicPage.meta.description    — ICU template fallback
  // The topicMeta layer was added 2026-05-28 to close the cannibalization
  // gap where most axis-keys (no topicProse authored) hit the identical
  // ~95-char template per §17.4. Authored per-locale × per-axis-cohort via
  // the §A.13.48 plan-mode-per-locale + 3-agent ensemble cadence.
  const meta = await getTopicMeta(locale, axisKey);
  const prose = await getTopicProse(locale, axisKey);
  const prosePreview = firstSentenceOf(prose, 155);
  const description = meta ?? prosePreview ?? t('description', { topic: topicName });

  // Per-hub social image: the composite of the first deck in this hub's own
  // grid, instead of the one brand asset ~5,000 hubs used to share. Falls back
  // to the brand image for an empty hub (see topicOgImage).
  const altT = await getTranslations({ locale, namespace: 'seo.ogImageAlt' });
  const ogImage = await topicOgImage(
    [{ axis, axisKey }],
    locale,
    (key, p) => altT(key as never, p as never),
  );

  return {
    title: renderedTitle,
    description,
    // a family with a hub of its own (the readers): this automatic page is for the family's own links, not for search
    // or a second picture set of a theme that has its own page (isMergedTopic)
    ...((axis === 'exercise-type' && FAMILIES_WITH_OWN_HUB.has(axisKey)) || isMergedTopic(axis, axisKey, locale) ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical,
      languages: hreflangAlternates,
    },
    openGraph: {
      title: renderedTitle,
      description,
      type: 'website',
      url: canonical,
      siteName: 'LessonCraftStudio',
      locale: ogLocaleMap[locale] || locale,
      alternateLocale: otherSiblings.map(s => ogLocaleMap[s.locale] || s.locale),
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: renderedTitle,
      description,
      images: [{ url: ogImage.url, alt: ogImage.alt }],
    },
  };
}

function buildCollectionSchema(
  locale: TopicLocale,
  topicName: string,
  canonical: string,
  decks: TopicDeckSummary[],
  proseDescription?: string | null,
  names: Map<string, DeckCardName> = new Map()
) {
  // Truncate prose to 500 chars for schema description (Google rich-snippet
  // recommendation; full-page prose stays in body content + OG description).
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

// Arc 6b — searchParams validation + canonicalization helpers.
// Per Q query-string adjudication: universal English-canonical axis-keys.
// Default-value stripping + alphabetic param ordering happen at the
// component level; route-handler enforces canonical-redirect for
// default values + 404 for out-of-range / out-of-vocab inputs.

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

  // Default-value canonical redirect: ?sort=newest / ?page=1 / empty values
  const sort: TopicSortKey =
    sortRaw && (VALID_SORTS as string[]).includes(sortRaw)
      ? (sortRaw as TopicSortKey)
      : 'variety';
  const pageNum = pageRaw ? parseInt(pageRaw, 10) : 1;

  // Out-of-vocab axis-keys → 404
  if (level && !VALID_LEVEL_KEYS.has(level)) return { parsed: {} as ParsedFilters, canonicalRedirect: null, notFound: true };
  if (theme && !VALID_THEME_KEYS.has(theme)) return { parsed: {} as ParsedFilters, canonicalRedirect: null, notFound: true };
  if (kind && !isKindKey(kind)) return { parsed: {} as ParsedFilters, canonicalRedirect: null, notFound: true };
  if (type && !VALID_TYPE_KEYS.has(type)) return { parsed: {} as ParsedFilters, canonicalRedirect: null, notFound: true };

  // Out-of-range page → 404 (validated against pageCount post-fetch)
  if (pageRaw && (!Number.isInteger(pageNum) || pageNum < 1)) {
    return { parsed: {} as ParsedFilters, canonicalRedirect: null, notFound: true };
  }

  // Build canonical URL — strip default values + sort params alphabetically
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

  // Detect non-canonical input: default values present in URL, empty
  // values, or non-alphabetic param order. Compare the raw incoming
  // searchParams string against the canonical form directly (don't run
  // currentSp through buildFilterUrl — that would strip defaults from
  // both sides making them appear equal even when they differ).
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

export default async function TopicPage({
  params,
  searchParams,
}: {
  params: TopicParams;
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const resolution = await resolveOrNotFound(params);
  const { axis, axisKey, locale } = resolution;

  // Related interactive activities — grade-matched, ONLY on educational-level
  // hubs (the one clean taxonomy→activity-grade bridge; the topic taxonomy
  // carries no CCSS strand/code). Passes internal-link authority from these
  // indexed topic hubs into the crawl-starved activity tier. Self-skips when
  // empty. Additive; does not touch this page's head/canonical/metadata.
  const AXIS_KEY_TO_GRADE: Record<string, string> = {
    preschool: 'PK',
    kindergarten: 'K',
    'grade-1': '1',
    'grade-2': '2',
    'grade-3': '3',
  };
  let relatedActivities: ActivityRow[] = [];
  if (axis === 'educational-level' && AXIS_KEY_TO_GRADE[axisKey]) {
    relatedActivities = await listActivitiesByGrade(AXIS_KEY_TO_GRADE[axisKey], locale, 8);
  }

  const t = await getTranslations({ locale, namespace: 'topicPage' });
  const tDeckAlt = await getTranslations({ locale, namespace: 'seo.deckCardAlt' });
  const tMainAlt = await getTranslations({ locale, namespace: 'seo.worksheetMainAlt' });
  const topicName = getAxisName(axis, axisKey, locale) ?? params.slug;
  const intent = intentKey(axis);
  // No trailing slash — Next.js routes are trailing-slash-stripped per
  // `next.config.js: trailingSlash: false`. basePath flows to canonical
  // and to buildFilterUrl; both must emit the no-slash form.
  const basePath = `/${locale}/topic/${params.slug}`;

  // Arc 6b — searchParams parse + canonical-redirect + 404 for invalid input
  const sp = parseSearchParams(searchParams, basePath);
  if (sp.notFound) notFound();
  if (sp.canonicalRedirect) redirect(sp.canonicalRedirect);
  const filters = sp.parsed;

  // Resolve secondary axes from searchParams. The path-bound primary axis
  // is excluded from secondary axes (a path=animals page can't add another
  // theme=X without behavior ambiguity; if user submits theme matching path,
  // it's a no-op redundant filter — handle silently).
  const secondaryAxes: Array<{ axis: Axis; axisKey: string }> = [];
  if (filters.level && (axis !== 'educational-level' || filters.level !== axisKey)) {
    secondaryAxes.push({ axis: 'educational-level', axisKey: filters.level });
  }
  if (filters.theme && (axis !== 'theme' || filters.theme !== axisKey)) {
    secondaryAxes.push({ axis: 'theme', axisKey: filters.theme });
  }
  if (filters.type && (axis !== 'exercise-type' || filters.type !== axisKey)) {
    secondaryAxes.push({ axis: 'exercise-type', axisKey: filters.type });
  }

  const primaryAxes = [{ axis, axisKey }];

  // Exercise-mode filter (subsidiary to exercise-type — only meaningful when
  // path-bound axis is exercise-type per the topic-page-as-app-discovery
  // contract). Silently drops the filter on non-exercise-type pages.
  const modeFilter = (axis === 'exercise-type' && filters.mode) ? filters.mode : undefined;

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

  // Out-of-range page (page > pageCount) → 404 per Q pagination spec
  if (filters.page > pageCount && pageCount > 0) notFound();

  // Facet counts for sidebar — reflect active filters (including mode)
  const facetCounts = await getFacetCounts(primaryAxes, secondaryAxes, locale, modeFilter, filters.kind);

  // Mode facet counts (only meaningful when path-bound axis is exercise-type)
  const modeFacetOptions = (axis === 'exercise-type')
    ? await getExerciseModeCountsForType(axisKey, secondaryAxes, locale)
    : [];

  // Full theme list (Tier 2 expand)
  const allThemes = await listAllNonEmptyThemesWithCounts(locale);

  // Build active-filter chip descriptors (locale-natural display labels)
  type ChipKey = 'level' | 'theme' | 'type' | 'mode' | 'kind';
  type Chip = { paramKey: ChipKey; axisKey: string; label: string };
  const activeChips: Chip[] = [];
  if (filters.level) {
    const name = getAxisName('educational-level', filters.level, locale);
    if (name) activeChips.push({ paramKey: 'level', axisKey: filters.level, label: name });
  }
  if (filters.theme) {
    const name = getAxisName('theme', filters.theme, locale);
    if (name) activeChips.push({ paramKey: 'theme', axisKey: filters.theme, label: name });
  }
  if (filters.type) {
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

  // Build facet groups for the sidebar — exclude the path-bound axis
  const tFacets = await getTranslations({ locale, namespace: 'topicPage.facets' });
  const facetGroups: FacetGroup[] = [];
  if (axis !== 'educational-level') {
    const opts = facetCounts['educational-level']
      .map(c => ({
        axisKey: c.axisKey,
        label: getAxisName('educational-level', c.axisKey, locale) ?? c.axisKey,
        count: c.count,
      }));
    facetGroups.push({ paramKey: 'level', heading: tFacets('educationalLevel'), options: opts });
  }
  if (axis !== 'theme') {
    // Use full theme list (allThemes) but apply current filter counts where available
    const counts = new Map(facetCounts['theme'].map(c => [c.axisKey, c.count]));
    const opts = allThemes
      .filter(t2 => counts.has(t2.axisKey) || t2.count > 0)
      .map(t2 => ({
        axisKey: t2.axisKey,
        label: getAxisName('theme', t2.axisKey, locale) ?? t2.axisKey,
        count: counts.get(t2.axisKey) ?? 0,
      }))
      .filter(o => o.count > 0); // hide themes with 0 results post-active-filters
    facetGroups.push({
      paramKey: 'theme',
      heading: tFacets('theme.heading'),
      options: opts,
      isThemeWithExpand: true,
      themeTier1Count: 12,
    });
  }
  // on an exercise-type page: the other families that practise the same skill (lib/topic-kinds.ts)
  if (axis !== 'exercise-type' || facetCounts['exercise-type'].length > 1 || filters.type) {
    const opts = facetCounts['exercise-type']
      .map(c => ({
        axisKey: c.axisKey,
        label: getAxisName('exercise-type', c.axisKey, locale) ?? c.axisKey,
        count: c.count,
      }));
    facetGroups.push({ paramKey: 'type', heading: tFacets('exerciseType'), options: opts });
  }
  // Exercise-mode facet — appears only when path-bound axis is exercise-type
  // (mode is subsidiary to exercise-type per §17.8.5; meaningless otherwise).
  // Per FilterSidebar's empty-options-skip behavior, mode-less apps naturally
  // produce no facet rendering.
  if (axis === 'exercise-type' && modeFacetOptions.length > 0) {
    const opts = modeFacetOptions.map(c => ({
      axisKey: c.axisKey,
      label: getExerciseModeName(c.axisKey, locale) ?? c.axisKey,
      count: c.count,
    }));
    facetGroups.push({ paramKey: 'mode', heading: tFacets('exerciseMode'), options: opts });
  }

  // Build searchParams string for child components' URL-construction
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

  // Seasonal-hub upgrade (2026-07-06): upgraded seasonal theme pages add
  // native deep-copy paragraphs, a localized updated-date line, and links to
  // their authored season×grade children. Every piece fails closed — no deep
  // copy → no paragraphs; no authored intersection → no child link (the
  // children are noindex until their topicProse key exists, and we never
  // link a noindex page).
  const seasonalUpgraded = axis === 'theme' && isSeasonalHubUpgraded(locale, axisKey);
  const seasonalDeepCopy = seasonalUpgraded ? getSeasonalDeepCopy(locale, axisKey) : null;
  let seasonalUpdatedLine: string | null = null;
  const seasonalGradeLinks: Array<{ href: string; label: string }> = [];
  if (seasonalUpgraded) {
    const SEASONAL_UPDATED_PREFIX: Record<string, (d: string) => string> = {
      de: (d) => `Zuletzt aktualisiert am ${d}`, en: (d) => `Last updated ${d}`,
      nl: (d) => `Laatst bijgewerkt op ${d}`, es: (d) => `Última actualización: ${d}`,
      fr: (d) => `Dernière mise à jour : ${d}`, pt: (d) => `Atualizado em ${d}`,
      it: (d) => `Ultimo aggiornamento: ${d}`, sv: (d) => `Senast uppdaterad ${d}`,
      da: (d) => `Senest opdateret ${d}`, no: (d) => `Sist oppdatert ${d}`,
      fi: (d) => `Päivitetty ${d}`,
    };
    const latest = await topicLastModified('theme', axisKey, locale);
    if (latest) {
      try {
        const d = new Intl.DateTimeFormat(getHreflangCode(locale), { year: 'numeric', month: 'long', day: 'numeric' }).format(latest);
        seasonalUpdatedLine = (SEASONAL_UPDATED_PREFIX[locale] ?? SEASONAL_UPDATED_PREFIX.en)(d);
      } catch { /* non-critical */ }
    }
    for (const levelKey of HUB_GRADE_KEYS) {
      const gradeSlug = getAxisSlug('educational-level', levelKey, locale);
      if (!gradeSlug) continue;
      if (!(await intersectionIsAuthored(locale, axisKey, levelKey))) continue;
      seasonalGradeLinks.push({
        href: `/${locale}/topic/${params.slug}/${gradeSlug}`,
        label: `${topicName} · ${subjectHubGradeLabel(locale, levelKey)}`,
      });
    }
  }

  // Topic prose feeds CollectionPage schema description (rich snippet
  // eligibility) — same prose substrate the meta description first-sentence
  // is extracted from. Long-tail axis-keys without authored prose pass
  // undefined and the schema omits the description field.
  const topicProseForSchema = await getTopicProse(locale, axisKey);
  // never lets the band take the page down: without it the page is what it was
  const teaching = await teachingForTopic(locale, axis, axisKey).catch(() => null);
  const schema = buildCollectionSchema(locale, topicName, canonical, decks, topicProseForSchema, cardNames);
  const otherLanguages = (await getTopicSiblings(axis, axisKey)).filter((s) => s.locale !== locale && !isMergedTopic(axis, axisKey, s.locale))
    .map((s) => ({ locale: s.locale, slug: s.slug, name: getAxisName(axis, axisKey, s.locale) ?? topicName }));

  // BreadcrumbList JSON-LD — mirrors the visible <Breadcrumbs> component
  // below (same order + labels + URLs). Per Phase 4 of the SEO arc.
  const homeLabel = await (async () => {
    const tBreadcrumb = await getTranslations({ locale, namespace: 'topicPage.breadcrumb' });
    return tBreadcrumb('home');
  })();
  const breadcrumbTrail: BreadcrumbCrumb[] = [
    { name: homeLabel, path: localePath(locale) },
    { name: topicName, path: localePath(locale, 'topic', params.slug) },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbTrail);

  // Crawl-channeling (2026-07-22): single-axis topic hubs are crawled ~2.3k×/14d but linked almost
  // only /decks/ (measured 5 landings vs 126 deck URLs), so Googlebot's topic crawl never reached the
  // landing tier. Feed it in by listing THIS axis's worksheets landings as plain anchors — the 2-seg
  // topic pages already do this (TopicLandingLinks). type/theme keys are canonical across locales;
  // educational-level is locale-derived so byLevel may be empty on non-en → the block self-hides.
  const axisLandings: { slug: string; h1: string; href?: string }[] = [
    // the single worksheets that ARE a page for search (31 Dec 2026): linked here from the first page of their topic
    ...(await searchDecksOfTopic(axis, axisKey, locale)),
    ...(
    // the variants of a merged series are listed here: this page is their page for search (2026-12-24)
    axis === 'exercise-type' ? [...getLandingsByType(locale, axisKey), ...getMergedLandingsByType(locale, axisKey)]
      : axis === 'theme' ? getLandingsByTheme(locale, axisKey)
        : getLandingsByLevel(locale, axisKey)
  ).slice(0, 80).map((l) => ({ slug: l.slug, h1: l.h1 }))];

  /* Level Sets v2 (2026-10-15, operator decision 1): an ADDITIVE "Level Sets"
     section on the indexed topic hubs — the ladders (easy / core / hard pages
     of one worksheet face) of this exercise type, or of this grade. Theme hubs
     carry none (a ladder spans themes). Title / meta / h1 / canonical of the
     hub are untouched; the section adds cards + internal links only. */
  let levelSetsSection: ReactNode = null;
  if (axis !== 'theme') {
    const allLadders = await loadLadders(locale);
    const hubLadders = axis === 'exercise-type'
      ? laddersOfType(allLadders, axisKey)
      : allLadders.filter((l) => l.level === (getAxisSlug('educational-level', axisKey, locale) || axisKey));
    if (hubLadders.length > 0) {
      const [tLs, tWs] = await Promise.all([
        getTranslations({ locale, namespace: 'levelSets' }),
        getTranslations({ locale, namespace: 'worksheetsPage.card' }),
      ]);
      const lsStrings = { interactiveMark: tWs('interactiveMark'), printOnly: tWs('printOnly') };
      levelSetsSection = (
        <LevelSetsSection
          heading={`${tLs('heading')} · ${topicName}`}
          intro={tLs('hubIntro')}
          cards={hubLadders.slice(0, 12).map((l, i) => ladderCardProps(l, locale, tLs, lsStrings, i < 4))}
          allHref={setsIndexPath(locale, axis === 'exercise-type' ? axisKey : undefined)}
          allLabel={axis === 'exercise-type' ? tLs('allSets') : tLs('backToHub')}
        />
      );
    }
  }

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
      <PublisherJsonLd locale={params.locale} />

      <main className="container mx-auto px-4 max-w-6xl py-12">
        {/* Arc 6a — depth-UI overlay: breadcrumbs + sibling-axis strip
            above h1; result-count + prose container below h1. */}
        <Breadcrumbs
          locale={locale}
          axisName1={topicName}
          slug1={params.slug}
        />
        <SiblingAxisStrip
          locale={locale}
          currentAxis={axis}
          currentAxisKey={axisKey}
        />

        <header className="mb-6">
          <h1 className="font-display text-3xl md:text-4xl font-semibold text-ink-900 mb-3">
            {seasonalUpgraded
              ? seasonalHubH1(locale, axisKey as SeasonalKey)
              : (getSingleAxisOverride(locale, axisKey)?.h1
                  ?? renderTopicTitle(locale, t, `heading.${intent}`, topicName, intent))}
          </h1>
          <ResultCount locale={locale} count={totalCount} kinds={kindCount} />
        </header>

        {/* the teaching system on this page: the units of the grade, or the lessons that use this worksheet type,
            and what the Teacher plan adds (Part 11.6). Added to the page; nothing of the page is changed. */}
        {teaching ? <TeachingBand locale={locale} data={teaching} /> : null}

        <TopicProseContainer
          locale={locale}
          axisKey1={axisKey}
          intent1={intentForAxis(axis)}
          topicName1={topicName}
          count={totalCount}
        />

        {/* Seasonal-hub upgrade block (2026-07-06) — deep-copy paragraphs +
            updated-date + authored season×grade children links. Renders
            nothing on non-seasonal pages and non-upgraded locales. */}
        {seasonalUpgraded && (seasonalDeepCopy || seasonalUpdatedLine || seasonalGradeLinks.length > 0) && (
          <section className="mb-8 max-w-3xl">
            {seasonalDeepCopy?.paragraphs.map((p, i) => (
              <p key={i} className="text-ink-700 leading-relaxed mb-3">{p}</p>
            ))}
            {seasonalGradeLinks.length > 0 && (
              <ul className="flex flex-wrap gap-2 mt-4">
                {seasonalGradeLinks.map(l => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-block rounded-full border border-[#146B5E]/30 px-4 py-1.5 text-[14px] font-semibold text-[#146B5E] hover:bg-[#146B5E] hover:text-white transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {seasonalUpdatedLine && (
              <p className="text-[13px] text-ink-500 mt-4">{seasonalUpdatedLine}</p>
            )}
          </section>
        )}

        {levelSetsSection}

        {/* Arc 6b — Filter sidebar (left rail desktop) + main content
            (sort, active chips, deck grid, pagination). Mobile: filter
            drawer trigger above the grid; desktop sidebar hidden via
            FilterSidebar's lg:block. */}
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
                    // Names this deck's actual contents when we know them
                    // (build-time map, every name traced to the deck itself);
                    // otherwise keeps the existing category-level wording.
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

        {axis === 'exercise-type' && axisKey === 'cryptogram' ? <CryptogramSentences locale={locale} /> : null}

        {/* Arc 6a — cross-axis pivot rail. Surfaces 2-axis intersection
            pages related to the current axis. Capped at 6 per Q1; renders
            fewer when substrate sparse (no fallback copy). */}
        {/* below the worksheets since Part 11.6 (they stood above them and pushed the first worksheet 1,480 px down):
            the band of the worksheet makers and the box that says how to use the page */}
        {/* a look at real pages of the plan's files, under the worksheets (Part 11.6) */}
        {teaching ? <TeachingLook locale={locale} data={teaching} /> : null}

        <div className="mt-10">
          <MakerRibbon locale={locale} axes={[{ axis, axisKey }]} />
        </div>

        <PageUsageBlock
          locale={locale}
          variant="topic"
          overrideKey={axisKey}
          topicName={topicName}
        />

        <CrossAxisPivots
          locale={locale}
          currentAxes={[{ axis, axisKey }]}
        />

        <TopicFaq
          locale={locale}
          variant="single"
          axisKey1={axisKey}
          topicName1={topicName}
          count={totalCount}
          pageUrl={canonical}
        />

        {/* Catalog variety Arc 1 — below-the-fold variety strips per
            CLAUDE.md §1 path-2 commitment + §16.2 + §16.6. Each strip
            self-skips at cardinality < 2 (component-internal); empty
            strips render nothing. Strip 3 (other-ages) only renders on
            theme + exercise-type pages — caller-side guard. */}
        {axis !== 'educational-level' && (
          <VarietyStrip
            kind="other-ages"
            axis={axis}
            axisKey={axisKey}
            currentLocale={locale}
            topicName={topicName}
          />
        )}
        <TopicLandingLinks locale={locale} landings={axisLandings} />
        <TopicMoreLinks locale={locale} topicName={topicName} seed={axisKey} current={basePath} languages={otherLanguages} />
        <RelatedActivitiesStrip locale={locale} activities={relatedActivities} />
      </main>
    </>
  );
}
