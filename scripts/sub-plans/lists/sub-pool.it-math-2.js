/** Italian substitute lessons (lezioni di supplenza), matematica, classe seconda (it-units-math-2, 2027-01-01): the worksheet types of each part of the hour and the first (and last) week they may come:
 *  always a week AFTER the unit that teaches them (calendar in place.js); what classe prima has taught from week 1. Two sheets for everyone (math; then numbers), the beginning and the end are talk and play and have a spare sheet.
 *  Left out, with the reason: money (G2-291, G2-293: the unit ends in week 33 and the class needs real pieces), jugs (G2-503: water), the experiment with the sack (G2-508), plans of buildings (G2-967: cubes), faces and edges (few free copies),
 *  tables and charts of which each copy asks something else (G2-940, G2-971), the single tables G3-364 to G3-368 (their copies for class are used up), combinations and trials (G2-943, G2-002: two conditions, not for a day with a substitute). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
// type:first week:last week
const POOL = {
  morning: 'G1-158:1:16 G1-471:1:22 G1-157 G1-349:1:18 G1-286:1:12 G1-451:4:16 G1-432:16 G2-244:16 G2-345:22 G2-319:22 G2-344:22 G2-389:6 G2-214:23 G1-540:3',
  math: 'G1-216:1:7 G1-217:1:7 G1-215:1:8 G1-561:1:8 G1-567:1:11 G1-445:1:9 G1-557:7:16 G2-500:7:10 G2-501:11:24 G2-504:7:13 G1-446:8 G2-255:10:13 G2-256:14:20 G2-313:12:24 G1-923:10 G3-360:11 G2-506:13:17 G2-510:18:24 G2-512:25 G2-209:20 G2-210:20 G2-211:20 G2-216:25:29 G2-217:30 G3-309:25',
  numbers: 'G1-129:1:8 G1-131:1:18 G1-123:1:18 G1-210:1:16 G1-223:1:3 G2-305:4:18 G2-352:4:24 G2-241:16 G2-247:16 G2-237:18 G2-238:18 G2-207:23:28 G2-208:29 G2-321:26 G2-323:26 G2-218:26 G2-395:27 G2-401:27 G2-226:27 G2-235:30 G2-250:32:32 G2-249:33',
  closing: 'G1-420 G1-421 G1-424 G1-425 G1-423 G1-427 G1-412 G1-413 G1-415 G2-304 G2-314 G2-392 G2-393:7',
};
/** copies of another season: a maze to Father Christmas and his tree, graphs of the beach (the weeks would fall in October, November and February) */
const NOT = { 'G1-412': '(?<!g1412-15)$', 'G1-420': '(?<!g1420-7)$', 'G2-392': '(?<!g2392-5)$', 'G2-238': '^(?!.*spiaggia)' };
const pointOf = (P, t) => { const at = ['2', '1', '3'].map((c) => P.find((x) => x.id.startsWith(c + ':') && x.types.includes(t))).find(Boolean) || P.find((x) => x.types.includes(t)); if (!at) throw new Error('no point has ' + t); return at.id; };
/** the pool with the points of the graph under `root` */
const pool = (root = '.') => { const P = pts(root); return Object.fromEntries(Object.entries(POOL).map(([k, v]) => [k, v.split(' ').map((x) => { const [t, a, b] = x.split(':'); return pointOf(P, t) + ' ' + t + (a ? ' from' + a : '') + (b ? ' to' + b : '') + (NOT[t] ? ' pg:' + NOT[t] : ''); }).join('; ')])); };
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
module.exports = { math: pool(ROOT) };
