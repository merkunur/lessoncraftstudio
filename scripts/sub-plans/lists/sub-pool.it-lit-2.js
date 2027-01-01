/** Italian substitute lessons (lezioni di supplenza), italiano, classe seconda (it-units-lit-2, 2027-01-01). Every week names its own two sheets for everyone and its two spare sheets (from = to). A sheet on something of the
 *  second class comes only after its unit (calendar in place.js: c-g week 6, h-apostrofo 9, frase 16, nomi 18, corsivo 19, verbi 21, aggettivi 22, parole 27, animali 29); before that the sheets practise the first class. Types the class's own lessons do not use.
 *  Left out, with the reason: scissors and cards (G1-324, G1-744), the child's own life, family or feelings (G1-582, G1-680, G1-737, G1-740, G1-886, G1-966), a page the class teacher leads (G1-679, G1-732, G1-733, G1-738, G1-795,
 *  G1-803, G1-804), a dictation (G1-723), long texts of the child's own (G1-506, G1-748, G1-750), and the sheets the substitute lessons of class 1 already used (G1-581, G1-745, G1-746, G1-786, G1-337, G1-400, G1-401). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
const KIND = {
  phonics: 'G1-303 G1-304 G1-305 G1-309 G1-312 G1-313 G1-325 G1-326 G1-343 G1-344',
  writing: 'G1-262 G1-263 G1-282 G1-283 G1-292 G1-293 G1-302 G1-307 G1-335 G1-336 G1-366 G1-594 G2-281 G2-282 G2-286 G2-287 G2-311 G2-334 G2-353 G2-355 G2-359 G2-373' };
const kind = (t) => Object.keys(KIND).find((k) => KIND[k].split(' ').includes(t)) || 'reading';
// week, the sheet of the first quarter of an hour, the sheet after half a minute of movement (type, or type@end of the address)
const T = `1 G1-338 G1-305
2 G1-368 G1-303
3 G1-309 G1-308
4 G1-402 G1-325
5 G1-302 G1-409
6 G1-367 G1-313
7 G1-292 G1-339
8 G1-373 G1-343
9 G1-304 G1-340
10 G1-293 G1-375
11 G1-312 G1-411
12 G1-350 G1-282
13 G1-307 G1-341
14 G1-594 G1-402
15 G1-353 G1-366
16 G1-283 G1-410
17 G2-311 G2-254
18 G1-335 G1-342
19 G1-344 G2-282
20 G2-387 G1-336
21 G2-651 G2-281
22 G2-334 G2-350
23 G2-286 G2-254
24 G2-353 G1-374
25 G1-341 G1-344
26 G2-350 G2-355
27 G2-254 G2-287
28 G2-373 G1-342
29 G2-359 G1-373
30 G2-334 G1-308
31 G2-282 G2-350
32 G1-262 G2-254
33 G2-387 G2-311
34 G2-254 G1-263`.split('\n').map((l) => l.trim().split(' '));
/** the spare sheet of the beginning and of the end, week by week. Never the type mathematics takes in the same week. */
const SPARE = `G1-471 G1-425; K-068 G1-412; K-286 K-401@k401; K-057 G1-414; G2-319 G1-423; K-068 G1-415; K-286 K-403@k403-9; G1-158 G1-415; G2-344 G1-424; G1-542 K-399; G2-388 G1-425; K-286 G1-414; G2-319 K-402@k402-9; K-068 G1-413; G2-344 G1-423; G1-471 K-399; K-057 G1-425; K-286 G1-414; K-069 K-401@k401-10; K-068 G1-423; G2-344 K-403@k403-10; G1-158 K-399; K-068 G1-424; K-069 G1-414; G1-542 K-402@k402-10; K-057 G1-415; K-286 K-401@k401-11; G1-471 G1-414; K-069 K-403@k403-11; G1-158 K-399; K-057 K-402@k402-11; K-068 G2-304; K-069 K-401@k401-8; G1-158 K-399`.split('; ').map((x) => x.split(' '));
/** the pool with the points of the graph under `root` */
const pool = (root = '.') => { const P = pts(root), point = (t) => { const p = ['2:', '1:', 'K:'].map((c) => P.find((x) => x.id.startsWith(c) && x.types.includes(t))).find(Boolean) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
  const out = { morning: [], phonics: [], reading: [], writing: [], closing: [] }, at = (x, w) => { const [t, pin] = x.split('@'); return point(t) + ' ' + t + ' from' + w + ' to' + w + (pin ? ' pg:-' + pin + '$' : ''); }, k = (x) => kind(x.split('@')[0]);
  for (const [w, a, b] of T) { if (k(a) === k(b)) throw new Error('week ' + w + ' has two sheets of one kind'); out[k(a)].push(at(a, w)); out[k(b)].push(at(b, w)); const [m, c] = SPARE[+w - 1]; out.morning.push(at(m, w)); out.closing.push(at(c, w)); }
  return Object.fromEntries(Object.entries(out).map(([n, v]) => [n, v.join('; ')])); };
const LESSONS = {
  early: [['morning', 10, 'K:matrix-logic', 'K-068'], ['phonics', 15, '1:syllables-split', 'G1-326'], ['reading', 10, '1:read-and-follow', 'G1-338'], ['closing', 10, '1:mazes', 'G1-423']],
  middle: [['morning', 10, '1:logic-picture-clues', 'G1-349'], ['writing', 15, '1:unscramble-sentence', 'G1-302'], ['reading', 10, '1:cloze', 'G1-350'], ['closing', 10, '1:find-the-differences', 'G1-412']],
  late: [['morning', 10, '2:logic-grid', 'G2-319'], ['writing', 15, '1:opposites', 'G1-336'], ['reading', 10, '2:read-and-answer', 'G2-254'], ['closing', 10, '1:mazes', 'G1-425']],
};
/** the kind of the first sheet of a week: after it the class moves for half a minute (it-rings-lit-2.js) */
const FIRST = Object.fromEntries(T.map(([w, a]) => [w, kind(a.split('@')[0])]).concat(Object.entries(LESSONS).map(([k, v]) => [k, v[1][0]])));
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
module.exports = { literacy: pool(ROOT) };
Object.defineProperties(module.exports, Object.fromEntries(Object.entries({ LESSONS, FIRST, T, SPARE }).map(([k, value]) => [k, { value, enumerable: false }])));
