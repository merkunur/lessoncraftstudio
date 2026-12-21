#!/usr/bin/env node
/**
 * Daily Teaching System, Swedish NO/SO (2026-12-21): the teaching points of the new Swedish NO/SO pages of batch
 * NOSO-3 (åk 3: G3-215 … G3-241), cloned from add-points-noso2.sv.js. Every page goes to ONE NEW point (no point of the
 * graph teaches these Swedish åk 3 skills; the close English types sit under grade-3 or different skills). The
 * curriculum line of each point is the Lgr22 cite the Swedish designer gave its lesson (design.sv.no.json /
 * design.sv.so.json), written into the sv crosswalk; every other registry marks it unread.
 *
 *   node scripts/units/year/add-points-noso3.sv.js      (refuses to run twice)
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
const PL = 'Science — Plants', AN = 'Science — Animals', LS = 'Life Science', PS = 'Physical Science', SC = 'Science',
  SS = 'Social Studies', NU = 'Health — Nutrition';
// tp, strand, the page, the design lesson key, its Lgr22 rows (cites.lgr22 of that lesson), the skill
const P = (tp, strand, type, lesson, rows, skill) => ({ tp, grade: tp.split(':')[0], strand, types: [type], lesson, rows, skill });
const POINTS = [
  P('3:skeleton-muscles', LS, 'G3-215', 'sv-no-3-057', ['NO.1-3.2.1'], 'Name the big bones of the skeleton, tell what they protect, and show which arm muscle pulls when the arm bends and stretches'),
  P('3:measure-pulse', LS, 'G3-216', 'sv-no-3-058', ['NO.1-3.2.1', 'NO.1-3.2.3', 'NO.1-3.5.1'], 'Count the pulse at rest and after jumping, colour the bars, and explain why the heart beats faster when the body works'),
  P('3:way-of-the-food', LS, 'G3-217', 'sv-no-3-059', ['NO.1-3.2.1'], 'Follow the food from the mouth through the gullet and the stomach to the intestines and tell what happens on the way'),
  P('3:gravity-falling-balls', PS, 'G3-218', 'sv-no-3-061', ['NO.1-3.3.1', 'NO.1-3.5.1'], 'Test how a heavy and a light ball of the same size fall, and draw gravity as an arrow towards the ground'),
  P('3:fair-test-ramp', PS, 'G3-219', 'sv-no-3-064', ['NO.1-3.5.1', 'NO.1-3.3.1'], 'Measure how far a toy car rolls from three ramp heights, keep everything else the same, and draw a conclusion'),
  P('3:people-in-space-timeline', SC, 'G3-220', 'sv-no-3-068', ['NO.1-3.5.2', 'NO.1-3.3.2'], 'Put the steps of how people have explored the sky and space in order, from sailors and the first telescopes to the space station'),
  P('3:computer-in-out-store', SC, 'G3-221', 'sv-no-3-069', ['TK.1-3.2.2'], 'Sort the parts of a computer by what they do: take information in, give it out or store it'),
  P('3:controlled-by-a-program', SC, 'G3-222', 'sv-no-3-070', ['TK.1-3.2.2', 'TK.1-3.1.1'], 'Tell which everyday things are controlled by a program and put the steps of a program in order'),
  P('3:program-a-traffic-light', SC, 'G3-223', 'sv-no-3-071', ['TK.1-3.3.3', 'TK.1-3.3.4'], 'Write a program with steps and a repeat for a traffic light and find the bug in a program'),
  P('3:life-in-a-lake', LS, 'G3-224', 'sv-no-3-074', ['NO.1-3.1.2', 'NO.1-3.1.3'], 'Tell where animals and plants live in a Swedish lake and build a food chain in the water'),
  P('3:life-by-the-sea', LS, 'G3-225', 'sv-no-3-074', ['NO.1-3.1.2', 'NO.1-3.1.3'], 'Recognize animals and seaweed on a Swedish sea shore and tell how they live'),
  P('3:pond-dipping-field-sheet', LS, 'G3-226', 'sv-no-3-077', ['NO.1-3.5.1', 'NO.1-3.1.2'], 'Catch small water animals with a net, name them with a picture key, count them and put them back'),
  P('3:weigh-food-waste', SC, 'G3-227', 'sv-so-3-078', ['SO.1-3.3.1'], 'Weigh the food waste of a week, colour the bars and suggest how the school can waste less'),
  P('3:class-environment-plan', SS, 'G3-228', 'sv-so-3-080', ['SO.1-3.3.1', 'SO.1-3.3.9'], 'Make a plan with the class for the environment: what, who and how often, and follow it up'),
  P('3:first-humans', SS, 'G3-230', 'sv-so-3-059', ['SO.1-3.3.4'], 'Tell that people came from Africa and spread over the earth, and match the first tools to their use'),
  P('3:ice-melts-first-people-north', SS, 'G3-231', 'sv-so-3-060', ['SO.1-3.3.5', 'SO.1-3.2.1'], 'Put in order how the ice melted and the first people followed the reindeer to the north'),
  P('3:timeline-thousands-of-years', SS, 'G3-232', 'sv-so-3-062', ['SO.1-3.4.4'], 'Place events on a timeline with hundreds and thousands of years, before and after Christ'),
  P('3:bronze-age-rock-carvings', SS, 'G3-233', 'sv-so-3-063', ['SO.1-3.3.5'], 'Read rock carvings from the Bronze Age and tell what they can say about life then'),
  P('3:runes-younger-futhark', SS, 'G3-234', 'sv-so-3-064', ['SO.1-3.3.5'], 'Read and write short words with the sixteen runes of the younger futhark and tell about an Iron Age farm'),
  P('3:vikings-journeys-and-myths', SS, 'G3-235', 'sv-so-3-065', ['SO.1-3.3.5', 'SO.1-3.4.1'], 'Tell where the Vikings travelled and tell what finds show from what is a myth'),
  P('3:norse-and-greek-gods', SS, 'G3-236', 'sv-so-3-066', ['SO.1-3.3.6'], 'Match Norse and Greek gods with what they ruled over and compare how the stories explain nature'),
  P('3:sami-stories-and-beliefs', SS, 'G3-237', 'sv-so-3-067', ['SO.1-3.3.6', 'SO.1-3.1.3'], 'Tell that the Sami are an indigenous people, find Sápmi on the map and tell about the drum and the holy places'),
  P('3:who-helps-in-society', SS, 'G3-238', 'sv-so-3-068', ['SO.1-3.2.4'], 'Choose who helps in which situation and tell that taxes pay for most of these services'),
  P('3:why-people-move', SS, 'G3-239', 'sv-so-3-074', ['SO.1-3.1.1', 'SO.1-3.3.3'], 'Match stories of people who move with the reason and tell what a move can mean'),
  P('3:where-people-live-sweden', SS, 'G3-240', 'sv-so-3-075', ['SO.1-3.3.2'], 'Read a population map of Sweden and explain why many people live in some places and few in others'),
  P('3:news-five-questions', SS, 'G3-241', 'sv-so-3-076', ['SO.1-3.3.11', 'SO.1-3.4.1'], 'Read a short news item, answer what, where, when, who and why, and write a piece of news'),
];
// the points of the ten German/English types made Swedish: read against Lgr22 now (their Swedish pages teach the lesson)
const READ_NOW = [
  ['3:balance-devices', 'sv-no-3-062', ['NO.1-3.3.1', 'NO.1-3.5.1']],
  ['3:friction', 'sv-no-3-063', ['NO.1-3.3.1']],
  ['3:electricity-safety', 'sv-no-3-072', ['TK.1-3.1.2']],
  ['3:energy-sources', 'sv-so-3-077', ['SO.1-3.3.1']],
  ['3:stone-age', 'sv-so-3-061', ['SO.1-3.3.4', 'SO.1-3.3.5']],
  ['2:emergency-call', 'sv-so-3-069', ['SO.1-3.2.4']],
  ['3:fire-escape-plan', 'sv-so-3-070', ['SO.1-3.2.4']],
  ['3:media-safety', 'sv-so-3-071', ['SO.1-3.1.4']],
  ['3:check-sources', 'sv-so-3-072', ['SO.1-3.4.1', 'SO.1-3.1.4']],
  ['3:safe-bicycle', 'sv-so-3-079', ['SO.1-3.1.5', 'SO.1-3.3.1']],
];
const MAP = {};
const UNREAD = 'not yet read against this curriculum';
const REVIEW = 'Swedish NO/SO åk 3, 2026-12-21: the Lgr22 lines the Swedish designer of the year gave the lesson (design.sv.no.json / design.sv.so.json `cites.lgr22`); read again by the Swedish note writer with the unit';
const code = (tp) => 'READINESS:' + tp.split(':')[1];
const out = [];
const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
const strands = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
for (const p of POINTS) if (!strands[p.strand]) throw new Error(p.tp + ': strand "' + p.strand + '" is not in strand-map.json');
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) { if (existing.has(p.tp) || j.points.some((x) => x.tp === p.tp)) throw new Error(p.tp + ' exists: this script ran before'); j.points.push({ tp: p.tp, grade: p.grade, strand: p.strand, code: code(p.tp), skill: p.skill }); }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) { if (all[t]) throw new Error(t + ' twice'); all[t] = p.tp; }
  for (const [t, tp] of Object.entries(all)) { if (j.types[t]) throw new Error(t + ' is listed already'); j.types[t] = tp; }
  const want = []; for (let n = 215; n <= 241; n++) if (n !== 229) want.push('G3-' + n);
  const missing = want.filter((t) => !all[t]); if (missing.length || Object.keys(all).length !== want.length) throw new Error('types not covered exactly: ' + missing.join(' '));
  out.push([f, jsonLike(raw, j)]);
}
const curricula = fs.readdirSync(file('frontend/content/curricula')).filter((d) => fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)));
let rowsWritten = 0;
for (const c of curricula) {
  const f = `frontend/content/curricula/${c}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  const ids = new Set(JSON.parse(read(`frontend/content/curricula/${c}/framework.json`)).nodes.map((n) => n.id));
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(c + ': ' + p.tp + ' is authored already');
    if (c === 'sv') {
      for (const id of p.rows) if (!ids.has(id)) throw new Error('sv ' + p.tp + ': ' + id + ' is not in framework.json');
      holder[p.tp] = { rows: p.rows.map((id) => ({ id, rel: 'teaches' })), why: 'The Swedish year design of NO/SO teaches this point with the lesson ' + p.lesson + ' on ' + p.rows.join(' and ') + '.', review: REVIEW };
      rowsWritten += p.rows.length;
    } else {
      holder[p.tp] = { none: UNREAD, why: 'The point was added on 2026-12-21 for the Swedish NO/SO year design (batch NOSO-3); no unit of this language teaches it yet. Read it again when one does.', review: REVIEW };
    }
  }
  if (c === 'sv') for (const [tp, lesson, ids2] of READ_NOW) {
    if (!holder[tp] || !holder[tp].none) throw new Error('sv ' + tp + ' is not an unread point');
    for (const id of ids2) if (!ids.has(id)) throw new Error('sv ' + tp + ': ' + id);
    holder[tp] = { rows: ids2.map((id) => ({ id, rel: 'teaches' })), why: 'The Swedish year design of NO/SO teaches this point with the lesson ' + lesson + ' on ' + ids2.join(' and ') + '.', review: REVIEW }; rowsWritten += ids2.length;
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('points added: ' + POINTS.length + '; types mapped: ' + (Object.keys(MAP).length + POINTS.length) + ' (' + Object.keys(MAP).length + ' onto existing points); sv rows written: ' + rowsWritten + '; curricula: ' + curricula.length);
