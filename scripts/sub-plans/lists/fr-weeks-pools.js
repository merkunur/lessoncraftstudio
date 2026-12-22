/**
 * The worksheet types the French week lessons are chosen from: per school year (K = grande section, 1 = CP, 2 = CE1, 3 = CE2), per
 * subject, per kind of phase, 'point type [from<week>] [to<week>] [once]' separated by ';'. Read by lists/_lesson-weeks.js
 * (through build-fr-weeks.js). The model with 60 filled lists is lists/sv-weeks-pools.js; its head says how to choose.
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
 * from<n> here is the week in which the type's OWN lesson of the French plan is done (a point has several lessons, its first may
 * come months earlier); a page of an earlier school year has none. Chosen by a teacher of GS to CE2 (2026-12-22).
 */
'use strict';
module.exports = {
  1: {
    math: {
      morning: '1:fluency-within-20 G1-214 from4; K:subitize K-018; K:count-how-many K-002 from7; K:count-forward-missing K-019 from9; K:before-after-back K-021;'
        + 'K:before-after-back K-022; K:before-after-back K-023; 1:make-10 G1-106 from4; 1:missing-number-equations G1-218 from18;'
        + '1:fluency-within-20 G1-216 from20; K:count-forward-missing K-020 from10; 1:skip-counting G1-123 from26; 1:skip-counting G1-124 from26;'
        + '1:skip-counting G1-125 from26; 1:one-ten-more-less G1-131 from28; 1:one-ten-more-less G1-132 from28; K:number-bonds-20 K-275 from15;'
        + '1:mental-math-to-100 G1-558 from32; 1:mental-math-to-100 G1-559 from33; 1:doubles-halves G1-287 from13; 1:number-line-placement G1-274 from2;'
        + '1:doubles-halves G1-298 from16; 1:tens-and-ones G1-564 from9; 1:number-words G1-223 from12',
      math: 'K:number-bonds-k K-243; K:number-bonds-k K-274; K:number-bonds-k K-276; 1:add-within-10-models G1-101 from2; 1:add-within-10-models G1-110 from2;'
        + '1:add-within-10-models G1-105 from2; 1:subtract-cross-out G1-103 from3; 1:subtract-cross-out G1-104 from3; 1:write-the-equation G1-444 from4;'
        + '1:make-10 G1-106 from4; K:number-bonds-k K-635; K:position-words K-064; K:position-words K-065 from2; K:position-words K-066 from2;'
        + '1:shape-attributes G1-381 from3; 1:shape-attributes G1-383 from4; K:teen-numbers K-627 from6; K:teen-numbers K-634 from6; K:teen-numbers K-448 from6;'
        + 'K:teen-numbers K-637 from6; K:count-how-many K-640 from7; 1:tens-and-ones G1-564 from8; 1:number-of-the-day G1-255 from8;'
        + '1:ordinal-numbers G1-315 from10; 1:ordinal-numbers G1-317 from10; 1:doubles-halves G1-287 from12; 1:doubles-halves G1-288 from12;'
        + '1:near-doubles G1-449 from13; 1:count-on-back-hops G1-116 from14; 1:count-on-back-hops G1-117 from14; 1:add-three-addends G1-112 from15;'
        + '1:add-three-addends G1-445 from15; 1:fact-families G1-219 from17; 1:fact-families G1-221 from17; 1:fact-families G1-566 from17;'
        + '1:missing-number-equations G1-218 from18; 1:missing-number-equations G1-115 from18; 1:true-false-equations G1-443 from19; 1:number-walls G1-266 from20;'
        + '1:number-walls G1-268 from20; 1:measure-length-units G1-139 from22; 1:measure-length-units G1-140 from21; 1:time-read G1-148 from27;'
        + '1:time-set-hands G1-233 from27; 1:tens-and-ones G1-563 from21; 1:tens-and-ones G1-120 from21; 1:hundreds-chart K-633 from22;'
        + '1:hundreds-chart G1-129 from23; 1:hundreds-chart G1-310 from23; 1:skip-counting G1-123 from24; 1:compare-order-two-digit G1-137 from25;'
        + '1:one-ten-more-less G1-131 from26; 1:one-ten-more-less G1-132 from26; 1:mental-math-to-100 G1-565 from27; 1:mental-math-to-100 G1-557 from28;'
        + '1:mental-math-to-100 G1-559 from28; 1:open-number-line G1-438 from30; 2:add-with-blocks G1-573 from31; 2:column-method G2-255 from31;'
        + '1:bar-model G1-448 from35; 2:3d-faces-edges-vertices G2-242 from11; 1:picture-graphs-sort-count G1-146 from17;'
        + '1:picture-graphs-sort-count G1-141 from17; 1:bar-graphs G1-143 from18; 1:bar-graphs G1-147 from18; 1:change-money G1-912 from30; 1:coins G1-921 from31;'
        + '1:mental-math-to-100 G1-906 from29; 1:mental-math-to-100 G1-907 from29; 1:ordinal-numbers G1-905 from11; 1:solids-and-their-faces G1-914 from10;'
        + '1:time-read G1-913 from28; 1:metre-and-centimetre G1-909 from25; 1:equal-group-stories G1-922 from36',
      numbers: 'K:compare-groups K-641; K:count-sides K-076; K:compare-groups K-010; 1:number-line-placement G1-138 from2; K:position-words K-067;'
        + '1:ordinal-numbers G1-316 from10; 1:ordinal-numbers G1-317 from10; 1:number-words G1-223 from10; 1:number-words G1-225 from10;'
        + '1:number-line-placement G1-275 from9; 1:number-line-placement G1-276 from9; 1:number-words G1-224 from24; 1:number-words G1-226 from24;'
        + '1:compare-order-two-digit G1-135 from25; 1:tens-and-ones G1-121 from21; K:fact-fluency-colour-code K-267 from19;'
        + 'K:fact-fluency-colour-code K-268 from19; 1:doubles-halves G1-288 from12; 1:patterns-missing G1-155 from15; 1:sort-three-groups G1-160 from16;'
        + '1:number-line-placement G1-277 from2; 1:change-money G1-912 from30; 1:coins G1-921 from31; 1:ordinal-numbers G1-905 from11; 1:time-read G1-913 from28;'
        + '1:metre-and-centimetre G1-909 from25; 1:solids-and-their-faces G1-914 from10',
      problems: '1:word-problems G1-238 from5; 1:word-problems G1-239 from5; 1:word-problems G1-240 from33; 1:word-problems G1-213 from33; 1:word-problems G1-567 from34;'
        + '1:add-three-addends G1-570 from35; 1:equal-group-stories G1-922 from36; 1:two-step-word-problems G1-908 from35',
      logic: 'K:matrix-logic K-068',
      closing: 'K:mazes K-411; K:mazes K-413; 1:mazes G1-420; 1:mazes G1-422; 1:mazes G1-423; 1:mazes G1-424; 1:mazes G1-425; 1:find-the-differences G1-412;'
        + '1:find-the-differences G1-413; 1:make-10 G1-427 from4; K:dot-to-dot-sequence K-294; K:dot-to-dot-sequence K-295 from11; K:dot-to-dot-sequence K-285;'
        + '1:count-on-back-hops G1-294 from14; 1:skip-counting G1-285 from24; K:spot-the-difference K-399; K:spot-the-difference K-398; K:grid-copy K-502;'
        + 'K:dot-to-dot-sequence K-296 from25; 1:shapes-on-dot-paper G1-918 from7',
    },
    /* français du CP (fr-units-1) */
    literacy: {
      morning: 'K:beginning-sounds K-221 to6; K:count-syllables K-233 to8; K:letter-identification K-229 to8; K:rhyme K-232 to10; K:letter-case K-222 from2 to12;'
        + 'K:alphabet-order K-223 from3 to16; K:vowels-consonants K-230 from4 to12; K:sound-position K-226 from14 to18; K:letter-identification G1-726 from16 to24;'
        + 'K:sight-words-reading K-392 from9 to13 once pg:-est$; K:sight-words-reading K-392 from12 to16 once pg:-dans$; K:sight-words-reading K-392 from14 to18 once pg:-avec$; K:sight-words-reading K-392 from14 to18 once pg:-sur$; K:sight-words-reading K-392 from17 to21 once pg:-pour$;'
        + 'K:sight-words-reading K-392 from17 to21 once pg:-elle$; K:sight-words-reading K-392 from20 to24 once pg:-qui$; K:sight-words-reading K-392 from21 to25 once pg:-mais$; K:word-picture-match K-225 from22; K:articles K-306 from21;'
        + 'K:articles K-307 from21; K:singular-plural K-302 from22; 1:word-families-syllable-reading G1-330 from21 to27 pg:g1330; 1:syllables-split G1-326 from33; 1:word-families-syllable-reading G1-306 from21 pg:g1306; 1:digraphs G1-393 from19;'
        + '1:spell-picture-words G1-291 from24; 1:articles G1-292 from23; 1:opposites G1-336 from30; 1:alphabetical-order G1-245 from31; 1:synonyms G1-395 from31;'
        + '1:pronouns G1-352 from23; 1:shades-of-meaning G1-396 from32',
      phonics: 'K:beginning-sounds K-535 to6; K:count-syllables K-234 to6; K:same-syllable K-111 to7; 1:syllables-split G1-305 from2 to10;'
        + '1:letter-sound-intro G1-052 from4 to7 once pg:-aio$; 1:letter-sound-intro G1-052 from4 to7 once pg:-ueaccent$; 1:letter-sound-intro G1-052 from5 to8 once pg:-lr$; 1:letter-sound-intro G1-052 from5 to8 once pg:-sm$; 1:letter-sound-intro G1-052 from7 to10 once pg:-chou$;'
        + '1:letter-sound-intro G1-052 from7 to10 once pg:-vj$; 1:letter-sound-intro G1-052 from9 to12 once pg:-np$; 1:letter-sound-intro G1-052 from9 to12 once pg:-t$; 1:letter-sound-intro G1-052 from11 to14 once pg:-onom$; 1:letter-sound-intro G1-052 from11 to14 once pg:-b$;'
        + '1:letter-sound-intro G1-052 from12 to15 once pg:-anam$; 1:letter-sound-intro G1-052 from14 to17 once pg:-ckqu$; 1:letter-sound-intro G1-052 from14 to17 once pg:-ggu$; 1:letter-sound-intro G1-052 from15 to18 once pg:-oi$; 1:letter-sound-intro G1-052 from16 to19 once pg:-euoeu$;'
        + '1:letter-sound-intro G1-052 from17 to20 once pg:-boud$; 1:letter-sound-intro G1-052 from17 to20 once pg:-zsy$; 1:letter-sound-intro G1-052 from19 to22 once pg:-inimun$; 1:letter-sound-intro G1-052 from20 to23 once pg:-ainein$; 1:letter-sound-intro G1-052 from20 to23 once pg:-aueau$;'
        + '1:letter-sound-intro G1-052 from21 to24 once pg:-enem$; 1:letter-sound-intro G1-052 from22 to25 once pg:-aieih$; 1:letter-sound-intro G1-052 from22 to25 once pg:-ccedille$; 1:letter-sound-intro G1-052 from22 to25 once pg:-gge$; 1:letter-sound-intro G1-052 from24 to27 once pg:-erezet$;'
        + '1:letter-sound-intro G1-052 from24 to27 once pg:-gn$; 1:letter-sound-intro G1-052 from25 to28 once pg:-ill$; 1:letter-sound-intro G1-052 from26 to29 once pg:-aileileuil$; 1:letter-sound-intro G1-052 from27 to30 once pg:-ienoinph$; 1:letter-sound-intro G1-052 from28 to31 once pg:-yxwtion$;'
        + 'K:segment-phonemes K-329 from8 to16; K:sound-position K-226 from14 to18; 1:digraphs G1-380 from16; 1:silent-final-letters G1-058 from17; 1:word-families-syllable-reading G1-332 from21;'
        + '1:letters-that-change-sound G1-056 from22; 1:accents G1-059 from23; 1:word-families-syllable-reading G1-333 from23 pg:g1333; K:segment-phonemes K-318 from26; K:cvc-build K-224 from26;'
        + '1:digraphs G1-392 from26; 1:syllables-split G1-326 from27; 1:syllables-split G1-327 from27; 1:word-families-syllable-reading G1-331 from24',
      reading: 'K:story-questions G1-687 to8; K:story-sequencing K-379 to14; 1:read-with-punctuation G1-055 from18; K:word-picture-match K-225 from22; 1:word-classes G1-293 from20;'
        + '1:pronouns G1-371 from25; 1:story-sequencing G1-400 from24; 1:characters-setting-events G1-734 from25; 1:clues-and-smart-guesses G1-887 from26; 1:story-key-details G1-739 from27;'
        + '1:repeated-reading G1-786 from28; 1:words-by-category G2-651 from29; 1:opposites G1-335 from30; 1:root-words G1-397 from30; 1:story-sequencing G1-402 from30;'
        + '1:read-and-follow G1-338 from30; 1:read-and-follow G1-341 from31; 1:cloze G1-367 from31; 1:cloze G1-350 from31; 1:cloze G1-368 from31;'
        + '1:question-words G1-353 from32; 1:question-words G1-373 from32; K:two-meanings G2-652 from31; 2:read-cursive G2-387 from33',
      writing: '1:sit-and-hold-the-pencil G1-964 to5; K:cursive-letters K-116 from3 to9 pg:-(e|l|i|u|a|o)$; 2:cursive-writing G2-377 from11 to20; 1:copy-words-and-sentences G1-054 from13 pg:-mots$ to18; 1:copy-words-and-sentences G1-054 from17 pg:-phrase$;'
        + 'K:spaces-between-words G1-730 from14; 1:dictation G1-053 from8 pg:-syllabes$ to16; 1:dictation G1-053 from28 pg:-mots$; 2:sentence-types G2-638 from18; K:singular-plural K-287 from21;'
        + 'K:singular-plural K-314 from22; 1:agreement-chain G1-057 from23; 2:cursive-writing G2-385 from23; 2:cursive-writing G2-386 from24; 1:spell-picture-words G1-259 from26;'
        + '1:spell-picture-words G1-301 from32; 1:alphabetical-order G1-262 from31; 1:unscramble-sentence G1-282 from32; 1:who-does-the-action G1-061 from33 pg:-sujet$; 1:to-be-and-to-have G1-062 from34 once pg:-etre$;'
        + '1:to-be-and-to-have G1-062 from35 once pg:-avoir$; 1:negative-sentences G1-063 from35; 1:write-a-sentence G1-708 from34; 1:list-and-note G1-741 from35',
      // (relecture du 2026-12-22 : les fiches de logique ne sont que des fiches de réserve ; pas de titre « en maternelle » pour des CP)
      closing: 'K:category-odd-one-out K-043 to6; K:category-sort K-235 to8; K:pre-writing-strokes G1-433 to8; K:pre-writing-strokes K-246 to9; K:shadow-closure K-069 to12; K:spot-the-difference K-398 to14; K:word-sentence-tracing G1-430 from5;'
        + 'K:alphabet-order K-309 from3 to20; K:grid-copy K-286 to18; K:pre-writing-strokes G1-429 from4 to20; K:pre-writing-strokes G1-431 from6 to30; K:mazes K-413 to20;'
        + '1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422;'
        + '1:mazes G1-424; 1:picture-sudoku G1-158; K:seasons K-207 from20; K:transport-flying K-210 from6 to18; 1:find-the-differences G1-415;'
        + 'K:animal-babies K-205 from14 to30; K:community-helpers K-213 from16 to32; K:pre-writing-strokes K-428 from16 to30; K:pre-writing-strokes K-430 from12 to24; K:mazes K-409 from18;'
        + 'K:mazes K-410 from20; K:mazes K-412 from22; K:spot-the-difference K-399 from10; 1:alphabetical-order G1-426 from31; 1:read-and-follow G1-409 from28;'
        + '1:read-and-follow G1-410 from29; 1:read-and-follow G1-411 from30; 1:read-and-follow G1-242 from30',
    },
    /* fin du français du CP */
  },
  2: {
    // français CE1 (fr-units-2, 2026-12-22): two sheets a lesson
    literacy: {
      morning: "1:opposites G1-336; 1:synonyms G1-395 to12; 1:alphabetical-order G1-245; 1:pronouns G1-352 to14; K:two-meanings G2-652 to20; 1:words-by-category G2-651;1:accents G1-059 to10; 1:shades-of-meaning G1-396; 2:digraphs G2-372 from5; 2:question-words G2-357 from8; 1:root-words G1-397 to20; 1:silent-final-letters G1-058 to16;2:word-classes G2-275 from12; 2:verb-forms G2-334 from16; 2:root-words G2-375 from24; 2:synonyms G2-373 from35; 1:flash-words G1-967 from31",
      phonics: "1:letters-that-change-sound G1-056 to6; 1:accents G1-059 to4; 1:silent-final-letters G1-058 to8;2:one-sound-several-spellings G2-051 from5 once pg:-ouvert$; 2:one-sound-several-spellings G2-051 from9 once pg:-oin$; 2:one-sound-several-spellings G2-051 from14 once pg:-ail;2:spelling-rules G2-052 from5 to17; 2:lengthen-to-spell G2-643 from20",
      reading: "1:story-key-details G1-739 to5; 1:clues-and-smart-guesses G1-887 to7; 1:question-words G1-353 to6; 1:cloze G1-368 to8; 1:read-with-punctuation G1-055 to6;2:read-and-answer G2-254 from9; 2:pronouns G2-353 from9; 2:pronouns G2-354 from12; 2:questions-on-and-between-lines G2-714 from9 to17; 3:check-statements-against-text G3-465 from9 to23; 2:hard-words-detective G2-712 from9;2:predict-and-check G2-711 from9; 2:cloze-context G2-350 from9 to19; 2:word-classes G2-285 from12; 2:articles-definite-indefinite G2-639 from12 to27; 3:subject G3-661 from16 to32; 2:describe-a-character G2-734 from21;1:story-or-information G2-887 from29; 2:text-features G2-660 from29; 2:steps-in-order G2-740 from29; 2:fairy-tale-features G2-666 from31; 2:poem-parts G2-674 from31; 2:reading-in-phrases G2-653 from31;3:superordinate-words G3-442 from36; 3:dictionary-glossary G3-772 from36; 2:language-levels G2-061 from36",
      writing: "1:to-be-and-to-have G1-062 to9 once pg:-etre$; 1:to-be-and-to-have G1-062 to9 once pg:-avoir$; 1:negative-sentences G1-063 to7; 1:agreement-chain G1-057 to9; 1:who-does-the-action G1-061 to9 pg:-temps; 1:unscramble-sentence G1-283 from7;2:sentence-boundaries G2-274 from7; 2:sentence-boundaries G2-311 from7; 2:sentence-types G2-062 from7; 2:question-words G2-356 from7 to28; 2:negative-exclamative G2-054 from7 to27;2:capitals-special-names G2-726 from12; 2:describe-precisely-with-adjectives G2-983 from12 to33; 2:copy-correctly G2-642 from16; 2:fair-copy G2-919 from16; 2:verb-forms G2-338 from16; 2:verb-forms G2-336 from16; 2:verb-forms G2-337 from16;2:verb-stem-ending G2-055 from16; 3:subject-verb-agreement G2-056 from16; 2:plural-nouns G2-349 from20;2:retell-with-starters G2-378 from21; 1:joining-words G1-594 from21; 2:rewrite-with-a-constraint G2-058 from21; 2:prefixes G2-376 from24; 3:past-tense-verbs G3-261 from26; 2:verb-tenses G2-059 from26 pg:imparfait; 2:verb-tenses G2-059 from26 pg:futur; 2:change-the-tense G2-060 from34 pg:compose; 2:change-the-tense G2-060 from26 pg:futur",
      closing: "1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:find-the-differences G1-415; 1:mazes G1-423; 1:mazes G1-424; 1:mazes G1-425; 1:mazes G1-422; 1:mazes G1-420; 1:mazes G1-421;1:read-and-follow G1-409; 1:read-and-follow G1-410; 1:read-and-follow G1-242; 1:read-and-follow G1-411; 1:read-and-follow G1-252; 1:alphabetical-order G1-426; 1:picture-sudoku G1-158; 2:cursive-writing G2-384 from16; 1:opposites G1-337 from10; 2:describe-a-picture G2-299 from21; 2:describe-a-picture G2-300 from21; K:grid-copy K-286 to20; 1:synonyms G1-395 from13",
    },
    math: {
      morning: '1:fluency-within-20 G1-216; 1:fluency-within-20 G1-217; 1:doubles-halves G1-298 from2; 1:doubles-halves G1-299 from2; 1:fluency-within-20 G1-214 to15;'
        + '1:one-ten-more-less G1-132; 2:hundred-more-less G2-226 from27; 2:skip-count-3-4 G2-207 from25; 2:skip-count-3-4 G2-208 from25;'
        + '3:times-tables G3-364 from26; 3:times-tables G3-365 from26; 3:times-tables G3-366 from26; 1:open-number-line G2-501 from12;'
        + '1:mental-math-to-100 G1-446 from12; 1:mental-math-to-100 G1-558 from12; 1:skip-counting G1-123; 1:skip-counting G1-124; 1:one-ten-more-less G1-131;'
        + '2:bundle-ten-ones G2-404 from5; 1:missing-number-equations G1-215; 1:mental-math-to-100 G1-559 from12; K:number-bonds-20 K-275;'
        + '1:fact-families G1-209 from2',
      math: '1:fluency-within-20 G1-216; 1:fluency-within-20 G1-556; 1:fluency-within-20 G1-439 to15; 1:fact-families G1-220 from2; 1:fact-families G1-222 from2;'
        + '2:bundle-ten-ones G1-560 from4; 2:bundle-ten-ones G2-404 from5; 2:read-build-3-digit G2-222 from5; 2:read-build-3-digit G2-224 from5;'
        + '2:expanded-form-digit-value G2-223 from6; 2:expanded-form-digit-value G2-401 from7; 2:number-line-not-from-zero G2-305 from9;'
        + '2:number-line-not-from-zero G2-310 from9; 2:number-line-not-from-zero G2-395 from9; 2:compare-order-3-digit G2-219 from8;'
        + '2:compare-order-3-digit G2-220 from8; 2:round-to-ten G2-346 from9; 2:round-to-ten G2-221 from9; 2:hundreds-chart-moves G2-321 from11;'
        + '2:hundreds-chart-moves G2-322 from11; 1:open-number-line G2-500 from12; 1:open-number-line G2-501 from12; 1:mental-math-to-100 G2-504 from12;'
        + '2:subtract-with-blocks G2-513 from13; 2:column-method G2-256 from14; 2:column-method G2-251 from14; 2:column-method G2-514 from14;'
        + '2:add-sub-within-100-practice G2-313 from15; 2:column-method G2-257 from29; 2:column-method G2-502 from28; 2:column-method G2-259 from29;'
        + '3:column-regrouping G3-361 from28; 2:hundred-more-less G2-226 from27; 3:right-angles G3-341 from3; 2:2d-attributes G2-241;'
        + '2:solids-in-real-life G2-243 from5; 2:3d-faces-edges-vertices G2-245 from6; 2:3d-faces-edges-vertices G2-246 from6; 3:volume-cubes G3-346 from8;'
        + '2:equal-groups-times G2-209 from19; 2:equal-groups-times G2-210 from19; 2:arrays G2-211 from20; 2:arrays G2-212 from20;'
        + '3:mult-equal-groups G3-301 from21; 3:mult-equal-groups G3-302 from21; 3:commutative G3-314 from22; 2:skip-count-3-4 G2-207 from22;'
        + '2:skip-count-3-4 G2-208 from22; 2:share-and-group G2-216 from26; 2:share-and-group G2-217 from26; 1:odd-even-pairs G1-370 from30;'
        + '2:odd-even G2-352 from31; 2:fraction-of-a-set G2-233 from32; 2:equal-shares-shapes G2-232 from32; 2:equal-shares-shapes G2-228 from33;'
        + '2:equal-shares-shapes G2-229 from33; 3:partition-equal-areas G3-343 from33; 3:fraction-unit-build G3-315 from34; 3:fraction-unit-build G3-316 from34;'
        + '3:compare-fractions G3-319 from35; 2:compare-lengths G2-236 from13; 2:mass-grams G2-261 from17; 1:time-read G1-149 from20;'
        + '1:time-set-hands G1-234 from21; 1:time-set-hands G1-235 from21; 2:time-5-min-quarter G2-250 from22; 3:time-12-24 G3-355 from23; 1:coins G1-230 from25;'
        + '1:coins G1-231 from25; 2:shopping-money G2-291 from28; 2:shopping-money G2-289 from28; 2:shopping-money G2-293 from29; 2:shopping-money G2-294 from29;'
        + '2:bar-graphs G2-239 from32; 2:bar-graphs G2-237 from32; 2:scaled-pictograph G2-238 from33; 2:grid-coordinates G2-279 from34;'
        + '2:grid-coordinates G2-308 from34; 1:fact-families G1-566 from2; 1:add-three-addends G1-445; 1:tens-and-ones G1-563; 2:add-with-blocks G1-573;'
        + '2:add-9-19-29 G2-157 from13; 2:multiply-by-10 G2-156 from24; 2:compare-order-3-digit G2-152 from8; 2:fractions-same-denominator G2-154 from35;'
        + '2:choose-units G2-160 from16; 2:mass-grams G2-161 from18; 2:shopping-money G2-162 from26',
      numbers: '2:expanded-form-digit-value G2-225 from6; 2:2d-attributes G2-241; 2:compare-order-3-digit G2-219 from8; 2:number-line-not-from-zero G2-305 from9;'
        + '2:compare-order-3-digit G2-220 from8; 1:add-three-addends G1-445; 1:true-false-equations G1-443; 1:fact-families G1-222 from2;'
        + '2:hundreds-chart-moves G2-322 from11; K:odd-even-pairing K-016 from30; 2:equal-shares-shapes G2-232 from32; 1:compare-order-two-digit G1-137;'
        + '1:number-line-placement G1-276; 1:number-line-placement G1-277; 1:skip-counting G1-278; 1:skip-counting G1-279; 1:time-read G1-148 from20;'
        + '1:time-set-hands G1-212 from21; 2:arrays G2-212 from20; 3:right-angles G3-341 from3; 1:coins G1-228 from25; 1:coins G1-229 from25;'
        + '2:shopping-money G2-472 from26; 1:hundreds-chart G1-310; 1:number-words G1-226; 1:number-words G1-227; 2:odd-even G2-351 from31;'
        + '2:equal-shares-shapes G2-230 from32; 2:equal-shares-shapes G2-231 from32; 1:measure-length-units G1-139 from11; 1:measure-length-units G1-140 from11;'
        + '2:ordinal-numbers-to-100 G2-153 from10; 2:choose-units G2-160 from16; 2:mass-grams G2-161 from18; 2:shopping-money G2-162 from26',
      problems: '2:two-step-word-problems G2-509 from16; 2:two-step-word-problems G2-506 from16; 2:two-step-word-problems G2-510 from16;'
        + '2:two-step-word-problems G2-512 from17; 2:two-step-word-problems G2-511 from18; 1:word-problems G1-511 from17; 1:word-problems G1-240 from17;'
        + '1:word-problems G1-241 from17; 1:word-problems G1-567 from17; 1:word-problems G1-568 from17; 2:compare-lengths G2-518 from14',
      logic: '1:logic-picture-clues G1-349; 2:logic-grid G2-319; K:matrix-logic K-068 to15',
      closing: '1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:find-the-differences G1-412; 1:find-the-differences G1-415; 2:find-differences G2-389;'
        + '2:skip-count-5-10-100 G2-304 from7; 2:skip-count-5-10-100 G2-314 from7; 2:skip-count-5-10-100 G2-392 from7; 2:add-sub-within-100-practice G2-393 from15;'
        + '1:make-10 G1-427 to15; 1:skip-counting G1-285; 1:count-on-back-hops G1-294; K:grid-copy K-502; 2:grid-coordinates G2-279 from34;'
        + '2:find-differences G2-388; 1:logic-picture-clues G1-349',
    },
  },
  3: {
    // français CE2 (fr-units-3, 2026-12-22): two sheets a lesson; no sheet of the CP
    literacy: {
      morning: "2:digraphs G2-372 once; 2:digraphs G2-372 once; 2:synonyms G2-373 once; 2:synonyms G2-373 once; 2:root-words G2-375 once to24; 2:root-words G2-375 once to24; 2:spelling-rules G2-052 once to16; 2:spelling-rules G2-052 once to16; 2:lengthen-to-spell G2-643 once; 2:lengthen-to-spell G2-643 once; 2:word-classes G2-275 once to20; 2:word-classes G2-275 once to20; 2:articles-definite-indefinite G2-639 once to20; 2:articles-definite-indefinite G2-639 once to20; 2:question-words G2-357 once; 2:question-words G2-357 once; 2:prefixes G2-376 once; 2:prefixes G2-376 once; 2:word-classes G2-285 once; 2:word-classes G2-285 once; 2:spell-by-syllables G2-873 once from7; 2:spell-by-syllables G2-873 once from7; 2:silent-letters G2-872 once from7; 2:silent-letters G2-872 once from7; 3:person-words G3-398 once from21; 3:person-words G3-398 once from21; 3:root-words-in-context G3-399 once from21; 3:root-words-in-context G3-399 once from21; 3:frequent-words-by-heart G3-436 once from16; 3:accents-in-closed-syllables G3-059 once from15; 3:suffixes-able-ment-ness-ful-less G3-516 once from21; 3:prefix-stem-suffix G3-450 once from21; 3:noun-suffixes-ung-heit-keit G3-653 once from21; 3:dictionary-glossary G3-772 once from31; 3:dictionary-glossary G3-772 once from31; 3:dictionary-glossary G3-772 once from31; 2:two-meanings-in-sentences G2-724 once from31; 2:two-meanings-in-sentences G2-724 once from31",
      reading: "2:read-and-answer G2-254 once to12; 2:pronouns G2-354 once to9; 2:questions-on-and-between-lines G2-714 once to9; 3:check-statements-against-text G3-465 once to27; 3:check-statements-against-text G3-465 once to27; 2:hard-words-detective G2-712 once to9; 2:cloze-context G2-350 once to12; 2:predict-and-check G2-711 once to12; 3:subject G3-661 once from5; 2:expansion-test G2-892 once from5; 2:sentence-types G3-451 once from5; 2:sentence-types G3-451 once from5; 3:liaisons G3-051 once from7; 3:liaisons G3-051 once from7; 3:liaisons G3-051 once from7; 3:characters-actions G3-679 once from10; 3:characters-actions G3-679 once from10; 3:characters-actions G3-679 once from10; 3:who-is-it-chain G3-053 once from10; 3:who-is-it-chain G3-053 once from10; 3:who-is-it-chain G3-053 once from10; 3:story-evidence G3-738 once from10; 3:story-evidence G3-738 once from10; 3:context-clues G3-973 once from10; 3:context-clues G3-973 once from10; 3:context-clues G3-973 once from10; 3:central-message G3-978 once from10; 3:central-message G3-978 once from10; 3:central-message G3-978 once from10; 3:parts-of-speech G3-743 once from15; 3:parts-of-speech G3-743 once from15; 3:adverbs G3-056 once from15; 3:adverbs G3-056 once from15; 3:text-purposes G3-673 once from28; 3:text-purposes G3-673 once from28; 3:main-idea-key-details G3-672 once from28; 3:main-idea-key-details G3-672 once from28; 3:maps-diagrams-photos G3-975 once from28; 3:maps-diagrams-photos G3-975 once from28; 3:take-notes-and-sort G3-974 once from28; 3:take-notes-and-sort G3-974 once from28; 3:literal-nonliteral G3-576 once from31; 3:literal-nonliteral G3-576 once from31; 2:two-meanings-in-sentences G2-724 once from31; 3:dictionary-glossary G3-665 once from31; 3:dictionary-glossary G3-665 once from31",
      writing: "2:sentence-boundaries G2-274 once to14; 2:sentence-boundaries G2-311 once to14; 2:question-words G2-356 once to14; 2:plural-nouns G2-349 once to14; 2:verb-forms G2-337 once to14; 2:describe-precisely-with-adjectives G2-983 once to14; 3:subject-verb-agreement G2-056 once to14; 2:rewrite-with-a-constraint G2-058 once to14; 3:negative-and-exclamative G3-052 once from5; 3:negative-and-exclamative G3-052 once from5; 3:negative-and-exclamative G3-052 once from5; 3:dialogue-and-description G3-663 once from5; 3:dialogue-and-description G3-663 once from5; 3:dialogue-and-description G3-663 once from5; 3:third-group-verbs G3-054 once from12 pg:fairedire; 3:third-group-verbs G3-054 once from12 pg:allervenir; 3:third-group-verbs G3-054 once from12 pg:voirprendre; 3:third-group-verbs G3-054 once from12 pg:pouvoirvouloir; 3:third-group-verbs G3-054 once from19 pg:imparfait; 3:third-group-verbs G3-054 once from19 pg:futur; 3:third-group-verbs G3-054 once from31 pg:pcavoir; 3:look-up-base-form G3-666 once from12; 3:look-up-base-form G3-666 once from12; 3:frequent-words-by-heart G3-436 once from15; 3:accents-in-closed-syllables G3-059 once from15; 3:copy-with-layout G3-058 once from15; 3:copy-with-layout G3-058 once from15; 3:plural-nouns G3-057 once from15; 3:plural-nouns G3-057 once from15; 3:endings-that-agree G3-452 once from15; 3:endings-that-agree G3-452 once from15; 3:proofread-own-text G3-668 once from15; 3:proofread-own-text G3-668 once from15; 3:transform-a-text G3-060 once from19; 3:transform-a-text G3-060 once from19; 3:prefix-stem-suffix G3-450 once from21; 3:noun-suffixes-ung-heit-keit G3-653 once from21; 3:suffixes-able-ment-ness-ful-less G3-516 once from21; 3:derive-from-the-word-stem G3-446 once from21; 3:dialogue-and-description G3-664 once from23; 3:time-words-in-stories G3-977 once from23; 3:describe-the-setting G3-745 once from23; 3:describe-the-setting G3-745 once from23; 3:homophones G3-062 once from26 pg:aest; 3:homophones G3-062 once from26 pg:sonon; 3:subject-verb-agreement G3-061 once from26; 3:subject-verb-agreement G3-061 once from26; 3:words-that-sound-alike G3-771 once from26; 3:words-that-sound-alike G3-771 once from26; 3:perfect-tense G3-656 once from31; 2:language-levels G3-063 once from31; 2:language-levels G3-063 once from31",
      closing: "2:synonyms G2-373 once from15; 2:synonyms G2-373 once from15; 2:cursive-writing G2-385 once; 2:cursive-writing G2-385 once; 3:root-words-in-context G3-399 once from21; 3:root-words-in-context G3-399 once from21; 3:logic-grids G3-379 once from16; 3:logic-grids G3-379 once from16; 3:logic-grids G3-379 once from16; 3:two-attribute-sort G3-353 once; 3:two-attribute-sort G3-353 once; 3:two-attribute-sort G3-353 once; 3:cursive-sentences G3-401 once from15; 3:cursive-sentences G3-401 once from15; 3:cursive-sentences G3-401 once from15; 2:logic-grid G2-345 once; 2:logic-grid G2-345 once; 2:logic-grid G2-345 once; 2:grid-coordinates G2-302 once; 2:grid-coordinates G2-302 once; 2:grid-coordinates G2-302 once; 2:grid-coordinates G2-308 once; 2:grid-coordinates G2-308 once; 2:grid-coordinates G2-308 once; 2:cursive-writing G2-386 once; 2:cursive-writing G2-386 once; 2:logic-grid G2-319 once; 2:logic-grid G2-319 once; 2:logic-grid G2-319 once; 2:logic-grid G2-344 once; 2:logic-grid G2-344 once; 2:logic-grid G2-344 once; 2:grid-coordinates G2-279 once; 2:grid-coordinates G2-279 once; 2:grid-coordinates G2-279 once; 2:grid-coordinates G2-303 once; 2:grid-coordinates G2-303 once; 2:grid-coordinates G2-303 once; 3:logic-grids G3-378 once; 3:logic-grids G3-378 once; 2:find-differences G2-388 once; 2:find-differences G2-388 once; 2:find-differences G2-389 once; 2:find-differences G2-389 once; 2:find-differences G2-389 once; 2:cursive-writing G2-384 once; 2:cursive-writing G2-384 once; 2:describe-a-picture G2-299 once; 2:describe-a-picture G2-299 once; 2:describe-a-picture G2-299 once; 2:describe-a-picture G2-300 once; 2:describe-a-picture G2-300 once; 3:latin-square-sudoku G3-348 once; 3:latin-square-sudoku G3-348 once; 3:latin-square-sudoku G3-348 once; 3:two-attribute-sort~logic-cabinet G3-351 once; 3:two-attribute-sort~logic-cabinet G3-351 once; 3:two-attribute-sort~logic-cabinet G3-351 once; 2:describe-a-picture G2-278 once; 2:describe-a-picture G2-278 once; 2:describe-a-picture G2-278 once; 3:word-fields G3-397 once from21; 3:word-fields G3-397 once from21; 2:synonyms G2-358 once; 2:synonyms G2-358 once; 2:read-cursive G2-387 once; 2:read-cursive G2-387 once; 2:synonyms~doing-stage G2-374 once from10; 2:synonyms~doing-stage G2-374 once from10",
    },
    math: {
      morning: '3:times-tables G3-358; 2:hundred-more-less G2-226; 3:times-tables G3-364 to22; 3:times-tables G3-365 to22; 3:times-tables G3-366 to22;'
        + '3:times-tables G3-367 from13; 3:times-tables G3-368 from13; 3:times-tables G3-402 from13; 3:times-tables G3-403 from13; 3:times-tables G3-404 from14;'
        + '3:times-tables G3-405 from14; 3:times-tables G3-491 from16; 3:arithmetic-patterns G3-326 from4; 3:arithmetic-patterns G3-327 from4;'
        + '3:arithmetic-patterns G3-329 from4; 1:mental-math-to-100 G1-446; 2:round-to-ten G2-346; 2:skip-count-3-4 G2-207; 2:skip-count-3-4 G2-208;'
        + '3:parity-of-sums G3-386 from11; 3:mult-number-line G3-308 from12; 3:commutative G3-410 from15; 1:doubles-halves G1-298; 3:times-tables G3-184 from17',
      math: '3:times-tables G3-358; 3:arithmetic-patterns G3-326 from4; 3:arithmetic-patterns G3-327 from4; 3:arithmetic-patterns G3-329 from4;'
        + '3:rounding G3-323 from5; 3:rounding G3-388 from5; 3:rounding G3-391 from6; 3:rounding G3-387 from6; 3:column-regrouping G3-357 from8;'
        + '3:column-regrouping G3-359 from8; 3:column-regrouping G3-360 from8; 3:column-regrouping G3-362 from8; 3:column-regrouping G3-363 from9;'
        + '3:balance-equations G3-350 from10; 3:parity-of-sums G3-386 from11; 3:mult-number-line G3-308 from12; 3:times-tables G3-482 from13;'
        + '3:times-tables G3-407 from15; 3:times-tables G3-491 from16; 3:times-tables G3-483 from16; 3:division-sharing G3-309 from21;'
        + '3:division-repeated-subtraction G3-310 from22; 3:mult-div-relationship G3-312 from22; 3:mult-div-relationship G3-311 from22;'
        + '3:mult-div-relationship G3-369 from22; 3:division-remainder G3-377 from23; 3:division-remainder G3-380 from23; 3:division-remainder G3-382 from24;'
        + '3:division-remainder G3-381 from24; 3:division-remainder G3-383 from23; 3:muldiv-word-problems G3-371 from26; 3:muldiv-word-problems G3-372 from26;'
        + '3:muldiv-word-problems G3-373 from26; 3:muldiv-word-problems G3-374 from26; 3:muldiv-word-problems G3-376 from26; 3:muldiv-word-problems G3-375 from28;'
        + '3:scaled-graphs G3-332 from30; 3:scaled-graphs G3-333 from30; 3:scaled-graphs G3-334 from31; 2:time-5-min-quarter G2-249 from2;'
        + '3:time-to-minute G3-354 from3; 1:time-set-hands G1-236 from4; 1:time-set-hands G1-237 from4; 3:elapsed-duration G3-344 from6;'
        + '3:add-subtract-time G3-356 from6; 3:thermometer G3-345 from23; 2:mass-grams G2-262 from25; 2:mass-grams G2-252 from25; 2:read-jugs G2-260 from27;'
        + '2:shopping-money G2-292 from29; 2:shopping-money G2-290 from29; 2:shopping-money G2-295 from30; 3:perimeter G3-337 from11;'
        + '3:same-perimeter G3-339 from12; 3:classify-quadrilaterals G3-340 from15; 2:symmetry-complete G2-253 from19; 2:symmetry-complete G2-265 from19;'
        + '2:symmetry-complete G2-268 from20; 3:symmetry G3-342 from21; 3:fraction-number-line G3-317 from32; 3:fraction-number-line G3-406 from33;'
        + '3:equivalent-fractions G3-318 from34; 3:equivalent-fractions G3-322 from34; 3:fraction-of-set G3-320 from35; 2:column-method G2-257;'
        + '2:column-method G2-251; 2:subtract-with-blocks G2-513; 3:mental-math-hundreds-tens G3-173 from7; 3:multiply-multiples-of-10 G3-635 from18;'
        + '3:clever-calculating G3-174 from18; 3:multiply-in-steps G3-636 from19; 3:gram-kilogram-tonne G3-178 from26; 3:add-subtract-prices G3-181 from30;'
        + '3:fractions-sums-of-unit-fractions G3-912 from36',
      numbers: '2:time-5-min-quarter G2-250 from2; 3:commutative G3-314 from15; 3:fraction-unit-build G3-315; 3:fraction-unit-build G3-316; 3:compare-fractions G3-319;'
        + '3:partition-equal-areas G3-343; 2:expanded-form-digit-value G2-401; 2:number-line-not-from-zero G2-395; 2:number-line-not-from-zero G2-310;'
        + '2:mass-grams G2-261 from25; 3:time-12-24 G3-355; 2:arrays G2-212; 2:symmetry-line G2-248 from18; 2:symmetry-line G2-247 from18;'
        + '3:classify-quadrilaterals G3-340 from15; 2:scaled-pictograph G2-238; 2:hundreds-chart-moves G2-322; 2:odd-even G2-352;'
        + '3:fraction-number-line G3-481 from33; 1:time-read G1-477 from5; 2:read-jugs G2-503 from27; 3:mental-math-hundreds-tens G3-173 from7;'
        + '3:gram-kilogram-tonne G3-178 from26; 3:multiply-multiples-of-10 G3-635 from18; 3:add-subtract-prices G3-181 from30',
      problems: '2:two-step-word-problems G2-511; 2:two-step-word-problems G2-509; 2:two-step-word-problems G2-512; 2:two-step-word-problems G2-506;'
        + '3:muldiv-word-problems G3-370 from26; 3:two-step-word-problems G3-485 from27; 3:two-step-word-problems G3-486 from28; 2:shopping-money G2-293 from29;'
        + '2:compare-lengths G2-518; 3:times-as-many G3-910 from27',
      logic: '2:logic-grid G2-319; 1:picture-sudoku G1-158',
      closing: '1:mazes G1-420; 1:mazes G1-422; 1:mazes G1-424; 1:mazes G1-425; 1:mazes G1-421; 1:mazes G1-423; 2:find-differences G2-388; 2:find-differences G2-389;'
        + '1:find-the-differences G1-413; 1:find-the-differences G1-415; 2:grid-coordinates G2-279; 2:grid-coordinates G2-303; 2:grid-coordinates G2-308;'
        + '2:symmetry-complete G1-432 from19; 2:symmetry-complete G2-264 from19; 2:symmetry-complete G2-253 from19; 2:symmetry-complete G2-266 from20;'
        + '2:symmetry-complete G2-267 from19; 2:logic-grid G2-319; 1:logic-picture-clues G1-349; 1:picture-sudoku G1-158; 2:grid-coordinates G2-302;'
        + '3:latin-square-sudoku G3-348',
    },
  },
  K: {
    math: {
      morning: 'K:same-different-visual K-039; K:subitize K-018 from5; K:subitize K-017 from2; K:count-how-many K-002 from9; K:numeral-formation K-251 from4;'
        + 'K:numeral-formation K-249 from4; K:numeral-formation K-250 from11; K:numeral-formation K-237 from11 to27; K:compare-size-extremes K-032 from12;'
        + 'K:compare-size-extremes K-035 from12; K:compare-size-extremes K-037 from12; K:compare-size-extremes K-040 from12; K:count-forward-missing K-019 from23;'
        + 'K:dot-to-dot-sequence K-294 from25; K:same-different-visual K-080; K:compare-groups K-606 from10; K:count-how-many K-006 from9;'
        + 'K:numeral-formation K-252 from27; K:numeral-formation K-467 from27; K:before-after-back K-308 from24; K:compare-groups K-008 from8;'
        + 'K:compare-groups K-009 from8',
      math: 'K:count-how-many K-002 from2; K:count-how-many K-004 from3; K:count-how-many K-006 from3; K:count-how-many K-024 from5; K:count-how-many K-027 from5;'
        + 'K:count-out-n K-005 from4; K:one-to-one K-012; K:conservation K-445 from6; K:draw-shapes K-372 from4; K:scene-search K-059 from4;'
        + 'K:count-sides K-076 from6; K:compare-groups K-641 from7; K:compare-groups K-008 from8; K:compare-groups K-009 from8; K:compare-groups K-010 from8;'
        + 'K:one-more-one-less K-443 from9; K:compare-size-extremes K-032 from10; K:order-by-size K-033 from13; K:order-by-size K-036 from14;'
        + 'K:number-bonds-k K-414 from13; K:number-bonds-k K-415 from13; K:number-bonds-k K-416 from15; K:number-bonds-k K-417 from15;'
        + 'K:number-bonds-k K-635 from16; K:number-bonds-k K-274 from17; K:number-bonds-k K-243 from17; K:number-bonds-k K-277 from18;'
        + 'K:number-bonds-k K-276 from19; K:number-bonds-k K-456 from15; 1:make-10 K-457 from17; K:patterns K-048 from21; K:patterns K-049 from22;'
        + 'K:patterns K-053 from24; K:count-forward-missing K-632 from24; K:before-after-back K-021 from21; K:before-after-back K-022 from21;'
        + 'K:before-after-back K-023 from21; K:ordinal-position K-336 from26; K:ordinal-position K-320 from26; K:ordinal-position K-031 from25;'
        + 'K:ordinal-position K-030 from25; K:combine-groups K-028 from28; K:take-away K-451 from29; 2:share-and-group K-639 from32; K:tally-marks K-014 from34;'
        + 'K:estimate K-029 from35; 2:flat-or-solid G2-244 from29; 2:solids-in-real-life K-644 from30; K:number-bonds-k K-167 from14;'
        + 'K:find-the-change K-161 from29; K:two-more-two-fewer K-162 from31; K:faces-of-solids K-822 from31',
      numbers: 'K:one-to-one K-012; K:scene-search K-059 from4; K:scene-search K-070 from4; K:subitize K-018 from2; K:compare-groups K-010 from8;'
        + 'K:compare-size-extremes K-079 from12; K:compare-size-extremes K-037 from11; K:compare-size-extremes K-040 from11; K:classify-count-kinds K-060 from34;'
        + 'K:tally-marks K-015 from34; K:tally-marks K-025 from34; K:count-forward-missing K-019 from20; K:count-forward-missing K-020 from20;'
        + 'K:before-after-back K-022 from21; K:ordinal-position K-320 from26; K:ordinal-position K-030 from25; K:number-bonds-k K-635 from16;'
        + 'K:number-bonds-k K-277 from18; K:shape-naming K-265 from3; K:dot-to-dot-sequence K-295 from25; K:numeral-formation K-467 from27;'
        + 'K:compare-groups K-346 from10; K:moves-on-a-track K-160 from22; K:two-more-two-fewer K-162 from31; K:faces-of-solids K-822 from31',
      logic: 'K:matrix-logic K-068; K:shadow-closure K-069; K:shadow-closure K-057; K:same-different-visual K-058; K:same-different-visual K-062;'
        + 'K:same-different-visual K-078; K:grid-copy K-286',
      closing: 'K:mazes K-406; K:mazes K-407; K:mazes K-413; K:mazes K-408; K:spot-the-difference K-061; K:spot-the-difference K-398; K:shadow-closure K-057;'
        + 'K:same-different-visual K-062; K:same-different-visual K-058; K:dot-to-dot-sequence K-285 from24; K:dot-to-dot-sequence K-296 from25;'
        + 'K:patterns K-077 from22; K:patterns K-050 from23; K:patterns K-052 from23; K:colour-by-number K-266 from36; K:mazes K-411 from28; K:mazes K-242;'
        + 'K:spot-the-difference K-400; K:grid-copy K-286; K:shadow-closure K-069; K:grid-copy K-502; K:patterns-around-us K-166 from26',
    },
    // français (fr-units-k, 2026-12-22): from<n> = the week in which the type's own lesson is done. Left out: cards and scissors (K-324, K-347,
    // K-350, K-348, K-240, K-264, K-381, K-537), the class's own names or families (K-921, K-323, K-342), dictation one by one (K-907), two
    // languages of the class (K-122), each child's pronunciation (K-114), titles with a placeholder (K-327, K-317, K-325, K-326, K-116)
    literacy: {
    morning: 'K:same-different-visual K-044 to4; K:shadow-closure K-057 to4; K:matrix-logic K-068 to4; K:mazes K-406 to2; K:mazes K-405 to2; K:spot-the-difference K-399 to2; K:pre-writing-strokes K-385 from3 to7; K:pre-writing-strokes K-244 from9 to13; K:pre-writing-strokes K-245 from15 to19; K:pre-writing-strokes K-246 from21 to25;'
      + 'K:category-odd-one-out K-043 from7 to30; K:category-sort K-042 from5 to8; K:category-sort K-235 from10 to15; K:count-syllables K-233 from6 to18; K:count-syllables K-234 from16;'
      + 'K:letter-identification K-229 from18 to28; K:letter-case K-222 from24 to33; K:letter-formation K-258 from25 to33; K:alphabet-order K-223 from27;'
      + 'K:rhyme K-232 from17 to24; K:word-sentence-tracing K-310 from33',
    logic: 'K:mazes K-405 to3; K:mazes K-407 to3; K:spot-the-difference K-398 to3; K:spot-the-difference K-399 to3',
    phonics: 'K:listening-to-noises K-903 from2 to7; K:how-many-words K-911 from4 to14; K:long-and-short-words K-904 from6 to16; K:same-syllable K-111 from7 to18;'
      + 'K:syllable-blend-take-away-swap K-912 from7 to17; K:rhyme-and-beat-in-poems K-910 from10 to18; K:rhyme K-352 from11 to28; K:same-or-different-words K-914 from14 to21;'
      + 'K:letter-identification G1-726 from17; K:beginning-sounds K-535 from21 to30; K:beginning-sounds K-328 from23; K:digraphs-k K-378 from24 to29;'
      + 'K:push-the-sounds K-916 from29 to33; K:segment-phonemes K-329 from32',
    reading: 'K:feelings K-331 to3; K:animal-groups-homes K-209 to3; K:fruit-vegetable K-202 to3; K:talk-rules K-923 from2 to8; K:greet-ask-and-tell K-922 from2 to9; K:voice-that-fits K-930 from3 to12; K:opposites K-351 from8 to20; K:act-out-verbs K-935 from9 to14; K:book-parts K-925 from9 to22;'
      + 'K:left-to-right K-917 from10 to15; K:story-who-where K-742 from11 to24; K:story-that-repeats K-112 from12 to22; K:story-sequencing K-379 from13 to24; K:character-feelings K-113 from14 to24;'
      + 'K:say-what-i-did K-118 from19 to24; K:say-when K-119 from20 to26; K:say-who K-120 from20 to30; K:articles K-288 from21 to31; K:describe-and-say-more K-928 from22 to32; K:make-the-sentence-longer K-937 from22 to33;'
      + 'K:tale-characters K-121 from24; K:predict-and-find-clues K-940 from25; K:retell-beginning-middle-end K-941 from26; K:characters-in-a-play K-944 from26; K:compare-two-stories K-943 from27;'
      + 'K:story-reminds-me-of K-832 from28; K:print-around-us K-905 from28; K:class-tools K-123 from29; K:types-of-texts K-938 from30; K:text-layouts K-124 from31; K:numbered-steps-how-to K-947 from32;'
      + 'K:ways-to-send-a-message K-739 from33; K:choose-a-book-and-read K-951 from35',
    writing: '1:sit-and-hold-the-pencil G1-964 from2 to5; K:letter-case K-115 from14; K:spoken-written-words K-918 from31; K:cvc-build K-125 from32;'
      + 'K:spell-first-words K-837 from32; K:word-sentence-tracing K-315 from33; K:small-moment-draw-write K-920 from35',
    closing: 'K:fruit-vegetable K-202 to5; K:animal-groups-homes K-209 to5; K:transport-flying K-210 from6 to10; K:day-night K-208 from9 to17; K:seasons K-207 from22 to27; K:weather-temperature K-211 from27; K:animal-babies K-205 from11 to16; K:community-helpers K-213 from7 to20;'
      + 'K:animal-groups-homes K-204 from8 to12; K:transport-flying K-206 from14 to17; K:pre-writing-strokes K-418 from3; K:pre-writing-strokes K-422 from3; K:pre-writing-strokes K-425 from3; K:pre-writing-strokes K-427 from9;'
      + 'K:pre-writing-strokes K-423 from5; K:pre-writing-strokes K-431 from6; K:pre-writing-strokes K-386 from4; K:pre-writing-strokes K-387 from4; K:pre-writing-strokes K-428 from3;'
      + 'K:pre-writing-strokes K-430 from5; K:pre-writing-strokes K-432 from4; K:pre-writing-strokes K-424 from18; K:mazes K-409 from18 to22; K:mazes K-410 from23 to27; K:mazes K-412 from28; K:alphabet-order K-309 from18',
  },
  },
};
