/**
 * (Stage F, track T3, 2026-12-13) THE CHECKS ON SCREEN — the pure part: what a teacher sees about each part of a check
 * (the lesson it belongs to and the check's own "what next"), built from the content of the check and of its units.
 * No file, no database, no Next: check-screens.ts (the website) and the local preview (scripts/class-results/dev-server.js)
 * both feed it.
 *
 * The "what next" is the paper teacher page's own (scripts/assessments/build-teacher-pages.js, the table "What to do
 * next"): per part the lesson to teach again, the easier version of its worksheet (or the worksheet itself), the harder
 * version as a challenge, and the lesson's practice on screen.
 */
import type { CheckFamily, CheckInfo, CheckPartInfo } from './store';

/** one part of a check as its content names it (a unit check's part, a part of a check of the year, a placement step) */
export interface CheckPartSource { part: number; unitSlug: string; unitId: string | null; lesson: number; title: string; type: string }
/** the bits of a unit lesson the links come from (content/units/units.<loc>.json) */
export interface LessonSource {
  n: number;
  title: string;
  paper: { type: string; title: string; core: string; easy?: string; hard?: string; landing?: string }[];
  screen?: { kind: 'activity'; slug: string; title: string } | { kind: 'page'; slug: string; title: string };
}
export interface UnitSource { id: string; slug: string; title: string; lessons: LessonSource[] }

/** the parts of a check, from its content entry (checks / year / placement .<loc>.json) */
export function partsOf(family: CheckFamily, check: Record<string, unknown>): CheckPartSource[] {
  if (family === 'unit') {
    const parts = (check.parts || []) as { part: number; lesson: number; title: string; type: string }[];
    return parts.map((p) => ({ part: p.part, unitSlug: String(check.slug), unitId: String(check.unit), lesson: p.lesson, title: p.title, type: p.type }));
  }
  const rows = (family === 'year' ? check.parts : check.steps) as { part?: number; step?: number; unit: string; unitSlug: string; lesson: number; title: string; type: string }[];
  return (rows || []).map((p) => ({ part: (family === 'year' ? p.part : p.step) as number, unitSlug: p.unitSlug, unitId: p.unit, lesson: p.lesson, title: p.title, type: p.type }));
}

/**
 * Per part: the lesson (its unit page, at the lesson) and the check's "what next" links. `unitOf` finds a unit of the
 * language by its slug; `paperHref` is lib/units.ts paperHref (a worksheet's landing when it has one, else the page).
 */
export function checkInfoOf(
  locale: string, id: string, family: CheckFamily, name: string, parts: CheckPartSource[],
  unitOf: (slug: string) => UnitSource | null, paperHref: (locale: string, slug: string, landing?: string) => string,
): CheckInfo {
  const out: CheckPartInfo[] = parts.map((p) => {
    const u = unitOf(p.unitSlug);
    const l = u ? u.lessons.find((x) => x.n === p.lesson) : undefined;
    const paper = l ? (l.paper.find((x) => x.type === p.type) || l.paper[0]) : undefined;
    const screen = l && l.screen ? { title: l.screen.title, href: l.screen.kind === 'activity' ? `/${locale}/activities/${l.screen.slug}` : paperHref(locale, l.screen.slug) } : null;
    return {
      part: p.part,
      unit: family === 'unit' ? null : (u ? u.title : p.unitId),
      lesson: p.lesson,
      title: l ? l.title : p.title,
      href: `/${locale}/units/${p.unitSlug}#lesson-${p.lesson}`,
      // easier: the easier version of the part's worksheet, else the worksheet itself (teach again with it)
      easier: paper ? { title: paper.title, href: paperHref(locale, paper.easy || paper.core, paper.easy ? undefined : paper.landing), easy: !!paper.easy } : null,
      harder: paper && paper.hard ? { title: paper.title, href: paperHref(locale, paper.hard) } : null,
      screen,
    };
  });
  return { id, family, name, parts: out };
}
