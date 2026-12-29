/* A sub pack's page: /<locale>/sub-plans/<slug> (Daily Teaching System, Parts 3 and 5).
 *
 * The page says plainly what is in the pack and shows the day and two of its pages to everyone; the pack itself (the
 * guest teacher pages and the whole day in one file) is Teacher-only and goes through the gate. Same look as a unit's
 * page (components/units/units.css) with the day as a timetable.
 *
 * 2026-12-14: a full day that comes in versions (half days, single lessons) lets the teacher choose what to print in
 * the Teacher-only box (SubPackVersions); a preschool theme day (form 'preschool') names its theme unit, shows which
 * parts have no page and which page the guest teacher only holds up. */
import '@/components/units/units.css';
import '@/components/sub-plans/sub-plans.css';
import { colon } from '@/lib/colon';
import { baloo2, nunito } from '@/lib/fonts/direction-a';
import { getTranslations } from 'next-intl/server';
import { canonicalUrl, localePath } from '@/lib/seo/url';
import { buildBreadcrumbSchema } from '@/lib/seo/breadcrumb-schema';
import { getHreflangCode } from '@/lib/seo/hreflang';
import BreadcrumbTrail from '@/components/breadcrumbs/BreadcrumbTrail';
import { teacherFileHref } from '@/lib/teacher-files';
import { fill, pageHref, pageThumb } from '@/lib/units';
import { SubBlock, SubPack, SubUi, SubVersion, subBinderFile, subPackPdfList, subPackScriptFile } from '@/lib/sub-plans';
import UnitBundleButton from '@/components/units/UnitBundleButton';
import SubPackVersions, { SubVersionOption } from '@/components/sub-plans/SubPackVersions';
import SaveToCollectionsButton from '@/components/units/SaveToCollectionsButton';
import { TeacherFileClicks } from '@/components/tracking/PathEvents';
import TeacherGate from '@/components/teacher-gate/TeacherGate';
import { getTeacherGate } from '@/lib/teacher-gate';

const LEVEL_KEY: Record<string, string> = { P: 'preschool', K: 'kindergarten', '1': 'grade_1', '2': 'grade_2', '3': 'grade_3', '4': 'grade_4', '5': 'grade_5' };

export default async function SubPlanPage({ locale, pack, ui: baseUi, others = [], prev = null, next = null, unit = null }: { locale: string; pack: SubPack; ui: SubUi; others?: SubPack[]; prev?: SubPack | null; next?: SubPack | null; unit?: { title: string; slug: string } | null }) {
  const [tLevel, tTier, tBreadcrumb] = await Promise.all([
    getTranslations({ locale, namespace: 'seo.educational_level' }),
    getTranslations({ locale, namespace: 'pricingPage.tier' }),
    getTranslations({ locale, namespace: 'topicPage.breadcrumb' }),
  ]);
  // a text of one grade (key + '_' + grade) stands over the general text (2026-12-17: the German Vorschule packs speak of a
  // Kita group, an Angebot and a Fachkraft, not of a class, a lesson and a Lehrkraft)
  const ui: SubUi = { ...baseUi };
  for (const k of Object.keys(baseUi)) if (baseUi[k + '_' + pack.grade] != null) ui[k] = baseUi[k + '_' + pack.grade];
  // the name of a moment in one subject and grade (2026-12-23): in a science lesson the third moment is no « Lecture »
  for (const b of pack.blocks) { const own = baseUi[`block_${b.key}_${pack.subject}_${pack.grade}`]; if (own) ui[`block_${b.key}`] = own; }
  const plan = tTier('name');
  const gate = await getTeacherGate(locale);
  const gradeLabel = ui[`gradeName_${pack.grade}`] ? ui[`gradeName_${pack.grade}`] : LEVEL_KEY[pack.grade] ? tLevel(LEVEL_KEY[pack.grade]) : pack.grade;
  const url = canonicalUrl(localePath(locale, 'sub-plans', pack.slug));
  const scriptHref = teacherFileHref(locale, subPackScriptFile(pack));
  // a week day (Part 5.4): its week in the eyebrow and the facts, the grade's sub binder pages beside its own files
  const isWeek = pack.position === 'week';
  const binderHref = isWeek && ui.binderBtn ? teacherFileHref(locale, subBinderFile(pack.grade)) : null;
  const pdfs = subPackPdfList(locale, pack);
  const sheets = pack.blocks.reduce((n, b) => n + (b.core ? 1 : 0) + (b.hard ? 1 : 0) + (b.easy ? 1 : 0), 0);
  // a preschool theme day (2026-12-14): parts of the day, not blocks of seat work
  const pre = pack.form === 'preschool';
  // the versions of the day (half days, single lessons), named in a sentence: "a morning half day, … and a math lesson"
  const versions = pack.versions ?? [];
  const older = pack.grade === '2' || pack.grade === '3';
  const spare = pack.blocks.some((b) => b.spare);
  const listOf = (names: string[]) => new Intl.ListFormat(locale, { type: 'conjunction' }).format(names);
  const inside = pre
    ? [ui.insideNote, fill(ui.pkInsideScript, { n: pack.blocks.length }), fill(ui.pkInsidePages, { n: sheets }), ui.insideForms, ui.insideClass]
    : [ui.insideNote, fill(ui.insideScript, { n: pack.blocks.length }), fill((pack.blocks.some((b) => b.workshop) && ui[`verShopInside_${pack.grade}`]) || (spare ? ui[`verSpareInside_${pack.grade}`] ?? ui.verSpareInside : ui.insidePages), { n: sheets }), ui.insideForms, ui.insideClass,
      ...(versions.length && ui.verInside ? [fill(ui.verInside, { list: listOf(versions.map((v) => ui[`verName_${v.id}`])) })] : [])];
  // two sample pages: the reading block and the math block (every pack has both); a preschool day: table time and art
  const samples = (pre ? ['table', 'art'] : ['reading', 'math']).map((k) => pack.blocks.find((b) => b.key === k && b.core)).filter(Boolean) as SubBlock[];
  // what the teacher may print: the full day, then each version, with its own note, timing and files
  const lessonName = (v: SubVersion, b: SubBlock) => (v.open && b.key === 'morning' ? ui.verBlockMorning : v.open && b.key === 'closing' ? ui.verBlockLast : ui[`block_${b.key}`]);
  const options: SubVersionOption[] = versions.length ? [
    { id: 'full-day', label: ui['verLabel_full-day'], facts: fill(ui.verFactsDay, { n: pack.blocks.length, minutes: pack.minutes }), note: null, guideHref: scriptHref, pdfs, fileName: `${pack.slug}.pdf` },
    ...versions.map((v) => {
      const blocks = v.blocks.map((i) => pack.blocks[i]);
      return {
        id: v.id,
        label: ui[`verLabel_${v.id}`],
        facts: fill(v.open ? ui.verFactsLesson : ui.verFactsDay, { n: blocks.length, minutes: v.minutes }),
        // the text of the grade first (grades 2 and 3: '_23'); a lesson of an hour or more adds a stretch between pages
        note: fill(ui[`verNote_${v.id}_${pack.grade}`] || (older && ui[`verNote_${v.id}_23`]) || ui[`verNote_${v.id}`], { n: blocks.length, minutes: v.minutes, open: v.open ?? 0, close: v.close ?? 0, list: listOf(blocks.map((b) => lessonName(v, b).toLowerCase())) })
          + (v.open && v.minutes >= 60 && ui.verStretch ? ` ${ui.verStretch}` : ''),
        guideHref: teacherFileHref(locale, subPackScriptFile(pack, v)),
        pdfs: subPackPdfList(locale, pack, v),
        fileName: `${pack.slug}-${v.id}.pdf`,
      };
    }),
  ] : [];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: pack.title,
    description: pack.metaDescription,
    url,
    inLanguage: getHreflangCode(locale),
    educationalLevel: gradeLabel,
    learningResourceType: 'lesson plan',
    timeRequired: `PT${pack.minutes}M`,
    provider: { '@type': 'Organization', name: 'LessonCraftStudio', url: 'https://www.lessoncraftstudio.com' },
    // the page is open to everyone; the two files of the box ".un-teacher" are not (PLAN.md §5 rule 10)
    isAccessibleForFree: false,
    hasPart: [{ '@type': 'WebPageElement', isAccessibleForFree: false, cssSelector: '.un-teacher' }],
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: tBreadcrumb('home'), path: localePath(locale) },
    { name: ui.hubCrumb, path: localePath(locale, 'sub-plans') },
    { name: pack.title, path: localePath(locale, 'sub-plans', pack.slug) },
  ]);

  return (
    <main className={`un sp ${baloo2.variable} ${nunito.variable}`}>
      {gate ? <TeacherGate locale={locale} plan={plan} surface="sub-plan" gate={gate} /> : <TeacherFileClicks surface="sub-plan" />}
      <div className="un-wrap">
        <BreadcrumbTrail locale={locale} trail={[{ label: ui.hubCrumb, href: localePath(locale, 'sub-plans') }, { label: pack.title }]} />
        {pack.status === 'pilot' ? <p className="un-pilot" role="note">{ui.pilotBanner}</p> : null}

        <header className="un-head">
          <p className="un-eyebrow">{[gradeLabel, ui.packWord, isWeek ? fill(ui.weekWord, { n: pack.week ?? '' }) : pre ? unit?.title ?? '' : ui[`position_${pack.position}`]].filter(Boolean).join(' · ')}</p>
          <h1 className="un-title">{pack.title}</h1>
          <p className="un-facts">
            <span>{fill(pre ? ui.pkFactBlocks : ui.factBlocks, { n: pack.blocks.length })}</span>
            <span>{fill(pre ? ui.pkFactMinutes : ui.factMinutes, { n: pack.minutes })}</span>
            <span>{isWeek ? (pack.week === 1 && ui[`weekFactFirst_${pack.grade}`]) || fill(ui.weekFact, { n: pack.week ?? '' }) : pre ? ui.pkFactReview : ui.factReview}</span>
          </p>
          {pre && unit ? <p className="sp-unit-link">{ui.pkUnitLead} <a href={`/${locale}/units/${unit.slug}`}>{unit.title}</a></p> : null}
        </header>

        <div className="un-top">
          <section className="un-inside" aria-labelledby="sp-inside-title">
            <h2 id="sp-inside-title">{ui.insideTitle}</h2>
            <ul>{inside.map((s) => <li key={s}>{s}</li>)}</ul>
          </section>

          <section className="un-teacher" aria-labelledby="sp-teacher-title">
            <h2 id="sp-teacher-title">{options.length ? ui.verTeacherTitle : ui.teacherTitle}</h2>
            <p>{pre ? ui.pkTeacherLead : ui.teacherLead}</p>
            {options.length ? (
              <SubPackVersions
                locale={locale}
                options={options}
                labels={{ legend: ui.verChooseTitle, scriptBtn: ui.scriptBtn, button: ui.bundleBtn, working: ui.bundleWorking, done: ui.bundleDone, failed: ui.bundleFailed }}
              />
            ) : (
              <>
                <UnitBundleButton
                  locale={locale}
                  guideHref={scriptHref}
                  pdfs={pdfs}
                  fileName={`${pack.slug}.pdf`}
                  labels={{ button: ui.bundleBtn, working: ui.bundleWorking, done: ui.bundleDone, failed: ui.bundleFailed }}
                />
                <a className="un-btn un-btn-ghost" href={scriptHref} rel="nofollow">{ui.scriptBtn}</a>
              </>
            )}
            {binderHref ? <a className="un-btn un-btn-ghost" href={binderHref} rel="nofollow">{ui.binderBtn}</a> : null}
            <SaveToCollectionsButton locale={locale} kind="sub-plan" slug={pack.slug} labels={{ button: ui.saveBtn, done: ui.saveDone, open: ui.saveOpen, failed: ui.saveFailed }} />
            <p className="un-teacher-plan">{fill(ui.planNote, { plan })}</p>
            <p className="un-teacher-how">{ui.bundleHow}</p>
          </section>
        </div>

        <section aria-labelledby="sp-day-title">
          <h2 id="sp-day-title" className="un-lessons-title">{ui.dayTitle}</h2>
          <div className="sp-day-scroll">
            <table className="sp-day">
              <thead>
                <tr><th scope="col">{ui.dayColBlock}</th><th scope="col">{ui.dayColPage}</th><th scope="col" className="sp-day-min">{ui.dayColTime}</th></tr>
              </thead>
              <tbody>
                {pack.blocks.map((b, i) => (
                  <tr key={`${i}-${b.key}`}>
                    <th scope="row"><span className="sp-day-no">{i + 1}</span>{ui[`block_${b.key}`]}</th>
                    <td>
                      <p className="sp-day-title">{b.workshop ? fill(ui.verShopPage, { title: b.together ?? '' }) : b.spare ? (b.key === 'morning' && (ui[`verRingPage_${pack.grade}`] || ui.verRingPage)) || ui.verTogetherPage : b.title}</p>
                      {b.core ? (
                        <p className="sp-day-levels">
                          <a href={pageHref(locale, b.core)}>{b.spare ? fill(ui.verSpareLink, { title: b.title }) : b.use === 'show' ? ui.pkShow : ui.levelCore}</a>
                          {b.easy ? <a href={pageHref(locale, b.easy)}>{ui.levelEasy}</a> : null}
                          {b.hard ? <a href={pageHref(locale, b.hard)}>{ui.levelHard}</a> : null}
                        </p>
                      ) : <p className="sp-day-nopage">{ui.pkNoPage}</p>}
                    </td>
                    <td className="sp-day-min">{fill(ui.minutes, { n: b.minutes })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {samples.length ? (
          <section aria-labelledby="sp-samples-title">
            <h2 id="sp-samples-title" className="un-lessons-title">{ui.samplesTitle}</h2>
            <ul className="sp-samples">
              {samples.map((b) => (
                <li key={b.core as string}>
                  <a href={pageHref(locale, b.core as string)} className="sp-sample">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={pageThumb(locale, b.core as string)} alt="" width={360} height={466} loading="lazy" decoding="async" />
                    <span className="sp-sample-name">{ui[`block_${b.key}`]}{colon(locale)} {b.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* a week day: the weeks before and after it in its grade */}
        {isWeek && (prev || next) ? (
          <nav className="sp-more" aria-labelledby="sp-weeks-title">
            <h2 id="sp-weeks-title" className="un-lessons-title">{fill(ui.weekNavTitle, { grade: gradeLabel, subject: ui[`hubWeeksSubject_${pack.subject ?? ''}_${pack.grade}`] ?? ui[`hubWeeksSubject_${pack.subject ?? ''}`] ?? '' })}</h2>
            <ul>
              {prev ? <li><a href={`/${locale}/sub-plans/${prev.slug}`}>{fill(ui.weekPrev, { n: prev.week ?? '' })}</a></li> : null}
              {next ? <li><a href={`/${locale}/sub-plans/${next.slug}`}>{fill(ui.weekNext, { n: next.week ?? '' })}</a></li> : null}
            </ul>
            <p><a href={`/${locale}/sub-plans`}>{ui.allPacks}</a></p>
          </nav>
        ) : null}

        {/* the other days of the same grade, in the order of the year: a teacher who is out again takes the next one */}
        {others.length ? (
          <nav className="sp-more" aria-labelledby="sp-more-title">
            <h2 id="sp-more-title" className="un-lessons-title">{fill(ui.moreTitle, { grade: gradeLabel })}</h2>
            <ul>
              {others.map((o) => <li key={o.id}><a href={`/${locale}/sub-plans/${o.slug}`}>{o.title}</a></li>)}
            </ul>
            <p><a href={`/${locale}/sub-plans`}>{ui.allPacks}</a></p>
          </nav>
        ) : null}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }} />
    </main>
  );
}
