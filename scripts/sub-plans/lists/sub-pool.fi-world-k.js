/** Sijaistuokiot, ympäristö ja luonto and minä ja yhteisö, esiopetus (fi-units-world-k, 2026-12-27): the block for POOLS.K.science and .social of
 *  lists/fi-weeks-pools.js and LESSONS.K of fi-lessons.js. Every week names its own sheets: the spare one of the circle, the two sheets for
 *  everyone, the spare one of the end (type numbers, all K-). A sheet comes only after the lesson of its point (calendar of fi-units-world-k),
 *  winter, dark-season and spring sheets in their season; laid by a small search (no point two weeks running, no family twice in a session).
 *  Left out, with the reason: water, ice, melting, tasting, baking, allergies, walks and expeditions (K-159 747 384 974 987 998 802 203 102 101 173 376),
 *  medicine, sharp and hot things, 112, the own address, the body's limits, trusted adults (K-806 902 970 983 710 707), bullying, the net, quarrels and
 *  strong feelings (K-808 854 873 708 301 331 335 319 333), the own family and every faith or feast of a faith (K-714 370 216 978 780 965 791), farewells
 *  to the year (K-589 590 705), real traffic (K-369 374 977), scissors and glue (K-991 151 152 155 240). */
'use strict';
const POINT = Object.fromEntries(`001 K:joints-where-i-bend
054 K:see-through-or-not
094 K:from-the-farm-not-the-factory
096 K:what-my-body-does
097 K:sky-objects
100 K:invent-a-game
103 K:things-for-everyone
105 K:our-place-long-ago
141 K:recycling
143 P:lucia-procession-count
144 P:tree-coming-down
145 P:mushroom-show-an-adult
146 P:bonfire-distance
147 P:flower-wreath-pattern
149 P:my-coat-hook
150 P:bird-table-count
156 P:our-flag
158 P:birds-that-leave
204 K:animal-groups-homes
206 K:transport-flying
208 K:day-night
209 K:animal-groups-homes
211 K:weather-temperature
213 K:community-helpers
214 K:natural-made
236 K:pre-writing-strokes
244 K:pre-writing-strokes
270 K:mazes
271 K:mazes
272 K:mazes
322 K:seasons
366 K:recycling
380 K:hygiene-habits
395 K:spot-the-difference
403 K:how-to-draw
404 K:how-to-draw
418 K:pre-writing-strokes
419 K:pre-writing-strokes
420 K:pre-writing-strokes
425 K:pre-writing-strokes
426 K:pre-writing-strokes
427 K:pre-writing-strokes
428 K:pre-writing-strokes
432 K:pre-writing-strokes
471 K:human-life-cycle
690 K:weather-ready
691 K:animal-food
694 K:push-pull
709 K:kind-words
713 K:take-turns-share
723 K:neighborhood-map
724 K:hot-cold-places
725 K:school-helpers
745 K:autumn-finds-sort
746 K:right-of-public-access
748 K:what-things-are-for
750 K:me-and-a-friend
770 K:turn-a-shape-into-a-picture
778 K:good-for-tomorrow
779 K:food-from-around-the-world
782 K:picture-signs-for-order
786 K:helping-others
803 K:safety-gear
804 K:safe-places-to-play
807 K:making-a-new-friend
812 K:places-on-the-school-map
829 K:observe-rocks
852 K:everyone-learns-their-way
870 K:keep-trying
871 K:put-materials-back
887 K:me-and-a-friend
888 K:pretend-bakery
896 K:scientist-tools
898 K:light-helps-us-see
901 K:germs-spread-vaccines-help
960 K:kita-group-rules
962 K:our-tree-through-the-year
963 K:animals-prepare-for-winter
964 K:harvest-festival
966 K:children-conference
967 K:flashlight-shadows
968 K:tooth-brushing
969 K:shared-meal
971 K:caring-for-animals
972 K:kita-garden
973 K:garden-minibeasts
975 K:electricity-detectives
976 K:repair-not-throw-away
984 P:harvest-table-count
986 P:lantern-patterns
988 P:advent-wreath-count
989 P:boot-pairs
990 P:snow-tracks
992 P:carnival-mask-mirror
994 P:fire-brigade-kit
995 P:easter-egg-patterns
996 P:caterpillar-to-butterfly
997 P:be-seen`.split('\n').map((l) => { const [t, ...p] = l.split(' '); return ['K-' + t, p.join(' ')]; }));
const table = (s) => s.split('\n').map((l) => { const [w, ...t] = l.split(' '); return [w, t.map((x) => 'K-' + x)]; });
// week or time of year: circle (spare), first sheet, second sheet, end (spare)
const WEEKS = {
  science: table(`1 425 746 984 887
2 272 962 770 403
3 750 745 984 420
4 149 145 770 270
5 427 204 691 403
6 782 745 963 149
7 428 691 964 395
8 887 094 746 986
9 271 969 209 418
10 989 962 984 750
11 986 145 898 419
12 150 054 770 403
13 427 208 963 782
14 204 001 691 404
15 428 967 964 988
16 143 096 901 989
17 988 097 094 236
18 143 968 898 986
19 149 322 209 244
20 150 380 969 144
21 420 690 054 404
22 992 990 001 395
23 432 211 096 713
24 782 694 967 989
25 992 896 901 427
26 211 968 997 213
27 995 975 748 236
28 992 141 158 150
29 404 778 208 425
30 322 214 972 995
31 694 366 996 428
32 973 976 380 690
33 244 971 896 403
34 812 829 748 147
35 141 803 973 420
36 404 975 778 804
37 972 971 141 426
38 146 829 996 147
early 432 997 967 097
middle 144 322 158 419
late 419 994 366 803`),
  social: table(`1 403 149 770 428
2 395 960 807 782
3 418 713 745 984
4 887 709 100 746
5 209 807 871 426
6 984 960 963 750
7 145 709 962 420
8 986 871 770 209
9 425 870 969 149
10 395 713 964 782
11 236 105 100 094
12 887 997 209 807
13 989 471 960 418
14 097 709 898 986
15 143 966 786 426
16 988 156 103 150
17 404 852 001 380
18 419 870 105 988
19 901 786 096 211
20 425 471 100 144
21 989 852 968 871
22 236 786 779 992
23 150 213 103 208
24 322 852 779 418
25 990 723 105 158
26 244 213 206 404
27 870 724 966 995
28 426 206 366 992
29 403 724 690 976
30 995 888 103 432
31 748 141 779 214
32 420 723 778 975
33 147 725 972 971
34 419 812 366 829
35 996 725 206 395
36 427 724 976 804
37 147 725 994 888
38 973 141 803 428
early 244 471 054 966
middle 896 723 694 427
late 432 888 812 206`),
};
// the title of these pages names what they show: only pages with a title of their own
const PIN = { 'K-403': 'k403', 'K-404': 'k404', 'K-395': 'k395', 'K-156': 'k156-4' };
const isWeek = (w) => /^\d+$/.test(w), KEYS = (s) => ['morning', s, 'logic', 'closing'], MIN = [10, 15, 10, 10];
const pool = (s) => Object.fromEntries(KEYS(s).map((k, i) => [k, WEEKS[s].filter(([w]) => isWeek(w)).map(([w, t]) => POINT[t[i]] + ' ' + t[i] + ' from' + w + ' to' + w + (PIN[t[i]] ? ' pg:' + PIN[t[i]] : '')).join('; ')]));
const lessons = (s) => Object.fromEntries(WEEKS[s].filter(([w]) => !isWeek(w)).map(([w, t]) => [w, KEYS(s).map((k, i) => [k, MIN[i], POINT[t[i]], t[i]])]));
module.exports = { science: pool('science'), social: pool('social') };
const hidden = (k, value) => Object.defineProperty(module.exports, k, { value });   // the engine reads every own key as a subject
hidden('LESSONS', { science: lessons('science'), social: lessons('social') });
hidden('WEEKS', WEEKS); hidden('POINT', POINT);
/** the packs of these subjects in which a type stands */
const packs = (type) => ['science', 'social'].flatMap((s) => WEEKS[s].filter(([, t]) => t.includes(type)).map(([w]) => ({ science: 'ympe-', social: 'yhte-' }[s] + (isWeek(w) ? 'viikko-' + w : w))));
/** the text file of a lane: a type another Finnish text file owns gets its text only in these packs (byPack), so an esiopetus sheet speaks of children */
hidden('texts', (T, file) => {
  const fs = require('fs'), path = require('path'), dir = path.dirname(file), mine = ['fi-ympe-weeks.js', 'fi-yhte-weeks.js'], points = {};
  const others = fs.readdirSync(dir).filter((f) => /^fi-.*-weeks\.js$/.test(f) && !mine.includes(f)).map((f) => fs.readFileSync(path.join(dir, f), 'utf8'));
  for (const [type, text] of Object.entries(T)) { const p = POINT[type], P = p && (points[p] = points[p] || {}), in_ = packs(type);
    if (!p || !in_.length) throw new Error(type + ' stands in no session');
    if (others.some((s) => s.includes("'" + type + "'"))) for (const x of in_) (P.byPack = P.byPack || {})[x] = text; else (P.byType = P.byType || {})[type] = text; }
  return { loc: 'fi', points };
});
