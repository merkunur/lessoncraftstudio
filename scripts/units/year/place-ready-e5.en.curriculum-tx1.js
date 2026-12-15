#!/usr/bin/env node
/**
 * English E5, Texas health batch TX1 (2026-12-15): the 55 new health page types K-800..808, G1-830..841, G2-800..817
 * and G3-870..885 (Level Sets; points by scripts/units/year/add-points-tx1.en.js, 54 new points and G3-882 joined to
 * 3:media-safety) go into the English health units. A type counts only once a lesson of a live unit hands it out.
 * Every lesson has its teacher note and its hands-on routine: scripts/units/notes/en-curriculum-tx1.js (notes/apply.js
 * merges it).
 *
 *   Each type is a NEW lesson right after the lesson it builds on, else at the end of its unit. A unit that would pass
 *   9 lessons is split: the second unit comes right after the first (health units belong to no plan) and gets its own
 *   title, slug and description; the first unit keeps its lessons and, when nothing is added to it, its description.
 *     k-healthy-and-safe        K-800 bug bites after Germ Busters, K-801 water and portions after Healthy Food (7 -> 9)
 *       + k-keeping-safe        K-802 food allergies, K-803 safety gear, K-804 safe places to play, K-805 my address,
 *                               K-806 harmful things, K-808 bullying (6)
 *     k-feelings-and-friends    K-807 making a new friend after Kind Words (5 -> 6)
 *     g1-staying-safe           G1-839 a grown-up's phone number after Fire Safety and 911 (5 -> 6)
 *       + g1-feelings-and-friendships  G1-835 big feelings, G1-836 friends and conflicts, G1-837 ways to learn,
 *                               G1-838 teasing or bullying, G1-840 safe or unsafe, G1-841 medicine safety (6)
 *     g1-healthy-habits-food    G1-830 where biting bugs are after Healthy Habits (6 -> 7)
 *       + g1-whats-in-our-food  G1-831 vitamins and minerals, G1-832 portion size, G1-833 added sugar, G1-834 allergies (4)
 *     g2-healthy-choices-and-goals (9, unchanged)
 *       + g2-healthy-body-and-mind  G2-803 nutrients, G2-804 portions, G2-800 germs and vaccines, G2-801 asthma,
 *                               diabetes, epilepsy, G2-805 allergy reaction signs, G2-807 stressors (6)
 *     g2-safe-choices-caring-friends  G2-802 signs after a bite after Sun, Heat, and Cold (4 -> 5)
 *       + g2-feelings-friends-and-respect  G2-808 I-messages, G2-809 feelings clues, G2-810 good friends, G2-811
 *                               respectful words, G2-812 learning strategies (5)
 *       + g2-staying-safe-and-telling  G2-815 two trusted adults, G2-813 strangers, G2-816 online requests, G2-806
 *                               medicines and saying no, G2-814 weapons, G2-817 reporting or tattling (6)
 *     g3-healthy-body-healthy-choices  G3-883 nutrients and fats and G3-884 read the label after MyPlate Day (5 -> 7)
 *     g3-safe-kind-and-ready-to-help (9, unchanged)
 *       + g3-friendships-and-staying-safe  G3-877 healthy friendships, G3-878 acceptance, G3-882 online safety,
 *                               G3-880 safety plan, G3-879 safe places, G3-881 every child deserves care, G3-875
 *                               medicine misuse, G3-885 body systems and saying no, G3-876 pressure and saying no (9)
 *     g3-wellness-and-health-care  G3-870 where to get health information at the end, after Trust a Health Claim (7 -> 8)
 *       + g3-healthy-body-and-brain  G3-871 diseases not caused by germs, G3-872 tick check, G3-873 growing brain,
 *                               G3-874 when stress helps (4)
 *
 *   SEVEN ROWS MOVED, so the sensitive lessons of a grade (bullying, harmful substances and medicine misuse, weapons,
 *   body safety, every child deserves care) sit together in ONE unit that comes after the grade's trusted-adult and
 *   feelings lessons: K-808 (k-feelings-and-friends) -> k-keeping-safe; G1-840, G1-841 (g1-staying-safe) ->
 *   g1-feelings-and-friendships; G2-806 (g2-healthy-choices-and-goals) -> g2-staying-safe-and-telling; G3-875
 *   (g3-wellness-and-health-care), G3-876 (g3-decisions-goals-speaking-up), G3-885 (g3-healthy-body-healthy-choices)
 *   -> g3-friendships-and-staying-safe.
 *   Lesson numbers after an inserted lesson move up by one; every lesson keeps its key (point / id), its definition and
 *   its order among the old lessons (proved below). Weeks of a new unit: 2 days a lesson + 3, one health session a week.
 *
 *   node scripts/units/year/place-ready-e5.en.curriculum-tx1.js        (refuses to run twice; checks before it writes)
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
const NOTES_FILE = 'scripts/units/notes/en-curriculum-tx1.js';
const TYPES_TABLE = 'C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx-c2/tx1/work/types-table.js';
const L = (point, type) => ({ point, types: [type] });
const MAX_LESSONS = 9;

// ---- a new lesson after the lesson it builds on (`after`: its key, or the key of a lesson added just before), or at
//      the end (`after: null`), and the unit's description (was -> now)
const INSERT = {
  'k-healthy-and-safe': { add: [{ after: 'K:germ-busters', lesson: L('K:bug-bites-and-head-lice', 'K-800') }, { after: 'K:healthy-food', lesson: L('K:water-and-just-right-portions', 'K-801') }],
    was: 'A Kindergarten health unit: 7 lessons on body care, washing hands, everyday foods, sleep and play, trusted grown-ups and what they do, and crossing the street.',
    now: 'A Kindergarten health unit: 9 lessons on body care, washing hands, bug bites, everyday foods, water, sleep and play, trusted grown-ups, and crossing the street.' },
  'k-feelings-and-friends': { add: [{ after: 'K:kind-words', lesson: L('K:making-a-new-friend', 'K-807') }],
    was: 'A Kindergarten health unit: 5 lessons on naming feelings, calm-down tools and asking for help, what I am good at, kind words and kind hands, and asking first.',
    now: 'A Kindergarten health unit: 6 lessons on naming feelings, calm-down tools, what I am good at, kind words and kind hands, making a new friend, and asking first.' },
  'g1-staying-safe': { add: [{ after: '1:fire-safety-911', lesson: L('1:grown-ups-phone-number', 'G1-839') }],
    was: 'A Grade 1 health unit: 5 lessons on whole-body listening, road signs, fire safety and 911, asking a grown-up about medicine, and say no, go away, tell.',
    now: 'A Grade 1 health unit: 6 lessons on whole-body listening, road signs, fire safety and 911, a grown-up\'s phone number, medicine, and say no, go away, tell.' },
  'g1-healthy-habits-food': { add: [{ after: '1:healthy-habits', lesson: L('1:where-biting-bugs-are', 'G1-830') }],
    was: 'A Grade 1 health unit: 6 lessons on MyPlate food groups, building a MyPlate lunch, a habit to grow, teeth and germs, helping a friend, and health helpers.',
    now: 'A Grade 1 health unit: 7 lessons on MyPlate food groups, a MyPlate lunch, a habit to grow, teeth and germs, biting bugs, helping a friend, and health helpers.' },
  'g2-safe-choices-caring-friends': { add: [{ after: '2:sun-heat-cold', lesson: L('2:signs-after-a-bite', 'G2-802') }],
    was: 'A Grade 2 health unit: 4 lessons on road signs, helmets and life jackets, getting ready for sun, heat, and cold, and a class health poster.',
    now: 'A Grade 2 health unit: 5 lessons on road signs, helmets and life jackets, getting ready for sun, heat, and cold, signs after a bite, and a class health poster.' },
  'g3-healthy-body-healthy-choices': { add: [{ after: '3:myplate-day', lesson: L('3:nutrients-and-fats', 'G3-883') }, { after: '3:nutrients-and-fats', lesson: L('3:read-the-label', 'G3-884') }],
    was: 'A Grade 3 health unit: 5 lessons on how germs spread, planning MyPlate meals, sleep, screens and play, what sways our choices, and a health goal to track.',
    now: 'A Grade 3 health unit: 7 lessons on how germs spread, MyPlate meals, nutrients and fats, food labels, sleep, screens and play, choices, and a health goal.' },
  'g3-wellness-and-health-care': { add: [{ after: null, lesson: L('3:where-to-get-health-information', 'G3-870') }],
    was: 'A Grade 3 health unit: 7 lessons on the parts of wellness, strengths and supports, our surroundings, asthma and allergies, when to get care, and health claims.',
    now: 'A Grade 3 health unit: 8 lessons on the parts of wellness, strengths, our surroundings, asthma and allergies, getting care, health claims, and where to ask.' },
};

// ---- the second unit of a split: right after `after` in defs.units; `of`: the unit it is split from
const S = (after, of, id, slug, title, metaTitle, metaDescription, lessons) => ({ after, of,
  def: { id, slug, status: 'live', grade: null, subject: 'health', title, metaTitle, metaDescription, lessons, weeks: lessons.length * 2 + 3 } });
const SPLIT = [
  S('k-healthy-and-safe', 'k-healthy-and-safe', 'k-keeping-safe', 'keeping-safe-kindergarten-unit', 'Keeping Safe: Me and My Friends',
    'Kindergarten Health Lesson Plans: Keeping Safe',
    'A Kindergarten health unit: 6 lessons on food allergies, safety gear, safe places to play, my home address, harmful things to keep away from, and bullying.',
    [L('K:food-allergies-keep-friends-safe', 'K-802'), L('K:safety-gear', 'K-803'), L('K:safe-places-to-play', 'K-804'), L('K:my-home-address', 'K-805'), L('K:keep-away-from-harmful-things', 'K-806'), L('K:bullying-say-stop-help-tell', 'K-808')]),
  S('g1-staying-safe', 'g1-staying-safe', 'g1-feelings-and-friendships', 'feelings-friends-and-staying-safe-grade-1-unit', 'Feelings, Friends, and Staying Safe',
    'Grade 1 Health Lessons: Feelings, Friends, Staying Safe',
    'A Grade 1 health unit: 6 lessons on big feelings and stress, making friends, solving conflicts, ways to learn, teasing or bullying, unsafe things, and medicine.',
    [L('1:big-feelings-and-stress', 'G1-835'), L('1:make-friends-solve-conflicts', 'G1-836'), L('1:different-ways-to-learn', 'G1-837'), L('1:teasing-or-bullying', 'G1-838'), L('1:safe-or-unsafe-stay-away', 'G1-840'), L('1:medicine-safety', 'G1-841')]),
  S('g1-healthy-habits-food', 'g1-healthy-habits-food', 'g1-whats-in-our-food', 'whats-in-our-food-grade-1-unit', 'What\'s in Our Food',
    'Grade 1 Health Lesson Plans: What\'s in Our Food',
    'A Grade 1 health unit: 4 lessons on what is in our food: vitamins and minerals, a portion that fits, finding the added sugar, and common food allergies.',
    [L('1:vitamins-and-minerals', 'G1-831'), L('1:portion-size', 'G1-832'), L('1:find-the-added-sugar', 'G1-833'), L('1:common-food-allergies', 'G1-834')]),
  S('g2-healthy-choices-and-goals', 'g2-healthy-choices-and-goals', 'g2-healthy-body-and-mind', 'healthy-body-and-mind-grade-2-unit', 'Healthy Body and Mind',
    'Grade 2 Health Lesson Plans: Healthy Body and Mind',
    'A Grade 2 health unit: 6 lessons on nutrients, portions of each food group, germs and vaccines, asthma, diabetes, and epilepsy, food allergy signs, and stress.',
    [L('2:nutrients-and-healthier-choices', 'G2-803'), L('2:portions-of-each-food-group', 'G2-804'), L('2:germs-and-vaccines', 'G2-800'), L('2:asthma-diabetes-epilepsy', 'G2-801'), L('2:food-allergy-reaction-signs', 'G2-805'), L('2:positive-and-negative-stressors', 'G2-807')]),
  S('g2-safe-choices-caring-friends', 'g2-safe-choices-caring-friends', 'g2-feelings-friends-and-respect', 'feelings-friends-and-respect-grade-2-unit', 'Feelings, Friends, and Respect',
    'Grade 2 Health Lesson Plans: Feelings, Friends, Respect',
    'A Grade 2 health unit: 5 lessons on thoughts, feelings, and I-messages, reading feelings clues, good friends, respectful words, and ways to learn.',
    [L('2:thoughts-feelings-i-message', 'G2-808'), L('2:reading-feelings-clues', 'G2-809'), L('2:good-friends-fix-a-friendship', 'G2-810'), L('2:respectful-words-kindness', 'G2-811'), L('2:learning-strategies', 'G2-812')]),
  S('g2-feelings-friends-and-respect', 'g2-safe-choices-caring-friends', 'g2-staying-safe-and-telling', 'staying-safe-and-telling-grade-2-unit', 'Staying Safe and Telling a Trusted Adult',
    'Grade 2 Health Lesson Plans: Staying Safe and Telling',
    'A Grade 2 health unit: 6 lessons on two trusted adults, strangers and unsafe places, online requests, medicines, weapons, and reporting or tattling.',
    [L('2:my-two-trusted-adults', 'G2-815'), L('2:strangers-and-unsafe-situations', 'G2-813'), L('2:online-safety-requests', 'G2-816'), L('2:medicines-and-saying-no', 'G2-806'), L('2:weapons-dont-touch-leave-tell', 'G2-814'), L('2:reporting-or-tattling', 'G2-817')]),
  S('g3-safe-kind-and-ready-to-help', 'g3-safe-kind-and-ready-to-help', 'g3-friendships-and-staying-safe', 'healthy-friendships-and-staying-safe-grade-3-unit', 'Healthy Friendships and Staying Safe',
    'Grade 3 Health Lesson Plans: Friendships and Staying Safe',
    'A Grade 3 health unit: 9 lessons on healthy friendships, acceptance, online safety, a safety plan, safe places, care, medicine, substances, and saying no.',
    [L('3:healthy-unhealthy-friendships', 'G3-877'), L('3:support-and-acceptance', 'G3-878'), L('3:media-safety', 'G3-882'), L('3:my-personal-safety-plan', 'G3-880'), L('3:safe-places-walk-away-tell', 'G3-879'), L('3:every-child-deserves-care', 'G3-881'), L('3:medicine-use-and-misuse', 'G3-875'), L('3:body-systems-and-saying-no', 'G3-885'), L('3:friends-pressure-say-no', 'G3-876')]),
  S('g3-wellness-and-health-care', 'g3-wellness-and-health-care', 'g3-healthy-body-and-brain', 'healthy-body-and-brain-grade-3-unit', 'Healthy Body and Brain',
    'Grade 3 Health Lesson Plans: Healthy Body and Brain',
    'A Grade 3 health unit: 4 lessons on diseases not caused by germs, checking for ticks, keeping a growing brain healthy, and when stress can help.',
    [L('3:diseases-not-caused-by-germs', 'G3-871'), L('3:tick-check', 'G3-872'), L('3:your-growing-brain', 'G3-873'), L('3:when-stress-helps', 'G3-874')]),
];
const ROW_MOVED = { 'K-808': 'k-healthy-and-safe', 'G1-840': 'g1-staying-safe', 'G1-841': 'g1-staying-safe', 'G2-806': 'g2-safe-choices-caring-friends',
  'G3-875': 'g3-safe-kind-and-ready-to-help', 'G3-876': 'g3-safe-kind-and-ready-to-help', 'G3-885': 'g3-safe-kind-and-ready-to-help' };

// ---- everything is read and checked first
const notes = require(file(NOTES_FILE)).points;
const keyOf = (l) => l.id || l.point;
const newLessons = [].concat(Object.values(INSERT).flatMap((a) => a.add.map((x) => x.lesson)), SPLIT.flatMap((s) => s.def.lessons));
const TYPES = require(TYPES_TABLE);
{ // every TX1 type is handed out exactly once, in the unit its row names, a split of it, or the row moved (header)
  const given = new Map();
  const home = (unitId) => { const s = SPLIT.find((x) => x.def.id === unitId); return s ? [unitId, s.of] : [unitId]; };
  for (const [id, a] of Object.entries(INSERT)) for (const x of a.add) { if (given.has(x.lesson.types[0])) throw new Error(x.lesson.types[0] + ' placed twice'); given.set(x.lesson.types[0], home(id)); }
  for (const s of SPLIT) for (const l of s.def.lessons) { if (given.has(l.types[0])) throw new Error(l.types[0] + ' placed twice'); given.set(l.types[0], home(s.def.id)); }
  if (given.size !== TYPES.length) throw new Error(given.size + ' TX1 types placed; the table has ' + TYPES.length);
  for (const t of TYPES) {
    const g = given.get(t.id); if (!g) throw new Error(t.id + ' is not placed');
    const want = ROW_MOVED[t.id] || t.unit;
    if (!g.includes(want)) throw new Error(t.id + ' is placed in ' + g.join('/') + ', its row names ' + t.unit + (ROW_MOVED[t.id] ? ' (moved: ' + want + ')' : ''));
  }
}
const TICK_AS_MARK = /\btick(ed|ing)?\b(?! (bite|check|hides|bit))(?=\s+(the|a|an|each|every|one|all|what|your|it|them|off|box|mark)\b)|\bticked\b|\bticking\b/i;
for (const l of newLessons) {
  const k = keyOf(l), n = notes[k];
  if (!n || !n.title || !n.objective || !n.routine || !n.note || !n.note.mistake || !n.note.words || !n.note.watch) throw new Error('no whole teacher note of ' + k + ' in ' + NOTES_FILE);
  const all = [n.title, n.objective, n.routine, n.note.mistake, n.note.words, n.note.watch].join(' ');
  if (/[‘’“”]/.test(all)) throw new Error('the note of ' + k + ' has curly quotation marks');
  if (/\bfree\b|Premium/i.test(all) || TICK_AS_MARK.test(all)) throw new Error('the note of ' + k + ' says free, Premium or tick as a mark');
  if (n.routine.length < 120 || n.routine.length > 450) throw new Error('the routine of ' + k + ': ' + n.routine.length + ' characters (120 to 450)');
  const len = n.objective.length + n.note.mistake.length + n.note.words.length + n.note.watch.length + n.routine.length;
  if (len > 1900) throw new Error('the note of ' + k + ' has ' + len + ' letters');
  if (n.week || n.check) throw new Error(k + ': only a theme lesson has a week and a checklist line');
}
if (Object.keys(notes).length !== newLessons.length) throw new Error(NOTES_FILE + ' holds ' + Object.keys(notes).length + ' notes for ' + newLessons.length + ' lessons');
for (const [id, a] of Object.entries(INSERT)) {
  if (a.now.length < 110 || a.now.length > 160) throw new Error('description of ' + id + ': ' + a.now.length + ' characters');
  const was = /: (\d+) lessons/.exec(a.was), now = /: (\d+) lessons/.exec(a.now);
  if (!was || !now || Number(now[1]) !== Number(was[1]) + a.add.length) throw new Error('the new description of ' + id + ' counts ' + (now && now[1]) + ' lessons');
}
for (const s of SPLIT) {
  const d = s.def;
  if (d.metaTitle.length > 60) throw new Error('meta title of ' + d.id + ': ' + d.metaTitle.length);
  if (d.metaDescription.length < 110 || d.metaDescription.length > 160) throw new Error('description of ' + d.id + ': ' + d.metaDescription.length + ' characters');
  const m = /: (\d+) lessons/.exec(d.metaDescription); if (!m || Number(m[1]) !== d.lessons.length) throw new Error('the description of ' + d.id + ' does not count its lessons');
  if (d.lessons.length < 4 || d.lessons.length > MAX_LESSONS) throw new Error(d.id + ' has ' + d.lessons.length + ' lessons');
}
const allPts = new Map(JSON.parse(read('frontend/content/teaching-graph/points.json')).points.map((p) => [p.id, p]));
const assets = JSON.parse(read('frontend/content/teaching-graph/assets/en.json'));
for (const l of newLessons) {
  const p = allPts.get(l.point); if (!p) throw new Error('no teaching point ' + l.point);
  if (p.subject !== 'health') throw new Error(l.point + ' is not a health point');
  for (const t of l.types) { if (!p.types.includes(t)) throw new Error(t + ' is not a type of ' + l.point); const a = assets.types[t]; if (!a || !(a.p || []).reduce((x, y) => x + y, 0)) throw new Error(t + ' has no published English page'); }
}
const out = [];
{
  const f = 'frontend/content/units/defs/en.json', raw = read(f), defs = JSON.parse(raw);
  const unit = (id) => { const u = defs.units.find((x) => x.id === id); if (!u) throw new Error('no unit ' + id); return u; };
  const taught = new Set(defs.units.flatMap((u) => u.lessons.map(keyOf)));
  for (const l of newLessons) if (taught.has(keyOf(l))) throw new Error(keyOf(l) + ' is taught already: this script ran before');
  for (const pl of defs.plans || []) for (const s of SPLIT) if ((pl.units || []).includes(s.of)) throw new Error(s.of + ' is in plan ' + pl.id + ': its split belongs there too');
  const healthWeeks = () => { const w = {}; for (const u of defs.units) if (u.subject === 'health') w[u.grade] = (w[u.grade] || 0) + (u.weeks || 0); return w; };
  const weeksBefore = healthWeeks();
  const before = new Map(defs.units.map((u) => [u.id, JSON.stringify(u.lessons)]));
  const beforeKeys = new Map(defs.units.map((u) => [u.id, u.lessons.map(keyOf)]));
  // lessons into existing units
  for (const [id, a] of Object.entries(INSERT)) {
    const u = unit(id); if (u.subject !== 'health') throw new Error(id + ' is not a health unit');
    if (u.metaDescription !== a.was) throw new Error('the description of ' + id + ' is not the one this script replaces: ' + u.metaDescription);
    for (const x of a.add) {
      const l = JSON.parse(JSON.stringify(x.lesson));
      if (x.after == null) u.lessons.push(l);
      else { const at = u.lessons.findIndex((y) => keyOf(y) === x.after); if (at < 0) throw new Error(id + ' has no lesson ' + x.after); u.lessons.splice(at + 1, 0, l); }
    }
    u.metaDescription = a.now;
    if (u.lessons.length > MAX_LESSONS) throw new Error(id + ' has ' + u.lessons.length + ' lessons');
  }
  // the second units of the splits
  for (const s of SPLIT) {
    const of = unit(s.of);
    // a split only where the unit would pass 9 lessons with every type its rows name (before the moves)
    const named = TYPES.filter((t) => t.unit === s.of || SPLIT.some((x) => x.of === s.of && x.def.id === t.unit)).length;
    if (beforeKeys.get(s.of).length + named <= MAX_LESSONS) throw new Error(s.of + ' needs no split');
    if (defs.units.some((x) => x.id === s.def.id || x.slug === s.def.slug)) throw new Error('the unit ' + s.def.id + ' exists already');
    const d = JSON.parse(JSON.stringify(s.def)); d.grade = of.grade;
    defs.units.splice(defs.units.indexOf(unit(s.after)) + 1, 0, d);
  }
  // proof: every lesson that was there keeps its key, its definition and its order among the old lessons
  const addedKeys = new Set(newLessons.map(keyOf));
  for (const u of defs.units) {
    if (!before.has(u.id)) { console.log(u.id + ' (new, ' + u.weeks + ' weeks): ' + u.lessons.map((l, i) => (i + 1) + ' ' + keyOf(l)).join(' · ')); continue; }
    const old = u.lessons.filter((l) => !addedKeys.has(keyOf(l)));
    if (JSON.stringify(old) !== before.get(u.id)) throw new Error('a lesson of ' + u.id + ' changed');
    if (u.lessons.length !== beforeKeys.get(u.id).length) {
      const moved = beforeKeys.get(u.id).map((k, i) => [i + 1, u.lessons.findIndex((l) => keyOf(l) === k) + 1]).filter(([a, b]) => a !== b);
      console.log(u.id + ': ' + u.lessons.map((l, i) => (i + 1) + ' ' + keyOf(l) + (addedKeys.has(keyOf(l)) ? ' (new)' : '')).join(' · ') + (moved.length ? '\n  lesson numbers: ' + moved.map(([a, b]) => a + '->' + b).join(' ') : ''));
    }
  }
  const weeksAfter = healthWeeks();   // the old units' weeks are set again by apply-pacing-to-defs
  console.log('health weeks by grade, before: ' + JSON.stringify(weeksBefore) + ' (old units not yet re-paced; new units counted): ' + JSON.stringify(weeksAfter));
  out.push([f, jsonLike(raw, defs)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log(newLessons.length + ' lessons placed (' + SPLIT.length + ' new units, ' + Object.keys(INSERT).length + ' units with new lessons)');
