/** Italian substitute lessons (lezioni di supplenza), scienze (with technology, body and health) and storia, geografia and educazione civica, classe terza (it-units-world-3, 2027-01-01). Two sheets for
 *  everyone and two spare sheets a week. A sheet on something of the classe terza comes only in a week AFTER its unit (calendar in place.js: science materia 4, acqua 8, terra 11, corpo 15, forze 18, energia 22, piante 25,
 *  animali 29, cielo 31; social fonti 3, preistoria 8, diritti 12, civilta 16, carte 20, italia 25, stato 29, lavoro 31); before that the sheets go over the classe seconda, with copies nobody has had.
 *  Left out, with the reason: an experiment the class does (G3-400 G3-585), the type of the screen and the keyboard (G3-129), a place, a feast or a plan of the class's own (G3-201 G3-207 G3-228 G3-623: the unit also ends with the year),
 *  how trips to school are made (G3-430), fire, bicycle and first aid, which the class teacher leads, and earthquake (G2-619). */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
// type:first week:last week
const MAIN = {
  "science": "G2-742:1:9 G2-690:1:5 G2-691:1:5 G2-746:1:14 G2-584:1:7 G2-585:1:7 G2-348:1:9 G2-073:1:14 G2-696:1:16 G2-600:1:16 G2-698:1:20 G2-857:1:12 G2-693:1:9 G2-694:1:8 G2-601:1:20 G2-067:1:12 G3-719:5 G3-024:5 G3-124:5 G3-255:6 G3-025:6 G3-385:9 G3-864:9 G3-067:9 G3-886:9 G3-904:10 G3-166:10 G3-121:12 G3-164:12 G3-600:12 G3-922:12 G3-049:13 G3-215:16 G3-023:16 G3-217:16 G3-216:17 G3-722:19 G3-583:19 G3-256:19 G3-203:19 G3-723:23 G3-725:23 G3-428:23 G3-222:23 G3-392:26 G3-126:26 G3-127:26 G3-213:27 G3-924:30 G3-713:30 G3-119:30 G3-393:30 G3-225:30 G3-928:31 G3-082:32 G3-220:32 G3-916:32 G3-395:32 G3-394:32",
  "social": "G2-615:1:12 G2-757:1:12 G2-284:1:14 G2-369:1:14 G2-371:1:18 G2-618:1:14 G2-830:1:9 G2-912:1:3 G2-754:1:9 G2-288:1:14 G2-822:1:14 G2-089:1:12 G2-624:1:5 G2-886:1:14 G2-083:1:14 G2-835:1:14 G2-123:1:9 G2-033:1:9 G2-617:1:14 G3-417:4 G3-735:4 G3-861:5 G3-733:4 G3-232:5 G3-230:9 G3-231:9 G3-233:9 G3-131:10 G3-734:10 G3-132:9 G3-188:10 G3-068:9 G3-708:13 G3-079:13 G3-257:17 G3-258:17 G3-259:17 G3-270:18 G3-736:17 G3-418:18 G3-888:21 G3-729:21 G3-616:21 G3-432:22 G3-396:21 G3-271:26 G3-042:26 G3-414:26 G3-272:26 G3-133:27 G3-866:27 G3-150:27 G3-205:26 G3-415:30 G3-709:30 G3-037:30 G3-621:30 G3-273:31 G3-073:31 G2-423:31 G3-427:32 G3-716:32 G3-429:32 G2-424:33"
};
const POOL = {
  science: { morning: 'G2-076 G2-283 G2-081 G2-364 G2-017 G2-066 G2-596 G2-018 G2-136 G2-900 G2-902:1:9 G2-743 G2-072 G2-368 G2-903 G2-380 G2-382 G3-600:13 G3-395:32 G3-392:27 G3-164:13 G3-256:20', science: MAIN.science, logic: MAIN.science, closing: 'G1-364 G1-628 G1-626 G1-630 G1-072 G1-202 G1-357 G1-356 G1-201 G1-765:24 G1-768 G1-957:12:24 G1-376 G1-754 G1-638 G1-898 G1-378 G2-601:21 G2-742:10 G2-857:13 G2-067:13 G2-585:8 G2-348:10' },
  social: { morning: 'G2-505 G2-695 G2-679 G2-833 G2-747 G2-034 G2-096 G2-753 G2-911 G2-625 G2-139 G2-614 G2-362 G2-422 G2-901 G1-379 G1-529 G3-733:5 G3-616:22 G3-888:22 G3-271:27', social: MAIN.social, logic: MAIN.social, closing: 'G2-910:10:22 G2-420 G2-301 G2-421 G2-092 G1-028 G1-029 G1-660 G1-777 G1-778 G1-654 G1-021 G1-959 G1-528 G1-958 G1-756 G2-089:13 G2-284:15 G2-618:15 G2-835:15 G2-083:15 G2-288:15 G1-196' },
};
/** the three lessons for any day of a third of the year: autumn with the classe seconda, winter with the units of autumn, spring with those of winter */
const ANY = {
  "science": {
   "early": "G2-380 G2-348 G2-698 G1-202",
   "middle": "G2-076 G3-719 G3-215 G1-628",
   "late": "G2-072 G3-725 G3-428 G1-630"
  },
  "social": {
   "early": "G2-625 G2-284 G2-123 G1-959",
   "middle": "G2-034 G3-735 G3-734 G2-301",
   "late": "G2-901 G3-888 G3-271 G2-421"
  }
};
const pointOf = (P, t) => { const p = ['3:', '2:', '1:', 'K:'].map((c) => P.find((x) => x.id.startsWith(c) && x.types.includes(t))).find(Boolean) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd(), P = pts(ROOT);
const pool = (s) => Object.fromEntries(Object.entries(POOL[s]).map(([k, v]) => [k, v.split(' ').filter((x) => P.some((y) => y.types.includes(x.split(':')[0]))).map((x) => { const [t, a, b] = x.split(':'); return pointOf(P, t) + ' ' + t + (a ? ' from' + a : '') + (b ? ' to' + b : ''); }).join('; ')]));
const LESSONS = Object.fromEntries(Object.entries(ANY).map(([s, o]) => [s, Object.fromEntries(Object.entries(o).map(([w, v]) => [w, v.split(' ').map((t, i) => [['morning', s, 'logic', 'closing'][i], [10, 15, 10, 10][i], pointOf(P, t), t])]))]));
module.exports = { science: pool('science'), social: pool('social') };
Object.defineProperties(module.exports, Object.fromEntries(Object.entries({ LESSONS }).map(([k, value]) => [k, { value, enumerable: false }])));   // the engine reads every own key as a subject
