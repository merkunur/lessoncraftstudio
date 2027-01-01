/** Italian substitute lessons (attività di supplenza), numeri, spazio e forme, 5 anni (it-units-math-k, 2026-12-31). Every week names its own two sheets for everyone (first a shape, a measure or a comparison, then a sheet of numbers or a
 *  riddle) and its two spare sheets, never a type that the lessons of i discorsi e le parole (sub-pool.it-lit-k.js) have in the same week. A sheet of numbers, shapes or measures comes only after the unit that teaches it (calendar in
 *  place.js); sheets with written numbers from week 19 on; winter clothes and sledges in December and January, the beach in May. What has no unit before it (small and large, long and short, one for each, what is in the wrong place, a
 *  labyrinth, squares to copy, looking closely, water poured into another glass) may come at any time.
 *  Left out, with the reason: names of shapes to read (K-368, K-372), money before June (K-139), problems with a drawing of one's own (K-642, K-643), roofs with a number and a gap (K-456, K-274), beyond twenty. */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
const KIND = { numbers: 'K-772 K-088 K-955 K-129 K-467 K-454 K-019 K-161 K-443 K-821 K-294', logic: 'K-140 K-768 K-406 K-043 K-059 K-154 K-182 K-958 K-502' };
const kind = (t) => Object.keys(KIND).find((k) => KIND[k].split(' ').includes(t)) || 'math';
// week, the sheet of the first quarter of an hour, the sheet after half a minute of movement
const T = `1 K-131 K-768
2 K-106 K-406
3 K-164 K-140
4 K-781 K-768
5 K-131 K-502
6 K-106 K-140
7 K-781 K-772
8 K-164 K-088
9 K-106 K-772
10 K-641 K-406
11 K-130 K-140
12 K-822 K-772
13 K-128 K-502
14 K-641 K-088
15 K-131 K-154
16 K-128 K-772
17 K-822 K-958
18 K-781 K-182
19 K-164 K-955
20 K-106 K-129
21 K-130 K-467
22 K-075 K-182
23 K-108 K-019
24 K-087 K-161
25 K-075 K-443
26 K-087 K-182
27 K-180 K-955
28 K-135 K-088
29 K-134 K-294
30 K-886 K-161
31 K-138 K-958
32 K-823 K-467
33 K-885 K-821
34 K-137 K-129`.split('\n').map((l) => l.trim().split(' '));
/** the spare sheet of the circle and of the end, week by week: looking closely or drawing step by step; a labyrinth, points to join, a sheet of the weeks before */
const SPARE = `K-397 K-781; K-396 K-066; K-395 K-130; K-068 K-040; K-399 K-413; K-062 K-130; K-395 K-065; K-396 K-502; K-061 K-131; K-396 K-059; K-400 K-164; K-396 K-781; K-397 K-075; K-396 K-140; K-395 K-130; K-396 K-164; K-400 K-641; K-396 K-108; K-320 K-128; K-154 K-294; K-059 K-336; K-403 K-128; K-320 K-308; K-154 K-294; K-395 K-336; K-822 K-108; K-399 K-308; K-075 K-336; K-395 K-413; K-320 K-108; K-027 K-308; K-396 K-294; K-320 K-411; K-027 K-285`.split('; ').map((x) => x.split(' '));
// types with a page for every picture and a title with its name: the pages in turn
const PAGES = {
  'K-396': ['guidato-k396$', '-k396-23$', '-k396-24$', '-k396-22$', '-k396-19$', '-k396-25$', '-k396-20$', '-k396-21$'],   // a cat, a helicopter, a plant, a deer, a pelican, a snake, a lobster, an ice cream
  'K-395': ['differenze-k395$', '-k395-6$', '-k395-5$', '-k395-8$', '-k395-7$'], 'K-397': ['differenze-k397-18$', '-k397-19$'], 'K-403': ['guidato-k403$'],   // a dog, an otter, a swan, a room, a pelican on the beach; the living room, a tiger
}, turn = {};
const pin = (t) => { if (!PAGES[t]) return ''; const n = (turn[t] = (turn[t] || 0) + 1) - 1, L = PAGES[t]; return ' pg:' + L[n % L.length]; };
/** the pool with the points of the graph under `root` */
const pool = (root = '.') => { const P = pts(root), point = (t) => { const p = P.find((x) => /^K:/.test(x.id) && x.types.includes(t)) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
  const out = { morning: [], math: [], numbers: [], logic: [], closing: [] }, at = (t, w) => point(t) + ' ' + t + ' from' + w + ' to' + w + pin(t);
  for (const [w, a, b] of T) { if (kind(a) !== 'math' || kind(b) === 'math') throw new Error('week ' + w + ': first a sheet of the kind math, then numbers or logic'); out[kind(a)].push(at(a, w)); out[kind(b)].push(at(b, w)); const [m, c] = SPARE[+w - 1]; out.morning.push(at(m, w)); out.closing.push(at(c, w)); }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.join('; ')])); };
const LESSONS = {
  early: [['morning', 10, 'K:same-different-visual', 'K-062'], ['math', 15, 'K:grows-along', 'K-131'], ['logic', 10, 'K:what-is-missing', 'K-768'], ['closing', 10, 'K:mazes', 'K-406']],
  middle: [['morning', 10, 'K:spot-the-difference', 'K-061'], ['math', 15, 'K:check-more-fewer-same', 'K-128'], ['numbers', 10, 'K:count-and-mark', 'K-772'], ['closing', 10, 'K:what-is-in-the-wrong-place', 'K-140']],
  late: [['morning', 10, 'K:ordinal-position', 'K-320'], ['math', 15, 'K:build-by-steps', 'K-106'], ['numbers', 10, 'K:numbers-around-us', 'K-955'], ['closing', 10, 'K:mazes', 'K-405']],
};
/** the kind of the first sheet of a week: after it the group moves for half a minute (it-rings-math-k.js) */
const FIRST = Object.fromEntries(T.map(([w, a]) => [w, kind(a)]).concat(Object.entries(LESSONS).map(([k, v]) => [k, v[1][0]])));
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
module.exports = { math: pool(ROOT) };
Object.defineProperties(module.exports, Object.fromEntries(Object.entries({ LESSONS, FIRST, T, SPARE }).map(([k, value]) => [k, { value, enumerable: false }])));
