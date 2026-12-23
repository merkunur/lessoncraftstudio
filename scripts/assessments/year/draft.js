#!/usr/bin/env node
/**
 * The BLUEPRINT of the checks of the year (Daily Teaching System, Part 7.7, Stage C-2): for every grade and subject a
 * check of the beginning, the middle and the end of the year, each a list of parts that are lessons of the year's
 * units. Written from the plans and the live unit checks; the result may then be hand-ruled (below).
 *
 *   node scripts/assessments/year/draft.js --loc=en [--check]
 *     → scripts/assessments/year/<loc>.json      (read by build-checks.js --year)
 *
 * Read: frontend/content/units/units.<loc>.json (plans[]: grade, subject, weeks, units[] with from/to; units[] with
 * their lessons and class days) and frontend/content/assessments/checks.<loc>.json (each unit check's parts).
 *
 *   END        one part per unit of the plan: the unit's central lesson, i.e. the part with the most tasks in its unit
 *              check (a tie: the earlier part)
 *   MIDDLE     one part from each unit whose last class day falls within the first half of the plan's class days (days
 *              as scripts/sub-plans/position.js counts them: a lesson its `days`, else 2, and 3 more at the end of each
 *              unit); topped up to at least MIDDLE_MIN parts with the second-best parts of those same units
 *   BEGINNING  Grades 1-3: the previous grade's END list for the same subject (what should be secure on arrival), at the
 *              level that grade hands out, at most BEGIN_MAX parts (approved plan C-2: 6-8; the parts of the units
 *              taught LAST in the previous grade go first: after the summer they are the least secure). Kindergarten:
 *              an entry check of what a child may already know, from the units that start in the first third of the
 *              plan's weeks, the lessons of counting, numerals and shapes (math) or letters and beginning sounds
 *              (literacy), at the EASY level (1).
 *   A year check takes no writing part: a lesson whose unit-check part is the writing part of a rubric is skipped.
 *   ALTERNATES: every part (but those of the Kindergarten entry check) lists the other parts of its unit's check, best
 *   first; build-checks.js --year cuts the first of them that gives a part when the part's own lesson cannot (its
 *   worksheet has few tasks, and the unit check already prints them all). The part stays one part of its unit.
 *
 * A lesson is named by its key (l.id || l.point: lesson numbers move) and its unit; `n` and `title` are what it is
 * today, for a reader. HAND RULINGS stand in `rulings` of the JSON and survive a new draft: per check id, `drop` (a part
 * named by unit and lesson, with its reason) and `add` (a part named by unit and lesson, with its reason); every ruling
 * carries a `reason`. A part the units file no longer holds makes --check fail.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const loc = arg('loc', 'en');
const OUT = path.join(__dirname, loc + '.json');
const C = (...p) => path.join(REPO, 'frontend', 'content', ...p);
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const unitsFile = readJson(C('units', 'units.' + loc + '.json'));
const checks = readJson(C('assessments', 'checks.' + loc + '.json')).checks;
const rubrics = (() => { const f = path.join(__dirname, '..', 'rubrics', loc + '.json'); return fs.existsSync(f) ? readJson(f) : {}; })();
const before = fs.existsSync(OUT) ? readJson(OUT) : null;

const BUILD_ORDER = ['end', 'middle', 'beginning'];
const GRADES = ['K', '1', '2', '3'];
// (2026-12-08) Sachunterricht: German only (a language without a Sachunterricht plan drafts nothing for it)
// (2026-12-09) science and social studies: English (the plans of science and social studies; health has no plan)
const SUBJECTS = ['math', 'literacy', 'sachunterricht', 'science', 'social'];
const MIDDLE_MIN = 6;
const BEGIN_MAX = 8;
const UNIT_END = 3;                                   // class days at the end of each unit (position.js)
// the lessons of a Kindergarten entry check, by teaching point (what a child may already know when school starts)
// (Stage F-5b, 2026-12-08) per language. A language without Kindergarten (German: Klasse 1-3) gives its FIRST grade the
// entry check. Its lessons are named by their key (l.id || l.point; English: the points of lessons without an id, as before).
const ENTRY_BY_LOC = {
  en: {
    math: ['K:numeral-formation', 'K:count-how-many', 'K:count-out-n', 'K:shape-naming'],
    literacy: ['K:letter-identification', 'K:letter-case', 'K:beginning-sounds'],
    // (2026-12-09) what a child brings to Kindergarten from home and preschool: the parts of the body, the seasons and their
    // weather, what animals eat; the grown-ups who help at school, taking turns, the people of a family. (Not the first
    // lesson of its unit: that lesson is the part of the unit's end-of-year question, and the entry check is built last.)
    science: ['K:human-body', 'K:seasons', 'K:animal-food'],
    social: ['K:take-turns-share', 'K:school-helpers', 'K:many-kinds-of-families'],
  },
  // German Schulanfang: sorting and counting to 10 (the shapes come in by a ruling: the shape unit is
  // taught at the end of Klasse 1); syllables, beginning sounds and the first letters of the Fibel
  de: {
    // (the number line to 10, K-021, is not in it: its level-1 pool of ten numbers is used up by the unit check)
    math: ['1:sort-three-groups', 'K:count-how-many'],
    literacy: ['K:count-syllables', 'K:beginning-sounds', '1:letter-sound-intro#m-und-a'],
    // (2026-12-08) what a child brings from the Kita and the way to school: the rules of a group, crossing the street at
    // the zebra crossing and the green light, the parts of a tree, the animals before winter, what is ripe in autumn
    sachunterricht: ['K:class-rules', 'K:road-safety#zebrastreifen-und-luecken', '1:tree-parts', 'K:fruit-vegetable', 'K:seasons'],
  },
  // (Stage F-6) Swedish: two entry checks. Förskoleklass: what a child brings from förskolan (counting a group, a number
  // of things, where something is; rhymes, syllables, the first sound of a word, the words of a sentence, listening to a story). Årskurs 1: what a child brings from
  // förskoleklass, asked through the first lessons of åk 1 (the numbers to 10 in the ten frame and on the number line,
  // the number houses, more or less, adding two groups; building a word of three sounds, a sound in each box, a word in syllables: the letter lessons of åk 1 are asked by
  // the unit check and the middle and end checks, whose boxes they use up)
  sv: {
    math: ['K:position-words', 'K:count-how-many', 'K:count-out-n', 'K:subitize',
      'K:count-how-many#talen-till-10-i-tiorutan', 'K:before-after-back#talraden-till-10', 'K:number-bonds-k#talhus',
      '1:compare-order-two-digit#storre-mindre-lika', '1:add-within-10-models'],
    literacy: ['K:rhyme', 'K:count-syllables', 'K:beginning-sounds', 'K:spoken-written-words', 'K:story-who-where',
      'K:cvc-build', '1:phoneme-boxes', '1:syllables-split'],
  },
};
// (2026-12-21) a language of its own content team names its entry lessons in year/entry.<loc>.json: { "points": { "math":
// [keys], … }, "byGrade": { "K": { "math": [keys] } } } (keys as above). Never the English list in its place: a language
// without its own list stops at its first entry check.
const ENTRY_FILE = path.join(__dirname, 'entry.' + loc + '.json');
const ENTRY_OWN = fs.existsSync(ENTRY_FILE) ? readJson(ENTRY_FILE) : {};
const ENTRY_POINTS = ENTRY_BY_LOC[loc] || ENTRY_OWN.points || {};
// (Stage G5, 2026-12-17) a grade whose entry check asks other lessons than its language's list: German Vorschule (the
// first year of the German plans for Mathe and Deutsch) asks what a child brings from the Kita, through the first lessons
// of the Vorschule year (where things are, counting what is there, sizes; greeting and listening, noises, same or
// different words, rhymes, the first line forms). Klasse 1 keeps the list above.
const ENTRY_BY_GRADE = {
  de: {
    K: {
      math: ['K:position-words#oben-mitte-unten', 'K:position-words#innen-und-aussen', 'K:position-words#links-und-rechts',
        'K:one-to-one', 'K:count-how-many#zaehlen-und-einkreisen', 'K:compare-size-extremes'],
      literacy: ['K:greet-ask-and-tell', 'K:whole-body-listening', 'K:listening-to-noises', 'K:same-or-different-words',
        'K:rhyme#reimpaare-finden', 'K:pre-writing-strokes#wellen-und-boegen'],
    },
  },
};
const entryPoints = (g, s) => {
  const keys = (((ENTRY_BY_GRADE[loc] || ENTRY_OWN.byGrade || {})[g] || {})[s]) || ENTRY_POINTS[s];
  if (!Array.isArray(keys) || !keys.length) throw new Error('no entry lessons for ' + loc + ' ' + g + ' ' + s + ' (scripts/assessments/year/entry.' + loc + '.json: points.' + s + ')');
  return keys;
};
const { yearSlug: SL, entryGrades: ENTRY_GRADES } = require('../lib/lang').langOf(loc);
const SLUG_GRADE = SL.grade;
const SLUG_SUBJECT = SL.subject;

const units = new Map(unitsFile.units.map((u) => [u.id, u]));
const checkOf = new Map(checks.map((c) => [c.unit, c]));
const keyOf = (l) => l.id || l.point;
// a plan to CHOOSE from (choice: true) is no school year: it has no checks of the year
const planOf = (g, s) => (unitsFile.plans || []).find((p) => String(p.grade) === g && p.subject === s && !p.choice);

/** the parts of a unit's check, best first: most tasks, then the earlier part; the writing part of a rubric never */
function ranked(unitId) {
  const c = checkOf.get(unitId); if (!c) return [];
  const R = rubrics[unitId];
  return c.parts.filter((p) => !(R && R.type === p.type)).slice().sort((x, y) => (y.tasks - x.tasks) || (x.part - y.part));
}
/** a part of the blueprint: the unit, the lesson's key, what it is today */
function partOf(unitId, p, rank, extra) {
  const u = units.get(unitId), l = u.lessons.find((x) => x.n === p.lesson);
  return Object.assign({ unit: unitId, lesson: keyOf(l), n: l.n, title: l.title, type: p.type, rank }, extra || {});
}
/** the units of a plan with the class day on which each ends, and the plan's class days */
function days(plan) {
  let day = 0;
  const rows = [];
  // a planned school year (units/pacing.js, Dutch rekenen 2026-12-22) names the week of its middle check: taught = the units
  // that end before that week, counted in weeks
  if (plan.free) return { rows: plan.units.map((r) => ({ unit: r.id, from: r.from, to: r.to, last: r.to })), of: 2 * (plan.free.find((f) => f.what === 'middle').week - 1) };
  for (const r of plan.units) {
    const u = units.get(r.id); if (!u) continue;
    for (const l of u.lessons) day += l.days || 2;
    day += UNIT_END;
    rows.push({ unit: r.id, from: r.from, to: r.to, last: day });
  }
  return { rows, of: day };
}
const order = (plan) => (a, b) => (plan.units.findIndex((r) => r.id === a.unit) - plan.units.findIndex((r) => r.id === b.unit)) || (a.n - b.n);

function endOf(plan) {
  const parts = [], left = [];
  for (const r of plan.units) {
    const best = ranked(r.id)[0];
    if (best) parts.push(partOf(r.id, best, 1)); else left.push({ unit: r.id, reason: 'the unit has no unit check with a part' });
  }
  return { parts, left };
}
function middleOf(plan) {
  const d = days(plan), half = d.of / 2;
  const taught = d.rows.filter((r) => r.last <= half);
  const parts = taught.map((r) => ranked(r.unit)[0] && partOf(r.unit, ranked(r.unit)[0], 1)).filter(Boolean);
  // topped up in the order of the units with each unit's second-best part
  for (const r of taught) { if (parts.length >= MIDDLE_MIN) break; const p = ranked(r.unit)[1]; if (p) parts.push(partOf(r.unit, p, 2)); }
  return { parts: parts.sort(order(plan)), half, of: d.of, units: taught.map((r) => ({ unit: r.unit, lastDay: r.last })) };
}
/** the first grade of a subject that has a plan in this language (English: Kindergarten; German: Klasse 1) */
const firstGrade = (s) => GRADES.find((g) => planOf(g, s));
// (Stage F-6) a grade whose check of the beginning is an entry check too: Swedish årskurs 1 (förskoleklass is a year of its
// own, not the first grade of school: the check of the start of åk 1 asks the first lessons of åk 1, what a child brings)
// (which grades: `entryGrades` of lib/lang.js, with the reason of each language)
const isEntry = (g, s) => g === firstGrade(s) || ENTRY_GRADES.includes(g);
// (Stage F-6) a plan whose checks of the year wait (Swedish svenska åk 3 waited for its new units until Stage F-5,
// 2026-12-10: none waits now)
const WAITING = {};
function beginningOf(g, s) {
  if (isEntry(g, s)) {
    const plan = planOf(g, s), third = Math.ceil(plan.weeks / 3);
    const parts = [];
    for (const r of plan.units.filter((x) => x.from <= third)) {
      for (const p of ranked(r.id)) {
        const l = units.get(r.id).lessons.find((x) => x.n === p.lesson);
        if (entryPoints(g, s).includes(keyOf(l))) parts.push(partOf(r.id, p, null, { level: 1 }));
      }
    }
    return { parts: parts.sort(order(plan)), from: 'entry', weeks: third };
  }
  const prev = GRADES[GRADES.indexOf(g) - 1];
  const plan = planOf(prev, s);
  const all = endOf(plan).parts;
  const cut = all.length > BEGIN_MAX ? all.slice(BEGIN_MAX) : [];
  return { parts: all.slice(0, BEGIN_MAX), from: 'end-of-' + prev, cut: cut.map((p) => ({ unit: p.unit, lesson: p.lesson, reason: 'a check of the beginning has at most ' + BEGIN_MAX + ' parts (plan C-2); the units taught last in Grade ' + prev + ' go first' })) };
}

// ---- the draft ----
const out = [];
for (const g of GRADES) for (const s of SUBJECTS) {
  const plan = planOf(g, s);
  if (!plan || (WAITING[loc] || []).includes(g + '-' + s)) continue;
  // (the END check of a grade and subject is built first, then the middle, then the beginning: a check keeps clear of the
  // boxes of the checks built before it where the pool allows, and the end check of the year should have the first pick)
  for (const t of BUILD_ORDER) {
    // (nl-units-world-1, 2026-12-23) the check of the beginning of groep 3 in the world subjects waits for the year of groep 2: its parts come from that year's end
    if (t === 'beginning' && loc === 'nl' && g === '1' && /^(science|social)$/.test(s) && !planOf('K', s)) continue;
    const id = 'year-' + g.toLowerCase() + '-' + s + '-' + t;
    const c = { id, grade: g, subject: s, time: t, slug: SL.of(SLUG_GRADE[g], SLUG_SUBJECT[s]), plan: plan.id };
    if (t === 'end') { const e = endOf(plan); c.parts = e.parts; if (e.left.length) c.left = e.left; }
    if (t === 'middle') { const m = middleOf(plan); c.parts = m.parts; c.taughtBy = { half: m.half, of: m.of, units: m.units }; }
    if (t === 'beginning') { const b = beginningOf(g, s); c.parts = b.parts; c.from = b.from; if (b.cut && b.cut.length) c.cut = b.cut; if (b.weeks) c.firstWeeks = b.weeks; }
    out.push(c);
  }
}
// ---- the hand rulings (kept from the file as it was) ----
const rulings = (before && before.rulings) || {};
const problems = [];
for (const [id, r] of Object.entries(rulings)) {
  if (id.startsWith('$')) continue;
  const c = out.find((x) => x.id === id);
  if (!c) { problems.push('a ruling names the check ' + id + ', which is not drafted'); continue; }
  for (const d of r.drop || []) {
    if (!d.reason) problems.push(id + ': a drop without a reason');
    const i = c.parts.findIndex((p) => p.unit === d.unit && p.lesson === d.lesson);
    if (i < 0) { problems.push(id + ': the ruling drops ' + d.unit + ' ' + d.lesson + ', which is not a part'); continue; }
    c.parts.splice(i, 1);
    (c.ruledOut = c.ruledOut || []).push({ unit: d.unit, lesson: d.lesson, reason: d.reason });
  }
  // (a place ruling) the part of a unit takes the first of the named lessons, and the others, in this order, as its only
  // alternates (fix round 2026-11-23: a place ruling may name the LEVEL of the lesson's worksheet its part takes)
  // alternates: an end check that must ask a core skill of the grade (division, rounding, teen numbers) names the lessons
  // of its unit that ask it
  for (const pl of r.place || []) {
    if (!pl.reason) problems.push(id + ': a place ruling without a reason');
    const i = c.parts.findIndex((p) => p.unit === pl.unit);
    if (i < 0) { problems.push(id + ': the ruling places a part of ' + pl.unit + ', which the check has no part of'); continue; }
    const u = units.get(pl.unit), ofCheck = (checkOf.get(pl.unit) || { parts: [] }).parts;
    const ls = (pl.lessons || []).map((key) => { const l = u.lessons.find((x) => keyOf(x) === key); const p = l && ofCheck.find((x) => x.lesson === l.n); return p ? { l, p } : (problems.push(id + ': the ruling places ' + pl.unit + ' ' + key + ', which has no part in its unit check'), null); }).filter(Boolean);
    if (!ls.length) continue;
    c.parts[i] = partOf(pl.unit, ls[0].p, null, Object.assign({ placed: pl.reason }, pl.level ? { level: pl.level } : c.parts[i].level ? { level: c.parts[i].level } : {}, ls.length > 1 ? { alts: ls.slice(1).map(({ l, p }) => ({ lesson: keyOf(l), n: l.n, title: l.title, type: p.type })) } : {}));
  }
  for (const a of r.add || []) {
    if (!a.reason) problems.push(id + ': an add without a reason');
    const u = units.get(a.unit), l = u && u.lessons.find((x) => keyOf(x) === a.lesson);
    const p = l && (checkOf.get(a.unit) || { parts: [] }).parts.find((x) => x.lesson === l.n);
    if (!p) { problems.push(id + ': the ruling adds ' + a.unit + ' ' + a.lesson + ', which has no part in its unit check'); continue; }
    c.parts.push(partOf(a.unit, p, null, Object.assign({ ruled: a.reason }, a.level ? { level: a.level } : {})));
    const plan = planOf(c.time === 'beginning' && !isEntry(c.grade, c.subject) ? GRADES[GRADES.indexOf(c.grade) - 1] : c.grade, c.subject);
    c.parts.sort(order(plan));
  }
  // (no-units-1, 2026-12-22) order: { reason, lessons: [keys] }: the parts of a check stand in this order, not in the order of the
  // plan (an entry check goes from what a child has met before school to what is new); it names every part
  if (r.order) {
    if (!r.order.reason) problems.push(id + ': an order without a reason');
    const at = (p) => r.order.lessons.indexOf(p.lesson);
    for (const p of c.parts) if (at(p) < 0) problems.push(id + ': the order names no place for ' + p.unit + ' ' + p.lesson);
    c.parts.sort((a, b) => at(a) - at(b));
  }
}
// ---- a MIDDLE check below its minimum after a ruling is topped up again with the second-best parts of its taught units
// (never of a unit a ruling took out of it: what made the ruling holds for the unit's other lessons too)
for (const c of out.filter((x) => x.time === 'middle')) {
  const plan = planOf(c.grade, c.subject), ruledUnits = new Set((c.ruledOut || []).map((r) => r.unit));
  // (a unit with the fewest parts first, then in teaching order: the check spreads over its units)
  const count = (u) => c.parts.filter((q) => q.unit === u.unit).length;
  for (const u of c.taughtBy.units.slice().sort((x, y) => (count(x) - count(y)) || (c.taughtBy.units.indexOf(x) - c.taughtBy.units.indexOf(y)))) {
    if (c.parts.length >= MIDDLE_MIN) break;
    if (ruledUnits.has(u.unit)) continue;
    const next = ranked(u.unit).find((x) => !c.parts.some((q) => q.unit === u.unit && q.n === x.lesson));
    if (next) c.parts.push(partOf(u.unit, next, 2, { topUp: 'after a ruling' }));
  }
  const own = (rulings[c.id] || {}).order, at = (p) => { const i = own ? own.lessons.indexOf(p.lesson) : -1; return i < 0 ? 99 : i; };   // (fr-units-world-2, 2026-12-23) ordered(c): the order of a ruling stands here too
  c.parts.sort(order(plan)); if (own) c.parts.sort((a, b) => at(a) - at(b));
}
// ---- the ALTERNATES of a part: the other parts of its unit's check, best first, not already a part of this check. The
// build takes the first that gives a part when the part's own lesson cannot (a worksheet of few tasks — ten teen numbers,
// four number bonds — whose every box the unit check already prints). The Kindergarten entry check has none: its parts
// are the entry skills themselves.
for (const c of out) {
  if (c.time === 'beginning' && isEntry(c.grade, c.subject)) continue;
  for (const p of c.parts) {
    // (a place ruling names its alternates itself; one that is a part of the check by another ruling is not an alternate)
    if (p.ruled) continue;                              // (a part added by a ruling is that lesson, with no alternate)
    if (p.placed) { if (p.alts) { p.alts = p.alts.filter((a) => !c.parts.some((q) => q.unit === p.unit && q.lesson === a.lesson)); if (!p.alts.length) delete p.alts; } continue; }
    const alts = ranked(p.unit).filter((x) => !c.parts.some((q) => q.unit === p.unit && q.n === x.lesson));
    if (alts.length) p.alts = alts.map((x) => { const l = units.get(p.unit).lessons.find((y) => y.n === x.lesson); return { lesson: keyOf(l), n: l.n, title: l.title, type: x.type }; });
  }
}
const text = JSON.stringify({
  $comment: 'The blueprint of the checks of the year (' + loc + '). DRAFTED by scripts/assessments/year/draft.js from the plans (units.' + loc + '.json) and the live unit checks (checks.' + loc + '.json); read by scripts/assessments/build-checks.js --year. Do not edit `checks` by hand: a hand ruling goes in `rulings` (per check id: drop / add, each with a reason) and is applied on every draft.',
  locale: loc,
  rules: { end: 'one part per unit: the part with the most tasks in its unit check (tie: the earlier part)', middle: 'one part per unit whose last class day (lessons days||2, +' + UNIT_END + ' per unit) is within the first half of the plan; topped up to ' + MIDDLE_MIN + ' with second-best parts', beginning: 'Grades 1-3: the previous grade\'s end list, at most ' + BEGIN_MAX + ' parts; ' + (firstGrade('math') === 'K' ? 'Kindergarten' : 'Grade ' + firstGrade('math')) + ': an entry check of ' + Object.values(ENTRY_POINTS).flat().join(', ') + ' at level 1' },
  checks: out,
  rulings,
}, null, 1) + '\n';
if (problems.length) { for (const p of problems) console.log('FAIL  ' + p); process.exit(1); }
if (process.argv.includes('--check')) {
  const have = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') : '';
  if (have !== text) { console.log('FAIL  ' + path.relative(REPO, OUT) + ' is not the draft of today (run draft.js)'); process.exit(1); }
  console.log(loc + ': the blueprint of the year is current');
} else {
  fs.writeFileSync(OUT, text);
  for (const c of out) console.log(c.id.padEnd(30) + c.parts.length + ' parts: ' + c.parts.map((p) => p.unit.replace(/^(k|g\d)-/, '') + ' ' + p.n).join(' · '));
}
