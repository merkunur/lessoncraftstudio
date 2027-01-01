/** Italian substitute lessons (lezioni di supplenza), scienze (with technology, body and health) and storia e geografia (with educazione civica), classe seconda (it-units-world-2, 2027-01-01). Two sheets for
 *  everyone and two spare sheets a week. A sheet on something of the classe seconda comes only in a week AFTER its unit (calendar in place.js: science autunno 5, corpo 10, acqua 14, aria-cielo 18, costruire 22, energia 25, piante 29,
 *  animali 32; social classe 4, carte 10, tempo 14, una-volta 17, sicurezza 22, italia 27, lavoro 30); before that the sheets practise the classe prima, with copies nobody has had.
 *  Left out, with the reason: what the class does with water, ice, soil or a build of its own (G2-682 G2-745 G2-595 G2-383 G2-700 G2-701 G2-702), what happens at home (G2-379 G2-019 G2-063 G2-803 and vaccines G2-800), feelings, quarrels, limits and help
 *  (G2-809 G2-082 G2-810 G2-817 G2-813 G2-815 G2-816 G2-748), fire, smoke, earthquake and the call to 112 (G2-684 G2-685 G2-686 G2-619), war and resistance (G2-418 G2-419), the pieve (G2-752), a memory or a map of one's own (G2-417 G2-034 G2-625),
 *  ticks and deep water (G2-802 G2-118), and the units that end with the year. */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
// type:first week:last week
const MAIN = {
  science: 'G1-072:1:9 G1-205:1:10 G1-952:1:9 G1-630:1:12 G1-638:1:12 G1-378:1:14 G1-764:1:8 G1-626:1:14 G1-202:1:9 G2-689:1:14 G1-898:1:8 G1-957:12:20 G2-600:6:20 G2-017:6:20 G2-742:6:20 G2-023:6 G2-283:6 G2-018:11 G2-884:11 G2-064:11 G2-690:15 G1-074:15 G2-744:15 G2-596:15 G2-691:15 G2-071:19 G2-902:19 G2-368:19 G2-136:19 G2-900:19 G2-584:23 G2-746:23 G2-585:23 G2-699:23 G2-073:26 G2-072:26 G2-123:26 G2-694:26 G2-348:26 G2-693:26 G2-743:30 G2-601:30 G2-903:30 G2-696:30 G2-857:33 G2-698:33 G2-067:33 G2-380:33',
  social: 'G1-959:1:10 G1-379:1:14 G2-679:1:12 G1-847:1:10 G1-855:1:14 G1-660:1:14 G1-778:1:12 G1-658:1:14 G1-196:1:14 G1-022:1:14 G1-028:1:14 G2-747:5 G2-614:5 G2-833:11 G2-369:11 G2-371:11 G2-618:11 G2-753:11 G2-284:11 G2-096:11 G2-886:11 G2-911:15 G2-912:15 G2-092:15 G2-624:15 G2-139:18 G2-830:18 G2-901:18 G2-754:18 G2-033:18 G2-680:23 G2-361:23 G2-288:28 G2-083:28 G2-089:28 G2-822:31 G2-835:31 G2-617:31 G2-677:31 G2-615:31' };
const POOL = {
  science: { morning: 'G1-201 G1-206 G1-899 G1-751 G1-357 G1-875 G1-356 G1-358 G1-363 G1-629 G2-900:20 G2-696:30 G2-067:33', science: MAIN.science, logic: MAIN.science, closing: 'G1-190 K-704:28 G1-285 G1-294 G2-314:16 G2-389:12 G1-364 G1-013 G1-634 G1-204 G1-628 G1-073 G1-765:24 G1-955:24 G1-768 G1-752' },
  social: { morning: 'G1-667 G1-098 G1-854 G1-528 G1-529 G2-505 G2-370:12 G1-089 G2-695 G1-043', social: MAIN.social, logic: MAIN.social, closing: 'K-044 G2-964 G1-918 G1-661 G1-756 G1-655 G1-021 G1-778:14 G1-196:15 G1-028:15 G1-959:11 G1-855:13 G1-847:12 G1-658:15 G1-660:13 G1-022:13 G1-379:16 G2-371:24 G2-361:24 G2-618:24 G2-680:24' },
};
/** the three lessons for any day of a third of the year: autumn with the classe prima, winter with the units of autumn, spring with those of winter */
const ANY = {
  science: { early: 'G1-358 G1-898 G1-952 G1-190', middle: 'G1-363 G2-283 G2-884 G1-628', late: 'G1-629 G2-744 G2-902 G1-955' },
  social: { early: 'G1-854 G2-679 G1-855 G1-655', middle: 'G2-505 G2-747 G2-833 G1-661', late: 'G2-370 G2-139 G2-096 G1-778' },
};
const pointOf = (P, t) => { const p = ['2:', '1:', 'K:'].map((c) => P.find((x) => x.id.startsWith(c) && x.types.includes(t))).find(Boolean) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
const HERE = require('path').join(__dirname, '../../..'), ROOT = require('fs').existsSync(HERE + '/frontend/content/teaching-graph/points.json') ? HERE : process.cwd(), P = pts(ROOT);
const pool = (s) => Object.fromEntries(Object.entries(POOL[s]).map(([k, v]) => [k, v.split(' ').filter((x) => P.some((y) => y.types.includes(x.split(':')[0]))).map((x) => { const [t, a, b] = x.split(':'); return pointOf(P, t) + ' ' + t + (a ? ' from' + a : '') + (b ? ' to' + b : ''); }).join('; ')]));
const LESSONS = Object.fromEntries(Object.entries(ANY).map(([s, o]) => [s, Object.fromEntries(Object.entries(o).map(([w, v]) => [w, v.split(' ').map((t, i) => [['morning', s, 'logic', 'closing'][i], [10, 15, 10, 10][i], pointOf(P, t), t])]))]));
module.exports = { science: pool('science'), social: pool('social') };
Object.defineProperties(module.exports, Object.fromEntries(Object.entries({ LESSONS }).map(([k, value]) => [k, { value, enumerable: false }])));   // the engine reads every own key as a subject
