/** Italian substitute lessons (attività di supplenza), la conoscenza del mondo e il sé e l’altro, 5 anni (it-units-world-k, 2027-01-01). Every week names its own sheets: the spare one of the circle, the two sheets for everyone, the
 *  spare one of the end (type numbers, all K-). A sheet comes only after the unit of its point (calendar in place.js), sheets of a season in their season; what needs no unit (natural and made by hand, farm and wood, what flies, seen
 *  from above, near and far, mending, setting a table) may come at any time. Laid by a small search: no point two weeks running in a subject, no sheet twice in a week of the sezione, i discorsi e le parole and numeri included.
 *  Left out, with the reason: what belongs to the children's own adults (the body's limits K-710, secrets K-707, 112 K-970, harmful things K-806, the address K-983, the way to school K-977, allergies K-802, screens that frighten K-854,
 *  strong feelings K-331 332 333 334 335 708 872 219, words that hurt K-709, quarrels K-873), the family and its feasts (K-370 375 714 978 965 815), big questions (K-790), food called healthy or not (K-203), mushrooms (K-145), sun and sea
 *  (K-159), going out and sheets of several days (K-998 098 688), water, ice, paint and experiments (K-045 051 055 697 700 747 771 798 897 026), the farewell (K-589 590 705 785), a choice asked one by one (K-100 605), reading and writing (K-344 354 356 361 404), the ages of life (K-471: someone may have lost a grandparent). Sheets that ask for written numbers (K-807 870 962 968 157) from week 16 on, when the numbers have been met. */
'use strict';
const fs = require('fs'), path = require('path');
const table = (s) => s.split('\n').map((l) => { const [w, ...t] = l.split(' '); return [w, t.map((x) => 'K-' + x)]; });
// week or time of year: circle (spare), first sheet, second sheet, end (spare)
const WEEKS = {
  science: table(`1 206 797 997 149
2 984 745 991 105
3 405 054 147 155
4 305 041 003 770
5 408 202 099 377
6 779 964 215 984
7 989 963 994 147
8 413 322 214 101
9 150 355 099 155
10 989 096 202 089
11 101 001 963 779
12 150 322 964 105
13 990 380 355 206
14 419 096 054 155
15 408 001 963 210
16 418 962 968 157
17 992 207 690 853
18 422 211 215 749
19 157 355 380 377
20 420 968 962 041
21 405 690 003 305
22 432 322 211 105
23 997 694 099 976
24 422 748 207 991
25 816 096 994 038
26 995 967 054 982
27 885 208 097 420
28 723 703 215 038
29 158 001 968 419
30 956 967 962 097
31 972 996 204 205
32 422 973 703 749
33 956 208 322 377
34 420 690 209 205
early 770 215 041 155
middle 105 355 214 421
late 147 202 991 418`),
  social: table(`1 749 103 183 976
2 779 969 377 987
3 413 852 089 210
4 149 183 749 997
5 206 981 103 987
6 105 871 976 089
7 305 960 852 991
8 210 716 969 770
9 405 961 749 183
10 149 981 871 997
11 305 960 377 147
12 976 716 987 745
13 853 301 961 770
14 426 981 852 989
15 150 871 960 991
16 432 870 807 990
17 183 095 969 101
18 413 072 301 421
19 779 716 103 990
20 426 807 089 214
21 147 803 369 964
22 419 095 987 989
23 853 072 206 157
24 421 870 807 183
25 995 173 852 210
26 966 213 369 418
27 694 803 095 816
28 426 301 969 173
29 723 786 212 748
30 432 817 213 982
31 966 369 870 885
32 421 084 784 158
33 405 791 103 779
34 418 212 786 723
early 155 210 969 770
middle 089 961 103 377
late 987 072 305 420`),
};
const PIN = {};   // no sheet of these lessons carries the name of its picture in the title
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
hidden('packs', (type) => ['science', 'social'].flatMap((s) => WEEKS[s].filter(([, t]) => t.includes(type)).map(([w]) => ({ science: 'itscik-', social: 'itstok-' }[s] + (isWeek(w) ? 'settimana-' + w : w)))));
