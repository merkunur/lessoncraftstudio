/** Danish substitute lessons (vikartimer), sprog, børnehaveklassen (da-units-lit-k, 2026-12-28). Every week names its own two sheets for everyone and
 *  its two spare sheets (from = to); a sheet comes only after the lesson of its point (calendar of da-units-lit-k). Two sheets, the rest is talk, play
 *  and a book. Copies that no lesson hands out (fresh-copies.json).
 *  Left out, with the reason: scissors and cards (K-537, K-347, K-350, K-541, K-530), the child's own name, family or languages (K-736, K-323, K-342,
 *  K-345, K-906), what a child tells an adult one by one (K-907, K-922, K-929, K-931, K-737, K-920), help and danger (K-932), messages somebody waits
 *  for (K-879, K-880, K-883), ways of speaking (K-856), kindness between two children and pictures of others (K-081, K-740), long books of the class
 *  (K-743, K-943, K-832, K-919), and every page a child would have to read. */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
const KIND = { phonics: 'K-903 K-914 K-187 K-232 K-910 K-911 K-904 K-915 K-912 K-233 K-908 K-221 K-228', writing: 'K-387 K-422 K-385 K-423 K-245 K-431 K-421 K-424 K-246 K-933', logic: 'K-406 K-286 K-407' };
const kind = (t) => Object.keys(KIND).find((k) => KIND[k].split(' ').includes(t)) || 'reading';
// week, the sheet of the first quarter of an hour, the sheet after half a minute of movement
const T = `1 K-903 K-406
2 K-924 K-286
3 K-930 K-933
4 K-735 K-407
5 K-903 K-286
6 K-910 K-933
7 K-232 K-735
8 K-914 K-930
9 K-187 K-387
10 K-910 K-924
11 K-232 K-422
12 K-914 K-930
13 K-229 K-423
14 K-233 K-286
15 K-904 K-245
16 K-940 K-187
17 K-941 K-424
18 K-939 K-915
19 K-944 K-912
20 K-742 K-421
21 K-926 K-911
22 K-942 K-246
23 K-235 K-232
24 K-909 K-904
25 K-875 K-385
26 K-936 K-915
27 K-935 K-914
28 K-222 K-910
29 K-228 K-944
30 K-908 K-940
31 K-928 K-187
32 K-934 K-912
33 K-905 K-221
34 K-739 K-911
35 K-738 K-908
36 K-942 K-431
37 K-926 K-233
38 K-945 K-911
39 K-946 K-915
40 K-086 K-908`.split('\n').map((l) => l.trim().split(' '));
/** the spare sheet of the circle and of the end, week by week: step-by-step drawing and looking closely for the circle; for the end a sheet of a language lesson
 *  that is over (another copy than the lesson's), a maze or a row to look at. Matematik and natur use few of these types; before changing one: clash-all.js. */
const SPARE = `K-402 K-039; K-397 K-057; K-396 K-044; K-399 K-069; K-401 K-039; K-397 K-405; K-396 K-044; K-399 K-057; K-403 K-413; K-398 K-039; K-396 K-069; K-397 K-405; K-402 K-044; K-399 K-242; K-396 K-039; K-397 K-229; K-401 K-057; K-399 K-233; K-396 K-044; K-398 K-941; K-403 K-405; K-397 K-912; K-396 K-939; K-399 K-742; K-402 K-068; K-397 K-926; K-396 K-944; K-399 K-235; K-401 K-069; K-398 K-909; K-396 K-942; K-397 K-936; K-403 K-413; K-400 K-935; K-396 K-875; K-397 K-222; K-402 K-044; K-400 K-928; K-396 K-739; K-398 K-905`.split('; ').map((x) => x.split(' '));
// the title of these pages names the animal or the picture they show: the lesson hands out only pages with a title of their own
const PIN = { 'K-396': 'k396', 'K-401': 'k401', 'K-402': 'k402', 'K-403': 'k403', 'K-397': 'k397' };
/** the pool with the points of the graph under `root` */
const pool = (root = '.') => { const P = pts(root), point = (t) => { const p = P.find((x) => /^K:/.test(x.id) && x.types.includes(t)) || P.find((x) => x.types.includes(t));
  if (!p) throw new Error('no point has ' + t); return p.id; };
  const out = { morning: [], phonics: [], reading: [], writing: [], logic: [], closing: [] }, at = (t, w) => point(t) + ' ' + t + ' from' + w + ' to' + w + (PIN[t] ? ' pg:' + PIN[t] : '');
  for (const [w, a, b] of T) { if (kind(a) === kind(b)) throw new Error('week ' + w + ' has two sheets of one kind'); out[kind(a)].push(at(a, w)); out[kind(b)].push(at(b, w));
    const [m, c] = SPARE[+w - 1]; out.morning.push(at(m, w)); out.closing.push(at(c, w)); }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.join('; ')])); };
const LESSONS = {
  early: [['morning', 10, 'K:same-different-visual', 'K-039'], ['reading', 15, 'K:talk-rules', 'K-735'], ['writing', 10, 'K:listen-and-follow-directions', 'K-933'], ['closing', 10, 'K:mazes', 'K-407']],
  middle: [['morning', 10, 'K:matrix-logic', 'K-068'], ['phonics', 15, 'K:long-and-short-words', 'K-904'], ['reading', 10, 'K:predict-and-find-clues', 'K-940'], ['closing', 10, 'K:spot-the-difference', 'K-399']],
  late: [['morning', 10, 'K:same-different-visual', 'K-044'], ['reading', 15, 'K:retell-beginning-middle-end', 'K-941'], ['phonics', 10, 'K:listening-to-noises', 'K-903'], ['closing', 10, 'K:mazes', 'K-407']],
};
/** the kind of the first sheet of a week: after it the class moves for half a minute (da-rings-lit-k.js) */
const FIRST = Object.fromEntries(T.map(([w, a]) => [w, kind(a)]).concat(Object.entries(LESSONS).map(([k, v]) => [k, v[1][0]])));
// the form _lanes.js reads: subject → kind → text; the rest is for our own files
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
const own = { literacy: pool(ROOT) };
module.exports = own;
Object.defineProperties(module.exports, Object.fromEntries(Object.entries({ LESSONS, FIRST, T, SPARE }).map(([k, value]) => [k, { value, enumerable: false }])));
