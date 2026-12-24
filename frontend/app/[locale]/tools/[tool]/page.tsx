import { Metadata } from 'next';
import { displayCode } from '@/lib/frameworks';
import { INDEXABLE_ROBOTS } from '@/lib/seo/robots';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TOPIC_ENABLED_LOCALES, TopicEnabledLocale } from '@/config/topic-locales';
import { getTranslations } from 'next-intl/server';
import { CANONICAL_HOST, canonicalUrl, localePath } from '@/lib/seo/url';
import { buildBreadcrumbSchema, BreadcrumbCrumb } from '@/lib/seo/breadcrumb-schema';
import BreadcrumbTrail from '@/components/breadcrumbs/BreadcrumbTrail';
import { ActivityIframe } from '@/components/activities/ActivityIframe';
import { getUnitUi, lessonWordOf, unitsForTool } from '@/lib/units';
import { LOCALE_NAMES, SupportedLocale } from '@/config/locales';
import {
  TOOL_KEYS,
  TOOL_MINI_URL,
  TOOL_ACTIVITY_PREFIX,
  TOOL_WORKSHEET_TYPES,
  getToolContent,
  resolveToolSlug,
  listToolSitemapEntries,
  hreflangAlternatesForTool,
  existingToolLocales,
  ToolKey,
} from '@/lib/seo/tool-content';
import { listAllActivities } from '@/lib/activities';
import { getHreflangCode } from '@/lib/seo/hreflang';
import { ogLocaleMap } from '@/lib/schema-generator';
import {
  resolveMakerSlug,
  getMakerContent,
  listMakerSitemapEntries,
  hreflangAlternatesForMaker,
  existingMakerLocales,
} from '@/lib/seo/maker-content';
import MakerLanding from '@/components/makers/MakerLanding';
import { smartMaker } from '@/lib/makers/smart-link';
import { makerInLocale, ogUrl } from '@/lib/makers/landings';
import TopicLandingLinks from '@/components/topic/TopicLandingLinks';
import { getLandingsByStandard, getLandingsByType } from '@/lib/seo/landing-content';

/**
 * Per-tool landing page — /<locale>/tools/<native-slug>/
 *
 * Dedicated indexable surface for each free-play manipulative (ten-frame,
 * number-line, ruler). The tool itself is a JS-only mini-tool shell with no
 * SEO; this SSR page describes it (crawlable body + LearningResource JSON-LD
 * + link mesh) and embeds the live tool via ActivityIframe. Mirrors the
 * activity-detail page shipped in the activity-SEO arc.
 */
export const revalidate = 3600;

const BASE_URL = CANONICAL_HOST;

// Bump in lockstep with the activity page's wrapper version when a mini-tool
// wrapper changes (§A.13.42). Tools read only ?lang / ?embed / ?v.
const TOOL_WRAPPER_VERSION = '8.04';

interface PageParams {
  locale: string;
  tool: string;
}

function isTopicLocale(l: string): l is TopicEnabledLocale {
  return (TOPIC_ENABLED_LOCALES as readonly string[]).includes(l);
}

export async function generateStaticParams(): Promise<PageParams[]> {
  try {
    const toolEntries = await listToolSitemapEntries();
    const makerEntries = await listMakerSitemapEntries();
    return [
      ...toolEntries.map(({ locale, slug }) => ({ locale, tool: slug })),
      ...makerEntries.map(({ locale, slug }) => ({ locale, tool: slug })),
    ];
  } catch (err) {
    console.warn('[tools/[tool]] generateStaticParams failed:', (err as Error).message);
    return [];
  }
}

/** Maker metadata branch — mirrors the tool metadata but uses maker-content. */
async function makerMetadata(locale: string, slug: string): Promise<Metadata | null> {
  const makerKey = await resolveMakerSlug(slug, locale);
  if (!makerKey) return null;
  const content = await getMakerContent(locale, makerKey);
  if (!content) return null;
  const canonical = canonicalUrl(localePath(locale, 'tools', slug));
  const otherLocales = (await existingMakerLocales(makerKey)).filter((l) => l !== locale);
  const newId = smartMaker(makerKey);
  const newMakerOg = newId && makerInLocale(newId, locale) ? `${CANONICAL_HOST}${ogUrl(newId, locale)}` : null;
  return {
    title: { absolute: content.metaTitle },
    description: content.metaDescription,
    alternates: {
      canonical,
      languages: await hreflangAlternatesForMaker(makerKey, BASE_URL),
    },
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url: canonical,
      siteName: 'LessonCraftStudio',
      locale: ogLocaleMap[locale] || locale,
      alternateLocale: otherLocales.map((l) => ogLocaleMap[l] || l),
      type: 'article',
      images: [
        {
          url: newMakerOg ?? `${CANONICAL_HOST}/og-homepage.png`,
          width: 1200,
          height: 630,
          type: newMakerOg ? 'image/jpeg' : 'image/png',
          alt: 'LessonCraftStudio — free worksheet makers in 11 languages',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.metaTitle,
      description: content.metaDescription,
      images: [{ url: `${CANONICAL_HOST}/og-homepage.png`, alt: 'LessonCraftStudio — free worksheet makers in 11 languages' }],
    },
    robots: INDEXABLE_ROBOTS,
  };
}

export async function generateMetadata({ params }: { params: PageParams }): Promise<Metadata> {
  if (!isTopicLocale(params.locale)) return {};
  const toolKey = await resolveToolSlug(params.tool, params.locale);
  if (!toolKey) return (await makerMetadata(params.locale, params.tool)) ?? {};
  const content = await getToolContent(params.locale, toolKey);
  if (!content) return {};
  const canonical = canonicalUrl(localePath(params.locale, 'tools', params.tool));
  const otherLocales = (await existingToolLocales(toolKey)).filter((l) => l !== params.locale);
  return {
    // metaTitle already carries "| LessonCraftStudio"; use absolute to bypass
    // the root layout's `%s · LessonCraftStudio` template (no double-brand). R11a.
    title: { absolute: content.metaTitle },
    description: content.metaDescription,
    alternates: {
      canonical,
      languages: await hreflangAlternatesForTool(toolKey, BASE_URL),
    },
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url: canonical,
      siteName: 'LessonCraftStudio',
      // og:locale / og:locale:alternate kept consistent with the hreflang set:
      // existingToolLocales is the same honest-filtered slug-presence set that
      // hreflangAlternatesForTool emits, mapped to OG locale codes.
      locale: ogLocaleMap[params.locale] || params.locale,
      alternateLocale: otherLocales.map((l) => ogLocaleMap[l] || l),
      type: 'article',
      images: [
        {
          url: `${CANONICAL_HOST}/og-homepage.png`,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: 'LessonCraftStudio — K-3 worksheets in 11 languages',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.metaTitle,
      description: content.metaDescription,
      images: [{ url: `${CANONICAL_HOST}/og-homepage.png`, alt: 'LessonCraftStudio — K-3 worksheets in 11 languages' }],
    },
    robots: INDEXABLE_ROBOTS,
  };
}

function jsonLdFor(content: { name: string; metaDescription: string; toolKey: ToolKey }, locale: string, slug: string): string {
  const canonical = canonicalUrl(localePath(locale, 'tools', slug));
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: content.name,
    description: content.metaDescription,
    inLanguage: locale,
    learningResourceType: 'Manipulative',
    educationalUse: 'interactive manipulative',
    typicalAgeRange: '5-9',
    isAccessibleForFree: true,
    image: `${CANONICAL_HOST}/og-homepage.png`,
    audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
    creator: { '@type': 'Organization', name: 'LessonCraftStudio', url: CANONICAL_HOST },
    url: canonical,
  };
  return JSON.stringify(data);
}

/** Activities that use this tool, in the current locale (self-skips when none). */
async function relatedActivitiesFor(toolKey: ToolKey, locale: string) {
  const all = await listAllActivities();
  const prefix = TOOL_ACTIVITY_PREFIX[toolKey];
  return all
    .filter((a) => typeof a.tool === 'string' && a.tool.startsWith(prefix) && a.slug[locale] && a.page_title[locale])
    .map((a) => ({ id: a.id, title: a.page_title[locale], href: localePath(locale, 'activities', a.slug[locale]), code: displayCode(a.alignment) }));
}

/**
 * Printable worksheets that practise what this tool teaches.
 *
 * Two sources, most-specific first:
 *   1. STANDARDS — the tool's activities (TOOL_ACTIVITY_PREFIX) carry CCSS
 *      codes, and landings are indexed by standard. Exact, but only 2 of the
 *      38 manipulatives have activities, so it covers little on its own.
 *   2. TYPES — the hand-authored TOOL_WORKSHEET_TYPES pairing, which is what
 *      actually gives most tools their links (see its comment for why the
 *      pairing cannot be derived, and why omission is meaningful).
 *
 * Round-robin across each source's buckets so one prolific standard or type
 * can't crowd out the rest — the mix stays representative of the whole tool.
 *
 * Self-skips honestly: a tool with neither source, or whose types have no
 * landings in this locale, renders nothing rather than a forced link. Before
 * this, tool pages linked to no worksheet at all and were crawl dead-ends.
 */
function relatedWorksheetsFor(
  toolKey: ToolKey,
  related: Array<{ code: string }>,
  locale: string,
  cap = 8,
): { slug: string; h1: string }[] {
  const buckets: Array<Array<{ slug: string; h1: string }>> = [
    ...related.map((r) => getLandingsByStandard(locale, r.code)),
    ...(TOOL_WORKSHEET_TYPES[toolKey] ?? []).map((t) => getLandingsByType(locale, t)),
  ];
  const seen = new Set<string>();
  const out: { slug: string; h1: string }[] = [];
  for (let i = 0; out.length < cap; i++) {
    let advanced = false;
    for (const landings of buckets) {
      if (i >= landings.length) continue;
      advanced = true;
      const l = landings[i];
      if (seen.has(l.slug)) continue;
      seen.add(l.slug);
      out.push({ slug: l.slug, h1: l.h1 });
      if (out.length >= cap) break;
    }
    if (!advanced) break;
  }
  return out;
}

export default async function ToolPage({ params }: { params: PageParams }) {
  if (!isTopicLocale(params.locale)) notFound();
  const toolKey = await resolveToolSlug(params.tool, params.locale);
  if (!toolKey) {
    // Not a manipulative — try a worksheet-maker landing (SEO RESCUE Part 1).
    const makerKey = await resolveMakerSlug(params.tool, params.locale);
    if (makerKey) return <MakerLanding locale={params.locale} makerKey={makerKey} slug={params.tool} />;
    notFound();
  }
  const content = await getToolContent(params.locale, toolKey);
  if (!content) notFound();
  // the lessons that use this tool, where the language has units (never lets the page fall)
  const [toolUnits, toolUnitUi] = await Promise.all([unitsForTool(params.locale, toolKey).catch(() => []), getUnitUi(params.locale).catch(() => null)]);

  const iframeSrc =
    `${TOOL_MINI_URL[toolKey]}?v=${TOOL_WRAPPER_VERSION}` +
    `&lang=${encodeURIComponent(params.locale)}&embed=1`;

  const related = await relatedActivitiesFor(toolKey, params.locale);
  const relatedWorksheets = relatedWorksheetsFor(toolKey, related, params.locale);

  // Other locales where this tool has a slug (visible hreflang siblings).
  const otherLangs: Array<{ locale: string; href: string }> = [];
  for (const loc of TOPIC_ENABLED_LOCALES) {
    if (loc === params.locale) continue;
    const c = await getToolContent(loc, toolKey);
    if (c && c.slug) otherLangs.push({ locale: loc, href: `/${loc}/tools/${c.slug}` });
  }

  // BreadcrumbList JSON-LD (R12) — mirrors the visible BreadcrumbTrail
  // (Home › Tools › name).
  const tBreadcrumb = await getTranslations({ locale: params.locale, namespace: 'topicPage.breadcrumb' });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: tBreadcrumb('home'), path: localePath(params.locale) },
    { name: content.labels.toolsBreadcrumb, path: localePath(params.locale, 'tools') },
    { name: content.name, path: localePath(params.locale, 'tools', params.tool) },
  ] as BreadcrumbCrumb[]);

  return (
    <main className="bg-cream-50 pt-4 pb-4 px-4 md:pt-6 md:pb-6 md:px-8 lg:pt-8">
      <article className="mx-auto max-w-3xl">
        <BreadcrumbTrail
          locale={params.locale}
          trail={[
            { href: `/${params.locale}/tools`, label: content.labels.toolsBreadcrumb },
            { label: content.name },
          ]}
        />

        <section
          className="relative overflow-hidden mt-3 md:mt-4 rounded-2xl md:rounded-3xl bg-[#DBE7DF] px-4 pt-5 pb-8 md:px-8 md:pt-7 md:pb-10 shadow-[0_2px_8px_rgba(20,30,28,0.08),_0_28px_64px_rgba(20,30,28,0.12)]"
          aria-label={content.name}
        >
          <header className="relative z-10 mb-4 md:mb-5 text-center">
            <h1 className="font-display font-semibold text-base md:text-lg text-teal-800 leading-tight mb-0.5">
              {content.name}
            </h1>
            <p className="text-xs text-ink-600/70 max-w-2xl mx-auto leading-snug">{content.tagline}</p>
          </header>
          <div className="relative z-10">
            <ActivityIframe src={iframeSrc} title={content.name} toolKey={toolKey} fullScreen={{ href: `${TOOL_MINI_URL[toolKey]}?lang=${encodeURIComponent(params.locale)}`, label: content.labels.openFullScreen }} />
          </div>
          {/* the lessons that open this tool on the projector (Part 11.6): only where a live unit uses it */}
          {toolUnits.length > 0 && toolUnitUi?.partOfTitle && toolUnitUi?.lessonWord ? (
            <div className="relative z-10 mx-auto mt-5 max-w-2xl rounded-r-xl border-l-4 border-teal-700 bg-cream-100 px-5 py-4 text-left" data-tool-lessons="">
              <h2 className="font-display text-lg font-semibold text-ink-900 mb-1">{toolUnitUi.partOfTitle}</h2>
              <ul>
                {toolUnits.slice(0, 3).map((r) => (
                  <li key={r.slug}>
                    <a href={`/${params.locale}/units/${r.slug}#lesson-${r.lesson}`} className="inline-flex min-h-[44px] items-center font-semibold text-teal-700 underline underline-offset-2">{lessonWordOf(toolUnitUi, r.grade).replace('{n}', String(r.lesson))}: {r.lessonTitle}</a>
                    <span className="ml-2 text-ink-700">{r.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>

        {/* Crawlable editorial body — the SEO surface for the tool. */}
        <section className="mx-auto max-w-2xl mt-8 space-y-8 px-1">
          <div>
            <h2 className="font-display text-xl md:text-2xl font-semibold text-ink-900 mb-3">{content.labels.about}</h2>
            {content.about.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-base text-ink-700 leading-relaxed' : 'text-base text-ink-700 leading-relaxed mt-3'}>{p}</p>
            ))}
          </div>

          <div>
            <h2 className="font-display text-xl md:text-2xl font-semibold text-ink-900 mb-3">{content.labels.howToUse}</h2>
            <ul className="list-disc pl-5 space-y-1 text-base text-ink-700 leading-relaxed">
              {content.howToUse.map((it, i) => (<li key={i}>{it}</li>))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl md:text-2xl font-semibold text-ink-900 mb-3">{content.labels.classroomIdeas}</h2>
            <ul className="list-disc pl-5 space-y-1 text-base text-ink-700 leading-relaxed">
              {content.classroomIdeas.map((it, i) => (<li key={i}>{it}</li>))}
            </ul>
          </div>
        </section>

        {/* Link mesh */}
        <div className="mx-auto max-w-2xl px-1 mt-10 space-y-10">
          {related.length > 0 && (
            <section aria-labelledby="tool-related-heading">
              <h2 id="tool-related-heading" className="font-display text-xl md:text-2xl font-semibold text-ink-900 mb-4">
                {content.labels.relatedActivities}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link
                      href={r.href}
                      className="flex items-center gap-2 rounded-2xl bg-cream-50 hover:bg-teal-50 px-4 py-3 text-teal-800 font-medium shadow-sm transition-colors"
                    >
                      <span className="font-mono text-xs text-teal-500">{r.code}</span>
                      <span>{r.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Printable worksheets on the same standards. TopicLandingLinks
              carries its own 11-locale heading, so this needs no new i18n key. */}
          <TopicLandingLinks locale={params.locale} landings={relatedWorksheets} />

          {otherLangs.length > 0 && (
            <section aria-labelledby="tool-langs-heading">
              <h2 id="tool-langs-heading" className="font-display text-xl md:text-2xl font-semibold text-ink-900 mb-3">
                {content.labels.otherLanguages}
              </h2>
              <ul className="flex flex-wrap gap-2">
                {otherLangs.map(({ locale, href }) => (
                  <li key={locale}>
                    <a
                      href={href}
                      hrefLang={getHreflangCode(locale)}
                      className="inline-flex items-center px-3 py-1.5 rounded-full bg-cream-50 hover:bg-teal-50 text-teal-800 text-sm transition-colors"
                    >
                      {LOCALE_NAMES[locale as SupportedLocale] ?? locale}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdFor({ name: content.name, metaDescription: content.metaDescription, toolKey }, params.locale, params.tool) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </article>
    </main>
  );
}
