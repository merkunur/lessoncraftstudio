/** Danish substitute lessons (vikartimer), matematik, 1. klasse (da-units-math-k1, 2026-12-29): the worksheet types of each part of the hour and the first (and last)
 *  week they may come: after the lesson of their point (calendar of da-units-math-k1). Two sheets for everyone (math; then numbers or logic), the circle and
 *  the end are talk and play and have a spare sheet. Copies that no lesson hands out (fresh-copies.json).
 *  Left out, with the reason: clay and solids (G1-914), blocks to build with (G1-916), scissors (G1-354), sums above 20 in a picture (G1-448). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
// type:first week:last week
const POOL = {
  morning: 'G1-158 K-068 K-502 K-057::20 G1-157 K-039::16 K-044::16 G1-247:20 G1-349:9 K-398 K-399 G1-286:20 K-286 G1-271:20 G1-539:28 K-395',
  math: 'K-641:1:8 K-443:1:8 K-635:1:9 K-451:1:9 G1-266:5:20 G1-444:6:20 G1-673:6:20 G1-219:7:22 G1-214:8:24 G1-218:8:24 G1-240:9:26 G1-239:13:28 G1-110:14:24 G1-118:13:28 G1-287:18:28 G1-296:19:30 G1-674:21:32 G1-445:20 G1-561:21 G1-297:23 G1-677:23 G1-222:24:34 G1-217:25 G1-567:26 G1-443:24:33 G1-570:27 G1-571:27 G1-215:25 G1-556:22 G1-216:21 G1-566:22 G1-572:27 G1-228:38 G1-231:38 G1-211:38 G1-562:20:30 G1-220:24 K-634:12:24',
  numbers: 'K-075:1:9 K-019:1:10 K-023:1:10 K-606:1:10 K-336:1:10 K-372:1:12 K-308:1:10 K-076:1:12 G1-141:10:28 G1-143:11:28 G1-147:11 G1-146:10:30 G1-144:12:34 G1-142:11:34 G1-142:36 G1-223:12:30 G1-275:12:28 G1-274:12:28 G1-116:13:30 G1-315:13:30 G1-370:13:34 G1-383:14:32 G1-381:14:34 G1-382:15:34 G1-227:12:32 G1-316:13 G1-351:13:30 G1-119:13:34 G1-317:13:34 G1-318:13:34 G1-321:28:36 G1-148:29 G1-149:29:34 G1-129:31 G1-131:32 G1-123:33 G1-276:31 G1-225:36 G1-910:36 G1-132:32:34 G1-911:37 G1-125:33:34 G1-528:40 G1-130:31:34 G1-248:31:34',
  closing: 'K-294:1:20 K-308:1:20 G1-423 K-405:3:17 K-242 K-398 K-395 K-295:12 K-285:12 G1-294:21 G1-285:33 G1-412 G1-413 G1-415 K-411:12 K-296:31 G1-427:4 K-406 K-413 K-057 K-286',
};
// the title of these pages names the picture they show: the lesson hands out only pages with a title of their own
const PIN = { 'K-395': 'k395', 'K-397': 'k397', 'K-398': 'k398', 'K-396': 'k396', 'K-401': 'k401', 'K-402': 'k402', 'K-403': 'k403', 'K-404': 'k404' };
const pointOf = (P, t) => { const p = P.find((x) => /^1:/.test(x.id) && x.types.includes(t)) || P.find((x) => /^K:/.test(x.id) && x.types.includes(t)) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
/** the pool with the points of the graph under `root` */
const pool = (root = '.') => { const P = pts(root); return Object.fromEntries(Object.entries(POOL).map(([k, v]) => [k, v.split(' ').map((x) => { const [t, a, b] = x.split(':'); return pointOf(P, t) + ' ' + t + (a ? ' from' + a : '') + (b ? ' to' + b : '') + (PIN[t] ? ' pg:' + PIN[t] : ''); }).join('; ')])); };
const LESSONS = {
  early: [['morning', 10, 'K:matrix-logic', 'K-068'], ['math', 15, 'K:compare-groups', 'K-641'], ['numbers', 10, 'K:count-sides', 'K-075'], ['closing', 10, '1:mazes', 'G1-423']],
  middle: [['morning', 10, '1:picture-sudoku', 'G1-158'], ['math', 15, '1:fluency-within-20', 'G1-214'], ['numbers', 10, '1:picture-graphs-sort-count', 'G1-146'], ['closing', 10, 'K:mazes', 'K-405']],
  late: [['morning', 10, '1:picture-analogies', 'G1-157'], ['math', 15, '1:add-three-addends', 'G1-445'], ['numbers', 10, '1:odd-even-pairs', 'G1-351'], ['closing', 10, 'K:dot-to-dot-sequence', 'K-285']],
};
// the form _lanes.js reads: subject → kind → text; the lessons are for sub-lessons.da-math-1.js
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
const own = { math: pool(ROOT) };
module.exports = own;
Object.defineProperty(module.exports, 'LESSONS', { value: LESSONS, enumerable: false });
