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
 * from<n> here is the week in which the type's OWN lesson of the Norwegian plan is done (a point has several lessons, its first may
 * come months earlier); a page of an earlier school year has none. Chosen by a teacher of skolestart to 3. trinn (2026-12-22).
 */
'use strict';
module.exports = {
  1: {
    /* norsk (no-units-1, 2026-12-22). from<n> = the week in which the type's own lesson is done (calendar of no-units-1); a page that prints or asks any
     * letter waits for week 15, when the alphabet has been taught; before that a letter page is one the class has just finished. Left
     * out, with the reason: cards and scissors (K-324, K-240, K-264, K-347, K-348, K-349, K-350, K-381, G1-324), the child's own things
     * or languages (K-323, K-342, K-345, G1-737, G1-680, G1-740, G1-966, G1-886), a page the class teacher leads (G1-732, G1-733,
     * G1-734, G1-735, G1-736, G1-738, G1-795, G1-805, G1-723, K-628 to K-631), words the year does not teach (G1-293, G1-300, G1-352,
     * G1-371, G1-372, G1-397), and the ways of writing a letter the class teacher must watch (K-238, K-254 to K-257, K-278 to K-283,
     * G1-731, G1-964). morning and closing are spare sheets (lists/no-rings.js). */
    literacy: {
      morning: '1:word-families-syllable-reading G1-332 from20 to31; 1:word-families-syllable-reading G1-334 from24; K:matrix-logic K-068 to16; K:same-different-visual K-058 to2; K:spot-the-difference K-398 to16; K:grid-copy K-286 to16; K:shadow-closure K-057 to18; K:shadow-closure K-069 to30; K:category-odd-one-out K-043 to14; K:story-sequencing K-379 from16 to28; K:rhyme K-232 from12 to12; 1:find-the-differences G1-412 from5 to5; 1:picture-sudoku G1-158 from11 to11; 1:phoneme-boxes G1-312 from14 to14;'
        + 'K:letter-identification K-229 from15 to28; K:letter-case K-222 from15; K:alphabet-order K-223 from15 to19; K:vowels-consonants K-230 from15; K:sound-position K-226 from15 to30; K:sound-position K-227 from15 to30; K:beginning-sounds K-228 from15 to28;'
        + 'K:word-picture-match K-225 from22; 1:alphabetical-order G1-245 from24; 1:question-words G1-375 from29; K:articles K-306 from37; 1:opposites G1-336 from37; K:singular-plural K-302 from37; 1:cloze G1-368 from29',
      phonics: 'K:rhyme K-352 from1 to1; K:count-syllables K-233 from2 to2; K:rhyme K-352 from3 to3; K:count-syllables K-234 from4 to4; K:rhyme K-232 from5 to5; 1:letter-sound-intro G1-711 from6 to6; K:count-syllables K-233 from7 to7;'
        + 'K:segment-phonemes K-732 from8 to8; 1:letter-sound-intro G1-714 from9 to9; K:rhyme K-232 from10 to10; 1:letter-sound-intro G1-716 from11 to11; K:segment-phonemes K-329 from12 to12; 1:letter-sound-intro G1-719 from13 to13; 1:blends-start G1-715 from14 to14;'
        + 'K:rhyme K-352 from15 to23; K:rhyme K-232 from15 to22; K:count-syllables K-233 from15 to20; K:count-syllables K-234 from15 to22; 1:syllables-split G1-328 from15 to24; K:segment-phonemes K-329 from15 to23; 1:phoneme-boxes G1-312 from22 to26;'
        + '1:letter-sound-intro G1-720 from15 to16; 1:letter-sound-intro G1-724 from15 to17; 1:letter-sound-intro G1-725 from16 to18; 1:letter-sound-intro G1-727 from18 to20; K:letter-identification G1-726 from15 to31; K:beginning-sounds K-221 from15 to26; K:segment-phonemes K-318 from15 to28; K:segment-phonemes K-330 from15 to28; 1:phoneme-boxes G1-314 from15 to28;'
        + '1:syllables-split G1-326 from15 to31; 1:syllable-vowel G1-329 from15 to31; 1:syllables-split G1-325 from22 to31; 1:syllables-split G1-327 from22 to31;'
        + '1:long-or-short-vowel G1-729 from21 to27; 1:first-double-consonants G1-806 from21 to27; 1:letter-sound-intro G1-702 from21 to27; 1:letter-sound-intro G1-706 from21 to27; 1:word-families-syllable-reading G1-332 from21 to31; 1:word-families-syllable-reading G1-331 from24 to31; 1:word-families-syllable-reading G1-334 from24 to31',
      reading: 'K:category-sort K-235 from2 to2; K:opposites K-351 from3 to3; K:category-sort K-042 from4 to4; K:category-sort K-235 from6 to6; K:story-sequencing K-379 from7 to7; K:category-sort K-235 from8 to8; K:category-sort K-235 from10 to10; K:story-sequencing K-379 from11 to11; K:category-sort K-042 from12 to12; K:story-sequencing K-379 from14 to14;'
        + '1:word-families-syllable-reading G1-330 from15 to28; 1:word-families-syllable-reading G1-306 from15 to28; 1:flash-words G1-967 from24 to30; 1:tricky-words-said-was-of-could G1-717 from15 to22; 1:tricky-words-said-was-of-could G1-721 from15 to24; 1:tricky-words-said-was-of-could G1-728 from21 to30;'
        + '1:read-and-follow G1-338 from29; 1:read-and-follow G1-251 from29; 1:read-and-follow G1-308 from29; 1:read-and-follow G1-341 from29; 1:read-and-follow G1-339 from30; 1:read-and-follow G1-340 from30; 1:cloze G1-350 from29; 1:cloze G1-367 from29; 1:question-words G1-353 from29; 1:question-words G1-373 from29;'
        + '1:repeated-reading G1-786 from32; 1:story-key-details G1-739 from32; 1:retell-and-lesson G1-581 from32; 1:story-sequencing G1-400 from32; 1:story-sequencing G1-401 from32; 1:story-sequencing G1-402 from32;'
        + '1:info-text-key-details G1-745 from37; 1:text-features G1-746 from37; 1:writing-tells-something G1-970 from37; 1:opposites G1-337 from37; 1:synonyms G1-395 from38; 1:words-by-category G2-651 from38',
      writing: 'K:pre-writing-strokes K-385 from1 to1; K:pre-writing-strokes K-244 from5 to5; K:pre-writing-strokes K-245 from9 to9; K:pre-writing-strokes K-246 from13 to13;'
        + 'K:cvc-build K-231 from15 to30; K:cvc-build K-224 from15 to30; K:word-sentence-tracing K-289 from15 to26; K:word-sentence-tracing K-284 from15 to26; 1:rhyming G1-309 from15 to30; 1:rhyming G1-343 from15 to30; 1:rhyming G1-344 from15 to30; 1:rhyming G1-345 from18 to30;'
        + '1:spell-picture-words G1-301 from24; 1:spell-picture-words G1-303 from24; 1:spell-picture-words G1-304 from24; 1:spell-picture-words G1-258 from24; 1:spell-picture-words G1-259 from24; 1:spell-picture-words G1-291 from24; 1:spell-picture-words G1-260 from24;'
        + 'K:word-sentence-tracing K-290 from26 to31; K:word-sentence-tracing K-311 from26 to31; K:word-sentence-tracing K-291 from26 to31; 1:alphabetical-order G1-262 from24 to31; K:capital-letter G1-718 from29; 1:unscramble-sentence G1-282 from29; 1:unscramble-sentence G1-249 from29; 1:unscramble-sentence G1-302 from29; 1:cloze G1-366 from29;'
        + 'K:spaces-between-words G1-730 from35; 1:write-a-sentence G1-708 from35; 1:list-and-note G1-741 from35; 1:opposites G1-307 from37; K:singular-plural K-287 from37; K:singular-plural K-314 from37',
      closing: 'K:pre-writing-strokes G1-429 from2; K:pre-writing-strokes G1-431; K:pre-writing-strokes G1-433 from3; K:pre-writing-strokes K-424; K:pre-writing-strokes K-428 to28; K:pre-writing-strokes K-430 to30; K:pre-writing-strokes K-423 to20; K:pre-writing-strokes K-432 to16; K:pre-writing-strokes K-420 to20; K:pre-writing-strokes K-421 to16; K:word-sentence-tracing G1-430 from15;'
        + 'K:mazes K-413; K:mazes K-410 from15; K:mazes K-409 from15; K:spot-the-difference K-399 to30;'
        + '1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:find-the-differences G1-415; 1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:mazes G1-423 to7; 1:mazes G1-424; 1:mazes G1-425; 1:picture-sudoku G1-158 from6 to6; 1:picture-sudoku G1-158 from9 to9; 1:picture-sudoku G1-158 from13 to14; K:shadow-closure K-069 from4 to16; K:grid-copy K-286 from4; K:matrix-logic K-068 from4; K:alphabet-order K-309 from15; 1:alphabetical-order G1-426 from24; 1:read-and-follow G1-252 from29; 1:read-and-follow G1-409 from29; 1:read-and-follow G1-410 from29; 1:read-and-follow G1-411 from29; 1:read-and-follow G1-242 from29; 1:read-and-follow G1-342 from30',
    },
    math: {
      morning: 'K:same-different-visual K-039 to3; 1:fluency-within-20 G1-214 from5 to19; K:subitize K-018 to12; K:count-how-many K-002 to8; K:count-forward-missing K-019 to12; K:before-after-back K-021 from4 to19;'
        + 'K:before-after-back K-022 from4 to19; K:before-after-back K-023 from4 to12; 1:make-10 G1-106 from5 to19; 1:missing-number-equations G1-218 from4 to19; 1:fluency-within-20 G1-216 from12;'
        + 'K:count-forward-missing K-020; 1:skip-counting G1-123 from27; 1:skip-counting G1-124 from28; 1:skip-counting G1-125 from28; K:number-bonds-20 K-275 from9;'
        + '1:doubles-halves G1-287 from11 to30; 1:number-line-placement G1-274 from7 to19; 1:doubles-halves G1-298 from11; 1:tens-and-ones G1-564 from6 to28; 1:number-words G1-223 from7;'
        + '1:missing-number-equations G1-215 from14; 1:count-on-back-hops G1-118 from8; 1:count-on-back-hops G1-119 from8',
      math: 'K:count-out-n K-011 to3; K:compare-groups K-008 to3; K:count-how-many K-002 to3; K:number-bonds-k K-243 from5 to19; K:number-bonds-k K-274 from5 to19; K:number-bonds-k K-276 from5 to19; 1:add-within-10-models G1-101 from4 to12; 1:add-within-10-models G1-110 from4 to12;'
        + '1:add-within-10-models G1-105 from4 to12; 1:subtract-cross-out G1-103 from5 to15; 1:subtract-cross-out G1-104 from5 to15; 1:write-the-equation G1-444 from4 to19; 1:make-10 G1-106 from5 to19;'
        + 'K:number-bonds-k K-635 from5 to19; K:position-words K-064 to19; K:position-words K-065 to19; K:position-words K-066 to19; 1:shape-attributes G1-381 from32;'
        + '1:shape-attributes G1-382 from32; 1:shape-attributes G1-383 from33; K:teen-numbers K-627 from4 to22; K:teen-numbers K-634 from4 to22; K:teen-numbers K-448 from4 to22;'
        + 'K:teen-numbers K-637 from4 to22; K:count-how-many K-640 to19; 1:tens-and-ones G1-564 from6 to28; 1:number-of-the-day G1-255 from9 to30; 1:ordinal-numbers G1-315 from20;'
        + '1:ordinal-numbers G1-317 from20; 1:doubles-halves G1-287 from11 to30; 1:doubles-halves G1-288 from11; 1:count-on-back-hops G1-116 from4; 1:count-on-back-hops G1-117 from4;'
        + '1:add-three-addends G1-112 from15; 1:add-three-addends G1-445 from15; 1:fact-families G1-219 from4 to19; 1:fact-families G1-221 from4 to19; 1:fact-families G1-566 from12;'
        + '1:missing-number-equations G1-218 from4 to19; 1:missing-number-equations G1-115 from4; 1:true-false-equations G1-443 from14; 1:number-walls G1-266 from15; 1:number-walls G1-268 from15;'
        + '1:measure-length-units G1-139 from29; 1:measure-length-units G1-140 from29; 1:time-read G1-148 from17; 1:time-set-hands G1-233 from17; 1:hundreds-chart K-633 from25;'
        + '1:hundreds-chart G1-129 from26; 1:skip-counting G1-123 from27; 1:compare-order-two-digit G1-137 from29; 1:coins G1-228 from30; 1:coins G1-211 from30;'
        + '1:coins G1-232 from31; 1:picture-graphs-sort-count G1-146 from35; 1:picture-graphs-sort-count G1-141 from35; 1:add-within-10-models G1-102 from4 to12; 1:count-on-back-hops G1-118 from8;'
        + '1:count-on-back-hops G1-119 from8; 1:fact-families G1-562 from12; 1:fact-families G1-220 from13; 1:fact-families G1-222 from13; 1:missing-number-equations G1-215 from14;'
        + '1:fluency-within-20 G1-439 from12; 1:compare-order-two-digit G1-114 from10; 1:odd-even-pairs G1-370 from16; 1:word-problems G1-241 from22; 1:word-problems G1-568 from23;'
        + '1:word-problems G1-511 from24; 1:hundreds-chart G1-130 from26; K:count-forward-missing K-632 from26; 1:measure-length-units G2-517 from30; 1:coins G1-231 from31;'
        + '1:days-months-seasons G1-320 from19; 1:days-months-seasons G1-319 from19; 1:days-months-seasons G1-321 from20',
      numbers: 'K:compare-groups K-008 to3; K:same-different-visual K-039 to3; K:compare-groups K-606 to12; K:compare-groups K-641 to12; K:count-sides K-076 from4 to19; K:count-sides K-075 from4 to19; K:compare-groups K-010 to15;'
        + '1:number-line-placement G1-274 from7 to19; 1:number-line-placement G1-138 from7; K:position-words K-067 to15; 1:ordinal-numbers G1-316 from20; 1:ordinal-numbers G1-317 from20;'
        + '1:number-words G1-223 from7; 1:number-words G1-225 from7; 1:number-line-placement G1-275 from7; K:fact-fluency-colour-code K-267 to19; K:fact-fluency-colour-code K-268 to19;'
        + '1:doubles-halves G1-288 from11; 1:patterns-missing G1-155 from34; 1:sort-three-groups G1-160 from35; 1:shape-attributes G1-382 from32; 1:days-months-seasons G1-319 from19;'
        + '1:days-months-seasons G1-320 from19; 1:days-months-seasons G1-321 from20; 1:time-read G1-149 from17; 1:time-set-hands G1-234 from17; 1:hundreds-chart G1-130 from26;'
        + '1:compare-order-two-digit G1-114 from10; K:count-forward-missing K-632 from26',
      problems: '1:word-problems G1-238 from22; 1:word-problems G1-239 from24; 1:word-problems G1-240 from22 to24; 1:word-problems G1-213 from22; 1:word-problems G1-567 from23;'
        + '1:add-three-addends G1-570 from24; 1:coins G1-232 from31; 1:word-problems G1-241 from22; 1:word-problems G1-511 from24; 1:word-problems G1-568 from23',
      logic: 'K:matrix-logic K-068 to19; 1:picture-sudoku G1-158; K:shadow-closure K-069 to15; K:grid-copy K-286 to19',
      closing: 'K:mazes K-411 from11 to24; K:mazes K-413 to12; 1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422;'
        + '1:mazes G1-423; 1:mazes G1-424; 1:mazes G1-425; 1:find-the-differences G1-412; 1:find-the-differences G1-413;'
        + '1:find-the-differences G1-415; 1:make-10 G1-427 from4; K:dot-to-dot-sequence K-294 to12; K:dot-to-dot-sequence K-295 to12; K:dot-to-dot-sequence K-285 to12;'
        + '1:count-on-back-hops G1-294 from9; 1:skip-counting G1-285 from28; K:spot-the-difference K-399 to24; K:spot-the-difference K-398 to24; 1:picture-sudoku G1-158;'
        + 'K:grid-copy K-502; K:dot-to-dot-sequence K-296 to24; 2:symmetry-complete G1-432 from34',
    },
  },
  2: {
    /* norsk (no-units-2, 2026-12-22). literacy of scripts/sub-plans/lists/no-weeks-pools.js, and LESSONS[2].literacy of
     * no-lessons.js. from<n> = the week after the type's own lesson (calendar of no-units-2); the first weeks review 1. trinn. morning
     * and closing are the spare sheets of the two moments without a sheet (lists/no-rings-2.js). Left out, with the reason: dictations
     * and listening pages the class teacher reads (G2-709, G2-180, G2-732), talk and performance (G2-727, G2-728, G2-730, G2-731,
     * G2-982), two readers (G2-654), the child's own books (G2-663, G2-665, G2-716), long writing (G2-735 to G2-737, G2-739, G2-741),
     * a recipe that is carried out (G2-740), the pages of one animal (one page each, handed out in the lesson: G2-318, G2-339 to
     * G2-343), the dialect and nynorsk pages (G2-182, G2-183), and pages with a placeholder in the title that have no page of their own
     * sound left (G2-315, G2-324, G2-325). */
    literacy: {
      morning: '1:opposites G1-336 to18; 1:opposites G1-337 to24; 1:synonyms G1-395 to30; 1:alphabetical-order G1-262 from3 to14; 1:alphabetical-order G1-245 to20; 1:words-by-category G2-651 to24; 1:word-families-syllable-reading G1-334 to12;'
        + '1:word-families-syllable-reading G1-331 to18; 1:flash-words G1-967 to10; 2:question-words G2-357 from10; 1:word-classes G1-293 from20; 1:word-classes G1-300 from20; 1:articles G1-292 from20;'
        + '2:plural-nouns G2-349 from21; 1:pronouns G1-352 from27; 1:pronouns G1-371 from27; 1:alphabetical-order G1-264 from32; 2:synonyms G2-358 from32; 1:root-words G1-397 from34; 2:compound-words G2-332 from33',
      phonics: '1:syllables-split G1-328 to9; 1:word-families-syllable-reading G1-332 to4;'
        + '2:short-or-long-vowel G2-703 from5 to13; 2:spelling-rules G2-704 from5 to14; 2:spelling-rules G2-705 from6; 2:spelling-rules G2-707 from6; 2:vowel-length-word-pairs G2-706 from7 to15; 2:m-or-mm G2-708 from8;'
        + '2:hard-and-soft-vowels G2-719 from13; 2:sj-sound G2-720 from13; 2:tj-sound G2-721 from14; 2:sj-or-tj G2-723 from14;'
        + '2:j-sound G2-722 from23; 2:hv-words G2-176 from24; 2:silent-letters G2-872 from24; 2:silent-t-and-g G2-177 from25; 2:ei-sound-eg-egn G2-178 from25; 2:short-o-for-aa G2-179 from26; 2:spell-frequent-words G2-921 from26',
      reading: '1:read-and-follow G1-338 to6; 1:read-and-follow G1-341 to8; 1:cloze G1-350 to8; 1:cloze G1-367 to10; 1:question-words G1-353 to7; 1:question-words G1-373 to9; 1:story-key-details G1-739 to11; 1:info-text-key-details G1-745 to12; 1:text-features G1-746 to12;'
        + '2:predict-and-check G2-711 from12; 2:hard-words-detective G2-712 from12; 2:pictures-in-the-head G2-713 from13; 2:questions-on-and-between-lines G2-714 from13;'
        + '2:read-and-answer G2-254 from15; 2:read-and-answer G2-269 from15 to28; 2:read-and-answer G2-270 from15; 2:read-and-answer G2-271 from15; 2:read-and-answer G2-272 from15; 2:read-and-answer G2-273 from15; 2:cloze-context G2-350 from17 to20;'
        + '2:word-classes G2-285 from21; 2:describe-a-character G2-734 from23; 2:text-features G2-738 from30; 2:synonyms G2-373 from32; 2:synonyms~doing-stage G2-374 from32; 2:rhyme-repeat-and-beat G2-768 from35; 2:poem-parts G2-674 from35',
      writing: '1:spell-picture-words G1-259 to4; 1:spell-picture-words G1-291 to6; K:spaces-between-words G1-730 to5; 1:write-a-sentence G1-708 to8; 1:unscramble-sentence G1-249 to9; 1:unscramble-sentence G1-282 to8; 1:unscramble-sentence G1-302 to12;'
        + '2:sentence-boundaries G2-274 from8; 2:sentence-types G2-725 from9; 2:sentence-boundaries G2-307 from9; 2:sentence-boundaries G2-281 from9; 2:sentence-boundaries G2-311 from9; 2:capitals-special-names G2-726 from10; 2:question-words G2-356 from10;'
        + '1:joining-words G1-594 from11; 2:expansion-test G2-892 from11; 2:articles-definite-indefinite G2-717 from20; 2:compare-with-adjectives G2-718 from21; 2:describe-a-picture G2-299 from21; 2:describe-a-picture G2-300 from21; 2:retell-with-starters G2-378 from22;'
        + '2:verb-forms G2-338 from27 to30; 2:pronouns G2-354 from27; 2:compound-or-two-words G2-001 from34; 2:two-meanings-in-sentences G2-724 from34; 2:spoken-and-written-language G2-729 from36; 2:copy-correctly G2-642 from37',
      closing: '1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:find-the-differences G1-415; 1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:mazes G1-423; 1:mazes G1-424; 1:mazes G1-425;'
        + '1:read-and-follow G1-409; 1:read-and-follow G1-252; 1:read-and-follow G1-410; 1:read-and-follow G1-411; 1:read-and-follow G1-242; 1:read-and-follow G1-342; 1:alphabetical-order G1-426; 1:picture-sudoku G1-158; K:pre-writing-strokes G1-429; K:pre-writing-strokes G1-431; 2:find-differences G2-388 from12; 2:find-differences G2-389 from12; 1:opposites G1-307 from25; 2:describe-a-picture G2-299 from22; 2:describe-a-picture G2-300 from22; 1:synonyms G1-395 from31',
    },
    math: {
      morning: '1:compare-order-two-digit G1-137 from20; 1:number-line-placement G1-276 from20; 2:hundreds-chart-moves G2-322 from20; 1:number-line-placement G1-277 from20; 1:hundreds-chart G1-310 from20; 1:fluency-within-20 G1-216 from3 to19; 1:fluency-within-20 G1-217 from3 to19; 1:doubles-halves G1-298 from2 to19; 1:doubles-halves G1-299 from2 to19; 1:fluency-within-20 G1-214 to12;'
        + '1:one-ten-more-less G1-132 from9; 1:open-number-line G2-501 from15; 1:mental-math-to-100 G1-446 from16; 1:mental-math-to-100 G1-558 from13; 1:skip-counting G1-123 to12;'
        + '1:skip-counting G1-124 to12; 1:one-ten-more-less G1-131 from9; 1:missing-number-equations G1-215 to15; 1:mental-math-to-100 G1-559 from14; K:number-bonds-20 K-275 to12;'
        + '1:fact-families G1-209 from3 to19; 1:fluency-within-20 G1-561 from3 to19; 1:number-walls G1-267 from4 to19; 1:doubles-halves G1-296 from2 to15; 1:doubles-halves G1-297 from2 to15;'
        + '2:odd-even G2-218 from36',
      math: '1:fluency-within-20 G1-216 from3 to19; 1:fluency-within-20 G1-556 from3 to19; 1:fluency-within-20 G1-439 to19; 1:fact-families G1-220 to19; 1:fact-families G1-222 to19;'
        + '2:bundle-ten-ones G1-560 from5; 2:number-line-not-from-zero G2-305 from11; 2:number-line-not-from-zero G2-310 from11; 2:number-line-not-from-zero G2-395 from12; 2:hundreds-chart-moves G2-321 from9;'
        + '2:hundreds-chart-moves G2-322 from9; 1:open-number-line G2-500 from15; 1:open-number-line G2-501 from15; 1:mental-math-to-100 G2-504 from16; 2:column-method G2-256 from20;'
        + '2:column-method G2-251 from20; 2:add-sub-within-100-practice G2-313 from17; 2:column-method G2-259 from20; 2:2d-attributes G2-241 from29; 2:solids-in-real-life G2-243 from30;'
        + '2:3d-faces-edges-vertices G2-245 from30; 2:3d-faces-edges-vertices G2-246 from30; 1:odd-even-pairs G1-370 to19; 2:odd-even G2-352 from35; 2:fraction-of-a-set G2-233;'
        + '2:compare-lengths G2-236 from27; 2:mass-grams G2-261 from28; 1:time-read G1-149 to19; 1:time-set-hands G1-234 to19; 1:time-set-hands G1-235 from22;'
        + '2:time-5-min-quarter G2-250 from22; 1:coins G1-230 from23 to19; 1:coins G1-231 to19; 2:shopping-money G2-291 from24; 2:shopping-money G2-289 from24;'
        + '2:shopping-money G2-293 from24; 2:shopping-money G2-294 from24; 2:bar-graphs G2-239 from33; 2:bar-graphs G2-237 from33; 2:scaled-pictograph G2-238 from34;'
        + '1:fact-families G1-566 from3 to19; 1:add-three-addends G1-445 to19; 1:tens-and-ones G1-563 from5; 2:add-with-blocks G1-573 from16; 1:fluency-within-20 G1-561 from3 to19;'
        + '1:near-doubles G1-449 from2 to19; 1:doubles-halves G1-296 from2 to15; 1:doubles-halves G1-297 from2 to15; 1:number-walls G1-267 from4 to19; 1:number-walls G1-289 from4 to19;'
        + '1:number-words G1-224 from6; 1:number-of-the-day G1-257 from7; 1:number-of-the-day G1-256 from7; 1:hundreds-chart G1-347 from8; 2:hundreds-chart-moves G2-323 from10;'
        + '1:mental-math-to-100 G1-565 from14; 1:mental-math-to-100 G1-557 from14; 1:open-number-line G1-438 from15; 1:bar-model G1-448 from18; 2:column-method G2-255 from20;'
        + '2:time-5-min-quarter G2-249 from21; 1:time-set-hands G1-236 from22; 2:calendar G2-296 from23; 2:calendar G2-297 from23; 2:measure-with-ruler G2-235 from26;'
        + '2:mass-grams G2-262 from28; 2:3d-faces-edges-vertices G2-242 from30; 2:symmetry-line G2-248 from31; 2:line-plots G2-240 from33; 2:odd-even G2-218 from36;'
        + '1:odd-even-pairs G1-351 from36',
      numbers: '2:2d-attributes G2-241 from29; 2:number-line-not-from-zero G2-305 from11; 1:add-three-addends G1-445 to19; 1:true-false-equations G1-443 to19; 1:fact-families G1-222 to19;'
        + '2:hundreds-chart-moves G2-322 from9; K:odd-even-pairing K-016 to10; 1:compare-order-two-digit G1-137 from7; 1:number-line-placement G1-276 from11; 1:number-line-placement G1-277 from11;'
        + '1:skip-counting G1-278; 1:skip-counting G1-279; 1:time-read G1-148 to10; 1:coins G1-228 to15; 1:coins G1-229 from23;'
        + '2:shopping-money G2-472 from25; 1:hundreds-chart G1-310 from8; 1:number-words G1-226 from6; 1:number-words G1-227 from6; 2:odd-even G2-351 from35;'
        + '1:measure-length-units G1-139 to12; 1:measure-length-units G1-140 to12; 2:odd-even G2-218 from36; 1:odd-even-pairs G1-351 from36; 2:calendar G2-296 from23;'
        + '2:measure-with-ruler G2-235 from26; 2:line-plots G2-240 from33; 1:number-words G1-224 from6; 1:number-of-the-day G1-256 from7; 2:time-5-min-quarter G2-249 from21;'
        + '2:mass-grams G2-262 from28',
      problems: '2:two-step-word-problems G2-509 from18; 2:two-step-word-problems G2-506 from18; 2:two-step-word-problems G2-510 from19; 2:two-step-word-problems G2-512 from19; 2:two-step-word-problems G2-511 from19;'
        + '1:word-problems G1-511 to19; 1:word-problems G1-240 to10; 1:word-problems G1-241 to19; 1:word-problems G1-567 to19; 1:word-problems G1-568 to19;'
        + '2:compare-lengths G2-518 from27',
      logic: '1:logic-picture-clues G1-349; 2:logic-grid G2-319; 1:picture-sudoku G1-158; K:matrix-logic K-068 to10',
      closing: '1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:mazes G1-423; 1:mazes G1-424;'
        + '1:mazes G1-425; 1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:find-the-differences G1-415; 2:find-differences G2-389;'
        + '2:skip-count-5-10-100 G2-304 from12; 2:skip-count-5-10-100 G2-314 from12; 2:skip-count-5-10-100 G2-392 from12; 1:make-10 G1-427 to15; 1:skip-counting G1-285;'
        + '1:count-on-back-hops G1-294 to19; 1:picture-sudoku G1-158; K:grid-copy K-502 to10; 2:find-differences G2-388; 1:logic-picture-clues G1-349',
    },
  },
  3: {
    /* norsk (no-units-3, 2026-12-23). literacy of scripts/sub-plans/lists/no-weeks-pools.js, and LESSONS[3].literacy of
     * no-lessons.js (no-units-3). from<n> = the week after the type's own lesson (calendar of no-units-3); the first weeks review 2. trinn.
     * morning and closing are the spare sheets of the two moments without a sheet (lists/no-rings-3.js). Left out, with the reason: talks,
     * plays and partner work with roles (G3-005, G3-683, G3-687 to G3-689, G3-773, G3-774, G3-776 to G3-778), what the class teacher reads
     * aloud or dictates (G3-770, G3-976), invitations dated in autumn and winter (G3-779), the child's own book, plan or long text (G3-003, G3-670, G3-676, G3-678, G3-694, G3-737, G3-741,
     * G3-748 to G3-750, G3-753, G3-756, G3-757, G3-764, G3-766, G3-780 to G3-782), what is looked up (G3-762, G3-772), what is talked over
     * at home or in the class (G3-262, G3-986), and dictations of 2. trinn (G2-180, G2-709). */
    literacy: {
      morning: '2:word-classes G2-275 to16; 2:pronouns G2-353 to12; 2:verb-forms G2-334 to10; 2:verb-forms G2-317 to10; 2:pronouns G2-355 to14; 1:words-by-category G2-651 to8; 2:articles-definite-indefinite G2-717 to8; 1:shades-of-meaning G1-396 to12; 2:word-classes G2-285 to12; 2:articles-definite-indefinite G2-717 to8; '
        + '2:word-classes G2-286 from7; 2:word-classes G2-287 from8; 3:find-a-book-in-the-library G3-269 from4; 3:noun-four-forms G3-151 from9; 2:verb-forms G2-336 from12; 2:verb-forms G2-335 from12; 3:adjective-suffixes-ig-lich G3-984 from11;'
        + '3:future-tense G3-742 from14; 3:capital-or-small-letter G3-769 from18; 3:och-or-att G3-759 from20; 3:e-or-ae G3-153 from21; 3:bokmaal-nynorsk-words G3-159 from24; 2:root-words G2-359 from27; 3:root-words-in-context G3-399 from28; 3:word-fields G3-397 from28',
      phonics: '2:spelling-rules G2-707 to6; 2:m-or-mm G2-708 to7; 2:sj-or-tj G2-723 to6; 2:short-o-for-aa G2-179 to9; 2:silent-t-and-g G2-177 to10;'
        + '3:noun-four-forms G3-151 from9; 3:plural-nouns G3-532 from9 to14; 3:plural-nouns G3-533 from9; 3:endings-that-agree G3-452 from10 to15; 3:adjective-suffixes-ig-lich G3-984 from11; 3:past-tense-endings G3-152 from12 to20; 3:verb-table G3-163 from13;'
        + '3:double-consonant-before-ending G3-154 from20; 3:words-that-sound-alike G3-771 from21; 3:e-or-ae G3-153 from21; 3:compound-nouns-and-linking-letters G3-441 from22; 3:bokmaal-nynorsk-words G3-159 from24; 3:root-words-in-context G3-399 from28; 3:word-fields G3-397 from28; 3:wordplay G3-157 from29',
      reading: '2:read-and-answer G2-273 to6; 2:read-and-answer G2-271 to7; 2:hard-words-detective G2-712 to5; 2:describe-a-character G2-734 to8;'
        + '3:story-evidence G3-738 from4; 3:characters-actions G3-739 from5; 3:central-message G3-740 from5; 3:mark-key-words G3-671 from7; 3:main-idea-key-details G3-672 from8; 3:context-clues G3-973 from9; 3:events-cause-effect G3-501 from10; 3:opinion-and-reasons G3-548 from10;'
        + '3:story-endings G3-837 from14 to20; 3:folk-tale-features G3-751 from17 to20; 3:kinds-of-traditional-tales G3-979 from18; 3:tales-from-around-the-world G3-752 from18; 3:norse-myths G3-754 from19; 3:poem-rhyme-simile-repetition G3-755 from20; 3:read-nynorsk G3-161 from25; 3:nordic-neighbours G3-162 from26;'
        + '3:answer-with-evidence G3-760 from27; 3:who-wrote-it-and-why G3-763 from28; 3:maps-diagrams-photos G3-765 from29; 3:literal-nonliteral G3-970 from29; 3:text-features-search-tools G3-761 from28; 3:give-and-follow-directions G3-775 from32; 3:kind-words-online G3-816 from36; 3:song-lyrics G3-158 from35; 3:comics-and-picture-books G3-758 from35',
      writing: '2:sentence-boundaries G2-282 to10; 2:pronouns G2-355 to9; 2:pronouns G2-353 to9; 1:joining-words G1-594 to6; 2:expansion-test G2-892 to8; 2:sentence-boundaries G2-311 to6; 3:cursive-sentences G3-401 from5;'
        + '3:comparing-adjectives-adverbs G3-657 from10; 3:parts-of-speech G3-743 from11 to17; 3:describe-the-setting G3-745 from12; 3:time-words-in-stories G3-746 from13; 3:story-opening G3-744 from12; 3:sin-or-hans G3-001 from14; 3:future-tense G3-742 from14; 3:paragraphs G3-004 from14; 3:de-or-dem G3-002 from15;'
        + '3:end-marks-own-texts G3-767 from16; 3:commas-in-lists G3-768 from17; 3:comma-before-men G3-156 from17; 3:dialogue-and-description G3-747 from18; 3:capital-or-small-letter G3-769 from18; 3:joining-words G3-971 from21; 3:och-or-att G3-759 from20; 3:da-or-naar G3-155 from22; 3:bokmaal-nynorsk-sentences G3-160 from24;'
        + '3:write-for-a-reader G3-704 from32 to35; 3:make-a-poster G3-783 from36',
      closing: '2:describe-a-picture G2-278; 2:pictures-in-the-head G2-713 to14; 2:book-profile G2-716 to8; 2:two-meanings-in-sentences G2-724 to12; 2:write-an-invitation G2-672 to16; 2:friendly-letter G2-673 to16; 2:write-an-instruction G2-741 to16; 2:retell-with-starters G2-378; 1:find-the-differences G1-412 to12; 1:mazes G1-424; 1:mazes G1-425; 1:mazes G1-421 to14; 1:mazes G1-422; 1:find-the-differences G1-415; 1:find-the-differences G1-414;'
        + '2:cursive-writing G2-386 from4; 2:read-cursive G2-387 from4; 2:cursive-writing G2-385 from4; 3:cursive-sentences G3-401 from5; 3:time-words-in-stories G3-746 from13; 3:describe-the-setting G3-745 from12; 3:story-opening G3-744 from12; 3:wordplay G3-157 from29; 3:comics-and-picture-books G3-758 from35; 1:find-the-differences G1-413 from26; 1:mazes G1-423 from26; 1:mazes G1-420 from38; 3:verb-table G3-163 from25; 2:pronouns G2-354 from30; 3:commas-in-lists G3-768 from35; 2:cursive-writing G2-384 from22; 2:cursive-writing G2-377 from26; 3:song-lyrics G3-158 from37; 3:revise-a-story G3-750 from27; 3:poem-rhyme-simile-repetition G3-755 from30',
    },
    math: {
      morning: '3:times-tables G3-358 from20; 2:hundred-more-less G2-226 from4; 3:times-tables G3-364 from17 to21; 3:times-tables G3-365 from17 to24; 3:times-tables G3-366 from18 to24;'
        + '3:times-tables G3-367 from19 to27; 3:times-tables G3-368 from19 to27; 3:times-tables G3-402 from21 to32; 3:times-tables G3-403 from33; 3:times-tables G3-404 from21;'
        + '3:times-tables G3-405 from21; 3:times-tables G3-491 from35; 3:arithmetic-patterns G3-326 from12; 3:arithmetic-patterns G3-327 from12 to34; 3:arithmetic-patterns G3-329 from12;'
        + '1:mental-math-to-100 G1-446; 2:round-to-ten G2-346 from9; 2:skip-count-3-4 G2-207 from15; 2:skip-count-3-4 G2-208 from15; 3:parity-of-sums G3-386 from11;'
        + '3:mult-number-line G3-308 from16; 3:commutative G3-410 from20; 1:doubles-halves G1-298 from19 to22; 1:fluency-within-20 G1-556 to22; 1:fact-families G1-209 to22;'
        + '1:open-number-line G2-501 to22; 1:doubles-halves G1-451 from19; 2:round-to-ten G2-221 from9',
      math: '3:times-tables G3-358 from20; 3:compare-4-digit G3-325; 3:arithmetic-patterns G3-326 from12; 3:arithmetic-patterns G3-327 from12 to34; 3:arithmetic-patterns G3-329 from12;'
        + '3:rounding G3-323 from10; 3:rounding G3-388 from10; 3:rounding G3-391 from10; 3:rounding G3-387 from10; 3:column-regrouping G3-357 from8;'
        + '3:column-regrouping G3-359 from8; 3:column-regrouping G3-360 from8; 3:column-regrouping G3-362 from7; 3:column-regrouping G3-363 from8; 3:balance-equations G3-350 from11;'
        + '3:parity-of-sums G3-386 from11; 3:mult-number-line G3-308 from16; 3:times-tables G3-482 from21; 3:times-tables G3-407 from20; 3:times-tables G3-491 from35;'
        + '3:times-tables G3-483 from21; 3:division-sharing G3-309 from23; 3:division-repeated-subtraction G3-310 from23; 3:mult-div-relationship G3-312 from24; 3:mult-div-relationship G3-311 from24;'
        + '3:mult-div-relationship G3-369 from24; 3:division-remainder G3-377; 3:division-remainder G3-380; 3:division-remainder G3-382; 3:division-remainder G3-381;'
        + '3:division-remainder G3-383; 3:muldiv-word-problems G3-371 from25; 3:muldiv-word-problems G3-372 from25; 3:muldiv-word-problems G3-373 from25; 3:muldiv-word-problems G3-374 from25;'
        + '3:muldiv-word-problems G3-376 from25; 3:muldiv-word-problems G3-375 from25; 3:scaled-graphs G3-332 from36; 3:scaled-graphs G3-333 from36; 3:scaled-graphs G3-334 from37;'
        + '2:time-5-min-quarter G2-249; 3:time-to-minute G3-354 from28; 1:time-set-hands G1-236; 1:time-set-hands G1-237 from27; 3:elapsed-duration G3-344;'
        + '3:add-subtract-time G3-356; 3:thermometer G3-345; 2:mass-grams G2-262; 2:mass-grams G2-252 from35; 2:read-jugs G2-260 from34;'
        + '2:shopping-money G2-292; 2:shopping-money G2-290; 2:shopping-money G2-295; 3:perimeter G3-337 from32; 3:same-perimeter G3-339 from32;'
        + '3:right-angles G3-341 from38; 3:classify-quadrilaterals G3-340 from38; 2:symmetry-complete G2-253; 2:symmetry-complete G2-265; 2:symmetry-complete G2-268;'
        + '3:symmetry G3-342 from39; 3:fraction-number-line G3-317; 3:fraction-number-line G3-406; 3:line-plot-halves G3-335 from36; 3:equivalent-fractions G3-318;'
        + '3:equivalent-fractions G3-322; 3:fraction-of-set G3-320; 2:column-method G2-257 from5; 2:column-method G2-251 from7; 2:subtract-with-blocks G2-513 from5;'
        + '2:column-method G2-258 from5; 2:column-method G2-502 from6; 2:column-method G2-514 from7; 3:column-regrouping G3-361 from6; 3:estimate-by-rounding G3-389 from10;'
        + '3:input-output G3-328 from12; 2:equal-groups-times G2-209 from13; 2:equal-groups-times G2-210 from13; 2:arrays G2-211 from14; 3:mult-equal-groups G3-302 from15;'
        + '3:mult-equal-groups G3-301 from15; 1:doubles-halves G1-451 from19; 2:share-and-group G2-216 from22; 2:share-and-group G2-217 from22; 2:calendar G2-312 from29;'
        + '2:calendar G2-298 from29; 3:area-model G3-313 from30; 3:area-model G3-488 from30; 3:area-model G3-489 from31; 3:same-area G3-338 from31;'
        + '2:read-jugs G2-263 from34; 3:line-plot-halves G3-493 from35; 1:open-number-line G2-501 to22; 1:mental-math-to-100 G2-504; 2:column-method G2-256;'
        + '2:two-step-word-problems G2-510',
      numbers: '3:volume-cubes G3-346 from32; 2:time-5-min-quarter G2-250; 3:commutative G3-314 from16; 3:fraction-unit-build G3-315; 3:fraction-unit-build G3-316;'
        + '3:compare-fractions G3-319; 3:partition-equal-areas G3-343; 2:expanded-form-digit-value G2-401 from3; 2:number-line-not-from-zero G2-395; 2:number-line-not-from-zero G2-310;'
        + '2:mass-grams G2-261; 3:time-12-24 G3-355 from28; 2:arrays G2-212 from14; 3:right-angles G3-341 from38; 2:symmetry-line G2-248;'
        + '2:symmetry-line G2-247; 3:line-plot-halves G3-335 from36; 3:classify-quadrilaterals G3-340 from38; 2:scaled-pictograph G2-238; 2:hundreds-chart-moves G2-322;'
        + '2:odd-even G2-352; 3:fraction-number-line G3-481; 1:time-read G1-477; 2:read-jugs G2-503 from34; 2:calendar G2-297;'
        + '2:calendar G2-298 from29; 2:calendar G2-312 from29; 3:input-output G3-328 from12; 3:area-model G3-313 from30; 3:same-area G3-338 from31;'
        + '1:time-set-hands G1-212 from27; 2:shopping-money G2-472; 2:shopping-money G2-291',
      problems: '2:two-step-word-problems G2-511; 2:two-step-word-problems G2-509; 2:two-step-word-problems G2-512; 2:two-step-word-problems G2-506; 3:muldiv-word-problems G3-370 from25;'
        + '3:two-step-word-problems G3-485 from25; 3:two-step-word-problems G3-486 from26; 2:shopping-money G2-293; 2:compare-lengths G2-518',
      logic: '3:two-attribute-sort G3-353; 2:logic-grid G2-319; 2:logic-grid G2-344; 3:logic-grids G3-378; 1:picture-sudoku G1-158;'
        + '2:logic-grid G2-345',
      closing: '1:mazes G1-420; 1:mazes G1-422; 1:mazes G1-424; 1:mazes G1-425; 1:mazes G1-421;'
        + '1:mazes G1-423; 2:find-differences G2-388; 2:find-differences G2-389; 1:find-the-differences G1-413; 1:find-the-differences G1-415;'
        + '2:grid-coordinates G2-279 from39; 2:grid-coordinates G2-308 from39; 2:symmetry-complete G1-432; 2:symmetry-complete G2-264; 2:symmetry-complete G2-253;'
        + '2:symmetry-complete G2-266; 2:symmetry-complete G2-267; 3:two-attribute-sort G3-353; 2:logic-grid G2-344; 3:logic-grids G3-378;'
        + '3:logic-grids G3-379; 2:logic-grid G2-319; 1:logic-picture-clues G1-349; 1:picture-sudoku G1-158; 2:add-sub-within-100-practice G2-393;'
        + '2:skip-count-5-10-100 G2-304; 2:skip-count-5-10-100 G2-314; 1:find-the-differences G1-412; 1:find-the-differences G1-414; 2:logic-grid G2-345;'
        + '3:latin-square-sudoku G3-348; 3:two-attribute-sort~logic-cabinet G3-351',
    },
  },
  K: {
    // (no-units-k) språk: see drafts/sub-pool of the batch; every week names its own sheets
    literacy: {
      morning: 'K:how-to-draw K-396 from1 to1 pg:k396; K:hygiene-habits K-380 from2 to2; K:how-to-draw K-401 from3 to3 pg:k401; K:seasons K-322 from4 to4;'
        + ' K:how-to-draw K-402 from5 to5 pg:k402; K:recycling K-366 from6 to6; K:how-to-draw K-403 from7 to7 pg:k403; K:recycling K-357 from8 to8;'
        + ' K:community-helpers K-213 from9 to9; K:feelings K-331 from10 to10; K:seasons K-207 from11 to11; K:natural-made K-214 from12 to12; K:road-safety K-373 from13 to13;'
        + ' K:five-senses K-355 from14 to14; K:transport-flying K-210 from15 to15; K:day-night K-208 from16 to16; K:living-nonliving K-201 from17 to17;'
        + ' K:animal-babies K-205 from18 to18; K:weather-temperature K-211 from19 to19; K:transport-flying K-206 from20 to20; K:animal-groups-homes K-204 from21 to21;'
        + ' K:hygiene-habits K-380 from22 to22; K:natural-made K-214 from23 to23; K:how-to-draw K-401 from24 to24 pg:k401; K:seasons K-322 from25 to25;'
        + ' K:how-to-draw K-402 from26 to26 pg:k402; K:recycling K-366 from27 to27; K:how-to-draw K-403 from28 to28 pg:k403; K:recycling K-357 from29 to29;'
        + ' K:weather-temperature K-211 from30 to30; K:community-helpers K-213 from31 to31; K:how-to-draw K-396 from32 to32 pg:k396; K:seasons K-207 from33 to33;'
        + ' K:how-to-draw K-401 from34 to34 pg:k401; K:five-senses K-355 from35 to35; K:transport-flying K-210 from36 to36; K:day-night K-208 from37 to37;'
        + ' K:living-nonliving K-201 from38 to38',
      phonics: 'K:listening-to-noises K-903 from4 to4; K:rhyme K-232 from7 to7; K:rhyme-and-beat-in-poems K-910 from8 to8; K:count-syllables K-233 from9 to9;'
        + ' K:long-and-short-words K-904 from10 to10; K:two-words-make-one K-915 from11 to11; K:same-or-different-words K-914 from12 to12; K:finish-the-rhyme K-187 from14 to14;'
        + ' K:how-many-words K-911 from16 to16; K:syllable-blend-take-away-swap K-912 from18 to18; K:rhyme K-232 from20 to20; K:count-syllables K-233 from21 to21;'
        + ' K:two-words-make-one K-915 from23 to23; K:rhyme-and-beat-in-poems K-910 from25 to25; K:same-or-different-words K-914 from27 to27; K:beginning-sounds K-535 from28 to28;'
        + ' K:onset-rime-blend K-908 from29 to29; K:how-many-words K-911 from30 to30; K:beginning-sounds K-535 from31 to31; K:onset-rime-blend K-908 from33 to33;'
        + ' K:finish-the-rhyme K-187 from35 to35; K:syllable-blend-take-away-swap K-912 from37 to37',
      reading: 'K:feelings K-331 from1 to1; K:fruit-vegetable K-202 from2 to2; K:animal-groups-homes K-209 from3 to3; K:voice-that-fits K-930 from4 to4;'
        + ' K:whole-body-listening K-924 from5 to5; K:talk-rules K-735 from6 to6; K:animal-groups-homes K-209 from7 to7; K:voice-that-fits K-930 from9 to9;'
        + ' K:whole-body-listening K-924 from11 to11; K:predict-and-find-clues K-940 from12 to12; K:retell-beginning-middle-end K-941 from13 to13;'
        + ' K:characters-in-a-play K-944 from14 to14; K:fairy-tale-fable-rhyme K-939 from15 to15; K:story-who-where K-742 from16 to16; K:new-word-in-a-story K-926 from17 to17;'
        + ' K:problem-and-solution K-942 from18 to18; K:fact-book-or-story-book K-744 from19 to19; K:two-meanings K-909 from20 to20; K:place-words K-199 from21 to21;'
        + ' K:say-it-right K-875 from22 to22; K:describe-and-say-more K-928 from23 to23; K:follow-steps-in-order K-934 from24 to24; K:act-out-verbs K-935 from25 to25;'
        + ' K:ask-for-help K-932 from26 to26; K:real-life-word-connections K-936 from27 to27; K:new-word-in-a-story K-926 from28 to28; K:story-who-where K-742 from29 to29;'
        + ' K:predict-and-find-clues K-940 from30 to30; K:print-around-us K-905 from31 to31; K:spoken-written-words K-738 from32 to32; K:ways-to-send-a-message K-739 from33 to33;'
        + ' 1:secret-code K-857 from34 to34; K:fact-text-key-details K-945 from35 to35; K:books-screens-sounds K-948 from36 to36; K:teach-a-game K-086 from37 to37;'
        + ' K:pictures-and-text K-946 from38 to38',
      writing: 'K:listen-and-follow-directions K-933 from5 to5; K:pre-writing-strokes K-387 from6 to6; K:pre-writing-strokes K-422 from8 to8; K:pre-writing-strokes K-385 from10 to10;'
        + ' K:pre-writing-strokes K-423 from13 to13; K:pre-writing-strokes K-245 from15 to15; K:pre-writing-strokes K-421 from17 to17; K:pre-writing-strokes K-431 from19 to19;'
        + ' K:pre-writing-strokes K-246 from22 to22; K:pre-writing-strokes K-424 from24 to24; K:pre-writing-strokes K-386 from26 to26; K:pre-writing-strokes K-248 from32 to32;'
        + ' K:pre-writing-strokes K-430 from34 to34; K:pre-writing-strokes K-432 from36 to36; K:listen-and-follow-directions K-933 from38 to38',
      logic: 'K:mazes K-406 from1 to1 pg:k406-9$; K:spot-the-difference K-399 from2 to2 pg:k399-14$; K:mazes K-407 from3 to3',
      closing: 'K:natural-made K-214 from1 to1; K:road-safety K-373 from2 to2; K:five-senses K-355 from3 to3; K:transport-flying K-210 from4 to4; K:day-night K-208 from5 to5;'
        + ' K:living-nonliving K-201 from6 to6; K:animal-babies K-205 from7 to7; K:weather-temperature K-211 from8 to8; K:transport-flying K-206 from9 to9;'
        + ' K:animal-groups-homes K-204 from10 to10; K:how-to-draw K-396 from11 to11 pg:k396; K:hygiene-habits K-380 from12 to12; K:how-to-draw K-401 from13 to13 pg:k401;'
        + ' K:seasons K-322 from14 to14; K:how-to-draw K-402 from15 to15 pg:k402; K:recycling K-366 from16 to16; K:how-to-draw K-403 from17 to17 pg:k403;'
        + ' K:recycling K-357 from18 to18; K:community-helpers K-213 from19 to19; K:feelings K-331 from20 to20; K:how-to-draw K-396 from21 to21 pg:k396;'
        + ' K:seasons K-207 from22 to22; K:road-safety K-373 from23 to23; K:five-senses K-355 from24 to24; K:transport-flying K-210 from25 to25; K:day-night K-208 from26 to26;'
        + ' K:living-nonliving K-201 from27 to27; K:pre-writing-strokes K-420 from28 to28; K:animal-babies K-205 from29 to29; K:pre-writing-strokes K-418 from30 to30;'
        + ' K:transport-flying K-206 from31 to31; K:animal-groups-homes K-204 from32 to32; K:hygiene-habits K-380 from33 to33; K:natural-made K-214 from34 to34;'
        + ' K:seasons K-322 from35 to35; K:how-to-draw K-402 from36 to36 pg:k402; K:recycling K-357 from37 to37; K:pre-writing-strokes K-425 from38 to38',
    },
    math: {
      morning: 'K:same-different-visual K-039; K:same-different-visual K-044; K:subitize K-018 from5; K:subitize K-017 from5; K:count-how-many K-002 from5;'
        + 'K:numeral-formation K-251 from7; K:numeral-formation K-249 from7; K:numeral-formation K-250 from8; K:numeral-formation K-237 from8; K:compare-size-extremes K-032 from3;'
        + 'K:compare-size-extremes K-035 from3; K:compare-size-extremes K-037 from3; K:compare-size-extremes K-040 from3; K:count-forward-missing K-019 from22; K:dot-to-dot-sequence K-294 from22;'
        + 'K:same-different-visual K-080; K:compare-groups K-606 from11; K:count-how-many K-006 from6; K:numeral-formation K-252 from8; K:numeral-formation K-467 from8;'
        + 'K:before-after-back K-308 from24; K:compare-groups K-008 from10; K:compare-groups K-009 from10; K:position-words K-064; K:position-words K-065;'
        + 'K:position-words K-066; K:same-different-visual K-062; K:shadow-closure K-069; K:shadow-closure K-057; K:same-different-visual K-058',
      math: 'K:count-how-many K-002 from5; K:count-how-many K-004 from6; K:count-how-many K-006 from6; K:count-how-many K-007 from5; K:count-how-many K-024 from7;'
        + 'K:count-how-many K-027 from7; K:count-out-n K-011 from6; K:count-out-n K-005 from6; K:one-to-one K-012 from5; K:conservation K-445 from8;'
        + 'K:draw-shapes K-372 from15; K:scene-search K-371 from14; K:scene-search K-059 from14; K:count-sides K-075 from15;'
        + 'K:count-sides K-076 from15; K:compare-groups K-641 from10; K:compare-groups K-008 from10; K:compare-groups K-009 from10; K:compare-groups K-010 from11;'
        + 'K:one-more-one-less K-443 from11; K:compare-size-extremes K-032 from2; K:compare-size-extremes K-035 from2; K:order-by-size K-034 from2; K:order-by-size K-033 from2;'
        + 'K:order-by-size K-036 from3; K:heavy-light K-038 from3; K:number-bonds-k K-273 from31; K:number-bonds-k K-414 from31; K:number-bonds-k K-415 from31;'
        + 'K:number-bonds-k K-416 from32; K:number-bonds-k K-417 from32; K:number-bonds-k K-635 from33; K:number-bonds-k K-274 from31; K:number-bonds-k K-243 from33;'
        + 'K:number-bonds-k K-277 from33; K:number-bonds-k K-454 from33; K:number-bonds-k K-456 from32; 1:make-10 K-457 from33; K:patterns K-046 from18;'
        + 'K:patterns K-047 from18; K:patterns K-048 from18; K:patterns K-049 from18; K:patterns K-053 from19; K:before-after-back K-021 from23;'
        + 'K:before-after-back K-022 from24; K:before-after-back K-023 from23; K:count-on K-444 from24; K:ordinal-position K-336 from25; K:ordinal-position K-320 from25;'
        + 'K:ordinal-position K-031 from25; K:ordinal-position K-030 from25; K:combine-groups K-028 from28; K:take-away K-451 from29; K:classify-count-kinds K-013 from4;'
        + 'K:tally-marks K-014 from12; K:estimate K-029 from12; 2:flat-or-solid G2-244 from16; 2:solids-in-real-life K-644 from16; K:position-words K-064;'
        + 'K:position-words K-065; K:position-words K-066; K:position-words K-067; K:mirror-image K-063 from17;'
        + 'K:count-how-many K-640 from21; K:teen-numbers K-627 from26; K:teen-numbers K-448 from26; K:teen-numbers K-637 from27; K:teen-numbers K-634 from27;'
        + 'K:number-bonds-k K-638 from32; K:shape-naming K-359 from16; 1:make-10 G1-106 from33',
      numbers: 'K:one-to-one K-012 from5; K:count-how-many K-007 from5; K:scene-search K-059 from14; K:scene-search K-070 from14; K:subitize K-018 from5;'
        + 'K:count-sides K-075 from15; K:compare-groups K-010 from11; K:compare-size-extremes K-079 from2; K:compare-size-extremes K-037 from2; K:compare-size-extremes K-040 from2;'
        + 'K:classify-count-kinds K-060 from4; K:tally-marks K-015 from12; K:tally-marks K-025 from12; K:compare-groups K-606 from11; K:count-forward-missing K-019 from22;'
        + 'K:count-forward-missing K-020 from22; K:before-after-back K-022 from24; K:ordinal-position K-320 from25; K:ordinal-position K-030 from25; K:number-bonds-k K-635 from33;'
        + 'K:number-bonds-k K-277 from33; K:number-bonds-k K-454 from33; K:heavy-light K-038 from3; K:scene-search K-371 from14; K:shape-naming K-265 from14;'
        + 'K:dot-to-dot-sequence K-295 from22; K:numeral-formation K-467 from8; K:compare-groups K-346 from13; K:mirror-image K-063 from17; K:teen-numbers K-637 from27;'
        + 'K:teen-numbers K-634 from27; K:position-words K-066; K:position-words K-067',
      logic: 'K:matrix-logic K-068; K:shadow-closure K-069; K:shadow-closure K-057; K:same-different-visual K-058; K:same-different-visual K-062;'
        + 'K:same-different-visual K-078; K:grid-copy K-286; K:category-odd-one-out K-043',
      closing: 'K:mazes K-405; K:mazes K-406; K:mazes K-407; K:mazes K-413; K:mazes K-408;'
        + 'K:spot-the-difference K-061; K:spot-the-difference K-398; K:spot-the-difference K-399; K:shadow-closure K-057; K:same-different-visual K-062;'
        + 'K:same-different-visual K-058; K:dot-to-dot-sequence K-285 from23; K:dot-to-dot-sequence K-296 from23; K:patterns K-077 from19; K:patterns K-052 from19;'
        + 'K:colour-by-number K-266 from9; K:mazes K-411 from23; K:mazes K-242; K:spot-the-difference K-400; K:grid-copy K-286;'
        + 'K:shadow-closure K-069; K:dot-to-dot-sequence K-295 from22; K:classify-count-kinds K-060 from4; K:scene-search K-070 from14',
    },
  },
};
