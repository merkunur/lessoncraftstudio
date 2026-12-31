/** Italian substitute lessons (lezioni di supplenza), matematica, classe prima (it-units-math-1, 2026-12-31): the worksheet types of each part of the hour and the first (and last) week they may come:
 *  always a week AFTER the unit that teaches them (calendar in place.js). Two sheets for everyone (math; then numbers), the beginning and the end are talk and play and have a spare sheet.
 *  Left out, with the reason: solids and cubes (G1-914, G1-916), scissors (G1-354), coins (G1-211 to G1-232: the unit is in week 33 and the class needs real pieces), clocks to set (G1-233, G1-234: a paper clock), the greater number (K-606: numbers to 15), riddles with a hexagon (G1-383: the class knows the triangle, the square, the rectangle and the circle). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
// type:first week:last week
const POOL = {
  morning: 'K-068:2:20 K-039::16 G1-158 K-057::20 K-044::16 G1-157:12 K-502:14 K-286:14 K-399 G1-349:21 G1-286:24 G1-271:24',
  math: 'K-641:1:6 K-445:1:6 K-443:2:8 K-635:6:14 G1-266:6:20 K-457:6:16 G1-444:9:20 G1-673:9:20 G1-219:9:22 K-451:9:16 G1-214:9:20 G1-110:9:22 G1-118:18:26 G1-218:9:22 G1-240:11:24 G1-239:11:26 K-634:18:26 G1-287:21:30 G1-445:21 G1-216:21 G1-562:21:32 G1-561:21 G1-296:21 G1-297:24 G1-222:24 G1-556:24 G1-217:24 G1-443:24 G1-215:24 G1-677:24 G1-566:24 G1-567:26 G1-572:26 G1-569:26 G1-558:33 G1-906:33',
  numbers: 'K-075:1:12 K-019:2:9 K-372:8:14 K-336:4:12 K-023:4:12 G1-116:18:26 G1-315:4:20 G1-274:4:16 G1-318:4 G1-138:4:16 G1-146:11:28 G1-144:11 G1-141:11:28 G1-143:11 G1-187:13 G1-989:13 G1-381:15 G1-223:18:30 G1-275:18:30 G1-370:18 G1-351:18 G1-905:18 G1-188:32 G1-139:28 G1-911:28 G1-910:28 G1-321:30 G1-148:30 G1-149:30 G1-477:30 G1-129:32 G1-131:32 G1-224:32 G1-132:32',
  closing: 'G1-423 K-294:4:20 G1-413 K-405 G1-421 K-308:5:20 G1-415 G1-412 K-406 K-295:18 K-285:18 G1-294:24 G1-420 G1-427:6 K-411:18 G1-285:32',
};
const pointOf = (P, t) => { const p = P.find((x) => /^1:/.test(x.id) && x.types.includes(t)) || P.find((x) => /^K:/.test(x.id) && x.types.includes(t)) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
/** the pool with the points of the graph under `root` */
const pool = (root = '.') => { const P = pts(root); return Object.fromEntries(Object.entries(POOL).map(([k, v]) => [k, v.split(' ').map((x) => { const [t, a, b] = x.split(':'); return pointOf(P, t) + ' ' + t + (a ? ' from' + a : '') + (b ? ' to' + b : ''); }).join('; ')])); };
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
module.exports = { math: pool(ROOT) };
