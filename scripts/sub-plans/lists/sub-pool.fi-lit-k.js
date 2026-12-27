/** Sijaistuokiot, kieli, esiopetus (fi-units-lit-k, 2026-12-27): the block for POOLS.K.literacy of lists/fi-weeks-pools.js, and LESSONS.K.literacy of
 *  fi-lessons.js. Every week names its own two sheets for everyone and its two spare sheets (from = to); a sheet comes only after the lesson of its
 *  point (calendar of fi-units-lit-k). Two sheets, the rest is talk, play and a book. Copies that no lesson hands out (fresh-copies.json).
 *  Left out, with the reason: scissors and cards (K-537, K-347, K-350, K-228, K-541), the child's own name, family or languages (K-736, K-323,
 *  K-342, K-345, K-906), what a child tells an adult one by one (K-907, K-922, K-929, K-931, K-737, K-920), messages somebody waits for (K-879,
 *  K-880, K-883), ways of speaking (K-856: an adult the children know), kindness between two children and pictures of others (K-081, K-740),
 *  long books of the group (K-743, K-943, K-832, K-919), and every page a child would have to read. */
'use strict';
const pts = (root) => JSON.parse(require('fs').readFileSync(root + '/frontend/content/teaching-graph/points.json', 'utf8')).points;
const KIND = { phonics: 'K-903 K-914 K-187 K-232 K-910 K-911 K-904 K-915 K-912 K-233 K-535 K-908', writing: 'K-387 K-422 K-385 K-423 K-245 K-431 K-421 K-424 K-246 K-386 K-933 K-857', logic: 'K-406 K-286' };
const kind = (t) => Object.keys(KIND).find((k) => KIND[k].split(' ').includes(t)) || 'reading';
// week, the sheet of the first quarter of an hour, the sheet after half a minute of movement
const T = `1 K-903 K-406
2 K-924 K-286
3 K-930 K-933
4 K-735 K-387
5 K-928 K-903
6 K-232 K-930
7 K-187 K-387
8 K-914 K-924
9 K-910 K-422
10 K-232 K-735
11 K-233 K-385
12 K-904 K-928
13 K-915 K-424
14 K-940 K-914
15 K-941 K-245
16 K-912 K-939
17 K-742 K-233
18 K-926 K-421
19 K-942 K-911
20 K-909 K-187
21 K-199 K-904
22 K-875 K-431
23 K-915 K-935
24 K-944 K-246
25 K-941 K-910
26 K-934 K-233
27 K-936 K-908
28 K-926 K-424
29 K-905 K-535
30 K-940 K-911
31 K-932 K-910
32 K-739 K-914
33 K-945 K-908
34 K-738 K-857
35 K-948 K-912
36 K-946 K-232
37 K-086 K-535
38 K-909 K-187`.split('\n').map((l) => l.trim().split(' '));
/** the spare sheet of the circle and of the end, week by week. The three subjects of esiopetus share the copies of a school year, so these take almost only sheets that
 *  matematiikka and ympäristö / minä ja yhteisö do not use: step-by-step drawing, looking closely and pencil lines for the circle; for the end a sheet of a language
 *  lesson that is over (another copy than the lesson's). Before changing one: logs of clash-all.js and a build with the other two subjects in place. */
const SPARE = `K-402 K-039; K-386 K-399; K-396 K-405; K-399 K-044; K-401 K-413; K-397 K-933; K-396 K-242; K-397 K-928; K-402 K-405; K-397 K-930; K-396 K-413; K-044 K-924; K-401 K-933; K-397 K-944; K-396 K-911; K-397 K-915; K-402 K-944; K-285 K-940; K-396 K-939; K-422 K-742; K-401 K-285; K-044 K-939; K-396 K-942; K-285 K-909; K-402 K-875; K-245 K-935; K-396 K-199; K-397 K-412; K-401 K-285; K-424 K-936; K-396 K-942; K-422 K-934; K-402 K-412; K-431 K-535; K-396 K-935; K-421 K-945; K-401 K-412; K-246 K-948`.split('; ').map((x) => x.split(' '));
// the title of these pages names the animal or the picture they show: the block hands out only pages with a title of their own
const PIN = { 'K-396': 'k396', 'K-401': 'k401', 'K-402': 'k402', 'K-397': 'k397' };
/** the pool with the points of the graph under `root` */
const pool = (root = '.') => { const P = pts(root), point = (t) => { const p = P.find((x) => /^K:/.test(x.id) && x.types.includes(t)) || P.find((x) => x.types.includes(t));   // K-857 belongs to a point of 1. luokka that a unit of esiopetus teaches
  if (!p) throw new Error('no point has ' + t); return p.id; };
  const out = { morning: [], phonics: [], reading: [], writing: [], logic: [], closing: [] }, at = (t, w) => point(t) + ' ' + t + ' from' + w + ' to' + w + (PIN[t] ? ' pg:' + PIN[t] : '');
  for (const [w, a, b] of T) { if (kind(a) === kind(b)) throw new Error('week ' + w + ' has two sheets of one kind'); out[kind(a)].push(at(a, w)); out[kind(b)].push(at(b, w));
    const [m, c] = SPARE[+w - 1]; out.morning.push(at(m, w)); out.closing.push(at(c, w)); }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.join('; ')])); };
const LESSONS = {
  early: [['morning', 10, 'K:same-different-visual', 'K-039'], ['reading', 15, 'K:talk-rules', 'K-735'], ['writing', 10, 'K:pre-writing-strokes', 'K-387'], ['closing', 10, 'K:mazes', 'K-407']],
  middle: [['morning', 10, 'K:matrix-logic', 'K-068'], ['phonics', 15, 'K:long-and-short-words', 'K-904'], ['reading', 10, 'K:new-word-in-a-story', 'K-926'], ['closing', 10, 'K:spot-the-difference', 'K-399']],
  late: [['morning', 10, 'K:same-different-visual', 'K-039'], ['reading', 15, 'K:retell-beginning-middle-end', 'K-941'], ['phonics', 10, 'K:listening-to-noises', 'K-903'], ['closing', 10, 'K:mazes', 'K-407']],
};
/** the kind of the first sheet of a week: after it the group moves for half a minute (fi-rings-lit-k.js) */
const FIRST = Object.fromEntries(T.map(([w, a]) => [w, kind(a)]).concat(Object.entries(LESSONS).map(([k, v]) => [k, v[1][0]])));
module.exports = { pool, LESSONS, FIRST, T, SPARE };
