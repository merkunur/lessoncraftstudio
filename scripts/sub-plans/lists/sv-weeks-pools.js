/**
 * The worksheet types the Swedish week lessons (vikarielektioner, one for every week of a plan) are chosen from: per
 * school year (K = förskoleklass, 1-3 = årskurs 1-3), per subject, per kind of phase, 'point type [from<week>]
 * [to<week>] [at<week>,<week>…] [once]' separated by ';'. `at` = this page first in these weeks (the digits of förskoleklass). Read by lists/build-sv-weeks.js.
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
 * the order in lists/build-sv-weeks.js, so the lessons before them kept their pages.
 *
 * NO and SO (2026-12-21): the `science` and `social` pools at the end of this file; kinds morning · science or social (the
 * main page) · logic|reading|writing|drawing · closing. `from<n>` there keeps a point until the week in which the longer
 * year of docs/daily-teaching-system/year/YEAR-ADAPT.sv.science.md / .social.md teaches it, where that is later than
 * today's plan: the units still to come move the live ones, and no lesson may then ask what is not taught yet.
 */
'use strict';
module.exports = {
  K: {
    math: {
      morning: 'K:same-different-visual K-039 to10; K:same-different-visual K-044 to10; K:compare-size-extremes K-037;'
        + 'K:compare-size-extremes K-040; K:subitize K-018; K:subitize K-017; K:count-how-many K-002; K:numeral-formation K-237 at7,9,11,13,15,17,19,21,23,25; K:numeral-formation K-467 from14; K:dot-to-dot-sequence K-294;'
        + 'K:count-forward-missing K-019; K:before-after-back K-308 from20; K:one-more-one-less K-443; K:conservation K-445; K:patterns K-046',
      math: 'K:scene-search K-059; K:scene-search K-070; K:position-words K-064; K:position-words K-065; K:compare-size-extremes K-032; K:compare-size-extremes K-035; K:order-by-size K-033; K:order-by-size K-034; K:order-by-size K-036;'
        + 'K:heavy-light K-038; K:patterns K-046; K:patterns K-047; K:patterns K-048; K:patterns K-049; K:patterns K-053; K:one-to-one K-012;'
        + 'K:count-how-many K-004; K:count-how-many K-006; K:count-how-many K-007; K:count-out-n K-005; K:count-out-n K-011; K:compare-groups K-008; K:compare-groups K-009; K:compare-groups K-010; K:compare-groups K-641;'
        + 'K:shape-naming K-368; K:count-sides K-076; K:mirror-image K-063; K:draw-shapes K-372; K:before-after-back K-021; K:before-after-back K-022; K:before-after-back K-023;'
        + 'K:ordinal-position K-030; K:ordinal-position K-320; K:classify-count-kinds K-013; K:classify-count-kinds K-060; K:combine-groups K-028; K:estimate K-029;'
        + 'K:number-bonds-k K-243; K:number-bonds-k K-274; K:number-bonds-k K-276; K:number-bonds-k K-454; K:number-bonds-k K-635;'
        + 'K:conservation K-445; K:one-more-one-less K-443; K:take-away K-451; K:count-on K-444; K:teen-numbers K-448',
      logic: 'K:shadow-closure K-057 to8; K:shadow-closure K-069 to8; K:matrix-logic K-068 to10; K:same-different-visual K-062 to8; K:same-different-visual K-058 to8; K:spot-the-difference K-061 to8',
      numbers: 'K:position-words K-066 from5; K:position-words K-067 from5; K:category-odd-one-out K-043 from5; K:compare-size-extremes K-037; K:compare-size-extremes K-079; K:scene-search K-059; K:scene-search K-070; K:subitize K-018; K:count-sides K-075; K:compare-groups K-606 from14;'
        + 'K:count-forward-missing K-020 from24; K:number-bonds-k K-273; K:numeral-formation K-251; K:heavy-light K-038; K:mirror-image K-063; K:one-to-one K-012;'
        + 'K:count-out-n K-005; K:count-how-many K-007; K:compare-size-extremes K-040; K:order-by-size K-036; K:before-after-back K-022; K:number-bonds-k K-414; K:number-bonds-k K-415;'
        + 'K:number-bonds-k K-416; K:number-bonds-k K-417; K:number-bonds-k K-277; K:classify-count-kinds K-060; K:patterns K-049;'
        + 'K:conservation K-445; K:one-more-one-less K-443; K:take-away K-451; K:count-on K-444; K:teen-numbers K-637; K:teen-numbers K-627',
      closing: 'K:mazes K-405; K:mazes K-406; K:mazes K-407; K:mazes K-413; K:mazes K-411 from22; K:spot-the-difference K-398; K:spot-the-difference K-399; K:spot-the-difference K-400;'
        + 'K:shadow-closure K-069; K:same-different-visual K-062; K:same-different-visual K-058; K:dot-to-dot-sequence K-285; K:patterns K-050; K:patterns K-052; K:patterns K-077; K:matrix-logic K-068; K:pre-writing-strokes K-430 from12;'
        + 'K:pre-writing-strokes K-427 from12; K:pre-writing-strokes K-432 from12; K:dot-to-dot-sequence K-295 from22; K:same-different-visual K-080; K:mazes K-408;'
        + 'K:mazes K-242; K:mazes K-270; K:scene-search K-371; K:scene-search K-070; K:compare-size-extremes K-079; K:compose-shapes K-358; K:same-different-visual K-044; K:position-words K-067; K:position-words K-064; K:heavy-light K-038; K:spot-the-difference K-397 to4',
    },
    literacy: {
      morning: 'K:same-different-visual K-044 to14; K:same-different-visual K-080 to14; K:same-different-visual K-039 to14; K:shadow-closure K-057 to8; K:matrix-logic K-068 to10;'
        + 'K:listening-to-noises K-903; K:follow-steps-in-order K-934; K:rhyme-and-beat-in-poems K-910; K:long-and-short-words K-904; K:two-words-make-one K-915; K:pre-writing-strokes K-244; K:pre-writing-strokes K-245; K:pre-writing-strokes K-246;'
        + 'K:pre-writing-strokes K-385; K:pre-writing-strokes K-386; K:pre-writing-strokes K-387; K:pre-writing-strokes K-419; K:pre-writing-strokes K-420; K:pre-writing-strokes K-421; K:pre-writing-strokes K-422;'
        + 'K:pre-writing-strokes K-426; K:letter-identification K-229; K:letter-formation K-238; K:word-sentence-tracing K-289; K:pre-writing-strokes K-236',
      logic: 'K:same-different-visual K-062 to14; K:same-different-visual K-058 to14; K:shadow-closure K-069 to8; K:spot-the-difference K-061 to14',
      phonics: 'K:spoken-written-words K-738 from3; K:rhyme K-232; K:rhyme K-352; K:count-syllables K-233; K:count-syllables K-234; K:beginning-sounds K-228; K:beginning-sounds K-221 from10;'
        + 'K:beginning-sounds K-730 from15; K:beginning-sounds K-731 from15; K:beginning-sounds K-733 from16; K:sound-position K-226 from12; K:segment-phonemes K-329; K:onset-rime-blend K-729;'
        + 'K:letter-case K-222; K:vowels-consonants K-230; K:alphabet-order K-223;'
        + 'K:listening-to-noises K-903; K:rhyme-and-beat-in-poems K-910; K:long-and-short-words K-904; K:two-words-make-one K-915; K:syllable-blend-take-away-swap K-912;'
        + 'K:push-the-sounds K-916; K:beginning-sounds K-535 from10',
      reading: 'K:position-words K-066 to6; K:position-words K-067 to6; K:category-sort K-042; K:category-sort K-235; K:category-odd-one-out K-043; K:opposites K-351; K:story-sequencing K-379; K:story-sequencing K-743 from14; K:story-who-where K-742;'
        + 'K:book-parts K-741; K:talk-rules K-735; K:fact-book-or-story-book K-744;'
        // the förskoleklass pages of listening and talking (2026-12-22): what is read aloud stands on the page for the teacher
        + 'K:follow-steps-in-order K-934; K:describe-and-say-more K-928; K:predict-and-find-clues K-940; K:retell-beginning-middle-end K-941; K:characters-in-a-play K-944; K:compare-two-stories K-943;'
        + 'K:print-around-us K-905; K:keep-a-conversation-going K-929; K:ask-for-help K-932; K:words-affect-others K-081; K:fact-text-key-details K-945; K:numbered-steps-how-to K-947;'
        + 'K:posters-persuade K-949; K:books-screens-sounds K-948; K:what-to-share-online K-740; K:ways-to-send-a-message K-739',
      writing: 'K:write-my-name K-736; K:tell-an-experience K-737; K:all-about-me-personal K-323; K:all-about-me-personal K-342; K:letter-formation K-278; K:word-sentence-tracing K-290;'
        + 'K:word-sentence-tracing K-284; K:word-sentence-tracing G1-430; K:pre-writing-strokes K-424; K:pre-writing-strokes K-431',
      closing: 'K:mazes K-405; K:mazes K-406; K:mazes K-407; K:mazes K-408; K:mazes K-409 from26; K:mazes K-410 from26; K:mazes K-412 from10; K:spot-the-difference K-399; K:spot-the-difference K-398;'
        + 'K:spot-the-difference K-400; K:pre-writing-strokes K-425; K:pre-writing-strokes K-428; K:alphabet-order K-309 from26; K:pre-writing-strokes K-418;'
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
      morning: 'K:letter-formation K-279; K:letter-formation K-280; K:letter-formation K-254; K:letter-formation K-255; K:letter-formation K-238; K:letter-formation K-278; K:pre-writing-strokes K-246 to10; K:pre-writing-strokes K-247 to10; K:word-sentence-tracing K-289 to12; K:word-sentence-tracing K-290;'
        + 'K:word-sentence-tracing K-284 from8; K:word-sentence-tracing K-311 from14; K:letter-identification K-229 to10; K:letter-case K-222 to14; K:alphabet-order K-223 to16;'
        + '1:rhyming G1-309; 1:syllables-split G1-305; 1:phoneme-boxes G1-312',
      phonics: '1:rhyming G1-344; K:rhyme K-352 to8; K:count-syllables K-233 to8; K:beginning-sounds K-221 to10; K:beginning-sounds K-228 to10; K:sound-position K-226 to14; K:segment-phonemes K-329 to12;'
        + 'K:segment-phonemes K-318; K:segment-phonemes K-330; 1:letter-sound-intro G1-710; 1:letter-sound-intro G1-711; 1:letter-sound-intro G1-714 from8; 1:letter-sound-intro G1-716 from8;'
        + '1:letter-sound-intro G1-719 from14; 1:letter-sound-intro G1-720 from14; 1:letter-sound-intro G1-724 from21; 1:letter-sound-intro G1-725 from21; 1:rhyming G1-343; 1:rhyming G1-345;'
        + '1:phoneme-boxes G1-314; 1:syllables-split G1-325; 1:syllables-split G1-326; 1:syllables-split G1-327; 1:syllable-vowel G1-329; 1:blends-start G1-715; 1:long-or-short-vowel G1-729',
      reading: '1:repeated-reading G1-786; 1:retell-and-lesson G1-581; 1:feeling-and-sense-words G1-582; 1:read-and-follow G1-339; 1:cloze G1-367; K:category-sort K-235 to8; K:story-sequencing K-379 to10; 1:word-families-syllable-reading G1-330 from8; 1:word-families-syllable-reading G1-306 from8;'
        + '1:word-families-syllable-reading G1-332 from8; 1:word-families-syllable-reading G1-331 from12; 1:word-families-syllable-reading G1-334 from14; 1:word-families-syllable-reading G1-333 from14;'
        + '1:read-and-follow G1-251; 1:read-and-follow G1-338; 1:read-and-follow G1-252; 1:read-and-follow G1-308; 1:read-and-follow G1-340; 1:read-and-follow G1-341; 1:read-and-follow G1-410;'
        + '1:cloze G1-350; 1:cloze G1-368; 1:cloze G1-366; 1:question-words G1-373; 1:question-words G1-374; 1:question-words G1-375; 1:story-sequencing G1-400; 1:story-sequencing G1-402;',
      writing: ' K:word-sentence-tracing G1-430 to10; 1:spell-picture-words G1-258 from8; 1:spell-picture-words G1-259 from8; 1:spell-picture-words G1-301 from10; 1:spell-picture-words G1-304 from10;'
        + '1:spell-picture-words G1-303 from12; 1:spell-picture-words G1-291 from14; 1:spell-picture-words G1-260 from20; 1:unscramble-sentence G1-249; 1:unscramble-sentence G1-282; 1:unscramble-sentence G1-302;'
        + '1:unscramble-sentence G1-283 from24; 1:story-sequencing G1-401; 1:write-about-myself G1-740; 1:show-and-tell G1-737',
      closing: '1:mazes G1-420 from14; 1:find-the-differences G1-412 from8; K:mazes K-405; K:mazes K-406; K:mazes K-407; K:mazes K-409; K:mazes K-410; K:mazes K-412; K:spot-the-difference K-399; K:shadow-closure K-057; K:story-sequencing K-379;'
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
      morning: '1:alphabetical-order G1-263; K:singular-plural K-303 to20; 2:sentence-boundaries G2-311; 1:letter-sound-intro G1-727; 1:tricky-words-said-was-of-could G1-728; 1:syllables-split G1-326; 1:syllables-split G1-327; 1:syllables-split G1-328; 1:rhyming G1-344; 1:rhyming G1-345; 1:rhyming G1-346;'
        + '1:long-or-short-vowel G1-729; 1:spell-picture-words G1-260; 1:spell-picture-words G1-291; 1:spell-picture-words G1-303; 2:synonyms G2-358; 2:synonyms G2-373; 2:compound-words G2-330; 1:question-words G1-374',
      phonics: '2:compound-or-two-words G2-001; 2:compound-words G2-332; 1:joining-words G1-594; 2:verb-forms G2-335; 2:word-classes G2-285; 2:spelling-rules G2-704; 2:spelling-rules G2-705; 2:spelling-rules G2-707; 2:m-or-mm G2-708; 2:vowel-length-word-pairs G2-706; 2:short-or-long-vowel G2-703; 2:hard-and-soft-vowels G2-719;'
        + '2:sj-sound G2-720; 2:tj-sound G2-721; 2:sj-or-tj G2-723; 2:j-sound G2-722; 2:compound-words G2-332; 2:synonyms G2-373; 2:two-meanings-in-sentences G2-724; 2:articles-definite-indefinite G2-717;'
        + '2:plural-nouns G2-349; 2:compare-with-adjectives G2-718; 2:spoken-and-written-language G2-729',
      reading: '2:rhyme-repeat-and-beat G2-768; 2:read-and-answer G2-270; 2:read-and-answer G2-271; 2:read-and-answer G2-272; 2:read-and-answer G2-273; 1:parts-of-digital-texts G1-890; 2:diagram-and-text G2-524; 1:read-and-follow G1-339; 1:read-and-follow G1-342; 1:read-and-follow G1-409; 1:read-and-follow G1-411; 1:read-and-follow G1-242; 1:cloze G1-367; 1:story-key-details G1-739;'
        + '1:info-text-key-details G1-745; 2:read-and-answer G2-254; 2:read-and-answer G2-269; 2:read-and-answer G2-270; 2:read-and-answer G2-271; 2:read-and-answer G2-272; 2:read-and-answer G2-273;'
        + '2:cloze-context G2-350; 2:reading-in-phrases G2-710; 2:hard-words-detective G2-712; 2:pictures-in-the-head G2-713; 2:questions-on-and-between-lines G2-714; 2:text-features G2-738;'
        + '2:mystery-animal G2-343; 2:compare-two-animals G2-342; 2:steps-in-order G2-740',
      writing: '2:expansion-test G2-892; 2:sentence-boundaries G2-281; 1:unscramble-sentence G1-283; 1:unscramble-sentence G1-302; 1:story-sequencing G1-401; 2:sentence-boundaries G2-274; 2:sentence-boundaries G2-281; 2:sentence-boundaries G2-282; 2:sentence-boundaries G2-307;'
        + '2:sentence-boundaries G2-311; 2:sentence-types G2-725; 2:question-words G2-356; 2:question-words G2-357; 2:describe-a-picture G2-278; 2:describe-a-picture G2-299; 2:describe-a-picture G2-300;'
        + '2:retell-with-starters G2-378; 2:capitals-special-names G2-726; 2:describe-a-character G2-734; 2:write-story-three-parts G2-736; 1:list-and-note G1-741; 1:write-about-myself G1-740',
      closing: ' 2:drawing G2-391 from8; 1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:mazes G1-423; 1:mazes G1-424; 1:mazes G1-425; 1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:find-the-differences G1-414;'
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
      morning: '3:sin-or-hans G3-001; 3:de-or-dem G3-002; 3:joining-words G3-971; 2:compound-or-two-words G2-001; 2:compound-words G2-332; 1:alphabetical-order G1-245; 2:word-classes G2-285; 3:commas-in-lists G3-768; 3:words-that-sound-alike G3-771; 3:och-or-att G3-759; 3:capital-or-small-letter G3-769; 3:future-tense G3-742;'
        + '2:synonyms G2-358; 2:compound-words G2-330; 1:long-or-short-vowel G1-729; 2:m-or-mm G2-708; 2:vowel-length-word-pairs G2-706; 2:sj-sound G2-720; 2:tj-sound G2-721; 2:j-sound G2-722;'
        + '2:plural-nouns G2-349; 2:articles-definite-indefinite G2-717; 2:hard-and-soft-vowels G2-719; 2:spoken-and-written-language G2-729; 2:spelling-rules G2-704; 2:two-meanings-in-sentences G2-724',
      reading: '3:main-idea-key-details G3-672; 3:events-cause-effect G3-501; 3:kinds-of-traditional-tales G3-979; 3:two-books-one-author G3-981; 3:context-clues G3-973; 3:story-evidence G3-738; 3:prepare-reading-aloud G3-737; 3:central-message G3-740; 3:characters-actions G3-739; 3:folk-tale-features G3-751; 3:norse-myths G3-754; 3:know-an-author G3-757;'
        + '3:poem-rhyme-simile-repetition G3-755; 3:answer-with-evidence G3-760; 3:text-features-search-tools G3-761; 3:search-words G3-762; 3:who-wrote-it-and-why G3-763; 3:take-notes-and-sort G3-764;'
        + '3:maps-diagrams-photos G3-765; 3:revise-a-story G3-750;'
        + '2:read-and-answer G2-254; 2:read-and-answer G2-269; 2:reading-in-phrases G2-710; 2:hard-words-detective G2-712; 2:text-features G2-738; 2:mystery-animal G2-343; 2:compare-two-animals G2-342',
      phonics: '3:sin-or-hans G3-001; 3:de-or-dem G3-002; 3:adjective-suffixes-ig-lich G3-984; 3:joining-words G3-971; 3:literal-nonliteral G3-970; 3:future-tense G3-742; 3:parts-of-speech G3-743; 3:capital-or-small-letter G3-769; 3:end-marks-own-texts G3-767; 3:commas-in-lists G3-768; 3:och-or-att G3-759; 3:words-that-sound-alike G3-771; 3:dictionary-glossary G3-772;'
        + '2:spelling-rules G2-704; 2:m-or-mm G2-708; 2:vowel-length-word-pairs G2-706; 2:hard-and-soft-vowels G2-719; 2:sj-sound G2-720; 2:tj-sound G2-721; 2:j-sound G2-722; 2:two-meanings-in-sentences G2-724;'
        + '2:articles-definite-indefinite G2-717; 2:plural-nouns G2-349; 2:spoken-and-written-language G2-729',
      writing: '3:story-endings G3-837; 3:paragraphs G3-004; 3:mind-map G3-003; 3:story-opening G3-744; 3:describe-the-setting G3-745; 3:time-words-in-stories G3-746; 3:dialogue-and-description G3-747; 3:write-a-poem G3-756; 3:comics-and-picture-books G3-758;'
        + '3:write-a-letter-or-invitation G3-779; 3:book-review G3-780; 3:write-for-a-reader G3-784;'
        + '2:sentence-boundaries G2-274; 2:describe-a-picture G2-299; 2:describe-a-character G2-734',
      closing: '3:literal-nonliteral G3-970; 2:logic-grid G2-345; 3:logic-grids G3-379; 2:logic-grid G2-344; 1:logic-picture-clues G1-349; 2:rhyme-repeat-and-beat G2-768; 1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:mazes G1-423; 1:mazes G1-424; 1:mazes G1-425; 1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:find-the-differences G1-414;'
        + '1:find-the-differences G1-415; 1:picture-sudoku G1-158; 2:two-meanings-in-sentences G2-724; 1:rhyming G1-346; 1:read-and-follow G1-342;'
        + '3:words-that-sound-alike G3-771; 3:commas-in-lists G3-768; 3:och-or-att G3-759; 3:capital-or-small-letter G3-769;'
        + '2:synonyms G2-358; 2:m-or-mm G2-708; 2:plural-nouns G2-349; 2:spoken-and-written-language G2-729; 2:vowel-length-word-pairs G2-706; 2:compound-words G2-330; 2:articles-definite-indefinite G2-717;'
        + '2:sj-sound G2-720; 2:tj-sound G2-721; 2:j-sound G2-722; 2:hard-and-soft-vowels G2-719; K:spot-the-difference K-398; K:spot-the-difference K-399',
    },
  },
};
// ---- NO and SO (2026-12-21) ----
module.exports.K.science = {
  morning: 'K:position-words K-065; K:mazes K-413; K:mazes K-405; K:compare-size-extremes K-032; K:order-by-size K-033; K:order-by-size K-034; K:fruit-vegetable K-202;'
    + 'K:animal-groups-homes K-204; K:animal-groups-homes K-209; K:animal-food K-691; K:animals-prepare-for-winter K-963; K:living-nonliving K-201; K:harvest-festival K-964;'
    + 'K:shared-meal K-969; K:food-allergies-keep-friends-safe K-802; K:hygiene-habits K-380; K:germs-spread-vaccines-help K-901; K:day-night K-208; K:human-body K-360;'
    + 'K:human-body K-363; K:five-senses K-355; K:weather-temperature K-356; K:weather-temperature K-211; K:light-helps-us-see K-898; K:flashlight-shadows K-967; K:sky-objects K-097;'
    + 'K:push-pull K-694; K:scientist-tools K-896; K:electricity-detectives K-975; K:repair-not-throw-away K-976; K:plant-needs K-376; K:garden-minibeasts K-973;'
    + 'K:safe-places-to-play K-804; K:caring-for-animals K-971; K:recycling K-357; K:recycling K-366; K:our-tree-through-the-year K-962',
  science: 'K:autumn-finds-sort K-745 to5; K:our-tree-through-the-year K-962; K:fruit-vegetable K-202; K:animal-groups-homes K-204; K:animal-groups-homes K-209; K:animal-groups-homes K-383;'
    + 'K:animal-food K-691; K:animals-prepare-for-winter K-963; K:living-nonliving K-201; K:harvest-festival K-964; K:shared-meal K-969; K:food-allergies-keep-friends-safe K-802;'
    + 'K:hygiene-habits K-382; K:hygiene-habits K-380; K:germs-spread-vaccines-help K-901; K:day-night K-208; K:human-body K-360; K:human-body K-363 at16; K:human-body K-362 at30;'
    + 'K:five-senses K-355; K:weather-temperature K-356; K:weather-temperature K-211; K:light-helps-us-see K-898; K:flashlight-shadows K-967; K:sky-objects K-097;'
    + 'K:scientist-tools K-896; K:push-pull K-694; K:what-things-are-for K-748; K:electricity-detectives K-975; K:repair-not-throw-away K-976; K:right-of-public-access K-746;'
    + 'K:plant-needs K-376; K:garden-minibeasts K-973; K:lost-in-the-forest K-102; K:safe-places-to-play K-804; K:caring-for-animals K-971; K:recycling K-357; K:good-for-tomorrow K-778',
  logic: 'K:before-after-back K-308; K:dot-to-dot-sequence K-294 at14 to17; K:dot-to-dot-sequence K-295 from19 at27; K:mazes K-405; K:mazes K-407; K:mazes K-406; K:mazes K-242; K:spot-the-difference K-395; K:spot-the-difference K-399; K:compare-size-extremes K-032; K:order-by-size K-034;'
    + 'K:animal-groups-homes K-383; K:hygiene-habits K-382; K:human-body K-362; K:human-body K-363; K:weather-temperature K-365; K:recycling K-366; K:flashlight-shadows K-967;'
    + 'K:classify-count-kinds K-060; K:ordinal-position K-320',
  drawing: 'K:human-body K-361; K:colour-by-number K-393; K:sink-float K-384; K:how-to-draw K-396; K:how-to-draw K-403; K:invent-a-game K-100',
  closing: 'K:count-how-many K-027; K:numeral-formation K-467; K:before-after-back K-308; K:living-nonliving K-201; K:five-senses K-355; K:mazes K-242; K:mazes K-270; K:mazes K-271; K:mazes K-272; K:mazes K-407; K:spot-the-difference K-395; K:spot-the-difference K-399; K:same-different-visual K-062;'
    + 'K:human-body K-361; K:human-body K-362; K:colour-by-number K-393; K:patterns K-046; K:patterns K-048; K:shape-naming K-265; K:classify-count-kinds K-060; K:ordinal-position K-320;'
    + 'K:dot-to-dot-sequence K-285; K:how-to-draw K-396; K:how-to-draw K-403; K:how-to-draw K-401; K:how-to-draw K-402; K:order-by-size K-034; K:compare-size-extremes K-032; K:scene-search K-371; K:position-words K-065; K:position-words K-064; K:position-words K-067; K:shadow-closure K-069; K:shadow-closure K-057; K:same-different-visual K-039; K:matrix-logic K-068; K:heavy-light K-038; K:one-to-one K-012; K:feelings K-333',
};
module.exports[1].science = {
  morning: '1:sink-float G1-204; 1:food-groups G1-207 from9; K:weather-temperature K-211; K:weather-temperature K-356; K:weather-temperature K-365;'
    + 'K:five-senses K-355; K:human-body K-360; K:human-body K-363; K:fruit-vegetable K-202; K:animal-groups-homes K-204; K:animal-groups-homes K-209; K:living-nonliving K-201;'
    + 'K:day-night K-208; K:healthy-food K-203; K:animal-babies K-205 from32; K:seasons K-207 from2; K:seasons K-338 from2; K:recycling K-357; K:hygiene-habits K-380',
  science: 'K:seasons G1-753 from2; 1:five-senses G1-357; 1:five-senses G1-358; 1:body-parts G1-356; 1:weather G1-363 from16; 1:life-cycles G1-377; 1:plant-parts G1-376 from29;'
    + '1:tree-parts G1-754; 1:tree-leaves-fruits G1-764; 1:mushrooms-look-never-taste G1-769; 1:animal-tracks G1-772; 1:materials-recycling G1-364; 1:healthy-habits G1-403;'
    + '1:healthy-habits G1-404; 1:food-groups G1-207 from9; 1:plate-model-lunch G1-771; K:weather-temperature K-211; K:weather-temperature K-356;'
    + 'K:five-senses K-355; K:human-body K-354; K:human-body K-360; K:human-body K-363; K:fruit-vegetable K-202; K:animal-groups-homes K-204; K:animal-groups-homes K-209;'
    + 'K:animal-groups-homes K-383; K:living-nonliving K-201; K:day-night K-208; K:healthy-food K-203; K:animal-babies K-205 from32; K:seasons K-322 from2; K:seasons K-339 from2;'
    + 'K:what-things-are-for K-748; K:plant-needs K-376; K:recycling K-357; K:recycling K-366; K:hygiene-habits K-380; 3:changes-of-state G3-719',
  logic: '1:five-senses G1-359; 1:life-cycles G1-203; 1:life-cycles G1-377; 1:life-cycles G1-390; 1:sink-float G1-408; 1:sun-earth-moon G1-391 from13; K:weather-temperature K-365;'
    + 'K:human-body K-362; K:human-body K-363; K:animal-groups-homes K-383; K:seasons K-338 from2; K:seasons K-340 from2; K:recycling K-366; K:hygiene-habits K-382',
  reading: '1:weather G1-363 from16',
  writing: '1:five-senses G1-360; 1:five-senses G1-361; 1:body-parts G1-356; 1:weather G1-362 from16; 1:plant-parts G1-376 from29; 1:materials-recycling G1-364;'
    + '1:sun-earth-moon G1-378 from13; K:human-body K-344',
  drawing: '1:materials-recycling G1-365; K:human-body K-361; K:seasons K-341 from2; K:sink-float K-384; K:how-to-draw K-396; K:how-to-draw K-401; K:how-to-draw K-402;'
    + 'K:how-to-draw K-403; K:how-to-draw K-404; 1:how-to-draw G1-417; 1:how-to-draw G1-418; 1:how-to-draw G1-419; K:colour-by-number K-393; K:colour-by-number K-394',
  closing: 'K:human-body K-361; K:human-body K-362; K:seasons K-341 from2; K:how-to-draw K-396; K:how-to-draw K-401; K:how-to-draw K-402; K:how-to-draw K-403; K:how-to-draw K-404;'
    + '1:how-to-draw G1-417; 1:how-to-draw G1-418; 1:how-to-draw G1-419; K:mazes K-242; K:mazes K-409; K:mazes K-271; K:mazes K-272; K:spot-the-difference K-395;'
    + 'K:spot-the-difference K-397; K:spot-the-difference K-399; 1:find-the-differences G1-412; 1:find-the-differences G1-414; 1:picture-analogies G1-157; 1:picture-sudoku G1-158;'
    + 'K:dot-to-dot-sequence K-296; K:dot-to-dot-sequence K-285; 1:mazes G1-423; 1:mazes G1-425; K:mazes K-408; K:spot-the-difference K-061; K:colour-by-number K-393;'
    + 'K:colour-by-number K-394',
};
module.exports[2].science = {
  morning: '2:materials G2-348; 1:habitats-needs G1-202; 1:habitats-needs G1-206; 1:animal-classes-coverings G1-201; 1:animal-classes-coverings G1-205; 1:sink-float G1-204;'
    + '1:food-groups G1-207; K:weather-temperature K-211; K:weather-temperature K-356; K:weather-temperature K-365; K:five-senses K-355; K:human-body K-354;'
    + 'K:human-body K-360; K:human-body K-363; K:fruit-vegetable K-202; K:animal-groups-homes K-204; K:animal-groups-homes K-209; K:animal-groups-homes K-383;'
    + 'K:living-nonliving K-201; K:day-night K-208; K:healthy-food K-203; K:animal-babies K-205; K:seasons K-207; K:seasons K-322; K:seasons K-338; K:seasons K-339;'
    + 'K:what-things-are-for K-748; K:plant-needs K-376; K:recycling K-357; K:recycling K-366; K:hygiene-habits K-380',
  science: '1:shadows-near-far G2-689; 2:plant-parts G2-364 from9; 2:habitats-adaptations G2-380; 2:food-chains G2-698; 2:materials G2-348; 2:simple-machines G2-746;'
    + '2:air-takes-space G2-682 from10; K:seasons G1-753; 1:five-senses G1-357; 1:five-senses G1-358; 1:body-parts G1-356; 1:weather G1-363; 1:life-cycles G1-377;'
    + '1:plant-parts G1-376; 1:tree-parts G1-754; 1:tree-leaves-fruits G1-764; 1:mushrooms-look-never-taste G1-769; 1:habitats-needs G1-202; 1:habitats-needs G1-206;'
    + '1:habitats-needs G1-398; 1:animal-classes-coverings G1-201; 1:animal-classes-coverings G1-205; 1:animal-tracks G1-772; 1:materials-recycling G1-364;'
    + '1:healthy-habits G1-403; 1:healthy-habits G1-404; 1:food-groups G1-207; 1:plate-model-lunch G1-771; 2:habitats-adaptations G3-712; 3:changes-of-state G3-719;'
    + '3:the-eye G3-726; 3:magnet-poles G3-722',
  logic: '2:plant-parts G2-363 from9; 2:life-cycles G2-366; 1:five-senses G1-359; 1:life-cycles G1-203; 1:life-cycles G1-377; 1:life-cycles G1-390; 1:habitats-needs G1-406;'
    + '1:habitats-needs G1-407; 1:sink-float G1-408; 1:sun-earth-moon G1-391; K:weather-temperature K-365; K:human-body K-362; K:human-body K-363; K:animal-groups-homes K-383;'
    + 'K:seasons K-338; K:seasons K-340; K:recycling K-366; K:hygiene-habits K-382',
  reading: '2:sink-float G2-383 from27; 1:weather G1-363',
  writing: '2:life-cycles G2-365; 1:five-senses G1-360; 1:five-senses G1-361; 1:body-parts G1-356; 1:weather G1-362; 1:plant-parts G1-376; 1:materials-recycling G1-364;'
    + '1:sun-earth-moon G1-378; K:human-body K-344',
  drawing: '2:habitats-adaptations G2-381; 1:materials-recycling G1-365; K:human-body K-361; K:seasons K-341; K:sink-float K-384; 1:how-to-draw G1-417; 1:how-to-draw G1-418;'
    + '1:how-to-draw G1-419; 2:drawing G2-390; 2:drawing G2-391; K:how-to-draw K-396; K:how-to-draw K-401; K:how-to-draw K-403; K:how-to-draw K-404; K:colour-by-number K-393;'
    + 'K:colour-by-number K-394',
  closing: 'K:human-body K-361; K:human-body K-362; K:seasons K-341; 1:how-to-draw G1-417; 1:how-to-draw G1-418; 1:how-to-draw G1-419; 2:drawing G2-390; 2:drawing G2-391;'
    + 'K:how-to-draw K-396; K:how-to-draw K-401; K:how-to-draw K-403; K:how-to-draw K-404; K:mazes K-272; 2:find-differences G2-388; 2:find-differences G2-389;'
    + 'K:spot-the-difference K-395; K:spot-the-difference K-397; 1:picture-analogies G1-157; 1:picture-sudoku G1-158; 1:mazes G1-425; K:dot-to-dot-sequence K-296; K:mazes K-405;'
    + 'K:mazes K-407; K:spot-the-difference K-399; K:matrix-logic K-068; K:colour-by-number K-393; K:colour-by-number K-394; 1:life-cycles G1-390',
};
module.exports[3].science = {
  morning: '2:materials G2-348; 2:plant-parts G2-364; 2:plant-parts G2-363; 2:life-cycles G2-366; 2:day-and-night G2-368 from17; 2:habitats-adaptations G2-380; K:seasons G1-753; 1:five-senses G1-357; 1:five-senses G1-358; 1:body-parts G1-356; 1:weather G1-363; 1:life-cycles G1-377; 1:plant-parts G1-376;'
    + '1:tree-parts G1-754; 1:tree-leaves-fruits G1-764; 1:mushrooms-look-never-taste G1-769; 1:habitats-needs G1-202; 1:habitats-needs G1-206; 1:habitats-needs G1-398;'
    + '1:animal-classes-coverings G1-201; 1:animal-classes-coverings G1-205; 1:sink-float G1-204; 1:animal-tracks G1-772; 1:materials-recycling G1-364; 1:healthy-habits G1-403;'
    + '1:healthy-habits G1-404; 1:food-groups G1-207; 1:plate-model-lunch G1-771; ',
  science: '2:life-cycles G2-365; 2:life-cycles G2-366; 2:plant-parts G2-363; 2:sink-float G2-383; 3:planets G3-394 from19; 2:moon-phases G2-367; 3:water-cycle G3-385; 3:flower-parts G3-392;'
    + '2:habitats-adaptations G3-712; 3:changes-of-state G3-719; 3:life-cycles-compare G3-393 from30; 3:planets G3-395 from19; 3:skeleton-muscles G3-215 from5;'
    + '3:way-of-the-food G3-217 from6; 3:the-eye G3-726; 3:magnet-poles G3-722; 3:balance-devices G3-422 from13; 3:people-in-space-timeline G3-220 from19;'
    + '3:computer-in-out-store G3-221 from21; 3:controlled-by-a-program G3-222 from21; 3:program-a-traffic-light G3-223; 3:life-in-a-lake G3-224 from29;'
    + '3:life-by-the-sea G3-225 from30; 3:electricity-safety G3-724; 1:shadows-near-far G2-689; 2:plant-parts G2-364; 2:habitats-adaptations G2-380; 2:food-chains G2-698;'
    + '2:materials G2-348; 2:simple-machines G2-746; 2:air-takes-space G2-682; 2:day-and-night G2-368 from17; 2:healthy-habits-why G2-379 from7',
  logic: '2:habitats-adaptations G2-380; 3:computer-in-out-store G3-221; 3:controlled-by-a-program G3-222; 3:program-a-traffic-light G3-223; 3:people-in-space-timeline G3-220; 2:materials G2-348; 3:life-cycles-compare G3-393;'
    + '3:planets G3-395 from19; 3:balance-devices G3-422 from13; 2:plant-parts G2-363; 2:life-cycles G2-366; 2:day-and-night G2-368 from17; 1:five-senses G1-359;'
    + '1:life-cycles G1-203; 1:life-cycles G1-377; 1:life-cycles G1-390; 1:habitats-needs G1-406; 1:habitats-needs G1-407; 1:sink-float G1-408; 1:sun-earth-moon G1-391',
  reading: '2:plant-parts G2-364; 2:healthy-habits-why G2-379 from7; 3:electricity-safety G3-724; 2:sink-float G2-383; 1:weather G1-363',
  writing: '3:way-of-the-food G3-217 from6; 3:life-by-the-sea G3-225; 3:life-in-a-lake G3-224; 2:food-chains G2-698;'
    + '3:water-cycle G3-385 from28; 3:flower-parts G3-392 from31; 3:planets G3-394 from19; 2:life-cycles G2-365; 2:moon-phases G2-367 from18; 1:five-senses G1-360;'
    + '1:five-senses G1-361; 1:body-parts G1-356; 1:weather G1-362; 1:plant-parts G1-376; 1:materials-recycling G1-364; 1:sun-earth-moon G1-378',
  drawing: '2:habitats-adaptations G2-381; 1:materials-recycling G1-365; 2:drawing G2-390; 2:drawing G2-391; 1:how-to-draw G1-417; 1:how-to-draw G1-418; 1:how-to-draw G1-419;',
  closing: '2:habitats-adaptations G2-381; 2:moon-phases G2-367; 2:plant-parts G2-364; 2:day-and-night G2-368; 1:find-the-differences G1-414; 2:drawing G2-390; 2:drawing G2-391; 1:how-to-draw G1-417; 1:how-to-draw G1-418; 1:how-to-draw G1-419; '
    + '3:latin-square-sudoku G3-348; 3:two-attribute-sort~logic-cabinet G3-351; 3:two-attribute-sort G3-353; 2:logic-grid G2-319; 3:logic-grids G3-378; 2:find-differences G2-388; 2:find-differences G2-389; 1:picture-analogies G1-157; 1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:find-the-differences G1-415; 1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:mazes G1-423; '
    + '1:weather G1-363; 2:materials G2-348; 1:life-cycles G1-390; 1:life-cycles G1-203; 2:life-cycles G2-365; 2:life-cycles G2-366; 2:plant-parts G2-363; 2:sink-float G2-383;'
    + '2:habitats-adaptations G2-380; 1:five-senses G1-359; 1:sun-earth-moon G1-391; 1:sink-float G1-408; 2:healthy-habits-why G2-379 from7;'
    + '3:planets G3-395 from19; 1:picture-sudoku G1-158; 1:mazes G1-424; 1:mazes G1-425',
};
module.exports.K.social = {
  morning: 'K:spoken-written-words K-738; K:spot-the-difference K-399; K:position-words K-065; K:scene-search K-371; K:mazes K-413; K:mazes K-406; K:compare-size-extremes K-035; K:order-by-size K-036; K:feelings K-331; K:feelings K-319;'
    + 'K:calm-down K-708; K:making-a-new-friend K-807; K:take-turns-share K-713; K:kind-words K-709; K:class-rules K-712; K:solve-it-in-six-steps K-900; K:rights-of-every-child K-751;'
    + 'K:family K-370; K:long-ago-today K-716; K:things-for-everyone K-103; K:helping-others K-786; K:school-way-practice K-977; K:safety-gear K-803; K:emergency-112 K-970;'
    + 'K:hot-cold-places K-724; K:land-and-water K-980; K:community-helpers K-213; K:pretend-bakery K-888; K:transport-flying K-210; K:transport-flying K-206; K:town-and-country K-777;'
    + 'K:birds-eye-view K-377; K:wants-needs K-212',
  social: 'K:me-and-a-friend K-750; K:making-a-new-friend K-807; K:feelings K-331; K:feelings K-335; K:calm-down K-708; K:take-turns-share K-713; K:kind-words K-709; K:class-rules K-712;'
    + 'K:solve-it-in-six-steps K-900; K:rights-of-every-child K-751; K:class-vote K-726; K:family K-370; K:many-kinds-of-families K-714; K:long-ago-today K-716; K:big-questions K-785;'
    + 'K:many-answers-to-big-questions K-790; K:things-for-everyone K-103; K:helping-others K-786; K:school-way-practice K-977; K:safety-gear K-803; K:emergency-112 K-970;'
    + 'K:bullying-say-stop-help-tell K-808; K:screen-feels-bad-get-help K-854; K:land-and-water K-980; K:hot-cold-places K-724; K:our-place-long-ago K-105; K:community-helpers K-213;'
    + 'K:pretend-bakery K-888; K:transport-flying K-210; K:town-and-country K-777; K:birds-eye-view K-377; K:places-on-the-school-map K-981; K:neighborhood-map K-723; K:wants-needs K-212;'
    + 'K:community-helpers G2-687',
  logic: 'K:feelings K-332; K:feelings K-333; K:feelings K-334; K:mazes K-405; K:mazes K-406; K:mazes K-407; K:spot-the-difference K-397; K:spot-the-difference K-399;'
    + 'K:same-different-visual K-062; K:same-different-visual K-078; K:compare-size-extremes K-035; K:order-by-size K-036; K:category-sort K-042; K:ordinal-position K-336;'
    + 'K:birds-eye-view K-377; K:pretend-bakery K-888; K:story-sequencing K-379; K:scene-search K-371; K:shape-naming K-368',
  drawing: 'K:colour-by-number K-394; K:how-to-draw K-396; K:how-to-draw K-403; K:draw-shapes K-372; K:invent-a-game K-100',
  closing: 'K:alphabet-order K-309 from26; K:dot-to-dot-sequence K-294 at14,18 to20; K:count-how-many K-027; K:numeral-formation K-467; K:road-safety K-374; K:position-words K-065; K:same-different-visual K-062; K:feelings K-332; K:feelings K-333; K:feelings K-334; K:mazes K-270; K:mazes K-271; K:mazes K-272; K:mazes K-407; K:spot-the-difference K-397; K:spot-the-difference K-399;'
    + 'K:same-different-visual K-078; K:patterns K-053; K:colour-by-number K-394; K:ordinal-position K-336; K:draw-shapes K-372; K:shape-naming K-368; K:dot-to-dot-sequence K-295 from21 at30;'
    + 'K:how-to-draw K-396; K:how-to-draw K-403; K:how-to-draw K-401; K:how-to-draw K-402; K:order-by-size K-036; K:compare-size-extremes K-035; K:mazes K-408; K:scene-search K-371; K:position-words K-065; K:position-words K-064; K:position-words K-067; K:shadow-closure K-069; K:shadow-closure K-057; K:same-different-visual K-039; K:matrix-logic K-068; K:heavy-light K-038; K:fruit-vegetable K-202; K:our-tree-through-the-year K-962',
};
module.exports[1].social = {
  morning: '1:map-key G1-379; K:feelings K-319; K:feelings K-331; K:class-rules K-712; K:long-ago-today K-716; K:transport-flying K-206; K:transport-flying K-210; K:wants-needs K-212;'
    + 'K:community-helpers K-213; 1:our-town-places G1-959; 1:where-in-the-classroom G1-852',
  social: '1:be-seen-in-the-dark G1-758; 1:map-key G1-379; 1:family-generations G1-385; 1:school-play-long-ago G1-658; K:me-and-a-friend K-750; K:feelings K-331;'
    + 'K:take-turns-share K-713; K:class-rules K-712; K:rights-of-every-child K-751; K:family K-370; K:long-ago-today K-716; K:transport-flying K-210; K:birds-eye-view K-377;'
    + 'K:wants-needs K-212; K:community-helpers K-213; K:community-helpers G2-687; K:right-of-public-access K-746; K:road-safety K-369; 3:inventions G3-736;'
    + '3:festivals-religions G3-710 from11; 1:goods-services-near-far G1-666',
  logic: '1:road-signs G1-384; 1:map-key G1-528; 1:map-key G1-529; 1:family-generations G1-386; K:feelings K-319; K:feelings K-332; K:feelings K-333; K:feelings K-334;'
    + 'K:feelings K-335; K:birds-eye-view K-377; K:road-safety K-374; 1:map-key G2-505; 3:inventions G3-736',
  writing: '1:map-key G1-529; 1:family-generations G1-385; K:family K-375',
  drawing: '1:my-way-to-school-map G1-777; K:road-safety K-373; K:how-to-draw K-396; K:how-to-draw K-401; K:how-to-draw K-402; K:how-to-draw K-403; K:how-to-draw K-404;'
    + '1:how-to-draw G1-417; 1:how-to-draw G1-418; 1:how-to-draw G1-419; K:colour-by-number K-393; K:colour-by-number K-394',
  closing: 'K:feelings K-331; K:feelings K-332; K:feelings K-333; K:feelings K-334; K:feelings K-335; K:road-safety K-373; K:how-to-draw K-396; K:how-to-draw K-401;'
    + 'K:how-to-draw K-402; K:how-to-draw K-403; K:how-to-draw K-404; 1:how-to-draw G1-417; 1:how-to-draw G1-418; 1:how-to-draw G1-419; K:mazes K-242; K:mazes K-409;'
    + 'K:mazes K-271; K:mazes K-272; K:spot-the-difference K-395; K:spot-the-difference K-397; K:spot-the-difference K-399; 1:find-the-differences G1-412;'
    + '1:find-the-differences G1-414; 1:picture-analogies G1-157; 1:picture-sudoku G1-158; K:dot-to-dot-sequence K-296; K:dot-to-dot-sequence K-285; 1:mazes G1-423;'
    + '1:mazes G1-425; K:mazes K-408; K:spot-the-difference K-061; K:colour-by-number K-393; K:colour-by-number K-394',
};
module.exports[2].social = {
  morning: '2:cardinal-directions G2-369 from8; 2:family-relationships G2-362; 1:map-key G1-379; K:me-and-a-friend K-750; K:feelings K-319;'
    + 'K:feelings K-331; K:take-turns-share K-713; K:class-rules K-712; K:rights-of-every-child K-751; K:family K-370; K:long-ago-today K-716; K:transport-flying K-206;'
    + 'K:transport-flying K-210; K:birds-eye-view K-377; K:wants-needs K-212; K:community-helpers K-213; K:right-of-public-access K-746; K:road-safety K-369',
  social: 'K:community-helpers G2-687; 2:cardinal-directions G2-371 from8; 2:continents G2-370 from11; 2:sweden-nordic-map G2-749; 2:places-change G2-618;'
    + '2:bible-stories-order G2-750; 2:old-photo-questions G2-625; 2:equal-worth G2-748; 2:majority-decides-vote G2-747; 2:natural-cultural-landscape G2-753;'
    + '2:religions-symbols-places G2-751; 2:money-then-now G2-754; 2:ice-age-traces G2-755 from32; 1:be-seen-in-the-dark G1-758; 1:map-key G1-379; 1:family-generations G1-385;'
    + '1:school-play-long-ago G1-658; 1:saving-goal G1-668; 1:prices-market G1-670; 1:jobs-earning-money G1-667; 2:where-it-comes-from G3-718 from33; 3:inventions G3-736;'
    + '3:festivals-religions G3-710',
  logic: '1:map-key G2-505; 2:cardinal-directions G2-369 from8; 2:cardinal-directions G2-371 from8;'
    + '2:family-relationships G2-362; 1:road-signs G1-384; 1:map-key G1-528; 1:map-key G1-529; 1:family-generations G1-386; 3:inventions G3-736; K:feelings K-319;'
    + 'K:feelings K-332; K:feelings K-333; K:feelings K-334; K:feelings K-335; K:birds-eye-view K-377; K:road-safety K-374',
  writing: '2:continents G2-370 from11; 1:map-key G1-529; 1:family-generations G1-385; K:family K-375',
  drawing: '1:my-way-to-school-map G1-777; K:road-safety K-373; 1:how-to-draw G1-417; 1:how-to-draw G1-418; 1:how-to-draw G1-419; 2:drawing G2-390; 2:drawing G2-391;'
    + 'K:how-to-draw K-396; K:how-to-draw K-401; K:how-to-draw K-403; K:how-to-draw K-404; K:colour-by-number K-393; K:colour-by-number K-394',
  closing: 'K:feelings K-331; K:feelings K-332; K:feelings K-333; K:feelings K-334; K:feelings K-335; K:road-safety K-373; 1:how-to-draw G1-417; 1:how-to-draw G1-418;'
    + '1:how-to-draw G1-419; 2:drawing G2-390; 2:drawing G2-391; K:how-to-draw K-396; K:how-to-draw K-401; K:how-to-draw K-403; K:how-to-draw K-404; K:mazes K-272;'
    + '2:find-differences G2-388; 2:find-differences G2-389; K:spot-the-difference K-395; K:spot-the-difference K-397; 1:picture-analogies G1-157; 1:picture-sudoku G1-158;'
    + '1:mazes G1-425; K:dot-to-dot-sequence K-296; K:mazes K-405; K:mazes K-407; K:spot-the-difference K-399; K:matrix-logic K-068; K:colour-by-number K-393;'
    + 'K:colour-by-number K-394; 1:map-key G1-528; K:birds-eye-view K-377; 1:family-generations G1-386; 1:be-seen-in-the-dark G1-758',
};
module.exports[3].social = {
  morning: '2:cardinal-directions G2-369; 2:cardinal-directions G2-371; 2:sweden-nordic-map G2-749; 2:religions-symbols-places G2-751; 2:majority-decides-vote G2-747; 3:inventions G3-736; 2:where-it-comes-from G3-718; 2:family-relationships G2-362; 1:be-seen-in-the-dark G1-758; 1:map-key G1-379; 1:family-generations G1-385;'
    + '1:school-play-long-ago G1-658; 1:saving-goal G1-668; 1:prices-market G1-670; 1:jobs-earning-money G1-667; 1:map-key G1-528;'
    + '1:map-key G1-529; 1:map-key G2-505; 2:continents G2-370; 1:road-signs G1-384; 2:natural-cultural-landscape G2-753; 2:places-change G2-618;'
    + '2:money-then-now G2-754; 1:family-generations G1-386',
  social: '2:where-it-comes-from G3-718; 3:inventions G3-736; 3:continents-oceans G3-396; 3:where-people-live-sweden G3-240 from23; 3:why-people-move G3-239;'
    + '3:who-helps-in-society G3-238 from15; 3:first-humans G3-230; 3:ice-melts-first-people-north G3-231; 3:timeline-thousands-of-years G3-232; 3:bronze-age-rock-carvings G3-233;'
    + '3:runes-younger-futhark G3-234; 3:vikings-journeys-and-myths G3-235; 3:norse-and-greek-gods G3-236; 3:sami-stories-and-beliefs G3-237; 3:stone-age G3-734;'
    + '3:news-five-questions G3-241; 3:safe-bicycle G3-731; 3:fire-escape-plan G3-607 from16; 3:media-safety G3-882; 3:festivals-religions G3-710; K:community-helpers G2-687;'
    + '2:cardinal-directions G2-371; 2:continents G2-370; 2:sweden-nordic-map G2-749; 2:places-change G2-618; 2:bible-stories-order G2-750; 2:old-photo-questions G2-625;'
    + '2:equal-worth G2-748; 2:majority-decides-vote G2-747; 2:natural-cultural-landscape G2-753; 2:religions-symbols-places G2-751; 2:money-then-now G2-754;'
    + '2:ice-age-traces G2-755; 2:emergency-call G2-686 from15',
  logic: '3:inventions G3-736; 1:map-key G2-505; 2:cardinal-directions G2-369; 2:cardinal-directions G2-371; 2:family-relationships G2-362;'
    + '1:road-signs G1-384; 1:map-key G1-528; 1:map-key G1-529; 1:family-generations G1-386',
  reading: '3:news-five-questions G3-241; 3:thor-gets-his-hammer-back G3-034; 3:creation-myths-norse-greek G3-033',
  writing: '3:continents-oceans G3-396; 2:continents G2-370; 1:map-key G1-529; 1:family-generations G1-385',
  drawing: '1:my-way-to-school-map G1-777; 2:drawing G2-390; 2:drawing G2-391; 1:how-to-draw G1-417; 1:how-to-draw G1-418; 1:how-to-draw G1-419; ',
  closing: '2:drawing G2-390; 2:drawing G2-391; 1:how-to-draw G1-417; 1:how-to-draw G1-418; 1:how-to-draw G1-419; '
    + '3:latin-square-sudoku G3-348; 3:two-attribute-sort~logic-cabinet G3-351; 3:two-attribute-sort G3-353; 2:logic-grid G2-319; 3:logic-grids G3-378; 2:find-differences G2-388; 2:find-differences G2-389; 1:picture-analogies G1-157; 1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:find-the-differences G1-415; 1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:mazes G1-423; '
    + '1:map-key G1-528; 1:map-key G2-505; 2:family-relationships G2-362; 1:family-generations G1-386;'
    + '2:cardinal-directions G2-369; 1:be-seen-in-the-dark G1-758; 3:inventions G3-736; 1:picture-sudoku G1-158; '
    + '1:mazes G1-424; 1:mazes G1-425; 1:find-the-differences G1-414; 2:road-signs G2-361; 2:road-signs G2-360',
};
