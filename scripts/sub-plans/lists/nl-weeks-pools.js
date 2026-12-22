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
      morning: '1:fluency-within-20 G1-214 from8; K:subitize K-018; K:count-how-many K-002; K:count-forward-missing K-019 to20; K:before-after-back K-021 to20;'
        + 'K:before-after-back K-022; K:before-after-back K-023; 1:make-10 G1-106 from11; 1:missing-number-equations G1-218 from7; 1:fluency-within-20 G1-216 from27;'
        + 'K:count-forward-missing K-020; 1:skip-counting G1-123 from21; 1:skip-counting G1-124 from21; 1:skip-counting G1-125 from21; 1:one-ten-more-less G1-131 from20;'
        + 'K:number-bonds-20 K-275 from25; 1:doubles-halves G1-287 from14; 1:number-line-placement G1-274 from23; 1:doubles-halves G1-298 from15; 1:tens-and-ones G1-564;'
        + '1:number-words G1-223 from4; 1:missing-number-equations G1-215 from26; 1:fluency-within-20 G1-217 from27; 1:compare-order-two-digit G1-114 from3; 1:ordinal-numbers G1-316 from36;'
        + '1:number-line-placement G1-248 from2',
      math: 'K:number-bonds-k K-243 from9; K:number-bonds-k K-274 to26; K:number-bonds-k K-276 from10; 1:add-within-10-models G1-101 from5 to24; 1:add-within-10-models G1-110 from5;'
        + '1:add-within-10-models G1-105 from5; 1:subtract-cross-out G1-103 from5 to24; 1:subtract-cross-out G1-104 from5; 1:write-the-equation G1-444 from6; 1:make-10 G1-106 from11;'
        + 'K:number-bonds-k K-635; K:position-words K-064 to18; K:position-words K-065; K:position-words K-066; 1:shape-attributes G1-381 from37;'
        + '1:shape-attributes G1-382 from37; 1:shape-attributes G1-383 from37; K:teen-numbers K-627; K:teen-numbers K-634; K:teen-numbers K-448;'
        + 'K:teen-numbers K-637 to28; K:count-how-many K-640; 1:tens-and-ones G1-564; 1:number-of-the-day G1-255 from3; 1:ordinal-numbers G1-315 from36;'
        + '1:ordinal-numbers G1-317 from36; 1:doubles-halves G1-287 from14; 1:doubles-halves G1-288 from14; 1:near-doubles G1-449 from15; 1:count-on-back-hops G1-116 from7;'
        + '1:count-on-back-hops G1-117 from7; 1:add-three-addends G1-112 from16; 1:add-three-addends G1-445 from31; 1:fact-families G1-219 from11; 1:fact-families G1-221 from11;'
        + '1:fact-families G1-566 from25; 1:missing-number-equations G1-218 from7; 1:missing-number-equations G1-115 from7; 1:true-false-equations G1-443 from12; 1:number-walls G1-266 from17;'
        + '1:number-walls G1-268 from17; 1:measure-length-units G1-139; 1:measure-length-units G1-140 from38; 1:time-read G1-148 from33; 1:time-set-hands G1-233 from33;'
        + '1:tens-and-ones G1-563 from22; 1:tens-and-ones G1-120 from22; 1:hundreds-chart K-633 from18; 1:hundreds-chart G1-129 from18; 1:hundreds-chart G1-310 from19;'
        + '1:skip-counting G1-123 from21; 1:one-ten-more-less G1-131 from20; 1:bar-model G1-448 from31; 1:picture-graphs-sort-count G1-146; 1:picture-graphs-sort-count G1-141 from39;'
        + '1:add-within-10-models G1-102 from5; 1:number-line-placement G1-248 from2; 1:compare-order-two-digit G1-114 from3; 1:fact-families G1-562 from12; 1:doubles-halves G1-296 from15;'
        + '1:doubles-halves G1-297 from15; 1:doubles-halves G1-270 from13; 1:odd-even-pairs G1-370 from16; 1:hundreds-chart G1-347 from19; 1:hundreds-chart G1-130 from20;'
        + '1:number-line-placement G1-277 from23; 1:missing-number-equations G1-215 from26; 1:fact-families G1-220 from26; 1:fluency-within-20 G1-439 from24; 1:fluency-within-20 G1-556 from24;'
        + '1:word-problems G1-569 from30; 1:days-months-seasons G1-320 from35; 1:days-months-seasons G1-321 from35; 1:days-months-seasons G1-319 from34; 1:ordinal-numbers G1-316 from36;'
        + 'K:number-bonds-k K-456 from10; K:number-bonds-k K-638 from10',
      numbers: 'K:compare-groups K-606 to24; K:compare-groups K-641 to20; K:count-sides K-076 to24; K:count-sides K-075 to22; K:compare-groups K-010 to20;'
        + '1:number-line-placement G1-274 from23; 1:number-line-placement G1-138 from2; K:position-words K-067; 1:ordinal-numbers G1-316 from36; 1:ordinal-numbers G1-317 from36;'
        + '1:number-words G1-223 from4; 1:number-words G1-225 from4; 1:number-line-placement G1-275 from2; 1:number-line-placement G1-276 from23; 1:tens-and-ones G1-121 from22;'
        + 'K:fact-fluency-colour-code K-267 from8; K:fact-fluency-colour-code K-268 from8; 1:doubles-halves G1-288 from14; 1:patterns-missing G1-155; 1:sort-three-groups G1-160;'
        + '1:number-line-placement G1-277 from23; 1:shape-attributes G1-382 from37; 1:days-months-seasons G1-319 from34; 1:days-months-seasons G1-321 from35; 1:days-months-seasons G1-320 from35;'
        + '1:hundreds-chart G1-130 from20; 1:tens-and-ones G1-563 from22; K:before-after-back K-023',
      problems: '1:word-problems G1-238 from31; 1:word-problems G1-239 from31; 1:word-problems G1-240 from28; 1:word-problems G1-213 from28; 1:word-problems G1-567 from29;'
        + '1:add-three-addends G1-570 from31',
      logic: 'K:matrix-logic K-068 to24; 1:picture-sudoku G1-158; K:shadow-closure K-069 to24; K:grid-copy K-286 to28',
      closing: 'K:mazes K-411; K:mazes K-413; 1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422;'
        + '1:mazes G1-423; 1:mazes G1-424; 1:mazes G1-425; 1:find-the-differences G1-412; 1:find-the-differences G1-413;'
        + '1:find-the-differences G1-415; 1:make-10 G1-427 from11; K:dot-to-dot-sequence K-294; K:dot-to-dot-sequence K-295; K:dot-to-dot-sequence K-285;'
        + '1:count-on-back-hops G1-294 from7; 1:skip-counting G1-285 from21; K:spot-the-difference K-399; K:spot-the-difference K-398; 1:picture-sudoku G1-158;'
        + 'K:grid-copy K-502; K:dot-to-dot-sequence K-296',
    },
  },
  2: {
    math: {
      morning: '1:fluency-within-20 G1-216; 1:fluency-within-20 G1-217; 1:doubles-halves G1-298 from3; 1:doubles-halves G1-299 from3; 1:fluency-within-20 G1-214 to18;'
        + '1:one-ten-more-less G1-132 from6; 2:skip-count-3-4 G2-207 from25; 2:skip-count-3-4 G2-208 from25; 3:times-tables G3-364 from27; 3:times-tables G3-365 from28;'
        + '3:times-tables G3-366 from27; 1:open-number-line G2-501 from16; 1:mental-math-to-100 G1-446 from17; 1:mental-math-to-100 G1-558 from11; 1:skip-counting G1-123;'
        + '1:skip-counting G1-124; 1:one-ten-more-less G1-131 to20; 1:missing-number-equations G1-215; 1:mental-math-to-100 G1-559 from12; K:number-bonds-20 K-275;'
        + '1:fact-families G1-209 from2; 1:fluency-within-20 G1-208; 1:fluency-within-20 G1-561; 1:doubles-halves G1-271 from3; 1:number-words G1-224 from5;'
        + '1:skip-counting G1-280 from10; 1:skip-counting G1-279 from10; 3:times-tables G3-367 from28; 3:times-tables G3-368 from29',
      math: '1:fluency-within-20 G1-216; 1:fluency-within-20 G1-556; 1:fluency-within-20 G1-439; 1:fact-families G1-220; 1:fact-families G1-222 from2;'
        + '2:bundle-ten-ones G1-560 from4; 2:number-line-not-from-zero G2-305 from8; 2:number-line-not-from-zero G2-310 from8; 2:number-line-not-from-zero G2-395 from9; 2:hundreds-chart-moves G2-321 from7;'
        + '2:hundreds-chart-moves G2-322 from7; 1:open-number-line G2-500 from16; 1:open-number-line G2-501 from16; 1:mental-math-to-100 G2-504 from13; 2:subtract-with-blocks G2-513 from14;'
        + '2:add-sub-within-100-practice G2-313 from17; 2:2d-attributes G2-241 from20; 2:solids-in-real-life G2-243 from21; 2:3d-faces-edges-vertices G2-245 from21; 2:3d-faces-edges-vertices G2-246 from21;'
        + '2:equal-groups-times G2-209 from23; 2:equal-groups-times G2-210 from23; 2:arrays G2-211 from24; 2:arrays G2-212 from24; 3:commutative G3-314 from26;'
        + '2:skip-count-3-4 G2-207 from25; 2:skip-count-3-4 G2-208 from25; 2:share-and-group G2-216 from34; 2:share-and-group G2-217 from34; 1:odd-even-pairs G1-370;'
        + '2:odd-even G2-352 from33; 2:fraction-of-a-set G2-233 from36; 2:equal-shares-shapes G2-232 from35; 2:equal-shares-shapes G2-228 from35; 2:equal-shares-shapes G2-229 from36;'
        + '2:compare-lengths G2-236 from31; 1:time-read G1-149; 1:time-set-hands G1-234; 1:time-set-hands G1-235 from38; 2:time-5-min-quarter G2-250 from37;'
        + '1:coins G1-230 from40; 1:coins G1-231 from40; 2:shopping-money G2-291 from41; 2:shopping-money G2-289 from41; 2:shopping-money G2-293 from43;'
        + '2:shopping-money G2-294 from42; 2:bar-graphs G2-239 from44; 2:bar-graphs G2-237 from44; 2:grid-coordinates G2-279 from45; 2:grid-coordinates G2-308 from45;'
        + '1:fact-families G1-566; 1:add-three-addends G1-445; 1:tens-and-ones G1-563; 2:add-with-blocks G1-573 from14; 1:fluency-within-20 G1-561;'
        + '1:fact-families G1-209 from2; 1:doubles-halves G1-271 from3; 1:doubles-halves G1-451 from3; 1:number-walls G1-267 from3; 1:number-walls G1-289 from3;'
        + '1:number-words G1-224 from5; 1:number-of-the-day G1-256 from9; 1:number-of-the-day G1-257 from9; 1:one-ten-more-less G1-132 from6; 1:hundreds-chart G1-348 from6;'
        + '2:hundreds-chart-moves G2-323 from7; 1:skip-counting G1-280 from10; 1:skip-counting G1-279 from10; 1:mental-math-to-100 G1-565 from12; 1:mental-math-to-100 G1-559 from12;'
        + '1:mental-math-to-100 G1-557 from12; 1:open-number-line G1-438 from15; 2:calendar G2-296 from38; 2:calendar G2-297 from38; 2:calendar G2-312 from39;'
        + '2:equal-shares-shapes G2-234 from36; 2:line-plots G2-240 from45; 1:measure-length-units G2-517 from31; 2:line-plots G2-516 from32; 3:times-tables G3-367 from28;'
        + '3:times-tables G3-368 from29; 3:times-tables G3-364 from27; 3:times-tables G3-366 from27',
      numbers: '2:2d-attributes G2-241 from20; 2:number-line-not-from-zero G2-305 from8; 1:add-three-addends G1-445; 1:true-false-equations G1-443; 1:fact-families G1-222 from2;'
        + '2:hundreds-chart-moves G2-322 from7; K:odd-even-pairing K-016; 2:equal-shares-shapes G2-232 from35; 1:compare-order-two-digit G1-137 from5; 1:number-line-placement G1-276;'
        + '1:number-line-placement G1-277; 1:skip-counting G1-278 from10; 1:skip-counting G1-279 from10; 1:time-read G1-148 to20; 1:time-set-hands G1-212 from38;'
        + '2:arrays G2-212 from24; 1:coins G1-228 from40; 1:coins G1-229 from40; 2:shopping-money G2-472 from41; 1:hundreds-chart G1-310;'
        + '1:number-words G1-226 from5; 1:number-words G1-227 from5; 2:odd-even G2-351 from33; 2:equal-shares-shapes G2-230 from36; 2:equal-shares-shapes G2-231 from36;'
        + '1:measure-length-units G1-139 to22; 1:measure-length-units G1-140; 1:hundreds-chart G1-348 from6; 2:hundreds-chart-moves G2-323 from7; 2:calendar G2-296 from38;'
        + '2:calendar G2-297 from38; 2:calendar G2-312 from39; 2:equal-shares-shapes G2-234 from36; 2:line-plots G2-240 from45; 1:skip-counting G1-280 from10',
      problems: '2:two-step-word-problems G2-509 from18; 2:two-step-word-problems G2-506 from18; 2:two-step-word-problems G2-510 from18; 2:two-step-word-problems G2-512 from19; 2:two-step-word-problems G2-511 from19;'
        + '1:word-problems G1-511; 1:word-problems G1-240; 1:word-problems G1-241; 1:word-problems G1-567; 1:word-problems G1-568;'
        + '2:compare-lengths G2-518 from32',
      logic: '1:logic-picture-clues G1-349; 2:logic-grid G2-319; 1:picture-sudoku G1-158',
      closing: '1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:mazes G1-423; 1:mazes G1-424;'
        + '1:mazes G1-425; 1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:find-the-differences G1-415; 2:find-differences G2-389;'
        + '2:skip-count-5-10-100 G2-304 from10; 2:skip-count-5-10-100 G2-314 from10; 2:skip-count-5-10-100 G2-392 from10; 2:add-sub-within-100-practice G2-393 from17; 1:make-10 G1-427;'
        + '1:skip-counting G1-285 from10; 1:count-on-back-hops G1-294; 1:picture-sudoku G1-158; 2:grid-coordinates G2-279 from45;'
        + '2:find-differences G2-388; 1:logic-picture-clues G1-349; 2:hundreds-chart-moves G2-321 from7',
    },
  },
  3: {
    math: {
      morning: '3:times-tables G3-358 from17; 2:hundred-more-less G2-226 from3; 3:times-tables G3-364 to18; 3:times-tables G3-365 to20; 3:times-tables G3-366 to18;'
        + '3:times-tables G3-367; 3:times-tables G3-368; 3:times-tables G3-402 from18; 3:times-tables G3-403 from19; 3:times-tables G3-404 from20;'
        + '3:times-tables G3-405 from20; 3:times-tables G3-491 from22; 3:arithmetic-patterns G3-326 from4; 3:arithmetic-patterns G3-327 from4; 3:arithmetic-patterns G3-329 from5;'
        + '1:mental-math-to-100 G1-446 to14; 2:round-to-ten G2-346 from7; 2:skip-count-3-4 G2-207 to18; 2:skip-count-3-4 G2-208; 3:parity-of-sums G3-386 from5;'
        + '3:mult-number-line G3-308 to20; 3:commutative G3-410; 1:doubles-halves G1-298 to10; 2:round-to-ten G2-221 from7; 3:estimate-by-rounding G3-389 from9',
      math: '3:times-tables G3-358 from17; 3:compare-4-digit G3-325 from4; 3:arithmetic-patterns G3-326 from4; 3:arithmetic-patterns G3-327 from4; 3:arithmetic-patterns G3-329 from5;'
        + '3:rounding G3-323 from7; 3:rounding G3-388 from7; 3:rounding G3-391 from8; 3:rounding G3-387 from8; 3:column-regrouping G3-357 from16;'
        + '3:column-regrouping G3-359 from12; 3:column-regrouping G3-360 from14; 3:column-regrouping G3-362 from15; 3:column-regrouping G3-363 from16; 3:balance-equations G3-350 from10;'
        + '3:parity-of-sums G3-386 from5; 3:mult-number-line G3-308 to20; 3:times-tables G3-482 from19; 3:times-tables G3-407 from21; 3:times-tables G3-491 from22;'
        + '3:times-tables G3-483 from21; 3:division-sharing G3-309; 3:division-repeated-subtraction G3-310 from23; 3:mult-div-relationship G3-312 from24; 3:mult-div-relationship G3-311 from24;'
        + '3:mult-div-relationship G3-369 from24; 3:division-remainder G3-377 from25; 3:division-remainder G3-380 from25; 3:division-remainder G3-382 from25; 3:division-remainder G3-381 from25;'
        + '3:division-remainder G3-383 from26; 3:muldiv-word-problems G3-371 from27; 3:muldiv-word-problems G3-372 from27; 3:muldiv-word-problems G3-373 from27; 3:muldiv-word-problems G3-374 from27;'
        + '3:muldiv-word-problems G3-376 from28; 3:muldiv-word-problems G3-375 from28; 3:scaled-graphs G3-332 from46; 3:scaled-graphs G3-333 from46; 2:time-5-min-quarter G2-249 from30;'
        + '1:time-set-hands G1-236 from30; 1:time-set-hands G1-237 from30; 3:elapsed-duration G3-344 from32; 3:add-subtract-time G3-356 from32; 3:thermometer G3-345 from35;'
        + '2:mass-grams G2-262 from35; 2:mass-grams G2-252 from34; 2:read-jugs G2-260 from33; 2:shopping-money G2-292; 2:shopping-money G2-290;'
        + '2:shopping-money G2-295; 3:perimeter G3-337 from39; 3:same-perimeter G3-339 from40; 3:right-angles G3-341 from44; 3:classify-quadrilaterals G3-340 from45;'
        + '2:symmetry-complete G2-253; 2:symmetry-complete G2-265; 2:symmetry-complete G2-268; 3:symmetry G3-342 from46; 3:fraction-number-line G3-317;'
        + '3:fraction-number-line G3-406; 3:line-plot-halves G3-335 from36; 3:equivalent-fractions G3-318; 3:equivalent-fractions G3-322; 3:fraction-of-set G3-320 from43;'
        + '2:column-method G2-257 from13; 2:column-method G2-251 from10; 2:subtract-with-blocks G2-513; 3:rounding G3-390 from8; 3:estimate-by-rounding G3-389 from9;'
        + '2:column-method G2-258 from13; 3:input-output G3-328 from22; 3:division-remainder G3-384 from26; 2:read-jugs G2-263 from33; 3:line-plot-halves G3-493 from35;'
        + '3:area-model G3-313 from37; 3:area-model G3-488 from38; 3:same-area G3-338 from38; 3:area-model G3-489 from39; 2:grid-coordinates G2-302 from46;'
        + '2:hundred-more-less G2-226 from3; 2:compare-order-3-digit G2-219 from3; 2:compare-order-3-digit G2-220 from3; 2:read-build-3-digit G2-222; 2:read-build-3-digit G2-224;'
        + '2:expanded-form-digit-value G2-223 from2; 2:expanded-form-digit-value G2-225 from2; 2:expanded-form-digit-value G2-401 from2; 2:bundle-ten-ones G2-404; 2:column-method G2-502 from14;'
        + '2:round-to-ten G2-221 from7',
      numbers: '3:volume-cubes G3-346 from40; 2:time-5-min-quarter G2-250; 3:commutative G3-314; 3:fraction-unit-build G3-315 from42; 3:fraction-unit-build G3-316 from42;'
        + '3:compare-fractions G3-319 from43; 3:partition-equal-areas G3-343 from41; 2:expanded-form-digit-value G2-401 from2; 2:number-line-not-from-zero G2-395; 2:number-line-not-from-zero G2-310;'
        + '2:mass-grams G2-261 from34; 3:time-12-24 G3-355 from31; 2:arrays G2-212; 3:right-angles G3-341 from44; 2:symmetry-line G2-248;'
        + '2:symmetry-line G2-247; 3:line-plot-halves G3-335 from36; 3:classify-quadrilaterals G3-340 from45; 2:scaled-pictograph G2-238; 2:hundreds-chart-moves G2-322;'
        + '2:odd-even G2-352; 3:fraction-number-line G3-481; 1:time-read G1-477; 3:rounding G3-390 from8; 2:compare-order-3-digit G2-219 from3;'
        + '2:compare-order-3-digit G2-220 from3; 2:expanded-form-digit-value G2-223 from2; 2:expanded-form-digit-value G2-225 from2; 3:same-area G3-338 from38; 3:area-model G3-313 from37;'
        + '2:grid-coordinates G2-302 from46; 2:grid-coordinates G2-303 from46; 3:input-output G3-328 from22',
      problems: '2:two-step-word-problems G2-511; 2:two-step-word-problems G2-509; 2:two-step-word-problems G2-512; 2:two-step-word-problems G2-506; 3:muldiv-word-problems G3-370 from28;'
        + '3:two-step-word-problems G3-485 from28; 3:two-step-word-problems G3-486 from29; 2:shopping-money G2-293; 2:compare-lengths G2-518',
      logic: '3:two-attribute-sort G3-353; 2:logic-grid G2-319; 2:logic-grid G2-344; 3:logic-grids G3-378; 1:picture-sudoku G1-158;'
        + '2:logic-grid G2-345',
      closing: '1:mazes G1-420; 1:mazes G1-422; 1:mazes G1-424; 1:mazes G1-425; 1:mazes G1-421;'
        + '1:mazes G1-423; 2:find-differences G2-388; 2:find-differences G2-389; 1:find-the-differences G1-413; 1:find-the-differences G1-415;'
        + '2:grid-coordinates G2-279; 2:grid-coordinates G2-303 from46; 2:grid-coordinates G2-308; 2:symmetry-complete G1-432; 2:symmetry-complete G2-264;'
        + '2:symmetry-complete G2-253; 2:symmetry-complete G2-266; 2:symmetry-complete G2-267; 3:two-attribute-sort G3-353; 2:logic-grid G2-344;'
        + '3:logic-grids G3-378; 3:logic-grids G3-379; 2:logic-grid G2-319; 1:logic-picture-clues G1-349; 1:picture-sudoku G1-158;'
        + '2:grid-coordinates G2-302 from46; 3:latin-square-sudoku G3-348; 3:two-attribute-sort~logic-cabinet G3-351; 1:find-the-differences G1-412; 2:logic-grid G2-345;'
        + '2:add-sub-within-100-practice G2-393; 1:find-the-differences G1-414',
    },
  },
  K: {
    math: {
      morning: 'K:same-different-visual K-039; K:same-different-visual K-044; K:subitize K-018 from4; K:subitize K-017 from4; K:count-how-many K-002 from5;'
        + 'K:numeral-formation K-251 from14; K:numeral-formation K-249 from14; K:numeral-formation K-250 from14; K:numeral-formation K-237 from14; K:compare-size-extremes K-032 from6;'
        + 'K:compare-size-extremes K-035 from6; K:compare-size-extremes K-037 from6; K:compare-size-extremes K-040 from6; K:count-forward-missing K-019 from15; K:dot-to-dot-sequence K-294 from15;'
        + 'K:same-different-visual K-080; K:compare-groups K-606 from27; K:count-how-many K-006 from6; K:numeral-formation K-252 from14; K:numeral-formation K-467 from14;'
        + 'K:before-after-back K-308 from16; K:compare-groups K-008 from8; K:compare-groups K-009 from8; K:same-different-visual K-062; K:shadow-closure K-069;'
        + 'K:shadow-closure K-057; K:same-different-visual K-058',
      math: 'K:count-how-many K-002 from3; K:count-how-many K-004 from4; K:count-how-many K-006 from4; K:count-how-many K-007 from3; K:count-how-many K-024 from25;'
        + 'K:count-how-many K-027 from25; K:count-out-n K-011 from5; K:count-out-n K-005 from5; K:one-to-one K-012 from3; K:conservation K-445 from9;'
        + 'K:scene-search K-371 from10; K:scene-search K-059 from2; K:count-sides K-075 from11;'
        + 'K:count-sides K-076 from11; K:compare-groups K-641 from8; K:compare-groups K-008 from8; K:compare-groups K-009 from8; K:compare-groups K-010 from8;'
        + 'K:one-more-one-less K-443 from9; K:compare-size-extremes K-032 from6; K:compare-size-extremes K-035 from6; K:order-by-size K-034 from6; K:order-by-size K-033 from6;'
        + 'K:order-by-size K-036 from6; K:heavy-light K-038 from6; K:number-bonds-k K-273 from27; K:number-bonds-k K-414 from27; K:number-bonds-k K-415 from27;'
        + 'K:number-bonds-k K-416 from28; K:number-bonds-k K-417 from28; K:number-bonds-k K-635 from28; K:number-bonds-k K-274 from28; K:number-bonds-k K-277 from28;'
        + 'K:number-bonds-k K-454 from27; K:patterns K-046 from18; K:patterns K-047 from18; K:patterns K-048 from18; K:patterns K-049 from18;'
        + 'K:patterns K-053 from18; K:before-after-back K-021 from16; K:before-after-back K-022 from16; K:before-after-back K-023 from16; K:count-on K-444 from26;'
        + 'K:ordinal-position K-336 from17; K:ordinal-position K-320 from17; K:ordinal-position K-031 from17; K:ordinal-position K-030 from17; K:combine-groups K-028 from22;'
        + '2:share-and-group K-639 from23; K:classify-count-kinds K-013 from20; K:tally-marks K-014 from21; K:estimate K-029 from15;'
        + '2:solids-in-real-life K-644 from11; K:position-words K-064; K:position-words K-066 from2; K:position-words K-067; K:mirror-image K-063 from12;'
        + 'K:teen-numbers K-637 from25; K:count-how-many K-640 from25; K:teen-numbers K-448 from24; K:teen-numbers K-634 from25; K:teen-numbers K-627 from24;'
        + '1:measure-length-units G1-139 from7; 1:picture-graphs-sort-count G1-142 from21; 1:picture-graphs-sort-count G1-146 from21',
      numbers: 'K:one-to-one K-012 from3; K:count-how-many K-007 from3; K:scene-search K-059 from2; K:scene-search K-070 from2; K:subitize K-018 from4;'
        + 'K:count-sides K-075 from11; K:compare-groups K-010 from8; K:compare-size-extremes K-079 from6; K:compare-size-extremes K-037 from6; K:compare-size-extremes K-040 from6;'
        + 'K:classify-count-kinds K-060 from20; K:tally-marks K-015 from21; K:tally-marks K-025 from21; K:compare-groups K-606 from27; K:count-forward-missing K-019 from15;'
        + 'K:count-forward-missing K-020 from25; K:before-after-back K-022 from16; K:ordinal-position K-320 from17; K:ordinal-position K-030 from17; K:number-bonds-k K-635 from28;'
        + 'K:number-bonds-k K-277 from28; K:number-bonds-k K-454 from27; K:heavy-light K-038 from6; K:scene-search K-371 from10; K:shape-naming K-265 from10;'
        + 'K:dot-to-dot-sequence K-295 from26; K:numeral-formation K-467 from14; K:compare-groups K-346 from8; K:mirror-image K-063 from12; K:teen-numbers K-637 from25;'
        + 'K:teen-numbers K-634 from25; 1:sort-three-groups G1-160 from20; 1:patterns-missing G1-155 from19',
      logic: 'K:matrix-logic K-068; K:shadow-closure K-069; K:shadow-closure K-057; K:same-different-visual K-058; K:same-different-visual K-062;'
        + 'K:same-different-visual K-078; K:grid-copy K-286; K:category-odd-one-out K-043',
      closing: 'K:mazes K-405; K:mazes K-406; K:mazes K-407; K:mazes K-413; K:mazes K-408;'
        + 'K:spot-the-difference K-061; K:spot-the-difference K-398; K:spot-the-difference K-399; K:shadow-closure K-057; K:same-different-visual K-062;'
        + 'K:same-different-visual K-058; K:dot-to-dot-sequence K-285 from15; K:dot-to-dot-sequence K-296 from15; K:patterns K-077 from18; K:patterns K-050 from18;'
        + 'K:patterns K-052 from18; K:colour-by-number K-266 from14; K:mazes K-411; K:mazes K-242; K:spot-the-difference K-400;'
        + 'K:grid-copy K-286; K:shadow-closure K-069; K:grid-copy K-502; K:dot-to-dot-sequence K-295 from26; K:classify-count-kinds K-060 from20;'
        + 'K:scene-search K-070 from2; 1:patterns-missing G1-155 from19',
    },
  },
};
