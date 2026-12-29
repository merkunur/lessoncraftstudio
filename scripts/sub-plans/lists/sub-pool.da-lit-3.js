/** Danish substitute lessons (vikartimer), dansk, 3. klasse (da-units-lit-3, 2026-12-28). Every week names its own two sheets for everyone and its two spare
 *  sheets (from = to). A sheet of a lesson comes only after that lesson (calendar of da-units-lit-3); in the first weeks the sheets are those of 2. klasse.
 *  Copies that no lesson hands out (fresh-copies.json).
 *  Left out, with the reason: the dictation (G3-103), talks, plays and pages for pairs and groups (G3-737, G3-678, G3-687, G3-688, G3-689, G3-005, G3-773, G3-774,
 *  G3-776 to G3-778, G3-976, G3-268, G3-267), the child's own book, text or plan (G3-676, G3-741, G3-780, G3-668, G3-748, G3-749, G3-750, G3-753, G3-756, G3-766),
 *  texts for a real reader (G3-779, G3-694, G3-784, G3-816), the computer and the net (G3-762, G3-781), the way letters are written (G2-377, G2-384 to G2-387, G3-401,
 *  G3-782), other languages and dialects (G3-159, G3-161, G3-162, G3-262, G3-986), and what is asked at home (G3-113, G3-683). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
const KIND = {
  phonics: 'G2-921 G2-001 G2-724 G3-759 G3-771 G3-153 G3-154 G3-770 G3-249 G3-247 G3-248 G3-984 G3-064 G3-441 G3-442 G3-397 G3-399 G3-970',
  writing: 'G2-726 G2-718 G2-741 G2-334 G3-151 G3-532 G3-533 G3-452 G3-657 G3-743 G3-246 G3-152 G3-656 G3-060 G3-746 G3-004 G3-001 G3-002 G3-155 G3-767 G3-769 G3-768 G3-660 G3-661 G3-156 G3-747 G3-971 G3-703 G3-704 G3-705 G3-744' };
const kind = (t) => Object.keys(KIND).find((k) => KIND[k].split(' ').includes(t)) || 'reading';
// week, the sheet of the first quarter of an hour, the sheet after half a minute of movement
const T = `1 G2-714 G2-726
2 G2-740 G2-921
3 G3-738 G2-718
4 G3-739 G2-741
5 G3-672 G2-001
6 G3-501 G2-334
7 G3-973 G3-151
8 G3-548 G3-532
9 G3-671 G3-452
10 G3-740 G3-152
11 G3-743 G2-734
12 G3-984 G3-656
13 G3-837 G3-246
14 G3-501 G3-533
15 G3-744 G3-672
16 G3-153 G3-746
17 G3-738 G3-771
18 G3-154 G3-060
19 G3-751 G3-759
20 G3-979 G3-770
21 G3-754 G3-001
22 G3-247 G3-973
23 G3-752 G3-248
24 G3-760 G3-249
25 G3-763 G3-155
26 G3-765 G3-768
27 G3-761 G3-660
28 G3-755 G3-661
29 G3-684 G3-156
30 G3-157 G3-747
31 G3-775 G3-971
32 G3-441 G3-767
33 G3-740 G3-442
34 G3-053 G3-397
35 G3-758 G3-769
36 G3-064 G3-739
37 G3-705 G3-399
38 G3-047 G3-704
39 G3-020 G3-002
40 G3-158 G3-703`.split('\n').map((l) => l.trim().split(' '));
/** the spare sheet of the circle and of the end, week 1 to 40: a type at most twice in its place, a sheet of 3. klasse only after its lesson, and no
 *  teaching point that the lesson of the week before, of this week or the two sheets of the next week have */
const SPARE = `
  G2-389 G2-391 · G2-373 G2-724 · G2-374 G1-410 · G1-264 G2-674 · G2-357 G2-300
  G2-354 G1-251 · G2-388 G2-390 · G3-743 G1-411 · G3-151 G2-299 · G3-984 G1-409
  G3-532 G2-278 · G2-358 G2-768 · G1-263 G1-422 · G3-452 G2-724 · G2-356 G1-424
  G2-374 G2-734 · G2-389 G1-252 · G2-354 G2-768 · G3-771 G2-391 · G3-743 G2-300
  G3-153 G1-410 · G3-151 G2-390 · G3-770 G2-299 · G2-373 G1-411 · G3-154 G2-278
  G3-247 G1-409 · G3-248 G2-674 · G3-249 G3-971 · G3-984 G3-660 · G1-264 G1-251
  G3-769 G3-765 · G3-532 G3-157 · G3-768 G3-775 · G3-767 G1-252 · G3-442 G3-971
  G3-441 G3-053 · G3-397 G3-660 · G3-064 G3-775 · G3-399 G3-442 · G2-357 G3-758`.split(/[·\n]/).map((x) => x.trim()).filter(Boolean).map((x) => x.split(' '));
// the title of these pages names the picture they show: the lesson hands out only pages with a title of their own
const PIN = { 'G2-390': 'g2390', 'G2-391': 'g2391' };
/** the pool with the points of the graph under `root` */
const pointOf = (P, t) => { const p = P.find((x) => /^3:/.test(x.id) && x.types.includes(t)) || P.find((x) => /^2:/.test(x.id) && x.types.includes(t)) || P.find((x) => /^1:/.test(x.id) && x.types.includes(t)) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
const pool = (root = '.') => { const P = pts(root), at = (t, w) => pointOf(P, t) + ' ' + t + ' from' + w + ' to' + w + (PIN[t] ? ' pg:' + PIN[t] : '');
  const out = { morning: [], phonics: [], reading: [], writing: [], logic: [], closing: [] };
  for (const [w, a, b] of T) { if (kind(a) === kind(b)) throw new Error('week ' + w + ' has two sheets of one kind'); out[kind(a)].push(at(a, w)); out[kind(b)].push(at(b, w));
    const [m, c] = SPARE[+w - 1]; out.morning.push(at(m, w)); out.closing.push(at(c, w)); }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.join('; ')])); };
const LESSONS = {
  early: [['morning', 10, '2:find-differences', 'G2-388'], ['reading', 15, '2:read-and-answer', 'G2-270'], ['writing', 10, '2:compare-with-adjectives', 'G2-718'], ['closing', 10, '2:describe-a-character', 'G2-734']],
  middle: [['morning', 10, '2:synonyms', 'G2-358'], ['phonics', 15, '3:double-consonant-before-ending', 'G3-154'], ['writing', 10, '3:time-words-in-stories', 'G3-746'], ['closing', 10, '1:mazes', 'G1-425']],
  late: [['morning', 10, '1:alphabetical-order', 'G1-263'], ['reading', 15, '3:answer-with-evidence', 'G3-760'], ['writing', 10, '3:commas-in-lists', 'G3-768'], ['closing', 10, '3:wordplay', 'G3-157']],
};
/** the kind of the first sheet of a week: after it the class moves for half a minute (da-rings-lit-3.js) */
const FIRST = Object.fromEntries(T.map(([w, a]) => [w, kind(a)]).concat(Object.entries(LESSONS).map(([k, v]) => [k, v[1][0]])));
// the form _lanes.js reads: subject → kind → text; the rest is for our own files
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
const own = { literacy: pool(ROOT) };
module.exports = own;
Object.defineProperties(module.exports, Object.fromEntries(Object.entries({ LESSONS, FIRST, T, SPARE }).map(([k, value]) => [k, { value, enumerable: false }])));
