/**
 * Curriculum-standards data layer.
 *
 * Sources Common Core State Standards codes from the activity manifests
 * (one activity-manifest entry per (engine × code × theme) combination
 * per CLAUDE.md §20.2). Exposes helpers consumed by the
 * /[locale]/standards/[code]/page.tsx landing route.
 *
 * Per external SEO audit (2026-05-27, third audit): teachers search
 * directly for CC codes (e.g., "K.CC.B.4 worksheets"). The landing page
 * IS the indexable surface for that query. Per CLAUDE.md §20.3 the
 * constraint is "CC code NEVER in slug" for the activity URL — codes
 * still surface in JSON-LD educationalAlignment + teacher chip on the
 * activity page, and now (this commission) in their own dedicated URL
 * path `/[locale]/standards/<code>/`.
 *
 * Code anatomy:
 *   - K.CC.B.4    = grade K, domain CC (Counting & Cardinality), cluster B, item 4
 *   - 2.OA.C.3    = grade 2, domain OA (Operations & Algebraic Thinking), C, 3
 *   - RF.K.2.B    = Reading Foundational, grade K, item 2, sub B
 *
 * The "domain" string is the first 2 dot-segments (K.CC / 2.OA / RF.K)
 * — used for sibling-code grouping ("Related standards in this domain").
 */

import { listAllActivities, ActivityRow } from './activities';
import { buildHreflangAlternates } from './seo/hreflang';
import { isCcss } from './frameworks';
import { codeAnchor, getCurriculumPages } from './curriculum-pages';
import { getUnits, paperHref } from './units';

/**
 * The languages whose standards pages are offered to Google (scripts/seo/seo-rules-gate.js rule 6).
 * Common Core codes are looked up by American teachers, in English. From 4 July to 31 December 2026 the 1,430 pages in
 * the ten other languages brought 26 visitors from a search, the 143 English ones 68. The other languages keep their
 * pages for visitors (links from activities), noindex; their own country's curriculum stands at /<locale>/curriculum.
 */
export const STANDARDS_SEARCH_LOCALES: readonly string[] = ['en'];

/** a code in the order the standards print it: RI.1.5, never 1.RI.5 (two activities carried it the wrong way round until 31 Dec 2026) */
export const officialCode = (code: string) => code.replace(/^([K\d])\.(RL|RI|RF|W|SL|L)\./, '$2.$1.');
export const isStandardForSearch = (locale: string, code: string) =>
  STANDARDS_SEARCH_LOCALES.includes(locale) && officialCode(code) === code;

export interface StandardTeaching {
  /** what children do, our own words (curriculum checklist), else the goals of the lessons */
  texts: string[];
  lessons: { href: string; title: string; unitTitle: string; grade: string }[];
  papers: { href: string; title: string }[];
  /** the line of the checklist that holds this code */
  checklist: { href: string; title: string } | null;
}

/** What the teaching units and the standards checklist of a language hold for a code (or for the parts of it: a, b, c). */
export async function teachingForStandard(locale: string, rawCode: string): Promise<StandardTeaching> {
  const code = officialCode(rawCode).toLowerCase();
  const under = (c?: string | null) => { const x = (c || '').toLowerCase(); return x === code || x.startsWith(`${code}.`); };
  const texts: string[] = [];
  let checklist: StandardTeaching['checklist'] = null;
  for (const p of await getCurriculumPages(locale)) {
    if (p.status !== 'live' || !/^Common Core/.test(p.frameworkShort)) continue;
    for (const g of p.groups) for (const it of g.items) {
      if (!under(it.code) || !it.text) continue;
      if (!texts.includes(it.text)) texts.push(it.text);
      if (!checklist) checklist = { href: `/${locale}/curriculum/${p.slug}#${codeAnchor(it.code)}`, title: p.title };
    }
  }
  const found: { rel: number; unit: Awaited<ReturnType<typeof getUnits>>[number]; lesson: Awaited<ReturnType<typeof getUnits>>[number]['lessons'][number] }[] = [];
  for (const unit of await getUnits(locale)) {
    if (unit.status !== 'live') continue;
    for (const lesson of unit.lessons) {
      const s = (lesson.standards || []).filter((x) => /^Common Core/.test(x.framework) && under(x.code));
      if (s.length) found.push({ rel: s.some((x) => x.rel === 'teaches') ? 0 : 1, unit, lesson });
    }
  }
  /* lessons that teach the standard come first; the ones that lead up to it or practise it again only fill a short list */
  const own = found.filter((f) => f.rel === 0);
  const list = (own.length >= 3 ? own : [...own, ...found.filter((f) => f.rel === 1)]).slice(0, 12);
  if (!texts.length) for (const f of own.slice(0, 2)) if (f.lesson.objective) texts.push(f.lesson.objective);
  const papers = new Map<string, string>();
  for (const f of list) for (const p of f.lesson.paper) {
    const href = paperHref(locale, p.core, p.landing);
    /* only worksheets with a page of their own: a bare copy is not a page to send a teacher to */
    if (href.startsWith(`/${locale}/worksheets/`) && !papers.has(href)) papers.set(href, p.title);
  }
  return {
    texts: texts.slice(0, 4),
    lessons: list.map((f) => ({ href: `/${locale}/units/${f.unit.slug}#lesson-${f.lesson.n}`, title: f.lesson.title, unitTitle: f.unit.title, grade: f.unit.grade })),
    papers: Array.from(papers, ([href, title]) => ({ href, title })),
    checklist,
  };
}

export interface StandardMetadata {
  /** The full CC code, e.g. "K.CC.B.4" — case-sensitive identifier. */
  code: string;
  /** Curriculum framework — "CCSS" for all currently-tagged codes. */
  framework: string;
  /** Grade as authored — "K"/"1"/"2"/"3". */
  grade: string;
  /** Strand display name as authored in the manifest. */
  strand: string;
  /** Domain prefix used for sibling grouping — e.g. "K.CC", "2.OA", "RF.K". */
  domain: string;
  /** Number of distinct activities aligned to this code across all locales. */
  activityCount: number;
}

/**
 * Extract the domain prefix from a CC code.
 * "K.CC.B.4" → "K.CC"  /  "2.OA.C.3" → "2.OA"  /  "RF.K.2.B" → "RF.K"
 */
export function domainForCode(code: string): string {
  const parts = code.split('.');
  return parts.length >= 2 ? parts.slice(0, 2).join('.') : code;
}

/**
 * URL-safe slug form of a CC code. Codes are case-sensitive identifiers
 * with dots and alphanumerics only — RFC 3986 unreserved. We keep the
 * authored case verbatim ("K.CC.B.4" stays uppercase; "RF.K.2.B" stays).
 * Future-proofing: if any locale ever introduces non-ASCII codes (e.g.,
 * BNCC for pt-BR), this helper would localize. None currently.
 */
export function codeUrlSegment(code: string): string {
  return code;
}

let _codesCache: StandardMetadata[] | null = null;

/**
 * List every distinct CC code with metadata + activity count. Cached.
 */
export async function listAllCodes(): Promise<StandardMetadata[]> {
  if (_codesCache) return _codesCache;
  const activities = await listAllActivities();
  const byCode = new Map<string, StandardMetadata>();
  for (const a of activities) {
    /* only Common Core codes get a standards hub (frameworks.ts) */
    if (!isCcss(a.alignment.framework)) continue;
    const existing = byCode.get(a.alignment.code);
    if (existing) {
      existing.activityCount++;
    } else {
      byCode.set(a.alignment.code, {
        code: a.alignment.code,
        framework: a.alignment.framework,
        grade: a.alignment.grade,
        strand: a.alignment.strand,
        domain: domainForCode(a.alignment.code),
        activityCount: 1,
      });
    }
  }
  _codesCache = Array.from(byCode.values()).sort((a, b) =>
    a.code.localeCompare(b.code),
  );
  return _codesCache;
}

/**
 * Look up metadata for a specific code — null if not registered.
 */
export async function getCodeMetadata(
  code: string,
): Promise<StandardMetadata | null> {
  const all = await listAllCodes();
  return all.find((m) => m.code === code) ?? null;
}

/**
 * Activities aligned to a given code, in manifest order.
 */
export async function listActivitiesByCode(
  code: string,
): Promise<ActivityRow[]> {
  const activities = await listAllActivities();
  return activities.filter((a) => a.alignment.code === code);
}

/**
 * Sibling codes in the same domain (e.g. all K.CC.* codes when given K.CC.B.4).
 * Excludes the input code itself. Sorted alphabetically.
 */
export async function relatedCodesInDomain(
  code: string,
): Promise<StandardMetadata[]> {
  const all = await listAllCodes();
  const domain = domainForCode(code);
  return all.filter((m) => m.domain === domain && m.code !== code);
}

/**
 * All distinct domains across registered codes — used by the future
 * /[locale]/standards/ index page to group codes for browse.
 */
export async function listAllDomains(): Promise<string[]> {
  const all = await listAllCodes();
  const set = new Set(all.map((m) => m.domain));
  return Array.from(set).sort();
}

/**
 * Per-locale hreflang alternates map for a standards page. Since the URL
 * segment (`<code>`) is the same across all locales (CCSS codes are
 * universal identifiers, NOT translated), the hreflang map is fully
 * symmetric across the 11 locales.
 */
export function hreflangAlternatesForCode(
  code: string,
  locales: readonly string[],
  baseUrl: string,
): Record<string, string> {
  // hreflang map is the single SoT at @/lib/seo/hreflang. CC codes are
  // universal identifiers (not translated), so every locale gets a URL.
  return buildHreflangAlternates(
    locales,
    (loc) => `${baseUrl}/${loc}/standards/${codeUrlSegment(code)}`,
    baseUrl,
  );
}

/**
 * Sitemap entries — the codes of the languages whose standards pages are for
 * search (STANDARDS_SEARCH_LOCALES). Consumed by sitemap.ts shard 3.
 */
export async function listStandardsSitemapEntries(
  locales: readonly string[],
): Promise<Array<{ locale: string; code: string }>> {
  const all = await listAllCodes();
  const out: Array<{ locale: string; code: string }> = [];
  for (const m of all) {
    for (const loc of locales) if (isStandardForSearch(loc, m.code)) out.push({ locale: loc, code: m.code });
  }
  return out;
}
