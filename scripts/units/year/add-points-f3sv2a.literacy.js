#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-3 (2026-12-09): the teaching points of the Swedish åk 2 literacy pages of batch
 * SV-2a (long and short vowels, dubbelteckning, k/ck, m/mm, dictation, fluency, the läsfixare, author and illustrator,
 * definite form, comparing adjectives, hard and soft vowels, the sj-, tj- and j-ljud, words with two meanings; Level Set
 * yfo). Same shape as add-points-f3b.literacy.js: every worksheet type sits under a point (content-graph gate G2), the
 * lessons on these points are placed with the åk 2 units (F-4). Codes are READINESS:<name> (a Swedish-only point never
 * shows as an open US objective); the Lgr22 row is the line the Swedish designer gave the lesson.
 * Existing points take the pages whose skill they already teach exactly (MAP).
 *
 *   node scripts/units/year/add-points-f3sv2a.literacy.js      (refuses to run twice)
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
  { tp: '2:vowel-length-word-pairs', grade: '2', strand: RF, types: ['G2-706'], after: '2:short-or-long-vowel', sv: 'SV.1-3.1.6',
    skill: 'Read word pairs where the length of the vowel changes the word (glas and glass, tak and tack, vit and vitt) and choose the word a sentence needs' },
  { tp: '2:m-or-mm', grade: '2', strand: L, types: ['G2-708'], after: '2:spelling-rules', sv: 'SV.1-3.1.6',
    skill: 'Write one m at the end of a word (rum, hem, kam) and two when a vowel follows (rummet, hemma, kammen), and fill m or mm in sentences' },
  { tp: '2:dictation-vowel-length', grade: '2', strand: L, types: ['G2-709'], after: '2:m-or-mm', sv: 'SV.1-3.1.6',
    skill: 'Write words and short sentences from dictation, listen to the vowel before deciding on a double consonant, and check the spelling afterwards' },
  { tp: '2:predict-and-check', grade: '2', strand: RL, types: ['G2-711'], after: '2:read-and-answer', sv: 'SV.1-3.1.1',
    skill: 'Guess what will happen in a story from its title and picture, say what the guess builds on, read on and check whether it came true' },
  { tp: '2:hard-words-detective', grade: '2', strand: RL, types: ['G2-712'], after: '2:predict-and-check', sv: 'SV.1-3.1.1',
    skill: 'Find a hard word in a text and work out what it means from the sentences around it, then choose the explanation that fits' },
  { tp: '2:pictures-in-the-head', grade: '2', strand: RL, types: ['G2-713'], after: '2:hard-words-detective', sv: 'SV.1-3.1.1',
    skill: 'Make a picture in one\'s head while reading: underline the words that tell colour, size and place, and draw what the text describes' },
  { tp: '2:questions-on-and-between-lines', grade: '2', strand: RL, types: ['G2-714'], after: '2:pictures-in-the-head', sv: 'SV.1-3.1.2',
    skill: 'Answer questions whose answer stands in the text and questions one must think out from the text, and tell the two kinds apart' },
  { tp: '2:tell-the-most-important', grade: '2', strand: RL, types: ['G2-715'], after: '2:questions-on-and-between-lines', sv: 'SV.1-3.2.2',
    skill: 'Sum up a short story with the most important parts only: who, where, what happened and how it ended' },
  { tp: '2:compare-with-adjectives', grade: '2', strand: L, types: ['G2-718'], after: '2:words-in-real-life', sv: 'SV.1-3.1.6',
    skill: 'Compare with adjectives in three steps (kort, kortare, kortast), write the forms, and learn the few words that change completely (liten, mindre, minst)' },
  { tp: '2:hard-and-soft-vowels', grade: '2', strand: RF, types: ['G2-719'], after: '2:vowel-length-word-pairs', sv: 'SV.1-3.1.1',
    skill: 'Hear whether k, g and sk sound hard or soft and sort the words by the vowel that follows (a, o, u, å are hard; e, i, y, ä, ö are soft)' },
  { tp: '2:sj-sound', grade: '2', strand: RF, types: ['G2-720'], after: '2:hard-and-soft-vowels', sv: 'SV.1-3.1.6',
    skill: 'Hear the sj-sound and spell it as sj, sk, skj or stj, and sort words by the spelling of the sound' },
  { tp: '2:tj-sound', grade: '2', strand: RF, types: ['G2-721'], after: '2:sj-sound', sv: 'SV.1-3.1.6',
    skill: 'Hear the tj-sound and spell it as tj, k or kj, and tell it from the sj-sound in word pairs' },
  { tp: '2:j-sound', grade: '2', strand: RF, types: ['G2-722'], after: '2:tj-sound', sv: 'SV.1-3.1.6',
    skill: 'Hear the j-sound and spell it as j, g, gj, hj, dj or lj, and choose the spelling a word needs' },
  { tp: '2:sj-or-tj', grade: '2', strand: RF, types: ['G2-723'], after: '2:j-sound', sv: 'SV.1-3.1.6',
    skill: 'Sort pictured words by the sound they begin with, the sj-sound or the tj-sound, and mark the words spelled with three letters' },
  { tp: '2:two-meanings-in-sentences', grade: '2', strand: L, types: ['G2-724'], after: '2:synonyms', sv: 'SV.1-3.1.1',
    skill: 'Read words with two meanings (krona, våg, mask) and choose the picture the meaning in a sentence fits' },
];
// the pages whose skill a point of the graph already teaches
const MAP = {
  'G2-703': '2:short-or-long-vowel',          // hear long or short vowel, mark it and sort the words in two columns
  'G2-704': '2:spelling-rules',               // dubbelteckning: a short vowel before one consonant sound doubles it
  'G2-705': '2:spelling-rules',               // a double consonant or two different consonants after a short vowel
  'G2-707': '2:spelling-rules',               // k or ck after a long or a short vowel
  'G2-710': '2:reading-in-phrases',           // reading arcs: read the words that belong together without stopping
  'G2-716': '2:book-profile',                 // who wrote the book and who drew its pictures
  'G2-717': '2:articles-definite-indefinite', // en katt and katten: indefinite and definite form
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
      holder[p.tp] = { none: UNREAD, why: 'The point was added on 2026-12-09 for the Swedish literacy year design (Stage F-3); no unit of this language teaches it yet. Read it again when one does.', review: REVIEW };
    }
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('points added: ' + POINTS.length + '; types mapped: ' + (Object.keys(MAP).length + POINTS.reduce((a, p) => a + p.types.length, 0)) + '; curricula: ' + curricula.length);
