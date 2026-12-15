#!/usr/bin/env node
/**
 * English E5, place step P3 (2026-12-15): the 37 new Grade 2 and Grade 3 literacy page types of the curriculum batch
 * T3 (Level Set ycc; points by scripts/units/year/add-points-t3.en.js) go into the English units. A type counts only
 * once a lesson of a live unit hands it out. Every lesson has its teacher note and its hands-on routine:
 * scripts/units/notes/en-curriculum-t3.js (notes/apply.js merges it).
 *
 *   Each type is a NEW lesson at the END of the unit its row of the T3 types table names (no lesson of any unit changes
 *   its number). Nine types teach an existing point of the same skill (2:discussion-roles, 2:ask-to-clarify,
 *   2:listen-and-comment, 3:abstract-nouns, 3:spoken-and-written, 3:discussion-stay-on-topic, 3:interview,
 *   3:short-talk, 3:write-for-a-reader); no English unit had a lesson of those points, so each is a new lesson too.
 *   No new lesson teaches before what it builds on (checked by hand: each builds on lessons before it in its unit or on
 *   units earlier in the year plan: group words after plurals, -self words after pronouns, complete answers after
 *   question words; formal English after the friendly letter; the author's reasons and two texts after the main topic
 *   and the two animal fact files; discussion rules before linked comments; root clues after root words; adding
 *   endings after suffixes; how sentences connect after cause and effect; listening for the main idea after main
 *   idea and key details). Within a new unit the lessons follow the order of the standards.
 *
 *   SPLIT: g2-reading-to-learn-informational-texts would pass 9 lessons, so it is split into two units of the same
 *   plan. The first unit keeps every lesson it had, unchanged; the new lessons form the second unit, which follows the
 *   first in the plan:
 *     g2-reading-to-learn-informational-texts (6 + 5) → g2-informational-texts-questions-words-reasons
 *   No Grade 3 unit passes 9 (g3-words-and-their-meanings and g3-reading-to-learn-informational-texts reach 9).
 *
 *   ONE ROW MOVED: the table names g2-spelling-and-word-building for the two dictionary types G2-775 and G2-776. That
 *   unit had 10 lessons before T3; split as 10 + 2, its second unit would have two lessons, and assemble refuses a
 *   unit of fewer than four (the filler gate); splitting it 6 + 6 would move four live lessons, with their unit check,
 *   into another unit. So both are the last two lessons of g2-stories-facts-and-writing (7 + 2 = 9), the Grade 2
 *   reading-and-writing unit that already teaches context clues: the dictionary spelling check after the writing, the
 *   dictionary meaning after the context clues. The unit comes right after g2-spelling-and-word-building in the plan.
 *
 *   node scripts/units/year/place-ready-e5.en.curriculum-t3.js        (refuses to run twice; checks before it writes)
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
const NOTES_FILE = 'scripts/units/notes/en-curriculum-t3.js';
const L = (point, type) => ({ point, types: [type] });

// ---- the second unit of a split: right after the first, in the units and in the plan
const SPLIT = [
  { after: 'g2-reading-to-learn-informational-texts', plan: 'plan-2-literacy',
    def: { id: 'g2-informational-texts-questions-words-reasons', slug: 'informational-texts-questions-words-and-reasons-grade-2-unit', status: 'live', grade: '2', subject: 'literacy', title: 'Informational Texts: Questions, Words, and Reasons',
      metaTitle: 'Grade 2 Lesson Plans: Questions, Words, and Reasons',
      metaDescription: 'A Grade 2 unit on informational texts: 5 lessons on who, what, and why questions, bold words, the author\'s purpose, reasons for a point, and two texts.',
      weeks: 3,
      lessons: [L('2:wh-questions-in-a-text', 'G2-764'), L('2:bold-words-in-a-text', 'G2-765'), L('2:authors-purpose', 'G2-766'), L('2:reasons-support-a-point', 'G2-767'), L('2:two-texts-important-points', 'G2-774')] } },
];
// the first unit of a split keeps its lessons AND its description (it still has the lessons it names)

// ---- lessons appended to the END of a unit, and the unit's description (was → now)
const APPEND = {
  'g2-sentences-and-grammar': { lessons: [L('2:collective-nouns', 'G2-760'), L('2:reflexive-pronouns', 'G2-761'), L('2:answer-in-a-complete-sentence', 'G2-773')],
    was: 'A three-week Grade 2 unit: 6 lessons on capitals and end marks, nouns, verbs, and adjectives, plurals, verb forms, pronouns, and writing questions.',
    now: 'A Grade 2 grammar unit: 9 lessons on capitals and end marks, word classes, plurals, group words, verb forms, pronouns, -self words, questions, and answers.' },
  'g2-stories-facts-and-writing': { lessons: [L('2:repeated-reading', 'G2-763'), L('2:what-the-picture-tells', 'G2-769'), L('2:check-spelling-in-a-dictionary', 'G2-775'), L('2:dictionary-and-glossary-meanings', 'G2-776')],
    was: 'A Grade 2 reading unit: 5 lessons on answering story questions, using context clues, how characters meet a challenge, the lesson of a fable, and cursive.',
    now: 'A Grade 2 reading unit: 9 lessons on story questions, context clues, characters, fables, cursive, repeated reading, story pictures, and using a dictionary.' },
  'g2-writing-to-inform': { lessons: [L('2:listen-and-comment', 'G2-772')],
    was: 'Grade 2 informative writing lessons: an animal fact file, a plan with headings, a draft with a definition and a closing, and a class report from two books.',
    now: 'Grade 2 informative writing lessons: an animal fact file, a plan with headings, a draft with a closing, a class report, and a listener card for a talk.' },
  'g2-stories-beginnings-endings-and-versions': { lessons: [L('2:rhyme-repeat-and-beat', 'G2-768'), L('2:discussion-roles', 'G2-770'), L('2:ask-to-clarify', 'G2-771')],
    was: 'A Grade 2 reading unit on how stories begin and end, different voices for different characters, two versions of one tale, and book club talk.',
    now: 'A Grade 2 unit on story beginnings and endings, character voices, two versions of a tale, book talk, the music of a poem, talk rules, and asking to understand.' },
  'g2-opinion-writing-and-letters': { lessons: [L('2:formal-and-informal-english', 'G2-762')],
    was: 'Grade 2 opinion writing and friendly letters: plan and draft an opinion with reasons and linking words, write a letter with commas, and capitalize names.',
    now: 'Grade 2 opinion writing and letters: plan and draft an opinion with reasons, write a friendly letter, capitalize names, and use formal English for a principal.' },
  'g3-reading-long-words': { lessons: [L('3:reread-to-self-correct', 'G3-826'), L('3:adding-endings-spelling', 'G3-839')],
    was: 'A Grade 3 phonics unit: 4 lessons on closed and open syllables, silent-e, vowel-team, and consonant-le syllables, suffixes, and heart words such as enough.',
    now: 'A Grade 3 phonics unit: 6 lessons on syllable types, suffixes, heart words such as enough, rereading to fix a word, and the rules for adding endings.' },
  'g3-words-and-their-meanings': { lessons: [L('3:words-for-real-people', 'G3-824'), L('3:shades-of-certainty', 'G3-825'), L('3:root-clue-to-new-word', 'G3-840')],
    was: 'A Grade 3 unit: 6 lessons on prefixes, person words, root words, context clues, more exact words, and using a dictionary and a glossary.',
    now: 'A Grade 3 unit: 9 lessons on prefixes, person words, root words, context clues, exact words, the dictionary, words for people, how sure we are, and root clues.' },
  'g3-stories-evidence-lessons-characters': { lessons: [L('3:discussion-rules', 'G3-831'), L('3:discussion-stay-on-topic', 'G3-832')],
    was: 'A Grade 3 reading unit on fables and folktales: 5 lessons on answering with evidence, the central message, character traits, talking about a story, and reading aloud.',
    now: 'A Grade 3 unit on fables and folktales: 7 lessons on evidence, the central message, characters, story talk, reading aloud, talk rules, and linked comments.' },
  'g3-reading-to-learn-informational-texts': { lessons: [L('3:domain-words-in-a-text', 'G3-827'), L('3:author-view-and-my-view', 'G3-828'), L('3:how-sentences-connect', 'G3-829'), L('3:listen-for-main-idea', 'G3-833')],
    was: 'A Grade 3 informational text unit: 5 lessons on answering with evidence, main idea and key details, search tools, maps and diagrams, and cause and effect.',
    now: 'A Grade 3 informational text unit: 9 lessons on evidence, main idea, search tools, diagrams, cause and effect, subject words, views, connections, and listening.' },
  'g3-parts-of-speech': { lessons: [L('3:abstract-nouns', 'G3-821')],
    was: 'A Grade 3 grammar unit: 4 lessons on the jobs of nouns, pronouns, verbs, adjectives, and adverbs, plural nouns, past tense verbs, and subject-verb agreement.',
    now: 'A Grade 3 grammar unit: 5 lessons on the parts of speech, plural nouns, past tense verbs, subject-verb agreement, and abstract nouns such as courage.' },
  'g3-informative-writing-and-research': { lessons: [L('3:interview', 'G3-834'), L('3:short-talk', 'G3-835'), L('3:write-for-a-reader', 'G3-838')],
    was: 'Grade 3 informative writing and research lessons: take notes from two sources, sort them under headings, introduce a topic, define words, and write a report.',
    now: 'Grade 3 informative writing and research: notes from two sources, headings, a topic, definitions, a report, an interview, a short talk, and a reader in mind.' },
  'g3-sentences-and-conventions': { lessons: [L('3:commas-in-addresses', 'G3-822'), L('3:spoken-and-written', 'G3-823'), L('3:complete-sentences-with-detail', 'G3-836')],
    was: 'A Grade 3 grammar unit: 5 lessons on joining words, simple, compound, and complex sentences, comparing with -er and -est, possessives, and capitals in titles.',
    now: 'A Grade 3 grammar unit: 8 lessons on joining words, kinds of sentences, -er and -est, possessives, capitals, addresses, written English, and full answers.' },
  'g3-narrative-writing': { lessons: [L('3:story-endings', 'G3-837')],
    was: 'A Grade 3 narrative writing unit: plan a story, write dialogue with quotation marks, show feelings, order events with time words, and revise tired words.',
    now: 'A Grade 3 narrative writing unit: plan a story, write dialogue, show feelings, order events with time words, revise tired words, and write an ending.' },
  'g3-point-of-view-and-comparing-texts': { lessons: [L('3:what-the-picture-adds', 'G3-830')],
    was: 'Grade 3 reading lessons: chapters, scenes and stanzas, point of view, literal and nonliteral language, two stories by one author, and two texts on one topic.',
    now: 'Grade 3 reading lessons: chapters, scenes and stanzas, point of view, nonliteral language, two stories by one author, two texts, and what pictures add.' },
};
const MAX_LESSONS = 9;

// ---- everything is read and checked first
const notes = require(file(NOTES_FILE)).points;
const keyOf = (l) => l.id || l.point;
const newLessons = [].concat(SPLIT.flatMap((u) => u.def.lessons), Object.values(APPEND).flatMap((a) => a.lessons));
const TYPES = require('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/t3/work/types-table.js');
// the one row moved (see the header): the unit its row names could not take it
const ROW_MOVED = { 'G2-775': 'g2-stories-facts-and-writing', 'G2-776': 'g2-stories-facts-and-writing' };
for (const t of TYPES) if (ROW_MOVED[t.id]) t.unit = ROW_MOVED[t.id];
{ // every T3 type is handed out exactly once, in the unit its row names (or the second unit of that unit's split)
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
  const splitIds = new Set(SPLIT.map((u) => u.after));
  // the rule of the split: the other units of the plan (those not split now) never pass 9 lessons
  for (const u of SPLIT) {
    const p = defs.plans.find((x) => x.id === u.plan); if (!p || planOf(u.after) !== p) throw new Error(u.after + ' is not in ' + u.plan);
    // (g2-spelling-and-word-building had 10 lessons before T3 and gains none: it is left as it was)
    const others = p.units.filter((id) => !splitIds.has(id) && !SPLIT.some((s) => s.def.id === id) && APPEND[id]).map((id) => unit(id).lessons.length + APPEND[id].lessons.length);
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
  for (const id of ['plan-2-literacy', 'plan-3-literacy']) console.log(id + ': ' + defs.plans.find((x) => x.id === id).units.map((u) => u + ' (' + unit(u).lessons.length + ')').join(' > '));
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log(newLessons.length + ' lessons placed (' + SPLIT.length + ' new units, ' + Object.keys(APPEND).length + ' units appended)');
if (notYetPublished.length) console.log('NOTE: ' + notYetPublished.length + ' types have no published English page in assets/en.json yet (assemble leaves their lessons out until after-publish.sh ran): ' + notYetPublished.join(' '));
