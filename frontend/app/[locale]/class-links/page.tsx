import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { baloo2, nunito } from '@/lib/fonts/direction-a-wide';
import { PRICING_PUBLIC } from '@/config/subscription-launch';
import { INDEXABLE_ROBOTS } from '@/lib/seo/robots';
import { CANONICAL_HOST, canonicalUrl, localePath } from '@/lib/seo/url';
import { buildHreflangAlternates, getHreflangCode } from '@/lib/seo/hreflang';
import { buildBreadcrumbSchema } from '@/lib/seo/breadcrumb-schema';
import { ogLocaleMap } from '@/lib/schema-generator';
import { TEACHER_STRINGS } from '@/lib/class-results/teacher-strings';
import { CLASS_LINK_LOCALES, classLinksEnabled, classLinksLook, classLinksUi, fillIn, type ClassLinksLook, type ClassLinksShot } from '@/lib/class-links';
import { PLACEMENT_LOCALES } from '@/lib/assessments';
import '@/components/homepage-v10/homepage-v10.css';
import '@/components/class-links/class-links.css';

/**
 * /<locale>/class-links — what a teacher can track with a class link, and how (Daily Teaching System, Part 9; brief
 * 2026-12-13: "Everything should be crystal clear for the user. They shouldn't get confused about what they can track
 * and how can they do it.").
 *
 * Every sentence on it is a fact of the code, checked against docs/daily-teaching-system/legal/FACTS.md and
 * PART-9-DESIGN.md §1, §11, §12: what each kind of page records (store.ts report/cleanReport, ActivityClassMode.tsx, the
 * page-turn reporter), what the teacher sees (teacher-app.ts), what is never stored. The screenshots are the real
 * screens (content/class-links/looks.json). The page exists only while the switch is on, like /class-terms; then it is
 * indexable in all eleven languages and in the sitemap (app/sitemap.ts).
 *
 * force-dynamic: the switch is read per request, and an on-demand static page under this root layout fails in
 * production (CLAUDE.md §32 trap 1).
 */
export const dynamic = 'force-dynamic';

const STEPS: Array<{ n: number; shot: ClassLinksShot }> = [
  { n: 1, shot: 'new' }, { n: 2, shot: 'seats' }, { n: 3, shot: 'assign' }, { n: 4, shot: 'link' },
  { n: 5, shot: 'child' }, { n: 6, shot: 'results' }, { n: 7, shot: 'settings' },
];

const known = (locale: string) => (CLASS_LINK_LOCALES as readonly string[]).includes(locale);

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  if (!classLinksEnabled() || !known(params.locale)) return { robots: { index: false, follow: false } };
  const locale = params.locale;
  const u = classLinksUi(locale);
  const url = canonicalUrl(localePath(locale, 'class-links'));
  const languages = buildHreflangAlternates(CLASS_LINK_LOCALES, (l) => canonicalUrl(localePath(l, 'class-links')), CANONICAL_HOST);
  const image = classLinksLook(locale, 'results');
  return {
    title: { absolute: u.metaTitle },
    description: u.metaDescription,
    alternates: { canonical: url, languages },
    openGraph: {
      title: u.metaTitle, description: u.metaDescription, url, siteName: 'LessonCraftStudio', type: 'website',
      locale: ogLocaleMap[locale] || locale,
      ...(image ? { images: [{ url: CANONICAL_HOST + image.src, width: image.width, height: image.height, alt: u.heroAltResults }] } : {}),
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title: u.metaTitle, description: u.metaDescription },
    robots: INDEXABLE_ROBOTS,
  };
}

/** small line icons, drawn here (no icon package): the kind of page, the way of reading */
const ICONS: Record<string, string[]> = {
  deck: ['M7 3h7l4 4v14H7z', 'M14 3v4h4', 'M9.5 14l2 2 3.5-4'],
  ladder: ['M4 20h5v-5h5v-5h5V5', 'M4 20V15', 'M9 15v-5', 'M14 10V5'],
  maker: ['M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17v3z', 'M14 7l3 3'],
  activity: ['M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.4 6.8 19.2l1-5.9L3.5 9.2l5.9-.8z'],
  check: ['M9 3.5h6v3H9z', 'M7 5H5.5v15.5h13V5H17', 'M8.5 13.5l2.5 2.5 4.5-4.5'],
  reader: ['M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5V19c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z', 'M12 6v13.5'],
  child: ['M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', 'M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6'],
  level: ['M5 19V13', 'M12 19V9', 'M19 19V5'],
  standard: ['M8 6h11', 'M8 12h11', 'M8 18h11', 'M4 6h.01', 'M4 12h.01', 'M4 18h.01'],
  print: ['M7 9V3h10v6', 'M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2', 'M7 14h10v7H7z'],
};
function Icon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">{(ICONS[name] || []).map((d) => <path key={d} d={d} />)}</svg>;
}

/** a real screen, hung in the gallery's walnut frame */
function Shot({ look, alt, className, eager }: { look: ClassLinksLook | null; alt: string; className?: string; eager?: boolean }) {
  if (!look) return null;
  return (
    <figure className={`clk-shot ${className || ''}`} style={{ '--clk-w': `${look.width}px` } as CSSProperties}>
      <span className="clk-shot-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={look.src} width={look.width} height={look.height} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </span>
    </figure>
  );
}

/** the chip the dashboard draws for that kind of result (teacher-app.ts pageChip / ladderChips), shown as it looks */
function Chip({ band, now, look, children }: { band: 'high' | 'mid' | 'low' | 'none'; now?: boolean; look?: boolean; children: ReactNode }) {
  return <span className="clk-chip" data-band={band} data-now={now ? 'true' : undefined} data-look={look ? 'again' : undefined}>{children}</span>;
}

export default async function ClassLinksPage({ params }: { params: { locale: string } }) {
  if (!classLinksEnabled() || !known(params.locale)) notFound();
  const locale = params.locale;
  setRequestLocale(locale);
  const u = classLinksUi(locale);
  const s = TEACHER_STRINGS[locale] || TEACHER_STRINGS.en;
  const tier = await getTranslations({ locale, namespace: 'pricingPage.tier' });
  const plan = tier('name');
  const url = canonicalUrl(localePath(locale, 'class-links'));
  const classesHref = `/${locale}/workspace/classes`;
  const lvl = (n: number) => fillIn(s.levelShort, { n });
  const hasChecks = (PLACEMENT_LOCALES as readonly string[]).includes(locale);

  const kinds: Array<{ key: string; name: string; see: string; note?: string; chips: ReactNode }> = [
    { key: 'deck', name: u.deckName, see: u.deckSee, note: u.deckNote, chips: <><Chip band="high">6/6</Chip><Chip band="mid">4/6</Chip><Chip band="none">{s.cellFinished}</Chip></> },
    { key: 'ladder', name: u.ladderName, see: u.ladderSee, chips: <><Chip band="high">{lvl(1)} 5/5</Chip><Chip band="mid" now>{lvl(2)} 4/6</Chip><span className="clk-chip-now">{fillIn(s.ladderNow, { n: 2 })}</span></> },
    { key: 'maker', name: u.makerName, see: u.makerSee, chips: <Chip band="high">11/12</Chip> },
    { key: 'activity', name: u.activityName, see: u.activitySee, chips: <><Chip band="high">7/7</Chip><Chip band="mid">5/7</Chip></> },
    { key: 'reader', name: u.readerName, see: u.readerSee, chips: <Chip band="none">{s.cellFinished}</Chip> },
    // (T3) the checks of Part 7, where they are published: a part's points per form, below the guidance marked (teacher-app.ts checkChip)
    ...(hasChecks ? [{ key: 'check', name: u.checkName, see: u.checkSee, note: u.checkNote, chips: <><Chip band="high">A 2/2</Chip><Chip band="mid" look>B 1/2</Chip><Chip band="none">{s.checkOnPaper}</Chip></> }] : []),
  ];
  const views = [
    { key: 'child', title: u.viewChildTitle, text: u.viewChildText },
    { key: 'level', title: u.viewLevelTitle, text: u.viewLevelText },
    { key: 'standard', title: u.viewStandardTitle, text: u.viewStandardText },
    { key: 'print', title: u.viewPrintTitle, text: u.viewPrintText },
    ...(hasChecks ? [{ key: 'check', title: u.viewCheckTitle, text: u.viewCheckText }] : []),
  ];
  const never = [u.never1, u.never2, u.never3, u.never4, u.never5];
  const child = classLinksLook(locale, 'child');
  const results = classLinksLook(locale, 'results');

  const webPage = {
    '@context': 'https://schema.org', '@type': 'WebPage', '@id': url + '#webpage', url, name: u.metaTitle, description: u.metaDescription,
    inLanguage: getHreflangCode(locale), isPartOf: { '@type': 'WebSite', name: 'LessonCraftStudio', url: CANONICAL_HOST },
    ...(results ? { primaryImageOfPage: { '@type': 'ImageObject', url: CANONICAL_HOST + results.src, width: results.width, height: results.height } } : {}),
  };
  const howTo = {
    '@context': 'https://schema.org', '@type': 'HowTo', name: u.howToName, description: u.lead, inLanguage: getHreflangCode(locale),
    step: STEPS.map(({ n, shot }) => {
      const look = classLinksLook(locale, shot);
      return {
        '@type': 'HowToStep', position: n, name: (u as Record<string, string>)[`step${n}Title`], text: (u as Record<string, string>)[`step${n}Text`], url: url + '#step-' + n,
        ...(look ? { image: CANONICAL_HOST + look.src } : {}),
      };
    }),
  };
  const crumbs = buildBreadcrumbSchema([{ name: u.crumbHome, path: localePath(locale) }, { name: u.eyebrow, path: localePath(locale, 'class-links') }]);

  return (
    <main className={`hv10 clk ${baloo2.variable} ${nunito.variable}`} data-class-links="">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([webPage, howTo, crumbs]) }} />

      {/* ── 1. What it is ── */}
      <section className="hv10-room no-floor clk-hero" aria-labelledby="clk-h1">
        <div className="hv10-room-dado" aria-hidden="true" />
        <div className="hv10-room-inner clk-hero-grid">
          <div className="clk-hero-text">
            <nav aria-label="Breadcrumb" className="clk-crumbs">
              <a href={`/${locale}`}>{u.crumbHome}</a><span aria-hidden="true">›</span><span aria-current="page">{u.eyebrow}</span>
            </nav>
            <p className="hv10-room-label">{u.eyebrow}</p>
            <h1 id="clk-h1" className="clk-h1">{u.h1}</h1>
            <p className="clk-lead">{u.lead}</p>
            <div className="clk-ctas">
              <a href={classesHref} className="hv10-cta is-primary">{u.ctaClasses}</a>
              <a href="#how" className="hv10-cta is-ghost">{u.ctaHow}</a>
            </div>
            <p className="clk-hero-note">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.4-3 8.3-7 9.5-4-1.2-7-5.1-7-9.5V6l7-3z" /><path d="M9 12l2 2 4-4" /></svg>
              <span>{u.heroNote}</span>
            </p>
          </div>
          {child || results ? (
            <div className="clk-hero-art">
              <Shot look={results} alt={u.heroAltResults} className="clk-hero-results" eager />
              <Shot look={child} alt={u.heroAltChild} className="clk-hero-child" eager />
            </div>
          ) : null}
        </div>
      </section>

      {/* ── 2. What you can track, by kind of page, exactly as the code records it ── */}
      <section className="hv10-room is-light no-floor" id="track" aria-labelledby="clk-track">
        <div className="hv10-room-cornice" aria-hidden="true" />
        <div className="hv10-room-inner">
          <h2 id="clk-track" className="hv10-room-h2">{u.trackTitle}</h2>
          <p className="hv10-room-body">{u.trackLead}</p>
          <div className="clk-track">
            <p className="clk-track-head" aria-hidden="true">
              <span>{u.colAssign}</span>
              <span>{u.colSee}</span>
            </p>
            <ul className="clk-track-list">
              {kinds.map((k) => (
                <li key={k.key} className="clk-track-row" data-kind={k.key}>
                  <h3 className="clk-track-name">
                    <span className="clk-kind-icon" data-kind={k.key} aria-hidden="true"><Icon name={k.key} /></span>
                    <span>{k.name}</span>
                  </h3>
                  <div className="clk-track-see">
                    <p>{k.see}</p>
                    {k.note ? <p className="clk-track-note">{k.note}</p> : null}
                    <p className="clk-chips" aria-hidden="true">{k.chips}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <p className="clk-not-tracked">{u.notTracked}</p>
        </div>
        <div className="hv10-room-dado" aria-hidden="true" />
      </section>

      {/* ── 3. How the teacher reads them ── */}
      <section className="hv10-room no-floor" aria-labelledby="clk-views">
        <div className="hv10-room-cornice" aria-hidden="true" />
        <div className="hv10-room-inner">
          <h2 id="clk-views" className="hv10-room-h2">{u.viewsTitle}</h2>
          <ul className="clk-views">
            {views.map((v) => (
              <li key={v.key} className="clk-view" data-view={v.key}>
                <span className="clk-view-icon" data-view={v.key} aria-hidden="true"><Icon name={v.key} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="hv10-room-dado" aria-hidden="true" />
      </section>

      {/* ── 4. How, step by step, with the real screens ── */}
      <section className="hv10-room is-light no-floor" id="how" aria-labelledby="clk-how">
        <div className="hv10-room-cornice" aria-hidden="true" />
        <div className="hv10-room-inner">
          <h2 id="clk-how" className="hv10-room-h2">{u.howTitle}</h2>
          <ol className="clk-steps">
            {STEPS.map(({ n, shot }) => {
              const title = (u as Record<string, string>)[`step${n}Title`];
              const look = classLinksLook(locale, shot);
              return (
                <li key={n} id={`step-${n}`} className={`clk-step${look ? '' : ' is-text'}`} data-step={n}>
                  <div className="clk-step-text">
                    <p className="clk-step-no"><span aria-hidden="true">{n}</span><span className="clk-sr">{fillIn(u.stepWord, { n })}</span></p>
                    <h3>{title}</h3>
                    <p>{(u as Record<string, string>)[`step${n}Text`]}</p>
                    {n === 1 ? <p className="clk-step-link"><a href={classesHref}>{u.ctaClasses} →</a></p> : null}
                  </div>
                  <Shot look={look} alt={`${fillIn(u.stepWord, { n })}: ${title}`} className="clk-step-shot" />
                </li>
              );
            })}
          </ol>
        </div>
        <div className="hv10-room-dado" aria-hidden="true" />
      </section>

      {/* ── 5. What is never stored, and the texts behind it ── */}
      <section className="hv10-room no-floor" aria-labelledby="clk-never">
        <div className="hv10-room-cornice" aria-hidden="true" />
        <div className="hv10-room-inner clk-never-grid">
          <div>
            <h2 id="clk-never" className="hv10-room-h2">{u.neverTitle}</h2>
            <p className="hv10-room-body">{u.neverLead}</p>
            <p className="clk-who">{u.whoSees}</p>
          </div>
          <div>
            <ul className="clk-never">
              {never.map((line) => <li key={line}>{line}</li>)}
            </ul>
            <p className="clk-docs">
              <a href={`/${locale}/privacy#classes`}>{s.confirmPrivacy}</a>
              <a href={`/${locale}/class-terms`}>{s.confirmTerms}</a>
              <a href={`/${locale}/class-terms/parent-note`}>{s.docsParentNote}</a>
            </p>
          </div>
        </div>
        <div className="hv10-room-dado" aria-hidden="true" />
      </section>

      {/* ── 6. The plan, as the pricing page states it ── */}
      <section className="hv10-room is-light clk-plan" aria-labelledby="clk-plan">
        <div className="hv10-room-cornice" aria-hidden="true" />
        <div className="hv10-room-inner">
          <h2 id="clk-plan" className="hv10-room-h2">{fillIn(u.planTitle, { plan })}</h2>
          <p className="hv10-room-body">{fillIn(u.planText, { plan })}</p>
          <div className="hv10-room-ctas">
            {PRICING_PUBLIC ? <a href={`/${locale}/pricing`} className="hv10-cta is-primary">{fillIn(u.planCta, { plan })}</a> : null}
            <a href={classesHref} className="hv10-cta clk-cta-quiet">{u.ctaClasses}</a>
          </div>
        </div>
        <div className="hv10-room-dado" aria-hidden="true" />
        <div className="hv10-room-floor" aria-hidden="true" />
      </section>
    </main>
  );
}
