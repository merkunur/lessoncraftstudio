/** Danish substitute lessons (vikartimer), matematik, 2. klasse (da-units-math-23, 2026-12-29): the worksheet types of each part of the hour and the first (and last)
 *  week they may come: after the lesson of their point (calendar of da-units-math-23). Two sheets for everyone (math; then numbers), the circle and
 *  the end are talk and play and have a spare sheet. Copies that no lesson hands out (fresh-copies.json).
 *  Left out, with the reason: scissors and experiments that need material (G2-347, G2-508), pages of which each copy asks something else (G2-940, G2-147), types without free copies (faces and edges of solids). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
// type:first week:last week
const POOL = {
  morning: 'G1-158 G1-157 G1-349 G1-539 G2-345 G2-344:4 G2-319:4 G2-304:14 G2-314:14 G1-285:1:16 G1-432:17 G2-388 G2-389 G1-271:1:20',
  math: 'G1-216:1:8 G1-217:1:8 G1-561:1:9 G1-566:1:11 G1-222:1:11 G1-445:1:12 G1-570:1:12 G1-567:1:12 G1-215:1:9 G1-557:6 G1-558:6 G1-559:6 G2-500:7 G2-501:7 G2-504:8 G1-573:8 G2-513:9 G2-510:10 G2-509:10 G2-512:11 G2-511:12 G2-506:12 G1-446:11 G1-268:13 G2-313:13 G2-209:19 G2-210:19 G2-211:19 G2-216:22 G2-217:22 G2-293:38 G2-291:38 G2-295:39',
  numbers: 'G1-129:1:8 G1-131:1:9 G1-123:1:10 G1-228:1:24 G1-210:3 G2-321:4 G2-218:5 G2-305:5 G2-395:5 G2-323:14 G2-241:15 G2-244:15 G2-247:17 G2-207:21 G2-208:21 G2-234:23 G2-233:24 G2-237:25 G2-238:26 G2-250:28 G2-249:29 G2-312:30 G2-235:34 G2-477:37 G2-503:36 G2-302:40 G2-401:37 G2-226:39 G1-275:1:6 G1-383:2:20',
  closing: 'G1-423 G1-420 G1-424 G1-425 G2-392:15 G2-393:13 G1-427 G1-285:1:14 G1-412 G1-413 G1-415 G1-421 G1-422 G2-304:15 G2-314:15 G1-432:18 G2-247:20',
};
const pointOf = (P, t) => { const at = ['2', '1', 'K', '3'].map((c) => P.find((x) => x.id.startsWith(c + ':') && x.types.includes(t))).find(Boolean) || P.find((x) => x.types.includes(t)); if (!at) throw new Error('no point has ' + t); return at.id; };
/** the pool with the points of the graph under `root` */
const pool = (root = '.') => { const P = pts(root); return Object.fromEntries(Object.entries(POOL).map(([k, v]) => [k, v.split(' ').map((x) => { const [t, a, b] = x.split(':'); return pointOf(P, t) + ' ' + t + (a ? ' from' + a : '') + (b ? ' to' + b : ''); }).join('; ')])); };
const LESSONS = {
  early: [['morning', 10, '1:picture-sudoku', 'G1-158'], ['math', 15, '1:fluency-within-20', 'G1-216'], ['numbers', 10, '1:hundreds-chart', 'G1-129'], ['closing', 10, '1:mazes', 'G1-423']],
  middle: [['morning', 10, '2:logic-grid', 'G2-345'], ['math', 15, '1:open-number-line', 'G2-500'], ['numbers', 10, '2:odd-even', 'G2-218'], ['closing', 10, '1:mazes', 'G1-420']],
  late: [['morning', 10, '1:picture-analogies', 'G1-157'], ['math', 15, '2:equal-groups-times', 'G2-210'], ['numbers', 10, '2:bar-graphs', 'G2-237'], ['closing', 10, '2:skip-count-5-10-100', 'G2-392']],
};
// the form _lanes.js reads: subject → kind → text; the lessons are for the lane file
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
const own = { math: pool(ROOT) };
module.exports = own;
Object.defineProperty(module.exports, 'LESSONS', { value: LESSONS, enumerable: false });
