/* A unit's page: /<locale>/units/<slug> (Daily Teaching System, Parts 3 and 4).
 *
 * Everything on it is generated from the unit's data (content/units/units.<loc>.json): the lesson list, the pages,
 * tools, activities and makers of each lesson, the national objective. The only prose is the teacher note of each
 * teaching point. Anonymous visitors, signed-in teachers and crawlers get the same page; the two Teacher-only files
 * are links to the gate (/api/quota/dl?kind=teacher), which answers everybody but a subscriber with a redirect. */
import '@/components/units/units.css';
import { baloo2, nunito } from '@/lib/fonts/direction-a';
import { getTranslations } from 'next-intl/server';
import { canonicalUrl, localePath } from '@/lib/seo/url';
import { buildBreadcrumbSchema } from '@/lib/seo/breadcrumb-schema';
import { getHreflangCode } from '@/lib/seo/hreflang';
import BreadcrumbTrail from '@/components/breadcrumbs/BreadcrumbTrail';
import { makerAppUrl } from '@/lib/makers/landings';
import { teacherFileHref } from '@/lib/teacher-files';
import { THEME_SUBJECT, Unit, UnitLesson, UnitPlan, UnitUi, countedLessons, fill, gradeTexts, pageHref, pageThumb, paperHref, preschoolTexts, standardName, unitChecklistFile, unitGuideFile, unitPdfList } from '@/lib/units';
import { colon } from '@/lib/colon';
import { curriculumCodeLinks, titleLink } from '@/lib/curriculum-pages';
import UnitBundleButton from '@/components/units/UnitBundleButton';
import UnitCheckSection from '@/components/units/UnitCheckSection';
import { getAssessmentUi, getUnitCheck, uiForGrade } from '@/lib/assessments';
import SaveToCollectionsButton from '@/components/units/SaveToCollectionsButton';
import { TeacherFileClicks } from '@/components/tracking/PathEvents';
import TeacherGate from '@/components/teacher-gate/TeacherGate';
import { getTeacherGate } from '@/lib/teacher-gate';
import { getReaderUi, readerHubHrefForPage } from '@/lib/readers';
import AssignToClass from '@/components/class-results/AssignToClass';
import { softBreaks } from '@/lib/soft-breaks';

/** the page types of a reader (Part 8): a lesson that hands one out links to the reader hubs */
const READER_TYPES = ['K-628', 'K-629', 'K-630', 'K-631'];
type ReaderLink = { slot: string; text: string; href: string };

const LEVEL_KEY: Record<string, string> = { P: 'preschool', K: 'kindergarten', '1': 'grade_1', '2': 'grade_2', '3': 'grade_3', '4': 'grade_4', '5': 'grade_5' };

function Standards({ lesson, ui, codeLinks }: { lesson: UnitLesson; ui: UnitUi; codeLinks: Record<string, string> }) {
  if (!lesson.standards.length) return null;
  // two objectives under one heading of a framework without codes would show the same chip twice: once is enough
  const shown = lesson.standards.filter((x, i, all) => all.findIndex((y) => y.rel === x.rel && y.framework === x.framework && y.code === x.code && y.title === x.title) === i);
  const label = { teaches: ui.standardTeaches, reviews: ui.standardReviews, ahead: ui.standardAhead, prepares: ui.standardPrepares, extends: ui.standardExtends };
  return (
    <ul className="un-standards">
      {shown.map((s, i) => {
        // a code that stands on a live curriculum page of the language links to its line there (Part 6); a framework
        // without codes is found by the title of the part the objective stands under
        const byCode = s.code ? codeLinks[`${s.framework} ${s.code}`] : undefined;
        const name = standardName(s.framework, s.code);
        const byTitle = !s.code && s.title ? titleLink(codeLinks, s.framework, s.title) : undefined;
        return (
          <li key={i} className={`un-standard un-standard-${s.rel}`}>
            <span className="un-standard-rel">{label[s.rel]}</span>
            {byCode
              ? <a className="un-standard-code un-standard-link" href={byCode}>{name}</a>
              : name ? <span className="un-standard-code">{name}</span> : null}
            {s.title ? (byTitle ? <a className="un-standard-title un-standard-link" href={byTitle}>{s.title}{s.goal ? ':' : ''}</a> : <span className="un-standard-title">{s.title}{s.goal ? ':' : ''}</span>) : null}
            {s.goal ? <span className="un-standard-title">{s.goal}</span> : null}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * The class days of a lesson and what is done on each (Part 4.8; the rule is a US teacher-reviewer's, see
 * scripts/units/pacing.js). Built from the names the slots below already carry, so the day plan and the material
 * cannot disagree: day 1 teaches (the tool, the core page), day 2 practises at the child's level and checks (the
 * easier and the harder page, the screen task, the check-up page), day 3 acts on the check where the lesson has the
 * material for it.
 */
function LessonDays({ lesson, ui, pair, locale }: { lesson: UnitLesson; ui: UnitUi; pair?: number; locale: string }) {
  // a planned school year (scripts/units/pacing.js): a lesson without days of its own says where it belongs
  const place = lesson.extra ? ui.lessonExtra : lesson.start ? lesson.start : lesson.withLesson ? fill(ui.lessonWith, { n: lesson.withLesson }) : null;
  if (place) return <div className="un-days un-days-one" data-lesson-days={0}><p className="un-days-line">{place}</p></div>;
  if (!lesson.days || !ui.dayWord || !ui.lessonDays) return null;
  const levels = lesson.paper.some((p) => p.easy || p.hard);
  const day1 = [lesson.tool ? lesson.tool.name : null, lesson.led ? (ui.dayRoutine || ui.slotRoutine) : `${ui.slotPaper} (${ui.levelCore})`].filter(Boolean);
  const day2 = [levels ? `${ui.slotPaper} (${[lesson.paper.some((p) => p.easy) ? ui.levelEasy : null, lesson.paper.some((p) => p.hard) ? ui.levelHard : null].filter(Boolean).join(', ')})` : null, !levels && lesson.maker && ui.dayMore ? ui.dayMore : null, lesson.screen ? ui.slotScreen : null, lesson.exit ? ui.slotExit : null].filter(Boolean);
  // a writing lesson's third day is the rest of the piece of writing, not a reteach day
  // an investigation lesson of a content area: its third session is the rest of the investigation (pacing.js)
  // two lessons taught as one: the sheet of the other lesson is on the second day; of four days one more is for practice
  if (pair) day2.unshift(fill(ui.dayPair, { n: pair }));
  const day3 = lesson.days >= 3 ? [lesson.planDays && !(lesson.exit && lesson.maker) ? (lesson.maker && ui.dayMore ? ui.dayMore : ui.slotPaper) : lesson.writeDays ? (ui.dayWrite || ui.slotPaper) : lesson.investigateDays ? (ui.dayInvestigate || ui.slotRoutine) : (ui.dayRespond || ui.slotMaker)] : [];
  const rows = [day1, day2.length ? day2 : [lesson.led ? (ui.dayRoutine || ui.slotRoutine) : ui.slotPaper], ...(lesson.days === 4 ? [[lesson.maker && ui.dayMore ? ui.dayMore : ui.slotPaper]] : []), day3].filter((d) => d.length);
  // one class period (health, and NO/SO in the Swedish förskoleklass, 2026-12-22): one line, no day names
  if (lesson.days === 1) {
    const all = [...new Set([...day1, ...day2])];
    return (
      <div className="un-days un-days-one" data-lesson-days={1}>
        <p className="un-days-count">{ui.lessonDay1 || fill(ui.lessonDays, { n: 1 })}</p>
        <p className="un-days-line">{all.join(' · ')}</p>
      </div>
    );
  }
  // what each day is for; the second day is named for its check only where the lesson has a check-up page
  const last = rows.length - 1;
  const role = (i: number) => (lesson.planDays && i >= 2 && (i < last || !(lesson.exit && lesson.maker)) ? ui.dayRole2NoCheck : lesson.planDays && i === 3 ? ui.dayRole3 : i === 2 && lesson.writeDays ? ui.dayRole3Write : i === 2 && lesson.investigateDays ? ui.dayRole3Investigate : i === 1 && !lesson.exit ? ui.dayRole2NoCheck : ui[`dayRole${i + 1}`]);
  return (
    <div className="un-days" data-lesson-days={lesson.days}>
      <p className="un-days-count">{pair ? fill(ui.lessonHasWith, { n: lesson.days, with: pair }) : fill(ui.lessonDays, { n: lesson.days })}</p>
      <ol className="un-days-list">
        {rows.map((d, i) => (
          <li key={i}>
            <span className="un-days-day">{fill(ui.dayWord, { n: i + 1 })}</span>
            <span>{role(i) ? <b className="un-days-role">{role(i)}{colon(locale)} </b> : null}{d.join(' · ')}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * A daily block of a preschool theme week (Stage D-4): what it does on each day, as the pre-K designer wrote it for
 * this theme (the unit data, `week`: five lines a week). It replaces the day plan of a K-3 lesson, whose days are
 * built from the slots.
 */
function ThemeWeek({ lesson, ui }: { lesson: UnitLesson; ui: UnitUi }) {
  if (!lesson.week || !ui.weekdays || !ui.themeWeekTitle) return null;
  const days = ui.weekdays.split('|');
  const twoWeeks = lesson.week.length > 5;
  return (
    <div className="un-days un-theme-week" data-lesson-days={lesson.week.length}>
      <p className="un-days-count">{ui.themeWeekTitle}</p>
      <ol className="un-days-list">
        {lesson.week.map((line, i) => (
          <li key={i}>
            <span className="un-days-day">{twoWeeks ? fill(ui.themeWeekDay, { w: Math.floor(i / 5) + 1, day: days[i % 5] }) : days[i % 5]}</span>
            <span>{line}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Lesson({ lesson, locale, ui, codeLinks, readers, pair }: { pair?: number; lesson: UnitLesson; locale: string; ui: UnitUi; codeLinks: Record<string, string>; readers?: ReaderLink }) {
  // a block of a preschool theme week is named for its strand ("Literacy and language"), not numbered
  const block = lesson.strand ? ui[`strand_${lesson.strand}`] : null;
  return (
    <section className="un-lesson" id={`lesson-${lesson.n}`} aria-labelledby={`lesson-${lesson.n}-title`}>
      <header className="un-lesson-head">
        <p className="un-lesson-no">{fill(ui.lessonWord, { n: lesson.n })}</p>
        {block ? <p className="un-lesson-strand">{block}</p> : null}
        <h3 id={`lesson-${lesson.n}-title`} className="un-lesson-title">{softBreaks(lesson.title, locale)}</h3>
        <p className="un-lesson-objective">{lesson.objective}</p>
        <Standards lesson={lesson} ui={ui} codeLinks={codeLinks} />
        {lesson.week ? <ThemeWeek lesson={lesson} ui={ui} /> : <LessonDays lesson={lesson} ui={ui} pair={pair} locale={locale} />}
      </header>

      <div className="un-slots">
        {lesson.tool ? (
          <div className="un-slot">
            <h4 className="un-slot-name">{ui.slotTool}</h4>
            <p className="un-slot-text">
              <a href={`/${locale}/tools/${lesson.tool.slug}`}>{fill(ui.slotToolText, { name: lesson.tool.name })}</a>
            </p>
          </div>
        ) : null}

        {lesson.routine ? (
          <div className="un-slot un-slot-routine">
            <h4 className="un-slot-name">{ui.slotRoutine}</h4>
            <p className="un-slot-text un-routine">{lesson.routine}</p>
          </div>
        ) : null}

        {lesson.paper.length ? (
        <div className="un-slot un-slot-paper">
          <h4 className="un-slot-name">{ui.slotPaper}</h4>
          <ul className="un-pages">
            {lesson.paper.map((p) => (
              <li key={p.core} className="un-page">
                <a className="un-page-thumb" href={paperHref(locale, p.core, p.landing)} aria-hidden="true" tabIndex={-1}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pageThumb(locale, p.core)} alt="" width={120} height={155} loading="lazy" decoding="async" />
                </a>
                <div className="un-page-body">
                  <p className="un-page-title">{p.title}</p>
                  <p className="un-page-levels">
                    <a href={paperHref(locale, p.core, p.landing)}>{lesson.week && ui.pageOpen ? ui.pageOpen : ui.levelCore}</a>
                    {p.easy ? <a href={paperHref(locale, p.easy)}>{ui.levelEasy}</a> : null}
                    {p.hard ? <a href={paperHref(locale, p.hard)}>{ui.levelHard}</a> : null}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        ) : null}

        {lesson.screen ? (
          <div className="un-slot">
            <h4 className="un-slot-name">{ui.slotScreen}</h4>
            <p className="un-slot-text">
              {lesson.screen.kind === 'activity'
                ? <a href={`/${locale}/activities/${lesson.screen.slug}`}>{lesson.screen.title}</a>
                : <a href={pageHref(locale, lesson.screen.slug)}>{fill(lesson.screen.book && ui.slotScreenBook ? ui.slotScreenBook : ui.slotScreenPage, { title: lesson.screen.title })}</a>}
            </p>
            {/* class links (Part 9): the lesson's on-screen page or activity, to a class — only while the switch is on */}
            {lesson.screen.kind === 'activity'
              ? <AssignToClass locale={locale} pageRef={`/${locale}/activities/${lesson.screen.slug}`} compact className="mt-2" />
              : <AssignToClass locale={locale} pageRef={`/${locale}/decks/${lesson.screen.slug}/`} screenDeck={lesson.screen.slug} compact className="mt-2" />}
          </div>
        ) : null}

        {lesson.exit ? (
          <div className="un-slot">
            <h4 className="un-slot-name">{ui.slotExit}</h4>
            <p className="un-slot-text"><a href={pageHref(locale, lesson.exit.slug)}>{fill(ui.slotExitText, { title: lesson.exit.title })}</a></p>
          </div>
        ) : null}

        {readers ? (
          <div className="un-slot">
            <h4 className="un-slot-name">{readers.slot}</h4>
            <p className="un-slot-text"><a href={readers.href}>{readers.text}</a></p>
          </div>
        ) : null}

        {lesson.maker ? (
          <div className="un-slot">
            <h4 className="un-slot-name">{ui.slotMaker}</h4>
            <p className="un-slot-text"><a href={makerAppUrl(lesson.maker.id, locale, lesson.maker.template)}>{fill(ui.slotMakerText, { name: lesson.maker.name })}</a></p>
          </div>
        ) : null}
      </div>

      <aside className="un-note" aria-label={ui.noteTitle}>
        <p className="un-note-title">{ui.noteTitle}</p>
        <dl>
          <dt>{ui.noteMistake}</dt><dd>{softBreaks(lesson.note.mistake, locale)}</dd>
          <dt>{ui.noteWords}</dt><dd>{softBreaks(lesson.note.words, locale)}</dd>
          <dt>{ui.noteWatch}</dt><dd>{softBreaks(lesson.note.watch, locale)}</dd>
          {lesson.check && ui.noteCheck ? <><dt>{ui.noteCheck}</dt><dd>{softBreaks(lesson.check, locale)}</dd></> : null}
        </dl>
      </aside>
    </section>
  );
}

export default async function UnitPage({ locale, unit, ui: texts, plan }: { locale: string; unit: Unit; ui: UnitUi; plan: UnitPlan | null }) {
  // a preschool theme takes the texts written for preschool where the language has them (`<key>_P`: Swedish förskola)
  const ui = unit.subject === THEME_SUBJECT ? preschoolTexts(texts) : unit.grade === 'K' ? gradeTexts(texts, 'K') : texts;
  const codeLinks = await curriculumCodeLinks(locale, unit.grade);
  // a lesson that hands out a reader links to the books of the same set or level (the reader hubs, Part 8.2)
  const readerUi = await getReaderUi(locale);
  const readerLinks: Record<number, ReaderLink> = {};
  if (readerUi) {
    for (const l of unit.lessons) {
      const page = l.paper.find((p) => READER_TYPES.includes(p.type));
      const at = page ? await readerHubHrefForPage(locale, page.core) : null;
      if (!at) continue;
      const text = at.set ? readerUi.unitSlotSet.replace('{n}', String(at.set)) : at.level ? readerUi.unitSlotLevel.replace('{level}', at.level) : readerUi.unitSlotIndex;
      readerLinks[l.n] = { slot: readerUi.unitSlot, text, href: at.href };
    }
  }
  // the unit check of this unit (Part 7), when one is live in the language
  const [check, checkUi] = await Promise.all([getUnitCheck(locale, unit.id), getAssessmentUi(locale)]);
  const [tLevel, tTier] = await Promise.all([
    getTranslations({ locale, namespace: 'seo.educational_level' }),
    getTranslations({ locale, namespace: 'pricingPage.tier' }),
  ]);
  const planName = tTier('name');
  const gate = await getTeacherGate(locale);          // the panel that explains the plan when a Teacher-only file is asked for (Part 11.2)
  const gradeLabel = ui.gradeName ? ui.gradeName : ui[`gradeName_${unit.grade}`] ? ui[`gradeName_${unit.grade}`] : LEVEL_KEY[unit.grade] ? tLevel(LEVEL_KEY[unit.grade]) : unit.grade;
  const subjectLabel = ui[`subject_${unit.subject}_${unit.grade}`] || ui[`subject_${unit.subject}`] || unit.subject;
  const url = canonicalUrl(localePath(locale, 'units', unit.slug));
  // a preschool theme (Stage D-4) has no unit check: its teacher keeps an observation checklist during the week
  const theme = unit.subject === THEME_SUBJECT;

  const count = {
    lessons: unit.lessons.length,
    pages: unit.lessons.reduce((n, l) => n + l.paper.reduce((m, p) => m + 1 + (p.easy ? 1 : 0) + (p.hard ? 1 : 0), 0), 0),
    tools: new Set(unit.lessons.map((l) => l.tool?.key).filter(Boolean)).size,
    screen: unit.lessons.filter((l) => l.screen).length,
    exit: unit.lessons.filter((l) => l.exit).length,
    makers: unit.lessons.filter((l) => l.maker).length,
  };
  const inside = [
    fill(ui.insideLessons, { n: count.lessons }),
    fill(theme && ui.insidePagesTheme ? ui.insidePagesTheme : ui.insidePages, { n: count.pages }),
    // a count of one takes its singular line where the language has one ("1 classroom tool", not "1 classroom tools":
    // 2026-11-25, seen on 14 live English units)
    count.tools ? fill((count.tools === 1 && ui.insideTools_one) || ui.insideTools, { n: count.tools }) : null,
    count.screen ? fill((count.screen === 1 && ui.insideScreen_one) || ui.insideScreen, { n: count.screen }) : null,
    count.exit ? fill((count.exit === 1 && ui.insideExit_one) || ui.insideExit, { n: count.exit }) : null,
    count.makers === count.lessons ? ui.insideMakers : null,
  ].filter(Boolean) as string[];

  const guideHref = teacherFileHref(locale, unitGuideFile(unit));
  const pdfs = unitPdfList(locale, unit);
  const checklistHref = theme ? teacherFileHref(locale, unitChecklistFile(unit)) : null;
  const unitEnd = theme ? ui.themeUnitEnd : unit.endDays && ui[`unitEnd_${unit.endDays}`] ? ui[`unitEnd_${unit.endDays}`] : check ? ((unit.grade === 'K' && ui.unitEnd_K) || ui.unitEnd) : ui.unitEndOwn;

  const teaches = [...new Set(unit.lessons.flatMap((l) => l.standards.filter((s) => s.rel === 'teaches' && s.code).map((s) => standardName(s.framework, s.code))))];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: unit.title,
    description: unit.metaDescription,
    url,
    inLanguage: getHreflangCode(locale),
    educationalLevel: gradeLabel,
    about: subjectLabel,
    provider: { '@type': 'Organization', name: 'LessonCraftStudio', url: 'https://www.lessoncraftstudio.com' },
    teaches: unit.lessons.map((l) => l.objective),
    ...(teaches.length ? { educationalAlignment: teaches.map((t) => ({ '@type': 'AlignmentObject', alignmentType: 'teaches', targetName: t })) } : {}),
    // the page is open to everyone; the two files of the box ".un-teacher" are not (PLAN.md §5 rule 10)
    isAccessibleForFree: false,
    hasPart: [
      ...unit.lessons.map((l) => ({ '@type': 'LearningResource', name: l.title, position: l.n, url: `${url}#lesson-${l.n}`, learningResourceType: 'lesson plan' })),
      { '@type': 'WebPageElement', isAccessibleForFree: false, cssSelector: '.un-teacher' },
    ],
  };
  const tBreadcrumb = await getTranslations({ locale, namespace: 'topicPage.breadcrumb' });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: tBreadcrumb('home'), path: localePath(locale) },
    { name: ui.hubCrumb, path: localePath(locale, 'units') },
    { name: unit.title, path: localePath(locale, 'units', unit.slug) },
  ]);
  // the unit's place in its year plan (a plan lists its units in teaching order)
  const at = plan ? plan.units.findIndex((r) => r.id === unit.id) : -1;
  const prev = plan && at > 0 ? plan.units[at - 1] : null;
  const next = plan && at >= 0 && at < plan.units.length - 1 ? plan.units[at + 1] : null;

  return (
    <main className={`un ${baloo2.variable} ${nunito.variable}`}>
      {gate ? <TeacherGate locale={locale} plan={planName} surface="unit" gate={gate} /> : <TeacherFileClicks surface="unit" />}
      <div className="un-wrap">
        <BreadcrumbTrail locale={locale} trail={[{ label: ui.hubCrumb, href: `/${locale}/units` }, { label: unit.title }]} />
        {unit.status === 'pilot' ? <p className="un-pilot" role="note">{ui.pilotBanner}</p> : null}

        <header className="un-head">
          <p className="un-eyebrow">{[gradeLabel, ...(unit.subject === 'theme' ? [] : [subjectLabel]), ui.unitWord].join(' · ')}</p>
          <h1 className="un-title">{softBreaks(unit.title, locale)}</h1>
          <p className="un-facts">
            <span>{fill(ui.factLessons, { n: countedLessons(unit) })}</span>
            {ui.factExtra && countedLessons(unit) < count.lessons ? <span>{fill(ui.factExtra, { n: count.lessons - countedLessons(unit) })}</span> : null}
            <span>{unit.weeks === 1 ? ui.factWeek : fill(ui.factWeeks, { n: unit.weeks })}</span>
          </p>
          {unitEnd ? <p className="un-unit-end">{unitEnd}</p> : null}
          {unit.remark ? <p className="un-unit-end"><b>{unit.remark}</b></p> : null}
          {plan && at >= 0 ? (
            <p className="un-in-plan">
              {ui.unitInPlan.split('{plan}').map((raw) => fill(raw, { n: at + 1, total: plan.units.length })).map((part, i) => (
                i === 0 ? <span key={i}>{part}</span> : <span key={i}><a href={`/${locale}/units/${plan.slug}`}>{plan.title}</a>{part}</span>
              ))}
            </p>
          ) : null}
        </header>

        <div className="un-top">
          <section className="un-inside" aria-labelledby="un-inside-title">
            <h2 id="un-inside-title">{ui.insideTitle}</h2>
            <ul>{inside.map((s) => <li key={s}>{s}</li>)}</ul>
            <nav className="un-jump" aria-label={ui.jumpTitle}>
              <ol>
                {unit.lessons.map((l) => <li key={l.n}><a href={`#lesson-${l.n}`}>{l.title}</a></li>)}
              </ol>
            </nav>
          </section>

          <section className="un-teacher" aria-labelledby="un-teacher-title">
            <h2 id="un-teacher-title">{ui.teacherTitle}</h2>
            <p>{theme && ui.themeTeacherLead ? ui.themeTeacherLead : ui.teacherLead}</p>
            <UnitBundleButton
              locale={locale}
              guideHref={guideHref}
              pdfs={pdfs}
              fileName={`${unit.slug}.pdf`}
              labels={{ button: ui.bundleBtn, working: ui.bundleWorking, done: ui.bundleDone, failed: ui.bundleFailed }}
            />
            <a className="un-btn un-btn-ghost" href={guideHref} rel="nofollow">{ui.guideBtn}</a>
            {checklistHref && ui.checklistBtn ? <a className="un-btn un-btn-ghost" href={checklistHref} rel="nofollow">{ui.checklistBtn}</a> : null}
            <SaveToCollectionsButton locale={locale} kind="unit" slug={unit.slug} labels={{ button: ui.saveBtn, done: ui.saveDone, open: ui.saveOpen, failed: ui.saveFailed }} />
            <p className="un-teacher-plan">{fill(ui.planNote, { plan: planName })}</p>
            <p className="un-teacher-how">{ui.bundleHow}</p>
          </section>
        </div>

        <h2 className="un-lessons-title">{ui.lessonsTitle}</h2>
        {unit.lessons.map((l) => <Lesson key={l.n} lesson={l} locale={locale} ui={ui} codeLinks={codeLinks} readers={readerLinks[l.n]} pair={unit.lessons.find((x) => x.withLesson === l.n)?.n} />)}

        {check && checkUi ? <UnitCheckSection locale={locale} unit={unit} check={check} ui={uiForGrade(checkUi, unit.grade, unit.subject)} planName={planName} /> : null}

        {prev || next ? (
          <nav className="un-around" aria-label={plan ? plan.title : undefined}>
            {prev ? <a className="un-around-prev" href={`/${locale}/units/${prev.slug}`}>{fill(ui.unitPrev, { title: prev.title })}</a> : <span />}
            {next ? <a className="un-around-next" href={`/${locale}/units/${next.slug}`}>{fill(ui.unitNext, { title: next.title })}</a> : null}
          </nav>
        ) : null}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }} />
    </main>
  );
}
