#!/usr/bin/env node
/**
 * Daily Teaching System, German Mathematik Vorschule and Klasse 1-3 (Batch DE-MATH-C2, G5, 2026-12-17): the teaching
 * points of the German pages K-952 … K-959, G1-960 … G1-962, G2-960 … G2-974, G3-987 … G3-999 and G3-850 … G3-855
 * (types/_shared/math-de-c2*.js). Same shape as add-points-lit-13.de.js. Every page goes to ONE point:
 *
 *   NEW   the 27 points the German curricula (BG, LehrplanPLUS, Rahmenlehrplan, KMK) asked for and the graph did not
 *         have (MATH-NEEDS.md: numbers around us, fair measuring, arrow paths, Entdeckerpäckchen, Rechenfragen, plans,
 *         lines, Karopapier, views, cube buildings, Stützpunktvorstellungen, unit conversion, Kernaufgaben, Fachwörter,
 *         clever calculating, written multiplication, choosing a method, information in word problems, sketches, cube
 *         nets, enlarging, friezes and tilings, plans and perspectives, converting and ordering, timetables,
 *         divisibility, Punkt vor Strich);
 *   MAP   the pages that teach a point the graph has already (K:combine-groups, 3:column-regrouping, …).
 *
 * It writes extra-points.json, order.json (math) and type-additions.json (each read and written in one pass, at the moment of writing, so a
 * builder working beside it keeps its own entries). The curriculum lines of the NEW points are not written here
 * (frontend/content/curricula/ is outside this batch).
 *
 *   node scripts/units/year/add-points-math-c2.de.js      (keeps what it wrote before; stops on a foreign entry)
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
  P('K:numbers-around-us', CC, 'DE BG 7.1.3', 'K-955', 'Find numbers in daily life (clock, calendar, house number, bus, price tag) and tell what each number is for'),
  P('K:measure-fair', MD, 'DE BG 7.2.4 / 7.2.8', 'K-956', 'Measure a length fairly with blocks of one size laid end to end without gaps, and see why gaps, overlaps or mixed blocks give a wrong number'),
  P('K:arrow-code-paths', GE, 'DE BG 7.5.2', 'K-958', 'Follow and choose an arrow code (up, down, left, right) that leads a figure across a grid to its goal'),
  P('2:operative-packets', OA, 'DE KMK M.P.2.2', 'G2-960', 'Work through Entdeckerpäckchen: calculate a row of related tasks, continue it, say how the result changes and find the task that does not fit'),
  P('2:ask-and-write-story-problems', OA, 'DE MA.1-2.2.8.1', 'G2-961', 'Tell which questions a story lets you answer by calculating, write a number sentence and an answer sentence, and make up a story problem for a given calculation'),
  P('2:routes-on-a-plan', GE, 'DE M1/2.2.1.2', 'G2-962', 'Walk a route on a plan seen from above by arrows or sentences (how many squares, which direction) and describe a route in words'),
  P('2:lines-parallel-perpendicular', GE, 'DE MA.1-2.1.3.1', 'G2-963', 'Tell a line segment, a line and a ray apart, see whether two lines are parallel or perpendicular, and find a right angle with a folded paper angle'),
  P('2:draw-shapes-on-grid', GE, 'DE MA.1-2.1.4.2', 'G2-964', 'Draw squares, rectangles and patterns on squared paper with a ruler, count length and width in squares, continue a pattern and copy a shape exactly'),
  P('2:views-of-objects', GE, 'DE M1/2.2.1.3', 'G2-965', 'Match views to where one stands: what a child on each side of a table sees, and a solid or a cube building from the front, the side and above'),
  P('2:cube-buildings-plans', GE, 'DE M.2.3.s2', 'G2-967', 'Read and write a building plan (how many cubes stand on each square), count the cubes of a building and match a building to its plan'),
  P('2:benchmark-quantities', MD, 'DE M1/2.3.3.3', 'G2-969', 'Use known benchmarks (a pretzel, a school lesson, a litre of milk) to judge whether a price, a time or a weight can be right'),
  P('2:convert-money-time-units', MD, 'DE MA.1-2.3.1.4', 'G2-970', 'Convert euros and cents (1 € = 100 ct) and hours, minutes and days (1 h = 60 min, 1 day = 24 h), and compare amounts written in different units'),
  P('2:times-table-strategies', OA, 'DE MA.1-2.2.6.3', 'G2-972', 'Work out times-table facts from the key facts (1, 2, 5 and 10 times): five times plus the rest, ten times minus one group, doubling'),
  P('2:math-vocabulary', OA, 'DE M.1.2.s1', 'G2-973', 'Use the words for the signs and the parts of a calculation (plus, minus, mal, geteilt; Summe, Differenz, Faktor, Produkt, Quotient) and write the turnaround and inverse facts'),
  P('3:clever-calculating', NBT, 'DE M.P.2.3', 'G3-987', 'Add and subtract within 1000 in more than one way (step by step, place by place, with a helping task), find the wrong step in a written way and calculate cleverly by adjusting, swapping and splitting'),
  P('3:written-multiplication', NBT, 'DE MA.3.2.10', 'G3-989', 'Multiply a three-digit number by a one-digit number in writing, with and without carrying, and check the size of the result with an estimate'),
  P('3:choose-method-exact-or-estimate', OA, 'DE M.1.7.k1', 'G3-990', 'Decide whether a question needs an exact result or an estimate, choose a way to calculate (mental, jottings, written) and check by estimating whether the money is enough'),
  P('3:information-in-word-problems', OA, 'DE M3/4.1.3.1', 'G3-992', 'Find the facts a word problem needs: the sentence not needed, the fact that is missing, and estimate with given or own facts (Fermi questions)'),
  P('3:word-problems-with-sketch', OA, 'DE M3/4.3.3.2', 'G3-993', 'Solve word problems about lengths, distances and rows with a sketch (fence around a bed, posts along a fence, trees on both sides of a path)'),
  P('3:cube-nets-and-tipping', GE, 'DE M3/4.2.2.3', 'G3-994', 'Tell whether a net folds into a cube, find opposite faces (on a die they add to 7) and work out the top face after tipping a die'),
  P('3:enlarge-reduce-grid', GE, 'DE M3/4.2.3.1', 'G3-995', 'Enlarge and reduce a shape on a grid (every side twice or half as long) and see that the doubled shape has four times as many squares'),
  P('3:frieze-patterns-tilings', GE, 'DE M3/4.2.4.1', 'G3-997', 'Tell whether a shape was slid, flipped or turned, continue a frieze pattern by its rule, and find which shapes tile a surface without gaps'),
  P('3:plans-and-perspectives', GE, 'DE M3/4.2.1.1', 'G3-998', 'Read a layout plan (opposite, between, next to), tell left and right from the view of a person facing a way, and follow a route with turns'),
  P('3:convert-and-order-quantities', MD, 'DE M3/4.3.2.2', 'G3-999', 'Convert lengths, weights and times into one unit (also halves and quarters), order them and compare them with <, > and ='),
  P('3:timetables', MD, 'DE M3/4.4.1.4', 'G3-850', 'Read a bus timetable: departure and arrival times, journey times and waiting times, and relate time and distance'),
  P('3:divisibility-rules', OA, 'DE MA.3.2.7.4', 'G3-852', 'Tell whether a number is divisible by 2, 5 or 10 from its last digit and by 3 from its digit sum'),
  P('3:order-of-operations', OA, 'DE MA.3.2.9.2', 'G3-853', 'Calculate multiplication before addition and subtraction (Punkt vor Strich) and work out brackets first'),
];
const MAP = {
  'K-952': 'K:combine-groups',
  'K-953': 'K:count-on',
  'K-954': 'K:take-away',
  'K-957': 'K:tally-marks',
  'K-959': 'K:patterns',
  'G1-960': '1:stories-for-number-sentences',    // twin of G1-861
  'G1-961': '1:quick-looks',                     // twin of G1-865
  'G1-962': '1:coins',
  'G2-966': '2:3d-faces-edges-vertices',         // twin of G3-911
  'G2-968': '1:units-give-different-numbers',    // twin of G1-676
  'G2-971': '2:what-the-graph-tells',
  'G2-974': '3:estimate-by-rounding',
  'G3-988': '3:column-regrouping',
  'G3-991': '2:read-build-3-digit',
  'G3-996': '3:symmetry',
  'G3-851': '3:chance-more-likely',
  'G3-854': '3:division-remainder',
  'G3-855': '3:count-all-possibilities',
};

const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
const strands = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
for (const p of POINTS) if (!strands[p.strand]) throw new Error(p.tp + ': strand "' + p.strand + '" is not in strand-map.json');
const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) { if (all[t]) throw new Error(t + ' twice'); all[t] = p.tp; }
const want = [];
for (let n = 952; n <= 959; n++) want.push('K-' + n);
for (let n = 960; n <= 962; n++) want.push('G1-' + n);
for (let n = 960; n <= 974; n++) want.push('G2-' + n);
for (let n = 987; n <= 999; n++) want.push('G3-' + n);
for (let n = 850; n <= 855; n++) want.push('G3-' + n);
const missing = want.filter((t) => !all[t]); if (missing.length || Object.keys(all).length !== want.length) throw new Error('types not covered exactly: ' + missing.join(' '));
// where each NEW point goes in the teaching order of its grade (order.json, math): after this point
const AFTER = {
  'K:numbers-around-us': 'K:count-how-many', 'K:measure-fair': 'K:measurable-attributes', 'K:arrow-code-paths': 'K:scene-search',
  '2:lines-parallel-perpendicular': '2:2d-attributes', '2:draw-shapes-on-grid': '2:lines-parallel-perpendicular',
  '2:operative-packets': '2:add-sub-within-100-practice', '2:ask-and-write-story-problems': '2:two-step-word-problems',
  '2:views-of-objects': '2:3d-faces-edges-vertices', '2:cube-buildings-plans': '2:views-of-objects',
  '2:math-vocabulary': '2:explain-strategies', '2:convert-money-time-units': '2:shopping-money', '2:benchmark-quantities': '2:choose-units',
  '2:times-table-strategies': '2:skip-count-3-4', '2:routes-on-a-plan': '2:grid-coordinates',
  '3:clever-calculating': '3:add-sub-by-place-value', '3:choose-method-exact-or-estimate': '3:estimate-by-rounding',
  '3:written-multiplication': '3:multiply-in-steps', '3:convert-and-order-quantities': '3:comma-notation-money-length',
  '3:divisibility-rules': '3:divide-in-steps', '3:order-of-operations': '3:muldiv-word-problems',
  '3:information-in-word-problems': '3:two-step-word-problems', '3:word-problems-with-sketch': '3:information-in-word-problems',
  '3:timetables': '3:time-12-24', '3:enlarge-reduce-grid': '3:same-perimeter', '3:cube-nets-and-tipping': '3:faces-edges-vertices',
  '3:frieze-patterns-tilings': '3:symmetry', '3:plans-and-perspectives': '3:frieze-patterns-tilings',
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
  // in the order of POINTS, so a point placed after another new point finds it
  for (const p of POINTS.slice().sort((a, b) => (AFTER[a.tp].startsWith(a.grade + ':') && POINTS.some((q) => q.tp === AFTER[a.tp]) ? 1 : 0) - (AFTER[b.tp].startsWith(b.grade + ':') && POINTS.some((q) => q.tp === AFTER[b.tp]) ? 1 : 0))) {
    const list = j.subjects.math[p.grade]; if (!Array.isArray(list)) throw new Error('order: no math list of grade ' + p.grade);
    if (list.includes(p.tp)) continue;
    const i = list.indexOf(AFTER[p.tp]); if (i < 0) throw new Error('order: grade ' + p.grade + ' has no ' + AFTER[p.tp]);
    list.splice(i + 1, 0, p.tp);
  }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  for (const [t, tp] of Object.entries(all)) { if (j.types[t]) { if (j.types[t] !== tp) throw new Error(t + ' is listed already'); continue; } j.types[t] = tp; }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
console.log('points: ' + POINTS.length + ' new; types mapped: ' + Object.keys(all).length + ' (' + Object.keys(MAP).length + ' onto existing points)');
