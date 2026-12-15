#!/usr/bin/env node
/**
 * English E5, place step P2 (2026-12-14): the 38 new Kindergarten and Grade 1 literacy page types of the curriculum
 * batch T2 (Level Set ycb; points by scripts/units/year/add-points-t2.en.js) go into the English units. A type counts
 * only once a lesson of a live unit hands it out. Every lesson has its teacher note and its hands-on routine:
 * scripts/units/notes/en-curriculum-t2.js (notes/apply.js merges it).
 *
 *   Each type is a NEW lesson at the END of the unit its row of the T2 types table names (no lesson of any unit changes
 *   its number). K-761 teaches K:talk-rules; no English unit had a lesson of that point, so it is a new lesson too.
 *   No new lesson teaches before what it builds on (checked by hand: each new lesson builds on lessons before it in
 *   its unit or on units earlier in the year plan; within a new unit the lessons follow the order of the standards,
 *   complete sentences before the grammar that uses them, talk rules before partner talk).
 *
 *   SPLIT: four units would pass 9 lessons; no other unit of plan-k-literacy or plan-1-literacy has more than 7, so
 *   each is split into two units of the same plan. The first unit keeps every lesson it had, unchanged; the new lessons
 *   form the second unit, which follows the first in the plan:
 *     k-reading-stories (5 + 5)                      → k-talking-about-books
 *     g1-words-and-how-they-work (7 + 5)             → g1-sentences-nouns-and-commas
 *     g1-reading-to-learn-informational-texts (5 + 6) → g1-reading-informational-texts-closely
 *     g1-reading-stories-characters-and-lessons (6 + 5) → g1-comparing-stories-listening-asking
 *
 *   node scripts/units/year/place-ready-e5.en.curriculum-t2.js        (refuses to run twice; checks before it writes)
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
const NOTES_FILE = 'scripts/units/notes/en-curriculum-t2.js';
const L = (point, type) => ({ point, types: [type] });

// ---- the second unit of a split: right after the first, in the units and in the plan
const SPLIT = [
  { after: 'k-reading-stories', plan: 'plan-k-literacy',
    def: { id: 'k-talking-about-books', slug: 'talking-about-books-kindergarten-unit', status: 'live', grade: 'K', subject: 'literacy', title: 'Talking About Books',
      metaTitle: 'Kindergarten Lesson Plans: Talking About Books',
      metaDescription: 'A Kindergarten read-aloud unit: 5 lessons on talk rules, partner talk, new words in a story, authors and illustrators, and storybooks, poems, and fact books.',
      weeks: 3,
      lessons: [L('K:talk-rules', 'K-761'), L('K:keep-a-conversation-going', 'K-762'), L('K:new-word-in-a-story', 'K-755'), L('K:author-illustrator-story', 'K-757'), L('K:types-of-texts', 'K-760')] } },
  { after: 'g1-reading-stories-characters-and-lessons', plan: 'plan-1-literacy',
    def: { id: 'g1-comparing-stories-listening-asking', slug: 'comparing-stories-listening-and-asking-grade-1-unit', status: 'live', grade: '1', subject: 'literacy', title: 'Comparing Stories, Listening, and Asking',
      metaTitle: 'Grade 1 Lesson Plans: Compare Stories, Listen, and Ask',
      metaDescription: 'A Grade 1 reading and listening unit: 5 lessons on story or information, comparing two characters, asking to clear things up, key details, and asking a speaker.',
      weeks: 3,
      lessons: [L('1:story-or-information', 'G1-792'), L('1:compare-two-characters', 'G1-793'), L('1:ask-to-clear-it-up', 'G1-795'), L('1:key-details-read-aloud', 'G1-796'), L('1:ask-the-speaker', 'G1-797')] } },
  { after: 'g1-words-and-how-they-work', plan: 'plan-1-literacy',
    def: { id: 'g1-sentences-nouns-and-commas', slug: 'sentences-nouns-and-commas-grade-1-unit', status: 'live', grade: '1', subject: 'literacy', title: 'Sentences, Nouns, and Commas',
      metaTitle: 'Grade 1 Grammar Lesson Plans: Sentences, Nouns, Commas',
      metaDescription: 'A Grade 1 grammar unit: 5 lessons on complete sentences, common, proper, and possessive nouns, matching action words, which-way words, and commas.',
      weeks: 3,
      lessons: [L('1:complete-sentences', 'G1-799'), L('1:common-proper-possessive-nouns', 'G1-780'), L('1:noun-verb-agreement', 'G1-781'), L('1:prepositions', 'G1-782'), L('1:commas-dates-lists', 'G1-783')] } },
  { after: 'g1-reading-to-learn-informational-texts', plan: 'plan-1-literacy',
    def: { id: 'g1-reading-informational-texts-closely', slug: 'reading-informational-texts-closely-grade-1-unit', status: 'live', grade: '1', subject: 'literacy', title: 'Reading Informational Texts Closely',
      metaTitle: 'Grade 1 Lesson Plans: Reading Informational Texts Closely',
      metaDescription: 'A Grade 1 unit on short informational texts: 6 lessons on because and so, word meanings, pictures and words, key ideas, the author\'s reasons, and two texts.',
      weeks: 3,
      lessons: [L('1:connect-two-things', 'G1-787'), L('1:word-meaning-in-a-text', 'G1-788'), L('1:picture-or-words', 'G1-789'), L('1:key-idea-from-pictures', 'G1-790'), L('1:authors-point-and-reasons', 'G1-791'), L('1:compare-two-texts', 'G1-794')] } },
];
// the first unit of a split keeps its lessons AND its description (it still has the lessons it names)

// ---- lessons appended to the END of a unit, and the unit's description (was → now)
const APPEND = {
  'k-words-and-sentences': { lessons: [L('K:word-parts-s-un-less', 'K-753'), L('K:ask-for-help', 'K-763')],
    was: 'A Kindergarten unit on words and sentences: 5 lessons on naming and action words, place words, a capital at the start, the end mark, and longer sentences.',
    now: 'A Kindergarten language unit: 7 lessons on naming and action words, place words, capitals, end marks, longer sentences, word parts, and asking for help.' },
  'k-sorting-words-telling-stories': { lessons: [L('K:real-life-word-connections', 'K-754'), L('K:describe-and-say-more', 'K-764')],
    was: 'A three-week Kindergarten unit: 6 lessons on sorting pictures, which one does not belong, opposites, words with two meanings, and putting a story in order.',
    now: 'A three-week Kindergarten unit: 8 lessons on sorting pictures, odd one out, opposites, two-meaning words, story order, action words, and describing things.' },
  'k-reading-to-learn-fact-texts': { lessons: [L('K:new-word-in-a-fact-text', 'K-756'), L('K:author-illustrator-fact-book', 'K-758'), L('K:authors-reasons', 'K-759'), L('K:find-the-answer', 'K-767')],
    was: 'A Kindergarten reading unit on short nonfiction texts in big print: 5 lessons on key details, the main topic, pictures and words, first and next, and two texts.',
    now: 'A Kindergarten unit on short fact texts: 9 lessons on key details, the main topic, pictures, order, two texts, new words, authors, reasons, and finding answers.' },
  'k-draw-and-write-opinions-facts-and-stories': { lessons: [L('K:speak-clearly', 'K-765'), L('K:author-study', 'K-766')],
    was: 'Kindergarten writing lessons: say what you like best and why, draw and label a topic and write a fact, tell a small moment in order, and add a detail.',
    now: 'Kindergarten writing and speaking lessons: what you like best and why, a fact, a small moment, adding a detail, speaking clearly, and a class author study.' },
  'g1-sounds-spelling-syllables': { lessons: [L('1:print-every-letter', 'G1-779')],
    was: 'A Grade 1 unit on short-vowel words: 5 lessons on rhymes, word families, sound boxes, first, middle, and last sounds, and spelling picture words.',
    now: 'A Grade 1 unit on short-vowel words: 6 lessons on rhymes, word families, sound boxes, first, middle, and last sounds, spelling words, and printing letters.' },
  'g1-word-meanings-and-word-parts': { lessons: [L('1:word-parts-un-re-ful-s-ed', 'G1-784'), L('1:real-life-word-connections', 'G1-785')],
    was: 'A Grade 1 vocabulary unit: 6 lessons on opposites, synonyms, shades of meaning, words by category, root words, and the endings -s, -ed, and -ing.',
    now: 'A Grade 1 vocabulary unit: 8 lessons on opposites, synonyms, shades of meaning, categories, root words, endings, un-, re-, and -ful, and words at home.' },
  'g1-reading-sentences-and-stories': { lessons: [L('1:repeated-reading', 'G1-786')],
    was: 'A three-week Grade 1 unit: 5 lessons on reading and following a sentence, missing words, mixed-up sentences, question words, and story order.',
    now: 'A three-week Grade 1 unit: 6 lessons on reading and following a sentence, missing words, mixed-up sentences, question words, story order, and repeated reading.' },
  'g1-writing-stories-opinions-and-facts': { lessons: [L('1:describe-with-a-drawing', 'G1-798'), L('1:class-how-to-book', 'G1-800'), L('1:research-card', 'G1-801')],
    was: 'Grade 1 writing lessons: plan and draft a true story with time words, write an opinion with a reason, write an All About page, and revise with a checklist.',
    now: 'Grade 1 writing lessons: a true story, an opinion with a reason, an All About page, revising, a show and tell, a class how-to book, and a research card.' },
};
const MAX_LESSONS = 9;

// ---- everything is read and checked first
const notes = require(file(NOTES_FILE)).points;
const keyOf = (l) => l.id || l.point;
const newLessons = [].concat(SPLIT.flatMap((u) => u.def.lessons), Object.values(APPEND).flatMap((a) => a.lessons));
const TYPES = require('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/t2/work/types-table.js');
{ // every T2 type is handed out exactly once, in the unit its row names (or the second unit of that unit's split)
  const given = new Map();
  for (const u of SPLIT) for (const l of u.def.lessons) given.set(l.types[0], u.after);
  for (const [id, a] of Object.entries(APPEND)) for (const l of a.lessons) given.set(l.types[0], id);
  if (given.size !== TYPES.length || newLessons.length !== TYPES.length) throw new Error(given.size + ' types placed in ' + newLessons.length + ' lessons; the table has ' + TYPES.length);
  for (const t of TYPES) if (given.get(t.id) !== t.unit) throw new Error(t.id + ' is placed in ' + given.get(t.id) + ', its row names ' + t.unit);
}
for (const l of newLessons) {
  const k = keyOf(l), n = notes[k];
  if (!n || !n.title || !n.objective || !n.routine || !n.note || !n.note.mistake || !n.note.words || !n.note.watch) throw new Error('no whole teacher note of ' + k + ' in ' + NOTES_FILE);
  const all = [n.title, n.objective, n.routine, n.note.mistake, n.note.words, n.note.watch].join(' ');
  if (/[‘’“”]/.test(all)) throw new Error('the note of ' + k + ' has curly quotation marks');
  if (/\bfree\b|Premium|\btick/i.test(all)) throw new Error('the note of ' + k + ' says free, Premium or tick');
  if (n.routine.length < 120 || n.routine.length > 450) throw new Error('the routine of ' + k + ': ' + n.routine.length + ' characters (120 to 450)');
  const len = n.objective.length + n.note.mistake.length + n.note.words.length + n.note.watch.length + n.routine.length;
  if (len > 1900) throw new Error('the note of ' + k + ' has ' + len + ' letters');
}
if (Object.keys(notes).length !== newLessons.length) throw new Error(NOTES_FILE + ' holds ' + Object.keys(notes).length + ' notes for ' + newLessons.length + ' lessons');
const descriptions = [].concat(SPLIT.map((u) => [u.def.id, u.def.metaDescription]), Object.entries(APPEND).map(([id, a]) => [id, a.now]));
for (const [id, d] of descriptions) if (d.length < 110 || d.length > 160) throw new Error('description of ' + id + ': ' + d.length + ' characters');
for (const u of SPLIT) if (u.def.metaTitle.length > 60) throw new Error('meta title of ' + u.def.id + ': ' + u.def.metaTitle.length);
for (const u of SPLIT) { const m = /: (\d+) lessons/.exec(u.def.metaDescription); if (!m || Number(m[1]) !== u.def.lessons.length) throw new Error('the description of ' + u.def.id + ' does not count its lessons'); }
for (const [id, a] of Object.entries(APPEND)) { const was = /: (\d+) lessons/.exec(a.was), now = /: (\d+) lessons/.exec(a.now); if (was && (!now || Number(now[1]) !== Number(was[1]) + a.lessons.length)) throw new Error('the new description of ' + id + ' counts ' + (now && now[1]) + ' lessons'); }
const allPts = new Map(JSON.parse(read('frontend/content/teaching-graph/points.json')).points.map((p) => [p.id, p]));
const assets = JSON.parse(read('frontend/content/teaching-graph/assets/en.json'));
const notYetPublished = [];
for (const l of newLessons) {
  const p = allPts.get(l.point); if (!p) throw new Error('no teaching point ' + l.point);
  for (const t of l.types) { if (!p.types.includes(t)) throw new Error(t + ' is not a type of ' + l.point); const a = assets.types[t]; if (!a || !(a.p || []).reduce((x, y) => x + y, 0)) notYetPublished.push(t); }
}
const out = [];
{
  const f = 'frontend/content/units/defs/en.json', raw = read(f), defs = JSON.parse(raw);
  const unit = (id) => { const u = defs.units.find((x) => x.id === id); if (!u) throw new Error('no unit ' + id); return u; };
  const taught = new Set(defs.units.flatMap((u) => u.lessons.map(keyOf)));
  for (const l of newLessons) if (taught.has(keyOf(l))) throw new Error(keyOf(l) + ' is taught already: this script ran before');
  const before = new Map(defs.units.map((u) => [u.id, u.lessons.map(keyOf).join('|')]));
  const planOf = (id) => defs.plans.find((p) => p.units.includes(id));
  // the rule of the split: the other units of the plan never pass 9 lessons
  for (const u of SPLIT) {
    const p = defs.plans.find((x) => x.id === u.plan); if (!p || planOf(u.after) !== p) throw new Error(u.after + ' is not in ' + u.plan);
    const others = p.units.filter((id) => id !== u.after).map((id) => unit(id).lessons.length);
    if (Math.max(...others) > MAX_LESSONS) throw new Error(u.plan + ' has a unit of ' + Math.max(...others) + ' lessons: ' + u.after + ' is kept whole, not split');
    if (unit(u.after).lessons.length + u.def.lessons.length <= MAX_LESSONS) throw new Error(u.after + ' needs no split');
    if (defs.units.some((x) => x.id === u.def.id || x.slug === u.def.slug)) throw new Error('the unit ' + u.def.id + ' exists already');
    defs.units.splice(defs.units.indexOf(unit(u.after)) + 1, 0, JSON.parse(JSON.stringify(u.def)));
    p.units.splice(p.units.indexOf(u.after) + 1, 0, u.def.id);
  }
  for (const [id, a] of Object.entries(APPEND)) {
    const u = unit(id); if (u.metaDescription !== a.was) throw new Error('the description of ' + id + ' is not the one this script replaces: ' + u.metaDescription);
    u.lessons.push(...a.lessons.map((l) => JSON.parse(JSON.stringify(l)))); u.metaDescription = a.now;
    if (u.lessons.length > MAX_LESSONS) throw new Error(id + ' has ' + u.lessons.length + ' lessons');
  }
  // proof: every lesson that was there keeps its unit, its number and its definition
  for (const [id, keys] of before) { const now = unit(id).lessons.map(keyOf).join('|'); if (!now.startsWith(keys)) throw new Error('a lesson of ' + id + ' moved'); }
  out.push([f, jsonLike(raw, defs)]);
  for (const id of ['plan-k-literacy', 'plan-1-literacy']) console.log(id + ': ' + defs.plans.find((x) => x.id === id).units.map((u) => u + ' (' + unit(u).lessons.length + ')').join(' > '));
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log(newLessons.length + ' lessons placed (' + SPLIT.length + ' new units, ' + Object.keys(APPEND).length + ' units appended)');
if (notYetPublished.length) console.log('NOTE: ' + notYetPublished.length + ' types have no published English page in assets/en.json yet (assemble leaves their lessons out until after-publish.sh ran): ' + notYetPublished.join(' '));
