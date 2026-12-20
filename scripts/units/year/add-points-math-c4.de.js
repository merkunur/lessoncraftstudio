#!/usr/bin/env node
/**
 * Daily Teaching System, German Mathematik Vorschule and Klasse 1-3 (Batch DE-MATH-C4, G5, 2026-12-17): the teaching
 * points of the German pages K-180 … K-182, G1-986 … G1-989, G2-938 … G2-944 and G3-280 … G3-299
 * (types/_shared/math-de-c4*.js). Same shape as add-points-math-c2.de.js. Every page goes to ONE NEW point of the grade of
 * the curriculum line it serves (NEEDS-math.md: the 54 lines the crosswalk could not serve at a point of their grade).
 *
 * It writes extra-points.json, order.json (math) and type-additions.json (each read and written in one pass, at the moment
 * of writing, so a builder working beside it keeps its own entries). The curriculum lines are not written here
 * (frontend/content/curricula/ is outside this batch).
 *
 *   node scripts/units/year/add-points-math-c4.de.js      (keeps what it wrote before; stops on a foreign entry)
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
const CC = 'Counting & Cardinality', OA = 'Operations & Algebraic Thinking', NBT = 'Number & Operations in Base Ten', MD = 'Measurement & Data', GE = 'Geometry';
const P = (tp, strand, code, type, skill) => ({ tp, grade: tp.split(':')[0], strand, code, types: [type], skill });
const POINTS = [
  P('K:estimate-with-hands-and-feet', MD, 'DE NW BG.7.2.8', 'K-180', 'Estimate how many hands or feet long a thing is, then measure it hand by hand without gaps and compare estimate and measurement'),
  P('K:dice-tally-which-more-often', MD, 'DE NW BG.7.4.5', 'K-181', 'Roll a die twenty times, keep a tally and tell which number came up most often, and see that another round can come out differently'),
  P('K:patterns-around-us', OA, 'DE NW BG.7.5.5', 'K-182', 'Find repeating patterns on a fence, tiles, a jumper or a necklace, tell them from rows without a rule, copy and continue them'),
  P('1:change-money', MD, 'DE BY M1/2.3.2.3 / SN MA.1-2.3.1.3', 'G1-986', 'Compare coins and notes by value (not by size), tell whether two purses hold the same amount, find the amount still missing and make one amount in two ways'),
  P('1:quick-look-say-how', CC, 'DE BY M1/2.1.1.3', 'G1-987', 'See a number of counters in a twenty frame at a glance and say how it was seen (5 and 3, 10 and 4, 5 and 5 and 2)'),
  P('1:write-digits-clearly', CC, 'DE BY M1/2.1.1.7', 'G1-988', 'Write digits the right way round and as big as a box, copy number sentences one sign per box and enter tally counts in a table'),
  P('1:position-words-in-pictures', GE, 'DE BY M1/2.2.1.1 / SN MA.1-2.1.1.1 / MA.1-2.1.1.3', 'G1-989', 'Describe where things are with above, below, next to, left of, right of, on, under, in front of and behind, and know the own left hand'),
  P('2:cube-and-cuboid-compared', GE, 'DE BY M1/2.2.2.6', 'G2-938', 'Tell cubes from cuboids, count their corners, edges and faces and check statements: a cube is a special cuboid with six equal square faces'),
  P('2:body-measures-and-centimetres', MD, 'DE BY M1/2.3.1.5', 'G2-939', 'Compare measurements in hand spans and feet, see why different hands give different numbers and why the centimetre is the same for everyone'),
  P('2:chart-words-and-own-questions', MD, 'DE BY M1/2.4.1.3 / SN MA.1-2.4.1.4', 'G2-940', 'Name the parts of a table and a chart (row, column, cell, axis, bar), tell column from bar charts and ask questions the data can answer'),
  P('2:pocket-money-survey', MD, 'DE NW M.4.1.g1', 'G2-941', 'Evaluate a class survey about pocket money with a tally chart and a column chart, and tell wants from needs'),
  P('2:estimate-then-calculate', NBT, 'DE NW M.1.6.s1', 'G2-942', 'Round to tens to estimate a sum or difference within 100, calculate exactly, compare both and judge whether a result can be right'),
  P('2:find-all-combinations', OA, 'DE BY M1/2.1.3.6 / SN MA.1-2.4.3.1', 'G2-943', 'Find all combinations of trousers and T-shirts with a table and all ice-cream cups with two scoops when the order does not matter'),
  P('2:combinations-system-and-word', OA, 'DE SN MA.1-2.4.3.2 / MA.1-2.4.3.3', 'G2-944', 'Search for combinations in order, find the missing and the doubled ones in a list, use the word Kombination and work out how many there are'),
  P('3:quantity-and-price', MD, 'DE M.3.2.1 / M.3.2.3 / SN MA.3.3.1.2', 'G3-280', 'Continue price tables (twice as many cost twice as much), work out the price of one item and use price tables when shopping'),
  P('3:misleading-charts', MD, 'DE M.5.1.3', 'G3-281', 'Compare two charts of the same data, find the one with a cut axis that makes differences look bigger and calculate with the real numbers'),
  P('3:thousand-bundled', NBT, 'DE BY M3/4.1.1.2', 'G3-282', 'Understand 1000 as 10 hundreds, 100 tens or 1000 ones, find how many hundreds or tens are missing to 1000 and use the thousand book'),
  P('3:represent-numbers-to-1000', NBT, 'DE SN MA.3.2.1.1 / MA.3.2.2.2 / MA.3.2.3.2', 'G3-283', 'Read and write numbers to 1000 in everyday life and as number words, and link place-value table, blocks, money and number line'),
  P('3:sort-solids-and-models', GE, 'DE BY M3/4.2.2.2 / NW M.2.3.k1 / SN MA.3.1.5.4', 'G3-284', 'Name and sort solids (tip, rolling), find them in everyday things, count corners, edges and faces and plan edge and face models'),
  P('3:cube-and-cuboid-nets', GE, 'DE BY M3/4.2.2.3 / SN MA.3.1.6.3', 'G3-285', 'Tell cube and cuboid nets from figures that do not fold, check whether two nets are congruent and draw a cuboid net on squared paper'),
  P('3:draw-mirror-images', GE, 'DE BY M3/4.2.3.3 / NW M.2.4.k1', 'G3-286', 'Draw mirror images on squared paper at a vertical or horizontal axis, also at a distance from it, and check them with a mirror'),
  P('3:questions-about-data', MD, 'DE BY M3/4.4.1.3 / SN MA.3.4.2.1', 'G3-287', 'Answer and ask questions about a school timetable, a bus timetable and a column chart, and give reasons with the numbers'),
  P('3:chance-experiments', MD, 'DE BY M3/4.4.2.2 / SN MA.3.4.4.2', 'G3-288', 'Guess which colour is drawn more often from a bag, compare with a tally of twenty draws and see how the balls in the bag change the chance'),
  P('3:cube-buildings-plans', GE, 'DE NW M.2.3.k2 / SN MA.3.1.1.3', 'G3-289', 'Write and read building plans of cube buildings, count the cubes and complete a building to the smallest cuboid around it'),
  P('3:invent-word-problems', OA, 'DE NW M.3.2.k4', 'G3-290', 'Match stories to calculations, solve word problems with a price table and invent own word problems with a question and an answer sentence'),
  P('3:explain-written-addition', NBT, 'DE NW M.1.5.k1', 'G3-291', 'Add in columns with carrying, explain each step with bundling and find the mistake when a carry was forgotten'),
  P('3:check-results', NBT, 'DE SN MA.3.2.4.3 / MA.3.2.11.2', 'G3-292', 'Check results with the inverse calculation and with an estimate to hundreds, and do the check after own calculations'),
  P('3:does-the-result-fit', OA, 'DE SN MA.3.2.12.3', 'G3-293', 'Check other people\'s ways of solving times-table tasks and judge whether a calculation and its answer sentence fit the question, also with a remainder'),
  P('3:weights-benchmarks-weighing', MD, 'DE SN MA.3.3.4.2 / MA.3.3.4.3 / MA.3.3.4.4', 'G3-294', 'Estimate weights with benchmarks (paper clip 1 g, chocolate bar 100 g, flour 1 kg), read scales, convert kg and g and compare weights'),
  P('3:weight-word-problems', MD, 'DE SN MA.3.3.4.6', 'G3-295', 'Solve word problems with weights (shopping, a parcel with a maximum weight, animals) converting kilograms into grams'),
  P('3:pairings-and-codes', OA, 'DE SN MA.3.4.3.2', 'G3-296', 'Count the matches of a tournament, the codes of a number lock and the handshakes in a group systematically, telling when order matters'),
  P('3:operation-words', OA, 'DE NW M.1.2.k1', 'G3-297', 'Use the words sum, difference, product and quotient, addend and factor, calculate with them and solve number riddles'),
  P('3:views-of-solids', GE, 'DE SN MA.3.1.5.3', 'G3-298', 'Match views from the front, from the side and from above to solids and cube buildings and recognise a solid from its views'),
  P('3:geodreieck-parallel-perpendicular', GE, 'DE SN MA.3.1.2', 'G3-299', 'Check with a set square whether lines are perpendicular or parallel, draw perpendiculars and parallels, count right angles and draw a rectangle'),
];
const MAP = {};

const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
const strands = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
for (const p of POINTS) if (!strands[p.strand]) throw new Error(p.tp + ': strand "' + p.strand + '" is not in strand-map.json');
const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) { if (all[t]) throw new Error(t + ' twice'); all[t] = p.tp; }
const want = [];
for (let n = 180; n <= 182; n++) want.push('K-' + n);
for (let n = 986; n <= 989; n++) want.push('G1-' + n);
for (let n = 938; n <= 944; n++) want.push('G2-' + n);
for (let n = 280; n <= 299; n++) want.push('G3-' + n);
const missing = want.filter((t) => !all[t]); if (missing.length || Object.keys(all).length !== want.length) throw new Error('types not covered exactly: ' + missing.join(' '));
// where each NEW point goes in the teaching order of its grade (order.json, math): after this point
const AFTER = {
  'K:estimate-with-hands-and-feet': 'K:measure-fair', 'K:dice-tally-which-more-often': 'K:tally-marks', 'K:patterns-around-us': 'K:patterns',
  '1:change-money': '1:coins', '1:quick-look-say-how': '1:quick-looks', '1:write-digits-clearly': '1:add-within-10-models', '1:position-words-in-pictures': '1:shapes-on-dot-paper',
  '2:cube-and-cuboid-compared': '2:3d-faces-edges-vertices', '2:body-measures-and-centimetres': '2:measure-with-ruler', '2:chart-words-and-own-questions': '2:what-the-graph-tells',
  '2:pocket-money-survey': '2:chart-words-and-own-questions', '2:estimate-then-calculate': '2:round-to-ten', '2:find-all-combinations': '2:chance-certain-possible',
  '2:combinations-system-and-word': '2:find-all-combinations',
  '3:quantity-and-price': '3:comma-notation-money-length', '3:misleading-charts': '3:scaled-graphs', '3:thousand-bundled': '3:compare-4-digit',
  '3:represent-numbers-to-1000': '3:thousand-bundled', '3:sort-solids-and-models': '3:faces-edges-vertices', '3:cube-and-cuboid-nets': '3:cube-nets-and-tipping',
  '3:draw-mirror-images': '3:symmetry', '3:questions-about-data': '3:timetables', '3:chance-experiments': '3:chance-more-likely',
  '3:cube-buildings-plans': '3:cube-and-cuboid-nets', '3:invent-word-problems': '3:word-problems-with-sketch', '3:explain-written-addition': '3:column-regrouping',
  '3:check-results': '3:choose-method-exact-or-estimate', '3:does-the-result-fit': '3:muldiv-word-problems', '3:weights-benchmarks-weighing': '3:liquid-volume-or-weight',
  '3:weight-word-problems': '3:weights-benchmarks-weighing', '3:pairings-and-codes': '3:count-all-possibilities', '3:operation-words': '3:times-tables',
  '3:views-of-solids': '3:sort-solids-and-models', '3:geodreieck-parallel-perpendicular': '3:right-angles',
};
for (const p of POINTS) if (!AFTER[p.tp]) throw new Error(p.tp + ': no place in the teaching order');
// read-modify-write, each file at once. An entry this script wrote before is kept as it is (the script can run again);
// an entry of someone else under the same name stops it.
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
  // in an order where a point placed after another new point comes after that point
  const done = new Set(), queue = POINTS.slice();
  for (let guard = 0; queue.length && guard < 1000; guard++) {
    const p = queue.shift(), a = AFTER[p.tp]; if (POINTS.some((q) => q.tp === a) && !done.has(a)) { queue.push(p); continue; } done.add(p.tp);
    const list = j.subjects.math[p.grade]; if (!Array.isArray(list)) throw new Error('order: no math list of grade ' + p.grade);
    if (list.includes(p.tp)) continue;
    const i = list.indexOf(AFTER[p.tp]); if (i < 0) throw new Error('order: grade ' + p.grade + ' has no ' + AFTER[p.tp]);
    list.splice(i + 1, 0, p.tp);
  }
  if (done.size !== POINTS.length) throw new Error('order: a circle in AFTER');
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  for (const [t, tp] of Object.entries(all)) { if (j.types[t]) { if (j.types[t] !== tp) throw new Error(t + ' is listed already'); continue; } j.types[t] = tp; }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
console.log('points: ' + POINTS.length + ' new; types mapped: ' + Object.keys(all).length + ' (' + Object.keys(MAP).length + ' onto existing points)');
