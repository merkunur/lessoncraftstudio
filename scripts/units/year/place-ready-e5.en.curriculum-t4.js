#!/usr/bin/env node
/**
 * English E5, place step P4 (2026-12-15): the 14 new page types of the curriculum batch T4 (Level Set ycd; points by
 * scripts/units/year/add-points-t4.en.js) and one preschool lesson of the existing K:talk-rules (K-761, ELOF P-LC 4) go
 * into the English units. A type counts only once a lesson of a live unit hands it out. Every lesson has its teacher
 * note and its hands-on routine: scripts/units/notes/en-curriculum-t4.js (notes/apply.js merges it).
 *
 *   K-3: each type is a NEW lesson right after the lesson it builds on, else at the end of its unit:
 *     k-counting-in-order-to-20  K-772 count and mark: lesson 2, after writing 11 to 20 (it writes a number on each
 *                                picture), before counting up to 20 things (the marking keeps a big count right)
 *     k-healthy-and-safe         K-773 what makes a grown-up trusted: lesson 6, after Trusted Adults and Safe Places
 *     g1-families-long-ago-and-today  G1-802 my timeline: lesson 2, after Family Generations (ordering by age)
 *     g2-communities-near-and-far     G2-777 places around the world: lesson 2, after Winter Traditions (cultural
 *                                     characteristics of places); G2-778 how things move: at the end, after trade
 *     g3-weather-and-climate     G3-841 fair test of a model: at the end, after Which Design Reduces the Damage? (an
 *                                investigation of three sessions, like that lesson: build, test, test again)
 *     g3-maps-world-and-state    G3-842 map and photos: at the end, after Why Climates Differ Around the World
 *   Lesson numbers after an inserted lesson move up by one; every lesson keeps its key (point / id), its definition and
 *   its order among the old lessons (proved below). The stored copies of lesson numbers (checks, sub plans, guides,
 *   class skills, curriculum pages) are derived from units.en.json by builders that run after this placement anyway.
 *
 *   ONE ROW MOVED: LINES-T4.md names k-counting-to-10 for K-772. That unit has 12 lessons already (more than the 9 a
 *   unit may reach by a placement); a split would make a second unit of one lesson (assemble refuses fewer than four)
 *   or move live lessons. So K-772 is lesson 2 of k-counting-in-order-to-20, the next counting unit of the plan (7 + 1).
 *
 *   PRESCHOOL: each page is the SECOND lesson of a daily block of its theme week (assemble.js: a block has at most a
 *   second lesson), its page on a day when no other lesson of its block hands out a page and no page of its kind is
 *   handed out (the day is in the note's `week`):
 *     p-theme-cooking-baking  science  K-768 what is missing (day 2)
 *     p-theme-school          science  K-769 my plan for center time (days 2 and 4, after Our Class Rules)
 *     p-theme-all-about-me    literacy K-774 whole-body listening (day 3) · motor K-770 what could it be (day 1)
 *     p-theme-plants-gardens  science  K-771 my bean journal (day 1, filled in on days 4 and 5)
 *     p-theme-clothes         literacy K-775 listen and color (day 5)
 *     p-theme-zoo             science  K-776 describe and find (day 2)
 *     p-theme-feelings        literacy K-761 our talk rules (day 1)
 *   TWO ROWS MOVED: LINES-T4.md names p-theme-school for K-774 (P-LC 1) and for a talk-rules lesson (P-LC 4) too. Its
 *   literacy block has its second lesson already (word cards, story questions) and its science block takes K-769, so
 *   K-774 goes to the literacy block of p-theme-all-about-me (September too; the week of the body and the five senses:
 *   eyes, ears, mouth, hands, feet) and the talk-rules lesson to the literacy block of p-theme-feelings (September;
 *   how it feels when someone talks over you). No English theme week had a talk-rules lesson. The zoo week's literacy
 *   block is full too: K-776 is the second lesson of its science block (the zoo animals: color, size, body, moves).
 *
 *   node scripts/units/year/place-ready-e5.en.curriculum-t4.js        (refuses to run twice; checks before it writes)
 * Then: notes/apply.js · assemble --loc=en · apply-pacing-to-defs · assemble --loc=en · gates · coverage --loc=en ·
 * curriculum-breadth · status.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const file = (f) => path.join(REPO, f);
const read = (f) => fs.readFileSync(file(f), 'utf8');
const jsonLike = (raw, obj) => {   // keeps the file's indent and line ends
  const indent = (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1];
  let out = JSON.stringify(obj, null, indent); if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
  return out + (/\r?\n$/.test(raw) ? (raw.includes('\r\n') ? '\r\n' : '\n') : '');
};
const NOTES_FILE = 'scripts/units/notes/en-curriculum-t4.js';
const L = (point, type, extra) => Object.assign({ point, types: [type] }, extra || {});

// ---- K-3: a new lesson after the lesson it builds on (`after`: its key), or at the end (`after: null`)
const INSERT = {
  'k-counting-in-order-to-20': { add: [{ after: 'K:numeral-formation#write-11-to-20', lesson: L('K:count-and-mark', 'K-772') }],
    was: 'A three-week Kindergarten math unit: 7 lessons on writing 11 to 20, counting up to 20 things, counting forward and back, counting on, and first, second, third.',
    now: 'A three-week Kindergarten math unit: 8 lessons on writing 11 to 20, one number for each, counting to 20, counting on and back, and first, second, third.' },
  'k-healthy-and-safe': { add: [{ after: 'K:trusted-adults', lesson: L('K:what-makes-a-grown-up-trusted', 'K-773') }],
    was: 'A Kindergarten health unit: 6 lessons on body care, washing hands, everyday and sometimes foods, sleep and play, trusted grown-ups, and crossing the street.',
    now: 'A Kindergarten health unit: 7 lessons on body care, washing hands, everyday foods, sleep and play, trusted grown-ups and what they do, and crossing the street.' },
  'g1-families-long-ago-and-today': { add: [{ after: '1:family-generations', lesson: L('1:my-timeline', 'G1-802') }],
    was: 'A Grade 1 social studies unit: 4 lessons on family generations, clues in an old postcard, asking someone older, and school and play long ago and today.',
    now: 'A Grade 1 social studies unit: 5 lessons on family generations, my own timeline, clues in an old postcard, asking someone older, and school long ago and today.' },
  'g2-communities-near-and-far': { add: [{ after: '2:winter-traditions', lesson: L('2:places-and-ways-of-life', 'G2-777') }, { after: null, lesson: L('2:how-things-move', 'G2-778') }],
    was: 'A Grade 2 social studies unit: 4 lessons on winter traditions families may keep, where things come from, made here and sold there, and why countries trade.',
    now: 'A Grade 2 social studies unit: 6 lessons on winter traditions, places of the world, where things come from, made here, sold there, trade, and how things move.' },
  'g3-weather-and-climate': { add: [{ after: null, lesson: L('3:fair-test-a-model', 'G3-841', { days: 3 }) }],
    was: 'A Grade 3 science unit: 6 lessons on weather data and graphs, seasonal weather, the water cycle, world climates, and designs that reduce weather damage.',
    now: 'A Grade 3 science unit: 7 lessons on weather data, seasonal weather, the water cycle, world climates, designs that reduce weather damage, and a fair test.' },
  'g3-maps-world-and-state': { add: [{ after: null, lesson: L('3:map-and-photos', 'G3-842') }],
    was: 'A Grade 3 social studies unit: 7 lessons on continents and oceans, map scale, grid maps, where people live, resources, living with the land, and climates.',
    now: 'A Grade 3 social studies unit: 8 lessons on continents and oceans, map scale, grid maps, where people live, resources, the land, climates, and maps and photos.' },
};
const ROW_MOVED = { 'K-772': 'k-counting-in-order-to-20', 'K-774': 'p-theme-all-about-me' };
const MAX_LESSONS = 9;

// ---- preschool: a second lesson of a block of the theme week, right after that block's first lesson
const T = (unit, strand, point, pages) => ({ unit, def: { strand, point, id: point + '#' + unit.replace(/^p-theme-/, 'p-'), pages } });
const THEME = [
  T('p-theme-cooking-baking', 'science', 'K:what-is-missing', ['visual-discrimination-easy-k768-6']),
  T('p-theme-school', 'science', 'K:plan-do-review', ['feelings-easy-k769-2']),
  T('p-theme-all-about-me', 'literacy', 'K:whole-body-listening', ['feelings-easy-k774-6']),
  T('p-theme-all-about-me', 'motor', 'K:turn-a-shape-into-a-picture', ['all-about-me-easy-k770-5']),
  T('p-theme-plants-gardens', 'science', 'K:predict-and-observe', ['plants-easy-k771-6']),
  T('p-theme-clothes', 'literacy', 'K:listen-and-follow-directions', ['read-and-color-easy-k775-6']),
  T('p-theme-zoo', 'science', 'K:describe-and-say-more', ['picture-vocabulary-easy-k776-6']),
  T('p-theme-feelings', 'literacy', 'K:talk-rules', ['feelings-easy-k761-2']),   // LINES-T4.md line 15 (ELOF P-LC 4)
];
const STRANDS = ['literacy', 'math', 'science', 'motor'];

// ---- everything is read and checked first
const notes = require(file(NOTES_FILE)).points;
const keyOf = (l) => l.id || l.point;
const newK3 = Object.values(INSERT).flatMap((a) => a.add.map((x) => x.lesson));
const newLessons = newK3.concat(THEME.map((t) => t.def));
const TYPES = require('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/t4/work/types-table.js');
for (const t of TYPES) if (ROW_MOVED[t.id]) t.unit = ROW_MOVED[t.id];
const typeOfPage = (slug) => { const m = /-(k|g\d)(\d{3})(?:-\d+)?$/.exec(slug); return m && (m[1] === 'k' ? 'K-' : 'G' + m[1][1] + '-') + m[2]; };
{ // every T4 type is handed out exactly once, in the unit its row names (or the row moved, see the header)
  const given = new Map();
  for (const [id, a] of Object.entries(INSERT)) for (const x of a.add) given.set(x.lesson.types[0], id);
  for (const t of THEME) { const ty = typeOfPage(t.def.pages[0]); if (TYPES.some((r) => r.id === ty)) given.set(ty, t.unit); }
  if (given.size !== TYPES.length) throw new Error(given.size + ' T4 types placed; the table has ' + TYPES.length);
  for (const t of TYPES) if (given.get(t.id) !== t.unit) throw new Error(t.id + ' is placed in ' + given.get(t.id) + ', its row names ' + t.unit);
}
for (const l of newLessons) {
  const k = keyOf(l), n = notes[k];
  if (!n || !n.title || !n.objective || !n.routine || !n.note || !n.note.mistake || !n.note.words || !n.note.watch) throw new Error('no whole teacher note of ' + k + ' in ' + NOTES_FILE);
  const all = [n.title, n.objective, n.routine, n.note.mistake, n.note.words, n.note.watch].concat(n.week || [], n.check || []).join(' ');
  if (/[‘’“”]/.test(all)) throw new Error('the note of ' + k + ' has curly quotation marks');
  if (/\bfree\b|Premium|\btick/i.test(all)) throw new Error('the note of ' + k + ' says free, Premium or tick');
  if (n.routine.length < 120 || n.routine.length > 450) throw new Error('the routine of ' + k + ': ' + n.routine.length + ' characters (120 to 450)');
  const len = n.objective.length + n.note.mistake.length + n.note.words.length + n.note.watch.length + n.routine.length;
  if (len > 1900) throw new Error('the note of ' + k + ' has ' + len + ' letters');
  if (l.pages && (!Array.isArray(n.week) || n.week.length !== 5 || n.week.some((w) => w.length > 110) || !n.check || n.check.length > 90)) throw new Error('the theme lesson ' + k + ' needs five day lines (110) and a checklist line (90)');
  if (!l.pages && (n.week || n.check)) throw new Error(k + ': only a theme lesson has a week and a checklist line');
}
if (Object.keys(notes).length !== newLessons.length) throw new Error(NOTES_FILE + ' holds ' + Object.keys(notes).length + ' notes for ' + newLessons.length + ' lessons');
for (const [id, a] of Object.entries(INSERT)) {
  if (a.now.length < 110 || a.now.length > 160) throw new Error('description of ' + id + ': ' + a.now.length + ' characters');
  const was = /: (\d+) lessons/.exec(a.was), now = /: (\d+) lessons/.exec(a.now);
  if (!was || !now || Number(now[1]) !== Number(was[1]) + a.add.length) throw new Error('the new description of ' + id + ' counts ' + (now && now[1]) + ' lessons');
}
const allPts = new Map(JSON.parse(read('frontend/content/teaching-graph/points.json')).points.map((p) => [p.id, p]));
const assets = JSON.parse(read('frontend/content/teaching-graph/assets/en.json'));
const decks = new Set(read('out/teaching-graph/decks.tsv').split('\n').filter((x) => x.startsWith('en\t')).map((x) => x.split('\t')[1]));
for (const l of newLessons) {
  const p = allPts.get(l.point); if (!p) throw new Error('no teaching point ' + l.point);
  for (const t of l.types || []) { if (!p.types.includes(t)) throw new Error(t + ' is not a type of ' + l.point); const a = assets.types[t]; if (!a || !(a.p || []).reduce((x, y) => x + y, 0)) throw new Error(t + ' has no published English page'); }
  for (const s of l.pages || []) { if (!decks.has(s)) throw new Error(s + ' is no published English page'); if (!p.types.includes(typeOfPage(s))) throw new Error(s + ' is not a page of ' + l.point); }
}
const out = [];
{
  const f = 'frontend/content/units/defs/en.json', raw = read(f), defs = JSON.parse(raw);
  const unit = (id) => { const u = defs.units.find((x) => x.id === id); if (!u) throw new Error('no unit ' + id); return u; };
  const taught = new Set(defs.units.flatMap((u) => u.lessons.map(keyOf)));
  for (const l of newLessons) if (taught.has(keyOf(l))) throw new Error(keyOf(l) + ' is taught already: this script ran before');
  const before = new Map(defs.units.map((u) => [u.id, JSON.stringify(u.lessons)]));
  const beforeKeys = new Map(defs.units.map((u) => [u.id, u.lessons.map(keyOf)]));
  // the named unit that could not take K-772
  if (unit('k-counting-to-10').lessons.length <= MAX_LESSONS - 1) throw new Error('k-counting-to-10 could take K-772: place it there');
  // K-3 lessons
  for (const [id, a] of Object.entries(INSERT)) {
    const u = unit(id); if (u.metaDescription !== a.was) throw new Error('the description of ' + id + ' is not the one this script replaces: ' + u.metaDescription);
    for (const x of a.add) {
      const l = JSON.parse(JSON.stringify(x.lesson));
      if (x.after == null) u.lessons.push(l);
      else { const at = u.lessons.findIndex((y) => keyOf(y) === x.after); if (at < 0) throw new Error(id + ' has no lesson ' + x.after); u.lessons.splice(at + 1, 0, l); }
    }
    u.metaDescription = a.now;
    if (u.lessons.length > MAX_LESSONS) throw new Error(id + ' has ' + u.lessons.length + ' lessons');
  }
  // preschool blocks
  for (const t of THEME) {
    const u = unit(t.unit); if (u.subject !== 'theme') throw new Error(t.unit + ' is not a theme unit');
    const i = u.lessons.findIndex((x) => x.strand === t.def.strand); if (i < 0) throw new Error(t.unit + ' has no ' + t.def.strand + ' block');
    if (u.lessons.filter((x) => x.strand === t.def.strand).length > 1) throw new Error(t.unit + ': the ' + t.def.strand + ' block has its second lesson already');
    if (t.def.point === 'K:talk-rules' && defs.units.some((x) => x.subject === 'theme' && x.lessons.some((y) => y.point === 'K:talk-rules'))) throw new Error('a theme week has a talk-rules lesson already');
    u.lessons.splice(i + 1, 0, JSON.parse(JSON.stringify(t.def)));
    if (u.lessons.map((x) => STRANDS.indexOf(x.strand)).some((x, j, arr) => x < 0 || (j && x < arr[j - 1]))) throw new Error(t.unit + ': blocks out of order');
  }
  // proof: every lesson that was there keeps its key, its definition and its order among the old lessons
  const added = new Set(newLessons.map(keyOf));
  for (const u of defs.units) {
    const old = u.lessons.filter((l) => !added.has(keyOf(l)));
    if (JSON.stringify(old) !== before.get(u.id)) throw new Error('a lesson of ' + u.id + ' changed');
    if (u.lessons.length !== beforeKeys.get(u.id).length) {
      const moved = beforeKeys.get(u.id).map((k, i) => [i + 1, u.lessons.findIndex((l) => keyOf(l) === k) + 1]).filter(([a, b]) => a !== b);
      console.log(u.id + ': ' + u.lessons.map((l, i) => (i + 1) + ' ' + keyOf(l) + (added.has(keyOf(l)) ? ' (new)' : '')).join(' · ') + (moved.length ? '\n  lesson numbers: ' + moved.map(([a, b]) => a + '->' + b).join(' ') : ''));
    }
  }
  out.push([f, jsonLike(raw, defs)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log(newLessons.length + ' lessons placed (' + newK3.length + ' K-3, ' + THEME.length + ' in theme weeks)');
