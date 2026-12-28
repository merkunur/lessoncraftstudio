/** Danish substitute lessons (vikartimer), dansk, 2. klasse (da-units-lit-2, 2026-12-28). Every week names its own two sheets for everyone and its two spare
 *  sheets (from = to). A sheet of a lesson comes only after that lesson (calendar of da-units-lit-2); in the first weeks the sheets are those of 1. klasse.
 *  Copies that no lesson hands out (fresh-copies.json).
 *  Left out, with the reason: dictations and pages the class teacher reads (G2-709, G2-180, G2-732), talks and performances (G2-727, G2-728, G2-730, G2-731,
 *  G2-982), partner and repeated reading of a chosen text (G2-654, G2-763), the child's own life or books (G2-663, G2-665, G2-673, G2-716, G2-917), long
 *  texts of the child's own (G2-007, G2-735, G2-736, G2-737, G2-739), the way letters are written (G2-377, G2-384 to G2-387, G2-919, G2-929), other languages
 *  and dialects (G1-805, G2-182, G2-183), the computer and films (G1-890, G2-010, G2-012, G2-013), the animal cards, whose pages the lessons hand out
 *  (G2-318, G2-339 to G2-343), words that need their own lesson (G2-320, G2-359, G2-375, G2-376). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
const KIND = {
  phonics: 'G1-332 G2-703 G2-704 G2-705 G2-706 G2-708 G2-176 G2-722 G2-872 G2-177 G2-178 G2-179 G2-720 G2-051 G2-921 G2-001 G1-397',
  writing: 'G1-303 G1-302 G1-301 G2-274 G2-725 G2-726 G2-356 G2-357 G1-594 G2-307 G2-281 G2-311 G2-892 G1-502 G2-299 G2-300 G2-378 G1-293 G2-717 G2-349 G2-718 G2-486 G2-317 G2-334 G1-352 G2-354 G1-262 G2-642 G2-729 G2-741' };
const kind = (t) => Object.keys(KIND).find((k) => KIND[k].split(' ').includes(t)) || 'reading';
// week, the sheet of the first quarter of an hour, the sheet after half a minute of movement
const T = `1 G1-342 G1-303
2 G1-350 G1-302
3 G2-712 G1-332
4 G2-703 G2-713
5 G2-704 G2-714
6 G2-711 G2-706
7 G2-708 G2-274
8 G2-705 G2-725
9 G2-715 G2-726
10 G2-176 G2-356
11 G1-594 G2-722
12 G2-872 G2-307
13 G2-178 G2-892
14 G2-179 G1-502
15 G2-720 G2-357
16 G2-254 G2-177
17 G2-051 G2-281
18 G2-272 G2-179
19 G2-666 G2-921
20 G2-889 G2-299
21 G2-269 G2-378
22 G1-594 G2-734
23 G1-504 G2-300
24 G2-181 G2-311
25 G2-273 G2-357
26 G2-659 G2-717
27 G2-270 G2-349
28 G2-317 G2-178
29 G1-352 G2-358
30 G2-271 G1-262
31 G2-724 G2-001
32 G2-674 G1-397
33 G2-718 G2-768
34 G2-354 G2-373
35 G1-505 G2-642
36 G2-738 G2-729
37 G2-374 G2-334
38 G2-741 G2-740
39 G2-714 G2-486
40 G2-009 G2-726`.split('\n').map((l) => l.trim().split(' '));
/** the spare sheet of the circle and of the end, week by week: points that take turns, so no point comes in two weeks running */
const M = [['G1-337', 'G1-307', 'G1-336', 'G1-335'], ['G2-388', 'G2-389'], ['G1-396', 'G1-395'], ['G1-429', 'G1-431', 'G1-433'], ['G1-305', 'G1-326', 'G1-325', 'G1-327']];
const C = [['G1-420', 'G1-421', 'G1-422', 'G1-424', 'G1-425'], ['G2-390', 'G2-391'], ['G1-409', 'G1-252', 'G1-410', 'G1-411', 'G1-251'], ['K-409', 'K-410', 'K-413', 'K-405']];
const SPARE = T.map((_, i) => [M, C].map((G) => { const g = G[i % G.length]; return g[Math.floor(i / G.length) % g.length]; }));
SPARE[37][0] = 'G1-326'; // the pages with synonyms are used up by then
// the title of these pages names the picture they show: the lesson hands out only pages with a title of their own
const PIN = { 'G2-390': 'g2390', 'G2-391': 'g2391', 'G1-429': 'g1429', 'G1-431': 'g1431', 'G1-433': 'g1433' };
/** the pool with the points of the graph under `root` */
const pointOf = (P, t) => { const p = P.find((x) => /^2:/.test(x.id) && x.types.includes(t)) || P.find((x) => /^1:/.test(x.id) && x.types.includes(t)) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
const pool = (root = '.') => { const P = pts(root), at = (t, w) => pointOf(P, t) + ' ' + t + ' from' + w + ' to' + w + (PIN[t] ? ' pg:' + PIN[t] : '');
  const out = { morning: [], phonics: [], reading: [], writing: [], logic: [], closing: [] };
  for (const [w, a, b] of T) { if (kind(a) === kind(b)) throw new Error('week ' + w + ' has two sheets of one kind'); out[kind(a)].push(at(a, w)); out[kind(b)].push(at(b, w));
    const [m, c] = SPARE[+w - 1]; out.morning.push(at(m, w)); out.closing.push(at(c, w)); }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.join('; ')])); };
const LESSONS = {
  early: [['morning', 10, '1:opposites', 'G1-336'], ['reading', 15, '1:cloze', 'G1-350'], ['writing', 10, '1:spell-picture-words', 'G1-301'], ['closing', 10, '1:mazes', 'G1-421']],
  middle: [['morning', 10, '2:find-differences', 'G2-389'], ['phonics', 15, '2:spelling-rules', 'G2-704'], ['writing', 10, '2:sentence-boundaries', 'G2-274'], ['closing', 10, '1:read-and-follow', 'G1-409']],
  late: [['morning', 10, '1:opposites', 'G1-307'], ['reading', 15, '2:read-and-answer', 'G2-254'], ['writing', 10, '2:articles-definite-indefinite', 'G2-717'], ['closing', 10, '1:mazes', 'G1-424']],
};
/** the kind of the first sheet of a week: after it the class moves for half a minute (da-rings-lit-2.js) */
const FIRST = Object.fromEntries(T.map(([w, a]) => [w, kind(a)]).concat(Object.entries(LESSONS).map(([k, v]) => [k, v[1][0]])));
// the form _lanes.js reads: subject → kind → text; the rest is for our own files
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
const own = { literacy: pool(ROOT) };
module.exports = own;
Object.defineProperties(module.exports, Object.fromEntries(Object.entries({ LESSONS, FIRST, T, SPARE }).map(([k, value]) => [k, { value, enumerable: false }])));
