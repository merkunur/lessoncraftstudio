#!/usr/bin/env node
/**
 * English E5, place step P1 (2026-12-14): the 41 new page types of the curriculum batch T1 (Level Set yca; points by
 * scripts/units/year/add-points-t1.en.js) and 14 decided lessons go into the English units. A type counts only once a
 * lesson of a live unit hands it out. Every lesson has its teacher note and its hands-on routine:
 * scripts/units/notes/en-curriculum-t1.js (notes/apply.js merges it).
 *
 *   NEW Grade 3 units
 *     Money, Choices and Work (social studies, after Clues From the Past, last in the plan)  G3-790 791 792 793 794
 *     Clues From the Past (social studies, after Our Community Then and Now)                  G3-797 799 798 800 801
 *     Wellness and Health Care (health)                                                        G3-803 802 805 804 806 807 808
 *     Healthy Decisions, Goals and Speaking Up (health)                                        G3-817 818 819 820 809 810 811 812
 *   APPENDED to the end of a unit (no lesson of it changes its number)
 *     k-sink-float-boats G1 K-752 · g2-our-class-and-community G2-757 · g3-how-our-government-works G3-787 ·
 *     g3-citizens-rules-and-laws G3-788, G3-789 · g3-maps-world-and-state G3-795, G3-796 ·
 *     g2-healthy-choices-and-goals G2-758, G2-759 · g3-safe-kind-and-ready-to-help G3-813 814 815 816 ·
 *     k-shapes K:draw-shapes (K-372, K.G.B.5)
 *   INSERTED (the one exception, by the order of the standards): g3-area-perimeter-volume
 *     G3-785 unit squares (3.MD.C.5) becomes lesson 1, before counting squares and multiplying (3.MD.C.6-7.a);
 *     G3-786 split a rectangle (3.MD.C.7.c) follows multiplying the side lengths (7.b), before the L-shape (7.d).
 *     Lesson numbers 1-8 of the unit become 2, 3, 5-10. Every stored copy of a lesson number of this unit is DERIVED
 *     from units.en.json by a builder that has to run after this placement anyway (the new lessons enter it too):
 *     assessments/checks.en.json + year.en.json (scripts/assessments), class-skills/en.json
 *     (scripts/class-results/build-skill-index.js), curriculum-pages/pages.en.json (scripts/curriculum-pages/assemble.js),
 *     the teacher guide and the sub plans. Lesson KEYS (point / id), which notes, checks and crosswalks use, do not change.
 *   ADDED to an existing lesson: G2-756 joins the read-and-build lesson of g2-place-value-to-1000 (third page type);
 *     G1-564 / G1-563 already are lessons 1 and 2 of g1-tens-and-ones: they now name 1.NBT.B.2.b / 1.NBT.B.2.c.
 *   PRESCHOOL: 13 objectives of the preschool band as a SECOND lesson of a daily block of a theme week (assemble.js
 *     accepts a block's second lesson since 2026-12-14), each with its exact pages, its week and its checklist line.
 *
 *   node scripts/units/year/place-ready-e5.en.curriculum-t1.js        (refuses to run twice; checks before it writes)
 * Then: notes/apply.js · assemble --loc=en · gates · coverage --loc=en · curriculum-breadth · status.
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
const NOTES_FILE = 'scripts/units/notes/en-curriculum-t1.js';
const L = (point, type) => ({ point, types: [type] });

// ---- the new units (each a real, live unit; weeks as assemble.js will count them: 2 sessions a lesson + 3 end days)
const NEW_UNITS = [
  { after: 'g3-our-community-then-and-now', plan: 'plan-3-social', planAfter: 'g3-our-community-then-and-now',
    def: { id: 'g3-clues-from-the-past', slug: 'clues-from-the-past-grade-3-social-studies-unit', status: 'live', grade: '3', subject: 'social', title: 'Clues From the Past',
      metaTitle: 'Clues From the Past: Grade 3 Social Studies Unit',
      metaDescription: 'A Grade 3 social studies unit: 5 lessons on questions about people who made a change, who made a source and why, comparing sources, and claims with evidence.',
      weeks: 7,
      lessons: [L('3:questions-about-change-makers', 'G3-797'), L('3:who-made-a-source', 'G3-799'), L('3:two-sources-one-event', 'G3-798'), L('3:three-sources-ask-answer', 'G3-800'), L('3:claim-about-the-past', 'G3-801')] } },
  { after: 'g3-clues-from-the-past', plan: 'plan-3-social', planAfter: 'g3-clues-from-the-past',
    def: { id: 'g3-money-choices-and-work', slug: 'money-choices-and-work-grade-3-social-studies-unit', status: 'live', grade: '3', subject: 'social', title: 'Money, Choices and Work',
      metaTitle: 'Money, Choices and Work: Grade 3 Social Studies Unit',
      metaDescription: 'A Grade 3 social studies unit: 5 lessons on the benefits and costs of a choice, incentives, why workers specialize, barter and money, and profit at a fair.',
      weeks: 7,
      lessons: [L('3:benefits-and-costs', 'G3-790'), L('3:incentives', 'G3-791'), L('3:workers-specialize', 'G3-792'), L('3:barter-or-money', 'G3-793'), L('3:profit-at-the-fair', 'G3-794')] } },
  { after: 'g3-safe-kind-and-ready-to-help', plan: null,
    def: { id: 'g3-wellness-and-health-care', slug: 'wellness-and-health-care-grade-3-unit', status: 'live', grade: '3', subject: 'health', title: 'Wellness and Health Care',
      metaTitle: 'Grade 3 Health Lesson Plans: Wellness and Health Care',
      metaDescription: 'A Grade 3 health unit: 7 lessons on the parts of wellness, strengths and supports, our surroundings, asthma and allergies, when to get care, and health claims.',
      weeks: 17,
      lessons: [L('3:parts-of-wellness', 'G3-803'), L('3:strengths-and-supports', 'G3-802'), L('3:surroundings-and-health', 'G3-805'), L('3:health-conditions', 'G3-804'), L('3:when-to-get-care', 'G3-806'), L('3:handle-health-influences', 'G3-807'), L('3:trust-a-health-claim', 'G3-808')] } },
  { after: 'g3-wellness-and-health-care', plan: null,
    def: { id: 'g3-decisions-goals-speaking-up', slug: 'healthy-decisions-goals-and-speaking-up-grade-3-unit', status: 'live', grade: '3', subject: 'health', title: 'Healthy Decisions, Goals and Speaking Up',
      metaTitle: 'Grade 3 Health Lessons: Decisions, Goals and Speaking Up',
      metaDescription: 'A Grade 3 health unit: 8 lessons on quick and careful decisions, when to ask a grown-up, options and outcomes, goals and barriers, and speaking up for health.',
      weeks: 19,
      lessons: [L('3:quick-or-careful-decision', 'G3-817'), L('3:decide-alone-or-ask', 'G3-818'), L('3:options-and-outcomes', 'G3-819'), L('3:look-back-on-a-decision', 'G3-820'), L('3:supports-and-barriers', 'G3-809'), L('3:when-to-speak-up', 'G3-810'), L('3:team-up-for-health', 'G3-811'), L('3:health-message', 'G3-812')] } },
];

// ---- lessons appended to the END of a unit, and the unit's description (was → now)
const APPEND = {
  'k-sink-float-boats': { lessons: [L('K:boat-problem', 'K-752')],
    was: 'A Kindergarten science and engineering unit: 4 lessons on what sinks or floats, planning a boat for a bear, building and testing it, and comparing boats.',
    now: 'A Kindergarten science and engineering unit: 5 lessons on what sinks or floats, planning, building, testing, and comparing boats, and a new boat problem.' },
  'g2-our-class-and-community': { lessons: [L('2:who-does-what-in-town', 'G2-757')],
    was: 'A Grade 2 social studies unit: 4 lessons on a class agreement, laws in our community, local, state and national government, and services government provides.',
    now: 'A Grade 2 social studies unit: 5 lessons on a class agreement, community laws, local, state and national government, its services, and working together in town.' },
  'g3-how-our-government-works': { lessons: [L('3:citizens-take-part', 'G3-787')],
    was: 'A Grade 3 social studies unit: 5 lessons on local, state and national government, the three branches, taxes, ways to decide, and a community problem.',
    now: 'A Grade 3 social studies unit: 6 lessons on local, state and national government, the three branches, taxes, ways to decide, a community problem, and citizens.' },
  'g3-citizens-rules-and-laws': { lessons: [L('3:working-together-benefits-challenges', 'G3-788'), L('3:see-a-question-differently', 'G3-789')],
    was: 'A Grade 3 social studies unit: 4 lessons on civic virtues at school, the Constitution and a class constitution, deciding together, and how people change laws.',
    now: 'A Grade 3 social studies unit: 6 lessons on civic virtues, the Constitution, deciding together, changing laws, working together, and differing points of view.' },
  'g3-maps-world-and-state': { lessons: [L('3:living-with-the-land', 'G3-795'), L('3:why-climates-differ', 'G3-796')],
    was: 'A Grade 3 social studies unit: 5 lessons on continents and oceans, map scale, a grid map of our community, where people live and why, and towns near resources.',
    now: 'A Grade 3 social studies unit: 7 lessons on continents and oceans, map scale, grid maps, where people live, resources, living with the land, and climates.' },
  'g2-healthy-choices-and-goals': { lessons: [L('2:sway-health-choices', 'G2-758'), L('2:steps-to-a-health-goal', 'G2-759')],
    was: 'A Grade 2 health unit: 7 lessons on body, feelings, and friendships, habits, what influences choices, reading ads, setting a goal, and seeing a doctor.',
    now: 'A Grade 2 health unit: 9 lessons on body, feelings, and friendships, habits, influences on choices, ads, health goals and their steps, and seeing a doctor.' },
  'g3-safe-kind-and-ready-to-help': { lessons: [L('3:active-listening', 'G3-813'), L('3:ask-and-offer-help', 'G3-814'), L('3:boundaries', 'G3-815'), L('3:kind-words-online', 'G3-816')],
    was: 'A Grade 3 health unit: 5 lessons on naming and calming big feelings, solving a conflict, saying no, a home fire escape plan, and trusted adults who can help.',
    now: 'A Grade 3 health unit: 9 lessons on feelings, conflicts, saying no, a fire escape plan, trusted adults, listening, asking for help, boundaries, and kind words.' },
  'k-shapes': { lessons: [L('K:draw-shapes', 'K-372')],
    was: 'A three-week Kindergarten math unit: 6 lessons on naming shapes, counting sides, flat and solid shapes, naming solids, tangram pieces, and mirror pictures.',
    now: 'A three-week Kindergarten math unit: 7 lessons on naming shapes, counting sides, flat and solid shapes, naming solids, tangrams, mirror pictures, and drawing.' },
};
// ---- the area unit: two lessons inserted where the standards put them (see the head)
const AREA = { unit: 'g3-area-perimeter-volume',
  first: L('3:unit-squares', 'G3-785'),
  split: L('3:area-split-rectangle', 'G3-786'), splitAfter: '3:area-model#area-of-a-rectangle-multiply-the-side-lengths',
  was: 'A four-week Grade 3 math unit: 8 lessons on area, from counting squares to multiplying sides, L-shapes, perimeter with a missing side, and cubes in a solid.',
  now: 'A five-week Grade 3 math unit: 10 lessons on area, from unit squares to multiplying sides, splitting a rectangle, L-shapes, perimeter, and cubes in a solid.' };
// ---- a page type joins an existing lesson; existing lessons name the objectives their pages teach
const JOIN = { unit: 'g2-place-value-to-1000', key: '2:read-build-3-digit', type: 'G2-756' };
const STANDARDS = { unit: 'g1-tens-and-ones', set: {
  '1:tens-and-ones#teen-numbers-one-ten-and-some-ones': ['1.NBT.B.2', '1.NBT.B.2.b'],
  '1:tens-and-ones#count-the-tens': ['1.NBT.B.2', '1.NBT.B.2.c'] } };
// ---- preschool: a second lesson of a block of the theme week, right after that block's first lesson
const T = (unit, strand, point, pages, titles) => ({ unit, def: Object.assign({ strand, point, id: point + '#' + unit.replace(/^p-theme-/, 'p-'), pages }, titles ? { titles } : {}) });
const THEME = [
  T('p-theme-all-about-me', 'science', 'K:space-bubble', ['feelings-k710']),
  T('p-theme-camping', 'science', 'K:spot-the-difference', ['find-the-differences-easy-k397-3']),
  T('p-theme-friendship-valentines', 'science', 'K:kind-words', ['feelings-k709-2']),
  T('p-theme-weather', 'literacy', 'K:make-the-sentence-longer', ['sentence-building-easy-k657-7']),
  T('p-theme-zoo', 'literacy', 'K:count-syllables', ['phonological-awareness-k234-2']),
  T('p-theme-post-office', 'literacy', 'K:left-to-right', ['reading-comprehension-easy-k667-7']),
  T('p-theme-space', 'literacy', 'K:beginning-sounds', ['letter-of-the-week-easy-k317-39-r'], { 'letter-of-the-week-easy-k317-39-r': 'Letter of the Week: Rr' }),
  T('p-theme-school', 'literacy', 'K:story-questions', ['reading-comprehension-easy-k652-7']),
  T('p-theme-bugs', 'math', 'K:subitize', ['counting-frames-fruits-k018']),
  T('p-theme-pond', 'math', 'K:take-away', ['counting-frames-easy-k451-7']),
  T('p-theme-fall-forest', 'math', 'K:patterns', ['patterns-fruits-k046']),
  T('p-theme-construction', 'math', 'K:shape-naming', ['tangram-k359', '2d-shapes-easy-k368-8']),
  T('p-theme-toys', 'math', 'K:position-words', ['position-words-toys-k067', 'position-words-shapes-k064']),
];
const STRANDS = ['literacy', 'math', 'science', 'motor'];

// ---- everything is read and checked first
const notes = require(file(NOTES_FILE)).points;
const keyOf = (l) => l.id || l.point;
const newLessons = [].concat(NEW_UNITS.flatMap((u) => u.def.lessons), Object.values(APPEND).flatMap((a) => a.lessons), [AREA.first, AREA.split], THEME.map((t) => t.def));
for (const l of newLessons) {
  const k = keyOf(l), n = notes[k];
  if (!n || !n.title || !n.objective || !n.routine || !n.note || !n.note.mistake || !n.note.words || !n.note.watch) throw new Error('no whole teacher note of ' + k + ' in ' + NOTES_FILE);
  const all = [n.title, n.objective, n.routine, n.note.mistake, n.note.words, n.note.watch].concat(n.week || [], n.check || []).join(' ');
  if (/[‘’“”]/.test(all)) throw new Error('the note of ' + k + ' has curly quotation marks');
  if (/\bfree\b|Premium/i.test(all)) throw new Error('the note of ' + k + ' says free or Premium');
  if (n.routine.length < 120 || n.routine.length > 450) throw new Error('the routine of ' + k + ': ' + n.routine.length + ' characters (120 to 450)');
  const len = n.objective.length + n.note.mistake.length + n.note.words.length + n.note.watch.length + n.routine.length;
  if (len > 1900) throw new Error('the note of ' + k + ' has ' + len + ' letters');
  if (l.pages && (!Array.isArray(n.week) || n.week.length !== 5 || n.week.some((w) => w.length > 110) || !n.check || n.check.length > 90)) throw new Error('the theme lesson ' + k + ' needs five day lines (110) and a checklist line (90)');
}
if (Object.keys(notes).length !== newLessons.length) throw new Error(NOTES_FILE + ' holds ' + Object.keys(notes).length + ' notes for ' + newLessons.length + ' lessons');
const descriptions = [].concat(NEW_UNITS.map((u) => [u.def.id, u.def.metaDescription]), Object.entries(APPEND).map(([id, a]) => [id, a.now]), [[AREA.unit, AREA.now]]);
for (const [id, d] of descriptions) if (d.length < 110 || d.length > 160) throw new Error('description of ' + id + ': ' + d.length + ' characters');
for (const u of NEW_UNITS) if (u.def.metaTitle.length > 60) throw new Error('meta title of ' + u.def.id + ': ' + u.def.metaTitle.length);
const allPts = new Map(JSON.parse(read('frontend/content/teaching-graph/points.json')).points.map((p) => [p.id, p]));
const assets = JSON.parse(read('frontend/content/teaching-graph/assets/en.json'));
for (const l of newLessons.concat([{ point: JOIN.key, types: [JOIN.type] }])) {
  const p = allPts.get(l.point); if (!p) throw new Error('no teaching point ' + l.point);
  for (const t of l.types || []) { if (!p.types.includes(t)) throw new Error(t + ' is not a type of ' + l.point); const a = assets.types[t]; if (!a || !(a.p || []).reduce((x, y) => x + y, 0)) throw new Error(t + ' has no published English page'); }
}
const out = [];
{
  const f = 'frontend/content/units/defs/en.json', raw = read(f), defs = JSON.parse(raw);
  const unit = (id) => { const u = defs.units.find((x) => x.id === id); if (!u) throw new Error('no unit ' + id); return u; };
  const taught = new Set(defs.units.flatMap((u) => u.lessons.map(keyOf)));
  for (const l of newLessons) if (taught.has(keyOf(l))) throw new Error(keyOf(l) + ' is taught already: this script ran before');
  // new units, each after its neighbour; social units into their plan
  for (const u of NEW_UNITS) {
    if (defs.units.some((x) => x.id === u.def.id || x.slug === u.def.slug)) throw new Error('the unit ' + u.def.id + ' exists already');
    defs.units.splice(defs.units.indexOf(unit(u.after)) + 1, 0, JSON.parse(JSON.stringify(u.def)));
    if (u.plan) { const p = defs.plans.find((x) => x.id === u.plan); if (!p) throw new Error('no plan ' + u.plan); const at = p.units.indexOf(u.planAfter); if (at < 0) throw new Error(u.plan + ' has no ' + u.planAfter); p.units.splice(at + 1, 0, u.def.id); }
  }
  // appended lessons
  for (const [id, a] of Object.entries(APPEND)) {
    const u = unit(id); if (u.metaDescription !== a.was) throw new Error('the description of ' + id + ' is not the one this script replaces: ' + u.metaDescription);
    u.lessons.push(...a.lessons.map((l) => JSON.parse(JSON.stringify(l)))); u.metaDescription = a.now;
  }
  // the area unit
  {
    const u = unit(AREA.unit); if (u.metaDescription !== AREA.was) throw new Error('the description of ' + AREA.unit + ' is not the one this script replaces');
    const before = u.lessons.map(keyOf);
    u.lessons.unshift(JSON.parse(JSON.stringify(AREA.first)));
    const at = u.lessons.findIndex((l) => keyOf(l) === AREA.splitAfter); if (at < 0) throw new Error(AREA.unit + ' has no ' + AREA.splitAfter);
    u.lessons.splice(at + 1, 0, JSON.parse(JSON.stringify(AREA.split)));
    u.metaDescription = AREA.now;
    // proof of the renumbering: every old lesson keeps its key, its order among the old lessons and its definition
    const after = u.lessons.map(keyOf).filter((k) => before.includes(k));
    if (after.join('|') !== before.join('|')) throw new Error('the old lessons of ' + AREA.unit + ' changed their order');
    console.log(AREA.unit + ': ' + u.lessons.map((l, i) => (i + 1) + ' ' + keyOf(l)).join(' · '));
    console.log('  lesson numbers: ' + before.map((k, i) => (i + 1) + '->' + (u.lessons.findIndex((l) => keyOf(l) === k) + 1)).join(' '));
  }
  // a page type joins a lesson
  {
    const l = unit(JOIN.unit).lessons.find((x) => keyOf(x) === JOIN.key); if (!l) throw new Error(JOIN.unit + ' has no lesson ' + JOIN.key);
    if (l.types.includes(JOIN.type)) throw new Error(JOIN.type + ' is in ' + JOIN.key + ' already: this script ran before');
    if (l.types.length >= 3) throw new Error(JOIN.key + ' has no room for a page'); l.types.push(JOIN.type);
  }
  for (const [k, s] of Object.entries(STANDARDS.set)) { const l = unit(STANDARDS.unit).lessons.find((x) => keyOf(x) === k); if (!l) throw new Error('no lesson ' + k); l.standards = s; }
  // preschool blocks
  for (const t of THEME) {
    const u = unit(t.unit); if (u.subject !== 'theme') throw new Error(t.unit + ' is not a theme unit');
    const i = u.lessons.findIndex((x) => x.strand === t.def.strand); if (i < 0) throw new Error(t.unit + ' has no ' + t.def.strand + ' block');
    if (u.lessons.filter((x) => x.strand === t.def.strand).length > 1) throw new Error(t.unit + ': the ' + t.def.strand + ' block has its second lesson already');
    u.lessons.splice(i + 1, 0, JSON.parse(JSON.stringify(t.def)));
    if (u.lessons.map((x) => STRANDS.indexOf(x.strand)).some((x, j, a) => x < 0 || (j && x < a[j - 1]))) throw new Error(t.unit + ': blocks out of order');
  }
  out.push([f, jsonLike(raw, defs)]);
  for (const u of NEW_UNITS) console.log('new ' + u.def.id + ' (' + u.def.lessons.length + ' lessons)' + (u.plan ? ' in ' + u.plan + ': ' + defs.plans.find((x) => x.id === u.plan).units.join(' > ') : ' (no year plan: English health has none)'));
}

// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log(newLessons.length + ' lessons placed (' + NEW_UNITS.length + ' new units), ' + JOIN.type + ' joined ' + JOIN.key + ', 2 lessons name their objectives');
