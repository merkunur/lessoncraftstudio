#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-3 (2026-12-09): the teaching points of the Swedish åk 3 literacy pages of batch
 * SV-3a (reading and understanding stories, a chapter book, future tense and word classes, writing a narrative text,
 * folk tales, myths, poems, authors and comics; Level Set yfq). Same shape as add-points-f3sv2b.literacy.js: every
 * worksheet type sits under a point (content-graph gate G2), the lessons on these points are placed with the åk 3 units
 * (F-4). Codes are READINESS:<name> (a Swedish-only point never shows as an open US objective); the Lgr22 row is the line
 * the Swedish designer gave the lesson. Existing points take the pages whose skill they already teach exactly (MAP).
 *
 *   node scripts/units/year/add-points-f3sv3a.literacy.js      (refuses to run twice)
 * Then: node scripts/teaching-graph/build-points.js · every scripts/curricula/build-<x>.js · scripts/teaching-graph/gates.js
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
const SL = 'Speaking and Listening', RF = 'Reading: Foundational Skills', RI = 'Reading: Informational Text', RL = 'Reading: Literature', W = 'Writing', HW = 'Handwriting';
const L = 'Language';
const POINTS = [
  { tp: '3:chapter-book-log', grade: '3', strand: RL, types: ['G3-741'], after: '3:choose-a-book', sv: 'SV.1-3.3.1',
    skill: 'Choose a chapter book (the back cover, the first page, the five-finger test) and keep a reading log over several weeks: the minutes read, what happened in each chapter, and a thought, a feeling or a question about the book' },
  { tp: '3:future-tense', grade: '3', strand: L, types: ['G3-742'], after: '3:perfect-tense', sv: 'SV.1-3.1.6',
    skill: 'Write about what will happen with ska or kommer att and the infinitive, and tell yesterday, today and tomorrow apart by the form of the verb' },
  { tp: '3:story-opening', grade: '3', strand: W, types: ['G3-744'], after: '3:plan-a-story', sv: 'SV.1-3.3.2',
    skill: 'Begin a story so that the reader wants to read on: with a question, a line of dialogue, a sound or a description of the place' },
  { tp: '3:describe-the-setting', grade: '3', strand: W, types: ['G3-745'], after: '3:story-opening', sv: 'SV.1-3.3.2',
    skill: 'Describe where and when a story happens with what one sees, hears, smells and feels there' },
  { tp: '3:write-story-from-plan', grade: '3', strand: W, types: ['G3-748'], after: '3:time-words-in-stories', sv: 'SV.1-3.1.3',
    skill: 'Write one\'s own story from a plan with a beginning, an event and an ending, and tick each part when it is written' },
  { tp: '3:write-a-fairy-tale', grade: '3', strand: W, types: ['G3-753'], after: '3:write-story-from-plan', sv: 'SV.1-3.1.3',
    skill: 'Write one\'s own fairy tale with a fairy-tale opening and ending, a good and an evil character, something that happens three times and a magic object' },
  { tp: '3:folk-tale-features', grade: '3', strand: RL, types: ['G3-751'], after: '3:central-message', sv: 'SV.1-3.3.1',
    skill: 'Find the features of a folk tale in a tale: the opening and the ending, things that come in threes, good and evil, and magic' },
  { tp: '3:tales-from-around-the-world', grade: '3', strand: RL, types: ['G3-752'], after: '3:folk-tale-features', sv: 'SV.1-3.3.1',
    skill: 'Compare two versions of the same tale from different parts of the world and sort what is only in one and what is in both' },
  { tp: '3:norse-myths', grade: '3', strand: RL, types: ['G3-754'], after: '3:tales-from-around-the-world', sv: 'SV.1-3.3.1',
    skill: 'Read a Norse myth about Tor, Oden and Loke, tell the gods apart by what they do and own, and tell what the myth explains' },
  { tp: '3:write-a-poem', grade: '3', strand: W, types: ['G3-756'], after: '3:poem-rhyme-simile-repetition', sv: 'SV.1-3.1.3',
    skill: 'Write one\'s own short poem with rhyme or a repeated line and a picture in words' },
  { tp: '3:know-an-author', grade: '3', strand: RL, types: ['G3-757'], after: '3:two-books-one-author', sv: 'SV.1-3.3.3',
    skill: 'Tell some facts about a children\'s book author (when and where she lived, which books she wrote and what they are about) and say what one likes in her books' },
  { tp: '3:comics-and-picture-books', grade: '3', strand: RL, types: ['G3-758'], after: '3:know-an-author', sv: 'SV.1-3.3.5',
    skill: 'Read a comic, tell speech bubbles, thought bubbles and sound words apart, see how picture and text tell the story together, and plan an own comic' },
];
// the pages whose skill a point of the graph already teaches
const MAP = {
  'G3-737': '3:prepare-reading-aloud',          // read a story aloud with phrase arcs, pauses and expression
  'G3-738': '3:story-evidence',                 // questions in the text or between the lines, the clue underlined
  'G3-739': '3:characters-actions',             // what the main character feels, and the sentence that shows it
  'G3-740': '3:central-message',                // the message of a fable
  'G3-743': '3:parts-of-speech',                // nouns, verbs, adjectives and pronouns hunted in a text
  'G3-746': '3:time-words-in-stories',          // linking words that move a story forward
  'G3-747': '3:dialogue-and-description',       // dialogue with Swedish dashes and speech verbs
  'G3-749': '3:revise-a-story',                 // add, take away and change words in a draft
  'G3-750': '3:revise-a-story',                 // response: two stars and a wish with a checklist
  'G3-755': '3:poem-rhyme-simile-repetition',   // rhyme, rhythm and images in two poems
};
const UNREAD = 'not yet read against this curriculum';
const REVIEW = 'Stage F-3, 2026-12-09: the line the Swedish designer of the year gave the lesson (design.sv.literacy.json); the F-4 note writer reads it again with the unit';
const code = (tp) => 'READINESS:' + tp.split(':')[1];

const out = [];
const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) { if (existing.has(p.tp) || j.points.some((x) => x.tp === p.tp)) throw new Error(p.tp + ' exists: this script ran before'); j.points.push({ tp: p.tp, grade: p.grade, strand: p.strand, code: code(p.tp), skill: p.skill }); }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {   // in POINTS order, so a point placed after a new one finds it
    const list = j.subjects.literacy[p.grade]; if (!Array.isArray(list)) throw new Error('order: no literacy list of grade ' + p.grade);
    const i = list.indexOf(p.after); if (i < 0) throw new Error('order: grade ' + p.grade + ' has no ' + p.after);
    list.splice(i + 1, 0, p.tp);
  }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) all[t] = p.tp;
  for (const [t, tp] of Object.entries(all)) { if (j.types[t]) throw new Error(t + ' is listed already'); j.types[t] = tp; }
  out.push([f, jsonLike(raw, j)]);
}
const curricula = fs.readdirSync(file('frontend/content/curricula')).filter((d) => fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)));
for (const c of curricula) {
  const f = `frontend/content/curricula/${c}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  const fw = JSON.parse(read(`frontend/content/curricula/${c}/framework.json`));
  const ids = new Set(JSON.stringify(fw).match(/"id":\s*"[^"]+"/g).map((x) => x.replace(/"id":\s*"/, '').slice(0, -1)));
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(c + ': ' + p.tp + ' is authored already');
    if (c === 'sv') {
      if (!ids.has(p.sv)) throw new Error('sv ' + p.tp + ': ' + p.sv + ' is not in framework.json');
      holder[p.tp] = { rows: [{ id: p.sv, rel: 'teaches' }], why: 'The Swedish year design of literacy teaches this point with a lesson on ' + p.sv + '.', review: REVIEW };
    } else {
      holder[p.tp] = { none: UNREAD, why: 'The point was added on 2026-12-09 for the Swedish literacy year design (Stage F-3, batch SV-3a); no unit of this language teaches it yet. Read it again when one does.', review: REVIEW };
    }
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('points added: ' + POINTS.length + '; types mapped: ' + (Object.keys(MAP).length + POINTS.reduce((a, p) => a + p.types.length, 0)) + '; curricula: ' + curricula.length);
