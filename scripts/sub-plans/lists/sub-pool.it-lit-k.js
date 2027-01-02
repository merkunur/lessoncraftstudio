/** Italian substitute lessons (attività di supplenza), i discorsi e le parole, 5 anni (it-units-lit-k1, 2026-12-31). Every week names its own two sheets for everyone and its two spare sheets; a sheet of language comes only
 *  after the unit that teaches it (calendar in place.js), lines to trace from week 15 on; a labyrinth, squares to copy and pictures to look at may come at any time. Two sheets, the rest is talk, play and a book.
 *  Left out, with the reason: scissors and cards (K-381, K-537), the child's own name, tastes and languages (K-736, K-323, K-342, K-906, K-122), what a child tells an adult one by one (K-907, K-922, K-881), help (K-932), feelings of
 *  characters (K-113), messages somebody waits for (K-879, K-880, K-883), tales that must be told first (K-943, K-944), books of the class (K-925, K-951), sheets with letters to read (K-221, K-228). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
const KIND = { phonics: 'K-903 K-914 K-187 K-232 K-538 K-910 K-911 K-904 K-541 K-915 K-912 K-111 K-908 K-535', writing: 'K-386 K-385 K-245 K-246 K-431 K-424 K-425 K-430 K-933', logic: 'K-406 K-286 K-407' };
const kind = (t) => Object.keys(KIND).find((k) => KIND[k].split(' ').includes(t)) || 'reading';
// week, the sheet of the first quarter of an hour, the sheet after half a minute of movement
const T = `1 K-923 K-406
2 K-930 K-286
3 K-903 K-407
4 K-924 K-933
5 K-914 K-923
6 K-232 K-930
7 K-910 K-286
8 K-187 K-742
9 K-914 K-941
10 K-538 K-940
11 K-910 K-926
12 K-904 K-942
13 K-187 K-379
14 K-541 K-940
15 K-904 K-425
16 K-912 K-742
17 K-911 K-386
18 K-541 K-942
19 K-111 K-245
20 K-915 K-235
21 K-912 K-909
22 K-928 K-385
23 K-935 K-911
24 K-121 K-246
25 K-535 K-083
26 K-909 K-904
27 K-908 K-926
28 K-905 K-424
29 K-744 K-111
30 K-947 K-538
31 K-908 K-928
32 K-915 K-430
33 K-535 K-927
34 K-083 K-431
35 K-929 K-912
36 K-194 K-246`.split('\n').map((l) => l.trim().split(' '));
/** the spare sheet of the circle and of the end, week by week: drawing step by step and looking closely; a labyrinth, a shape, a sheet of a unit that is over */
const SPARE = `K-396 K-044; K-397 K-069; K-401 K-039; K-399 K-057; K-402 K-405; K-398 K-044; K-403 K-069; K-397 K-242; K-396 K-039; K-399 K-057; K-401 K-405; K-398 K-044; K-402 K-069; K-397 K-242; K-403 K-039; K-399 K-068; K-396 K-405; K-400 K-044; K-401 K-068; K-397 K-407; K-402 K-039; K-399 K-057; K-403 K-405; K-398 K-286; K-396 K-068; K-397 K-242; K-401 K-039; K-399 K-057; K-402 K-405; K-398 K-286; K-403 K-068; K-397 K-413; K-396 K-057; K-399 K-407; K-401 K-905; K-235 K-903`.split('; ').map((x) => x.split(' '));
// these types have a page for every picture and a title with its name: the pages in turn, one a week
const PAGES = { 'K-396': [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], 'K-401': [8, 9, 10, 11, 12], 'K-402': [8, 9, 10, 11, 12], 'K-403': [8, 9, 10, 11, 12], 'K-397': [11, 12, 13, 14, 16, 17, 18, 19] }, turn = {};
const pin = (t) => { if (!PAGES[t]) return ''; const n = (turn[t] = (turn[t] || 0) + 1) - 1, L = PAGES[t]; return ' pg:-' + t.toLowerCase().replace('-', '') + '-' + L[n % L.length]; };
/** the pool with the points of the graph under `root` */
const pool = (root = '.') => { const P = pts(root), point = (t) => { const p = P.find((x) => /^K:/.test(x.id) && x.types.includes(t)) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
  const out = { morning: [], phonics: [], reading: [], writing: [], logic: [], closing: [] }, at = (t, w) => point(t) + ' ' + t + ' from' + w + ' to' + w + pin(t);
  for (const [w, a, b] of T) { if (kind(a) === kind(b)) throw new Error('week ' + w + ' has two sheets of one kind'); out[kind(a)].push(at(a, w)); out[kind(b)].push(at(b, w)); const [m, c] = SPARE[+w - 1]; out.morning.push(at(m, w)); out.closing.push(at(c, w)); }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.join('; ')])); };
const LESSONS = {
  early: [['morning', 10, 'K:same-different-visual', 'K-039'], ['reading', 15, 'K:talk-rules', 'K-923'], ['logic', 10, 'K:grid-copy', 'K-286'], ['closing', 10, 'K:mazes', 'K-407']],
  middle: [['morning', 10, 'K:shadow-closure', 'K-069'], ['phonics', 15, 'K:finish-the-rhyme', 'K-187'], ['reading', 10, 'K:story-who-where', 'K-742'], ['closing', 10, 'K:mazes', 'K-405']],
  late: [['morning', 10, 'K:same-different-visual', 'K-044'], ['reading', 15, 'K:describe-and-say-more', 'K-928'], ['phonics', 10, 'K:count-syllables', 'K-541'], ['closing', 10, 'K:mazes', 'K-407']],
};
/** the kind of the first sheet of a week: after it the group moves for half a minute (it-rings-lit-k.js) */
const FIRST = Object.fromEntries(T.map(([w, a]) => [w, kind(a)]).concat(Object.entries(LESSONS).map(([k, v]) => [k, v[1][0]])));
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
module.exports = { literacy: pool(ROOT) };
Object.defineProperties(module.exports, Object.fromEntries(Object.entries({ LESSONS, FIRST, T, SPARE }).map(([k, value]) => [k, { value, enumerable: false }])));
