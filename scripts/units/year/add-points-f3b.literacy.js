#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-3 (2026-11-30): the teaching points of the Swedish literacy pages of batch SV-B
 * (förskoleklass and åk 1: talk, listening, books and stories, writing, fact texts; Level Set yfc). Every worksheet type
 * sits under a point (content-graph gate G2), so a batch maps its types when it is committed; the lessons on these
 * points are placed with the grade's units (F-4). Same shape as add-points-f3a.literacy.js.
 *
 * New points (the lesson of the Swedish year design that each one carries; grade K = förskoleklass):
 *   K:talk-rules                 K-735  Våra samtalsregler
 *   K:write-my-name              K-736  Mitt namn
 *   K:tell-an-experience         K-737  Berättarhanden
 *   K:ways-to-send-a-message     K-739  Hur skickar vi ett meddelande?
 *   K:what-to-share-online       K-740  Vad får man dela?
 *   K:fact-book-or-story-book    K-744  Faktabok eller sagobok?
 *   1:handwriting-start-and-line G1-731 Handstil: börja rätt och följ skrivlinjen
 *   1:show-and-tell              G1-737 Visa och berätta
 *   1:follow-oral-instructions   G1-738 Gör som jag säger: muntliga instruktioner
 *   1:write-about-myself         G1-740 Skriva om mig själv
 *   1:list-and-note              G1-741 Skriva en lista och en lapp
 *   1:keyboard-writing           G1-743 Skriva på tangentbord
 *   1:story-or-fact-text         G1-744 Berättelse eller faktatext?
 *   1:fix-up-strategies          G1-747 Läsfixare
 *   1:read-picture-instructions  G1-749 Läsa en bildinstruktion
 * Existing points take the other types (MAP): each is the point whose skill the page practises exactly.
 *
 * Codes are READINESS:<name>: a Swedish-only point must not appear as an open US objective on the English curriculum
 * pages (the lesson of add-points-f3a). The Lgr22 row is the line the Swedish designer gave the lesson; every other
 * curriculum says "not yet read against this curriculum".
 *
 *   node scripts/units/year/add-points-f3b.literacy.js      (refuses to run twice)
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
const POINTS = [
  { tp: 'K:talk-rules', grade: 'K', strand: SL, types: ['K-735'], after: 'K:story-questions', sv: 'F.1.1',
    skill: 'Agree on the class\'s talk rules (listen, raise a hand, wait for one\'s turn, look at the one who speaks) with pictures, keep them in a talking circle, and say which rules one kept' },
  { tp: 'K:tell-an-experience', grade: 'K', strand: SL, types: ['K-737'], after: 'K:talk-rules', sv: 'F.1.1',
    skill: 'Tell the class about something one has done, in order, with the story hand (who, where, what happened, then, how it ended)' },
  { tp: 'K:write-my-name', grade: 'K', strand: HW, types: ['K-736'], after: 'K:letter-formation', sv: 'F.1.4',
    skill: 'Write one\'s own name with a capital first letter, find its letters, and know it from the names of classmates' },
  { tp: 'K:ways-to-send-a-message', grade: 'K', strand: W, types: ['K-739'], after: 'K:small-moment-draw-write', sv: 'F.1.6',
    skill: 'Tell the ways a message reaches someone (a note, a letter, a phone call, a text on a screen) and send one\'s own message by drawing and play-writing' },
  { tp: 'K:what-to-share-online', grade: 'K', strand: SL, types: ['K-740'], after: 'K:ways-to-send-a-message', sv: 'F.1.7',
    skill: 'Tell what is fine to do and share on a screen and when to stop and ask an adult first (pictures of others, one\'s name and address, strangers, something scary)' },
  { tp: 'K:fact-book-or-story-book', grade: 'K', strand: RI, types: ['K-744'], after: 'K:fact-text-key-details', sv: 'F.1.3',
    skill: 'Tell a fact book from a story book by its cover and pictures, and say what each kind of book is for' },
  { tp: '1:handwriting-start-and-line', grade: '1', strand: HW, types: ['G1-731'], after: '1:letter-sound-intro', sv: 'SV.1-3.1.5',
    skill: 'Write the small letters by their families with the right start point and stroke direction, sitting on the writing line, with even spaces between words' },
  { tp: '1:show-and-tell', grade: '1', strand: SL, types: ['G1-737'], after: '1:talk-rules', sv: 'SV.1-3.2.4',
    skill: 'Show the class a thing one has brought and tell about it with a plan (what it is, where it comes from, why one likes it), and answer a question from a classmate' },
  { tp: '1:follow-oral-instructions', grade: '1', strand: SL, types: ['G1-738'], after: '1:show-and-tell', sv: 'SV.1-3.2.3',
    skill: 'Listen to spoken instructions of one, two and three steps and carry them out in order, and give a classmate an instruction' },
  { tp: '1:write-about-myself', grade: '1', strand: W, types: ['G1-740'], after: '1:write-a-sentence', sv: 'SV.1-3.1.3',
    skill: 'Write sentences about oneself with starters (what one is called, what one is good at, what one likes best) and draw a picture to them' },
  { tp: '1:list-and-note', grade: '1', strand: W, types: ['G1-741'], after: '1:write-about-myself', sv: 'SV.1-3.1.3',
    skill: 'Write a list (one thing on each line) and a short note to someone with who it is to and who it is from' },
  { tp: '1:keyboard-writing', grade: '1', strand: W, types: ['G1-743'], after: '1:list-and-note', sv: 'SV.1-3.1.5',
    skill: 'Find letters on a keyboard (with å, ä and ö), the space bar, the shift key and the full stop, and type one\'s name and a short sentence' },
  { tp: '1:story-or-fact-text', grade: '1', strand: RI, types: ['G1-744'], after: '1:info-text-key-details', sv: 'SV.1-3.3.4',
    skill: 'Tell a story from a fact text by what it tells and how it looks, and sort short texts and books into the two kinds' },
  { tp: '1:fix-up-strategies', grade: '1', strand: RF, types: ['G1-747'], after: '1:word-families-syllable-reading', sv: 'SV.1-3.1.1',
    skill: 'Use the reading fixers when a word or a sentence is hard: sound the word out, read the sentence again, look at the picture, and check that it makes sense' },
  { tp: '1:read-picture-instructions', grade: '1', strand: RI, types: ['G1-749'], after: '1:story-or-fact-text', sv: 'SV.1-3.3.4',
    skill: 'Read a short instruction with numbered steps and pictures, match each step to its picture, and tell why the order matters' },
];
const MAP = {
  'K-738': 'K:spoken-written-words', 'K-741': 'K:book-parts', 'K-742': 'K:story-who-where', 'K-743': 'K:story-sequencing',
  'G1-732': '1:talk-rules', 'G1-733': '1:book-talk', 'G1-734': '1:characters-setting-events', 'G1-735': '1:story-sequencing',
  'G1-736': '1:rhyming', 'G1-739': '1:story-key-details', 'G1-742': '1:revise-and-edit-checklist', 'G1-745': '1:info-text-key-details',
  'G1-746': '1:text-features', 'G1-748': '1:all-about-a-topic', 'G1-750': '1:story-writing',
};
const UNREAD = 'not yet read against this curriculum';
const REVIEW = 'Stage F-3, 2026-11-30: the line the Swedish designer of the year gave the lesson (design.sv.literacy.json); the F-4 note writer reads it again with the unit';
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
      holder[p.tp] = { none: UNREAD, why: 'The point was added on 2026-11-30 for the Swedish literacy year design (Stage F-3); no unit of this language teaches it yet. Read it again when one does.', review: REVIEW };
    }
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('points added: ' + POINTS.length + '; types mapped: ' + (Object.keys(MAP).length + POINTS.reduce((a, p) => a + p.types.length, 0)) + '; curricula: ' + curricula.length);
