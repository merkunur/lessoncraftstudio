/** Danish substitute lessons (vikartimer), natur/teknologi and historie, kristendom og samfund, 2. klasse (da-units-world-2, 2026-12-30): the worksheet types of each part of the hour and the
 *  first (and last) week they may come. The first weeks repeat 1. klasse; a page of 2. klasse comes after its lesson. Two sheets for everyone (the subject; then one more), the beginning and the end
 *  are talk and play and have a spare sheet. Copies that no lesson hands out (fresh-copies.json).
 *  Left out, with the reason: body safety, secrets, friendship, the net, feelings, grief, bodies, illnesses, a law on hitting children (they belong to the class teacher: G2-138 817 810 808 809 097 815 816 027 605 133 904
 *  019 063 884 615); faith and its stories (G2-620 195 194 030 197 G1-025 G2-196 750 193 192 032 125 126 191 752 751 G1-023); 112, first aid, fire, swimming, electricity (G2-684 685 686 198 118 073: a stranger cannot be
 *  sure); going out, cooking, digging, building, trying out, watching for days (G2-742 017 023 134 693 595 596 691 744 745 682 700 701 585 586 136 903 743 066 602 137 116 696 G1-635); talks, interviews and the child's own life
 *  (G2-614 906 190 912); types with one page (G2-379 367 360 365 366). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
// type:first week:last week
const MORN = 'G2-319:6 G1-415 G1-242 G1-409 G1-245 G2-344:8 G1-304 G1-414 G1-433 G1-251 G1-410 G1-306 K-405 G1-412 G1-431 G1-294:20 G1-411 K-399 G1-252 G1-429 G1-413 K-413 G2-248:20 K-398 K-296 K-295 K-406 K-407 K-285';
const CLOSE = 'G1-416 G1-417 K-396 G1-418 G1-415 G1-419 K-401 K-405 G1-414 K-402 K-399 K-403 G1-412 K-404 G1-413 K-413 G2-390 G2-391 K-502 K-406 K-407 G1-409 G1-410 G1-411 G2-319:6 G1-433 K-296 K-295 K-285 K-398 G1-431';
const POOL = {
  science: { morning: MORN,
    science: 'G2-698:3 G2-600:4:12 G2-600:33 G2-380:4 G2-363:6 G2-123:7 G2-803:8 G2-018:10 G2-064:11 G2-065:11 G2-067:12 G2-368:14 G2-800:17 G2-902:21 G2-071:25 G2-746:27 G2-115:29 G2-694:30 G2-199:32 G2-601:35 G2-028:33 G2-370:33 G2-753:34 G2-885:40 '
      + 'G1-754:1:10 G1-202:1:14 G1-201:1:16 G1-640:1:16 G1-376:1:12 G1-751:1:12 G1-065:1:12 G1-207:1:10 G1-377:1:5 G1-404:1:20 G1-898 G1-772:14:28 G1-636:14:30 G1-637:14:30 G1-162:14:30 G1-378:14:30',
    logic: 'G2-698:4 G2-067:13 G2-018:11 G2-369:31 G2-371:31 G2-833:32 G2-753:34 G2-746:28 G1-201:1:16 G1-640:1:16 G1-065:1:16 G1-898:1:26 G1-012:1:26 G1-013:1:26 G1-204:1:28 G1-772:14:28 G1-636:14:30 G1-637:14:30 G1-162:14:30 G1-404:1:20 G1-771:1:14 G1-014 G1-042:16:28 G1-358:1:14 G1-378:14:30',
    reading: 'G2-123:8 G2-803:9 G2-800:18 G2-115:30 G2-694:31 G2-199:32 G2-028:33 G2-370:33 G2-902:22 G2-071:26 G2-601:36 G2-885:40 G2-064:12 G2-065:12 G1-363:2:12',
    closing: CLOSE },
  social: { morning: MORN,
    social: 'G2-747:3:32 G2-748:4:28 G2-361:6 G2-117:6 G2-680:7:30 G2-362:11:26 G2-139:12 G2-033:13 G2-830:13 G2-754:14 G2-625:11 G2-676:31 G2-677:31 G1-667:33 G2-627:33 G2-757:34 G2-199:32 G2-028:33 G2-370:33 G2-753:34 G2-369:31 G2-371:31 '
      + 'G1-653:1:16 G1-654:1:24 G1-959:1:30 G1-855:1:30 G1-661:1:34 G1-379:1:28 G1-177:4:30 G1-658:1:26 G1-022:1:28 G1-656:2:28 G1-385:2:12 G1-758:9:28 G1-766:10:34',
    logic: 'G1-141:1:14 G1-143:1:16 G1-146:1:18 G2-237:27 G2-238:27 G2-362:12:26 G2-361:7:32 G2-754:15 G2-833:32 G2-369:32 G2-371:32 G1-021:1:26 G1-379:1:28 G1-758:9:28 G1-658:2:28 G1-656:2:28 G1-385:2:14 G2-627:34 G1-177:4:30',
    reading: 'G1-307 G1-336 G1-373 G1-338 G1-367 G1-242:1:16 G1-337 G1-335 G1-396 G1-395 G1-305 G1-327 G1-342:1:12 G1-350:1:14 G2-747:4 G2-139:13 G2-033:14 G2-676:32 G2-757:35 G2-677:32',
    closing: CLOSE },
};
const pointOf = (P, t) => { const p = P.find((x) => /^2:/.test(x.id) && x.types.includes(t)) || P.find((x) => /^1:/.test(x.id) && x.types.includes(t)) || P.find((x) => /^K:/.test(x.id) && x.types.includes(t)) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
// the title of these pages names the picture they show: only pages with a title of their own
const PIN = { 'G2-390': 'g2390', 'G2-391': 'g2391', 'G1-429': 'g1429', 'G1-431': 'g1431', 'G1-433': 'g1433', 'G1-416': '.', 'G1-417': '.', 'G1-418': '.', 'G1-419': '.', 'K-396': '.', 'K-401': '.', 'K-402': '.', 'K-403': '.', 'K-404': '.' };
/** the pool with the points of the graph under `root` */
const pool = (POOL1, P) => Object.fromEntries(Object.entries(POOL1).map(([k, v]) => [k, v.split(' ').map((x) => { const [t, a, b] = x.split(':'); return pointOf(P, t) + ' ' + t + (a ? ' from' + a : '') + (b ? ' to' + b : '') + (PIN[t] ? ' pg:' + PIN[t] : ''); }).join('; ')]));
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd(), P = pts(ROOT);
module.exports = { science: pool(POOL.science, P), social: pool(POOL.social, P) };
Object.defineProperty(module.exports, 'pointOf', { value: (t) => pointOf(P, t), enumerable: false });
