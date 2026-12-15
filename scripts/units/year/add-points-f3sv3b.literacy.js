#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-3 (2026-12-10): the teaching points of the Swedish åk 3 literacy pages of batch
 * SV-3b (och or att, fact texts and information search, punctuation, spelling and a word list, talking and listening,
 * presentations, letters, reviews, posters and writing online; Level Set yfr). Same shape as
 * add-points-f3sv3a.literacy.js: every worksheet type sits under a point (content-graph gate G2), the lessons on these
 * points are placed with the åk 3 units (F-4). Codes are READINESS:<name> (a Swedish-only point never shows as an open
 * US objective); the Lgr22 row is the line the Swedish designer gave the lesson. Existing points take the pages whose
 * skill they already teach exactly (MAP).
 *
 *   node scripts/units/year/add-points-f3sv3b.literacy.js      (refuses to run twice)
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
  { tp: '3:och-or-att', grade: '3', strand: L, types: ['G3-759'], after: '3:joining-words', sv: 'SV.1-3.1.6',
    skill: 'Choose och or att in a sentence: och joins two things of the same kind, att stands before a verb in its base form (test: can one say ska before the next word?)' },
  { tp: '3:spell-common-words', grade: '3', strand: L, types: ['G3-770'], after: '3:tricky-words-enough-though-ocean', sv: 'SV.1-3.1.6',
    skill: 'Spell common Swedish words right (double consonants, sj-, tj- and j-sounds, words one often sees), check them in a word list and correct them in one\'s own text' },
  { tp: '3:words-that-sound-alike', grade: '3', strand: L, types: ['G3-771'], after: '3:spell-common-words', sv: 'SV.1-3.1.6',
    skill: 'Tell words that sound the same but are spelled differently apart (jul and hjul, hjärta and järn) and choose the spelling that fits the sentence' },
  { tp: '3:end-marks-own-texts', grade: '3', strand: L, types: ['G3-767'], after: '3:possessive-nouns', sv: 'SV.1-3.1.6',
    skill: 'End every sentence of one\'s own text with a full stop, a question mark or an exclamation mark that fits what the sentence does' },
  { tp: '3:capital-or-small-letter', grade: '3', strand: L, types: ['G3-769'], after: '3:capitals-in-titles', sv: 'SV.1-3.1.6',
    skill: 'Write names of people and places with a capital letter and days, months and holidays with a small one, as Swedish does' },
  { tp: '3:search-words', grade: '3', strand: RI, types: ['G3-762'], after: '3:text-features-search-tools', sv: 'SV.1-3.5.1',
    skill: 'Search the web for an answer with a few good search words and choose, from a list of hits, the one that answers the question' },
  { tp: '3:who-wrote-it-and-why', grade: '3', strand: RI, types: ['G3-763'], after: '3:text-purposes', sv: 'SV.1-3.5.2',
    skill: 'Ask who wrote a text and why (to sell, to inform, to entertain, to say what one thinks) and whether one can trust all of it' },
  { tp: '3:write-a-fact-text', grade: '3', strand: W, types: ['G3-766'], after: '3:facts-definitions-details', sv: 'SV.1-3.1.3',
    skill: 'Write a short fact text about an animal in one\'s own words from notes, with a heading, subheadings and the source where the facts were found' },
  { tp: '3:opinion-and-reason-in-talk', grade: '3', strand: SL, types: ['G3-773'], after: '3:discussion-stay-on-topic', sv: 'SV.1-3.2.1',
    skill: 'In a conversation, say what one thinks and why, listen to the reasons of others and agree or disagree with a reason of one\'s own' },
  { tp: '3:give-and-follow-directions', grade: '3', strand: SL, types: ['G3-775'], after: '3:ask-and-summarize', sv: 'SV.1-3.2.3',
    skill: 'Follow spoken directions on a map (go straight, turn left or right, walk two blocks north, go past the library) and give a partner directions clear enough to get there' },
  { tp: '3:tone-and-body-language', grade: '3', strand: SL, types: ['G3-778'], after: '3:feedback-on-a-talk', sv: 'SV.1-3.4.3',
    skill: 'Say the same sentence in different ways with tone of voice, face and body, and hear how the way something is said changes what it means' },
  { tp: '3:write-a-letter-or-invitation', grade: '3', strand: W, types: ['G3-779'], after: '3:write-for-a-reader', sv: 'SV.1-3.1.3',
    skill: 'Write a letter or an invitation with a greeting, what one wants to say or invite to (what, when, where) and a closing that suits the reader' },
  { tp: '3:book-review', grade: '3', strand: W, types: ['G3-780'], after: '3:write-a-letter-or-invitation', sv: 'SV.1-3.1.2',
    skill: 'Write a short book review: what the book is about without giving away the end, what one thought of it and why, and who one would recommend it to' },
  { tp: '3:make-a-poster', grade: '3', strand: W, types: ['G3-783'], after: '3:book-review', sv: 'SV.1-3.3.5',
    skill: 'Make a poster where a heading, pictures with captions and short fact boxes work together for a reader' },
  { tp: '3:write-on-a-computer', grade: '3', strand: W, types: ['G3-781'], after: '3:final-copy', sv: 'SV.1-3.1.5',
    skill: 'Write and edit a text on a computer: capital letters, spaces and punctuation with the keys, correcting with delete, and saving the text' },
];
// the pages whose skill a point of the graph already teaches
const MAP = {
  'G3-760': '3:answer-with-evidence',          // a fact text: answer questions and name the subheading where the answer is
  'G3-761': '3:text-features-search-tools',    // table of contents and index of a fact book
  'G3-764': '3:take-notes-and-sort',           // key words noted in a mind map, sorted under the headings
  'G3-765': '3:maps-diagrams-photos',          // tables and charts read with the words of a fact text
  'G3-768': '3:commas-in-lists',               // commas in lists, none before och
  'G3-772': '3:dictionary-glossary',           // ABC order to find a word in a word list and its meaning
  'G3-774': '3:ask-and-summarize',             // listen and retell in one's own words
  'G3-776': '3:short-talk',                    // prepare a presentation with key word cards and a picture
  'G3-777': '3:feedback-on-a-talk',            // voice, eyes and body checked by a listener and oneself
  'G3-782': '3:final-copy',                    // a fair copy in legible, even handwriting
  'G3-784': '3:write-for-a-reader',            // think of the reader when writing online
};
const UNREAD = 'not yet read against this curriculum';
const REVIEW = 'Stage F-3, 2026-12-10: the line the Swedish designer of the year gave the lesson (design.sv.literacy.json); the F-4 note writer reads it again with the unit';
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
      holder[p.tp] = { none: UNREAD, why: 'The point was added on 2026-12-10 for the Swedish literacy year design (Stage F-3, batch SV-3b); no unit of this language teaches it yet. Read it again when one does.', review: REVIEW };
    }
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('points added: ' + POINTS.length + '; types mapped: ' + (Object.keys(MAP).length + POINTS.reduce((a, p) => a + p.types.length, 0)) + '; curricula: ' + curricula.length);
