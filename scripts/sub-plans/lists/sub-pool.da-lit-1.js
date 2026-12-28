/** Danish substitute lessons (vikartimer), dansk, 1. klasse (da-units-lit-1, 2026-12-28). Every week names its own two sheets for everyone and its two spare
 *  sheets (from = to). A sheet of a lesson comes only after that lesson (calendar of da-units-lit-1); in the first weeks the sheets are those of 0. klasse.
 *  Copies that no lesson hands out (fresh-copies.json).
 *  Left out, with the reason: scissors and cards (K-324, K-347 to K-350, K-381, K-537, K-541, G1-324), the child's own life, languages, family or feelings
 *  (G1-680, G1-737, G1-740, G1-886, G1-966, G1-582), a page the class teacher leads (G1-732 to G1-735, G1-738, G1-795, G1-803, G1-804, G2-668, G1-736,
 *  G1-723, G1-581, G1-888), the way a letter is written, which the class teacher must watch (K-238, G1-731, G1-964), the computer (G1-743), a poem, a card
 *  or a programme of the class's own party (G1-692, G1-006, G1-007), long texts of the child's own (G1-748, G1-750), and words the year does not teach
 *  (G1-293, G1-300, G1-352, G1-371, G1-372, G1-397). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
const KIND = {
  phonics: 'K-352 K-232 K-233 K-234 K-732 K-230 G1-710 G1-711 G1-714 G1-716 G1-719 G1-720 G1-725 G1-343 G1-345 G1-326 G1-325 G1-329 G1-312 G1-882 G1-715 G1-729 G1-806 G1-183 G1-184 G1-307 G2-651 K-302 K-306',
  writing: 'K-418 K-422 K-421 K-424 K-231 K-224 K-223 K-311 K-290 G1-301 G1-258 G1-304 G1-282 G1-249 G1-718 G1-366 G1-730 G1-741 G1-742 G1-708' };
const kind = (t) => Object.keys(KIND).find((k) => KIND[k].split(' ').includes(t)) || 'reading';
// week, the sheet of the first quarter of an hour, the sheet after half a minute of movement
const T = `1 K-352 K-379
2 K-233 K-418
3 K-235 K-232
4 G1-710 K-941
5 K-942 K-422
6 G1-713 K-234
7 G1-711 K-926
8 K-732 K-421
9 G1-714 K-928
10 G1-343 K-231
11 G1-716 K-939
12 G1-326 K-424
13 G1-717 G1-312
14 G1-719 K-224
15 G1-329 K-940
16 G1-330 K-223
17 G1-720 G1-721
18 G1-345 G1-306
19 G1-725 K-379
20 G1-332 G1-325
21 G1-882 G1-301
22 G1-331 K-311
23 G1-715 G1-258
24 G1-334 K-230
25 G1-170 K-290
26 G1-729 G1-304
27 G1-728 G1-806
28 G1-183 G1-338
29 G1-184 G1-282
30 G1-353 G1-718
31 G1-739 G1-366
32 G1-341 G1-249
33 G1-401 G1-730
34 G1-722 G1-741
35 G1-742 G1-402
36 G1-745 G1-708
37 G1-786 G1-307
38 G1-746 K-302
39 G1-970 G2-651
40 G1-003 K-306`.split('\n').map((l) => l.trim().split(' '));
/** the spare sheet of the circle and of the end, week by week: five points that take turns in the circle, four at the end, so no point comes in two weeks running */
const M = [['G1-412', 'G1-413', 'G1-415', 'G1-412', 'G1-413', 'G1-414', 'G1-415', 'G1-414'], ['G1-417', 'G1-418', 'G1-419', 'G1-416'], ['K-286', 'K-285'], ['K-397', 'K-399'], ['K-401', 'K-402', 'K-403', 'K-404']];
const C = [['G1-420', 'G1-421', 'G1-422', 'G1-424', 'G1-425'], ['K-044', 'K-039'], ['K-413', 'K-405', 'K-406', 'K-410', 'K-409'], ['K-069', 'K-057']];
const SPARE = T.map((_, i) => [M, C].map((G) => { const g = G[i % G.length]; return g[Math.floor(i / G.length) % g.length]; }));
// the title of these pages names the picture they show: the lesson hands out only pages with a title of their own
const PIN = { 'K-401': 'k401', 'K-402': 'k402', 'K-403': 'k403', 'K-404': 'k404', 'K-397': 'k397', 'G1-416': 'g1416', 'G1-417': 'g1417', 'G1-418': 'g1418', 'G1-419': 'g1419' };
/** the pool with the points of the graph under `root` */
const pointOf = (P, t) => { const p = P.find((x) => /^1:/.test(x.id) && x.types.includes(t)) || P.find((x) => /^K:/.test(x.id) && x.types.includes(t)) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
const pool = (root = '.') => { const P = pts(root), at = (t, w) => pointOf(P, t) + ' ' + t + ' from' + w + ' to' + w + (PIN[t] ? ' pg:' + PIN[t] : '');
  const out = { morning: [], phonics: [], reading: [], writing: [], logic: [], closing: [] };
  for (const [w, a, b] of T) { if (kind(a) === kind(b)) throw new Error('week ' + w + ' has two sheets of one kind'); out[kind(a)].push(at(a, w)); out[kind(b)].push(at(b, w));
    const [m, c] = SPARE[+w - 1]; out.morning.push(at(m, w)); out.closing.push(at(c, w)); }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.join('; ')])); };
const LESSONS = {
  early: [['morning', 10, 'K:grid-copy', 'K-286'], ['phonics', 15, 'K:rhyme', 'K-352'], ['reading', 10, 'K:category-sort', 'K-235'], ['closing', 10, 'K:same-different-visual', 'K-044']],
  middle: [['morning', 10, '1:find-the-differences', 'G1-412'], ['phonics', 15, '1:rhyming', 'G1-343'], ['writing', 10, 'K:word-sentence-tracing', 'K-311'], ['closing', 10, '1:mazes', 'G1-420']],
  late: [['morning', 10, '1:find-the-differences', 'G1-413'], ['reading', 15, '1:read-and-follow', 'G1-338'], ['writing', 10, '1:unscramble-sentence', 'G1-282'], ['closing', 10, 'K:mazes', 'K-413']],
};
/** the kind of the first sheet of a week: after it the class moves for half a minute (da-rings-lit-1.js) */
const FIRST = Object.fromEntries(T.map(([w, a]) => [w, kind(a)]).concat(Object.entries(LESSONS).map(([k, v]) => [k, v[1][0]])));
// the form _lanes.js reads: subject → kind → text; the rest is for our own files
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
const own = { literacy: pool(ROOT) };
module.exports = own;
Object.defineProperties(module.exports, Object.fromEntries(Object.entries({ LESSONS, FIRST, T, SPARE }).map(([k, value]) => [k, { value, enumerable: false }])));
