/** Danish substitute lessons (vikartimer), natur/teknologi and historie, kristendom og samfund, 3. klasse (da-units-world-3, 2026-12-30): the worksheet types of each part of the hour and the
 *  first (and last) week they may come. The first weeks repeat 2. klasse; a page of 3. klasse comes after its lesson. Two sheets for everyone (the subject; then one more), the beginning and the end
 *  are talk and play and have a spare sheet. Copies that no lesson hands out (fresh-copies.json).
 *  A type of 2. klasse comes at most twice in one kind of block over BOTH subjects (gates.js P8), so each stands in one of the two lists: logic G2-370 science, G2-237 238 social; reading G2-713 science, G2-028 199 social.
 *  Left out, with the reason: new life, boundaries, secrets, violence, bullying, beauty, the net, the wish for oneself (they belong to the class teacher: G3-087 088 815 728 608 969 902 882 711 604 G2-050); faith and its
 *  stories (G3-046 167 043 100 191 710 G2-040 041 042 043 044); first aid, fire, water, electricity in the wall, the war (G3-887 G2-048 G3-031 607 724 078 G2-015: a stranger cannot be sure); experiments, building,
 *  measuring one's own pulse, going out (G3-400 219 024 025 123 216 421 027 432 226 213 731 009 416); talks where opinions meet (G3-044 192 789 708); rock carvings, which nobody can explain for certain (G3-233);
 *  the computer (G3-904); types with too few free copies (G3-392 394 395 385 720 589 615 730 624 893 622). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
// type:first week:last week
const MORN = 'G3-378:3 G2-278 G2-388 G3-348 G1-413 G3-351 G2-344 G1-420 G3-353 G2-319 G1-415 G2-389 G2-345 G1-424 G1-242 G1-412 G1-425 G2-248 G1-158 G1-409 G1-421 G1-414 G1-349 G3-354:25 G3-355:26 K-405 G1-410 G1-252 K-399 G1-422 G1-411 G1-157 G2-247 K-413 G1-429 G1-431 G1-432 K-285 K-296 K-398:28 G1-251 K-406';
const CLOSE = 'G1-423 G2-390 G1-415 G2-389 G1-421 G2-391 G1-412 G1-422 G2-388 G1-413 G1-433 G1-420 G1-414 G2-345 G1-425 K-399 G1-424 K-405 G2-344 K-413 G2-319 G1-416 G1-417 G3-351 G1-418 G1-419 K-406 K-407 G1-429 G1-431 G1-432 G1-158 G2-247 K-396 K-401 K-402 K-403 K-404 K-409 K-410 K-411';
const POOL = {
  science: { morning: MORN,
    science: 'G2-698:1:9 G2-018:1:8 G2-902:1:18 G2-369:1:30 G2-064:1:9 G2-753:1:28 G2-071:2:20 G2-115:4:20 '
      + 'G3-719:3 G3-224:5 G3-119:6 G3-121:6 G3-713:7 G3-598:7 G3-924:8 G3-215:9 G3-023:11 G3-217:11 G3-086:12 G3-916:14 G3-082:14 G3-220:15 G3-067:17 G3-864:18 G3-886:18 G3-166:19 G3-723:20 G3-725:21 G3-089:21 G3-722:22 G3-222:23 G3-209:25 G3-202:26 G3-227:27 G3-729:28 G3-042:29 G3-240:30 G3-071:30 G3-396:31 G3-127:33 G3-869:33 G3-393:35 G3-716:36 G3-066:37 G3-225:38 G3-600:39 G3-022:39 G3-928:40 G3-085:40',
    logic: 'G2-380:1:9 G2-368:1:12 G2-833:1:12 G2-746:1:12 G2-067:1:12 G2-370:1:29 G3-332:21 G3-378:4 G3-119:7 G3-713:8 G3-598:8 G3-121:7 G3-082:15 G3-864:19 G3-089:22 G3-222:24 G3-209:26 G3-227:28 G3-240:31 G3-127:34 G3-393:36 G3-066:38 G3-722:23 G3-723:21 G3-719:4 G3-215:10 G3-023:12 G3-086:13 G3-166:20 G3-725:22 G3-220:16',
    reading: 'G2-600:1:10 G2-123:1:16 G2-803:1:14 G2-694:1:24 G2-885:1:30 G2-065:1:10 G2-800:1:16 G2-601:31:40 G2-713:1:8 G3-224:6 G3-924:9 G3-217:12 G3-023:12 G3-220:16 G3-067:18 G3-166:20 G3-725:22 G3-202:27 G3-042:30 G3-869:34 G3-716:37 G3-600:40 G3-713:8 G3-121:7 G3-215:10 G3-086:13 G3-916:15 G3-722:23',
    closing: CLOSE },
  social: { morning: MORN,
    social: 'G2-139:1:12 G2-361:1:7 G2-747:1:20 G2-754:1:18 G2-033:1:16 G2-830:1:18 G2-757:38:40 G2-676:1:24 '
      + 'G3-735:2 G3-733:3 G3-417:3 G3-232:4 G3-214:6 G3-732:7 G3-231:9 G3-734:9 G3-229:10 G3-131:10 G3-032:11 G3-199:12 G3-198:13 G3-234:13 G3-235:14 G3-236:15 G3-242:15 G3-626:19 G3-194:19 G3-079:20 G3-426:20 G3-736:21 G3-041:21 G3-010:33 G3-201:34 G3-429:36 G3-427:36 G3-894:37 G3-901:38 G3-243:39 G3-037:39 G3-415:40 G3-709:40',
    logic: 'G2-362:1:18 G2-117:1:8 G2-237:1:24 G2-238:1:26 G2-369:1:28 G2-833:18:30 G3-332:21 G3-378:4 G3-353:3 G3-232:5 G3-735:3 G3-417:4 G3-733:4 G3-214:7 G3-732:8 G3-229:11 G3-131:11 G3-234:14 G3-235:15 G3-426:21 G3-736:22 G3-894:38 G3-429:37 G3-010:34 G3-183:22 G3-231:10 G3-734:10 G3-199:13 G3-236:16 G3-194:20 G3-079:21 G3-041:22',
    reading: 'G2-748:1:20 G2-677:1:28 G2-627:1:9 G2-680:1:9 G2-625:1:16 G2-028:1:32 G2-199:1:20 G2-269 G2-271 G2-254 G2-272 G2-273 G2-715:1:26 G3-734:10 G3-198:14 G3-242:16 G3-199:13 G3-626:20 G3-194:20 G3-041:22 G3-201:35 G3-427:37 G3-901:39 G3-243:40 G3-037:40 G3-732:8 G3-229:11 G3-032:12 G3-235:15 G3-236:16 G3-079:21 G3-736:22 G3-010:34 G3-894:38 G3-231:10 G3-214:7',
    closing: CLOSE },
};
const pointOf = (P, t) => { const p = ['3', '2', '1', 'K'].map((c) => P.find((x) => x.id.startsWith(c + ':') && x.types.includes(t))).find(Boolean) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
// the title of these pages names the picture they show: only pages with a title of their own
const PIN = { 'G2-390': 'g2390', 'G2-391': 'g2391', 'G1-429': 'g1429', 'G1-431': 'g1431', 'G1-433': 'g1433', 'G1-416': '.', 'G1-417': '.', 'G1-418': '.', 'G1-419': '.', 'K-396': '.', 'K-401': '.', 'K-402': '.', 'K-403': '.', 'K-404': '.' };
/** the pool with the points of the graph under `root` */
const pool = (POOL1, P) => Object.fromEntries(Object.entries(POOL1).map(([k, v]) => [k, v.split(' ').map((x) => { const [t, a, b] = x.split(':'); return pointOf(P, t) + ' ' + t + (a ? ' from' + a : '') + (b ? ' to' + b : '') + (PIN[t] ? ' pg:' + PIN[t] : ''); }).join('; ')]));
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd(), P = pts(ROOT);
module.exports = { science: pool(POOL.science, P), social: pool(POOL.social, P) };
Object.defineProperty(module.exports, 'pointOf', { value: (t) => pointOf(P, t), enumerable: false });
