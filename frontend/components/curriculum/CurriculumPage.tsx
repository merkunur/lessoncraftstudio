/* A curriculum page: /<locale>/curriculum/<slug> (Daily Teaching System, Part 6).
 *
 * One framework, one grade, one subject: the framework's objectives by their official codes, each with OUR description
 * of what the children do, the lessons that teach it and their worksheets; the codes the site has nothing for are
 * listed too. Everything on it is generated (content/curriculum-pages/pages.<loc>.json); the only prose is the page's
 * own strings (ui.<loc>.json). The wording of an objective is never shown: the page links the official document.
 * The same page for everyone: no cookie, no query. Same look as the units (components/units/units.css). */
import '@/components/units/units.css';
import '@/components/curriculum/curriculum.css';
import { colon } from '@/lib/colon';
import { baloo2, nunito } from '@/lib/fonts/direction-a';
import { getTranslations } from 'next-intl/server';
import PrintButton from '@/components/curriculum/PrintButton';
import { canonicalUrl, localePath } from '@/lib/seo/url';
import { buildBreadcrumbSchema } from '@/lib/seo/breadcrumb-schema';
import { getHreflangCode } from '@/lib/seo/hreflang';
import BreadcrumbTrail from '@/components/breadcrumbs/BreadcrumbTrail';
import { fill, paperHref, standardName } from '@/lib/units';
import { CurriculumPageData, CurriculumUi, codeAnchor, CurriculumItem, groupAnchor } from '@/lib/curriculum-pages';
import { softBreaks } from '@/lib/soft-breaks';

const LEVEL_KEY: Record<string, string> = { P: 'preschool', K: 'kindergarten', '1': 'grade_1', '2': 'grade_2', '3': 'grade_3', '4': 'grade_4', '5': 'grade_5' };
const anchor = groupAnchor;

/** a line of a page of parts: the part's own number and title, how many of its objectives have a lesson, and the
 *  lessons by unit (a framework without public codes; the wording of its objectives is never shown) */
function PartItem({ it, locale, ui, s, gradeLabel, byGrade }: { byGrade?: boolean; it: CurriculumItem; locale: string; ui: CurriculumUi; s: (key: string) => string; gradeLabel: (g: string) => string }) {
  const links = (u: NonNullable<CurriculumItem['units']>[number]) => (
    <ul className="cu-links" aria-label={s('lessonsLabel')}>
      {u.lessons.map((l) => <li key={l.n}><a href={`/${locale}/units/${u.unit}#lesson-${l.n}`}>{fill(s('lessonLink'), { n: l.n, title: l.title })}</a></li>)}
    </ul>
  );
  // a page of several school years: a heading per year, and the lessons of a unit open under its own line
  const years = byGrade ? [...new Set((it.units || []).map((u) => u.unitGrade))] : [];
  return (
    <li id={it.key} className={`cu-item cu-part cu-item-${it.state}`}>
      <h4 className="cu-part-title">{it.code ? <span className="cu-part-code">{it.code}</span> : null}{it.title}</h4>
      <div className="cu-body">
        {it.state === 'near' && it.rel ? <p className="cu-rel">{ui[`rel_${it.rel}`]}</p> : null}
        {it.state === 'taught' && it.counts && it.counts.taught ? <p className="cu-part-count">{fill((it.counts.taught === 1 && ui.partCount_one) || s('partCount'), { taught: it.counts.taught, objectives: it.counts.objectives })}</p> : null}
        {it.text ? <p className="cu-text">{it.text}</p> : null}
        {years.map((g) => (
          <div key={g} className="cu-year">
            <h5 className="cu-year-title">{gradeLabel(g)}</h5>
            {(it.units || []).filter((u) => u.unitGrade === g).map((u) => (
              <details key={u.unit} className="cu-unit-fold">
                <summary>{fill((u.lessons.length === 1 && ui.unitFold_one) || ui.unitFold, { unit: u.unitTitle, n: u.lessons.length })}</summary>
                <p className="cu-unit-title"><a href={`/${locale}/units/${u.unit}`}>{fill(ui.unitFoldAll, { unit: u.unitTitle })}</a></p>
                {links(u)}
              </details>
            ))}
          </div>
        ))}
        {byGrade ? null : (it.units || []).map((u) => (
          <div key={u.unit} className="cu-unit-block">
            <p className="cu-unit-title"><a href={`/${locale}/units/${u.unit}`}>{fill(s('unitLine'), { unit: u.unitTitle, grade: gradeLabel(u.unitGrade) })}</a></p>
            {links(u)}
          </div>
        ))}
        {it.papers && it.papers.length ? (
          <p className="cu-papers"><span className="cu-papers-label">{ui.papersLabel}{colon(locale)}</span>{' '}
            {it.papers.map((p, i) => <span key={p.core}>{i ? ' · ' : ''}<a href={paperHref(locale, p.core)}>{p.title}</a></span>)}
          </p>
        ) : null}
      </div>
    </li>
  );
}


export default async function CurriculumPage({ locale, page, ui, others, hubCodes }: {
  locale: string;
  page: CurriculumPageData;
  ui: CurriculumUi;
  /** the other pages the hub lists, the ones of the same framework first */
  others: CurriculumPageData[];
  /** the codes that have a standards hub of their own (/<locale>/standards/<code>), by their lower-case form */
  hubCodes: Record<string, string>;
}) {
  const [tLevel, tBreadcrumb] = await Promise.all([
    getTranslations({ locale, namespace: 'seo.educational_level' }),
    getTranslations({ locale, namespace: 'topicPage.breadcrumb' }),
  ]);
  const gradeLabel = (g: string) => (LEVEL_KEY[g] ? tLevel(LEVEL_KEY[g]) : g);
  const isParts = page.mode === 'parts';
  const single = isParts && page.groups.length === 1;
  const grade = page.gradeLabel || gradeLabel(page.grade);
  const url = canonicalUrl(localePath(locale, 'curriculum', page.slug));
  // a framework family may have its own wording of a string (the Texas pages speak of student expectations)
  // (the key of the framework, then of its family: "lp-nrw-mathematik", "lp-nrw", "lp")
  const families = [page.id, ...page.framework.split('-').map((_, i, a) => a.slice(0, a.length - i).join('-'))];   // (no-units-k) two pages of one framework may have their own lead: the page's own key first
  const s = (key: string) => { for (const f of families) if (ui[`${key}_${f}`]) return ui[`${key}_${f}`]; return ui[key]; };
  /** the singular form of a counted sentence, in the languages that write one down (`<key>_one`) */
  const c = (key: string, n: number) => (n === 1 && ui[`${key}_one`]) || s(key);
  const subject = s(`subject_${page.subject}`) || page.subject;
  const taughtItems = page.groups.flatMap((g) => g.items.filter((i) => i.state === 'taught'));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: page.title,
    description: page.metaDescription,
    url,
    inLanguage: getHreflangCode(locale),
    educationalLevel: grade,
    about: page.moreDocuments ? [page.frameworkTitle, ...page.moreDocuments.map((d) => d.title)].map((name) => ({ '@type': 'Thing', name })) : { '@type': 'Thing', name: page.frameworkTitle },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: taughtItems.length,
      itemListElement: taughtItems.map((it, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: isParts ? `${it.frame || page.frameworkShort}: ${it.title}` : standardName(page.frameworkShort, it.code),
        ...(it.lessons && it.lessons[0] ? { url: canonicalUrl(localePath(locale, 'units', it.lessons[0].unit)) + `#lesson-${it.lessons[0].n}` } : {}),
        ...(it.units && it.units[0] ? { url: canonicalUrl(localePath(locale, 'units', it.units[0].unit)) } : {}),
      })),
    },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: tBreadcrumb('home'), path: localePath(locale) },
    { name: ui.hubCrumb, path: localePath(locale, 'curriculum') },
    { name: page.title, path: localePath(locale, 'curriculum', page.slug) },
  ]);

  return (
    <main className={`un cu ${baloo2.variable} ${nunito.variable}`}>
      <div className="un-wrap">
        <BreadcrumbTrail locale={locale} trail={[{ label: ui.hubCrumb, href: localePath(locale, 'curriculum') }, { label: page.title }]} />
        {page.status === 'pilot' ? <p className="un-pilot" role="note">{ui.pilotBanner}</p> : null}

        <header className="un-head">
          <p className="un-eyebrow">{fill(ui.eyebrow, { framework: page.frameworkShort, grade })}</p>
          <h1 className="un-title un-title-wide">{softBreaks(page.title, locale)}</h1>
          <p className="un-hub-lead">{fill(s('lead'), { framework: page.frameworkShort, subject, grade })}</p>
          <p className="un-facts">
            {isParts ? <span>{fill(c('factParts', page.counts.partsTaught ?? 0), { n: page.counts.partsTaught ?? 0, m: page.counts.parts ?? 0 })}</span> : null}
            {isParts ? <span>{fill(c('factObjectives', page.counts.taught), { n: page.counts.taught, m: page.counts.objectives })}</span> : <span>{fill(c('factTaught', page.counts.taught), { n: page.counts.taught })}</span>}
            {page.counts.near ? <span>{fill(c('factNear', page.counts.near), { n: page.counts.near })}</span> : null}
            {page.counts.open ? <span>{fill(c('factOpen', page.counts.open), { n: page.counts.open })}</span> : null}
            <span>{fill(c('factLessons', page.counts.lessons), { n: page.counts.lessons })}</span>
          </p>
          {/* the coverage document for a principal is this page, printed (curriculum.css, @media print) */}
          <div className="cu-print">
            <PrintButton label={ui.printButton} />
            <p className="cu-print-note">{s('printNote')}</p>
          </div>
          <p className="cu-print-only">{fill(ui.printSource, { url: url.replace(/^https?:\/\//, '') })}</p>
        </header>

        <section className="cu-how" aria-labelledby="cu-how-title">
          <h2 id="cu-how-title">{ui.howTitle}</h2>
          <p>{s('howText')}</p>
          <p>{s('officialLead')} <a href={page.officialDocument} rel="noopener">{fill(ui.officialLink, { title: page.frameworkTitle, year: page.year })}</a>{(page.moreDocuments || []).map((d) => <span key={d.officialDocument}> · <a href={d.officialDocument} rel="noopener">{fill(ui.officialLink, { title: d.title, year: d.year })}</a></span>)}</p>
        </section>

        <section aria-labelledby="cu-groups-title">
          <h2 id="cu-groups-title" className="cu-groups-title">{s('groupsTitle')}</h2>
          {single ? null : (
            <nav className="un-hub-jump" aria-label={ui.groupsTitle}>
              <ul>
                {page.groups.map((g) => <li key={g.title}><a href={`#${anchor(g.title)}`}>{g.title}</a></li>)}
              </ul>
            </nav>
          )}

          {page.groups.map((g) => (
            <section key={g.title} className={single ? 'cu-group cu-group-single' : 'cu-group'} id={anchor(g.title)} aria-labelledby={single ? 'cu-groups-title' : `${anchor(g.title)}-title`}>
              {single ? null : <h3 id={`${anchor(g.title)}-title`} className="cu-group-title">{softBreaks(g.title, locale)}</h3>}
              {g.items.length ? (
                <ul className="cu-items">
                  {g.items.map((it) => {
                    if (isParts) return <PartItem key={it.key} byGrade={page.byGrade} it={it} locale={locale} ui={ui} s={s} gradeLabel={gradeLabel} />;
                    const hub = hubCodes[it.code.toLowerCase()];
                    return (
                      <li key={it.code} id={codeAnchor(it.code)} className={`cu-item cu-item-${it.state}`}>
                        <p className="cu-code">{it.code}</p>
                        <div className="cu-body">
                          {it.state === 'near' && it.rel ? <p className="cu-rel">{ui[`rel_${it.rel}`]}</p> : null}
                          <p className="cu-text">{it.text}</p>
                          {it.lessons && it.lessons.length ? (
                            <ul className="cu-links" aria-label={ui.lessonsLabel}>
                              {it.lessons.map((l) => (
                                <li key={`${l.unit}-${l.n}`}>
                                  <a href={`/${locale}/units/${l.unit}#lesson-${l.n}`}>{fill(ui.lessonLink, { n: l.n, title: l.title })}</a>{' '}
                                  <span className="cu-unit">{l.unitGrade === page.grade ? fill(ui.lessonUnit, { unit: l.unitTitle }) : fill(ui.lessonUnitOther, { unit: l.unitTitle, grade: gradeLabel(l.unitGrade) })}</span>
                                </li>
                              ))}
                            </ul>
                          ) : null}
                          {it.papers && it.papers.length ? (
                            <p className="cu-papers"><span className="cu-papers-label">{ui.papersLabel}{colon(locale)}</span>{' '}
                              {it.papers.map((p, i) => <span key={p.core}>{i ? ' · ' : ''}<a href={paperHref(locale, p.core)}>{p.title}</a></span>)}
                            </p>
                          ) : null}
                          {hub ? <p className="cu-hub"><a href={`/${locale}/standards/${hub}`}>{fill(ui.hubLink, { code: hub })}</a></p> : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
              {g.open && g.open.length ? (
                <div className="cu-open">
                  <h4 className="cu-open-title">{ui.openTitle}</h4>
                  <p>{s('openLead')}</p>
                  <ul className="cu-open-codes">{g.open.map((c) => <li key={c}>{c}</li>)}</ul>
                </div>
              ) : null}
              {g.openParts && g.openParts.length ? (
                <div className="cu-open">
                  <h4 className="cu-open-title">{ui.openTitle}</h4>
                  <p>{s('openLead')}</p>
                  <ul className="cu-open-parts">{g.openParts.map((c) => <li key={c.key} id={c.key}>{c.code ? <span className="cu-part-code">{c.code}</span> : null}{c.title}</li>)}</ul>
                </div>
              ) : null}
            </section>
          ))}
        </section>

        {others.length ? (
          <section className="un-around" aria-labelledby="cu-more-title">
            <h2 id="cu-more-title">{ui.moreTitle}</h2>
            <ul className="cu-more">
              {others.map((p) => <li key={p.id}><a href={`/${locale}/curriculum/${p.slug}`}>{p.title}</a></li>)}
            </ul>
            <p className="cu-more-all"><a href={`/${locale}/curriculum`}>{ui.allPages}</a> · <a href={`/${locale}/units`}>{ui.unitsLink}</a></p>
          </section>
        ) : null}

        <p className="un-hub-note">{ui.hubNote}</p>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }} />
    </main>
  );
}
