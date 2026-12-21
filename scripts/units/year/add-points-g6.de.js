#!/usr/bin/env node
/**
 * Daily Teaching System, German Sachunterricht, Deutsch and Kita/Vorschule (Batch DE-G6, G6, 2026-12-21): the teaching
 * points of the German pages K-183, K-184, G1-161, G1-162, G2-412 … G2-417 and G3-200 … G3-214 (types/_shared/su-de-g6*.js,
 * lit-de-g6.js). Same shape as add-points-lit-c4.de.js. Every page goes to ONE point:
 *
 *   NEW   the points the German curricula asked for and the graph did not have at the line's grade (g6/NEEDS-g6.md);
 *   MAP   the pages that teach a point the graph has already at the right grade (G2-412, G2-414).
 *
 * It writes extra-points.json, order.json (the subject of each point's strand) and type-additions.json (each read and
 * written in one pass, at the moment of writing, so a builder working beside it keeps its own entries).
 *
 *   node scripts/units/year/add-points-g6.de.js      (keeps what it wrote before; stops on a foreign entry)
 * Then: node scripts/teaching-graph/build-points.js · scripts/teaching-graph/gates.js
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
const SS = 'Social Studies', HE = 'Health', LS = 'Life Science', PS = 'Physical Science', ES = 'Earth Science', SC = 'Science', SF = 'Social Studies / Safety', RS = 'Road Safety', LR = 'Logical Reasoning';
// a P: point (Kita) lives in the K lists, as the P: points already in the graph do
const P = (tp, strand, code, type, skill) => ({ tp, grade: tp.startsWith('P:') ? 'K' : tp.split(':')[0], strand, code, types: [type], skill });
const POINTS = [
  P('K:treasure-map-for-a-friend', SS, 'DE BG 7.3.5', 'K-183', 'Check which room map lets a friend find the treasure (things in their places and a cross), draw a treasure map for a friend and test whether it can be read'),
  P('P:real-and-made-up-bodies', HE, 'READINESS:real-and-made-up-bodies', 'K-184', 'Tell real people of many body shapes from made-up toy and comic figures whose bodies no real person has, and draw what one likes about one’s own body'),
  P('1:sounds-from-moving-air', PS, 'DE SU.1-2.4.2.3', 'G1-161', 'Make sounds with moving air: sort blown from struck or plucked instruments and find which bottle or straw sounds highest or lowest'),
  P('1:weather-through-the-seasons', ES, 'DE SU.1-2.4.3.1', 'G1-162', 'Match typical weather to the four seasons, read a weather calendar with symbols and compare sun, rain and snow days of the seasons'),
  P('2:meadow-and-hedge-adaptations', LS, 'DE HSU1/2.3.1.3', 'G2-414', 'Match meadow and hedge animals and plants to the body features that help them live there and tell what each feature is for'),
  P('2:my-free-time-week', HE, 'DE HSU1/2.2.2.4', 'G2-413', 'Sort free-time activities into screen, movement and quiet making, read a free-time week in a table and plan a more varied week'),
  P('2:history-brings-visitors', SS, 'DE HSU1/2.4.1.i3', 'G2-415', 'Tell monuments, historical festivals, anniversaries and exhibitions apart and explain why they bring visitors and work to a town'),
  P('2:remove-accident-sources', SF, 'DE SU.1-2.2.5.2', 'G2-416', 'Find tripping hazards and other accident sources at school and at home, remove them oneself or tell an adult when it is unsafe'),
  P('2:my-school-memory-book', SS, 'DE SU.1-2.6.1.1 / SU.1-2.6.1.2 / SU.1-2.6.1.3', 'G2-417', 'Order memories of the first school years by date, tell shared class highlights from one’s own and record what mattered, from the first day to the first report'),
  P('3:active-leisure-nearby', HE, 'DE HSU3/4.2.2.4', 'G3-200', 'Know the active leisure offers around one’s town, read a leisure plan with days, times and prices and plan to try one'),
  P('3:what-our-place-remembers', SS, 'DE HSU3/4.4.3.2', 'G3-201', 'Know monuments, plaques, Stolpersteine, street names and museums as ways a town remembers and say why remembering matters'),
  P('3:mass-production-and-resources', SS, 'DE HSU3/4.6.1.4', 'G3-202', 'Follow a T-shirt from cotton field to shop, name the water, energy and materials each step uses and judge what helps the environment'),
  P('3:levers-spin-and-gears', PS, 'DE HSU3/4.6.1.i1', 'G3-203', 'Find levers, spinning force and gears in household tools, press a lever where it is easiest and count how often a small gear turns'),
  P('3:write-building-instructions', SC, 'DE HSU3/4.6.2.2', 'G3-204', 'Order the steps of building instructions, find a missing step and draw and write instructions for one’s own model so another child can build it'),
  P('3:landmarks-nature-and-technique', SS, 'DE HSU3/4.6.2.4 / HSU3/4.6.2.i3', 'G3-205', 'Explain how a place, its local building material and building skill shape famous bridges, castles and churches of a region'),
  P('3:code-or-encryption', LR, 'DE SU.1.1.k6', 'G3-206', 'Tell open codes (Morse, Braille, number code) from encryption with a secret key, decode and encrypt words and protect personal data'),
  P('3:research-customs-and-food', SS, 'DE SU.1.3.k1', 'G3-207', 'Research a festival, custom or food of a culture from everyday life with interviews, books and a children’s search engine and present it'),
  P('3:model-and-reality', SS, 'DE SU.4.1.k2', 'G3-208', 'Build a simple model of the classroom, compare model, plan, photo and real room and work out model sizes at a scale of one to twenty'),
  P('3:input-processing-output', PS, 'DE SU.5.1.k3', 'G3-209', 'Act out a drinks machine and sort the steps of devices into input, processing and output, working out the change the machine gives'),
  P('3:program-a-sequence', LR, 'DE SU.5.1.k4', 'G3-210', 'Read and write arrow programs for a robot on a grid, run them step by step and find the one wrong command'),
  P('3:community-role-play', SS, 'DE SU.6.2.k3', 'G3-211', 'Act out a town council meeting about the town’s future, speak for a role with reasons and count a vote'),
  P('3:what-our-senses-do', LS, 'DE SU.3.2.1.1', 'G3-212', 'Explain what the sense organs do (warn, find one’s way, communicate) and what helps when a sense is missing'),
  P('3:identify-meadow-plants', LS, 'DE SU.3.3.3.2', 'G3-213', 'Identify common meadow plants with a simple key by flower colour, flower shape and height'),
  P('3:cycling-signs-and-rules', RS, 'DE SU.3.5.4.1', 'G3-214', 'Know the traffic signs and rules for cyclists, decide who goes first at a crossing and give hand signals before turning'),
];
// pages that teach a point the graph already has at the line's grade
const MAP = {
  'G2-412': '2:describe-a-character',
};

const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
const strands = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
for (const p of POINTS) if (!strands[p.strand]) throw new Error(p.tp + ': strand "' + p.strand + '" is not in strand-map.json');
const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) { if (all[t]) throw new Error(t + ' twice'); all[t] = p.tp; }
const want = ['K-183', 'K-184', 'G1-161', 'G1-162'];
for (let n = 412; n <= 417; n++) want.push('G2-' + n);
for (let n = 200; n <= 214; n++) want.push('G3-' + n);
const missing = want.filter((t) => !all[t]); if (missing.length || Object.keys(all).length !== want.length) throw new Error('types not covered exactly: ' + missing.join(' '));
// where each NEW point goes in the teaching order of its grade and subject: after this point
const AFTER = {
  'K:treasure-map-for-a-friend': 'K:birds-eye-view', 'P:real-and-made-up-bodies': 'K:i-can',
  '1:sounds-from-moving-air': '1:cup-telephone', '1:weather-through-the-seasons': '1:weather',
  '2:meadow-and-hedge-adaptations': '2:habitats-adaptations', '2:my-free-time-week': '2:three-ways-healthy', '2:history-brings-visitors': '2:famous-buildings', '2:remove-accident-sources': '2:tool-safety', '2:my-school-memory-book': '2:make-a-timeline',
  '3:active-leisure-nearby': '3:sleep-screens-play', '3:what-our-place-remembers': '3:local-history-timeline', '3:mass-production-and-resources': '3:craft-to-factory',
  '3:levers-spin-and-gears': '3:balance-devices', '3:write-building-instructions': '3:paper-profiles', '3:landmarks-nature-and-technique': '3:towns-near-resources',
  '3:code-or-encryption': '3:logic-grids', '3:research-customs-and-food': '3:cultural-celebrations', '3:model-and-reality': '3:map-scale',
  '3:input-processing-output': '3:how-a-device-works', '3:program-a-sequence': '3:latin-square-sudoku', '3:community-role-play': '3:mayor-and-council',
  '3:what-our-senses-do': '3:the-eye', '3:identify-meadow-plants': '3:flower-parts', '3:cycling-signs-and-rules': '3:safe-bicycle',
};
for (const p of POINTS) if (!AFTER[p.tp]) throw new Error(p.tp + ': no place in the teaching order');
const subjectOf = (p) => strands[p.strand][1];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    const row = { tp: p.tp, grade: p.grade, strand: p.strand, code: p.code, skill: p.skill }, had = j.points.find((x) => x.tp === p.tp);
    if (had) { if (!same(had, row)) throw new Error(p.tp + ' exists with other content'); continue; }
    if (existing.has(p.tp)) throw new Error(p.tp + ' is a point already');
    j.points.push(row);
  }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
{
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  const todo = POINTS.slice(); let guard = 0;
  while (todo.length && guard++ < 200) {
    const p = todo.shift(), list = (j.subjects[subjectOf(p)] || {})[p.grade];
    if (!Array.isArray(list)) throw new Error('order: no ' + subjectOf(p) + ' list of grade ' + p.grade);
    if (list.includes(p.tp)) continue;
    const i = list.indexOf(AFTER[p.tp]);
    if (i < 0) { if (POINTS.some((q) => q.tp === AFTER[p.tp])) { todo.push(p); continue; } throw new Error('order: ' + subjectOf(p) + ' grade ' + p.grade + ' has no ' + AFTER[p.tp]); }
    list.splice(i + 1, 0, p.tp);
  }
  if (todo.length) throw new Error('order: could not place ' + todo.map((p) => p.tp).join(' '));
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  for (const [t, tp] of Object.entries(all)) { if (j.types[t] && !want.includes(t)) throw new Error(t + ' is listed already'); j.types[t] = tp; }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
console.log('points: ' + POINTS.length + ' new; types mapped: ' + Object.keys(all).length + ' (' + Object.keys(MAP).length + ' onto existing points)');
