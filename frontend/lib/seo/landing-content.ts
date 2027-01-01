/**
 * SEO landing-page content access — Phase 5 pilot (Math × Kindergarten × EN).
 *
 * Reads the gated, ensemble-reviewed pilot copy (frontend/content/seo-landing/en.json,
 * authored against docs/seo-landing/mechanic-ledger-mathK.md, similarity-gated by
 * scripts/seo-landing/gate.js). EN-only this gate; other locales resolve to null →
 * the route 404s for them (pilot is not a fan-out).
 *
 * Deck-asset URLs are derived deterministically from the coordinate's CANONICAL deck
 * slug (earliest-publishedAt per the 4-tuple, precomputed in the content file) using the
 * nginx deck-asset path convention (§15.7 / §15.14): trailing-slash dir, slug-prefixed PDFs.
 * Landing self-URL uses the no-trailing-slash Next convention (§A.10 / next.config).
 */
// Landing content is loaded at RUNTIME via fs (below), NOT statically imported.
// Static `import xData from '@/content/seo-landing/xx.json'` bundled all 11 files
// (~93MB) into the webpack module graph, which made the COLD `next build` compile
// explode (16GB death-spiral / 32GB std::bad_alloc — the JSON AST dwarfs everything
// else). Reading them with fs keeps them out of the bundle → compile drops to ~4GB.
// This lib is server-only (no 'use client' importer), so fs is safe; landings render
// on-demand ISR (build-time sitemap also reads via fs, cwd=frontend/ during build).
import * as fs from 'fs';
import * as path from 'path';
import { CANONICAL_HOST } from '@/lib/seo/url';

export interface LandingCarouselItem { label: string; href: string }
export interface LandingCoordinate { type: string; mode: string | null; theme: string; level: string;
  /** Optional 5th discriminator. Set on per-deck find-and-count "Beginning Sounds" landings
   * (one landing per (theme, letter)) where (type, mode, theme) alone is NOT unique. Included
   * in coordKey() when present, so these landings sibling cross-locale on (theme, letter) and
   * do NOT falsely match another locale's still-collapsed theme-level landing. */
  letter?: string;
  /** Cross-language landings only — the TARGET language ISO the deck teaches (e.g. 'en' for a
   * de→English crossword). Appended to coordKey() so a cross-language coordinate NEVER collides
   * with the monolingual coordinate of the same (type, mode, theme) — e.g. monolingual
   * `wordsearch|null|accessories` vs cross-language `wordsearch|null|accessories|t:en`. Cross-
   * language siblings match on (type, mode, theme, target) across page-locales that teach the
   * same target. Absent on monolingual coords → byte-identical key → zero regression. */
  target?: string }
export interface Landing {
  slug: string;
  variantShape: 'singleton' | 'collapsed';
  coordinate: LandingCoordinate;
  eyebrow: string;
  h1: string;
  strand: string;
  standard?: string; // optional CCSS code (e.g. "K.MD.B.3"); when present the route emits educationalAlignment + a code chip
  /**
   * Optional grade SPAN (ordered low→high), each value a key in the route's LEVELS map
   * (en: preschool|kindergarten|grade-1|grade-2 · de: vorschule|1-klasse|2-klasse).
   * Present ONLY when the worksheet genuinely suits >1 grade (a true boundary sheet);
   * absent → single-band display via coordinate.level (zero change to shipped landings).
   * The route renders a range chip + array educationalLevel + range typicalAgeRange.
   */
  levels?: string[];
  /** Gold per-deck <title> to the winnable query (distinct from the on-page h1); falls back to h1 when absent (en/de single-band entries unchanged). */
  title?: string;
  /** Gold per-deck meta description (authored, demand-aware — NOT a p1 truncation); falls back to truncated p1 when absent. */
  metaDescription?: string;
  p1: string; p2: string; p3: string;
  canonicalDeckSlug: string;
  collapseSiblings?: string[];
  carousel: LandingCarouselItem[];
  /**
   * Optional practice-problem pairs for the schema.org Quiz rich-result (Google
   * "Practice problems"). Present ONLY for families that genuinely qualify (the
   * deck poses ≥2 marked Q/A the child sees — addition/subtraction/math-puzzle/
   * chart-count/more-less; NOT readiness/visual/word-puzzle per fancy-orbit §348).
   * When present (length ≥2) the route emits a third Quiz JSON-LD node. Each `q`
   * MUST mirror what the child SEES on the rendered deck (honest-fit; e.g.
   * chart-count "¿Cuántos koalas hay?" → "5"). Absent → no Quiz node (clean).
   */
  practiceProblems?: { q: string; a: string }[];
}

interface LandingFile { landings: Landing[] }

const LANDING_LOCALES = ['en', 'de', 'es', 'sv', 'nl', 'da', 'it', 'no', 'fr', 'pt', 'fi'];

// Candidate dirs for the seo-landing JSON, tried in order. cwd-relative covers the
// build (cwd=frontend/) and any release whose cwd is set right; the absolute path is
// the guaranteed fallback — the git checkout at /opt/lessoncraftstudio is THE code
// path (§A.1, stable) and always contains these committed files at runtime.
const _LANDING_DIRS = [
  path.join(process.cwd(), 'content', 'seo-landing'),
  path.join(process.cwd(), 'frontend', 'content', 'seo-landing'),
  '/opt/lessoncraftstudio/frontend/content/seo-landing',
];
const _fileCache: Record<string, LandingFile | null> = {};

/* Google visibility lists (2026-12-24, CLAUDE.md "GOOGLE VISIBILITY"), built by scripts/seo/build-visibility-lists.js:
 *  - seo-merged-series.json { <locale>: ["type|mode"] }: series of picture-theme variants. "One search = one page" (pages that
 *    had a search visitor are named in seo-merged-keep.json and stay for search): they stay open for visitors but say `noindex, follow`, leave the sitemap, hreflang and the related
 *    links, and the topic page of the type (which lists them) is the page for search.
 *  - seo-priority.json { <locale>: { worksheets: [slug], … } }: pages at Google positions 4-10; related links show them first.
 * render-landing-html.js carries the same rules by hand: KEEP IN SYNC (gate: scripts/verify-sitemap-integrity.js). */
const _lists: Record<string, Record<string, unknown>> = {};
function visibilityList<T>(name: string, locale: string): T | undefined {
  if (!(name in _lists)) {
    _lists[name] = {};
    for (const dir of _LANDING_DIRS) {
      const p = path.join(path.dirname(dir), name);
      try {
        if (fs.existsSync(p)) { _lists[name] = JSON.parse(fs.readFileSync(p, 'utf8')); break; }
      } catch { /* try next candidate */ }
    }
  }
  return _lists[name][locale] as T | undefined;
}
const _kept: Record<string, Set<string>> = {};
function keptSlugs(locale: string): Set<string> { return (_kept[locale] ||= new Set(visibilityList<string[]>('seo-merged-keep.json', locale) || [])); }
/** A variant of a merged series: open for visitors, not a page for search. */
export function isMergedLanding(locale: string, l: Landing): boolean {
  const c = l.coordinate;
  if (!c.theme || c.target) return false;
  if (!(visibilityList<string[]>('seo-merged-series.json', locale) || []).includes(`${c.type}|${c.mode}`)) return false;
  return !keptSlugs(locale).has(l.slug); // a variant that had a search visitor stays a page for search
}
/**
 * Single worksheets (decks) without a worksheet page of their own that ARE a page for search (31 Dec 2026). 9,792 of them were
 * offered to Google and brought 173 visits in 15 days, about 100 with the same title per language and type. Only those that had
 * visitors from search stay (frontend/content/seo-decks-for-search.json); the others are open for visitors, noindex, and stand on
 * their topic page, which is the page for that search. A worksheet that is not in the list is NOT for search.
 */
const _searchDecks: Record<string, Set<string>> = {};
export function isDeckForSearch(locale: string, slug: string): boolean {
  return (_searchDecks[locale] ||= new Set(visibilityList<string[]>('seo-decks-for-search.json', locale) || [])).has(slug);
}
/** Is the page a card of this worksheet leads to a page for search: its landing (not a merged variant), or itself when it is in the list? */
export function leadsToSearchPage(locale: string, deckSlug: string): boolean {
  const slug = landingSlugForDeck(locale, deckSlug);
  if (!slug) return isDeckForSearch(locale, deckSlug);
  const l = getLandingBySlug(locale, slug);
  return !!l && !isMergedLanding(locale, l);
}
export function searchDeckSlugs(locale: string): string[] { return visibilityList<string[]>('seo-decks-for-search.json', locale) || []; }

/** Pages of this language at Google positions 4-10 (seo-priority.json), other ones on every topic page: `seed` turns the list. */
export function strongPages(locale: string, seed: string, exclude: string, each = 5): { href: string; name: string }[] {
  const p = visibilityList<{ worksheets: string[]; topics: { p: string; h: string }[] }>('seo-priority.json', locale);
  if (!p) return [];
  const turn = <T,>(list: T[]): T[] => {
    if (!list.length) return [];
    let n = 0; for (const c of seed) n = (n * 31 + c.charCodeAt(0)) % 100003;
    return [...list.slice(n % list.length), ...list.slice(0, n % list.length)];
  };
  const bySlug = new Map(getAllLandings(locale).map((l) => [l.slug, l]));
  const topics = turn(p.topics.filter((t) => t.p !== exclude)).slice(0, each).map((t) => ({ href: t.p, name: t.h }));
  const sheets = turn(p.worksheets.filter((s) => bySlug.has(s))).slice(0, each).map((s) => ({ href: `/${locale}/worksheets/${s}`, name: bySlug.get(s)!.h1 }));
  return [...topics, ...sheets];
}
function prioritySlugs(locale: string): Set<string> {
  return new Set((visibilityList<{ worksheets: string[] }>('seo-priority.json', locale) || { worksheets: [] }).worksheets);
}
function loadFile(locale: string): LandingFile | null {
  if (locale in _fileCache) return _fileCache[locale];
  let data: LandingFile | null = null;
  if (LANDING_LOCALES.includes(locale)) {
    for (const dir of _LANDING_DIRS) {
      const p = path.join(dir, `${locale}.json`);
      try {
        if (fs.existsSync(p)) { data = JSON.parse(fs.readFileSync(p, 'utf8')) as LandingFile; break; }
      } catch { /* try next candidate */ }
    }
  }
  _fileCache[locale] = data;
  return data;
}

/**
 * When this locale's landing COPY last changed, in epoch ms, or 0 if unreadable.
 *
 * The sitemap previously dated every landing by the deck's GENERATION date, which read
 * 2026-05-10 for most of them — honest about the wrong event. A sitemap `lastmod` means when
 * the URL's content last changed, and a landing's content is this file: its titles and meta
 * descriptions were re-keyed through June and July, and none of that was visible to Google.
 *
 * One stat per locale, not per URL — the shard builder loops locales on the outside.
 */
export function landingContentMtimeMs(locale: string): number {
  if (!LANDING_LOCALES.includes(locale)) return 0;
  for (const dir of _LANDING_DIRS) {
    const p = path.join(dir, `${locale}.json`);
    try {
      if (fs.existsSync(p)) return fs.statSync(p).mtimeMs;
    } catch { /* try next candidate */ }
  }
  return 0;
}

export function getLandingLocales(): string[] {
  return LANDING_LOCALES.slice();
}

/* Level Set HUB pages (2026-10-28) — frontend/content/seo-landing-hubs/<locale>.json, built by
 * scripts/seo-research/build-level-set-hubs.js and rendered to static HTML by
 * scripts/seo-landing/render-landing-html.js. A hub lists several noindex Level Set decks under one
 * indexable URL in the landing URL family (/<locale>/worksheets/<slug>). Deliberately NOT part of
 * getAllLandings: a hub has no canonical deck, so it must never enter landingSlugForDeck (deck
 * canonicals and card links), the /worksheets rail counts or the landing hreflang clusters.
 * Consumed only by the sitemap. A hub without finished copy is skipped, as the renderer does. */
export interface LevelSetHub {
  slug: string;
  /** the one exercise type of a wave-1 hub; absent on a SUBJECT hub (build-sachunterricht-hubs.js) */
  type?: string;
  /** a SUBJECT hub (German Sachunterricht, 2026-12-08): its subject key and the types of its decks */
  subject?: string;
  types?: string[];
  topic: string;
  h1: string;
  title: string;
  metaDescription: string;
  p1: string;
  p2: string;
  p3: string;
  decks: { slug: string; title: string; level: string; bw: boolean }[];
}
const _HUB_DIRS = _LANDING_DIRS.map((d) => d.replace(/seo-landing$/, 'seo-landing-hubs'));
const _hubCache: Record<string, LevelSetHub[]> = {};
export function getLevelSetHubs(locale: string): LevelSetHub[] {
  if (locale in _hubCache) return _hubCache[locale];
  let hubs: LevelSetHub[] = [];
  if (LANDING_LOCALES.includes(locale)) {
    for (const dir of _HUB_DIRS) {
      const p = path.join(dir, `${locale}.json`);
      try {
        if (fs.existsSync(p)) { hubs = (JSON.parse(fs.readFileSync(p, 'utf8')).hubs || []) as LevelSetHub[]; break; }
      } catch { /* try next candidate */ }
    }
  }
  _hubCache[locale] = hubs.filter((h) => h.h1 && h.title && h.metaDescription && h.p1 && h.p2 && h.p3 && h.decks && h.decks.length >= 3);
  return _hubCache[locale];
}
/** When this locale's hub copy last changed, in epoch ms, or 0 if unreadable. */
export function levelSetHubsMtimeMs(locale: string): number {
  for (const dir of _HUB_DIRS) {
    const p = path.join(dir, `${locale}.json`);
    try {
      if (fs.existsSync(p)) return fs.statSync(p).mtimeMs;
    } catch { /* try next candidate */ }
  }
  return 0;
}

/* Real-content augment (Unit 3, 2026-07-06) — per-landing contentDate (+word banks etc.)
 * produced server-side by scripts/seo-landing/augment-landings-real-content.js.
 * Consumed here ONLY for the sitemap <lastmod>; OPTIONAL by design (absent file →
 * lastmod omitted, exactly the pre-Unit-3 emission). */
const _AUGMENT_DIRS = [
  process.env.LCS_AUGMENT_DIR || '/var/www/lcs-media/landings-augment',
];
const _augmentCache: Record<string, Record<string, { contentDate?: string }> | null> = {};
export function getLandingAugment(locale: string): Record<string, { contentDate?: string }> | null {
  if (locale in _augmentCache) return _augmentCache[locale];
  let data: Record<string, { contentDate?: string }> | null = null;
  for (const dir of _AUGMENT_DIRS) {
    try {
      const p = path.join(dir, `${locale}.json`);
      if (fs.existsSync(p)) { data = JSON.parse(fs.readFileSync(p, 'utf8')); break; }
    } catch { /* tolerate — lastmod is optional */ }
  }
  _augmentCache[locale] = data;
  return data;
}

export function getLandingSlugs(locale: string): string[] {
  const f = loadFile(locale);
  return f ? f.landings.map((l) => l.slug) : [];
}

export function getLandingBySlug(locale: string, slug: string): Landing | null {
  const f = loadFile(locale);
  if (!f) return null;
  return f.landings.find((l) => l.slug === slug) || null;
}

export function getAllLandings(locale: string): Landing[] {
  const f = loadFile(locale);
  return f ? f.landings : [];
}

/**
 * Monolingual landings only (no cross-language target). The /worksheets browse
 * HUB is the monolingual catalog's browse home — cross-language "Learn <X>"
 * landings live in the /learn category, NOT here. Use this for any monolingual-
 * facing facet/browse surface; use getAllLandings for the sitemap + route
 * generateStaticParams (which legitimately include cross-language entries).
 */
export function getMonolingualLandings(locale: string): Landing[] {
  return getAllLandings(locale).filter((l) => !l.coordinate.target);
}

/** Cross-language landings only (a target language is set). */
export function getCrossLanguageLandings(locale: string): Landing[] {
  return getAllLandings(locale).filter((l) => !!l.coordinate.target);
}

/**
 * Reverse map: deck slug → published landing slug (per locale). Drives the
 * hub→landing CONDITIONAL REPOINT — a deck card points to its landing IFF a
 * published landing exists for that deck's coordinate; else it keeps the /decks/
 * asset URL. This auto-bounds the live /topic/ mutation to exactly the published
 * landing set (rollback = unpublish a landing → its decks fall back to /decks/).
 * Built from each landing's canonicalDeckSlug + collapseSiblings.
 */
const _deckToLanding: Record<string, Record<string, string>> = {};
function deckMap(locale: string): Record<string, string> {
  if (_deckToLanding[locale]) return _deckToLanding[locale];
  const m: Record<string, string> = {};
  const f = loadFile(locale);
  if (f) {
    for (const l of f.landings) {
      const decks = l.collapseSiblings && l.collapseSiblings.length ? l.collapseSiblings : [l.canonicalDeckSlug];
      for (const d of decks) m[d] = l.slug;
    }
  }
  _deckToLanding[locale] = m;
  return m;
}
export function landingSlugForDeck(locale: string, deckSlug: string): string | null {
  return deckMap(locale)[deckSlug] || null;
}

/**
 * Lazy per-locale CLUSTER index for cross-locale hreflang (sitemap shards 4-7 + the
 * landing route; render-landing-html.js carries a hand-copied port — keep both in sync).
 *
 * The cluster key of a landing is its worksheet-gen FACE CODE when it has one
 * (`…-g1209` — catalogue-wide, the same face in every locale), else the
 * (type, mode, theme[, letter][, target]) coordinate. A landing joins a cluster only
 * when it is the ONLY landing of its locale with that key, and only such landings
 * are offered as alternates.
 *
 * Why (measured 2026-10-18): the old index was coordinate-only and `Map.set` kept the
 * LAST landing per key, so several landings of one locale that share a coordinate
 * (different faces of one type + theme) each declared alternates that pointed back
 * to only one of them — 18,603 non-reciprocal hreflang pairs across the sitemap and
 * the landing HTML, which Google discards. With face codes + uniqueness: 0.
 */
function coordKey(c: LandingCoordinate): string {
  return `${c.type}|${c.mode === null ? 'null' : c.mode}|${c.theme}${c.letter ? '|' + c.letter : ''}${c.target ? '|t:' + c.target : ''}`;
}
function clusterKey(l: Landing): string {
  const m = /-((?:k|g\d)\d{3})(?:-\d+)?$/.exec(l.canonicalDeckSlug || '');
  return m && !l.coordinate.target ? `code:${m[1]}` : coordKey(l.coordinate);
}
const _clusterIndex: Record<string, Map<string, Landing | null>> = {};
/** key → the locale's only landing with that key, or null when the key is shared (ambiguous). */
function clusterIndex(locale: string): Map<string, Landing | null> {
  if (_clusterIndex[locale]) return _clusterIndex[locale];
  const m = new Map<string, Landing | null>();
  const f = loadFile(locale);
  if (f) for (const l of f.landings) { if (isMergedLanding(locale, l)) continue; const k = clusterKey(l); m.set(k, m.has(k) ? null : l); }
  _clusterIndex[locale] = m;
  return m;
}

/**
 * Cross-locale hreflang siblings of a landing: the landing with the same cluster key in
 * every OTHER locale. Level is never part of the key (it is re-derived per locale). A
 * landing whose key is shared inside its own locale has no siblings (self only), and a
 * locale whose key is shared offers none — so every declared pair is reciprocal.
 */
export function getSiblingLandingsByCoordinate(
  landing: Landing,
  excludeLocale: string,
): Array<{ locale: string; slug: string }> {
  const out: Array<{ locale: string; slug: string }> = [];
  const key = clusterKey(landing);
  const own = clusterIndex(excludeLocale).get(key);
  if (!own || own.slug !== landing.slug) return out;
  for (const loc of LANDING_LOCALES) {
    if (loc === excludeLocale) continue;
    const m = clusterIndex(loc).get(key);
    if (m) out.push({ locale: loc, slug: m.slug });
  }
  return out;
}

/**
 * Lazy per-locale facet indexes over the landing set — power the hub landing
 * browser, the standards-hub "Worksheets for this standard" section, and the
 * landing↔landing link mesh. Same lazy-memoization pattern as deckMap; first
 * call per locale builds all four maps in one pass (<50ms at 2.5k entries).
 */
interface FacetIndexes {
  byType: Map<string, Landing[]>;
  byTheme: Map<string, Landing[]>;
  byLevel: Map<string, Landing[]>;
  byStandard: Map<string, Landing[]>;
}
const _facets: Record<string, FacetIndexes> = {};
function facets(locale: string): FacetIndexes {
  if (_facets[locale]) return _facets[locale];
  const fx: FacetIndexes = {
    byType: new Map(),
    byTheme: new Map(),
    byLevel: new Map(),
    byStandard: new Map(),
  };
  const push = (m: Map<string, Landing[]>, k: string, l: Landing) => {
    const arr = m.get(k);
    if (arr) arr.push(l);
    else m.set(k, [l]);
  };
  const f = loadFile(locale);
  if (f) {
    for (const l of f.landings) {
      if (isMergedLanding(locale, l)) continue;
      push(fx.byType, l.coordinate.type, l);
      // themeless coordinates exist at runtime (es math-worksheet class) — skip
      if (l.coordinate.theme) push(fx.byTheme, l.coordinate.theme, l);
      push(fx.byLevel, l.coordinate.level, l);
      if (l.standard) push(fx.byStandard, l.standard, l);
    }
    // Deterministic order (stable across ISR revalidations): slug-sorted.
    for (const m of [fx.byType, fx.byTheme, fx.byLevel, fx.byStandard]) {
      for (const arr of m.values()) arr.sort((a, b) => (a.slug < b.slug ? -1 : 1));
    }
  }
  _facets[locale] = fx;
  return fx;
}

/** The pages at Google positions 4-10 first, the rest in its own order: every list below is cut to a maximum. */
function priorityFirst(locale: string, list: Landing[]): Landing[] {
  const p = prioritySlugs(locale);
  return p.size ? [...list.filter((l) => p.has(l.slug)), ...list.filter((l) => !p.has(l.slug))] : list;
}
export function getLandingsByType(locale: string, type: string): Landing[] {
  return priorityFirst(locale, facets(locale).byType.get(type) || []);
}
export function getLandingsByTheme(locale: string, theme: string): Landing[] {
  return priorityFirst(locale, facets(locale).byTheme.get(theme) || []);
}
export function getLandingsByLevel(locale: string, level: string): Landing[] {
  return priorityFirst(locale, facets(locale).byLevel.get(level) || []);
}
/** The variants of the merged series of a type: its topic page is the one page for search and lists them for visitors. */
export function getMergedLandingsByType(locale: string, type: string): Landing[] {
  return getAllLandings(locale).filter((l) => l.coordinate.type === type && isMergedLanding(locale, l)).sort((a, b) => (a.slug < b.slug ? -1 : 1));
}
/** Landings carrying a CCSS code (exact match, e.g. "K.MD.B.3"). Readiness landings carry none. */
export function getLandingsByStandard(locale: string, code: string): Landing[] {
  return priorityFirst(locale, facets(locale).byStandard.get(code) || []);
}

/**
 * Landings matching a 2-axis topic COORDINATE (theme×level, theme×type, level×type, or a subject's
 * exercise-types × level), for the crawl-friendly "More worksheets" link block on the 2-segment
 * /topic/ pages (Tier-3 crawl-channeling 2026-07-21 — the highest-crawl surface links ~2 landings
 * while thousands exist; this feeds that crawl stream into the landings).
 *
 * Composes the pre-built slug-sorted facet maps, so output is deterministic (ISR-stable, no churn,
 * §16.2). Picks the smallest available base facet then filters by the remaining axes.
 */
export function landingsForIntersection(
  locale: string,
  filter: { theme?: string; type?: string; types?: string[]; level?: string },
  cap = 60,
): { slug: string; h1: string }[] {
  const strict = collectIntersectionLandings(locale, filter, cap);
  // The landing program RE-DERIVES level per locale (§22.3): de has no "kindergarten" band
  // (EN-kindergarten → de "vorschule"/"1-klasse"), so a level that doesn't map yields nothing.
  // Theme/type are canonical + reliable — fall back to them so the crawl block still populates.
  if (strict.length > 0 || !filter.level) return strict;
  return collectIntersectionLandings(locale, { ...filter, level: undefined }, cap);
}

function collectIntersectionLandings(
  locale: string,
  filter: { theme?: string; type?: string; types?: string[]; level?: string },
  cap: number,
): { slug: string; h1: string }[] {
  const fx = facets(locale);
  const typeSet =
    filter.types && filter.types.length ? new Set(filter.types) : filter.type ? new Set([filter.type]) : null;

  let base: Landing[];
  if (filter.theme) {
    base = fx.byTheme.get(filter.theme) || [];
  } else if (typeSet) {
    const seen = new Set<string>();
    base = [];
    for (const t of typeSet) for (const l of fx.byType.get(t) || []) {
      if (!seen.has(l.slug)) { seen.add(l.slug); base.push(l); }
    }
    base.sort((a, b) => (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0));
  } else if (filter.level) {
    base = fx.byLevel.get(filter.level) || [];
  } else {
    return [];
  }

  const out: { slug: string; h1: string }[] = [];
  for (const l of priorityFirst(locale, base)) {
    const c = l.coordinate;
    if (!c) continue;
    if (filter.level && c.level !== filter.level) continue;
    if (filter.theme && c.theme !== filter.theme) continue;
    if (typeSet && !typeSet.has(c.type)) continue;
    out.push({ slug: l.slug, h1: l.h1 });
    if (out.length >= cap) break;
  }
  return out;
}

/**
 * Deterministic landing↔landing link mesh ("More worksheets" module).
 * Selection is a stable neighbor-window around the current landing inside
 * slug-sorted facet lists (NO randomness — links must not churn across ISR
 * revalidations, §16.2 ISR-cache-preserving discipline):
 *   - up to 6 same-type (prefer same-level) other-theme landings
 *   - up to 8 same-theme other-type landings
 *   - up to 4 same-level other-type/theme landings, after up to 4 same-level pages that stand at Google positions 4-10
 *     (2026-12-24; closest first: same type, strand or theme; rotated by the page's slug so the links spread)
 * Every landing therefore both emits and receives ~18 sibling links (Lever B,
 * 2026-07-22 — densified from ~8-10 to turn each leaf into a mini-hub so crawl
 * propagates laterally across the landing tier the way it does across the topic
 * tier), de-orphaning the landing tier independently of the topic hubs.
 */
export interface MeshGroups {
  sameType: Landing[];
  sameTheme: Landing[];
  sameLevel: Landing[];
}
function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}
/** Up to `take` pages of `pool` that stand at Google positions 4-10: the closest to this page first, rotated by its slug. */
function priorityPicks(locale: string, pool: Landing[], self: Landing, take: number, exclude: Set<string>): Landing[] {
  const p = prioritySlugs(locale);
  const c = self.coordinate;
  const cand = pool.filter((l) => p.has(l.slug) && !exclude.has(l.slug));
  const near = (l: Landing) => l.coordinate.type === c.type || (!!self.strand && l.strand === self.strand) || (!!c.theme && l.coordinate.theme === c.theme);
  const turn = (a: Landing[]) => { const k = a.length ? hashStr(self.slug) % a.length : 0; return [...a.slice(k), ...a.slice(0, k)]; };
  const out = [...turn(cand.filter(near)), ...turn(cand.filter((l) => !near(l)))].slice(0, take);
  for (const l of out) exclude.add(l.slug);
  return out;
}
function neighborWindow(list: Landing[], self: Landing, take: number, exclude: Set<string>): Landing[] {
  if (take <= 0 || list.length === 0) return [];
  const i = list.findIndex((l) => l.slug === self.slug);
  const out: Landing[] = [];
  // walk outward from the landing's own position (a merged landing is not in the lists: a place of its own by its slug)
  const start = i >= 0 ? i : hashStr(self.slug) % list.length;
  for (let d = 1; d <= list.length && out.length < take; d++) {
    const cand = list[(start + d) % list.length];
    if (cand.slug === self.slug || exclude.has(cand.slug)) continue;
    exclude.add(cand.slug);
    out.push(cand);
  }
  return out;
}
export function getRelatedLandings(locale: string, self: Landing): MeshGroups {
  const fx = facets(locale);
  const exclude = new Set<string>([self.slug]);
  // Mesh must stay WITHIN its tier: a cross-language "Learn English" landing links
  // only to other same-target cross-language landings; a monolingual landing links
  // only to monolingual ones. Otherwise the shared byType/byTheme facets would
  // cross-pollinate (an off-topic German-math link on a Learn-English page, and a
  // diluted cross-language mesh). null target = monolingual.
  const selfTarget = self.coordinate.target || null;
  const sameTier = (l: Landing) => (l.coordinate.target || null) === selfTarget;
  // same type: prefer the same level's slice of the type list, then the rest of the type
  const typeList = (fx.byType.get(self.coordinate.type) || []).filter(sameTier);
  const typeSameLevel = typeList.filter((l) => l.coordinate.level === self.coordinate.level);
  let sameType = neighborWindow(typeSameLevel, self, 6, exclude);
  if (sameType.length < 6) sameType = sameType.concat(neighborWindow(typeList, self, 6 - sameType.length, exclude));
  for (const c of self.carousel || []) exclude.add(c.href); // already linked in the carousel
  const themeList = (fx.byTheme.get(self.coordinate.theme) || []).filter((l) => sameTier(l) && l.coordinate.type !== self.coordinate.type);
  let sameTheme = priorityPicks(locale, themeList, self, 4, exclude);
  sameTheme = sameTheme.concat(neighborWindow(themeList, self, 8 - sameTheme.length, exclude));
  const strengthen = priorityPicks(locale, (fx.byLevel.get(self.coordinate.level) || []).filter(sameTier), self, 4, exclude);
  const sameLevel = strengthen.concat(neighborWindow(
    (fx.byLevel.get(self.coordinate.level) || []).filter(
      (l) => sameTier(l) && l.coordinate.type !== self.coordinate.type && l.coordinate.theme !== self.coordinate.theme,
    ),
    self, 4, exclude,
  ));
  return { sameType, sameTheme, sameLevel };
}

/** Deck-asset URLs (nginx-served; trailing-slash dir; slug-prefixed PDFs). */
export interface DeckAssets {
  deckDir: string; deckHtml: string; thumbnail: string; pdf: string; answerKey: string;
  /** The 1200×630 social composite written at publish time (§17.8.19). */
  ogImage: string;
}
export function deckAssets(locale: string, deckSlug: string): DeckAssets {
  const dir = `${CANONICAL_HOST}/${locale}/decks/${deckSlug}/`;
  return {
    deckDir: dir,
    deckHtml: `${dir}deck.html`,
    thumbnail: `${dir}thumbnail.png`,
    pdf: `${dir}${deckSlug}-printable.pdf`,
    answerKey: `${dir}${deckSlug}-answer-key.pdf`,
    ogImage: `${dir}og-image.png`,
  };
}

/**
 * Canonical deck-card asset URLs derived from the deck's slug+language — the
 * single source of truth for thumbnail / printable-PDF / answer-key links on
 * every browse surface (deck cards, variety strips, homepage tiles, collections).
 *
 * Why this exists (SEO-recovery 2026-06-25): the DB columns pdf_url / answer_key_url
 * / thumbnail_url drifted for ~8.8k non-EN decks — they still carry the LEGACY
 * English-mode filename (e.g. `…-make-whole-…-printable.pdf`) while the deck's slug,
 * on-disk directory, and actual files use the localized mode (`…-complete-…`), so
 * reading the DB column 404s. The on-disk asset tree is ALWAYS coherent with the
 * slug (symlink + `<slug>-printable.pdf` verified present catalog-wide), so deriving
 * the URLs from the slug — exactly as the /worksheets landing route already does —
 * resolves 200 everywhere AND is permanently drift-proof (no surface reads the
 * mutable DB columns again). answerKey stays null-preserving (many decks legitimately
 * have no answer key; the card hides the link when null).
 */
export function canonicalDeckAssets(d: { slug: string; language: string; answerKeyUrl?: string | null }): {
  thumbnailUrl: string;
  pdfUrl: string;
  answerKeyUrl: string | null;
} {
  const a = deckAssets(d.language, d.slug);
  return {
    thumbnailUrl: a.thumbnail,
    pdfUrl: a.pdf,
    answerKeyUrl: d.answerKeyUrl == null ? null : a.answerKey,
  };
}
