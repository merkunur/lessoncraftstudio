/** Italian substitute lessons (lezioni di supplenza), matematica, classe terza (it-units-math-3, 2027-01-01): the worksheet types of each part of the hour and the first (and last) week they may come: always a week AFTER
 *  the unit that teaches them (calendar in place.js); what classe seconda has taught from week 1. Two sheets for everyone (math; then numbers), the beginning and the end are talk and play and have a spare sheet.
 *  Left out, with the reason: compass and instruments (G2-166), scales and water (G3-294, G3-180), experiments with a bag (G3-288), invented problems and savings (G3-290, G3-908: no single answer a substitute can check),
 *  the thermometer (G3-196), cube buildings (G3-346), coordinates (the unit runs in the last week). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
// type:first week:last week
const POOL = {
  morning: 'G3-471:1 G3-348:5 G3-472:7 G3-326:4 G3-327:4 G3-328:7 G3-386:1 G2-319:1:12 G2-344:1:14 G3-379:13 G3-353:18 G2-389:1:12 G2-247:1:20',
  math: 'G2-504:1:4 G2-511:1:10 G2-512:1:7 G2-506:1:6 G2-256:1:6 G3-361:7:16 G3-362:7:18 G3-485:8 G3-371:11:22 G3-372:13 G3-381:13 G3-382:14 G3-380:13:20 G3-989:15 G3-486:15 G3-637:18 G3-254:18 G3-376:18 G3-488:24 G3-181:32',
  numbers: 'G2-401:1:6 G2-237:1:20 G2-238:1:22 G2-298:2:24 G2-296:1:25 G3-387:4:14 G3-388:4:18 G3-390:4:12 G3-389:7:20 G3-314:11:20 G3-312:13 G3-391:20 G3-172:20 G3-340:22 G3-341:22 G3-337:24 G3-176:26 G3-639:26 G3-354:28 G3-355:28 G3-315:30 G3-316:30 G3-320:30',
  closing: 'G1-412 G1-413 G1-414 G1-415 G1-420 G1-421 G1-424 G1-425 G2-392 G2-393',
};
/** copies of another season: a maze to Father Christmas and his tree, a garden in the snow */
const NOT = { 'G1-412': '(?<!g1412-15)$', 'G1-420': '(?<!g1420-7)$', 'G2-392': '(?<!g2392-5)$', 'G2-238': '^(?!.*spiaggia)' };
const pointOf = (P, t) => { const at = ['3', '2', '1'].map((c) => P.find((x) => x.id.startsWith(c + ':') && x.types.includes(t))).find(Boolean) || P.find((x) => x.types.includes(t)); if (!at) throw new Error('no point has ' + t); return at.id; };
/** the pool with the points of the graph under `root` */
const pool = (root = '.') => { const P = pts(root); return Object.fromEntries(Object.entries(POOL).map(([k, v]) => [k, v.split(' ').map((x) => { const [t, a, b] = x.split(':'); return pointOf(P, t) + ' ' + t + (a ? ' from' + a : '') + (b ? ' to' + b : '') + (NOT[t] ? ' pg:' + NOT[t] : ''); }).join('; ')])); };
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd();
module.exports = { math: pool(ROOT) };
