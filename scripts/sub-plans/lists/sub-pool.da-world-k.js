/** Danish substitute lessons (vikartimer), natur and fællesskab og hverdag, børnehaveklassen (da-units-world-k, 2026-12-29). Every week names its own sheets: the spare one of the circle, the two sheets for everyone,
 *  the spare one of the end (type numbers, all K-). A sheet comes only after the lesson of its point, sheets of a season in their season; laid by a small search (no point two weeks running in a subject, no
 *  family twice in a lesson, no sheet twice in a week of the class, dansk and matematik included). Copies that no lesson hands out. Left out, with the reason:
 *  water, ice, building, measuring, tasting, going out (K-159 747 689 974 055 697 099 703 998 702 376); what belongs to the class's own adult: allergies, food at home, sleep, the body's limits, trusted
 *  adults, strong feelings, quarrels, bullying, the net, 112 and first aid, the own address (K-802 203 706 172 710 707 319 331 332 333 334 335 301 708 873 808 854 970 200 983 977);
 *  mushrooms (K-145: a stranger cannot be sure); the own family and every faith or feast of a faith (K-370 375 714 978 216 785 790 791 965 103); the farewell of the year (K-589 590 705); choosing what
 *  one likes best, answered one by one (K-605 142 179); and every page a child would have to read or write words on (K-354 372 404 401). */
'use strict';
const fs = require('fs'), path = require('path');
const table = (s) => s.split('\n').map((l) => { const [w, ...t] = l.split(' '); return [w, t.map((x) => 'K-' + x)]; });
// week or time of year: circle (spare), first sheet, second sheet, end (spare)
const WEEKS = {
  science: table(`1 405 214 069 395
2 396 964 750 036
3 408 094 209 812
4 036 964 312 922
5 405 094 969 027
6 812 312 214 887
7 418 969 745 373
8 405 340 094 807
9 424 746 962 443
10 369 207 963 871
11 418 745 962 725
12 076 338 380 373
13 430 355 968 212
14 369 901 207 076
15 424 968 355 212
16 075 097 208 380
17 426 898 997 786
18 803 746 967 721
19 430 208 997 786
20 746 963 898 969
21 432 211 690 021
22 285 688 097 336
23 237 896 694 021
24 432 967 355 178
25 285 897 896 237
26 244 694 076 320
27 021 366 897 296
28 427 690 214 237
29 285 976 151 021
30 430 141 975 336
31 237 778 151 976
32 386 366 471 336
33 237 972 158 213
34 245 357 723 320
35 237 996 206 716
36 244 973 972 377
37 996 971 177 320
38 237 829 366 870
39 320 201 205 377
40 386 146 973 870
early 248 322 901 027
middle 422 357 688 336
late 430 146 971 177`),
  social: table(`1 399 750 964 396
2 408 922 712 209
3 397 750 214 312
4 396 812 725 209
5 214 887 709 807
6 027 922 871 745
7 405 887 725 420
8 027 373 871 962
9 385 559 712 322
10 405 804 373 027
11 236 803 709 207
12 075 369 804 355
13 426 887 721 380
14 075 212 751 322
15 426 803 709 963
16 057 966 721 076
17 428 751 804 208
18 322 966 786 154
19 423 751 559 968
20 211 966 097 690
21 424 901 997 285
22 320 156 967 021
23 386 178 688 211
24 237 156 694 296
25 387 178 898 320
26 296 897 896 021
27 422 807 141 237
28 285 156 976 336
29 421 975 141 237
30 320 778 151 296
31 425 471 716 357
32 237 105 975 778
33 387 471 716 366
34 105 213 158 296
35 419 777 723 320
36 025 206 888 366
37 423 213 723 237
38 320 377 777 201
39 431 206 972 996
40 237 777 888 158
early 424 559 369 080
middle 385 712 357 336
late 105 888 377 387`),
};
// the title of these pages names the picture they show: the lesson hands out only pages with a title of their own
const PIN = { 'K-397': 'k397', 'K-396': 'k396', 'K-395': 'k395', 'science 34 K-320': 'ordenstal-forar-k320-89$' };   // the last one: May gets the row of spring
const pinOf = (s, w, t) => PIN[s + ' ' + w + ' ' + t] || PIN[t];
const HERE = path.join(__dirname, '../../..'), GRAPH = '/frontend/content/teaching-graph/points.json', ROOT = fs.existsSync(HERE + GRAPH) ? HERE : process.cwd();
const P = JSON.parse(fs.readFileSync(ROOT + GRAPH, 'utf8')).points;
const pointOf = (t) => { const p = P.find((x) => /^K:/.test(x.id) && x.types.includes(t)) || P.find((x) => x.types.includes(t)); if (!p) throw new Error('no point has ' + t); return p.id; };
const isWeek = (w) => /^\d+$/.test(w), KEYS = (s) => ['morning', s, 'logic', 'closing'], MIN = [10, 15, 10, 10];
const pool = (s) => Object.fromEntries(KEYS(s).map((k, i) => [k, WEEKS[s].filter(([w]) => isWeek(w)).map(([w, t]) => pointOf(t[i]) + ' ' + t[i] + ' from' + w + ' to' + w + (pinOf(s, w, t[i]) ? ' pg:' + pinOf(s, w, t[i]) : '')).join('; ')]));
const lessons = (s) => Object.fromEntries(WEEKS[s].filter(([w]) => !isWeek(w)).map(([w, t]) => [w, KEYS(s).map((k, i) => [k, MIN[i], pointOf(t[i]), t[i]])]));
module.exports = { science: pool('science'), social: pool('social') };
const hidden = (k, value) => Object.defineProperty(module.exports, k, { value });   // the engine reads every own key as a subject
hidden('WEEKS', WEEKS); hidden('pointOf', pointOf); hidden('LESSONS', { science: lessons('science'), social: lessons('social') });
/** the packs of these subjects in which a type stands */
hidden('packs', (type) => ['science', 'social'].flatMap((s) => WEEKS[s].filter(([, t]) => t.includes(type)).map(([w]) => ({ science: 'danat0-', social: 'dasam0-' }[s] + (isWeek(w) ? 'skoleuge-' + w : w)))));
