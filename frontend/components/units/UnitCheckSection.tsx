/* The unit check of a unit, on the unit's page (Daily Teaching System, Part 7): what the two paper checks cover,
 * the student forms (printables, counted like any download) and the Teacher-only files (answer keys, teacher pages).
 * Everything shown is generated (content/assessments/checks.<loc>.json); the only sentences are the strings of
 * content/assessments/ui.<loc>.json. The section says what the check is and what it is not. */
import { AssessmentUi, UnitCheck, checkFormHref, partLessons } from '@/lib/assessments';
import { teacherFileHref } from '@/lib/teacher-files';
import { fill, type Unit } from '@/lib/units';
import AssignToClass from '@/components/class-results/AssignToClass';
import { classLinksEnabled } from '@/lib/class-links';

export default function UnitCheckSection({ locale, unit, check, ui, planName }: { locale: string; unit: Unit; check: UnitCheck; ui: AssessmentUi; planName: string }) {
  const tasks = (n: number) => (n === 1 ? ui.taskOne : fill(ui.taskMany, { n }));
  const pages = (n: number) => (n === 1 ? ui.pagesOne : fill(ui.pagesMany, { n }));
  const file = (name: string) => teacherFileHref(locale, `checks/${check.unit}/${name}`);
  // the lesson the writing, speaking or observation part looks at IS in the check: it stands with that part, not among the lessons left out
  const partOf = partLessons(locale, unit, check), left = check.notCovered.filter((n) => !partOf.includes(n)), ownLeft = ui[`notCovered_${check.unit}`];
  return (
    <section className="un-check" id="unit-check" aria-labelledby="un-check-title">
      <h2 id="un-check-title">{ui[`sectionTitle_${check.unit}`] ?? ui.sectionTitle}</h2>
      <p className="un-check-lead">{ui[`sectionLead_${check.unit}`] ?? ui.sectionLead}</p>
      <ul className="un-check-parts">
        {check.parts.map((p) => (
          <li key={p.part}>
            <a href={`#lesson-${p.lesson}`}>{fill(ui.partLine, { part: p.part, lesson: p.lesson, title: p.title })}</a>{(p.also ?? []).map((x) => <span key={x.lesson}>, <a href={`#lesson-${x.lesson}`}>{fill(ui.lessonRef, { n: x.lesson })}: {x.title}</a></span>)}{' '}
            <span>({tasks(p.tasks)})</span>
          </li>
        ))}
        {check.writing && ui.writingLine ? <li><span>{fill((check.writing.observe && ((check.writing.ui && check.writing.ui.observeLine) || ui.observeLine)) || ui.writingLine, { part: check.writing.part, n: check.writing.points.length })}</span>{partOf.map((n, i) => <span key={n}>{i ? ', ' : ' '}<a href={`#lesson-${n}`}>{fill(ui.lessonRef, { n })}: {unit.lessons.find((l) => l.n === n)?.title}</a></span>)}</li> : null}
      </ul>
      {(ownLeft ? check.notCovered : left).length ? <p className="un-check-left">{fill(ownLeft ?? ui.notCovered, { lessons: left.map((n) => fill(ui.lessonRef, { n })).join(', ') })}</p> : null}
      <div className="un-check-files">
        <a className="un-check-btn" href={checkFormHref(locale, check.unit, 'a')} rel="nofollow">{ui.formA} · {pages(check.forms.A.pages)}</a>
        <a className="un-check-btn" href={checkFormHref(locale, check.unit, 'b')} rel="nofollow">{ui.formB} · {pages(check.forms.B.pages)}</a>
      </div>
      {classLinksEnabled() ? (
        <div className="un-check-files un-check-assign">
          <AssignToClass locale={locale} check={{ id: check.unit, form: 'a' }} compact />
          <AssignToClass locale={locale} check={{ id: check.unit, form: 'b' }} compact />
        </div>
      ) : null}
      {classLinksEnabled() && ui.screenNote ? <p className="un-check-note">{ui.screenNote}</p> : null}
      <p className="un-check-note">{ui.formsNote}</p>
      <div className="un-check-files">
        <a className="un-check-btn un-check-btn-line" href={file('key-a')} rel="nofollow">{ui.keyA}</a>
        <a className="un-check-btn un-check-btn-line" href={file('key-b')} rel="nofollow">{ui.keyB}</a>
        <a className="un-check-btn un-check-btn-line" href={file('teacher-pages')} rel="nofollow">{ui.teacherPages}</a>
      </div>
      <p className="un-check-note">{fill(ui.teacherNote, { plan: planName })}</p>
      <p className="un-check-honest">{ui.sectionHonest}</p>
      {ui.hubLinkFromUnits ? <p className="un-check-note"><a href={`/${locale}/assessments`}>{ui.hubCrumb}</a></p> : null}
    </section>
  );
}
