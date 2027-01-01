/** Italian substitute lessons (lezioni di supplenza), italiano, classe terza (it-units-lit-3, 2027-01-01). Every week names its own two sheets for everyone and its two spare sheets (from = to). A sheet on something of the third class comes
 *  only after its unit (calendar in place.js: ortografia week 6, nomi 8, verbi 11, frase 12, punteggiatura 14, tradizione 19, lessico 21, poesia 23, studiare 26, corrispondenza 30, esporre 32); before that the sheets go over the second class.
 *  Left out, with the reason: scissors and cards (G2-007, G2-487), dictations (G2-053, G2-180), pages for two readers or a listener (G2-654, G2-656, G2-731, G2-732), the child's own life or opinion (G2-009, G2-665, G2-917), long texts of the
 *  child's own (G2-672, G2-673, G2-736, G2-739), the tongue twisters and dialects, which need the class teacher's voice (G2-008, G2-182), and the types the substitute lessons of class 2 used up (G2-254, G2-350). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
const KIND = {
  phonics: 'G2-003 G2-004 G2-204 G2-482 G2-642 G3-057 G3-062 G3-445 G3-770 G3-771',
  writing: 'G2-274 G2-285 G2-299 G2-307 G2-317 G2-336 G2-337 G2-338 G2-356 G2-357 G2-374 G2-378 G2-486 G2-639 G3-397 G3-399 G3-442 G3-450 G3-452 G3-656 G3-657 G3-661 G3-743 G3-746 G3-768 G3-971' };
const kind = (t) => Object.keys(KIND).find((k) => KIND[k].split(' ').includes(t)) || 'reading';
// week, the sheet of the first quarter of an hour, the sheet after half a minute of movement (type, or type@end of the address)
const T = `1 G2-273 G2-639
2 G2-004 G2-714@(g2714-4|g2714-7|g2714-12)
3 G2-285 G2-642@(g2642-3|g2642-8|g2642-13)
4 G2-271 G2-317
5 G2-204 G2-712
6 G2-274 G2-003
7 G3-062@haiaihannoanno G2-660
8 G3-770 G2-486
9 G3-057 G2-712
10 G2-337 G2-738
11 G2-763 G3-062@cecera
12 G2-270 G2-338
13 G3-971 G2-003
14 G3-738@(g3738-5|g3738-10|g3738-15) G2-307
15 G3-768 G3-445
16 G2-714@(g2714-3|g2714-8|g2714-13) G2-378
17 G3-973 G3-656
18 G2-724 G3-445
19 G3-746 G3-501
20 G2-482 G2-357
21 G3-752 G3-661
22 G3-771 G3-442
23 G3-970 G3-743
24 G3-684 G3-397
25 G2-204 G2-768
26 G3-665 G3-450
27 G3-672 G3-057
28 G3-765 G3-452
29 G2-642 G3-399
30 G3-755 G2-356
31 G3-704 G3-770
32 G3-978 G3-657
33 G3-775 G2-374
34 G3-062@ceneha G2-299`.split('\n').map((l) => l.trim().split(' '));
/** the spare sheet of the beginning and of the end, week by week. Never the type mathematics takes in the same week. */
const SPARE = `G3-348 G2-726; G3-351 G2-335; G3-353 G2-300; G3-378 G2-358; G2-278 G2-760; G2-389 G2-333; G2-278 G2-376; G3-351 G2-384; G2-345 G2-358; G2-051@zionegioneciegie G2-300; G2-059@passatoprossimo G2-726; G3-378 G2-376; G3-351 G2-333; G2-051@zionegioneciegie G2-760; G2-059@passatoprossimo G2-384; G2-389 G2-335; G2-278 G2-376; G2-059@passatoprossimo G2-358; G3-351 G2-300; G2-051@qucucqu G2-376; G2-278 G2-726; G2-344 G2-335; G2-059@passatoprossimo G2-384; G2-345 G2-333; G2-059@passatoprossimo G2-300; G3-351 G2-358; G2-389 G2-760; G2-344 G2-358; G2-051@qucucqu G2-335; G2-278 G2-384; G2-345 G2-726; G2-051@qucucqu G2-300; G3-351 G2-333; G2-344 G2-384`.split('; ').map((x) => x.split(' '));
/** the pool with the points of the graph under `root` */
const pool = (root = '.') => { const P = pts(root), point = (t) => { const p = ['3:', '2:', '1:', 'K:'].map((c) => P.find((x) => x.id.startsWith(c) && x.types.includes(t))).find(Boolean) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
  const out = { morning: [], phonics: [], reading: [], writing: [], closing: [] }, at = (x, w) => { const [t, pin] = x.split('@'); return point(t) + ' ' + t + ' from' + w + ' to' + w + (pin ? ' pg:-' + pin + '$' : ''); }, k = (x) => kind(x.split('@')[0]);
  for (const [w, a, b] of T) { if (k(a) === k(b)) throw new Error('week ' + w + ' has two sheets of one kind'); out[k(a)].push(at(a, w)); out[k(b)].push(at(b, w)); const [m, c] = SPARE[+w - 1]; out.morning.push(at(m, w)); out.closing.push(at(c, w)); }
  return Object.fromEntries(Object.entries(out).map(([n, v]) => [n, v.join('; ')])); };
const LESSONS = {
  early: [['morning', 10, '3:two-attribute-sort', 'G3-353'], ['writing', 15, '2:verb-forms', 'G2-336'], ['reading', 10, '2:read-and-answer', 'G2-269'], ['closing', 10, '2:describe-a-picture', 'G2-300']],
  middle: [['morning', 10, '3:latin-square-sudoku', 'G3-348'], ['phonics', 15, '2:word-monsters', 'G2-004'], ['reading', 10, '2:book-profile', 'G2-716'], ['closing', 10, '2:prefixes', 'G2-376']],
  late: [['morning', 10, '3:logic-grids', 'G3-379'], ['writing', 15, '3:joining-words', 'G3-971'], ['reading', 10, '2:reading-in-phrases', 'G2-653'], ['closing', 10, '2:synonyms', 'G2-358']],
};
/** the kind of the first sheet of a week: after it the class moves for half a minute (it-rings-lit-3.js) */
const FIRST = Object.fromEntries(T.map(([w, a]) => [w, kind(a.split('@')[0])]).concat(Object.entries(LESSONS).map(([k, v]) => [k, v[1][0]])));
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
module.exports = { literacy: pool(ROOT) };
Object.defineProperties(module.exports, Object.fromEntries(Object.entries({ LESSONS, FIRST, T, SPARE }).map(([k, value]) => [k, { value, enumerable: false }])));
