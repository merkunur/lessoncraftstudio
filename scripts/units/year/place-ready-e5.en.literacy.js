#!/usr/bin/env node
/**
 * Stage E-5, English literacy (2026-12-13): the Grade 1, 2, and 3 literacy plans reach their 28 teaching weeks with
 * seven real lessons, each appended to the END of a unit (no unit changes its address, title, or lesson numbers).
 *
 *   Grade 1 (26 → 28 weeks)
 *     Reading to Learn: Informational Texts  L5  Follow Written Directions        G1-339, G1-340 (published, unused)
 *                                                 1:read-and-follow#follow-written-directions                RF.1.4.a
 *     Two-Syllable Words                      L5  Join the Syllables, Read the Word G1-331, G1-334 + Syllable Splitter
 *                                                 1:word-families-syllable-reading#join-the-syllables       RF.1.3.e
 *   Grade 2 (27 → 28 weeks)
 *     Stories: Beginnings, Endings, Versions  L5  Tell About Something That Happened  led + Story Line
 *                                                 2:tell-an-event-orally (it existed, read now)              SL.2.4, SL.2.2
 *   Grade 3 (24 → 28 weeks)
 *     Stories: Evidence, Lessons, Characters  L5  Read Aloud with Expression          led + Reading Easel
 *                                                 3:prepare-reading-aloud (it existed, read now)             RF.3.4.b
 *     Opinion Writing                         L5  Opinion Talk                        led + Pearl's Opinion Page
 *                                                 3:opinion-and-reason-in-talk (it existed, read now)        SL.3.1.d
 *     Informative Writing and Research        L5  Research by Survey                  led + Class Graph
 *                                                 NEW 3:class-survey                                         W.3.7
 *     Narrative Writing                       L5  Record Your Story                   led + Reading Easel
 *                                                 NEW 3:record-your-story                                    SL.3.5
 *
 * The three points that existed came from the German and Swedish year designs with a READINESS code; their English
 * rows go into curricula/en/crosswalk-overrides.json and their Texas rows replace "not yet read". The Swedish lessons
 * on two of them set `tool: null` and `activity: null`, so the tool and the activity added here change no lesson of
 * another language. Units whose description counts their lessons get the new count (operator ruling 2026-11-25).
 *
 *   node scripts/units/year/place-ready-e5.en.literacy.js        (refuses to run twice; checks before it writes)
 * Then: build-points · build-assets · every curricula/build-<x>.js · notes/apply.js · assemble --loc=en ·
 *       apply-pacing-to-defs.js · assemble · build-checks --unit (the two Grade 1 units) · build-guide --unit ·
 *       build-year-plan --plan · sub-plans assemble · build-looks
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
const REVIEW = 'Stage E-5 2026-12-13';
const PEARL = 'pearl-opinion-page.back-it-up.ri-2-8';
// the lessons, each appended to the end of its unit
const LESSONS = [
  { unit: 'g1-reading-to-learn-informational-texts', def: { point: '1:read-and-follow', id: '1:read-and-follow#follow-written-directions', types: ['G1-339', 'G1-340'] } },
  { unit: 'g1-two-syllable-words', def: { point: '1:word-families-syllable-reading', id: '1:word-families-syllable-reading#join-the-syllables', types: ['G1-331', 'G1-334'], tool: 'syllable-splitter', activity: null, standards: ['RF.1.3.e'] } },
  { unit: 'g2-stories-beginnings-endings-and-versions', def: { point: '2:tell-an-event-orally', led: true } },
  { unit: 'g3-stories-evidence-lessons-characters', def: { point: '3:prepare-reading-aloud', led: true } },
  { unit: 'g3-opinion-writing', def: { point: '3:opinion-and-reason-in-talk', led: true } },
  { unit: 'g3-informative-writing-and-research', def: { point: '3:class-survey', led: true } },
  { unit: 'g3-narrative-writing', def: { point: '3:record-your-story', led: true } },
];
// points made here (Grade 3 literacy, order.json: after the unit's last point)
const NEWPOINTS = [
  { tp: '3:class-survey', strand: 'Writing', code: 'W.3.7', after: '3:short-research-report',
    skill: 'Research a question by survey: write a question with two or three answers, ask every classmate once, tally and graph the answers, and report facts the results show with their source',
    tx: [['ELAR.3.13.A', 'teaches'], ['ELAR.3.13.C', 'teaches'], ['ELAR.3.13.D', 'teaches'], ['ELAR.3.13.H', 'teaches']],
    txWhy: 'Writing a survey question is «generate questions on a topic for formal and informal inquiry»; asking every classmate and tallying the answers is «identify and gather relevant information from a variety of sources», the class being a «primary source»; the report with its graph is «use an appropriate mode of delivery, whether written, oral, or multimodal, to present results».' },
  { tp: '3:record-your-story', strand: 'Speaking and Listening', code: 'SL.3.5', after: '3:words-for-effect',
    skill: 'Read one\'s own story aloud in phrases with a voice for each character, record it, listen back, and record it again better',
    tx: [['ELAR.3.4', 'teaches'], ['ELAR.3.1.C', 'teaches']],
    txWhy: 'Practicing and recording one\'s story in phrases, with a voice for each character, is «use appropriate fluency rate, accuracy, and prosody when reading grade-level text»; recording it for a listener is «speak coherently ... employing eye contact, speaking rate, volume, enunciation, and the conventions of language».' },
];
// points that existed with a READINESS code: their English rows (overrides) and Texas rows (in place of "not yet read")
const READ_NOW = [
  { tp: '2:tell-an-event-orally', en: [['SL.2.4', 'teaches'], ['SL.2.2', 'teaches']],
    enWhy: 'Telling a partner one event in order with when, where, who, and what happened is SL.2.4 (tell a story or recount an experience with appropriate facts and relevant, descriptive details); the partner telling it back is SL.2.2 (recount key ideas or details of information presented orally).',
    tx: [['ELAR.2.1.C', 'teaches'], ['ELAR.2.1.A', 'teaches']],
    txWhy: 'Telling the event in order is «share information and ideas that focus on the topic under discussion, speaking clearly at an appropriate pace»; listening so as to tell it back is «listen actively, ask relevant questions to clarify information, and answer questions using multi-word responses».' },
  { tp: '3:prepare-reading-aloud', en: [['RF.3.4.b', 'teaches']],
    enWhy: 'Marking a poem and a fable for pauses and stress and practicing them until they sound like talking is RF.3.4.b (read grade-level prose and poetry orally with accuracy, appropriate rate, and expression on successive readings).',
    tx: [['ELAR.3.4', 'teaches']],
    txWhy: 'Marking pauses and stressed words and practicing the reading is «use appropriate fluency rate, accuracy, and prosody when reading grade-level text».' },
  { tp: '3:opinion-and-reason-in-talk', en: [['SL.3.1.d', 'teaches']], activities: [PEARL],
    enWhy: 'Saying what one thinks with a reason, answering a classmate\'s reason, and changing or keeping one\'s view for a reason is SL.3.1.d (explain their own ideas and understanding in light of the discussion).',
    tx: [['ELAR.3.1.A', 'teaches'], ['ELAR.3.1.C', 'teaches']],
    txWhy: 'Answering what a classmate just said is «listen actively, ask relevant questions to clarify information, and make pertinent comments»; giving one\'s opinion with a reason to the group is «speak coherently about the topic under discussion».' },
];
// tools that model a lesson (tools.json): the point is added to the tool's list
const TOOLS = [['syllable-splitter', '1:word-families-syllable-reading'], ['story-line', '2:tell-an-event-orally'], ['class-graph', '3:class-survey'], ['reading-easel', '3:record-your-story']];
// descriptions that count the unit's lessons get the new count (and the new lesson)
const DESCRIPTIONS = {
  'g1-reading-to-learn-informational-texts': ['A two-week Grade 1 reading unit with short informational texts: 4 lessons on key details, the main topic, text features, and comparing two animal fact files.',
    'A two-week Grade 1 reading unit with short informational texts: 5 lessons on key details, the main topic, text features, two animal fact files, and written directions.'],
  'g1-two-syllable-words': ['A Grade 1 phonics unit: 4 lessons on the vowel in every syllable, compound words, splitting words into syllables, and the heart words said, was, of, and could.',
    'A Grade 1 phonics unit: 5 lessons on the vowel in every syllable, compound words, splitting and joining syllables, and the heart words said, was, of, and could.'],
  'g3-stories-evidence-lessons-characters': ['A Grade 3 reading unit on fables and folktales: 4 lessons on answering with evidence, the central message, character traits, and talking about a story.',
    'A Grade 3 reading unit on fables and folktales: 5 lessons on answering with evidence, the central message, character traits, talking about a story, and reading aloud.'],
};
const NOTES_FILE = 'scripts/units/notes/en-literacy-e5.js';

// ---- everything is read and checked first
const notes = require(file(NOTES_FILE)).points;
for (const L of LESSONS) {
  const key = L.def.id || L.def.point, n = notes[key];
  if (!n || !n.title || !n.objective || !n.note || !n.note.mistake || !n.note.words || !n.note.watch) throw new Error('no whole teacher note of ' + key + ' in ' + NOTES_FILE);
  const all = [n.title, n.objective, n.routine || '', n.note.mistake, n.note.words, n.note.watch].join(' ');
  if (/[‘’“”]/.test(all)) throw new Error('the note of ' + key + ' has curly quotation marks');
  if (/\bfree\b|Premium/i.test(all)) throw new Error('the note of ' + key + ' says free or Premium');
  if (L.def.led && (!n.routine || n.routine.length < 120 || n.routine.length > 450)) throw new Error('the led lesson ' + key + ' needs a routine of 120 to 450 characters (' + (n.routine || '').length + ')');
  const len = n.objective.length + n.note.mistake.length + n.note.words.length + n.note.watch.length + (n.routine || '').length;
  if (len > 1900) throw new Error('the note of ' + key + ' has ' + len + ' letters (its sheet holds about 1,850)');
}
for (const [u, [, now]] of Object.entries(DESCRIPTIONS)) if (now.length < 110 || now.length > 168) throw new Error('description of ' + u + ': ' + now.length + ' characters');
const out = [];   // [file, text]
const allPts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const has = (tp) => allPts.some((x) => x.id === tp);
for (const L of LESSONS) if (!NEWPOINTS.some((p) => p.tp === L.def.point) && !has(L.def.point)) throw new Error('the point ' + L.def.point + ' does not exist');
for (const L of LESSONS) for (const t of L.def.types || []) { const p = allPts.find((x) => x.id === L.def.point); if (!p.types.includes(t)) throw new Error(t + ' is not a type of ' + L.def.point); }
{
  const assets = JSON.parse(read('frontend/content/teaching-graph/assets/en.json'));
  for (const L of LESSONS) for (const t of L.def.types || []) { const a = assets.types[t]; if (!a || !(a.p || []).reduce((x, y) => x + y, 0)) throw new Error(t + ' has no published English page'); }
  if (!(assets.activities || {})[PEARL]) throw new Error(PEARL + ' is not live in English');
}
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of NEWPOINTS) {
    if (j.points.some((x) => x.tp === p.tp) || has(p.tp)) throw new Error(p.tp + ' exists: this script ran before');
    j.points.push({ tp: p.tp, grade: '3', strand: p.strand, code: p.code, skill: p.skill, led: true });   // taught by the teacher without a page
  }
  for (const p of READ_NOW.filter((x) => x.activities)) {
    const x = j.points.find((y) => y.tp === p.tp); if (!x) throw new Error(p.tp + ' is not in extra-points.json');
    if ((x.activities || []).length) throw new Error(p.tp + ' has activities already: ' + x.activities.join(', '));
    x.activities = p.activities.slice();
  }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/tools.json', raw = read(f), j = JSON.parse(raw);
  for (const [k, tp] of TOOLS) { const t = j.tools[k]; if (!t) throw new Error('no tool ' + k); if (t.points.includes(tp)) throw new Error(k + ' lists ' + tp + ' already'); t.points.push(tp); }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  const list = j.subjects.literacy['3'];
  for (const p of NEWPOINTS) { const at = list.indexOf(p.after); if (at < 0) throw new Error('order: no ' + p.after); if (list.includes(p.tp)) throw new Error('order: ' + p.tp + ' is listed'); list.splice(at + 1, 0, p.tp); }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/curricula/en/crosswalk-overrides.json', raw = read(f), j = JSON.parse(raw);
  const fw = new Set(JSON.parse(read('frontend/content/curricula/en/framework.json')).nodes.map((n) => n.id));
  for (const p of READ_NOW) {
    if (j.points[p.tp]) throw new Error('crosswalk-overrides.json holds ' + p.tp + ' already');
    for (const [id] of p.en) if (!fw.has(id)) throw new Error(id + ' is not a Common Core node');
    j.points[p.tp] = { rows: p.en.map(([id, rel]) => ({ id, rel })), why: p.enWhy, review: REVIEW };
  }
  for (const p of NEWPOINTS) if (!fw.has(p.code)) throw new Error(p.code + ' is not a Common Core node');
  out.push([f, jsonLike(raw, j)]);
}
{
  const txNodes = new Set(JSON.parse(read('frontend/content/curricula/en-tx/framework.json')).nodes.map((n) => n.id));
  for (const p of [...NEWPOINTS, ...READ_NOW]) for (const [id] of p.tx) if (!txNodes.has(id)) throw new Error(id + ' is not a TEKS node');
}
for (const loc of fs.readdirSync(file('frontend/content/curricula')).filter((d) => fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)))) {
  const f = `frontend/content/curricula/${loc}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  for (const p of NEWPOINTS) {
    if (holder[p.tp]) throw new Error(loc + ': ' + p.tp + ' is authored already');
    holder[p.tp] = loc === 'en-tx'
      ? { rows: p.tx.map(([id, rel]) => ({ id, rel })), why: p.txWhy, review: REVIEW }
      : { none: 'not yet read against this curriculum', why: 'The point was added on 2026-12-13 for the English literacy of Grade 3 (Stage E-5: a lesson the teacher leads, with a routine and a tool); no unit of this language teaches it yet. Read it against the wording when one does.', review: REVIEW };
  }
  if (loc === 'en-tx') for (const p of READ_NOW) {
    if (!holder[p.tp] || !holder[p.tp].none) throw new Error('en-tx: ' + p.tp + ' is not the "not yet read" entry this script replaces');
    holder[p.tp] = { rows: p.tx.map(([id, rel]) => ({ id, rel })), why: p.txWhy, review: REVIEW };
  }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/units/defs/en.json', raw = read(f), defs = JSON.parse(raw);
  const keys = new Set(defs.units.flatMap((u) => u.lessons.map((l) => l.id || l.point)));
  for (const L of LESSONS) {
    const u = defs.units.find((x) => x.id === L.unit); if (!u) throw new Error('no unit ' + L.unit);
    const key = L.def.id || L.def.point; if (keys.has(key)) throw new Error(key + ' is taught already: this script ran before');
    u.lessons.push(Object.assign({}, L.def));
    if (DESCRIPTIONS[u.id]) { const [was, now] = DESCRIPTIONS[u.id]; if (u.metaDescription !== was) throw new Error('the description of ' + u.id + ' is not the one this script replaces: ' + u.metaDescription); u.metaDescription = now; }
    console.log(u.id + ': ' + u.lessons.length + ' lessons, the last ' + key);
  }
  out.push([f, jsonLike(raw, defs)]);
}

// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('points added: ' + NEWPOINTS.map((p) => p.tp).join(', ') + '; read now: ' + READ_NOW.map((p) => p.tp).join(', ') + '; ' + LESSONS.length + ' lessons appended');
