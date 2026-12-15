#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-3 (2026-12-09): the teaching points of the Swedish åk 2 literacy pages of batch
 * SV-2b (punctuation and capital letters, talking and listening, oral instructions, stories in three parts, describing a
 * character, a story map, writing and revising a story, fact books and fact texts, reading and writing instructions; Level
 * Set yfp). Same shape as add-points-f3b.literacy.js: every worksheet type sits under a point (content-graph gate G2), the
 * lessons on these points are placed with the åk 2 units (F-4). Codes are READINESS:<name> (a Swedish-only point never
 * shows as an open US objective); the Lgr22 row is the line the Swedish designer gave the lesson.
 * Existing points take the pages whose skill they already teach exactly (MAP).
 *
 *   node scripts/units/year/add-points-f3sv2b.literacy.js      (refuses to run twice)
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
  { tp: '2:tell-an-event-orally', grade: '2', strand: SL, types: ['G2-728'], after: '2:build-on-others-talk', sv: 'SV.1-3.2.1',
    skill: 'Tell a friend about something one has been part of, in order, with when, where, who and what happened, and let the friend retell it to show it was understood' },
  { tp: '2:listen-and-comment', grade: '2', strand: SL, types: ['G2-731'], after: '2:present-with-cue-cards', sv: 'SV.1-3.2.1',
    skill: 'Listen to a classmate\'s presentation, say something that was good about its content and ask a question that shows one has listened' },
  { tp: '2:give-oral-instructions', grade: '2', strand: SL, types: ['G2-732'], after: '2:listen-and-comment', sv: 'SV.1-3.2.3',
    skill: 'Follow, restate, and give spoken directions of three or four steps with order and position words (first, next, last; under, on, next to), then check together that the work matches' },
  { tp: '2:spoken-and-written-language', grade: '2', strand: L, types: ['G2-729'], after: '2:give-oral-instructions', sv: 'SV.1-3.4.4',
    skill: 'Compare spoken and written Swedish (dom and de, mej and mig, nån and någon, sen and sedan) and write spoken sentences as they are written' },
  { tp: '2:describe-a-character', grade: '2', strand: RL, types: ['G2-734'], after: '2:story-beginning-ending', sv: 'SV.1-3.3.2',
    skill: 'Describe a person in a story, both how the person looks and what the person is like, and show a trait with something the person does in the text' },
  { tp: '2:plan-story-map', grade: '2', strand: W, types: ['G2-735'], after: '2:describe-a-character', sv: 'SV.1-3.4.1',
    skill: 'Plan one\'s own story in a story map with person, place, problem, solution and ending before writing it' },
  { tp: '2:write-story-three-parts', grade: '2', strand: W, types: ['G2-736'], after: '2:plan-story-map', sv: 'SV.1-3.1.3',
    skill: 'Write one\'s own story from a story map with a beginning that presents person and place, events with a problem, and an ending, joined by linking words' },
  { tp: '2:write-an-instruction', grade: '2', strand: W, types: ['G2-741'], after: '2:steps-in-order', sv: 'SV.1-3.1.3',
    skill: 'Write an instruction with a heading, a list of what one needs and numbered steps that begin with a verb, and let a friend try whether it can be followed' },
];
// the pages whose skill a point of the graph already teaches
const MAP = {
  'G2-725': '2:sentence-types',           // statement, question, exclamation: the end mark in a box, read with the right voice
  'G2-726': '2:capitals-special-names',   // names of people, animals, cities and countries with a capital letter
  'G2-727': '2:build-on-others-talk',     // a group talk mat: agree, see it another way, ask for more
  'G2-730': '2:present-with-cue-cards',   // a first presentation about an animal from three keywords and a picture
  'G2-733': '2:story-beginning-ending',   // the three parts of a story, cut and laid in order
  'G2-737': '2:revise-edit-story',        // read to a friend, two stars and a wish, improve the story
  'G2-738': '2:text-features',            // a fact book: table of contents and headings to find the page and the answer
  'G2-739': '2:draft-facts-closing',      // a fact text about an animal in three paragraphs under headings
  'G2-740': '2:steps-in-order',           // read and follow a folding instruction: materials and numbered steps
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
      holder[p.tp] = { none: UNREAD, why: 'The point was added on 2026-12-09 for the Swedish literacy year design (Stage F-3, batch SV-2b); no unit of this language teaches it yet. Read it again when one does.', review: REVIEW };
    }
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('points added: ' + POINTS.length + '; types mapped: ' + (Object.keys(MAP).length + POINTS.reduce((a, p) => a + p.types.length, 0)) + '; curricula: ' + curricula.length);
