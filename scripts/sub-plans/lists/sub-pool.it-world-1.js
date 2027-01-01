/** Italian substitute lessons (lezioni di supplenza), scienze (with technology, body and health) and storia e geografia (with educazione civica), classe prima (it-units-world-1, 2027-01-01): the worksheet types of each part of
 *  the hour and the first (and last) week they may come. A sheet of the year comes only in a week AFTER its unit (calendar in place.js); until the first units are over the sheets are those the class knows from the last year of the
 *  scuola dell'infanzia, pictures only. The beginning and the end are talk and play and have a spare sheet.
 *  Left out, with the reason: what the class does outside or with water, soil, glue and strings (G1-011 G1-971 G1-399 G1-642 G1-190 G1-628 G2-076 G1-874), the class plant and the pets somebody has (G1-761), mushrooms (G1-769), what belongs
 *  to the children's own adults and bodies (medicines G1-841, allergies G1-834, own meals and days G1-954 G1-067 G1-755 G1-404 G1-405, smoke and 112 G1-650, fears and quarrels G1-835 G1-836 G1-838, limits G1-651 G1-953), family and its
 *  ages (G1-756 G1-385 G1-386 G1-387 G1-657 G1-774), faith and feasts (G1-766 G1-775 G1-776 G2-910 G1-023 G1-981), wars of the old tales (G1-193 G1-194 G1-195), the class council and rights (G1-773 G1-043), a place dear to somebody (G1-029). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
// type:first week:last week
const POOL = {
  science: {
    morning: 'K-097 K-215 K-748 K-322 K-205 K-101:5:30 K-962:4 K-963:9:22 K-041:1:10 K-202:1:12 K-211:10:24 K-207:3:30 K-690:8 K-214:1:20 K-694:6:26 K-054:10:26 K-972:20 G1-162:18 G1-204:15 G1-013:16 G1-957:19:28 G1-358:11 G1-357:12 G1-205:28 G1-634:24 G1-378:23 G1-363:20 G1-765:30 G1-752:33',
    science: 'K-745:1:3 K-964:1:5 K-204:1:5 K-202:1:4 K-209:3:6 G1-754:5 G1-764:5:24 G1-772:5 G1-952:5:24 G1-065:9 G1-358:9 G1-357:9 G1-189:9 G1-898:14 G1-077:14 G1-204:14 G1-013:14 G1-364:14 G1-637:18 G1-073:18 G1-957:18:28 G1-363:18 G1-162:18 G1-630:22 G1-378:22 G1-634:22 G1-626:22 G2-689:22 G1-072:26 G1-205:26 G1-201:26 G1-202:26 G1-206:26 G1-638:26 G1-768:26 G1-376:30 G1-377:30 G1-955:30 G1-765:30 G1-207:33 G1-752:33',
    logic: 'K-205:1:12 K-748:1:14 K-215:1:14 K-097:1:14 K-322:2:20 K-003:1:8 K-204:1:10 K-208:3:16 K-099:5:18 K-690:6:20 K-211:10:24 G1-189:10 G1-772:7 G1-754:7 G1-065:11 G1-077:15 G1-898:16 G1-013:15 G1-364:16 G1-637:19 G1-073:19 G1-363:20 G1-162:20 G1-378:23 G1-634:23 G1-626:23 G2-689:23 G1-630:23 G1-638:27 G1-768:27 G1-202:27 G1-072:27 G1-377:31 G1-376:31 G1-955:31',
    closing: 'K-413 K-418 K-419 K-420 K-421 K-422 K-426 K-432 K-973:20 K-967:22 K-703:24 K-745:4:12 K-991 K-987 K-099:8 K-096:9 K-704:28 K-208:10 K-206 G1-207:33',
  },
  social: {
    morning: 'K-105 K-173 K-377 K-779 K-961:5 K-969 K-206:1:20 K-210 K-976 K-089 K-072:4 K-817:12 K-981:1:8 K-305 K-852 K-816:24 K-982:24 G1-653:7 G1-081:8 G1-191:12 G1-777:15 G1-759:16 G1-192:20 G1-658:24 G1-022:24 G1-778:27 G1-196:32',
    social: 'K-981:1:4 K-961:1:5 K-210:1:5 K-105:1:5 K-089:1:4 G1-852:5 G1-084:5 G1-653:5 G1-081:5 G1-654:5 G1-092:9 G1-091:9 G1-085:9 G1-090:9 G1-191:9 G1-777:12 G1-759:12 G1-758:12 G1-192:17 G1-658:21 G1-022:21 G1-847:21 G1-778:25 G1-959:25 G1-679:25 G1-655:25 G1-379:25 G1-661:25 G1-196:30 G1-854:30 G1-660:30 G1-028:30 G1-098:30 G1-089:30 G1-021:33',
    logic: 'K-377:1:10 K-779:1:10 K-969:1:12 K-976:1:12 K-173:1:12 K-183:3:12 K-210:5:16 K-072:3:12 G1-852:7 G1-084:7 G1-654:7 G1-081:7 G1-191:10 G1-085:10 G1-091:10 G1-090:10 G1-092:10 G1-777:13 G1-759:13 G1-758:13 G1-192:18 G1-658:22 G1-022:22 G1-847:22 G1-778:26 G1-959:26 G2-679:26 G1-379:26 G1-661:26 G1-655:26 G1-854:31 G1-660:31 G1-098:31 G1-028:31',
    closing: 'K-770 K-986 K-997 K-716:9 K-723:13 K-213 K-885 K-956:10 K-786 K-103 K-212 K-301 K-206 K-095:10 K-803:13 K-413 K-418 K-419 K-420 K-421 K-422 K-426 K-432 G1-021:33 K-369:12',
  },
};
POOL.social.social = POOL.social.social.replace('G1-679', 'G2-679');
const pointOf = (P, t) => { const p = P.find((x) => /^1:/.test(x.id) && x.types.includes(t)) || P.find((x) => /^K:/.test(x.id) && x.types.includes(t)) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd(), P = pts(ROOT);
const pool = (s) => Object.fromEntries(Object.entries(POOL[s]).map(([k, v]) => [k, v.split(' ').map((x) => { const [t, a, b] = x.split(':'); return pointOf(P, t) + ' ' + t + (a ? ' from' + a : '') + (b ? ' to' + b : ''); }).join('; ')]));
module.exports = { science: pool('science'), social: pool('social') };
Object.defineProperty(module.exports, 'pointOf', { value: (t) => pointOf(P, t) });   // the engine reads every own key as a subject
