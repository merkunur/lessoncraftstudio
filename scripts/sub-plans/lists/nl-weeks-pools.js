/**
 * The worksheet types the Dutch week lessons are chosen from: per school year (K = groep 2, 1 = groep 3, 2 = groep 4, 3 = groep 5), per
 * subject, per kind of phase, 'point type [from<week>] [to<week>] [once]' separated by ';'. Read by lists/_lesson-weeks.js
 * (through build-nl-weeks.js). The model with 60 filled lists is lists/sv-weeks-pools.js; its head says how to choose.
 *
 * Kinds: math      morning · math (the main page) · numbers|problems|logic · closing
 *        literacy  morning · reading|phonics|writing (the main page) · another of the three or logic · closing
 *        science   morning · science (the main page) · reading|writing|logic|social · closing
 *        social    morning · social (the main page) · reading|writing|logic|science · closing
 * from<n> = not before week n even where the plan allows it; to<n> = not after week n; once = in one week only.
 *
 * Choose from the pages themselves (read them): pages a class does alone after one example, with pencils and crayons;
 * nothing to cut, glue, roll or measure, nothing the class teacher must lead. A page is handed out once per school year.
 *
 *   module.exports = { 1: { math: { morning: '1:fluency-within-20 G1-214; …', math: '…', numbers: '…', closing: '…' } } };
 */
/*
 * from<n> here is the week in which the type's OWN lesson of the Dutch plan is done (a point has several lessons, its first may
 * come months earlier); a page of an earlier school year has none. Chosen by a teacher of groep 2 to 5 (2026-12-22).
 */
'use strict';
module.exports = {
  1: {
    math: {
      morning: '1:fluency-within-20 G1-214 from7 to21; K:subitize K-018 to10; K:count-how-many K-002 to10; K:count-forward-missing K-019 to20; K:before-after-back K-021 to20;'
        + 'K:before-after-back K-022; K:before-after-back K-023; 1:make-10 G1-106 from12; 1:missing-number-equations G1-218 from8; 1:fluency-within-20 G1-216 from27;'
        + 'K:count-forward-missing K-020; 1:skip-counting G1-123 from21; 1:skip-counting G1-124 from21; 1:skip-counting G1-125 from21; 1:one-ten-more-less G1-131 from20;'
        + 'K:number-bonds-20 K-275 from25; 1:doubles-halves G1-287 from15; 1:number-line-placement G1-274 from3 to22; 1:doubles-halves G1-298 from15; 1:tens-and-ones G1-564 from2;'
        + '1:number-words G1-223 from5; 1:missing-number-equations G1-215 from26; 1:fluency-within-20 G1-217 from27; 1:compare-order-two-digit G1-114 from4;'
        + '1:number-line-placement G1-248 from3',
      math: 'K:number-bonds-k K-243 from11; K:number-bonds-k K-274 to26; K:number-bonds-k K-276 from12; 1:add-within-10-models G1-101 from6 to24; 1:add-within-10-models G1-110 from6;'
        + '1:add-within-10-models G1-105 from6; 1:subtract-cross-out G1-103 from7 to24; 1:subtract-cross-out G1-104 from7; 1:write-the-equation G1-444 from7; 1:make-10 G1-106 from12;'
        + 'K:number-bonds-k K-635; K:position-words K-064 to6; K:position-words K-065 to6; K:position-words K-066 to6; 1:shape-attributes G1-381 from36;'
        + '1:shape-attributes G1-382 from36; 1:shape-attributes G1-383 from36; K:teen-numbers K-627; K:teen-numbers K-634; K:teen-numbers K-448;'
        + 'K:teen-numbers K-637 to28; K:count-how-many K-640; 1:tens-and-ones G1-564 from2; 1:number-of-the-day G1-255 from4;'
        + '1:doubles-halves G1-287 from15; 1:doubles-halves G1-288 from15; 1:near-doubles G1-449 from16; 1:count-on-back-hops G1-116 from8;'
        + '1:count-on-back-hops G1-117 from8; 1:add-three-addends G1-112 from17; 1:add-three-addends G1-445 from31; 1:fact-families G1-219 from13; 1:fact-families G1-221 from13;'
        + '1:fact-families G1-566 from25; 1:missing-number-equations G1-218 from8; 1:missing-number-equations G1-115 from8; 1:true-false-equations G1-443 from14;'
        + '1:measure-length-units G1-139; 1:measure-length-units G1-140 from37; 1:time-read G1-148 from33; 1:time-set-hands G1-233 from34;'
        + '1:tens-and-ones G1-563 from22; 1:tens-and-ones G1-120 from22; 1:hundreds-chart K-633 from19; 1:hundreds-chart G1-129 from20;'
        + '1:skip-counting G1-123 from21; 1:one-ten-more-less G1-131 from20; 1:bar-model G1-448 from31; 1:picture-graphs-sort-count G1-146; 1:picture-graphs-sort-count G1-141 from37;'
        + '1:add-within-10-models G1-102 from6; 1:number-line-placement G1-248 from3; 1:compare-order-two-digit G1-114 from4; 1:fact-families G1-562 from13; 1:doubles-halves G1-296 from15;'
        + '1:doubles-halves G1-297 from15; 1:doubles-halves G1-270 from15; 1:odd-even-pairs G1-370 from16;'
        + '1:number-line-placement G1-277 from23; 1:missing-number-equations G1-215 from26; 1:fact-families G1-220 from26; 1:fluency-within-20 G1-439 from24; 1:fluency-within-20 G1-556 from24;'
        + '1:word-problems G1-569 from30; 1:days-months-seasons G1-320 from35; 1:days-months-seasons G1-321 from35; 1:days-months-seasons G1-319 from34;'
        + 'K:number-bonds-k K-456 from12; K:number-bonds-k K-638 from12',
      numbers: '1:missing-number-equations G1-115 from9; 1:make-10 G1-106 from12; 1:missing-number-equations G1-218 from10; K:number-bonds-k K-276 from12; 1:doubles-halves G1-270 from15; 1:fact-families G1-221 from14; 1:doubles-halves G1-296 from16; 1:write-the-equation G1-444 from8; 1:fact-families G1-566 from25; K:compare-groups K-606 to8; K:compare-groups K-641 to9; K:count-sides K-076 to6; K:count-sides K-075 to6; K:compare-groups K-010 to8;'
        + '1:number-line-placement G1-274 from3 to22; 1:number-line-placement G1-138 from3; K:position-words K-067 to6;'
        + '1:number-words G1-223 from5; 1:number-words G1-225 from5; 1:number-line-placement G1-275 from3; 1:number-line-placement G1-276 from23; 1:tens-and-ones G1-121 from22;'
        + 'K:fact-fluency-colour-code K-267 from9; K:fact-fluency-colour-code K-268 from9; 1:doubles-halves G1-288 from15; 1:patterns-missing G1-155; 1:sort-three-groups G1-160;'
        + '1:number-line-placement G1-277 from23; 1:shape-attributes G1-382 from36; 1:days-months-seasons G1-319 from34; 1:days-months-seasons G1-321 from35; 1:days-months-seasons G1-320 from35;'
        + '1:tens-and-ones G1-563 from22; K:before-after-back K-023',
      problems: '1:word-problems G1-511 from30; 1:word-problems G1-568 from30; 1:word-problems G1-569 from31; 1:word-problems G1-567 from29;'
        + '1:add-three-addends G1-570 from31',
      logic: 'K:matrix-logic K-068 to7; 1:picture-sudoku G1-158; K:shadow-closure K-069 to4; K:grid-copy K-286 to7',
      closing: 'K:mazes K-411; K:mazes K-413; 1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422;'
        + '1:mazes G1-423; 1:mazes G1-424; 1:mazes G1-425; 1:find-the-differences G1-412; 1:find-the-differences G1-413;'
        + '1:find-the-differences G1-415; 1:make-10 G1-427 from12; K:dot-to-dot-sequence K-294 to27; K:dot-to-dot-sequence K-295; K:dot-to-dot-sequence K-285;'
        + '1:count-on-back-hops G1-294 from8; 1:skip-counting G1-285 from21; K:spot-the-difference K-399; K:spot-the-difference K-398; 1:picture-sudoku G1-158;'
        + 'K:grid-copy K-502; K:dot-to-dot-sequence K-296',
    },
  },
  2: {
    math: {
      morning: '1:fluency-within-20 G1-216; 1:fluency-within-20 G1-217; 1:doubles-halves G1-298 from3; 1:doubles-halves G1-299 from3;'
        + '1:one-ten-more-less G1-132 from5; 2:skip-count-3-4 G2-207 from17; 2:skip-count-3-4 G2-208 from17; 3:times-tables G3-364 from17; 3:times-tables G3-365 from18;'
        + '3:times-tables G3-366 from18; 1:open-number-line G2-501 from13; 1:mental-math-to-100 G1-446 from14; 1:mental-math-to-100 G1-558 from8; 1:skip-counting G1-123;'
        + '1:skip-counting G1-124; 1:one-ten-more-less G1-131 to20; 1:missing-number-equations G1-215; 1:mental-math-to-100 G1-559 from8; K:number-bonds-20 K-275;'
        + '1:fact-families G1-209 from3; 1:fluency-within-20 G1-208 from2; 1:fluency-within-20 G1-561 from2; 1:doubles-halves G1-271 from3; 1:number-words G1-224 from4;'
        + '1:skip-counting G1-280 from7; 1:skip-counting G1-279 from7; 3:times-tables G3-367 from19; 3:times-tables G3-368 from20',
      math: '1:fluency-within-20 G1-216; 1:fluency-within-20 G1-556; 1:fluency-within-20 G1-439; 1:fact-families G1-220; 1:fact-families G1-222 from3;'
        + '2:bundle-ten-ones G1-560 from4; 2:number-line-not-from-zero G2-305 from6; 2:number-line-not-from-zero G2-310 from6; 2:number-line-not-from-zero G2-395 from6; 2:hundreds-chart-moves G2-321 from6;'
        + '2:hundreds-chart-moves G2-322 from6; 1:open-number-line G2-500 from13; 1:open-number-line G2-501 from13; 1:mental-math-to-100 G2-504 from9; 2:subtract-with-blocks G2-513 from11;'
        + '2:2d-attributes G2-241 from34; 2:solids-in-real-life G2-243 from34; 2:3d-faces-edges-vertices G2-245 from34; 2:3d-faces-edges-vertices G2-246 from34;'
        + '2:equal-groups-times G2-209 from16; 2:equal-groups-times G2-210 from16; 2:arrays G2-211 from17; 2:arrays G2-212 from17; 3:commutative G3-314 from17;'
        + '2:skip-count-3-4 G2-207 from17; 2:skip-count-3-4 G2-208 from17; 2:share-and-group G2-216 from27; 2:share-and-group G2-217 from27; 1:odd-even-pairs G1-370;'
        + '2:odd-even G2-352 from26; 2:fraction-of-a-set G2-233 from28; 2:equal-shares-shapes G2-232 from27; 2:equal-shares-shapes G2-228 from27;'
        + '2:compare-lengths G2-236 from24; 1:time-read G1-149 to10; 1:time-set-hands G1-234 to10; 1:time-set-hands G1-235 from30; 2:time-5-min-quarter G2-250 from29;'
        + '1:coins G1-230 from31; 1:coins G1-231 from31; 2:shopping-money G2-291 from32; 2:shopping-money G2-289 from32; 2:shopping-money G2-293 from33;'
        + '2:shopping-money G2-294 from32; 2:bar-graphs G2-239 from36; 2:bar-graphs G2-237 from36; 2:grid-coordinates G2-279 from36; 2:grid-coordinates G2-308 from36;'
        + '1:fact-families G1-566; 1:add-three-addends G1-445; 1:tens-and-ones G1-563; 2:add-with-blocks G1-573 from10; 1:fluency-within-20 G1-561 from2;'
        + '1:fact-families G1-209 from3; 1:doubles-halves G1-271 from3; 1:doubles-halves G1-451 from3;'
        + '1:number-words G1-224 from4; 1:number-of-the-day G1-256 from6; 1:number-of-the-day G1-257 from6; 1:one-ten-more-less G1-132 from5;'
        + '2:hundreds-chart-moves G2-323 from6; 1:skip-counting G1-280 from7; 1:skip-counting G1-279 from7; 1:mental-math-to-100 G1-565 from8; 1:mental-math-to-100 G1-559 from8;'
        + '1:mental-math-to-100 G1-557 from9; 1:open-number-line G1-438 from12; 2:calendar G2-296 from30; 2:calendar G2-297 from30; 2:calendar G2-312 from30;'
        + '2:line-plots G2-240 from37;  2:line-plots G2-516 from25; 3:times-tables G3-367 from19;'
        + '3:times-tables G3-368 from20; 3:times-tables G3-364 from17; 3:times-tables G3-366 from18',
      numbers: '2:2d-attributes G2-241 from34; 2:number-line-not-from-zero G2-305 from6; 1:add-three-addends G1-445; 1:true-false-equations G1-443; 1:fact-families G1-222 from3;'
        + '2:hundreds-chart-moves G2-322 from6; K:odd-even-pairing K-016 to8; 2:equal-shares-shapes G2-232 from27; 1:compare-order-two-digit G1-137 from5; 1:number-line-placement G1-276 to10;'
        + '1:number-line-placement G1-277 to12; 1:skip-counting G1-278 from7; 1:skip-counting G1-279 from7; 1:time-read G1-148 to10;'
        + '2:arrays G2-212 from17;  1:coins G1-229 from31; 2:shopping-money G2-472 from32; 1:hundreds-chart G1-310;'
        + '1:number-words G1-226 from4; 1:number-words G1-227 from4; 2:odd-even G2-351 from26;'
        + '1:measure-length-units G1-139 to10; 1:measure-length-units G1-140;  2:hundreds-chart-moves G2-323 from6; 2:calendar G2-296 from30;'
        + '2:calendar G2-297 from30; 2:calendar G2-312 from30;  2:line-plots G2-240 from37; 1:skip-counting G1-280 from7',
      problems: '2:two-step-word-problems G2-509 from22; 2:two-step-word-problems G2-506 from22; 2:two-step-word-problems G2-510 from22; 2:two-step-word-problems G2-512 from23; 2:two-step-word-problems G2-511 from23;'
        + '1:word-problems G1-511 to16;   1:word-problems G1-567 to18; 1:word-problems G1-568 to20;'
        + '2:compare-lengths G2-518 from25',
      logic: '1:logic-picture-clues G1-349; 2:logic-grid G2-319; 1:picture-sudoku G1-158',
      closing: '1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:mazes G1-423; 1:mazes G1-424;'
        + '1:mazes G1-425; 1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:find-the-differences G1-415; 2:find-differences G2-389;'
        + '2:skip-count-5-10-100 G2-304 from7; 2:skip-count-5-10-100 G2-314 from7; 2:skip-count-5-10-100 G2-392 from7;  1:make-10 G1-427;'
        + '1:skip-counting G1-285 from7; 1:count-on-back-hops G1-294; 1:picture-sudoku G1-158; 2:grid-coordinates G2-279 from36;'
        + '2:find-differences G2-388; 1:logic-picture-clues G1-349; 2:hundreds-chart-moves G2-321 from6',
    },
  },
  3: {
    math: {
      morning: '3:times-tables G3-358 from5; 2:hundred-more-less G2-226 from4; 3:times-tables G3-364 to4; 3:times-tables G3-365 to9; 3:times-tables G3-366 to8;'
        + '3:times-tables G3-367; 3:times-tables G3-368; 3:times-tables G3-402 from6; 3:times-tables G3-403 from6; 3:times-tables G3-404 from7;'
        + '3:times-tables G3-405 from8; 3:times-tables G3-491 from9; 3:arithmetic-patterns G3-326 from4; 3:arithmetic-patterns G3-327 from4; 3:arithmetic-patterns G3-329 from4;'
        + '1:mental-math-to-100 G1-446 to14; 2:round-to-ten G2-346 from10; 2:skip-count-3-4 G2-207 to8; 2:skip-count-3-4 G2-208;'
        + '3:mult-number-line G3-308 to20; 3:commutative G3-410; 1:doubles-halves G1-298 to4; 2:round-to-ten G2-221 from10; 3:estimate-by-rounding G3-389 from11',
      math: '3:times-tables G3-358 from5;  3:arithmetic-patterns G3-326 from4; 3:arithmetic-patterns G3-327 from4; 3:arithmetic-patterns G3-329 from4;'
        + '3:rounding G3-323 from10; 3:rounding G3-388 from10; 3:rounding G3-391 from11; 3:rounding G3-387 from11; 3:column-regrouping G3-357 from26;'
        + '3:column-regrouping G3-359 from23; 3:column-regrouping G3-360 from24; 3:column-regrouping G3-362 from25; 3:column-regrouping G3-363 from26; 3:balance-equations G3-350 from22;'
        + '3:mult-number-line G3-308 to20; 3:times-tables G3-482 from6; 3:times-tables G3-407 from8; 3:times-tables G3-491 from9;'
        + '3:times-tables G3-483 from8; 3:division-sharing G3-309; 3:division-repeated-subtraction G3-310 from13; 3:mult-div-relationship G3-312 from13; 3:mult-div-relationship G3-311 from13;'
        + '3:mult-div-relationship G3-369 from13; 3:division-remainder G3-377 from14; 3:division-remainder G3-380 from14; 3:division-remainder G3-382 from15; 3:division-remainder G3-381 from15;'
        + '3:division-remainder G3-383 from15; 3:muldiv-word-problems G3-371 from16; 3:muldiv-word-problems G3-372 from16; 3:muldiv-word-problems G3-373 from16; 3:muldiv-word-problems G3-374 from16;'
        + '3:muldiv-word-problems G3-376 from16; 3:muldiv-word-problems G3-375 from16; 3:scaled-graphs G3-332 from37; 3:scaled-graphs G3-333 from37; 2:time-5-min-quarter G2-249 from18;'
        + '1:time-set-hands G1-236 from18; 1:time-set-hands G1-237 from18; 3:elapsed-duration G3-344 from20; 3:add-subtract-time G3-356 from20; 3:thermometer G3-345 from28;'
        + '2:mass-grams G2-262 from28; 2:mass-grams G2-252 from27; 2:read-jugs G2-260 from27; 2:shopping-money G2-292; 2:shopping-money G2-290;'
        + '2:shopping-money G2-295; 3:perimeter G3-337 from33; 3:same-perimeter G3-339 from32; 3:right-angles G3-341 from36; 3:classify-quadrilaterals G3-340 from36;'
        + '2:symmetry-complete G2-253; 2:symmetry-complete G2-265; 2:symmetry-complete G2-268; 3:symmetry G3-342 from37; 3:fraction-number-line G3-317;'
        + '3:fraction-number-line G3-406;  3:equivalent-fractions G3-318; 3:equivalent-fractions G3-322; 3:fraction-of-set G3-320 from35;'
        + '2:column-method G2-251 from22; 2:subtract-with-blocks G2-513; 3:rounding G3-390 from11; 3:estimate-by-rounding G3-389 from11;'
        + '3:division-remainder G3-384 from15; 2:read-jugs G2-263 from27; 3:line-plot-halves G3-493 from29;'
        + '3:area-model G3-313 from31; 3:area-model G3-488 from31; 3:same-area G3-338 from32;'
        + '2:hundred-more-less G2-226 from4; 2:compare-order-3-digit G2-219 from3; 2:compare-order-3-digit G2-220 from3; 2:read-build-3-digit G2-222 from2; 2:read-build-3-digit G2-224 from2;'
        + '2:expanded-form-digit-value G2-223 from2; 2:expanded-form-digit-value G2-225 from2; 2:expanded-form-digit-value G2-401 from3; 2:bundle-ten-ones G2-404 from2; 2:column-method G2-502 from24;'
        + '2:round-to-ten G2-221 from10',
      numbers: '3:volume-cubes G3-346 from33; 2:time-5-min-quarter G2-250; 3:commutative G3-314; 3:fraction-unit-build G3-315 from34; 3:fraction-unit-build G3-316 from34;'
        + '3:compare-fractions G3-319 from35; 3:partition-equal-areas G3-343 from34; 2:expanded-form-digit-value G2-401 from3; 2:number-line-not-from-zero G2-395; 2:number-line-not-from-zero G2-310;'
        + '2:mass-grams G2-261 from27; 3:time-12-24 G3-355 from19; 2:arrays G2-212; 3:right-angles G3-341 from36; 2:symmetry-line G2-248;'
        + '2:symmetry-line G2-247;  3:classify-quadrilaterals G3-340 from36; 2:scaled-pictograph G2-238; 2:hundreds-chart-moves G2-322;'
        + '3:fraction-number-line G3-481;  3:rounding G3-390 from11; 2:compare-order-3-digit G2-219 from3;'
        + '2:compare-order-3-digit G2-220 from3; 2:expanded-form-digit-value G2-223 from2; 2:expanded-form-digit-value G2-225 from2; 3:same-area G3-338 from32; 3:area-model G3-313 from31;'
        + '',
      problems: '2:two-step-word-problems G2-511; 2:two-step-word-problems G2-509; 2:two-step-word-problems G2-512; 2:two-step-word-problems G2-506; 3:muldiv-word-problems G3-370 from16;'
        + '3:two-step-word-problems G3-485 from17; 3:two-step-word-problems G3-486 from17; 2:shopping-money G2-293; 2:compare-lengths G2-518',
      logic: '3:two-attribute-sort G3-353; 2:logic-grid G2-319; 2:logic-grid G2-344; 3:logic-grids G3-378; 1:picture-sudoku G1-158;'
        + '2:logic-grid G2-345',
      closing: '1:mazes G1-420; 1:mazes G1-422; 1:mazes G1-424; 1:mazes G1-425; 1:mazes G1-421;'
        + '1:mazes G1-423; 2:find-differences G2-388; 2:find-differences G2-389; 1:find-the-differences G1-413; 1:find-the-differences G1-415;'
        + '2:grid-coordinates G2-279;  2:grid-coordinates G2-308;  2:symmetry-complete G2-264;'
        + '2:symmetry-complete G2-253; 2:symmetry-complete G2-266; 2:symmetry-complete G2-267; 3:two-attribute-sort G3-353; 2:logic-grid G2-344;'
        + '3:logic-grids G3-378; 3:logic-grids G3-379; 2:logic-grid G2-319; 1:logic-picture-clues G1-349; 1:picture-sudoku G1-158;'
        + '3:latin-square-sudoku G3-348; 3:two-attribute-sort~logic-cabinet G3-351; 1:find-the-differences G1-412; 2:logic-grid G2-345;'
        + '2:add-sub-within-100-practice G2-393; 1:find-the-differences G1-414',
    },
  },
  K: {
    math: {
      morning: 'K:shadow-closure K-057 from2 to2; K:same-different-visual K-039; K:same-different-visual K-044; K:subitize K-018 from5; K:subitize K-017 from5; K:count-how-many K-002 from4;'
        + 'K:numeral-formation K-251 from16; K:numeral-formation K-249 from16; K:numeral-formation K-250 from16; K:numeral-formation K-237 from16; K:compare-size-extremes K-032 from8;'
        + 'K:compare-size-extremes K-035 from8; K:compare-size-extremes K-037 from8; K:compare-size-extremes K-040 from8; K:count-forward-missing K-019 from20; K:dot-to-dot-sequence K-294 from20;'
        + 'K:same-different-visual K-080; K:compare-groups K-606 from33; K:count-how-many K-006 from5; K:numeral-formation K-252 from17; K:numeral-formation K-467 from17;'
        + 'K:before-after-back K-308 from22; K:compare-groups K-008 from10; K:compare-groups K-009 from10; K:same-different-visual K-062; K:shadow-closure K-069 from3;'
        + 'K:shadow-closure K-057 from3; K:same-different-visual K-058',
      math: 'K:grid-copy K-286 to1; K:count-how-many K-002 from4; K:count-how-many K-004 from5; K:count-how-many K-006 from5; K:count-how-many K-007 from4; K:count-how-many K-024 from32;'
        + 'K:count-how-many K-027 from32; K:count-out-n K-011 from5; K:count-out-n K-005 from5; K:conservation K-445 from11;'
        + 'K:scene-search K-371 from13; K:scene-search K-059 from3; K:count-sides K-075 from14;'
        + 'K:count-sides K-076 from14; K:compare-groups K-641 from10; K:compare-groups K-008 from10; K:compare-groups K-009 from10; K:compare-groups K-010 from10;'
        + 'K:one-more-one-less K-443 from11; K:compare-size-extremes K-032 from8; K:compare-size-extremes K-035 from8; K:order-by-size K-034 from8; K:order-by-size K-033 from8;'
        + 'K:order-by-size K-036 from8; K:heavy-light K-038 from9; K:number-bonds-k K-273 from34; K:number-bonds-k K-414 from34; K:number-bonds-k K-415 from34;'
        + 'K:number-bonds-k K-416 from35; K:number-bonds-k K-417 from35; K:number-bonds-k K-635 from35; K:number-bonds-k K-274 from35; K:number-bonds-k K-277 from35;'
        + 'K:number-bonds-k K-454 from34; K:patterns K-046 from23; K:patterns K-047 from23; K:patterns K-048 from23; K:patterns K-049 from23;'
        + 'K:patterns K-053 from24; K:before-after-back K-021 from21; K:before-after-back K-022 from21; K:before-after-back K-023 from21; K:count-on K-444 from32;'
        + 'K:ordinal-position K-336 from21; K:ordinal-position K-320 from21; K:ordinal-position K-031 from21; K:ordinal-position K-030 from21; K:combine-groups K-028 from28;'
        + '2:share-and-group K-639 from29; K:classify-count-kinds K-013 from26; K:tally-marks K-014 from27; K:estimate K-029 from15;'
        + '2:solids-in-real-life K-644 from14; K:position-words K-064 from2; K:position-words K-066 from3; K:position-words K-067 from2; K:mirror-image K-063 from15;'
        + 'K:teen-numbers K-637 from31; K:count-how-many K-640 from32; K:teen-numbers K-448 from31; K:teen-numbers K-634 from31; K:teen-numbers K-627 from31;'
        + '1:measure-length-units G1-139 from9; 1:picture-graphs-sort-count G1-142 from27; 1:picture-graphs-sort-count G1-146 from27',
      numbers: 'K:count-how-many K-007 from4; K:scene-search K-059 from3; K:scene-search K-070 from3; K:subitize K-018 from5;'
        + 'K:count-sides K-075 from14; K:compare-groups K-010 from10; K:compare-size-extremes K-079 from8; K:compare-size-extremes K-037 from8; K:compare-size-extremes K-040 from8;'
        + 'K:classify-count-kinds K-060 from26; K:tally-marks K-015 from27; K:tally-marks K-025 from27; K:compare-groups K-606 from33; K:count-forward-missing K-019 from20;'
        + 'K:count-forward-missing K-020 from32; K:before-after-back K-022 from21; K:ordinal-position K-320 from21; K:ordinal-position K-030 from21; K:number-bonds-k K-635 from35;'
        + 'K:number-bonds-k K-277 from35; K:number-bonds-k K-454 from34; K:heavy-light K-038 from9; K:scene-search K-371 from13; K:shape-naming K-265 from13;'
        + 'K:dot-to-dot-sequence K-295 from33; K:numeral-formation K-467 from17; K:mirror-image K-063 from15; K:teen-numbers K-637 from31;'
        + 'K:teen-numbers K-634 from31; 1:sort-three-groups G1-160 from26; 1:patterns-missing G1-155 from24',
      logic: 'K:matrix-logic K-068 to1; K:category-odd-one-out K-043 from2 to2; K:matrix-logic K-068 from3; K:shadow-closure K-069 from3; K:shadow-closure K-057 from3; K:same-different-visual K-058; K:same-different-visual K-062;'
        + 'K:same-different-visual K-078; K:grid-copy K-286 from4; K:category-odd-one-out K-043',
      closing: 'K:mazes K-405; K:mazes K-406; K:mazes K-407; K:mazes K-413; K:mazes K-408;'
        + 'K:spot-the-difference K-061; K:spot-the-difference K-398; K:spot-the-difference K-399; K:shadow-closure K-057 from5; K:same-different-visual K-062;'
        + 'K:same-different-visual K-058; K:dot-to-dot-sequence K-285 from33;  K:patterns K-077 from24; K:patterns K-050 from24;'
        + 'K:patterns K-052 from24; K:colour-by-number K-266 from17; K:mazes K-411 from33; K:mazes K-242; K:spot-the-difference K-400;'
        + 'K:grid-copy K-286 from4; K:shadow-closure K-069 from5; K:grid-copy K-502; K:dot-to-dot-sequence K-295 from33; K:classify-count-kinds K-060 from26;'
        + 'K:scene-search K-070 from3; 1:patterns-missing G1-155 from24',
    },
  },
};
