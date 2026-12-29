/** Danish substitute lessons (vikartimer), matematik, børnehaveklassen (da-units-math-k1, 2026-12-29): the worksheet types of each part of the hour and the first (and last)
 *  week they may come: after the lesson of their point (calendar of da-units-math-k1). Two sheets for everyone (math; then numbers or logic), the circle and
 *  the end are talk and play and have a spare sheet. Copies that no lesson hands out (fresh-copies.json).
 *  Left out, with the reason: scissors, dice, water, paint and sheets for which the class walks or builds (K-088, K-153, K-160, K-180, K-181, K-353, K-822,
 *  K-956), the weekdays and the calendar (K-137, K-321: words to read), the child's own day (K-886), letter mazes (K-409, K-410, K-412). Nothing with
 *  written numbers before they are taught (week 21). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
// type:first week:last week (the closing of a day: a type at most five times a year in the class, dansk included; so K-057, K-405, K-069 and K-236 have their weeks)
const POOL = {
  morning: 'K-396 K-401 K-298 K-402 K-299 K-403 K-300 K-404 K-270:9 K-202:1:8 K-204:1:8 K-247:9 K-236:9 K-248:9 K-237:22 K-320:24 K-243:27 K-467:22',
  math: 'K-058:1:20 K-204:6:12 K-202:6:12 K-430:13:22 K-062:1:20 K-066:2:16 K-067:2:16 K-035:3:18 K-040:3:20 K-079:3:20 K-059:4:26 K-641:9 K-009:9:26 K-078:12:22 K-080:12:22 K-371:14:26 K-372:12:26 K-047:16:26 K-049:16:26 K-052:17:28 K-958:19:28 K-955:20:30 K-443:22:32 K-076:21 K-129:21 K-445:21 K-635:24 K-451:26 K-274:25 K-087:28:33 K-821:28:36 K-161:25 K-444:32 K-627:31 K-135:34 K-885:35 K-637:31 K-138:37 K-823:38 K-448:31 K-640:31 K-276:26 K-157:21:32',
  numbers: 'K-019:21:32 K-060:22 K-294:22 K-023:23 K-467:21 K-308:24 K-336:23 K-031:23 K-237:22 K-606:23:34 K-020:31 K-295:31 K-022:31 K-021:31 K-285:32 K-075:22:33 K-007:21 K-006:21 K-004:21 K-034:21:30 K-036:21:32 K-320:25',
  logic: 'K-286:1:20 K-062:1:20 K-768:1:20 K-407:9:20 K-039:1:20 K-068:1:20 K-406:9:20 K-044:1:20 K-502:1:20 K-425:14:20 K-428:14:20 K-426:14:20 K-154:17:20 K-202:12:20 K-271:9:20 K-272:9:20',
  closing: 'K-057:2:13 K-405:2:6 K-062:12 K-411:31 K-069:7:7 K-069:13:13 K-242 K-398 K-395 K-400 K-061 K-204:18 K-270:8:8 K-202:8:8 K-236:22:38 K-039:21 K-413 K-432:9 K-294:23 K-308:24 K-285:32 K-406:21 K-407:26 K-286:40 K-397',
};
// the title of these pages names the picture they show: the lesson hands out only pages with a title of their own
const PIN = { 'K-395': 'k395', 'K-397': 'k397', 'K-398': 'k398', 'K-396': 'k396', 'K-401': 'k401', 'K-402': 'k402', 'K-403': 'k403', 'K-404': 'k404' };
const pointOf = (P, t) => { const p = P.find((x) => /^K:/.test(x.id) && x.types.includes(t)) || P.find((x) => /^K:/.test(x.id) && x.types.includes(t)) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
/** the pool with the points of the graph under `root` */
const pool = (root = '.') => { const P = pts(root); return Object.fromEntries(Object.entries(POOL).map(([k, v]) => [k, v.split(' ').map((x) => { const [t, a, b] = x.split(':'); return pointOf(P, t) + ' ' + t + (a ? ' from' + a : '') + (b ? ' to' + b : '') + (PIN[t] ? ' pg:' + PIN[t] : ''); }).join('; ')])); };
const LESSONS = {
  early: [['morning', 10, 'K:matrix-logic', 'K-068'], ['math', 15, 'K:draw-shapes', 'K-372'], ['logic', 10, 'K:grid-copy', 'K-286'], ['closing', 10, 'K:mazes', 'K-405']],
  middle: [['morning', 10, 'K:spot-the-difference', 'K-399'], ['math', 15, 'K:compare-groups', 'K-641'], ['logic', 10, 'K:what-is-missing', 'K-768'], ['closing', 10, 'K:shadow-closure', 'K-057']],
  late: [['morning', 10, 'K:number-bonds-k', 'K-243'], ['math', 15, 'K:take-away', 'K-451'], ['numbers', 10, 'K:before-after-back', 'K-023'], ['closing', 10, 'K:mazes', 'K-413']],
};
// the form _lanes.js reads: subject → kind → text; the lessons are for sub-lessons.da-math-k.js
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
const own = { math: pool(ROOT) };
module.exports = own;
Object.defineProperty(module.exports, 'LESSONS', { value: LESSONS, enumerable: false });
