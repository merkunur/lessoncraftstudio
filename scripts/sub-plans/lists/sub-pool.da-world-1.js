/** Danish substitute lessons (vikartimer), natur/teknologi and historie, kristendom og samfund, 1. klasse (da-units-world-1, 2026-12-29): the worksheet types of each part of the hour and the
 *  first (and last) week they may come. The first ten weeks repeat børnehaveklassen; a page of 1. klasse comes after its lesson (the engine refuses it before). Two sheets for everyone (the subject; then one
 *  more), the beginning and the end are talk and play and have a spare sheet. Copies that no lesson hands out (fresh-copies.json).
 *  Left out, with the reason: body limits, secrets, the net, bullying, feelings, allergies, lunch boxes (they belong to the class teacher: G1-835 953 096 651 097 896 836 838 834 954 973 405 067); faith and its stories (G1-180 775 776 023 024 046
 *  179 981 178 982 978 979 980, G2-910, G3-095, K-780); the child's own family and life (G1-387 756 657); mushrooms, poisonous plants, leaves, birds at the table (G1-769 765 764 957: a stranger cannot be sure);
 *  112 and first aid (G1-950 777 G2-681); water, building, sowing, tasting, measuring, going out (G1-971 011 073 399 642 975 955 068 972 626 628 629 630 G2-689 G1-778 388 365); a vote of the class (G1-773 837);
 * G1-364 (kept out when one picture was a honeycomb; renewed 29 Dec 2026 with a glass jar, so a later round may take it in). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
// type:first week:last week
const CALM = 'K-372:12 K-296:20 K-320 K-399 K-385:1:16 G1-412 K-405:3 K-039 K-236:1:30 K-069 G1-158:3 K-245:1:20 G1-413 K-286 K-413 K-387:1:16 G1-157:6 K-406 K-423 G1-414 K-057 K-407 K-285:8 G1-415:8 K-432 K-044 G1-420 K-246:4 K-068 K-398 G1-424 K-431 G1-431 K-410:20 K-502 G1-433 G1-425 K-295:12 G1-429 K-409:20 K-247:10 G1-421:12 K-294:1:20 K-400 G1-432:8 G1-422:12 K-242:1:14 K-411:12 G1-423 K-422 K-424 K-421 K-418 K-076:1:16 K-237 G1-349:10 K-019:3:16 K-020:12 G1-247:22 G1-294:21 G1-285:33 G1-242:26';
const SNOW = CALM.replace(' K-406 ', ' K-406:1:20 ');   // (fix round, 29 Dec 2026) in natur/teknologi this maze (one copy has a snowman) stays in the first half of the year
const POOL = {
  science: { morning: SNOW,
    science: 'K-201:1:22 K-202:1:20 K-204:1:20 K-205:2:32 K-354:1:8 K-355:1:10 K-214:1:26 K-207:4:12 K-207:16:28 K-209:3:26 K-208:5:26 K-211:7:28 K-094:4:32 K-376:2:16 G1-754:6:22 G1-952:5:16 G1-952:29:36 G1-356 G1-065 G1-357 G1-358 G1-162:14 G1-637:15 G1-378:18 G1-753:17:26 G1-772:18:28 G1-042:19:27 G1-404 G1-207 G1-771 G1-376 G1-377 G1-640 G1-898 G1-012 G1-013 G1-204 G1-201 G1-205 G1-202 G1-206 G1-014 G1-751 G1-761 G1-768',
    logic: 'K-322:1:34 K-354:1:12 K-355:1:12 K-205:2:32 K-376:2:18 K-094:5:32 G1-754:7:24 G1-065 G1-358 G1-162:14 G1-637:16 G1-636:16:30 G1-404 G1-771 G1-772:19:28 G1-376 G1-377 G1-640 G1-013',
    reading: 'G1-363:17 G1-378:20 G1-637:22 G1-307:26 G1-336:24 G1-373:28 G1-338:24 G1-308:26 G1-242:26',
    closing: SNOW },
  social: { morning: CALM,
    social: 'K-210:1:20 K-206:1:20 K-213:1:30 K-369:1:26 K-373:1:22 K-377:1:32 K-777:1:34 K-721:2:26 K-716:2:36 K-786:3:32 K-105:2:36 G1-653 G1-021 G1-758:9:28 G1-385:18 G1-386:22 G1-658 G1-022 G1-656:16 G1-766:15 G1-654 G1-379 G1-959 G1-855 G1-661 G1-177 G1-176',
    logic: 'K-377:1:32 K-369:1:26 K-373:1:22 K-721:4:26 K-210:2:20 K-213:2:30 K-105:3:36 K-716:3:36 K-777:4:34 K-786:4:32 K-206:3:20 G1-141:10:34 G1-143:11:36 G1-146:11:36 G1-758:9:28 G1-022 G1-658 K-322:4:30 G1-653 G1-656:16 G1-021',
    reading: 'G1-385:20 G1-386:24 G1-336:22 G1-307:26 G1-373:26 G1-338:22 G1-308:24 G1-242:24 G1-321:28 G1-410:28 G1-411:27 G1-409:30 G1-367:26 G1-342:30',
    closing: CALM },
};
const pointOf = (P, t) => { const p = P.find((x) => /^1:/.test(x.id) && x.types.includes(t)) || P.find((x) => /^K:/.test(x.id) && x.types.includes(t)) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
/** the pool with the points of the graph under `root` */
const pool = (POOL1, P) => Object.fromEntries(Object.entries(POOL1).map(([k, v]) => [k, v.split(' ').map((x) => { const [t, a, b] = x.split(':'); return pointOf(P, t) + ' ' + t + (a ? ' from' + a : '') + (b ? ' to' + b : ''); }).join('; ')]));
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd(), P = pts(ROOT);
module.exports = { science: pool(POOL.science, P), social: pool(POOL.social, P) };
