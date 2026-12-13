/**
 * The worksheet types the Swedish week lessons (vikarielektioner, one for every week of a plan) are chosen from: per
 * school year (K = förskoleklass, 1-3 = årskurs 1-3), per subject, per kind of phase, 'point type [from<week>]
 * [to<week>] [once]' separated by ';'. Read by lists/build-sv-weeks.js.
 *
 * `from<n>` = not before week n even where the placement rule allows it (scripts/sub-plans/position.js): a point's
 * first lesson may come early in the year while one of its pages belongs to a later lesson of the same point (the
 * letters of årskurs 1 come stage by stage, ljudningsordningen in scripts/readers/scope.sv.js; the subtraction pages
 * with tiotalsövergång come in week 20), and in årskurs 1 a page with whole sentences to read waits until the class
 * reads words. `to<n>` = not after week n (the warm-ups of the first months).
 *
 * Chosen from the pages themselves: pages a class does alone at their seats after one example, with directions short
 * enough to read aloud, nothing that needs scissors, glue, dice, rulers or anything beyond pencils and crayons, no
 * experiment, nothing the class teacher must lead (a class survey, a talk about the children's own families); types
 * with several published pages (a page is handed out once per school year). Left out, with the reason: EXCLUDED in
 * lists/build-sv-weeks.js.
 *
 * Kinds: matematik morning · math (the main page) · numbers|problems|logic · closing; svenska morning ·
 * reading|phonics|writing (the main page) · another of the three or logic · closing. `logic` (klura: matching a
 * picture to its shadow, finding twins) is the second page of a förskoleklass lesson in the first weeks, before the
 * plans have taught enough to review.
 *
 * Svenska åk 3 (plan-3-literacy, 2026-12-10) got its `3.literacy` pool on 2026-12-13; its two groups stand at the end of
 * the order in lists/build-sv-weeks.js, so the lessons before them kept their pages. A later plan (NO, SO) is added
 * the same way.
 */
'use strict';
module.exports = {
  K: {
    math: {
      morning: 'K:same-different-visual K-039 to10; K:same-different-visual K-044 to10; K:compare-size-extremes K-037;'
        + 'K:compare-size-extremes K-040; K:subitize K-018; K:subitize K-017; K:count-how-many K-002; K:numeral-formation K-237; K:numeral-formation K-467 from14; K:dot-to-dot-sequence K-294;'
        + 'K:count-forward-missing K-019; K:before-after-back K-308 from20',
      math: 'K:scene-search K-059; K:scene-search K-070; K:position-words K-064; K:position-words K-065; K:compare-size-extremes K-032; K:compare-size-extremes K-035; K:order-by-size K-033; K:order-by-size K-034; K:order-by-size K-036;'
        + 'K:heavy-light K-038; K:patterns K-046; K:patterns K-047; K:patterns K-048; K:patterns K-049; K:patterns K-053; K:one-to-one K-012;'
        + 'K:count-how-many K-004; K:count-how-many K-006; K:count-how-many K-007; K:count-out-n K-005; K:count-out-n K-011; K:compare-groups K-008; K:compare-groups K-009; K:compare-groups K-010; K:compare-groups K-641;'
        + 'K:shape-naming K-368; K:count-sides K-076; K:mirror-image K-063; K:draw-shapes K-372; K:before-after-back K-021; K:before-after-back K-022; K:before-after-back K-023;'
        + 'K:ordinal-position K-030; K:ordinal-position K-320; K:classify-count-kinds K-013; K:classify-count-kinds K-060; K:combine-groups K-028; K:estimate K-029;'
        + 'K:number-bonds-k K-243; K:number-bonds-k K-274; K:number-bonds-k K-276; K:number-bonds-k K-454; K:number-bonds-k K-635',
      logic: 'K:shadow-closure K-057 to8; K:shadow-closure K-069 to8; K:matrix-logic K-068 to10; K:same-different-visual K-062 to8; K:same-different-visual K-058 to8; K:spot-the-difference K-061 to8',
      numbers: 'K:position-words K-066 from5; K:position-words K-067 from5; K:category-odd-one-out K-043 from5; K:compare-size-extremes K-037; K:compare-size-extremes K-079; K:scene-search K-059; K:scene-search K-070; K:subitize K-018; K:count-sides K-075; K:compare-groups K-606 from14;'
        + 'K:count-forward-missing K-020 from24; K:number-bonds-k K-273; K:numeral-formation K-251; K:heavy-light K-038; K:mirror-image K-063; K:one-to-one K-012;'
        + 'K:count-out-n K-005; K:count-how-many K-007; K:compare-size-extremes K-040; K:order-by-size K-036; K:before-after-back K-022; K:number-bonds-k K-414; K:number-bonds-k K-415;'
        + 'K:number-bonds-k K-416; K:number-bonds-k K-417; K:number-bonds-k K-277; K:classify-count-kinds K-060; K:patterns K-049',
      closing: 'K:mazes K-405; K:mazes K-406; K:mazes K-407; K:mazes K-413; K:mazes K-411 from22; K:spot-the-difference K-398; K:spot-the-difference K-399; K:spot-the-difference K-400;'
        + 'K:shadow-closure K-069; K:same-different-visual K-062; K:same-different-visual K-058; K:dot-to-dot-sequence K-285; K:patterns K-050; K:patterns K-052; K:patterns K-077; K:matrix-logic K-068; K:pre-writing-strokes K-430 from12;'
        + 'K:pre-writing-strokes K-427 from12; K:pre-writing-strokes K-432 from12; K:dot-to-dot-sequence K-295 from22; K:same-different-visual K-080; K:mazes K-408',
    },
    literacy: {
      morning: 'K:same-different-visual K-044 to8; K:same-different-visual K-080 to8; K:same-different-visual K-039 to8; K:shadow-closure K-057 to8; K:matrix-logic K-068 to8; K:pre-writing-strokes K-244; K:pre-writing-strokes K-245; K:pre-writing-strokes K-246;'
        + 'K:pre-writing-strokes K-385; K:pre-writing-strokes K-386; K:pre-writing-strokes K-387; K:pre-writing-strokes K-419; K:pre-writing-strokes K-420; K:pre-writing-strokes K-421; K:pre-writing-strokes K-422;'
        + 'K:pre-writing-strokes K-426; K:letter-identification K-229; K:letter-formation K-238; K:word-sentence-tracing K-289 from13',
      logic: 'K:same-different-visual K-062 to8; K:same-different-visual K-058 to8; K:shadow-closure K-069 to8; K:spot-the-difference K-061 to8',
      phonics: 'K:spoken-written-words K-738 from3; K:rhyme K-232; K:rhyme K-352; K:count-syllables K-233; K:count-syllables K-234; K:beginning-sounds K-228; K:beginning-sounds K-221 from10;'
        + 'K:beginning-sounds K-730 from15; K:beginning-sounds K-731 from15; K:beginning-sounds K-733 from16; K:sound-position K-226 from12; K:segment-phonemes K-329; K:onset-rime-blend K-729;'
        + 'K:letter-case K-222; K:vowels-consonants K-230; K:alphabet-order K-223',
      reading: 'K:position-words K-066 to6; K:position-words K-067 to6; K:category-sort K-042; K:category-sort K-235; K:category-odd-one-out K-043; K:opposites K-351; K:story-sequencing K-379; K:story-sequencing K-743 from14; K:story-who-where K-742;'
        + 'K:book-parts K-741; K:talk-rules K-735; K:fact-book-or-story-book K-744',
      writing: 'K:write-my-name K-736; K:tell-an-experience K-737; K:all-about-me-personal K-323; K:all-about-me-personal K-342; K:letter-formation K-278; K:word-sentence-tracing K-290;'
        + 'K:word-sentence-tracing K-284; K:word-sentence-tracing G1-430; K:pre-writing-strokes K-424; K:pre-writing-strokes K-431',
      closing: 'K:mazes K-405; K:mazes K-406; K:mazes K-407; K:mazes K-408; K:mazes K-409 from14; K:mazes K-410 from14; K:mazes K-412 from10; K:spot-the-difference K-399; K:spot-the-difference K-398;'
        + 'K:spot-the-difference K-400; K:shadow-closure K-057; K:shadow-closure K-069; K:pre-writing-strokes K-425; K:pre-writing-strokes K-428; K:alphabet-order K-309; K:pre-writing-strokes K-418;'
        + 'K:pre-writing-strokes K-423; K:pre-writing-strokes G1-429; K:pre-writing-strokes G1-433; K:pre-writing-strokes G1-431; K:same-different-visual K-039; K:category-odd-one-out K-043; K:matrix-logic K-068',
    },
  },
  1: {
    math: {
      morning: 'K:numeral-formation K-237 to10; K:count-forward-missing K-019 to12; K:count-forward-missing K-020; K:dot-to-dot-sequence K-295; K:dot-to-dot-sequence K-296 from10; K:before-after-back K-023 to12;'
        + 'K:subitize K-018 to6; 1:fluency-within-20 G1-214; 1:fluency-within-20 G1-208 from12; 1:fluency-within-20 G1-216 from14; 1:fluency-within-20 G1-217 from16; 1:missing-number-equations G1-218;'
        + '1:number-of-the-day G1-243; 1:number-of-the-day G1-255 from16; 1:count-on-back-hops G1-294 from8; 1:number-words G1-223; 1:doubles-halves G1-287 from17; K:count-forward-missing K-632 from24',
      math: 'K:number-bonds-k K-274 to12; K:number-bonds-k K-276 to12; K:number-bonds-k K-456 to14; K:count-how-many K-027 to10; K:ordinal-position K-336 to10; K:compare-groups K-606 to8;'
        + '1:add-within-10-models G1-110; 1:add-within-10-models G1-101; 1:add-within-10-models G1-102; 1:subtract-cross-out G1-103; 1:subtract-cross-out G1-104;'
        + '1:count-on-back-hops G1-116; 1:count-on-back-hops G1-117; 1:count-on-back-hops G1-118; 1:count-on-back-hops G1-119; 1:make-10 K-457; 1:make-10 G1-106;'
        + '1:fact-families G1-219; 1:fact-families G1-221; 1:fact-families G1-209; 1:fact-families G1-220 from21; 1:fact-families G1-566; 1:missing-number-equations G1-215 from14;'
        + '1:add-three-addends G1-445; 1:add-three-addends G1-112; 1:number-walls G1-266; 1:number-walls G1-268; 1:number-walls G1-246; 1:number-walls G1-267 from16; 1:number-walls G1-289 from20;'
        + '1:shape-attributes G1-381; 1:shape-attributes G1-382; 1:measure-length-units G1-139; 1:measure-length-units G1-140; 1:units-give-different-numbers G1-676;'
        + '1:number-line-placement G1-274; 1:number-line-placement G1-275; 1:number-line-placement G1-276; 1:number-line-placement G1-138;'
        + '1:doubles-halves G1-288 from17; 1:doubles-halves G1-286 from17; 1:doubles-halves G1-270 from17; 1:odd-even-pairs G1-370 from18; 1:odd-even-pairs G1-351 from18; 1:near-doubles G1-449;'
        + '1:fluency-within-20 G1-439 from20; 1:fluency-within-20 G1-556 from20; 1:fluency-within-20 G1-561 from19; 1:true-false-equations G1-443; 1:days-months-seasons G1-320; 1:days-months-seasons G1-321;'
        + '1:ordinal-numbers G1-315; 1:ordinal-numbers G1-317; 1:time-read G1-148; 1:time-read G1-149; 1:time-set-hands G1-233; 1:time-set-hands G1-234;'
        + '1:picture-graphs-sort-count G1-141; 1:picture-graphs-sort-count G1-146; 1:bar-graphs G1-143; 1:bar-graphs G1-147; 1:count-on-back-hops G1-677 from21',
      numbers: 'K:compare-groups K-641 to10; K:count-sides K-075 to10; K:teen-numbers K-627 from14; K:teen-numbers K-637 from14; 1:number-words G1-210; 1:number-words G1-225; 1:number-of-the-day G1-256 from20;'
        + '1:ordinal-numbers G1-316; 1:days-months-seasons G1-319; K:ordinal-position K-320 to14; K:number-bonds-k K-414; K:number-bonds-k K-415; K:number-bonds-k K-416; K:number-bonds-k K-417; K:estimate K-029;'
        + 'K:classify-count-kinds K-060; K:count-sides K-076 to14; 1:add-three-addends G1-112; 1:shape-attributes G1-383 from14; 1:number-line-placement G1-248; 1:doubles-halves G1-271 from20; 1:number-line-placement G1-277 from20; 1:picture-graphs-sort-count G1-142; 1:bar-graphs G1-144',
      problems: '1:word-problems G1-238 from10; 1:word-problems G1-240 from10; 1:word-problems G1-213 from12; 1:word-problems G1-239 from14; 1:word-problems G1-241 from16; 1:word-problems G1-567 from27;'
        + '1:word-problems G1-568 from27; 1:word-problems G1-569 from27; 1:word-problems G1-572 from28; 1:add-three-addends G1-570 from16; 1:true-false-equations G1-443',
      closing: 'K:mazes K-411; K:patterns K-053 to12; K:matrix-logic K-068; K:spot-the-difference K-398; K:spot-the-difference K-400; K:dot-to-dot-sequence K-285; 1:make-10 G1-427;'
        + '1:patterns-missing G1-155 from12; 1:count-on-back-hops G1-294 from8; 1:tangram-compose G1-355; K:mazes K-413; K:same-different-visual K-044; K:shadow-closure K-069; K:before-after-back K-308;'
        + '1:mazes G1-420; 1:mazes G1-422; 1:find-the-differences G1-413; 1:picture-sudoku G1-158 from10',
    },
    literacy: {
      morning: 'K:letter-formation K-238; K:letter-formation K-278; K:pre-writing-strokes K-246 to10; K:pre-writing-strokes K-247 to10; K:word-sentence-tracing K-289 to12; K:word-sentence-tracing K-290;'
        + 'K:word-sentence-tracing K-284 from8; K:word-sentence-tracing K-311 from14; K:letter-identification K-229 to10; K:letter-case K-222 to14; K:alphabet-order K-223 to16;'
        + '1:rhyming G1-309; 1:syllables-split G1-305; 1:phoneme-boxes G1-312',
      phonics: 'K:rhyme K-352 to8; K:count-syllables K-233 to8; K:beginning-sounds K-221 to10; K:beginning-sounds K-228 to10; K:sound-position K-226 to14; K:segment-phonemes K-329 to12;'
        + 'K:segment-phonemes K-318; K:segment-phonemes K-330; 1:letter-sound-intro G1-710; 1:letter-sound-intro G1-711; 1:letter-sound-intro G1-714 from8; 1:letter-sound-intro G1-716 from8;'
        + '1:letter-sound-intro G1-719 from14; 1:letter-sound-intro G1-720 from14; 1:letter-sound-intro G1-724 from21; 1:letter-sound-intro G1-725 from21; 1:rhyming G1-343; 1:rhyming G1-345;'
        + '1:phoneme-boxes G1-314; 1:syllables-split G1-325; 1:syllables-split G1-326; 1:syllables-split G1-327; 1:syllable-vowel G1-329; 1:blends-start G1-715; 1:long-or-short-vowel G1-729',
      reading: 'K:category-sort K-235 to8; K:story-sequencing K-379 to10; 1:word-families-syllable-reading G1-330 from8; 1:word-families-syllable-reading G1-306 from8;'
        + '1:word-families-syllable-reading G1-332 from8; 1:word-families-syllable-reading G1-331 from12; 1:word-families-syllable-reading G1-334 from14; 1:word-families-syllable-reading G1-333 from14;'
        + '1:read-and-follow G1-251; 1:read-and-follow G1-338; 1:read-and-follow G1-252; 1:read-and-follow G1-308; 1:read-and-follow G1-340; 1:read-and-follow G1-341; 1:read-and-follow G1-410;'
        + '1:cloze G1-350; 1:cloze G1-368; 1:cloze G1-366; 1:question-words G1-373; 1:question-words G1-374; 1:question-words G1-375; 1:story-sequencing G1-400; 1:story-sequencing G1-402;',
      writing: 'K:word-sentence-tracing G1-430 to10; 1:spell-picture-words G1-258 from8; 1:spell-picture-words G1-259 from8; 1:spell-picture-words G1-301 from10; 1:spell-picture-words G1-304 from10;'
        + '1:spell-picture-words G1-303 from12; 1:spell-picture-words G1-291 from14; 1:spell-picture-words G1-260 from20; 1:unscramble-sentence G1-249; 1:unscramble-sentence G1-282; 1:unscramble-sentence G1-302;'
        + '1:unscramble-sentence G1-283 from24; 1:story-sequencing G1-401; 1:write-about-myself G1-740; 1:show-and-tell G1-737',
      closing: 'K:mazes K-405; K:mazes K-406; K:mazes K-407; K:mazes K-409; K:mazes K-410; K:mazes K-412; K:spot-the-difference K-399; K:shadow-closure K-057; K:story-sequencing K-379;'
        + '1:rhyming G1-346 from14; K:alphabet-order K-309; K:category-odd-one-out K-043 to10; K:opposites K-351; 1:mazes G1-421; 1:mazes G1-423; 1:mazes G1-424; 1:find-the-differences G1-415; 1:picture-analogies G1-157',
    },
  },
  2: {
    math: {
      morning: '1:fluency-within-20 G1-216; 1:fluency-within-20 G1-217; 1:fluency-within-20 G1-208; 1:missing-number-equations G1-215; 1:number-of-the-day G1-257; 1:number-of-the-day G1-256;'
        + '1:doubles-halves G1-271; 1:doubles-halves G1-298; 1:doubles-halves G1-299; 1:count-on-back-hops G1-294; 1:number-words G1-224; 1:number-words G1-227; 2:skip-count-5-10-100 G2-304; 2:skip-count-5-10-100 G2-314;'
        + '3:times-tables G3-364; 3:times-tables G3-365; 3:times-tables G3-366; 2:odd-even G2-218; 1:hundreds-chart G1-129; 1:one-ten-more-less G1-131; 1:one-ten-more-less G1-132;'
        + '1:skip-counting G1-123; 1:skip-counting G1-124; 1:skip-counting G1-125; 1:mental-math-to-100 G1-558; 1:mental-math-to-100 G1-559; 1:mental-math-to-100 G1-446 from8',
      math: '1:tens-and-ones G1-563; 1:tens-and-ones G1-564; 2:bundle-ten-ones G2-404; 2:bundle-ten-ones G1-560; 1:hundreds-chart G1-310; 1:hundreds-chart G1-347; 1:hundreds-chart G1-130; 1:hundreds-chart G1-348;'
        + '2:hundreds-chart-moves G2-321; 2:hundreds-chart-moves G2-322; 2:hundreds-chart-moves G2-323; 2:number-line-not-from-zero G2-305; 2:number-line-not-from-zero G2-310; 2:number-line-not-from-zero G2-395;'
        + '2:odd-even G2-351; 2:odd-even G2-352; 1:mental-math-to-100 G1-557; 1:mental-math-to-100 G2-504; 1:open-number-line G1-438; 1:open-number-line G2-500; 1:open-number-line G2-501;'
        + '2:add-with-blocks G1-573; 2:subtract-with-blocks G2-513; 2:add-sub-within-100-practice G2-313; 1:number-walls G1-267; 1:number-walls G1-289;'
        + '1:coins G1-229; 1:coins G1-231; 1:coins G1-232; 1:coins G1-211; 2:shopping-money G2-291; 2:shopping-money G2-292; 2:shopping-money G2-293; 2:shopping-money G2-294; 2:shopping-money G2-631;'
        + '2:measure-with-ruler G2-235; 2:compare-lengths G2-236; 2:time-5-min-quarter G2-249; 2:time-5-min-quarter G2-250; 1:time-set-hands G1-235; 1:time-set-hands G1-236; 1:time-read G1-477;'
        + '2:calendar G2-296; 2:calendar G2-297; 2:calendar G2-277; 2:equal-groups-times G2-210; 2:equal-groups-times G2-213; 2:arrays G2-211; 2:arrays G2-212;'
        + '3:mult-equal-groups G3-301; 3:mult-equal-groups G3-302; 3:mult-number-line G3-308; 3:commutative G3-314; 2:2d-attributes G2-241; 2:flat-or-solid G2-244; 2:solids-in-real-life G2-243; 2:solids-in-real-life K-644;'
        + '2:symmetry-line G2-247; 2:symmetry-line G2-248; 2:grid-coordinates G2-279; 2:grid-coordinates G2-302; 2:grid-coordinates G2-308; 2:bar-graphs G2-237; 2:bar-graphs G2-239; 2:line-plots G2-240;'
        + '2:scaled-pictograph G2-238; 3:scaled-graphs G3-332; 3:scaled-graphs G3-333; 1:doubles-halves G1-451; 3:elapsed-duration G2-633',
      numbers: '1:compare-order-two-digit G1-137; 1:skip-counting G1-278; 1:skip-counting G1-279; 1:skip-counting G1-280; 2:calendar G2-298; 2:calendar G2-312; 1:coins G1-230; 3:times-tables G3-358 from24;'
        + '3:commutative G3-410 from24; 2:3d-faces-edges-vertices G2-242; 2:3d-faces-edges-vertices G2-245; 2:symmetry-complete G1-432; 1:days-months-seasons G1-321; 1:time-read G1-148; 1:time-read G1-149',
      problems: '1:word-problems G1-567; 1:word-problems G1-568; 1:word-problems G1-569; 1:word-problems G1-571; 1:word-problems G1-572; 1:word-problems G1-511; 1:add-three-addends G1-570;'
        + '2:two-step-word-problems G2-506; 2:two-step-word-problems G2-509; 2:two-step-word-problems G2-510; 2:two-step-word-problems G2-511; 2:two-step-word-problems G2-512; 2:compare-lengths G2-518;'
        + '2:shopping-money G2-290; 2:shopping-money G2-295; 2:shopping-money G2-276',
      closing: '1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:mazes G1-424; 1:mazes G1-425; 1:find-the-differences G1-413; 1:find-the-differences G1-415; 1:picture-sudoku G1-158; 1:picture-analogies G1-157;'
        + '2:skip-count-5-10-100 G2-392; 2:add-sub-within-100-practice G2-393; 1:make-10 G1-427; 1:patterns-missing G1-155; 2:symmetry-complete G2-266; 2:symmetry-complete G2-267; 2:tangram-orientation G2-347;'
        + '1:skip-counting G1-285; 2:skip-count-5-10-100 G2-304; K:mazes K-411; K:mazes K-413; K:spot-the-difference K-400; 2:grid-coordinates G2-302; 1:hundreds-chart G1-348; K:dot-to-dot-sequence K-296',
    },
    literacy: {
      morning: '1:letter-sound-intro G1-727; 1:tricky-words-said-was-of-could G1-728; 1:syllables-split G1-326; 1:syllables-split G1-327; 1:syllables-split G1-328; 1:rhyming G1-344; 1:rhyming G1-345; 1:rhyming G1-346;'
        + '1:long-or-short-vowel G1-729; 1:spell-picture-words G1-260; 1:spell-picture-words G1-291; 1:spell-picture-words G1-303; 2:synonyms G2-358; 2:synonyms G2-373; 2:compound-words G2-330; 1:question-words G1-374',
      phonics: '2:spelling-rules G2-704; 2:spelling-rules G2-705; 2:spelling-rules G2-707; 2:m-or-mm G2-708; 2:vowel-length-word-pairs G2-706; 2:short-or-long-vowel G2-703; 2:hard-and-soft-vowels G2-719;'
        + '2:sj-sound G2-720; 2:tj-sound G2-721; 2:sj-or-tj G2-723; 2:j-sound G2-722; 2:compound-words G2-332; 2:synonyms G2-373; 2:two-meanings-in-sentences G2-724; 2:articles-definite-indefinite G2-717;'
        + '2:plural-nouns G2-349; 2:compare-with-adjectives G2-718; 2:spoken-and-written-language G2-729',
      reading: '1:read-and-follow G1-339; 1:read-and-follow G1-342; 1:read-and-follow G1-409; 1:read-and-follow G1-411; 1:read-and-follow G1-242; 1:cloze G1-367; 1:story-key-details G1-739;'
        + '1:info-text-key-details G1-745; 2:read-and-answer G2-254; 2:read-and-answer G2-269; 2:read-and-answer G2-270; 2:read-and-answer G2-271; 2:read-and-answer G2-272; 2:read-and-answer G2-273;'
        + '2:cloze-context G2-350; 2:reading-in-phrases G2-710; 2:hard-words-detective G2-712; 2:pictures-in-the-head G2-713; 2:questions-on-and-between-lines G2-714; 2:text-features G2-738;'
        + '2:mystery-animal G2-343; 2:compare-two-animals G2-342; 2:steps-in-order G2-740',
      writing: '1:unscramble-sentence G1-283; 1:unscramble-sentence G1-302; 1:story-sequencing G1-401; 2:sentence-boundaries G2-274; 2:sentence-boundaries G2-281; 2:sentence-boundaries G2-282; 2:sentence-boundaries G2-307;'
        + '2:sentence-boundaries G2-311; 2:sentence-types G2-725; 2:question-words G2-356; 2:question-words G2-357; 2:describe-a-picture G2-278; 2:describe-a-picture G2-299; 2:describe-a-picture G2-300;'
        + '2:retell-with-starters G2-378; 2:capitals-special-names G2-726; 2:describe-a-character G2-734; 2:write-story-three-parts G2-736; 1:list-and-note G1-741; 1:write-about-myself G1-740',
      closing: '1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:mazes G1-423; 1:mazes G1-424; 1:mazes G1-425; 1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:find-the-differences G1-414;'
        + '1:find-the-differences G1-415; 1:picture-sudoku G1-158; 1:picture-analogies G1-157; 1:rhyming G1-346; K:mazes K-409; K:mazes K-410; K:spot-the-difference K-398;'
        + '1:read-and-follow G1-342; 1:syllables-split G1-328; 2:two-meanings-in-sentences G2-724; 1:question-words G1-375; 2:compound-words G2-331; 2:compound-words G2-333',
    },
  },
  3: {
    math: {
      morning: '2:skip-count-5-10-100 G2-304; 2:skip-count-5-10-100 G2-314; 3:times-tables G3-364; 3:times-tables G3-365; 3:times-tables G3-366; 3:times-tables G3-367 from10; 3:times-tables G3-368 from10;'
        + '3:times-tables G3-405 from10; 3:times-tables G3-402 from10; 3:times-tables G3-403 from10; 3:times-tables G3-404 from10; 3:times-tables G3-358; 3:times-tables G3-407;'
        + '1:mental-math-to-100 G1-446; 1:mental-math-to-100 G1-558; 1:mental-math-to-100 G1-559; 3:rounding G3-387; 3:rounding G3-390; 2:odd-even G2-218; 3:arithmetic-patterns G3-329',
      math: '2:add-sub-within-100-practice G2-313; 2:hundreds-chart-moves G2-323; 3:rounding G3-323; 3:rounding G3-388; 3:rounding G3-391; 3:estimate-by-rounding G3-389; 3:estimate-by-rounding G3-648;'
        + '3:add-sub-by-place-value G3-649; 3:column-regrouping G3-357; 3:column-regrouping G3-359; 3:column-regrouping G3-360; 3:column-regrouping G3-361; 3:column-regrouping G3-362; 3:column-regrouping G3-363;'
        + '3:mult-equal-groups G3-301; 3:mult-equal-groups G3-302; 3:mult-number-line G3-308; 3:commutative G3-314; 3:commutative G3-410; 3:division-sharing G3-309; 3:division-repeated-subtraction G3-310;'
        + '3:mult-div-relationship G3-311; 3:mult-div-relationship G3-312; 3:mult-div-relationship G3-369; 3:division-remainder G3-380; 3:division-remainder G3-381; 3:division-remainder G3-382;'
        + '3:division-remainder G3-383; 3:division-remainder G3-384; 3:time-to-minute G3-354; 3:time-12-24 G3-355; 3:elapsed-duration G3-344; 3:elapsed-duration G2-633; 3:thermometer G3-345;'
        + '3:input-output G3-328; 3:arithmetic-patterns G3-326; 3:arithmetic-patterns G3-327; 3:area-model G3-313; 3:area-model G3-488; 3:area-model G3-489; 3:perimeter G3-337; 3:perimeter G3-490;'
        + '3:same-area G3-338; 3:same-perimeter G3-339; 3:right-angles G3-341; 3:classify-quadrilaterals G3-340; 3:partition-equal-areas G3-343; 3:fraction-unit-build G3-315; 3:fraction-unit-build G3-316;'
        + '3:compare-fractions G3-319; 3:fraction-of-set G3-320; 3:whole-from-unit G3-321; 3:volume-cubes G3-346; 3:proportional-tables G3-651; 3:chance-more-likely G3-484;'
        + '3:scaled-graphs G3-332; 3:scaled-graphs G3-333; 3:scaled-graphs G3-334; 3:line-plot-halves G3-335; 3:line-plot-halves G3-493',
      numbers: '3:historical-numerals G3-647; 3:parity-of-sums G3-386; 3:symmetry G3-342; 2:grid-coordinates G2-303; 2:calendar G2-312; 3:times-tables G3-491; 3:times-tables G3-483 from10;'
        + '3:times-tables G3-482 from10; 3:rounding G3-390; 2:3d-faces-edges-vertices G2-246; 3:thermometer G3-345; 2:time-5-min-quarter G2-250',
      problems: '3:muldiv-word-problems G3-370; 3:muldiv-word-problems G3-371; 3:muldiv-word-problems G3-372; 3:muldiv-word-problems G3-373; 3:muldiv-word-problems G3-374; 3:muldiv-word-problems G3-375;'
        + '3:muldiv-word-problems G3-376; 2:two-step-word-problems G2-511; 2:two-step-word-problems G2-512; 2:shopping-money G2-293; 2:shopping-money G2-295; 2:shopping-money G2-631; 2:compare-lengths G2-518',
      closing: '1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:mazes G1-423; 1:mazes G1-424; 1:mazes G1-425; 1:find-the-differences G1-412; 1:find-the-differences G1-414; 1:find-the-differences G1-415;'
        + '1:picture-sudoku G1-158; 2:add-sub-within-100-practice G2-393; 2:skip-count-5-10-100 G2-392; 2:symmetry-complete G2-264; 2:symmetry-complete G2-265; 2:symmetry-complete G2-268;'
        + '2:tangram-orientation G2-347; 3:balance-equations G3-350; 3:arithmetic-patterns G3-329; 3:parity-of-sums G3-386; 3:historical-numerals G3-647; 3:times-tables G3-407; 3:rounding G3-390;'
        + '3:symmetry G3-342; 3:right-angles G3-341; 3:arithmetic-patterns G3-327; 3:same-area G3-338; 3:thermometer G3-345',
    },
    // svenska åk 3 (2026-12-13): the pages of SV-3a/SV-3b (G3-737…784) first in every kind, so a phase reviews the
    // points of the year where it can; then pages of åk 1-2 that a Swedish lesson already hands out with its script
    // (spaced review of åk 2; puzzles to close)
    literacy: {
      morning: '3:commas-in-lists G3-768; 3:words-that-sound-alike G3-771; 3:och-or-att G3-759; 3:capital-or-small-letter G3-769; 3:future-tense G3-742;'
        + '2:synonyms G2-358; 2:compound-words G2-330; 1:long-or-short-vowel G1-729; 2:m-or-mm G2-708; 2:vowel-length-word-pairs G2-706; 2:sj-sound G2-720; 2:tj-sound G2-721; 2:j-sound G2-722;'
        + '2:plural-nouns G2-349; 2:articles-definite-indefinite G2-717; 2:hard-and-soft-vowels G2-719; 2:spoken-and-written-language G2-729; 2:spelling-rules G2-704; 2:two-meanings-in-sentences G2-724',
      reading: '3:story-evidence G3-738; 3:prepare-reading-aloud G3-737; 3:central-message G3-740; 3:characters-actions G3-739; 3:folk-tale-features G3-751; 3:norse-myths G3-754; 3:know-an-author G3-757;'
        + '3:poem-rhyme-simile-repetition G3-755; 3:answer-with-evidence G3-760; 3:text-features-search-tools G3-761; 3:search-words G3-762; 3:who-wrote-it-and-why G3-763; 3:take-notes-and-sort G3-764;'
        + '3:maps-diagrams-photos G3-765; 3:revise-a-story G3-750;'
        + '2:read-and-answer G2-254; 2:read-and-answer G2-269; 2:reading-in-phrases G2-710; 2:hard-words-detective G2-712; 2:text-features G2-738; 2:mystery-animal G2-343; 2:compare-two-animals G2-342',
      phonics: '3:future-tense G3-742; 3:parts-of-speech G3-743; 3:capital-or-small-letter G3-769; 3:end-marks-own-texts G3-767; 3:commas-in-lists G3-768; 3:och-or-att G3-759; 3:words-that-sound-alike G3-771; 3:dictionary-glossary G3-772;'
        + '2:spelling-rules G2-704; 2:m-or-mm G2-708; 2:vowel-length-word-pairs G2-706; 2:hard-and-soft-vowels G2-719; 2:sj-sound G2-720; 2:tj-sound G2-721; 2:j-sound G2-722; 2:two-meanings-in-sentences G2-724;'
        + '2:articles-definite-indefinite G2-717; 2:plural-nouns G2-349; 2:spoken-and-written-language G2-729',
      writing: '3:story-opening G3-744; 3:describe-the-setting G3-745; 3:time-words-in-stories G3-746; 3:dialogue-and-description G3-747; 3:write-a-poem G3-756; 3:comics-and-picture-books G3-758;'
        + '3:write-a-letter-or-invitation G3-779; 3:book-review G3-780; 3:write-for-a-reader G3-784;'
        + '2:sentence-boundaries G2-274; 2:describe-a-picture G2-299; 2:describe-a-character G2-734',
      closing: '1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:mazes G1-423; 1:mazes G1-424; 1:mazes G1-425; 1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:find-the-differences G1-414;'
        + '1:find-the-differences G1-415; 1:picture-sudoku G1-158; 2:two-meanings-in-sentences G2-724; 1:rhyming G1-346; 1:read-and-follow G1-342;'
        + '3:words-that-sound-alike G3-771; 3:commas-in-lists G3-768; 3:och-or-att G3-759; 3:capital-or-small-letter G3-769;'
        + '2:synonyms G2-358; 2:m-or-mm G2-708; 2:plural-nouns G2-349; 2:spoken-and-written-language G2-729; 2:vowel-length-word-pairs G2-706; 2:compound-words G2-330; 2:articles-definite-indefinite G2-717;'
        + '2:sj-sound G2-720; 2:tj-sound G2-721; 2:j-sound G2-722; 2:hard-and-soft-vowels G2-719; K:spot-the-difference K-398; K:spot-the-difference K-399',
    },
  },
};
