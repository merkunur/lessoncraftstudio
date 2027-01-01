/** Italian substitute lessons (lezioni di supplenza), italiano, classe prima (it-units-lit-1, 2027-01-01). Every week names its own two sheets for everyone and its two spare sheets (from = to). A sheet of a unit
 *  comes only after that unit (calendar in place.js); in the first weeks the sheets are those of the last year of the scuola dell'infanzia, with pictures only. Copies that no lesson of the class hands out.
 *  Left out, with the reason: scissors and cards (G1-324, K-324, K-347, K-349, K-381, K-537), the child's own life, languages, family or feelings (G1-680, G1-737, G1-740, G1-886, G1-966, G1-582, K-931), a page the class
 *  teacher leads (G1-732, G1-733, G1-738, G1-795, G1-803, G1-804, G1-888), the way a letter is written, which the class teacher must watch (K-238, K-116, K-117, G1-731, G1-964), a poem, a card or a programme of the
 *  class's own party (G1-692, G1-006, G1-007), a dictation the class teacher gives (G1-723), strips to cut out (G1-744, G1-747), long texts of the child's own (G1-748, G1-750) and words the year does not teach (G1-300, G1-371, G1-396). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
const KIND = {
  phonics: 'K-914 K-541 K-538 K-535 K-232 K-111 K-904 K-912 K-908 K-915 G1-710 G1-714 G1-716 G1-719 G1-720 G1-724 G1-725 G1-699 G1-726 G1-051 G1-056 G1-806 G1-715 G1-334 K-115 G1-305',
  writing: 'G1-163 K-315 G1-053 G1-054 G1-718 G1-249 K-307 G1-057 G1-059 G1-062 G1-061 G1-337 G1-245' };
const kind = (t) => Object.keys(KIND).find((k) => KIND[k].split(' ').includes(t)) || 'reading';
// week, the sheet of the first quarter of an hour, the sheet after half a minute of movement (type, or type@end of the address)
const T = `1 K-914 K-379
2 K-541 K-742
3 K-538 K-744
4 K-535 K-941
5 G1-710 K-928
6 K-232 K-942
7 K-111 K-926
8 G1-714 K-940
9 K-904 G1-713
10 G1-716 K-909
11 G1-163 K-235
12 G1-719 K-379
13 K-912 K-947
14 G1-720 K-744
15 K-914 G1-687
16 G1-724 G1-400
17 K-315 K-908
18 G1-725 G1-401
19 G1-726 G1-581
20 G1-051@cacocuchiche K-742
21 G1-056 K-942
22 G1-051@gli G1-053@cg
23 G1-699 K-926
24 G1-051@cucqu G1-054
25 G1-806 K-940
26 G1-052@gnglisc G1-715
27 G1-334 G1-718
28 G1-052@doppie G1-249
29 K-307 G1-409
30 G1-052@qucucqu G1-059
31 G1-062 G1-739
32 G1-061 G1-746
33 G1-337 G1-745
34 G1-245 G1-786`.split('\n').map((l) => l.trim().split(' '));
/** the spare sheet of the beginning and of the end, week by week: looking closely and thinking; a labyrinth or a picture with differences. Never the type mathematics takes in the same week. */
const SPARE = `K-044 G1-420@g1420-6; K-397@k397-12 K-402@k402-12; K-069 G1-415; K-399 K-407; K-044 G1-424; K-397@k397-13 K-242; K-069 G1-420@g1420-8; K-044 G1-415; K-399 K-401@k401-8; K-039 G1-425; K-397@k397-16 K-242; K-057 K-396@k396-14; K-039 G1-412@g1412-13; K-399 G1-425; K-057 K-407; G1-158 G1-413; K-068 G1-420@g1420-9; K-044 K-400; G1-471 G1-412; K-397@k397-18 K-402@k402-8; G1-157 G1-424; K-039 K-403@k403-8; K-397@k397-19 K-407; G1-157 K-401@k401-9; K-399 G1-425; G1-471 G1-412; K-069 K-400; K-044 G1-412; G1-471 K-401@k401-12; K-397@k397-11 G1-424; G1-157 G1-414; K-399 G1-425; G1-471 G1-412; K-397@k397-14 K-396@k396-15`.split('; ').map((x) => x.split(' '));
/** the pool with the points of the graph under `root` */
const pool = (root = '.') => { const P = pts(root), point = (t) => { const own = /^K/.test(t) ? /^K:/ : /^1:/, p = P.find((x) => own.test(x.id) && x.types.includes(t)) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
  const out = { morning: [], phonics: [], reading: [], writing: [], closing: [] }, at = (x, w) => { const [t, pin] = x.split('@'); return point(t) + ' ' + t + ' from' + w + ' to' + w + (pin ? ' pg:-' + pin + '$' : ''); }, k = (x) => kind(x.split('@')[0]);
  for (const [w, a, b] of T) { if (k(a) === k(b)) throw new Error('week ' + w + ' has two sheets of one kind'); out[k(a)].push(at(a, w)); out[k(b)].push(at(b, w)); const [m, c] = SPARE[+w - 1]; out.morning.push(at(m, w)); out.closing.push(at(c, w)); }
  return Object.fromEntries(Object.entries(out).map(([n, v]) => [n, v.join('; ')])); };
const LESSONS = {
  early: [['morning', 10, 'K:same-different-visual', 'K-039'], ['phonics', 15, 'K:two-words-make-one', 'K-915'], ['reading', 10, 'K:listen-and-follow-directions', 'K-933'], ['closing', 10, '1:mazes', 'G1-424']],
  middle: [['morning', 10, 'K:shadow-closure', 'K-069'], ['reading', 15, 'K:fact-book-or-story-book', 'K-744'], ['phonics', 10, 'K:long-and-short-words', 'K-904'], ['closing', 10, '1:find-the-differences', 'G1-412']],
  late: [['morning', 10, 'K:grid-copy', 'K-286'], ['phonics', 15, 'K:onset-rime-blend', 'K-908'], ['reading', 10, 'K:numbered-steps-how-to', 'K-947'], ['closing', 10, '1:find-the-differences', 'G1-414']],
};
/** the kind of the first sheet of a week: after it the class moves for half a minute (it-rings-lit-1.js) */
const FIRST = Object.fromEntries(T.map(([w, a]) => [w, kind(a.split('@')[0])]).concat(Object.entries(LESSONS).map(([k, v]) => [k, v[1][0]])));
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
module.exports = { literacy: pool(ROOT) };
Object.defineProperties(module.exports, Object.fromEntries(Object.entries({ LESSONS, FIRST, T, SPARE }).map(([k, value]) => [k, { value, enumerable: false }])));
