import { MetadataRoute } from 'next';
import { STANDARDS_SEARCH_LOCALES } from '@/lib/standards';
import { getHreflangCode } from '@/lib/schema-generator';
import { SUPPORTED_LOCALES, NSR_PENDING_LOCALES } from '@/config/locales';
import { Axis, getAxisSlug, listSubjectKeys, getSubjectSlugStrict } from '@/lib/taxonomy';
import { prisma } from '@/lib/prisma';
import {
  listNonEmptyAxisKeys,
  isMergedTopic,
  topicLastModified,
  listNonEmptyIntersections,
  intersectionLastModified,
  countDecksForSubjectLevel,
} from '@/lib/topic-decks';
import { HUB_GRADE_KEYS, MIN_INDEXABLE_SUBJECT_HUB_DECKS, isSubjectHubAllowed, isOnlineHubAvailable } from '@/lib/subject-hub';
// SEO RESCUE Part 2 W1: only authored (genuinely-unique) 2-axis intersections
// belong in the sitemap; thin generic-template pairs are noindex'd in the route
// and omitted here (single SoT shared with the [secondary] route).
import { intersectionIsAuthored } from '@/lib/seo/intersection-authored';
import { PRICING_PUBLIC } from '@/config/subscription-launch';
import { buildHreflangAlternates } from '@/lib/seo/hreflang';
import { listedUnits, unitSiblings } from '@/lib/units';
import { listedSubPacks, subPackSiblings } from '@/lib/sub-plans';
import { listedCurriculumPages } from '@/lib/curriculum-pages';
import { getSchoolsUi } from '@/lib/schools';
import { CLASS_LINK_LOCALES, classLinksEnabled } from '@/lib/class-links';
import { getAssessmentUi, listedChecks, listedPlacement, listedYearPages, PLACEMENT_LOCALES, YEAR_LOCALES } from '@/lib/assessments';
import { READER_HUB_LOCALES, getReaderHubs, readerHubPaths } from '@/lib/readers';

// ISR revalidation: sitemap revalidates every 30 minutes
export const revalidate = 1800;

// No <lastmod> where we do not know when a page's content changed (2026-11-26).
// This was `new Date(process.env.BUILD_DATE)`: every deploy re-dated ~9,000 URLs
// (topics, activities, tools, units, sub plans, curriculum, assessments, readers)
// to the deploy time with no change to them — 35+ deploys in 14 days, shards 8-9
// dated "today" at 100 %. Google uses lastmod only when it is consistently accurate,
// so the false dates cost the true ones (decks, landings, intersections) their
// weight. Omitted is honest; Next drops the tag when lastModified is undefined.
// Routes with a real content date (intersections, topic hubs) still pass it.
const STATIC_CONTENT_DATE: Date | undefined = undefined;

// Topic-page locales — single source of truth at frontend/config/topic-locales.ts.
// Mirrors the topic route's TOPIC_LOCALES; honesty-discipline filters
// (listNonEmptyAxisKeys / listNonEmptyIntersections) ensure only (axis, key, locale)
// tuples with ≥1 published deck emit URLs, so adding Tier-3+ locales here is safe.
import { TOPIC_ENABLED_LOCALES, TopicEnabledLocale } from '@/config/topic-locales';
const TOPIC_LOCALES = TOPIC_ENABLED_LOCALES;
type TopicLocale = TopicEnabledLocale;
const TOPIC_AXES: Axis[] = ['exercise-type', 'theme', 'educational-level'];

// Axis-pair canonical-order rank per Arc 6c — theme → educational-level →
// exercise-type. Sitemap emits intersection URLs in canonical order only;
// non-canonical orderings 301-redirect at the route handler.
const AXIS_ORDER_RANK: Record<Axis, number> = {
  theme: 1,
  'educational-level': 2,
  'exercise-type': 3,
};

/**
 * Sitemap-index sharding (Arc 6c, 4 shards) — designed against 55K-deck
 * target per scaling-checkpoint baselines. Hash-partitioning of decks via
 * last-char-ASCII-parity of Deck.id; empirically validated 50/50 split
 * across the synthetic 55K dataset (27,544 vs 27,456).
 *
 * ID 0 — decks-a:        deck pages partition A (~28K at 55K)
 * ID 1 — decks-b:        deck pages partition B (~27K at 55K)
 * ID 2 — intersections:  path-based 2-axis intersection pages (~22K at 55K)
 * ID 3 — other:          static pages + locale roots + single-axis topic pages (~1K)
 *
 * Each shard target ~40K URLs leaves headroom against Google's 50K-per-shard
 * cap for catalog growth. Empty-intersection pruning (per §16.6.1) operates
 * inside shard 2 — only URLs with ≥1 published deck emit.
 */
export async function generateSitemaps() {
  // Phase 4 SEO-thumbnail commission: shards 0 + 1 are served by custom route
  // handlers at app/sitemap/0.xml/route.ts + 1.xml/route.ts (Next.js
  // MetadataRoute.Sitemap doesn't support <image:image> entries inline).
  // Omitting ids 0 + 1 here lets the custom static routes own those URLs;
  // app/sitemap.xml/route.ts (the index) still references all five shards.
  //
  // ID 4 — landings: now served by the custom route app/sitemap/4.xml/route.ts
  // (SEO-recovery 2026-06-25 P1: it adds <image:image> entries, which
  // MetadataRoute.Sitemap cannot carry — same precedent as shards 0/1). Omit it
  // here so Next does not also generate /sitemap/4.xml.
  // ID 8 — activities: the 1,113 CC-pinned activity landing pages, split out of
  // shard 3 into a dedicated, submittable + monitorable sitemap (2026-07-22).
  // Rationale: activities were buried in the mixed ~5K-URL shard 3 (activities +
  // tools + topics + roots), which is hard to submit/track in GSC and a weak
  // prioritization signal. A focused shard with a deploy-fresh lastmod lets the
  // operator watch activities coverage on its own GSC row + nudges recrawl.
  // ID 9 — tools + makers: the 802 /<locale>/tools/<slug> landings + 11 hubs,
  // split out of shard 3 on the same rationale as shard 8 (2026-07-31).
  return [
    { id: 2 },
    { id: 3 },
    { id: 8 },
    { id: 9 },
  ];
}

/**
 * Last-char-ASCII-parity hash partition. Used by both shard 0 and shard 1
 * to deterministically split the deck inventory. Cross-language stable
 * (same partition assignment in JS + SQL via `ascii(right(id,1)) % 2`).
 */
function deckPartition(id: string): 0 | 1 {
  return (id.charCodeAt(id.length - 1) % 2) as 0 | 1;
}

export default async function sitemap({ id }: { id: number }): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lessoncraftstudio.com';
  const locales = [...SUPPORTED_LOCALES];

  function allLocaleAlternates(path: string): Record<string, string> {
    const alternates: Record<string, string> = {};
    for (const lang of locales) {
      alternates[getHreflangCode(lang)] = `${baseUrl}/${lang}${path}`;
    }
    alternates['x-default'] = `${baseUrl}/en${path}`;
    return alternates;
  }

  // ====================================================================
  // SHARD 0 + 1 — DECK PAGES (hash-partitioned)
  // ====================================================================
  // Phase 4 SEO-thumbnail commission (2026-05-19): shards 0 + 1 are now
  // served by custom route handlers at app/sitemap/0.xml/route.ts +
  // app/sitemap/1.xml/route.ts. Those routes emit per-URL <image:image>
  // entries with xmlns:image namespace (Google's image sitemap protocol).
  // Next.js 14.2.18's MetadataRoute.Sitemap doesn't support image fields,
  // hence the bypass. This branch returns empty so the auto-generated
  // /sitemap/0.xml + /sitemap/1.xml routes from this sitemap.ts produce
  // no content; the static custom routes take precedence in routing.
  if (id === 0 || id === 1) {
    return [];
  }

  // ====================================================================
  // SHARD 8 — ACTIVITY LANDING PAGES (dedicated; split out of shard 3)
  // ====================================================================
  // One URL per (activity manifest row × locale) — the 1,113 CC-pinned
  // /<locale>/activities/<slug> pages. Manifest-driven (no DB). Kept in its
  // own shard so it is independently submittable + monitorable in GSC.
  if (id === 8) {
    const routes: MetadataRoute.Sitemap = [];
    try {
      const { listActivitySitemapEntries, hreflangAlternatesForRow } = await import('@/lib/activities');
      const acts = await listActivitySitemapEntries();
      for (const a of acts) {
        routes.push({
          url: `${baseUrl}/${a.locale}/activities/${a.slug}`,
          lastModified: STATIC_CONTENT_DATE,
          changeFrequency: 'monthly',
          priority: 0.6,
          alternates: { languages: await hreflangAlternatesForRow(a.row, baseUrl) },
        });
      }
    } catch (err) {
      console.warn('[sitemap] shard 8 (activities) failed; skipping:', (err as Error).message);
    }
    return routes;
  }

  // ====================================================================
  // SHARD 9 — TOOL + MAKER LANDING PAGES (dedicated; split out of shard 3)
  // ====================================================================
  // The /<locale>/tools URL space in one shard: the per-locale hub, the 40
  // manipulative landings (39 in fi — heart-words has no fi slug) and the 33
  // worksheet-maker landings = 802 URLs + 11 hubs. Same rationale as shard 8:
  // these were buried in the mixed ~4K-URL shard 3, so their indexation could
  // not be read on its own GSC row. Content-file driven; no DB IO.
  if (id === 9) {
    const routes: MetadataRoute.Sitemap = [];

    // Manipulatives hub — one URL per locale (11 total). Static metadata lives
    // in frontend/lib/manipulatives.ts; no DB or manifest IO.
    try {
      const { landingHreflangAlternates } = await import('@/lib/manipulatives');
      const toolsAlternates = landingHreflangAlternates(baseUrl);
      for (const loc of TOPIC_LOCALES) {
        routes.push({
          url: `${baseUrl}/${loc}/tools`,
          lastModified: STATIC_CONTENT_DATE,
          changeFrequency: 'monthly',
          priority: 0.5,
          alternates: { languages: toolsAlternates },
        });
      }
    } catch (err) {
      console.warn('[sitemap] tools hub URLs failed; skipping:', (err as Error).message);
    }

    // Per-tool landing pages — /<locale>/tools/<native-slug> (40 tools × 11
    // locales, less the missing fi heart-words = 439). Native-language slugs +
    // hreflang per tool from the tool-content files. No DB IO.
    try {
      const { listToolSitemapEntries, hreflangAlternatesForTool } = await import('@/lib/seo/tool-content');
      const toolEntries = await listToolSitemapEntries();
      const hreflangByTool: Record<string, Record<string, string>> = {};
      for (const { locale, slug, toolKey } of toolEntries) {
        if (!hreflangByTool[toolKey]) {
          hreflangByTool[toolKey] = await hreflangAlternatesForTool(toolKey, baseUrl);
        }
        routes.push({
          url: `${baseUrl}/${locale}/tools/${slug}`,
          lastModified: STATIC_CONTENT_DATE,
          changeFrequency: 'monthly',
          priority: 0.6,
          alternates: { languages: hreflangByTool[toolKey] },
        });
      }
    } catch (err) {
      console.warn('[sitemap] per-tool URLs failed; skipping:', (err as Error).message);
    }

    // Worksheet-maker landing pages — /<locale>/tools/<native-slug> (33 makers ×
    // 11 locales = 363). Same /tools/ URL space + native slugs + hreflang as the
    // manipulatives, sourced from maker-content. No DB IO.
    try {
      const { listMakerSitemapEntries, hreflangAlternatesForMaker } = await import('@/lib/seo/maker-content');
      const makerEntries = await listMakerSitemapEntries();
      const hreflangByMaker: Record<string, Record<string, string>> = {};
      for (const { locale, slug, makerKey } of makerEntries) {
        if (!hreflangByMaker[makerKey]) {
          hreflangByMaker[makerKey] = await hreflangAlternatesForMaker(makerKey, baseUrl);
        }
        routes.push({
          url: `${baseUrl}/${locale}/tools/${slug}`,
          lastModified: STATIC_CONTENT_DATE,
          changeFrequency: 'monthly',
          priority: 0.6,
          alternates: { languages: hreflangByMaker[makerKey] },
        });
      }
    } catch (err) {
      console.warn('[sitemap] per-maker URLs failed; skipping:', (err as Error).message);
    }

    return routes;
  }

  // ====================================================================
  // SHARD 2 — INTERSECTION PAGES (path-based 2-axis)
  // ====================================================================
  if (id === 2) {
    try {
      const routes: MetadataRoute.Sitemap = [];
      // Three canonical-order axis pairs per Arc 6c. theme→level→type.
      const PAIRS: Array<[Axis, Axis]> = [
        ['theme', 'educational-level'],
        ['theme', 'exercise-type'],
        ['educational-level', 'exercise-type'],
      ];

      for (const [axis1, axis2] of PAIRS) {
        // PRECOMPUTE: enumerate non-empty intersections ONCE per (axis1, axis2, sib).
        // listNonEmptyIntersections now returns per-tuple lastModified in the
        // same DB call (single findMany + JS aggregation per locale per pair),
        // so we get sibling-honesty + lastmod accuracy in O(pairs × locales) =
        // 33 queries total. Was previously O(363K+) DB queries via N+1 in the
        // per-intersection sibling-check + per-intersection intersectionLastModified
        // calls; both refactored into the single listNonEmptyIntersections pass.
        const sibIntersectionMap = new Map<string, Map<string, Date | null>>();
        for (const sib of TOPIC_LOCALES) {
          try {
            const sibInts = await listNonEmptyIntersections(axis1, axis2, sib);
            const m = new Map<string, Date | null>();
            for (const p of sibInts) m.set(`${p.key1}|${p.key2}`, p.lastModified);
            sibIntersectionMap.set(sib, m);
          } catch (e) {
            console.warn(`[sitemap] sibling intersection enumeration failed (${axis1}×${axis2}, ${sib}):`, (e as Error).message);
            sibIntersectionMap.set(sib, new Map());
          }
        }

        for (const locale of TOPIC_LOCALES) {
          const ownIntersections = sibIntersectionMap.get(locale);
          if (!ownIntersections || ownIntersections.size === 0) continue;

          for (const [tupleKey, tupleLastMod] of ownIntersections) {
            const [key1, key2] = tupleKey.split('|');
            // W1: emit only authored (unique) intersections; thin pairs are noindex'd.
            if (!(await intersectionIsAuthored(locale, key1, key2))) continue;
            const slug1 = getAxisSlug(axis1, key1, locale);
            const slug2 = getAxisSlug(axis2, key2, locale);
            if (!slug1 || !slug2) continue;

            // Hreflang alternates: O(1) Map lookup per sibling.
            // Next.js-route URLs ship without trailing slash (matches
            // `next.config.js: trailingSlash: false`); deck.html nginx
            // URLs keep their slash in the deck-shard route handlers.
            const alternates: Record<string, string> = {};
            for (const sib of TOPIC_LOCALES) {
              const sibSlug1 = getAxisSlug(axis1, key1, sib);
              const sibSlug2 = getAxisSlug(axis2, key2, sib);
              if (!sibSlug1 || !sibSlug2) continue;
              const sibMap = sibIntersectionMap.get(sib);
              if (!sibMap || !sibMap.has(tupleKey)) continue;
              // W1: never advertise a noindex (unauthored) sibling as an hreflang alternate.
              if (!(await intersectionIsAuthored(sib, key1, key2))) continue;
              alternates[getHreflangCode(sib)] =
                `${baseUrl}/${sib}/topic/${sibSlug1}/${sibSlug2}`;
            }
            const enKey = getHreflangCode('en' as TopicLocale);
            if (alternates[enKey]) alternates['x-default'] = alternates[enKey];

            routes.push({
              url: `${baseUrl}/${locale}/topic/${slug1}/${slug2}`,
              lastModified: tupleLastMod ?? STATIC_CONTENT_DATE,
              changeFrequency: 'weekly',
              priority: 0.4,
              alternates: { languages: alternates },
            });
          }
        }
      }

      return routes;
    } catch (err) {
      console.warn('[sitemap] shard 2 (intersections) DB unreachable; emitting empty:', (err as Error).message);
      return [];
    }
  }

  // ====================================================================
  // SHARD 3 — STATIC PAGES + LOCALE ROOTS + SINGLE-AXIS TOPIC PAGES
  // ====================================================================
  if (id === 3) {
    const staticPages = [
      { path: '', priority: 1.0, changeFreq: 'daily' as const },
      // /worksheets hub — the catalog hub + landing browser (Gate-1 browse
      // layer); renders for all 11 locales (type tiles even pre-landings).
      { path: '/worksheets', priority: 0.7, changeFreq: 'weekly' as const },
      // /worksheet-makers hub — the worksheet-generator category hub (11 locales,
      // index,follow, internally linked). The makers are the #1 historic organic
      // source; the hub was sitemap-orphaned (SEO-recovery 2026-06-25 P0).
      { path: '/worksheet-makers', priority: 0.7, changeFreq: 'weekly' as const },
      // /standards hub — the index for the 1,562 per-code pages. Added 2026-07-31:
      // the per-code pages existed and were sitemapped, but there was NO index
      // (/en/standards 404'd) and measured inbound links were ~1 sitewide, so the
      // whole class was discoverable-but-unlinked.
      // English only since 2026-12-31 (lib/standards.ts STANDARDS_SEARCH_LOCALES).
      { path: '/standards', priority: 0.6, changeFreq: 'weekly' as const, only: STANDARDS_SEARCH_LOCALES },
      { path: '/terms', priority: 0.3, changeFreq: 'monthly' as const },
      { path: '/privacy', priority: 0.3, changeFreq: 'monthly' as const },
      { path: '/contact', priority: 0.3, changeFreq: 'monthly' as const },
      { path: '/license', priority: 0.3, changeFreq: 'monthly' as const },
      // /pricing enters the sitemap only at the subscription flip (the page is
      // noindex until PRICING_PUBLIC — keeping it out pre-flip avoids a
      // noindex-in-sitemap contradiction).
      ...(PRICING_PUBLIC
        ? [{ path: '/pricing', priority: 0.6, changeFreq: 'monthly' as const }]
        : []),
    ];

    const routes: MetadataRoute.Sitemap = [];
    for (const locale of locales) {
      for (const page of staticPages) {
        const only = 'only' in page ? page.only : null;
        if (only && !only.includes(locale)) continue;
        routes.push({
          url: `${baseUrl}/${locale}${page.path}`,
          lastModified: STATIC_CONTENT_DATE,
          changeFrequency: page.changeFreq,
          priority: page.priority,
          ...(only ? {} : { alternates: { languages: allLocaleAlternates(page.path) } }),
        });
      }
    }

    // UNITS (Daily Teaching System, Part 4.4): the hub, every LIVE unit and every LIVE year plan of a language.
    // DB-free: read from content/units/units.<loc>.json through lib/units.ts, the file the routes render from, so a
    // page is here exactly when it is indexable there (a pilot unit is noindex and never listed). hreflang mirrors
    // the routes: the hub between the languages whose hub is live, a unit between its live siblings, a year plan
    // none (each country orders its own units).
    try {
      const liveHubs: string[] = [];
      for (const locale of locales) if ((await listedUnits(locale)).live) liveHubs.push(locale);
      const hubAlternates = liveHubs.length > 1 ? buildHreflangAlternates(liveHubs, (l) => `${baseUrl}/${l}/units`, baseUrl) : undefined;
      for (const locale of liveHubs) {
        const listed = await listedUnits(locale);
        routes.push({ url: `${baseUrl}/${locale}/units`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.7, ...(hubAlternates ? { alternates: { languages: hubAlternates } } : {}) });
        for (const plan of listed.plans) routes.push({ url: `${baseUrl}/${locale}/units/${plan.slug}`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.6 });
        for (const unit of listed.units) {
          const siblings = await unitSiblings(unit.id, locales);
          const languages = Object.keys(siblings).length > 1 ? buildHreflangAlternates(Object.keys(siblings), (l) => `${baseUrl}/${l}/units/${siblings[l]}`, baseUrl) : undefined;
          routes.push({ url: `${baseUrl}/${locale}/units/${unit.slug}`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.6, ...(languages ? { alternates: { languages } } : {}) });
        }
      }
    } catch (err) {
      console.warn('[sitemap] unit URLs failed; skipping:', (err as Error).message);
    }

    // SUB PLANS (Daily Teaching System, Part 5): the hub and every LIVE pack of a language, read from
    // content/sub-plans/packs.<loc>.json through lib/sub-plans.ts, the file the routes render from (a pilot pack is
    // noindex and never listed). hreflang mirrors the routes: the hub between the languages whose hub is live, a
    // pack between its live siblings.
    try {
      const liveSubHubs: string[] = [];
      for (const locale of locales) if ((await listedSubPacks(locale)).live) liveSubHubs.push(locale);
      const subHubAlternates = liveSubHubs.length > 1 ? buildHreflangAlternates(liveSubHubs, (l) => `${baseUrl}/${l}/sub-plans`, baseUrl) : undefined;
      for (const locale of liveSubHubs) {
        const listed = await listedSubPacks(locale);
        routes.push({ url: `${baseUrl}/${locale}/sub-plans`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.7, ...(subHubAlternates ? { alternates: { languages: subHubAlternates } } : {}) });
        for (const pack of listed.packs) {
          const siblings = await subPackSiblings(pack.id, locales);
          const languages = Object.keys(siblings).length > 1 ? buildHreflangAlternates(Object.keys(siblings), (l) => `${baseUrl}/${l}/sub-plans/${siblings[l]}`, baseUrl) : undefined;
          routes.push({ url: `${baseUrl}/${locale}/sub-plans/${pack.slug}`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.6, ...(languages ? { alternates: { languages } } : {}) });
        }
      }
    } catch (err) {
      console.warn('[sitemap] sub plan URLs failed; skipping:', (err as Error).message);
    }

    // CURRICULUM PAGES (Daily Teaching System, Part 6): the hub and every LIVE page of a language, read from
    // content/curriculum-pages/pages.<loc>.json through lib/curriculum-pages.ts (a pilot page is noindex and never
    // listed). The hub declares hreflang between the languages whose hub is live; a page of a country's own
    // framework has no counterpart in another language.
    try {
      const liveCurriculumHubs: string[] = [];
      for (const locale of locales) if ((await listedCurriculumPages(locale)).live) liveCurriculumHubs.push(locale);
      const curriculumHubAlternates = liveCurriculumHubs.length > 1 ? buildHreflangAlternates(liveCurriculumHubs, (l) => `${baseUrl}/${l}/curriculum`, baseUrl) : undefined;
      for (const locale of liveCurriculumHubs) {
        const listed = await listedCurriculumPages(locale);
        routes.push({ url: `${baseUrl}/${locale}/curriculum`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.7, ...(curriculumHubAlternates ? { alternates: { languages: curriculumHubAlternates } } : {}) });
        for (const page of listed.pages) routes.push({ url: `${baseUrl}/${locale}/curriculum/${page.slug}`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.6 });
      }
    } catch (err) {
      console.warn('[sitemap] curriculum URLs failed; skipping:', (err as Error).message);
    }

    // CLASS LINKS (Daily Teaching System, Part 9): the public page of class links, in all eleven languages, only while the
    // feature is switched on (the page answers 404 otherwise; lib/class-links.ts).
    if (classLinksEnabled()) {
      const classLinksAlternates = buildHreflangAlternates(CLASS_LINK_LOCALES, (l) => `${baseUrl}/${l}/class-links`, baseUrl);
      for (const locale of CLASS_LINK_LOCALES) routes.push({ url: `${baseUrl}/${locale}/class-links`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'monthly', priority: 0.6, alternates: { languages: classLinksAlternates } });
    }

    // THE "FOR SCHOOLS" PAGE (Daily Teaching System, Part 6): one page per language that has the strings and whose
    // status is live (content/schools/ui.<loc>.json through lib/schools.ts).
    try {
      const liveSchools: string[] = [];
      for (const locale of locales) { const ui = await getSchoolsUi(locale); if (ui && ui.status === 'live') liveSchools.push(locale); }
      const schoolsAlternates = liveSchools.length > 1 ? buildHreflangAlternates(liveSchools, (l) => `${baseUrl}/${l}/schools`, baseUrl) : undefined;
      for (const locale of liveSchools) routes.push({ url: `${baseUrl}/${locale}/schools`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'monthly', priority: 0.5, ...(schoolsAlternates ? { alternates: { languages: schoolsAlternates } } : {}) });
    } catch (err) {
      console.warn('[sitemap] schools URLs failed; skipping:', (err as Error).message);
    }

    // The assessments hub (Daily Teaching System, Part 7.4): /<locale>/assessments for a language that has live unit
    // checks and the strings of the hub (content/assessments through lib/assessments.ts, the files the route renders from).
    try {
      const liveAssessmentHubs: string[] = [];
      for (const locale of TOPIC_ENABLED_LOCALES) if ((await listedChecks(locale)).length && (await getAssessmentUi(locale))?.hubTitle) liveAssessmentHubs.push(locale);
      const assessmentAlternates = liveAssessmentHubs.length > 1 ? buildHreflangAlternates(liveAssessmentHubs, (l) => `${baseUrl}/${l}/assessments`, baseUrl) : undefined;
      for (const locale of liveAssessmentHubs) routes.push({ url: `${baseUrl}/${locale}/assessments`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.6, ...(assessmentAlternates ? { alternates: { languages: assessmentAlternates } } : {}) });
    } catch (err) {
      console.warn('[sitemap] assessments URLs failed; skipping:', (err as Error).message);
    }

    // The checks of the year (Daily Teaching System, Part 7.7, Stage C-2): /<locale>/assessments/<slug>, one page per grade
    // and subject that has a live check of the year (content/assessments/year.<loc>.json through lib/assessments.ts, the
    // file the route renders from). English only: hreflang en + x-default.
    try {
      for (const locale of YEAR_LOCALES) {
        for (const p of await listedYearPages(locale)) {
          const languages = buildHreflangAlternates([locale], (l) => `${baseUrl}/${l}/assessments/${p.slug}`, baseUrl);
          routes.push({ url: `${baseUrl}/${locale}/assessments/${p.slug}`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'monthly', priority: 0.6, alternates: { languages } });
        }
      }
    } catch (err) {
      console.warn('[sitemap] checks-of-the-year URLs failed; skipping:', (err as Error).message);
    }

    // The placement checks (Daily Teaching System, Part 7.8, Stage C-3): /<locale>/assessments/placement/<slug>, one page per
    // live placement check (content/assessments/placement.<loc>.json through lib/assessments.ts). English only.
    try {
      for (const locale of PLACEMENT_LOCALES) {
        for (const c of await listedPlacement(locale)) {
          const languages = buildHreflangAlternates([locale], (l) => `${baseUrl}/${l}/assessments/placement/${c.slug}`, baseUrl);
          routes.push({ url: `${baseUrl}/${locale}/assessments/placement/${c.slug}`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'monthly', priority: 0.6, alternates: { languages } });
        }
      }
    } catch (err) {
      console.warn('[sitemap] placement URLs failed; skipping:', (err as Error).message);
    }

    // The reader hubs (Daily Teaching System, Part 8.2): /<locale>/readers and every set or level that has a page of
    // its own (content/readers/hubs.<loc>.json through lib/readers.ts, the file the routes render from). The single
    // books are noindex deck pages and stand in no sitemap. hreflang as on the pages: the languages that have hubs,
    // x-default only with English.
    try {
      const readerHubs: { locale: string; paths: string[] }[] = [];
      for (const locale of READER_HUB_LOCALES) { const hubs = await getReaderHubs(locale); if (hubs) readerHubs.push({ locale, paths: readerHubPaths(hubs) }); }
      for (const { locale, paths } of readerHubs) {
        for (const p of paths) {
          const languages = buildHreflangAlternates(readerHubs.filter((h) => h.paths.includes(p)).map((h) => h.locale), (l) => `${baseUrl}/${l}/${p}`, baseUrl);
          routes.push({ url: `${baseUrl}/${locale}/${p}`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'weekly', priority: p === 'readers' ? 0.7 : 0.6, alternates: { languages } });
        }
      }
    } catch (err) {
      console.warn('[sitemap] reader hub URLs failed; skipping:', (err as Error).message);
    }

    // Single-axis topic destination pages (preserved from prior shard 0
    // structure pre-Arc-6c; moved here to free shard 0 for deck pages).
    try {
      const nonEmptyByAxisLocale = new Map<string, Set<string>>();
      for (const axis of TOPIC_AXES) {
        for (const locale of TOPIC_LOCALES) {
          const keys = (await listNonEmptyAxisKeys(axis, locale)).filter((k) => !isMergedTopic(axis, k, locale));
          nonEmptyByAxisLocale.set(`${axis}::${locale}`, new Set(keys));
        }
      }

      for (const axis of TOPIC_AXES) {
        const axisSiblingMap = new Map<string, TopicLocale[]>();
        for (const locale of TOPIC_LOCALES) {
          const keys = nonEmptyByAxisLocale.get(`${axis}::${locale}`) ?? new Set<string>();
          for (const axisKey of keys) {
            const arr = axisSiblingMap.get(axisKey) ?? [];
            arr.push(locale);
            axisSiblingMap.set(axisKey, arr);
          }
        }

        for (const [axisKey, siblingLocales] of axisSiblingMap.entries()) {
          for (const locale of siblingLocales) {
            const slug = getAxisSlug(axis, axisKey, locale);
            if (!slug) continue;

            const alternates: Record<string, string> = {};
            for (const sib of siblingLocales) {
              const sibSlug = getAxisSlug(axis, axisKey, sib);
              if (sibSlug) alternates[getHreflangCode(sib)] = `${baseUrl}/${sib}/topic/${sibSlug}`;
            }
            // x-default only when an English sibling exists — same rule as
            // buildHreflangAlternates. The old `siblingLocales[0]` fallback
            // declared an arbitrary locale as the worldwide default.
            const enSlug = getAxisSlug(axis, axisKey, 'en');
            if (siblingLocales.includes('en') && enSlug) {
              alternates['x-default'] = `${baseUrl}/en/topic/${enSlug}`;
            }

            const lastMod = await topicLastModified(axis, axisKey, locale);

            routes.push({
              url: `${baseUrl}/${locale}/topic/${slug}`,
              lastModified: lastMod ?? STATIC_CONTENT_DATE,
              changeFrequency: 'weekly',
              priority: 0.5,
              alternates: { languages: alternates },
            });
          }
        }
      }
    } catch (err) {
      console.warn('[sitemap] shard 3 (topic) DB unreachable; skipping topic URLs:', (err as Error).message);
    }

    // Subject×grade hub pages (/[locale]/topic/<subject>/<grade>) — indexable
    // aggregate hubs matching Fach×Klasse search intent. Count-gated on
    // MIN_INDEXABLE_SUBJECT_HUB_DECKS; hreflang spans locales that define the
    // subject AND clear the floor. Priority 0.6 (above single-axis 0.5 — these
    // are the demand-aligned money hubs).
    try {
      for (const subjectKey of listSubjectKeys()) {
        for (const levelKey of HUB_GRADE_KEYS) {
          const sibs: TopicLocale[] = [];
          for (const loc of TOPIC_LOCALES) {
            if (!isSubjectHubAllowed(loc, subjectKey, levelKey)) continue;
            const subjSlug = getSubjectSlugStrict(subjectKey, loc);
            const gradeSlug = getAxisSlug('educational-level', levelKey, loc);
            if (!subjSlug || !gradeSlug) continue;
            const c = await countDecksForSubjectLevel(subjectKey, levelKey, loc);
            if (c >= MIN_INDEXABLE_SUBJECT_HUB_DECKS) sibs.push(loc);
          }
          if (sibs.length === 0) continue;

          const alternates: Record<string, string> = {};
          for (const sib of sibs) {
            const ss = getSubjectSlugStrict(subjectKey, sib);
            const gs = getAxisSlug('educational-level', levelKey, sib);
            if (ss && gs) alternates[getHreflangCode(sib)] = `${baseUrl}/${sib}/topic/${ss}/${gs}`;
          }
          if (sibs.includes('en')) {
            const ess = getSubjectSlugStrict(subjectKey, 'en');
            const egs = getAxisSlug('educational-level', levelKey, 'en');
            if (ess && egs) alternates['x-default'] = `${baseUrl}/en/topic/${ess}/${egs}`;
          }

          for (const loc of sibs) {
            const ss = getSubjectSlugStrict(subjectKey, loc);
            const gs = getAxisSlug('educational-level', levelKey, loc);
            if (!ss || !gs) continue;
            routes.push({
              url: `${baseUrl}/${loc}/topic/${ss}/${gs}`,
              lastModified: STATIC_CONTENT_DATE,
              changeFrequency: 'weekly',
              priority: 0.6,
              alternates: { languages: alternates },
            });
          }

          // Online-exercise hub variant (Unit 4) — only locales with online copy.
          // … and only where enough of the pages PLAY on screen (the online hub's own count and floor)
          const onlineSibs: TopicLocale[] = [];
          for (const loc of sibs) {
            if (!isOnlineHubAvailable(loc, subjectKey)) continue;
            if ((await countDecksForSubjectLevel(subjectKey, levelKey, loc, { playable: true })) >= MIN_INDEXABLE_SUBJECT_HUB_DECKS) onlineSibs.push(loc);
          }
          if (onlineSibs.length > 0) {
            const onlineAlternates: Record<string, string> = {};
            for (const sib of onlineSibs) {
              const ss = getSubjectSlugStrict(subjectKey, sib);
              const gs = getAxisSlug('educational-level', levelKey, sib);
              if (ss && gs) onlineAlternates[getHreflangCode(sib)] = `${baseUrl}/${sib}/topic/${ss}/${gs}/online`;
            }
            if (onlineSibs.includes('en')) {
              const ess = getSubjectSlugStrict(subjectKey, 'en');
              const egs = getAxisSlug('educational-level', levelKey, 'en');
              if (ess && egs) onlineAlternates['x-default'] = `${baseUrl}/en/topic/${ess}/${egs}/online`;
            }
            for (const loc of onlineSibs) {
              const ss = getSubjectSlugStrict(subjectKey, loc);
              const gs = getAxisSlug('educational-level', levelKey, loc);
              if (!ss || !gs) continue;
              routes.push({
                url: `${baseUrl}/${loc}/topic/${ss}/${gs}/online`,
                lastModified: STATIC_CONTENT_DATE,
                changeFrequency: 'weekly',
                priority: 0.6,
                alternates: { languages: onlineAlternates },
              });
            }
          }
        }
      }
    } catch (err) {
      console.warn('[sitemap] shard 3 (subject×grade) skipped:', (err as Error).message);
    }

    // NOTE: CC-pinned activity landing pages moved to their own dedicated shard
    // (id 8, above) on 2026-07-22 — submittable + monitorable in GSC on their
    // own row, and NOT duplicated across shards. Do not re-add them here.

    // Curriculum-standards landing pages — one URL per (CC code × locale).
    // Per external SEO audit (2026-05-27): teachers search for codes
    // directly. Each code has a dedicated /[locale]/standards/<code>/
    // page (e.g. /en/standards/K.CC.B.4). English only since 2026-12-31
    // (lib/standards.ts STANDARDS_SEARCH_LOCALES), so no hreflang.
    try {
      const { listStandardsSitemapEntries } = await import('@/lib/standards');
      const standards = await listStandardsSitemapEntries(TOPIC_LOCALES);
      for (const s of standards) {
        routes.push({
          url: `${baseUrl}/${s.locale}/standards/${s.code}`,
          lastModified: STATIC_CONTENT_DATE,
          changeFrequency: 'monthly',
          priority: 0.6,
        });
      }
    } catch (err) {
      console.warn(
        '[sitemap] standards URLs failed; skipping:',
        (err as Error).message,
      );
    }

    // NOTE: the /<locale>/tools hub + the per-tool and per-maker landings used to
    // live here. They moved to their own shard 9 (2026-07-31) so this segment's
    // indexation is readable on its own GSC row — same treatment activities got
    // in shard 8. Do not re-add them here; that would double-list 802 URLs.

    // Activities + Topics index landings — one URL per locale (11 + 11 = 22).
    // Same hreflang shape: all 11 sibling locales + x-default.
    // Next.js-route paths are no-trailing-slash per `next.config.js:
    // trailingSlash: false`. The helper appends the static basePath
    // (e.g. '/activities') after the locale segment without an additional
    // trailing slash.
    const buildLocaleAlternates = (basePath: string): Record<string, string> => {
      const out: Record<string, string> = {};
      for (const loc of TOPIC_LOCALES) out[loc] = `${baseUrl}/${loc}${basePath}`;
      out['x-default'] = `${baseUrl}/en${basePath}`;
      return out;
    };

    for (const loc of TOPIC_LOCALES) {
      routes.push({
        url: `${baseUrl}/${loc}/activities`,
        lastModified: STATIC_CONTENT_DATE,
        changeFrequency: 'monthly',
        priority: 0.5,
        alternates: { languages: buildLocaleAlternates('/activities') },
      });
      routes.push({
        url: `${baseUrl}/${loc}/topic`,
        lastModified: STATIC_CONTENT_DATE,
        changeFrequency: 'monthly',
        priority: 0.5,
        alternates: { languages: buildLocaleAlternates('/topic') },
      });
      // /about/ added Phase 6 of the SEO remediation arc; NSR-flagged
      // locales are noindexed via robots in the route handler — exclude
      // them from the sitemap too so we don't request indexing for pages
      // we've told Google not to index. Hreflang alternates in the
      // indexable entries still reference all 11 locales so the cluster
      // stays consistent (and links work).
      //
      // SoT: `@/config/locales: NSR_PENDING_LOCALES`. The same import is
      // consumed by the About page's `generateMetadata()` — one edit
      // there simultaneously restores robots index AND this sitemap
      // entry. Don't redefine the array here or re-filter it — that's
      // a silent fork.
      if (!(NSR_PENDING_LOCALES as readonly string[]).includes(loc)) {
        routes.push({
          url: `${baseUrl}/${loc}/about`,
          lastModified: STATIC_CONTENT_DATE,
          changeFrequency: 'monthly',
          priority: 0.5,
          alternates: { languages: buildLocaleAlternates('/about') },
        });
      }
    }

    // Cross-language "Learn <X>" category pages — the per-target deck-grid
    // page `/<locale>/learn/<target-slug>` (the real content surface) plus the
    // `/<locale>/learn` hub for multi-target locales (single-target locales
    // canonicalize their hub → the one target page, so only the target URL
    // emits for them). DB-driven via fetchCrossLanguageTargets; only
    // (locale, target) pairs with ≥1 published cross-language deck emit
    // (§16.6.1 substrate-honesty). Hreflang siblings = locales that share the
    // SAME target language.
    try {
      const { fetchCrossLanguageTargets } = await import('@/lib/cross-language-decks');
      const { targetLangSlug } = await import('@/lib/target-language');
      const targetsByLocale = new Map<TopicLocale, string[]>();
      for (const loc of TOPIC_LOCALES) {
        try {
          const tg = await fetchCrossLanguageTargets(loc);
          if (tg.length) targetsByLocale.set(loc, tg.map((t) => t.iso));
        } catch { /* per-locale skip */ }
      }
      // iso → locales that offer it (hreflang sibling set per target).
      const isoSiblings = new Map<string, TopicLocale[]>();
      for (const [loc, isos] of targetsByLocale) {
        for (const iso of isos) {
          const arr = isoSiblings.get(iso) ?? [];
          arr.push(loc);
          isoSiblings.set(iso, arr);
        }
      }
      const multiTargetLocales = [...targetsByLocale.entries()]
        .filter(([, isos]) => isos.length > 1)
        .map(([loc]) => loc);
      const hubAlternates: Record<string, string> = {};
      for (const loc of multiTargetLocales) hubAlternates[getHreflangCode(loc)] = `${baseUrl}/${loc}/learn`;
      if (multiTargetLocales.includes('en' as TopicLocale)) hubAlternates['x-default'] = `${baseUrl}/en/learn`;

      for (const [loc, isos] of targetsByLocale) {
        if (isos.length > 1) {
          routes.push({
            url: `${baseUrl}/${loc}/learn`,
            lastModified: STATIC_CONTENT_DATE,
            changeFrequency: 'weekly',
            priority: 0.6,
            alternates: { languages: hubAlternates },
          });
        }
        for (const iso of isos) {
          const slug = targetLangSlug(iso, loc);
          if (!slug) continue;
          const alternates: Record<string, string> = {};
          for (const sib of isoSiblings.get(iso) ?? []) {
            const sibSlug = targetLangSlug(iso, sib);
            if (sibSlug) alternates[getHreflangCode(sib)] = `${baseUrl}/${sib}/learn/${sibSlug}`;
          }
          if ((isoSiblings.get(iso) ?? []).includes('en' as TopicLocale)) {
            const enSlug = targetLangSlug(iso, 'en');
            if (enSlug) alternates['x-default'] = `${baseUrl}/en/learn/${enSlug}`;
          }
          routes.push({
            url: `${baseUrl}/${loc}/learn/${slug}`,
            lastModified: STATIC_CONTENT_DATE,
            changeFrequency: 'weekly',
            priority: 0.6,
            alternates: { languages: alternates },
          });
        }
      }
    } catch (err) {
      console.warn('[sitemap] learn URLs failed; skipping:', (err as Error).message);
    }

    return routes;
  }

  // ====================================================================
  // SHARD 4 — DECK-LANDING PAGES (/[locale]/worksheets/[slug])
  // ====================================================================
  // Gate-1 browse-layer ruling (2026-06-12): the landing tier enters the
  // sitemap as its own shard. DB-FREE — reads the per-locale landing JSON
  // through landing-content.ts (the same SoT the route renders from), so a
  // landing's presence here is exactly its presence on the site (unpublish a
  // landing from the JSON → it drops out of this shard at next revalidate).
  // Hreflang mirrors the landing route's generateMetadata byte-for-byte:
  // siblings matched on (type, mode, theme) via the O(1) coordinate index,
  // alternates built by the same buildHreflangAlternates SoT (pt→pt-BR,
  // x-default→en-or-omitted). Declares only locales where the sibling
  // actually exists (§17.4 hreflang honesty).
  // ID 4 (landings) is served by the custom route app/sitemap/4.xml/route.ts
  // (image-enriched; see generateSitemaps comment above). Not handled here.

  return [];
}
