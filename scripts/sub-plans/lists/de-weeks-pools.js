/**
 * The worksheet types the German week lessons (Part 5.4 in the German lesson form) are chosen from: per Klasse, per
 * subject, per kind of block, 'point type [from<week>] [to<week>]' separated by ';'. Read by lists/build-de-weeks.js.
 *
 * `from<n>` = not before week n even where the placement rule allows it: a page of US Kindergarten content counts as
 * Klasse 1 review from the first day (scripts/sub-plans/position.js), but a German Klasse 1 reads its first words
 * only after the first letters (week 8, de1-buchstaben-bis-weihnachten) and its first sentences in week 23
 * (g1-reading-sentences-and-stories); such pages wait for the week the units reach. `to<n>` = not after week n (the
 * tracing warm-ups of the first months).
 *
 * Chosen from scripts/sub-plans/candidates.js and the pages themselves: pages a class does alone at their seats after
 * one example, with directions short enough to read aloud; types with several published pages (a page is handed out
 * once per Klasse). Left out, with the reason: EXCLUDED in lists/build-de-weeks.js.
 *
 * Kinds: math lessons morning · math (the main page) · numbers|problems · closing; German lessons morning ·
 * reading|phonics|writing (the main page) · another of the three · closing.
 */
'use strict';
module.exports = {
  1: {
    math: {
      morning: 'K:numeral-formation K-237 to10; K:dot-to-dot-sequence K-285 from12; K:dot-to-dot-sequence K-295 from6; K:dot-to-dot-sequence K-296 from14;'
        + 'K:count-forward-missing K-019 to14; K:count-forward-missing K-020 from8; 1:fluency-within-20 G1-214 from12; 1:fluency-within-20 G1-216 from20;'
        + '1:fluency-within-20 G1-217 from22; 1:missing-number-equations G1-218 from11; 1:number-of-the-day G1-243 from14; 1:skip-counting G1-125 from16',
      math: 'K:conservation K-445 to8; K:position-words K-064 to6; K:position-words K-065 to6; K:order-by-size K-034 to6; K:count-out-n K-011 to6; K:subitize K-018 to6; K:count-how-many K-027 to12; K:count-how-many K-640 from12; K:before-after-back K-021; K:before-after-back K-022; K:before-after-back K-023;'
        + '1:ordinal-numbers G1-315; 1:ordinal-numbers G1-317; K:number-bonds-k K-243; K:number-bonds-k K-274; K:number-bonds-k K-276; K:number-bonds-k K-456;'
        + '1:add-within-10-models G1-110; 1:fact-families G1-219; 1:fact-families G1-221; 1:fact-families G1-209 from12; 1:missing-number-equations G1-218;'
        + '1:write-the-equation G1-444; K:teen-numbers K-448; K:teen-numbers K-627; K:teen-numbers K-637; 1:number-line-placement G1-274; 1:number-line-placement G1-275;'
        + '1:doubles-halves G1-287; 1:doubles-halves G1-288; 1:odd-even-pairs G1-351; 1:odd-even-pairs G1-370; 1:add-three-addends G1-445; 1:number-walls G1-266; 1:number-walls G1-246;'
        + '1:near-doubles G1-449; 1:fluency-within-20 G1-439 from22; 1:fluency-within-20 G1-561; 1:time-read G1-148; 1:time-read G1-149; 1:time-set-hands G1-233; 1:time-set-hands G1-234;'
        + '1:coins G1-228; 1:coins G1-232; 1:shape-attributes G1-382; 1:measure-length-units G1-139; 1:measure-length-units G1-140; 1:picture-graphs-sort-count G1-141; 1:bar-graphs G1-143',
      numbers: 'K:compare-groups K-606 from12; K:conservation K-445 to24; K:one-more-one-less K-443; K:count-on K-444 from6; K:take-away K-451 from6; K:shape-naming K-368 from23;'
        + '1:skip-counting G1-123 from16; 1:skip-counting G1-124 from16; 1:number-words G1-223 from14; 1:days-months-seasons G1-321 from25; K:count-sides K-075',
      problems: '1:word-problems G1-213; 1:word-problems G1-238; 1:word-problems G1-239; 1:word-problems G1-241; 1:true-false-equations G1-443 from10; 1:bar-model G1-448 from10;'
        + '1:check-answers G1-447 from12',
      closing: 'K:patterns K-047; K:patterns K-048; K:patterns K-049; K:patterns K-050; K:patterns K-053; K:draw-shapes K-372 from23; K:before-after-back K-308 from4;'
        + '1:make-10 G1-427 from8; 1:make-10 K-457 from8; 1:fluency-within-20 G1-428 from22; K:mazes K-411 from14; 1:picture-sudoku G1-158; K:matrix-logic K-068; 1:picture-analogies G1-157',
    },
    literacy: {
      morning: 'K:pre-writing-strokes K-244 to14; K:pre-writing-strokes K-245 to14; K:pre-writing-strokes K-246 to14; K:pre-writing-strokes K-386 to10; K:letter-identification K-229 to18; K:same-different-visual K-044 to8;'
        + 'K:letter-formation K-238 from11; K:word-sentence-tracing K-289 from9; K:word-sentence-tracing K-284 from12; K:word-sentence-tracing K-311 from20; 1:alphabetical-order G1-262 from28',
      phonics: 'K:letter-identification K-229 to18; K:rhyme K-232; K:rhyme K-352; K:count-syllables K-234; K:count-syllables K-233; K:beginning-sounds K-221; K:beginning-sounds K-228;'
        + '1:letter-sound-intro G1-681; 1:letter-sound-intro G1-690; 1:letter-sound-intro G1-691; 1:letter-sound-intro G1-694; 1:letter-sound-intro G1-695; 1:letter-sound-intro G1-697; 1:letter-sound-intro G1-702; 1:letter-sound-intro G1-705;'
        + 'K:cvc-build K-224 from8; K:sound-position K-227 from14; K:segment-phonemes K-318 from17; 1:phoneme-boxes G1-312; 1:similar-sounds G1-699; 1:digraphs G1-380; 1:digraphs G1-392;'
        + '1:syllables-split G1-305; 1:syllables-split G1-326; 1:syllables-split G1-327; 1:word-families-syllable-reading G1-330; 1:word-families-syllable-reading G1-332; 1:rhyming G1-309; 1:rhyming G1-343; 1:syllable-vowel G1-329',
      reading: 'K:category-sort K-235 to12; K:word-picture-match K-225 from13; 1:word-families-syllable-reading G1-334 from22; 1:digraphs G1-393; 1:read-and-follow G1-242 from24; 1:read-and-follow G1-338 from24; 1:read-and-follow G1-341 from24;'
        + '1:cloze G1-350; 1:cloze G1-368; 1:question-words G1-374; 1:question-words G1-373; 1:story-sequencing G1-400; 1:story-sequencing G1-402; K:story-sequencing K-379;'
        + '1:opposites G1-337; 1:word-classes G1-293; 1:articles G1-292',
      writing: 'K:all-about-me-personal K-323 to5; K:all-about-me-personal K-342 from4 to10; K:word-sentence-tracing G1-430 to12; K:pre-writing-strokes K-419 to8; K:pre-writing-strokes K-420 to10; K:pre-writing-strokes K-424 to12; K:pre-writing-strokes K-426 to12; K:pre-writing-strokes K-431 to14; K:letter-formation K-238 from4; K:word-sentence-tracing K-290 from12; K:cvc-build K-231 from8; 1:spell-picture-words G1-259; 1:spell-picture-words G1-301;'
        + '1:spell-picture-words G1-304; K:singular-plural K-302 from20; K:singular-plural K-287 from20; 1:unscramble-sentence G1-282; 1:unscramble-sentence G1-283; 1:capital-nouns G1-709',
      closing: 'K:mazes K-405; K:mazes K-406; K:mazes K-407; K:shadow-closure K-057; K:shadow-closure K-069; K:same-different-visual K-039; K:spot-the-difference K-399;'
        + 'K:mazes K-409; K:mazes K-410; K:mazes K-413; K:same-different-visual K-044; K:spot-the-difference K-398 from20;'
        + '1:find-the-differences G1-413; 1:find-the-differences G1-415; 1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-425; K:category-sort K-235',
    },
  },
  2: {
    math: {
      morning: '1:fluency-within-20 G1-208; 1:fluency-within-20 G1-216; 1:missing-number-equations G1-215; 1:skip-counting G1-123; 1:skip-counting G1-124; 1:skip-counting G1-125;'
        + '1:hundreds-chart G1-129; 1:one-ten-more-less G1-131; 1:number-of-the-day G1-257; 1:doubles-halves G1-271; 1:mental-math-to-100 G1-446; 1:mental-math-to-100 G1-558; 1:mental-math-to-100 G1-559;'
        + '2:skip-count-3-4 G2-207; 2:skip-count-3-4 G2-208; 3:times-tables G3-358; 3:times-tables G3-407',
      math: '2:bundle-ten-ones G2-404; 2:bundle-ten-ones G1-560; 1:tens-and-ones G1-563; 1:hundreds-chart G1-130; 1:hundreds-chart G1-310; 1:hundreds-chart G1-347; 1:one-ten-more-less G1-132;'
        + '2:number-line-not-from-zero G2-305; 2:number-line-not-from-zero G2-310; 2:hundreds-chart-moves G2-322; 2:hundreds-chart-moves G2-323; 1:mental-math-to-100 G1-557; 1:mental-math-to-100 G2-504; 1:mental-math-to-100 G2-634;'
        + '1:open-number-line G2-500; 1:open-number-line G2-501; 2:add-sub-within-100-practice G2-313; 2:measure-with-ruler G2-235; 2:compare-lengths G2-236; 2:time-5-min-quarter G2-249; 2:time-5-min-quarter G2-250;'
        + '2:calendar G2-277; 2:calendar G2-298; 2:bar-graphs G2-237; 2:bar-graphs G2-239; 2:line-plots G2-240; 2:scaled-pictograph G2-238; 2:equal-groups-times G2-210; 2:equal-groups-times G2-213; 2:arrays G2-211; 2:arrays G2-212;'
        + '3:mult-equal-groups G3-301; 3:commutative G3-314; 3:mult-number-line G3-308; 3:times-tables G3-358; 2:share-and-group G2-217; 2:share-and-group K-639; 3:division-sharing G3-309; 3:division-repeated-subtraction G3-310;'
        + '3:mult-div-relationship G3-369; 2:odd-even G2-218; 2:odd-even G2-351; 2:equal-shares-shapes G2-228; 2:equal-shares-shapes G2-232; 2:fraction-of-a-set G2-233;'
        + '2:2d-attributes G2-241; 2:flat-or-solid G2-244; 2:solids-in-real-life G2-243; 2:symmetry-line G2-247; 2:symmetry-line G2-248; 2:grid-coordinates G2-302',
      numbers: '1:number-walls G1-268; 1:number-walls G1-289; 1:fact-families G1-220; 1:fact-families G1-566; 1:true-false-equations G1-443; 1:check-answers G1-447; 1:doubles-halves G1-451; 2:choose-units G2-477 from12',
      problems: '1:word-problems G1-567; 1:word-problems G1-571; 1:bar-model G1-448; 2:two-step-word-problems G2-506; 2:two-step-word-problems G2-510; 2:two-step-word-problems G2-511;'
        + '2:shopping-money G2-289; 2:shopping-money G2-290; 2:shopping-money G2-293; 2:shopping-money G2-294',
      closing: '2:skip-count-5-10-100 G2-304; 1:skip-counting G1-285; K:dot-to-dot-sequence K-296; 2:add-sub-within-100-practice G2-393; 1:fluency-within-20 G1-428; 1:make-10 G1-427;'
        + '1:picture-sudoku G1-158; 2:symmetry-complete G1-432; 1:picture-analogies G1-157; K:matrix-logic K-068; 2:grid-coordinates G2-279; 2:symmetry-line G2-248 from31; 2:grid-coordinates G2-303 from33; 2:odd-even G2-218 from27; K:mazes K-411; 1:check-answers G1-447; 1:true-false-equations G1-443; 1:number-walls G1-246; 2:hundreds-chart-moves G2-321; 2:skip-count-3-4 G2-208 from23',
    },
    literacy: {
      morning: '1:alphabetical-order G1-262; 1:alphabetical-order G1-264; 1:opposites G1-336; 1:spell-picture-words G1-259; 1:unscramble-sentence G1-302; 2:sentence-boundaries G2-281;'
        + '2:word-classes G2-286; 2:synonyms G2-358; 1:syllables-split G1-327; 1:rhyming G1-346; 1:cloze G1-366',
      reading: '1:read-and-follow G1-252; 1:read-and-follow G1-308; 1:read-and-follow G1-339; 1:read-and-follow G1-340; 1:read-and-follow G1-410; 1:cloze G1-367; 1:question-words G1-375;'
        + '1:story-sequencing G1-402; 2:read-and-answer G2-272; 2:read-and-answer G2-273; 2:cloze-context G2-350; 2:digraphs G2-372; 2:root-words G2-359; 2:prefixes G2-376;'
        + '2:synonyms G2-373; 1:shades-of-meaning G1-396; 1:words-by-category G2-651; 1:root-words G1-397; 2:sentence-types G2-638; 2:voice-and-effect G2-658; 2:polite-requests G2-659; 2:poem-parts G2-674',
      phonics: '2:word-classes G2-275; 2:word-classes G2-285; 2:verb-forms G2-317; 2:verb-forms G2-335; 2:verb-forms G2-337; 2:articles-definite-indefinite G2-639; 2:spelling-rules G2-645; 2:spelling-rules G2-649;'
        + '2:synonyms~doing-stage G2-374; 2:lengthen-to-spell G2-643; 2:derive-to-spell G2-644; 2:spelling-talk G2-650; 1:capital-nouns G1-709; 1:articles G1-292; 1:word-classes G1-300',
      writing: '2:sentence-boundaries G2-282; 2:sentence-boundaries G2-307; 2:question-words G2-356; 2:describe-a-picture G2-278; 2:retell-with-starters G2-378; 2:copy-correctly G2-642;'
        + '1:unscramble-sentence G1-282; 1:spell-picture-words G1-301; 1:spell-picture-words G1-304; 2:friendly-letter G2-673',
      closing: 'K:mazes K-405; K:mazes K-406; K:mazes K-407; 1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:find-the-differences G1-414;'
        + 'K:mazes K-410; K:mazes K-411; K:mazes K-412; K:mazes K-413; 1:picture-sudoku G1-158; 2:find-differences G2-388; K:same-different-visual K-044;'
        + '1:find-the-differences G1-415; K:shadow-closure K-057; K:shadow-closure K-069; 1:story-sequencing G1-400',
    },
  },
  3: {
    math: {
      morning: '3:times-tables G3-358; 3:times-tables G3-407; 3:times-tables G3-482; 3:times-tables G3-491; 2:skip-count-3-4 G2-207; 2:skip-count-3-4 G2-208; 1:mental-math-to-100 G1-446;'
        + '3:rounding G3-387; 3:rounding G3-390; 3:rounding G3-391; 3:mental-math-hundreds-tens G3-633; 2:hundred-more-less G2-226; 3:arithmetic-patterns G3-329; 2:expanded-form-digit-value G2-401',
      math: '2:expanded-form-digit-value G2-401; 2:hundred-more-less G2-226; 2:number-line-not-from-zero G2-395; 3:mental-math-hundreds-tens G3-633; 1:open-number-line G3-630; 1:open-number-line G3-634;'
        + '3:rounding G3-323; 3:rounding G3-388; 2:column-method G2-255; 2:column-method G2-256; 3:column-regrouping G3-357; 3:column-regrouping G3-360; 3:column-regrouping G3-361; 3:column-regrouping G3-362;'
        + '3:mult-div-relationship G3-311; 3:mult-div-relationship G3-312; 3:multiply-multiples-of-10 G3-635; 3:multiply-in-steps G3-636; 3:divide-in-steps G3-637; 3:division-remainder G3-380; 3:division-remainder G3-381;'
        + '3:kilometres-and-metres G3-639; 3:comma-notation-money-length G3-640; 3:time-to-minute G3-354; 3:elapsed-duration G3-344; 3:add-subtract-time G3-356; 3:thermometer G3-345; 2:mass-grams G2-261;'
        + '3:area-model G3-313; 3:area-model G3-488; 3:perimeter G3-337; 3:perimeter G3-490; 3:same-area G3-338; 3:same-perimeter G3-339; 3:right-angles G3-341; 3:classify-quadrilaterals G3-340;'
        + '3:scaled-graphs G3-332; 3:scaled-graphs G3-333; 3:chance-more-likely G3-484',
      numbers: '3:estimate-by-rounding G3-389; 3:estimate-by-rounding G3-631; 3:parity-of-sums G3-386; 3:arithmetic-patterns G3-326; 3:arithmetic-patterns G3-327; 3:input-output G3-328;'
        + '3:column-regrouping G3-363; 3:division-remainder G3-382; 3:division-remainder G3-383; 3:commutative G3-410; 3:mult-equal-groups G3-302; 3:scaled-graphs G3-645; 2:read-jugs G2-260',
      problems: '3:muldiv-word-problems G3-370; 3:muldiv-word-problems G3-372; 3:muldiv-word-problems G3-374; 3:muldiv-word-problems G3-375; 3:muldiv-word-problems G3-642; 3:muldiv-word-problems G3-643;'
        + '3:two-step-word-problems G3-485; 3:two-step-word-problems G3-486; 3:two-step-word-problems G3-487; 3:estimate-by-rounding G3-641; 2:two-step-word-problems G2-511; 2:shopping-money G2-294',
      closing: '3:latin-square-sudoku G3-348; 3:two-attribute-sort~logic-cabinet G3-351; 3:two-attribute-sort G3-353; 3:symmetry G3-342; 3:volume-cubes G3-346; 2:grid-coordinates G2-303;'
        + '3:arithmetic-patterns G3-326 from15; 3:arithmetic-patterns G3-329 from15; 2:symmetry-line G2-247; 2:grid-coordinates G2-279; 2:grid-coordinates G2-302; 3:magic-squares G3-349 from12; 3:balance-equations G3-350 from12;'
        + '2:grid-coordinates G2-308; 1:picture-analogies G1-157; 2:skip-count-5-10-100 G2-304; 1:picture-sudoku G1-158; 2:add-sub-within-100-practice G2-393; 3:rounding G3-390 from8; 3:arithmetic-patterns G3-327 from15; 2:symmetry-line G2-248; 2:odd-even G2-218; 1:check-answers G1-447; 3:input-output G3-328 from15',
    },
    literacy: {
      morning: '3:abc-order-third-letter G3-972 from10; 3:adjective-suffixes-ig-lich G3-984 from20; 3:noun-staircase G3-985 from10; 3:prefixes-ver-vor G3-669 from20;'
        + '3:word-fields G3-397; 3:root-words-in-context G3-399; 2:word-classes G2-286; 2:synonyms G2-358; 2:sentence-boundaries G2-311; 2:verb-forms G2-337; 3:commas-in-lists G3-662;'
        + '3:noun-suffixes-ung-heit-keit G3-653; 3:dictionary-glossary G3-665; 3:abstract-nouns G3-658; 1:alphabetical-order G1-264',
      reading: '2:read-and-answer G2-272; 2:read-and-answer G2-273; 2:cloze-context G2-350; 3:mark-key-words G3-671; 3:text-purposes G3-673; 3:story-arc G3-697; 3:i-messages G3-692; 3:du-or-sie G3-696;'
        + '3:spoken-and-written G3-707; 2:root-words G2-359; 2:prefixes G2-376; 1:words-by-category G2-651',
      phonics: '3:past-tense-verbs G3-654; 3:past-tense-verbs G3-655; 3:perfect-tense G3-656; 3:comparing-adjectives-adverbs G3-657; 3:abstract-nouns G3-658; 3:predicate G3-660; 3:subject G3-661;'
        + '3:noun-suffixes-ung-heit-keit G3-653; 3:look-up-base-form G3-666; 1:pronouns G1-371; 2:pronouns G2-354; 2:pronouns G2-355; 2:word-classes G2-287; 2:verb-forms G2-338; 2:lengthen-to-spell G2-643; 2:derive-to-spell G2-644',
      writing: '3:dialogue-and-description G3-663; 3:dialogue-and-description G3-664; 3:proofread-own-text G3-668; 3:write-instructions G3-706; 3:final-copy G3-702; 3:commas-in-lists G3-662;'
        + '2:describe-a-picture G2-278; 2:retell-with-starters G2-378; 2:question-words G2-356; 2:sentence-boundaries G2-307; 2:copy-correctly G2-642',
      closing: 'K:mazes K-410; K:mazes K-411; K:mazes K-412; K:mazes K-413; 1:picture-sudoku G1-158;'
        + 'K:mazes K-405; 1:mazes G1-420; 1:mazes G1-422; 1:mazes G1-421; 1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:find-the-differences G1-414; 1:find-the-differences G1-415; 2:find-differences G2-389;'
        + 'K:shadow-closure K-069; 2:synonyms~doing-stage G2-374; 1:shades-of-meaning G1-396; K:mazes K-406; K:mazes K-407; 1:mazes G1-424; 1:mazes G1-425; K:shadow-closure K-057; 2:find-differences G2-388; K:spot-the-difference K-399; K:spot-the-difference K-400',
    },
  },
};

// Sachunterricht (Stage F, 2026-12-08): kinds morning · science (Natur und Technik) | social (Mensch, Zusammenleben,
// Gesundheit, Schulweg; the main page is one of them, the second page the other) · closing. Every page is done on paper
// at the seat: sorting, matching, labelling, reading, drawing, writing. Left out (EXCLUDED in lists/build-de-weeks.js):
// experiments and observations over time, anything with fire, electricity, heat, knives or tasting, cutting and
// pasting, pages that ask the class to vote or to interview someone, and pages a guest teacher should not open (the
// say-no and secrets pages, festivals of religions).
module.exports[1].sachunterricht = {
  morning: 'K:living-nonliving K-201; K:day-night K-208; K:natural-made K-214; K:transport-flying K-206; K:transport-flying K-210; K:animal-groups-homes K-204; K:animal-groups-homes K-209;'
    + 'K:fruit-vegetable K-202; K:seasons K-207; K:healthy-food K-203; K:animal-babies K-205; 1:animal-classes-coverings G1-201; 1:animal-classes-coverings G1-205; 1:food-groups G1-207;'
    + 'K:human-body K-363; K:seasons K-340; 1:five-senses G1-359',
  science: 'K:five-senses K-355 to12; K:human-body K-354; K:human-body K-344 from10; K:human-body K-360; K:human-body K-362; 1:body-parts G1-356 from12; 1:five-senses G1-357; 1:five-senses G1-358;'
    + '1:five-senses G1-360 from12; 1:five-senses G1-361 from23; K:seasons K-322; K:seasons K-338; K:seasons G1-753; K:fruit-vegetable G1-763; K:plant-needs K-376; K:animal-groups-homes K-383;'
    + '1:tree-parts G1-754; 1:tree-leaves-fruits G1-764; 1:spring-flowers G1-765; 1:plant-parts G1-376; 1:life-cycles G1-203; 1:life-cycles G1-377; 1:life-cycles G1-390; 1:sink-float G1-204;'
    + '1:sink-float G1-408; 1:mirrors-bounce-light G1-631; 1:dog-cat-body-language G1-768; 1:animal-products G1-751; 1:weather G1-362 from12; 1:weather G1-363 from20; 1:sun-earth-moon G1-378 from23;'
    + '1:sun-earth-moon G1-391 from20;'
    + '1:light-inventions G1-870; 1:animal-parents G1-638; 1:like-parents G1-640; 1:models-of-the-sky G1-868; 1:landforms-water-weather G1-854; 1:find-the-added-sugar G1-833',
  social: 'K:class-rules K-712; K:take-turns-share K-713; K:space-bubble K-710; K:family K-370 from10; K:family K-375 from8; K:long-ago-today K-716; 1:school-play-long-ago G1-658; 1:my-day G1-755;'
    + '1:my-timeline G1-756; 1:fact-or-fiction G1-757; K:road-safety K-369; K:road-safety K-374; K:road-safety G1-767; 1:road-signs G1-384; 1:road-signs G1-759; 1:be-seen-in-the-dark G1-758;'
    + 'K:hygiene-habits K-380; K:hygiene-habits K-382; 1:healthy-habits G1-403; 1:healthy-habits G1-404; 1:healthy-habits G1-752; 1:nutrition-circle G1-762; 1:map-key G1-379;'
    + '1:old-postcard-clues G1-656; 1:where-in-the-classroom G1-852; 1:big-feelings-and-stress G1-835; 1:safe-or-unsafe-stay-away G1-840;'
    + '1:class-meeting G1-669; 1:rules-in-places G1-653; 1:my-way-to-school-map G1-777; 1:explore-the-neighbourhood G1-778; 1:day-night-sky G1-636',
  closing: 'K:feelings K-331; K:feelings K-332 from8; K:feelings K-333 from10; K:feelings K-334 from10; K:feelings K-335; K:feelings K-319 from10; K:road-safety K-373; K:human-body K-361 from12;'
    + 'K:seasons K-341; K:seasons K-339; K:spot-the-difference K-398; 1:find-the-differences G1-412; 1:find-the-differences G1-414 from12; K:mazes K-408; K:mazes K-413; 1:mazes G1-423;'
    + '1:mazes G1-424; 1:mazes G1-425; K:grid-copy K-286;'
    + '1:make-friends-solve-conflicts G1-836; 1:teasing-or-bullying G1-838; 1:different-ways-to-learn G1-837; 1:good-citizen G1-654',
};
module.exports[2].sachunterricht = {
  morning: '1:animal-classes-coverings G1-201; 1:animal-classes-coverings G1-205; 1:food-groups G1-207; 2:materials G2-348; 1:sink-float G1-204; 1:five-senses G1-359; K:wants-needs K-212;'
    + 'K:community-helpers K-213; K:weather-temperature K-211; K:weather-temperature K-356; K:recycling K-366; K:recycling K-357; 1:habitats-needs G1-202; 1:habitats-needs G1-206;'
    + '1:habitats-needs G1-406',
  science: '2:day-and-night G2-368; 2:day-and-night G2-688; 1:shadows-near-far G2-689; K:weather-ready G2-683; 2:water-is-liquid G2-690; 2:save-water-energy G2-694; 2:meadow-plants G2-696;'
    + '1:habitats-needs G2-697; 1:habitats-needs G1-398; 1:habitats-needs G1-407; 2:food-chains G2-698; 2:build-to-plan G2-702; 2:life-cycles G2-365; 2:life-cycles G2-366; 2:moon-phases G2-367;'
    + '2:sink-float G2-383; 1:life-cycles G1-377; 1:life-cycles G1-390; 1:plant-parts G1-376; 1:tree-parts G1-754; 1:tree-leaves-fruits G1-764; 1:spring-flowers G1-765; 1:five-senses G1-357;'
    + '1:five-senses G1-358; 1:five-senses G1-360; 1:five-senses G1-361; 1:body-parts G1-356; K:five-senses K-355 to12; K:human-body K-354; K:seasons G1-753; K:fruit-vegetable G1-763;'
    + '1:animal-products G1-751; 1:dog-cat-body-language G1-768; 1:mirrors-bounce-light G1-631; 1:sun-earth-moon G1-378; 1:sun-earth-moon G1-391; 1:weather G1-362; 1:weather G1-363;'
    + '1:materials-recycling G1-364',
  social: '1:family-generations G1-385; 1:family-generations G1-386; 2:pocket-money G2-676; 2:ad-detective G2-677; K:birds-eye-view G2-678; K:birds-eye-view K-377; 1:city-suburb-town G2-679;'
    + '2:safe-by-bus G2-680; 2:scooter-course G2-681; 2:fire-useful-dangerous G2-684; 2:fire-protection-school G2-685; 2:emergency-call G2-686; K:community-helpers G2-687; 1:ask-a-grown-up G2-692;'
    + '2:avoid-waste G2-693; 1:caring-for-places G2-695; 1:caring-for-places G1-661; 2:tool-safety G2-699; 2:family-relationships G2-362; 2:road-signs G2-360; 2:road-signs G2-361; 2:continents G2-370;'
    + '1:school-play-long-ago G1-658; 1:my-day G1-755; 1:my-timeline G1-756; 1:fact-or-fiction G1-757; K:road-safety G1-767; 1:road-signs G1-384; 1:road-signs G1-759; 1:be-seen-in-the-dark G1-758;'
    + '1:healthy-habits G1-403; 1:healthy-habits G1-404; 1:healthy-habits G1-752; 1:nutrition-circle G1-762; K:class-rules K-712; K:take-turns-share K-713; K:long-ago-today K-716; 1:map-key G1-379;'
    + '1:map-key G1-529',
  closing: 'K:feelings K-331; K:feelings K-332; K:feelings K-333; K:feelings K-334; K:feelings K-335; K:feelings K-319; K:recycling K-367; K:road-safety K-373; K:human-body K-361; K:seasons K-341;'
    + 'K:seasons K-339; K:spot-the-difference K-398; 1:find-the-differences G1-412; 1:find-the-differences G1-414; 2:find-differences G2-388; 2:find-differences G2-389; K:mazes K-408; K:mazes K-413;'
    + '1:mazes G1-423; 1:mazes G1-424; 1:mazes G1-425; K:grid-copy K-286; K:grid-copy K-502',
};
module.exports[3].sachunterricht = {
  morning: '2:sun-heat-cold G2-612; 2:clean-air G2-900; 2:places-change G2-618; 3:states-of-matter-changes G3-919; 3:energy-all-around G3-920;'
    + '2:materials G2-348; 2:road-signs G2-360; 2:road-signs G2-361; 2:family-relationships G2-362; 2:moon-phases G2-367; 1:food-groups G1-207; 1:animal-classes-coverings G1-205;'
    + '1:animal-classes-coverings G1-201; 1:habitats-needs G1-398; 1:habitats-needs G1-406; 1:habitats-needs G1-202; 1:habitats-needs G1-206; 1:materials-recycling G1-364; 2:sink-float G2-383;'
    + '1:nutrition-circle G1-762; 3:flower-parts G3-392; 3:water-cycle G3-385; 3:planets G3-394; 3:planets G3-395; 2:life-cycles G2-365; 2:life-cycles G2-366; K:recycling K-366; 1:five-senses G1-360;'
    + '2:cardinal-directions G2-371; 1:map-key G1-529; 1:map-key G1-379; 2:plant-parts G2-363',
  science: '3:potato G3-869; 2:clean-air G2-900 from20;'
    + '2:habitats-adaptations G2-380; 2:habitats-adaptations G3-712; 3:forest-food-web G3-713; 3:compare-habitats G3-714; 3:life-cycles-compare G3-393; 3:grain-types G3-715; 2:plant-parts G3-717;'
    + '2:plant-parts G2-363; 2:plant-parts G2-364; 3:changes-of-state G3-719; 3:water-cycle G3-720; 3:save-water G3-721; 3:magnet-poles G3-722; 3:electric-circuit G3-723; 3:energy-sources G3-725;'
    + '3:the-eye G3-726; 2:day-and-night G2-368; 2:day-and-night G2-688; 1:shadows-near-far G2-689; K:weather-ready G2-683; 2:water-is-liquid G2-690; 2:save-water-energy G2-694; 2:meadow-plants G2-696;'
    + '1:habitats-needs G2-697; 2:food-chains G2-698; 2:build-to-plan G2-702; 1:sun-earth-moon G1-378; 1:weather G1-363; 1:life-cycles G1-377',
  social: '3:media-safety G3-882 from20; 3:production-and-price G3-867; 2:places-change G2-618 from20; 2:natural-cultural-landscape G2-753;'
    + '3:childrens-rights G3-708; 3:ways-to-decide G3-709; 3:media-safety G3-711; 3:grain-to-bread G3-716; 2:where-it-comes-from G3-718; 3:electricity-safety G3-724; 2:healthy-habits-why G3-727;'
    + '2:healthy-habits-why G2-379; 2:cardinal-directions G2-369; 2:cardinal-directions G2-371; 3:map-scale G3-729; 3:continents-oceans G3-396; 3:continents-oceans G3-730; 3:safe-bicycle G3-731;'
    + '3:anticipate-traffic-dangers G3-732; 3:timeline-decades G3-733; 3:stone-age G3-734; 3:primary-secondary G3-735; 3:inventions G3-736; 2:pocket-money G2-676; 2:ad-detective G2-677;'
    + 'K:birds-eye-view G2-678; 1:city-suburb-town G2-679; 2:safe-by-bus G2-680; 2:scooter-course G2-681; 2:fire-useful-dangerous G2-684; 2:fire-protection-school G2-685; 2:emergency-call G2-686;'
    + 'K:community-helpers G2-687; 1:ask-a-grown-up G2-692; 2:avoid-waste G2-693; 1:caring-for-places G2-695; 2:tool-safety G2-699; 2:continents G2-370; 1:family-generations G1-386; 3:sleep-screens-play G3-604',
  closing: '2:voice-and-effect G2-658; 2:polite-requests G2-659; 2:body-language-and-views G2-979; 2:equal-worth G2-748; 1:good-citizen G1-654;'
    + '2:discussion-roles G2-657; 1:mazes G1-423; 1:mazes G1-424; 3:civic-virtues G3-612; 3:media-safety G3-882; 3:food-waste G3-868;'
    + '3:latin-square-sudoku G3-348; 3:magic-squares G3-349; 2:ask-to-clarify G2-655; 2:play-a-character G2-982; 2:what-the-graph-tells G2-971; 2:bar-graphs G2-237; 2:bar-graphs G2-239; 2:scaled-pictograph G2-238;'
    + '3:big-feelings G3-609; K:spot-the-difference K-398; 1:find-the-differences G1-412; 1:find-the-differences G1-414; 2:find-differences G2-388; 2:find-differences G2-389; K:mazes K-408;'
    + 'K:mazes K-413; 1:mazes G1-423; 1:mazes G1-424; 1:mazes G1-425; K:grid-copy K-286; K:grid-copy K-502; 3:flower-parts G3-392; 3:planets G3-394; 3:planets G3-395; 3:water-cycle G3-385;'
    + '2:moon-phases G2-367; 2:continents G2-370; 1:sun-earth-moon G1-391; K:mazes K-409; K:mazes K-410; K:mazes K-411; 1:mazes G1-422; 2:cardinal-directions G2-369; 2:cardinal-directions G2-371;'
    + '3:continents-oceans G3-396',
};

// Vorschule (grade K: the Vorschulkinder of a Kita, 5-6 years; 2026-12-20): ONE lesson per week, 45 minutes, for a
// guest who does not know the group. Pages a child does alone at the table after one example shown, whose direction
// the guest reads aloud: pictures, tracing, counting, colouring, matching, circling, mazes; no cutting, no gluing, no
// reading by the child. Seasonal pages of the Kita-Themen (grade P) stand in the weeks of their season.
// Kinds: morning (warm-up) · math | sprache (the main page: math in odd weeks, sprache in even weeks; the other kind
// is the second page) · closing.
module.exports.K = {
  vorschule: {
    morning: 'K:turn-a-shape-into-a-picture K-770 to8; K:same-different-visual K-058 to4; K:pre-writing-strokes K-419 once; K:pre-writing-strokes K-421 once; K:pre-writing-strokes K-424 once; K:pre-writing-strokes K-431 once;'
      + 'K:pre-writing-strokes G1-429; K:count-how-many K-027; K:count-how-many K-640 from25; K:numeral-formation K-467; K:dot-to-dot-sequence K-294; K:numeral-formation K-252 from20;'
      + 'K:word-sentence-tracing G1-430;'
      + 'K:subitize K-017 from14 to14; K:count-forward-missing K-019 from20 to20; K:count-forward-missing K-019 from30 to30; K:count-forward-missing K-019 from38 to38',
    math: 'K:position-words K-065; K:position-words K-067; K:scene-search K-059; K:scene-search K-371; K:one-to-one K-012; K:subitize K-018;'
      + 'K:compare-size-extremes K-032; K:compare-size-extremes K-037; K:order-by-size K-033; K:order-by-size K-034; K:compare-groups K-008; K:conservation K-445 to24;'
      + 'K:combine-groups K-028; K:mirror-image K-063; K:count-sides K-076 from21 to26; K:patterns K-047; K:patterns K-049; K:patterns K-050;'
      + 'K:classify-count-kinds K-013; K:tally-marks K-014;'
      + 'K:position-words K-064 from10 to10; K:position-words K-066 from13 to13; K:draw-shapes K-372 from16 to16; K:shape-naming K-265 from21 to21; K:number-bonds-k K-273 from27 to27;'
      + 'K:take-away K-954 from33 to33; K:number-bonds-k K-243 from35 to35; K:take-away K-954 from38 to38',
    sprache: 'K:say-it-right K-875; K:five-senses K-355 to12; K:whole-body-listening K-924; K:rhyme-and-beat-in-poems K-910; K:category-sort K-235; K:story-sequencing K-379;'
      + 'K:new-word-in-a-story K-926; K:long-and-short-words K-904; K:count-syllables K-234; K:listen-and-follow-directions K-933; K:segment-phonemes K-329; K:real-life-word-connections K-936;'
      + 'K:problem-and-solution K-942; K:spoken-written-words K-918; K:pictures-and-text K-946;'
      + 'K:tell-an-experience K-927 from22 to22; K:beginning-sounds K-535 from24 to24; K:beginning-sounds K-535 from29 to29; K:beginning-sounds K-535 from32 to32; K:beginning-sounds K-228 from37 to37; K:letter-identification K-229 from38 to38',
    closing: 'K:mazes K-405; K:mazes K-406; K:mazes K-407; K:mazes K-408; K:mazes K-413; K:mazes K-242;'
      + 'K:same-different-visual K-039; K:same-different-visual K-044; K:same-different-visual K-080; K:same-different-visual K-078; K:same-different-visual K-062; K:spot-the-difference K-399;'
      + 'K:spot-the-difference K-398; K:spot-the-difference K-400; K:spot-the-difference K-061; K:matrix-logic K-068;'
      + 'K:position-words K-067 from18 to18; K:arrow-code-paths K-958 from26 to26; K:shape-naming K-359 from34 to34; K:compose-shapes K-358 from40 to40',
  },
};
