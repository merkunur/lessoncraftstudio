/** Danish substitute lessons (vikartimer), matematik, 3. klasse (da-units-math-23, 2026-12-29): the worksheet types of each part of the hour and the first (and last)
 *  week they may come: after the lesson of their point (calendar of da-units-math-23). Two sheets for everyone (math; then numbers), the circle and
 *  the end are talk and play and have a spare sheet. Copies that no lesson hands out (fresh-copies.json).
 *  Left out, with the reason: tables with too few free copies (G3-364 to G3-368, G3-402 to G3-405), number stories where children or animals are shared out in boxes (G3-370, G3-374), the timed clock with letters for hours (G3-356). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
// type:first week:last week
const POOL = {
  morning: 'G3-348 G3-351 G3-353 G3-378:3 G2-344 G2-345 G2-319 G1-539 G2-389 G2-388 G3-327:5 G3-387:5 G3-329:14 G3-407:18 G3-343:28 G3-316:29 G3-338:34 G3-339:34 G3-386:40',
  math: 'G1-446:1:7 G2-504:1:7 G2-501:1:8 G2-500:1:7 G2-511:1:12 G2-313:1:12 G2-512:1:12 G3-633:5 G3-649:5 G2-255:5:12 G3-359:6 G3-361:6 G3-389:7 G2-256:8:14 G2-502:8 G3-362:9 G3-292:9 G3-485:10 G3-301:11 G3-308:11 G3-371:13 G3-375:13 G3-410:16 G3-482:14 G3-358:17 G3-309:18 G3-311:18 G3-312:19 G3-372:19 G3-376:20 G3-381:20 G3-380:20 G3-486:21 G3-181:31 G3-641:31 G3-491:40',
  numbers: 'G2-346:3:14 G2-321:1:8 G2-218:1:8 G2-250:1:20 G2-249:1:20 G2-233:1:22 G2-238:1:16 G2-312:1:22 G2-235:1:24 G3-283:4 G3-388:4 G3-390:4 G3-391:4 G3-332:21 G3-334:21 G3-183:22 G3-484:23 G3-344:24 G3-354:24 G3-355:24 G3-850:25 G3-345:26 G2-229:27 G3-315:28 G3-317:29 G3-320:29 G3-195:30 G3-640:30 G3-639:32 G3-337:33 G3-313:33 G3-488:34 G2-252:35 G3-341:36 G3-340:37 G3-346:36 G2-308:38 G3-326:39 G3-328:39',
  closing: 'G1-423 G1-420 G1-424 G1-425 G2-392 G2-393 G1-412 G1-413 G1-415 G1-421 G1-422 G2-304 G2-314 G1-432 G2-247',
};
const pointOf = (P, t) => { const at = ['3', '2', '1', '4'].map((c) => P.find((x) => x.id.startsWith(c + ':') && x.types.includes(t))).find(Boolean) || P.find((x) => x.types.includes(t)); if (!at) throw new Error('no point has ' + t); return at.id; };
/** the pool with the points of the graph under `root` */
const pool = (root = '.') => { const P = pts(root); return Object.fromEntries(Object.entries(POOL).map(([k, v]) => [k, v.split(' ').map((x) => { const [t, a, b] = x.split(':'); return pointOf(P, t) + ' ' + t + (a ? ' from' + a : '') + (b ? ' to' + b : ''); }).join('; ')])); };
const LESSONS = {
  early: [['morning', 10, '2:logic-grid', 'G2-345'], ['math', 15, '1:open-number-line', 'G2-500'], ['numbers', 10, '2:round-to-ten', 'G2-346'], ['closing', 10, '1:mazes', 'G1-420']],
  middle: [['morning', 10, '3:two-attribute-sort~logic-cabinet', 'G3-351'], ['math', 15, '3:column-regrouping', 'G3-361'], ['numbers', 10, '3:rounding', 'G3-391'], ['closing', 10, '1:mazes', 'G1-423']],
  late: [['morning', 10, '3:latin-square-sudoku', 'G3-348'], ['math', 15, '3:times-tables', 'G3-358'], ['numbers', 10, '3:scaled-graphs', 'G3-332'], ['closing', 10, '2:add-sub-within-100-practice', 'G2-393']],
};
// the form _lanes.js reads: subject → kind → text; the lessons are for the lane file
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
const own = { math: pool(ROOT) };
module.exports = own;
Object.defineProperty(module.exports, 'LESSONS', { value: LESSONS, enumerable: false });
