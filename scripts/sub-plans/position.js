/**
 * Where in the school year a teaching point has been taught (Daily Teaching System, Part 5).
 *
 * A sub day is review, never new teaching. The plans of a grade (frontend/content/units/units.<loc>.json → plans)
 * put the units in teaching order; each lesson carries its class days (scripts/units/pacing.js) and each unit ends
 * with three more. A point is "taught" on the last class day of ITS lesson. A pack for the START of the year may use
 * a point of an earlier grade, or one taught within the first third of its plan's class days; a pack for the MIDDLE
 * within the first two thirds; a pack for the END any point of the grade. (Before Part 4.8 the measure was the week
 * in which the whole unit ended; the units file of a language without lesson days is still measured that way.) A point that no plan of its grade teaches (puzzles, drawing, a unit outside every plan) has no place in
 * the year and is allowed at every position. The school year of a point is the one in which the language's own units
 * teach it; the grade in the point's id counts only where no unit of the language holds the point.
 */
'use strict';
const { CALENDAR } = require('../units/pacing.js');

/** point id → { plan, to, of }: the plan week in which the point's unit ends, of how many weeks */
function planWeeks(unitsFile) {
  const out = new Map();
  const unitById = new Map((unitsFile.units || []).map((u) => [u.id, u]));
  const own = new Set();   // points placed by their own lesson
  const inNominal = new Map();   // point → the first further lesson in the school year its id names
  const ORDER_OF = (g) => 'PK123'.indexOf(String(g));
  const nominal = (point) => String(point).split(':')[0];
  // (fr-units-world-1, 2026-12-23) a point with further lessons only, one after the school year its id names and one in or before it
  // (K:natural-made: the CP and a theme of the petite section), stands in the earlier one, whichever plan the file lists first
  const earlier = (p, x, y) => y.grade != null && ORDER_OF(y.grade) > ORDER_OF(nominal(p)) && ORDER_OF(x.grade) <= ORDER_OF(nominal(p));
  // a plan of further units to choose from (choice: true, German Sachunterricht 2026-12-17) is no school year in order
  // and may not be taught at all: a point is placed by the year plans; one that stands ONLY in a choice plan is marked
  // `choice`, and no review day takes it (refusedWeek)
  const choiceOnly = new Map();
  for (const plan of (unitsFile.plans || []).filter((p) => p.choice)) for (const row of plan.units) { const unit = unitById.get(row.id); if (unit) for (const l of unit.lessons) if (!choiceOnly.has(l.point)) choiceOnly.set(l.point, String(unit.grade)); }
  for (const plan of (unitsFile.plans || []).filter((p) => !p.choice)) {
    // the class day on which each lesson is done (Part 4.8: a lesson carries 2 or 3 days, a unit ends with 3), so a
    // point is placed by the day ITS lesson is taught, not by the last week of the whole unit
    const UNIT_END = 3;
    const ofDays = plan.units.reduce((n, row) => { const unit = unitById.get(row.id); return n + (unit ? unit.lessons.reduce((m, l) => m + (l.days || 2), 0) + UNIT_END : 0); }, 0);
    let day = 0;
    for (const row of plan.units) {
      const unit = unitById.get(row.id);
      if (!unit) continue;
      let inUnit = 0;
      // a planned school year (scripts/units/pacing.js, Dutch rekenen 2026-12-22): the week a lesson is done is counted from its
      // own days inside its unit's weeks; a lesson taught together with another is done on that lesson's day; an EXTRA lesson
      // has no place in the year (below: `extra`, no review takes it)
      if (plan.free) {
        const doneOn = new Map();
        for (const l of unit.lessons) { inUnit += l.days; doneOn.set(l.n, inUnit); }
        for (const l of unit.lessons) {
          if (l.extra) continue;
          const on = Math.max(1, doneOn.get(l.withLesson || l.n)), at = { plan: plan.id, to: row.from - 1 + Math.ceil(on / 5), of: plan.weeks, grade: String(unit.grade) };
          if (!l.id) { out.set(l.point, at); own.add(l.point); } else if (!own.has(l.point) && (!out.has(l.point) || earlier(l.point, at, out.get(l.point)))) out.set(l.point, at);
          if (l.id && String(unit.grade) === nominal(l.point) && !inNominal.has(l.point)) inNominal.set(l.point, at);
        }
        continue;
      }
      for (const l of unit.lessons) {
        day += l.days || 2;
        // a point may carry several lessons (Part 12.2). Its place in the year is the place of its OWN lesson (the one
        // without an id); a further lesson, often in a later grade, does not move it. A point that has only further
        // lessons is placed by the first of them.
        // units that run side by side (scripts/units/pacing.js CALENDAR, 2026-12-22): the count of class days in the order of
        // the plan says nothing there; the lesson's own week inside its unit's weeks does
        inUnit += l.days || 2;
        const at = CALENDAR[unit.id]
          ? { plan: plan.id, to: row.from - 1 + Math.ceil(inUnit * unit.weeks / unit.days), of: plan.weeks, grade: String(unit.grade) }
          : { plan: plan.id, to: row.to, of: plan.weeks, day, ofDays, grade: String(unit.grade) };
        if (!l.id) { out.set(l.point, at); own.add(l.point); } else if (!own.has(l.point) && (!out.has(l.point) || earlier(l.point, at, out.get(l.point)))) out.set(l.point, at);
        if (l.id && String(unit.grade) === nominal(l.point) && !inNominal.has(l.point)) inNominal.set(l.point, at);
      }
      day += UNIT_END;
    }
  }
  // the reverse case (2026-12-10, Swedish svenska åk 3): a point whose own lesson stands in a LATER school year than
  // the one its id names, while a further lesson teaches it in that named year (2:spelling-rules: own lesson in åk 3,
  // dubbelteckning in åk 2). The language teaches it first in its named year, so that is its place.
  for (const [p, at] of inNominal) { const o = out.get(p); if (own.has(p) && o && ORDER_OF(o.grade) > ORDER_OF(at.grade)) out.set(p, at); }
  for (const [p, grade] of choiceOnly) if (!out.has(p)) out.set(p, { grade, choice: true });
  for (const unit of unitsFile.units || []) for (const l of unit.lessons) if (l.extra && !out.has(l.point)) out.set(l.point, { grade: String(unit.grade), extra: true });
  // a unit outside every plan still says in which school year of this country its points are taught
  for (const unit of unitsFile.units || []) for (const l of unit.lessons) if (!out.has(l.point)) out.set(l.point, { grade: String(unit.grade) });
  // (nl-units-world-2, 2026-12-23) placed after groep 4 but taught before it: the groep 2 unit nlk-mrt-onze-buurt (batch nl-units-world-k)
  // teaches this point first. Until a unit of its own year holds it, the year its id names counts. The rule falls away by itself then.
  // (fi-units-lit-k) pencil lines: the Finnish theme year of ages 3 to 5 draws them before the unit of esiopetus does, so they are free in every week of esiopetus
  if ((unitsFile.units || []).some((u) => u.id === 'fik-kie-kyna')) out.delete('K:pre-writing-strokes');
  // (it-units-lit-3) the pronouns are practised in class 2 (live substitute lessons, weeks 24 and 26); class 3 takes the possessives of the same point: the year its id names counts
  if ((unitsFile.units || []).some((u) => u.id === 'it3-ita-nomi')) out.delete('2:pronouns');
  if ((unitsFile.units || []).some((u) => u.id === 'nl2-mrt-werk-en-geld')) for (const p of ['K:community-helpers']) if (out.has(p) && !(unitsFile.units || []).some((u) => ORDER_OF(u.grade) <= ORDER_OF(nominal(p)) && u.lessons.some((l) => l.point === p))) out.delete(p);
  return out;
}

const SHARE = { early: 1 / 3, middle: 2 / 3, late: 1 };

/**
 * A WEEK DAY (Part 5.4: a sub day for every week of the grade's longest plan, position 'week' with its week n) may
 * review a point of an earlier grade, a point no plan of the grade teaches, or a point of the grade whose lesson is
 * taught by the END of week n in its own plan: class day <= round(the plan's class days × n / the plan's weeks).
 * A plan shorter than n weeks has taught all its points by then. null when the point may stand in the day.
 */
function refusedWeek(point, packGrade, week, weeks) {
  if (!(Number.isInteger(week) && week >= 1)) return 'a week day without its week';
  const ORDER = 'PK123';
  const w = weeks.get(point.id);
  const taughtIn = w && w.grade != null ? w.grade : String(point.grade);
  const pg = ORDER.indexOf(taughtIn), g = ORDER.indexOf(String(packGrade));
  if (pg < 0 || g < 0) return null;
  if (pg > g) return 'the teaching point is of grade ' + taughtIn + ', later than the pack\'s grade';
  if (w && w.extra) return 'only an extra lesson teaches it, which a class may not do';
  if (w && w.choice) return 'its lessons stand only in a plan of further units to choose from, which a class may not do';
  if (pg < g || !w || w.to == null) return null;
  if (w.day != null && w.ofDays) {
    const lastDay = Math.max(1, Math.round(w.ofDays * week / w.of));
    return w.day > lastDay ? 'its lesson is taught on class day ' + w.day + ' of ' + w.ofDays + ' of ' + w.plan + '; the day of week ' + week + ' reviews what was taught by day ' + lastDay : null;
  }
  return w.to > week ? 'its unit ends in week ' + w.to + ' of ' + w.of + ' of ' + w.plan + '; the day of week ' + week + ' reviews what was taught by then' : null;
}

/**
 * A PRESCHOOL THEME DAY (position 'theme', 2026-12-14: PLAN.md §13 "preschool") reviews one theme unit of the
 * preschool plan: it may take only a point a lesson of that unit teaches. `unit` is the unit (units.<loc>.json).
 */
function refusedTheme(point, unit) {
  if (!unit) return 'a theme day without its theme unit';
  return unit.lessons.some((l) => l.point === point.id) ? null : 'the point is not taught by the theme unit ' + unit.id + ' (a theme day reviews its own theme)';
}

/** null when the point may stand in a pack of this grade and position (a week day: and week; a theme day: and its unit); else the reason it may not */
function refused(point, packGrade, position, weeks, week, unit) {
  if (position === 'week') return refusedWeek(point, packGrade, week, weeks);
  if (position === 'theme') return refusedTheme(point, unit);
  const ORDER = 'PK123';
  // the school year in which THIS country's units teach the point comes before the grade in the point's id (a
  // letter page is Kindergarten work in the US and first-grade work in Germany)
  const w = weeks.get(point.id);
  const taughtIn = w && w.grade != null ? w.grade : String(point.grade);
  const pg = ORDER.indexOf(taughtIn), g = ORDER.indexOf(String(packGrade));
  if (pg < 0 || g < 0) return null;
  if (pg > g) return 'the teaching point is of grade ' + taughtIn + ', later than the pack\'s grade';
  if (w && w.extra) return 'only an extra lesson teaches it, which a class may not do';
  if (pg < g) return null;
  if (!w || w.to == null || !(position in SHARE)) return null;
  if (w.day != null && w.ofDays) {
    const lastDay = Math.max(1, Math.round(w.ofDays * SHARE[position]));
    return w.day > lastDay ? 'its lesson is taught on class day ' + w.day + ' of ' + w.ofDays + ' of ' + w.plan + '; a pack for the ' + position + ' of the year reviews what was taught by day ' + lastDay : null;
  }
  const last = Math.max(1, Math.round(w.of * SHARE[position]));
  return w.to > last ? 'its unit ends in week ' + w.to + ' of ' + w.of + ' of ' + w.plan + '; a pack for the ' + position + ' of the year reviews what was taught by week ' + last : null;
}

// a sub day can fall on any date, and not every child keeps every holiday: no pack hands out a page whose pictures
// belong to one
const HOLIDAY_PAGE = /(christmas|easter|halloween|thanksgiving|valentine|st-patrick|hanukkah|4th-of-july|weihnacht|ostern|nikolaus|advent|fasching|karneval|st-martin|muttertag|valentinstag|erntedank|silvester|fasnacht)/;
// pages no pack hands out because something printed on them is wrong for a class without its teacher (found while
// reading the pages for the week days, Part 5.4; listed for the content-fix session). A page here is skipped like a
// holiday page. None of them is in a pack of Parts 5.1-5.2, so those packs keep their pages.
const SKIP_PAGE = new Set(require('./skip-pages.json').pages.map((x) => x.slug));
// the holiday words of one language's page slugs that HOLIDAY_PAGE cannot take for every language: the Swedish slugs
// write jul, påsk (pask), alla hjärtans dag and 4 juli; "4-juli" is also a German slug, and the German packs were
// chosen without that test, so it holds for Swedish pages only (2026-12-09, the Swedish week lessons)
// German (2026-12-17, the week lessons rebuilt): «4-juli» is the US Independence Day page, no German class keeps it
// French, Dutch, Norwegian (2026-12-21): the holiday words of their page slugs. Sinterklaas,
// Koningsdag, 17. mai and 14 juillet have no picture theme yet; their words stand here so that a page that gets one is left
// out too
const HOLIDAY_PAGE_OF = {
  fr: /(?:^|-)(?:noel|paques|saint-valentin|halloween|action-de-grace|4-juillet|14-juillet|saint-nicolas|epiphanie|galette-des-rois|chandeleur|carnaval|toussaint|fete-des-meres|fete-des-peres|nouvel-an)(?:-|$)/,
  nl: /(?:^|-)(?:kerst|kerstmis|kerstboom|pasen|paas|paasei|paaseieren|valentijnsdag|valentijn|4-juli|sinterklaas|sint-maarten|koningsdag|moederdag|vaderdag|carnaval|oud-en-nieuw|suikerfeest)(?:-|$)/,
  no: /(?:^|-)(?:jul|julaften|juletre|paske|paskeegg|valentinsdag|4-juli|17-mai|fastelavn|lucia|sankthans|morsdag|farsdag|nyttar)(?:-|$)/,
  // Finnish (2026-12-24): the holiday words of its picture themes, then the days a school keeps, for a page that gets one later
  fi: /(?:^|-)(?:joulu|joulun|jouluaatto|joulukuusi|joulupukki|joulukalenteri|paasiainen|paasiaisen|paasiaismuna|paasiaismunat|ystavanpaiva|ystavanpaivan|kiitospaiva|kiitospaivan|heinakuun-4|halloween|vappu|vapun|juhannus|itsenaisyyspaiva|laskiainen|aitienpaiva|isanpaiva|lucia|uusivuosi|pikkujoulu|pyhainpaiva|ystavyyden-paiva)(?:-|$)/,
  sv: /(?:^|-)(?:jul|julafton|julenarhar|pask|alla-hjartans-dag|4-juli|lucia|midsommar)(?:-|$)/,
  de: /(?:^|-)4-juli(?:-|$)/,
  ...require('../daily/languages.js').HOLIDAY };   // (2026-12-28) da, it, es, pt
/** true when a page of this language belongs to a holiday (HOLIDAY_PAGE, and the language's own holiday words) */
const holidayPage = (loc, slug) => HOLIDAY_PAGE.test(slug) || !!(HOLIDAY_PAGE_OF[loc] && HOLIDAY_PAGE_OF[loc].test(slug));
/** the parts of a preschool theme day, in the order of the day (2026-12-14) */
const PRESCHOOL_BLOCKS = ['circle', 'story', 'table', 'movement', 'art', 'calm'];
/**
 * null when the blocks make a pack of this form, else what is wrong. A day (no form): at least five blocks, with
 * reading, writing and math. A lesson: one lesson of one subject, three or four blocks, 35 to 45 minutes, the
 * opening block first and the closing block last. A preschool day (form 'preschool'): circle time, a story read
 * aloud, a table page, a movement game, art and a calm close, in that order, with a page for every child at the
 * table and in art.
 */
function packShape(form, blocks) {
  if (form === 'preschool') {
    if (blocks.map((b) => b.key).join() !== PRESCHOOL_BLOCKS.join()) return 'a preschool day is ' + PRESCHOOL_BLOCKS.join(', ') + ' (it has ' + blocks.map((b) => b.key).join(', ') + ')';
    for (const k of ['table', 'art']) { const b = blocks.find((x) => x.key === k); if (!b.core || b.use !== 'class') return 'the ' + k + ' block of a preschool day has no page for every child'; }
    return null;
  }
  if (form && form !== 'lesson') return 'unknown form ' + form;
  if (!form) {
    if (blocks.length < 5) return blocks.length + ' blocks (at least 5)';
    for (const m of ['reading', 'writing', 'math']) if (!blocks.some((b) => b.key === m)) return 'no ' + m + ' block';
    return null;
  }
  if (blocks.length < 3 || blocks.length > 4) return blocks.length + ' blocks (a lesson has 3 or 4)';
  const min = blocks.reduce((n, b) => n + b.minutes, 0);
  if (min < 35 || min > 45) return min + ' minutes (a lesson has 35 to 45)';
  if (blocks[0].key !== 'morning') return 'a lesson opens with its opening block';
  if (blocks[blocks.length - 1].key !== 'closing') return 'a lesson ends with its closing block';
  return null;
}
module.exports = {
  packShape, PRESCHOOL_BLOCKS, HOLIDAY_PAGE, holidayPage, SKIP_PAGE, planWeeks, refused, refusedWeek, refusedTheme, SHARE };
