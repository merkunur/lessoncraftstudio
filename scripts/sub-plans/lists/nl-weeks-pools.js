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
    // (nl-units-world-1) natuur en techniek, mens en maatschappij: every week names its own sheets (stage-p/nl/units-world-1/mk-pool.js)
    science: {
      morning: 'K:hygiene-habits K-382 from1 to1; K:weather-temperature K-356 from2 to2; K:five-senses K-355 from3 to3; K:hygiene-habits K-380 from4 to4; '
        + 'K:simple-calendar K-137 from5 to5; K:days-of-week K-321 from6 to6; K:seasons K-207 from7 to7; K:hygiene-habits K-380 from8 to8; K:seasons K-322 from9 to9; '
        + '1:habitats-needs G1-206 from10 to10; K:seasons K-207 from11 to11; K:healthy-food K-203 from12 to12; K:hygiene-habits K-380 from13 to13; K:seasons K-322 from14 to14; '
        + 'K:five-senses K-355 from15 to15; K:days-of-week K-321 from16 to16; K:fruit-vegetable K-202 from17 to17; K:seasons K-322 from18 to18; '
        + '1:migrating-birds G1-952 from19 to19; K:seasons K-207 from20 to20; 1:migrating-birds G1-952 from21 to21; 1:five-senses G1-357 from22 to22; '
        + '1:animal-tracks G1-772 from23 to23; 2:quiet-loud-sounds G2-859 from24 to24; 1:winter-birds G1-957 from25 to25; K:animal-groups-homes K-209 from26 to26; '
        + '1:sow-and-plant G1-955 from27 to27; 1:schijf-van-vijf G1-930 from28 to28; K:living-nonliving K-201 from29 to29; K:seasons K-207 from30 to30; '
        + '1:five-senses G1-357 from31 to31; K:fruit-vegetable K-202 from32 to32; K:natural-made K-214 from33 to33; 1:life-cycles-bird-mammal-fish G1-900 from34 to34; '
        + '1:like-parents G1-640 from35 to35; 1:animal-classes-coverings G1-205 from36 to36; 1:food-chains G1-877 from37 to37; 1:from-bulb-to-tulip G1-931 from38 to38; '
        + 'K:healthy-food K-203 from39 to39; K:animal-groups-homes K-209 from40 to40',
      science: 'K:healthy-food K-203 from1 to1; K:animal-groups-homes K-209 from2 to2; 1:animal-products G1-751 from3 to3; K:animal-babies K-205 from4 to4; '
        + 'K:five-senses K-355 from5 to5; 1:conifers G1-951 from6 to6; K:fruit-vegetable G1-763 from7 to7; 1:habitats-needs G1-202 from8 to8; '
        + '1:tree-leaves-fruits G1-764 from9 to9; K:animal-babies K-205 from10 to10; K:weather-temperature K-365 from11 to11; K:fruit-vegetable G1-763 from12 to12; '
        + '1:habitats-needs G1-202 from13 to13; K:animal-groups-homes K-209 from14 to14; 2:quiet-loud-sounds G2-859 from15 to15; K:seasons G1-753 from16 to16; '
        + '1:weather G1-363 from17 to17; 1:animal-tracks G1-772 from18 to18; 1:light-inventions G1-870 from19 to19; 1:weather-through-the-seasons G1-162 from20 to20; '
        + '1:tree-parts G1-754 from21 to21; K:healthy-food K-203 from22 to22; 1:conifers G1-951 from23 to23; 1:healthy-habits G1-752 from24 to24; '
        + '1:habitats-needs G1-206 from25 to25; 1:healthy-habits G1-752 from26 to26; 1:mirrors-bounce-light G1-631 from27 to27; 1:weather-through-the-seasons G1-162 from28 to28; '
        + '1:five-senses G1-357 from29 to29; 1:schijf-van-vijf G1-930 from30 to30; 1:like-parents G1-640 from31 to31; 1:from-bulb-to-tulip G1-931 from32 to32; '
        + '1:sow-and-plant G1-955 from33 to33; 1:sink-float G1-204 from34 to34; 1:winter-birds G1-957 from35 to35; 1:weather G1-363 from36 to36; 1:five-senses G1-357 from37 to37; '
        + '1:life-cycles-bird-mammal-fish G1-900 from38 to38; 1:weather-through-the-seasons G1-162 from39 to39; 1:healthy-habits G1-752 from40 to40',
      logic: 'K:five-senses K-355 from1 to1; K:animal-babies K-205 from2 to2; K:healthy-food K-203 from3 to3; K:animal-groups-homes K-204 from4 to4; '
        + '1:animal-classes-coverings G1-205 from5 to5; 1:habitats-needs G1-206 from6 to6; 1:animal-products G1-751 from7 to7; 1:tree-parts G1-754 from8 to8; '
        + 'K:living-nonliving K-201 from9 to9; K:fruit-vegetable G1-763 from10 to10; 1:animal-products G1-751 from11 to11; K:animal-groups-homes K-383 from12 to12; '
        + '1:light-inventions G1-870 from13 to13; 1:conifers G1-951 from14 to14; K:animal-babies K-205 from15 to15; 1:tree-leaves-fruits G1-764 from16 to16; '
        + 'K:five-senses K-355 from17 to17; 1:mirrors-bounce-light G1-631 from18 to18; 1:tree-leaves-fruits G1-764 from19 to19; 1:animal-tracks G1-772 from20 to20; '
        + '1:weather G1-363 from21 to21; 1:winter-birds G1-957 from22 to22; K:animal-groups-homes K-204 from23 to23; 1:weather G1-363 from24 to24; '
        + '1:schijf-van-vijf G1-930 from25 to25; 1:weather G1-363 from26 to26; 1:find-the-added-sugar G1-833 from27 to27; K:seasons G1-753 from28 to28; '
        + '1:from-bulb-to-tulip G1-931 from29 to29; K:five-senses K-355 from30 to30; 1:animal-classes-coverings G1-205 from31 to31; 1:food-chains G1-877 from32 to32; '
        + '1:find-the-added-sugar G1-833 from33 to33; 1:food-chains G1-877 from34 to34; K:seasons G1-753 from35 to35; 1:find-the-added-sugar G1-833 from36 to36; '
        + 'K:animal-groups-homes K-204 from37 to37; 1:migrating-birds G1-952 from38 to38; 1:sow-and-plant G1-955 from39 to39; 1:like-parents G1-640 from40 to40',
      closing: 'K:pre-writing-strokes K-423; K:spot-the-difference K-399; K:pre-writing-strokes G1-429 from8; K:shadow-closure K-057; K:dot-to-dot-sequence K-294; '
        + '1:how-to-draw G1-417 from11 pg:tekenen-g1417; K:pre-writing-strokes K-428; K:mazes K-407; 1:read-and-follow G1-242 from14; K:grid-copy K-502; 1:mazes G1-420 from7; '
        + 'K:pre-writing-strokes K-430; K:pre-writing-strokes G1-433 from9; 1:find-the-differences G1-412 from10; K:dot-to-dot-sequence K-285; K:pre-writing-strokes K-432; '
        + '1:mazes G1-424 from13; 1:read-and-follow G1-411 from14; 1:picture-sudoku G1-158 from6; K:mazes K-410; K:word-sentence-tracing G1-430 from8; '
        + 'K:same-different-visual K-044; 1:find-the-differences G1-413 from10; K:mazes K-409; 1:skip-counting G1-285 from12; 1:logic-picture-clues G1-349 from13; '
        + 'K:spot-the-difference K-400; 1:mazes G1-421 from6; K:alphabet-order K-309; 1:mazes G1-425 from8; K:pre-writing-strokes G1-431 from9; '
        + '1:find-the-differences G1-414 from10; K:mazes K-411; 1:how-to-draw G1-418 from12 pg:tekenen-g1418; K:dot-to-dot-sequence K-295; 1:mazes G1-422 from14; '
        + '1:read-and-follow G1-409 from6; K:same-different-visual K-039; 1:find-the-differences G1-415 from8; 1:mazes G1-423 from9; K:mazes K-413; K:shadow-closure K-069; '
        + '1:read-and-follow G1-410 from12; 1:how-to-draw G1-419 from13 pg:tekenen-g1419; 1:grid-copy G1-416 from14 pg:tekenen-g1416; K:mazes K-406; K:dot-to-dot-sequence K-296; '
        + 'K:pre-writing-strokes K-424; 1:read-and-follow G1-252 from9',
    },
    social: {
      morning: 'K:weather-temperature K-211 from1 to1; K:feelings K-331 from2 to2; 1:class-meeting G1-773 from3 to3; K:living-nonliving K-201 from4 to4; K:feelings K-331 from5 to5; '
        + 'K:natural-made K-214 from6 to6; 1:be-seen-in-the-dark G1-758 from7 to7; K:day-night K-208 from8 to8; K:read-a-day-plan K-110 from9 to9; '
        + 'K:weather-temperature K-211 from10 to10; 1:rules-in-places G1-653 from11 to11; K:feelings K-331 from12 to12; K:transport-flying K-206 from13 to13; '
        + 'K:day-night K-208 from14 to14; K:animal-babies K-205 from15 to15; K:weather-temperature K-211 from16 to16; K:transport-flying K-210 from17 to17; '
        + '1:class-meeting G1-773 from18 to18; K:living-nonliving K-201 from19 to19; K:natural-made K-214 from20 to20; K:feelings K-331 from21 to21; '
        + 'K:natural-made K-214 from22 to22; K:transport-flying K-210 from23 to23; K:day-night K-208 from24 to24; 1:our-town-places G1-959 from25 to25; '
        + '1:old-postcard-clues G1-656 from26 to26; 1:help-a-friend G1-652 from27 to27; 1:old-postcard-clues G1-656 from28 to28; K:weather-temperature K-211 from29 to29; '
        + 'K:living-nonliving K-201 from30 to30; K:day-night K-208 from31 to31; 1:goods-services-near-far G1-666 from32 to32; K:transport-flying K-210 from33 to33; '
        + '1:prices-market G2-905 from34 to34; K:day-night K-208 from35 to35; 1:my-day G1-755 from36 to36; K:natural-made K-214 from37 to37; K:transport-flying K-206 from38 to38; '
        + '1:choices-when-we-buy G2-914 from39 to39; 1:folktales-and-legends G2-907 from40 to40',
      social: 'K:read-a-day-plan K-110 from1 to1; K:wants-needs K-212 from2 to2; K:class-rules K-712 from3 to3; 1:where-in-the-classroom G1-852 from4 to4; '
        + 'K:transport-flying K-206 from5 to5; K:road-safety G1-767 from6 to6; 1:different-ways-to-learn G1-837 from7 to7; K:community-helpers K-213 from8 to8; '
        + '1:different-ways-to-learn G1-837 from9 to9; 1:be-seen-in-the-dark G1-758 from10 to10; 1:help-a-friend G1-652 from11 to11; 1:festivals-of-the-year G1-933 from12 to12; '
        + '1:grown-ups-phone-number G1-950 from13 to13; 1:big-feelings-and-stress G1-835 from14 to14; K:transport-flying K-206 from15 to15; K:community-helpers K-213 from16 to16; '
        + '1:festivals-of-the-year G1-766 from17 to17; 1:grown-ups-phone-number G1-950 from18 to18; 1:make-friends-solve-conflicts G1-836 from19 to19; '
        + '1:my-day G1-755 from20 to20; 1:my-way-to-school-map G1-777 from21 to21; 1:big-feelings-and-stress G1-835 from22 to22; 1:be-seen-in-the-dark G1-758 from23 to23; '
        + '1:help-a-friend G1-652 from24 to24; K:transport-flying K-206 from25 to25; 1:make-friends-solve-conflicts G1-836 from26 to26; 1:school-play-long-ago G1-658 from27 to27; '
        + '1:caring-for-places G1-661 from28 to28; 1:medicine-safety G1-841 from29 to29; 1:folktales-and-legends G2-907 from30 to30; 1:caring-for-places G1-661 from31 to31; '
        + '1:folktales-and-legends G2-907 from32 to32; 1:caring-for-places G1-661 from33 to33; 1:goods-services-near-far G1-666 from34 to34; '
        + '1:choices-when-we-buy G2-914 from35 to35; 1:prices-market G2-905 from36 to36; 1:nederland-on-the-map G1-935 from37 to37; 1:our-town-places G1-959 from38 to38; '
        + '1:festivals-of-the-year G1-766 from39 to39; 1:prices-market G2-905 from40 to40',
      logic: 'K:community-helpers K-213 from1 to1; K:simple-calendar K-137 from2 to2; K:transport-flying K-210 from3 to3; 1:good-citizen G1-654 from4 to4; '
        + '1:class-meeting G1-773 from5 to5; 1:rules-in-places G1-653 from6 to6; K:wants-needs K-212 from7 to7; 1:where-in-the-classroom G1-852 from8 to8; '
        + 'K:transport-flying K-210 from9 to9; 1:big-feelings-and-stress G1-835 from10 to10; K:wants-needs K-212 from11 to11; 1:make-friends-solve-conflicts G1-836 from12 to12; '
        + 'K:community-helpers K-213 from13 to13; 1:good-citizen G1-654 from14 to14; 1:different-ways-to-learn G1-837 from15 to15; 1:my-way-to-school-map G1-777 from16 to16; '
        + '1:medicine-safety G1-841 from17 to17; K:road-safety G1-767 from18 to18; 1:rules-in-places G1-653 from19 to19; K:class-rules K-712 from20 to20; '
        + 'K:road-safety G1-767 from21 to21; K:community-helpers K-213 from22 to22; 1:festivals-of-the-year G1-933 from23 to23; 1:school-play-long-ago G1-658 from24 to24; '
        + '1:festivals-of-the-year G1-766 from25 to25; 1:media-in-my-day G1-958 from26 to26; K:wants-needs K-212 from27 to27; 1:my-day G1-755 from28 to28; '
        + '1:nederland-on-the-map G1-935 from29 to29; 1:landforms-water-weather G1-854 from30 to30; 1:my-way-to-school-map G1-777 from31 to31; '
        + '1:landforms-water-weather G1-854 from32 to32; 1:old-postcard-clues G1-656 from33 to33; 1:medicine-safety G1-841 from34 to34; 1:school-play-long-ago G1-658 from35 to35; '
        + '1:our-town-places G1-959 from36 to36; K:class-rules K-712 from37 to37; 1:media-in-my-day G1-958 from38 to38; 1:landforms-water-weather G1-854 from39 to39; '
        + '1:goods-services-near-far G1-666 from40 to40',
      closing: '1:read-and-follow G1-411 from6; 1:picture-sudoku G1-158 from7; K:mazes K-410; K:word-sentence-tracing G1-430 from9; K:same-different-visual K-044; '
        + '1:find-the-differences G1-413 from11; K:mazes K-409; 1:skip-counting G1-285 from13; 1:logic-picture-clues G1-349 from14; K:spot-the-difference K-400; '
        + '1:mazes G1-421 from7; K:alphabet-order K-309; 1:mazes G1-425 from9; K:pre-writing-strokes G1-431 from10; 1:find-the-differences G1-414 from11; K:mazes K-411; '
        + '1:how-to-draw G1-418 from13 pg:tekenen-g1418; K:dot-to-dot-sequence K-295; 1:mazes G1-422 from6; 1:read-and-follow G1-409 from7; K:same-different-visual K-039; '
        + '1:find-the-differences G1-415 from9; 1:mazes G1-423 from10; K:mazes K-413; K:shadow-closure K-069; 1:read-and-follow G1-410 from13; '
        + '1:how-to-draw G1-419 from14 pg:tekenen-g1419; 1:grid-copy G1-416 from6 pg:tekenen-g1416; K:mazes K-406; K:dot-to-dot-sequence K-296; K:pre-writing-strokes K-424; '
        + '1:read-and-follow G1-252 from10; K:pre-writing-strokes K-423; K:spot-the-difference K-399; K:pre-writing-strokes G1-429 from13; K:shadow-closure K-057; '
        + 'K:dot-to-dot-sequence K-294; 1:how-to-draw G1-417 from7 pg:tekenen-g1417; K:pre-writing-strokes K-428; K:mazes K-407; 1:read-and-follow G1-242 from10; '
        + 'K:grid-copy K-502; 1:mazes G1-420 from12; K:pre-writing-strokes K-430; K:pre-writing-strokes G1-433 from14; 1:find-the-differences G1-412 from6; '
        + 'K:dot-to-dot-sequence K-285; K:pre-writing-strokes K-432; 1:mazes G1-424 from9',
    },
    literacy: {
      "morning": "K:rhyme K-232 to16; K:count-syllables K-233 to12; K:count-syllables K-234 from4 to18; K:letter-identification K-229 from3 to20; K:matrix-logic K-068 to14; K:spot-the-difference K-398 to16; K:grid-copy K-286 to16;K:articles K-306 from6 to28; K:articles K-307 from32; K:word-picture-match K-225 from19 to30; 1:digraphs G1-393 from26 to32; K:letter-case K-222 from25; K:alphabet-order K-223 from26; 1:word-families-syllable-reading G1-332 from24 to30; 1:long-or-short-vowel G1-495 from22 to30 pg:g1495-[45]$;1:articles G1-292 from36; 1:opposites G1-336 from37; K:singular-plural K-302 from36; 1:question-words G1-375 from36; 1:alphabetical-order G1-245 from27",
      "phonics": "K:rhyme K-352 from1 to1; K:rhyme K-352 from3 to3; K:rhyme K-352 from9 to9; K:rhyme K-352 from12 to12; K:segment-phonemes K-329 from4 to4; K:segment-phonemes K-329 from6 to6; K:segment-phonemes K-329 from8 to8; K:segment-phonemes K-329 from10 to10; 1:first-middle-last-sound G1-624 from2 to2;1:letter-sound-intro G1-682 from5 to5; 1:letter-sound-intro G1-686 from7 to7; 1:letter-sound-intro G1-688 from9 to9; 1:letter-sound-intro G1-693 from11 to11; 1:letter-sound-intro G1-694 from13 to13; 1:letter-sound-intro G1-697 from15 to15; 1:letter-sound-intro G1-698 from17 to17;1:letter-sound-intro G1-702 from19 to19; 1:letter-sound-intro G1-705 from21 to23; 1:long-or-short-vowel G1-495 from23 to23 pg:g1495-3$;K:words-one-letter-apart K-664 from14 to14; K:words-one-letter-apart K-664 from16 to16; K:words-one-letter-apart K-664 from18 to18; 1:similar-sounds G1-699 from20 to28; 1:digraphs G1-380 from26 to32; 1:digraphs G1-392 from26 to32;1:blends-start G1-493 from23; 1:blends-end G1-591 from23; 1:word-families-syllable-reading G1-333 from26 pg:g1333-3$; 1:melk-arm-words G1-164 from24; 1:sch-words G1-165 from24; 1:ng-and-nk G1-166 from24; 1:ch-words G1-171 from25; 1:final-d-words G1-172 from25; 1:final-b-words G1-173 from25;1:aai-ooi-oei G1-167 from28; 1:eer-oor-eur G1-168 from28; 1:eeuw-ieuw-uw G1-169 from28; 1:auw-ouw-words G1-174 from29;1:syllables-split G1-305 from32 to32; 1:syllables-split G1-325 from32; 1:syllables-split G1-326 from33; 1:syllables-split G1-327 from33; 1:word-families-syllable-reading G1-334 from33; 1:compound-and-two-part-words G1-602 from33; 1:two-syllable-words-soft-e G1-170 from34; 1:be-ge-ver-je-ig-lijk G1-175 from34",
      "reading": "K:story-sequencing K-379 from3 to3 pg:k379$; K:story-sequencing K-379 from10 to10 pg:k379-2$; K:story-sequencing K-379 from14 to14 pg:k379-5$; K:story-sequencing K-379 from18 to18 pg:k379-4$; K:opposites K-351 from7 to7; K:category-sort K-235 from8 to8 pg:k235$; K:category-sort K-235 from12 to12 pg:k235-2$; K:category-sort K-235 from16 to16 pg:k235-4$; K:category-odd-one-out K-043 from1 to1; K:category-odd-one-out K-043 from5 to5;1:word-families-syllable-reading G1-330 from21 to21; 1:word-families-syllable-reading G1-330 from26 to26;  1:flash-words G1-967 from29; 1:story-key-details G1-579 from30; 1:characters-setting-events G1-580 from30; 1:story-sequencing G1-400 from31; 1:story-sequencing G1-402 from31; 1:story-sequencing G1-401 from31;1:read-and-follow G1-338 from35; 1:read-and-follow G1-251 from35; 1:read-and-follow G1-308 from35; 1:read-and-follow G1-341 from35; 1:cloze G1-350 from35; 1:cloze G1-368 from35; 1:cloze G1-367 from36; 1:question-words G1-353 from36; 1:question-words G1-373 from36;1:words-by-category G1-608 from38; 1:opposites G1-337 from37; 1:synonyms G1-395 from38; 1:story-or-information G1-792 from38; 1:info-text-key-details G1-575 from39; 1:read-picture-instructions G1-749 from39; 1:research-card G1-801 from40",
      "writing": "K:pre-writing-strokes K-244 from2 to2; K:pre-writing-strokes K-245 from4 to4; K:pre-writing-strokes K-246 from6 to6; K:pre-writing-strokes K-247 from9 to9; 1:finger-spaces-neat-printing G1-903 from11 to11; 1:finger-spaces-neat-printing G1-903 from13 to13; 1:finger-spaces-neat-printing G1-903 from15 to15;1:rhyming G1-343 from24 to24 pg:g1343$; 1:rhyming G1-309 from28 to28 pg:g1309$; 1:rhyming G1-343 from31 to31 pg:g1343-4-as$; 1:rhyming G1-309 from34 to34 pg:g1309-4-as$; K:cvc-build K-231 from17 to17; K:cvc-build K-231 from22 to22; K:cvc-build K-231 from27 to27;  1:word-families-syllable-reading G1-306 from19 to19; 1:word-families-syllable-reading G1-306 from23 to23; 1:spell-picture-words G1-301 from31 pg:g1301-6$;1:add-change-take-away-a-sound G1-882 from20 to20; 1:add-change-take-away-a-sound G1-882 from25 to25; 1:add-change-take-away-a-sound G1-882 from29 to30; K:capital-letter G1-718 from26; 1:alphabetical-order G1-262 from27; 1:unscramble-sentence G1-282 from36; 1:unscramble-sentence G1-249 from36; 1:cloze G1-366 from36; 1:opposites G1-307 from37; K:singular-plural K-287 from37; 1:write-a-sentence G1-708 from39; 1:list-and-note G1-741 from39; 1:rhyming G1-344 from40; 1:rhyming G1-345 from40",
      "closing": "K:pre-writing-strokes G1-429 from2 to7; K:pre-writing-strokes G1-429 from10; K:pre-writing-strokes G1-433 from2 to7; K:pre-writing-strokes G1-433 from10; K:pre-writing-strokes G1-431 to7; K:pre-writing-strokes G1-431 from10; K:pre-writing-strokes K-424 to7; K:pre-writing-strokes K-424 from10; K:pre-writing-strokes K-428 to7; K:pre-writing-strokes K-428 from10 to28; K:pre-writing-strokes K-430 to7; K:pre-writing-strokes K-430 from10 to30; K:pre-writing-strokes K-423 to7; K:pre-writing-strokes K-423 from10 to20; K:pre-writing-strokes K-432 to7; K:pre-writing-strokes K-432 from10 to16; K:word-sentence-tracing G1-430 from8;K:mazes K-405 to15; K:mazes K-409 from27; K:mazes K-410 from27; K:mazes K-412 from16; K:spot-the-difference K-399 to30; K:shadow-closure K-069 to26;1:find-the-differences G1-412; 1:find-the-differences G1-413; 1:find-the-differences G1-415; 1:mazes G1-420; 1:mazes G1-421; 1:mazes G1-422; 1:mazes G1-423; 1:mazes G1-424; 1:mazes G1-425; 1:picture-sudoku G1-158; K:scene-search K-070; K:shadow-closure K-057 to20; K:alphabet-order K-309 from27; 1:alphabetical-order G1-426 from27; 1:read-and-follow G1-242 from35; 1:read-and-follow G1-409 from35; 1:read-and-follow G1-410 from36; 1:read-and-follow G1-411 from36; 1:read-and-follow G1-252 from35"
    },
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
    // (nl-units-world-2) natuur en techniek, mens en maatschappij: every week names its own sheets (stage-p/nl/units-world-2/solve.js)
    science: {
      morning: '1:conifers G1-951 from1 to1; 1:tree-leaves-fruits G1-764 from2 to2; 1:animal-products G1-751 from3 to3; 1:animal-classes-coverings G1-205 from4 to4; '
        + '1:pet-care G1-761 from5 to5; 1:life-cycles-bird-mammal-fish G1-900 from6 to6; 1:animal-classes-coverings G1-205 from7 to7; 1:food-chains G1-877 from8 to8; '
        + '1:like-parents G1-640 from9 to9; 2:small-animals-in-the-grass G2-743 from10 to10; 1:life-cycles-bird-mammal-fish G1-900 from11 to11; 1:pet-care G1-761 from12 to12; '
        + '1:winter-birds G1-957 from13 to13; 2:meadow-plants G2-696 from14 to14; 2:air-takes-space G2-682 from15 to15; 2:clean-air G2-900 from16 to16; '
        + '2:forest-species-hunt G2-742 from17 to17; 2:describe-materials G2-584 from18 to18; 2:meadow-and-hedge-adaptations G2-414 from19 to19; '
        + '2:meadow-plants G2-696 from20 to20; 2:melt-freeze-back G2-596 from21 to21; 2:windmill-at-work G2-115 from22 to22; 2:sun-heat-cold G2-612 from23 to23; '
        + '2:clean-air G2-900 from24 to24; 1:habitats-needs G1-206 from25 to25; 2:forest-species-hunt G2-742 from26 to26; 2:water-is-liquid G2-690 from27 to27; '
        + '1:ask-a-grown-up G2-692 from28 to28; 2:best-material G2-585 from29 to29; 2:signs-after-a-bite G2-802 from30 to30; 2:describe-materials G2-584 from31 to31; '
        + '2:changes-cannot-undo G2-597 from32 to32; 2:materials G2-348 from33 to33; 2:nutrients-and-healthier-choices G2-803 from34 to34; 1:ask-a-grown-up G2-692 from35 to35; '
        + '1:habitats-needs G2-697 from36 to36; 2:air-takes-space G2-682 from37 to37; 2:body-parts-food-water-air G2-857 from38 to38; '
        + '2:nutrients-and-healthier-choices G2-803 from39 to39; 2:signs-after-a-bite G2-802 from40 to40',
      science: '1:food-chains G1-877 from1 to1; 1:like-parents G1-640 from2 to2; 1:tree-parts G1-754 from3 to3; 1:tree-leaves-fruits G1-764 from4 to4; 1:like-parents G1-640 from5 to5; '
        + '1:conifers G1-951 from6 to6; 2:meadow-and-hedge-adaptations G2-414 from7 to7; 1:habitats-needs G1-206 from8 to8; 1:conifers G1-951 from9 to9; '
        + '1:sow-and-plant G1-955 from10 to10; 2:thermometer-celsius G2-902 from11 to11; K:weather-ready G2-683 from12 to12; 2:food-chains G2-698 from13 to13; '
        + '2:small-animals-in-the-grass G2-743 from14 to14; 1:shadows-near-far G2-689 from15 to15; 2:sun-moon-telescopes G2-860 from16 to16; '
        + '1:weather-through-the-seasons G1-162 from17 to17; 2:materials G2-348 from18 to18; 2:best-material G2-585 from19 to19; 2:thermometer-celsius G2-902 from20 to20; '
        + '1:animal-products G1-751 from21 to21; 2:changes-cannot-undo G2-597 from22 to22; 2:air-takes-space G2-682 from23 to23; 1:winter-birds G1-957 from24 to24; '
        + '2:seeds-on-the-move G2-600 from25 to25; 2:water-on-earth G2-589 from26 to26; 1:habitats-needs G2-697 from27 to27; 2:day-and-night G2-368 from28 to28; '
        + '2:nutrients-and-healthier-choices G2-803 from29 to29; 2:changes-cannot-undo G2-597 from30 to30; 2:sun-moon-telescopes G2-860 from31 to31; '
        + '2:sun-heat-cold G2-612 from32 to32; 2:be-a-pollinator G2-601 from33 to33; 2:seeds-on-the-move G2-600 from34 to34; 2:day-and-night G2-368 from35 to35; '
        + '2:clean-air G2-900 from36 to36; 2:three-ways-healthy G2-605 from37 to37; 2:rolling-vehicles G2-701 from38 to38; 2:water-is-liquid G2-690 from39 to39; '
        + '2:reduce-reuse-recycle-replant G2-885 from40 to40',
      logic: '1:animal-classes-coverings G1-205 from1 to1; 1:pet-care G1-761 from2 to2; 1:habitats-needs G1-206 from3 to3; 1:life-cycles-bird-mammal-fish G1-900 from4 to4; '
        + '1:tree-parts G1-754 from5 to5; 1:habitats-needs G1-202 from6 to6; 2:seeds-on-the-move G2-600 from7 to7; 2:meadow-plants G2-696 from8 to8; '
        + '2:food-chains G2-698 from9 to9; 1:animal-products G1-751 from10 to10; 1:animal-classes-coverings G1-205 from11 to11; 1:tree-leaves-fruits G1-764 from12 to12; '
        + '2:forest-species-hunt G2-742 from13 to13; 2:windmill-at-work G2-115 from14 to14; 1:habitats-needs G2-697 from15 to15; 1:sow-and-plant G1-955 from16 to16; '
        + '1:winter-birds G1-957 from17 to17; 1:light-inventions G1-870 from18 to18; 2:sun-moon-telescopes G2-860 from19 to19; 1:mirrors-bounce-light G1-631 from20 to20; '
        + '2:day-and-night G2-368 from21 to21; 2:materials G2-348 from22 to22; K:weather-ready G2-683 from23 to23; 1:sow-and-plant G1-955 from24 to24; '
        + '1:shadows-near-far G2-689 from25 to25; 1:weather-through-the-seasons G1-162 from26 to26; 1:shadows-near-far G2-689 from27 to27; 2:materials G2-348 from28 to28; '
        + 'K:weather-ready G2-683 from29 to29; 2:windmill-at-work G2-115 from30 to30; 2:three-ways-healthy G2-605 from31 to31; 2:water-on-earth G2-589 from32 to32; '
        + '2:melt-freeze-back G2-596 from33 to33; 2:best-material G2-585 from34 to34; 2:germs-and-vaccines G2-800 from35 to35; 2:sun-heat-cold G2-612 from36 to36; '
        + '2:be-a-pollinator G2-601 from37 to37; 2:build-a-dike G2-116 from38 to38; 2:day-and-night G2-368 from39 to39; 2:rolling-vehicles G2-701 from40 to40',
      closing: '1:picture-analogies G1-157; 1:read-and-follow G1-339; 2:symmetry-line G2-248; 1:read-and-follow G1-338; 1:read-and-follow G1-411; K:spot-the-difference K-399; '
        + 'K:spot-the-difference K-400; 1:find-the-differences G1-412; 1:read-and-follow G1-242; 2:find-differences G2-389; 1:read-and-follow G1-251; '
        + '1:find-the-differences G1-414; 1:read-and-follow G1-308; 2:symmetry-line G2-247; 1:find-the-differences G1-413; 1:read-and-follow G1-340; 1:logic-picture-clues G1-349; '
        + '1:find-the-differences G1-415; 2:symmetry-complete G1-432; 1:read-and-follow G1-341; 1:picture-sudoku G1-158; 1:read-and-follow G1-342; 2:logic-grid G2-345; '
        + 'K:mazes K-405; 2:logic-grid G2-319; 2:logic-grid G2-344; 1:mazes G1-420; 1:how-to-draw G1-417 pg:tekenen-g1417; 1:mazes G1-424; 1:how-to-draw G1-418 pg:tekenen-g1418; '
        + '1:mazes G1-425; 1:how-to-draw G1-419 pg:tekenen-g1419; 1:mazes G1-422; 1:read-and-follow G1-409; 1:mazes G1-421; 2:find-differences G2-388; 1:mazes G1-423; '
        + '1:read-and-follow G1-252; 1:read-and-follow G1-410; 2:skip-count-5-10-100 G2-314 from30; 2:skip-count-5-10-100 G2-304 from30; 2:hundreds-chart-moves G2-321 from30',
    },
    social: {
      morning: '1:nederland-on-the-map G1-935 from1 to1; 1:make-friends-solve-conflicts G1-836 from2 to2; 1:good-citizen G1-654 from3 to3; 1:media-in-my-day G1-958 from4 to4; '
        + '1:jobs-earning-money G1-667 from5 to5; 1:many-jobs-one-good G1-855 from6 to6; 1:nederland-on-the-map G1-935 from7 to7; 1:make-friends-solve-conflicts G1-836 from8 to8; '
        + '2:reporting-or-tattling G2-817 from9 to9; 1:school-play-long-ago G1-658 from10 to10; 1:many-jobs-one-good G1-855 from11 to11; 1:caring-for-places G1-661 from12 to12; '
        + '1:school-play-long-ago G1-658 from13 to13; 2:natural-cultural-landscape G2-753 from14 to14; 2:map-key-route G2-833 from15 to15; 2:dutch-landscapes G2-120 from16 to16; '
        + '2:cardinal-directions G2-369 from17 to17; 2:bible-stories-order G2-750 from18 to18; 2:reading-feelings-clues G2-809 from19 to19; '
        + '2:religions-symbols-places G2-751 from20 to20; 2:dutch-holidays G2-121 from21 to21; 2:make-a-timeline G2-912 from22 to22; 2:technology-then-now G2-830 from23 to23; '
        + '2:natural-cultural-landscape G2-753 from24 to24; 2:respectful-words-kindness G2-811 from25 to25; 2:cardinal-directions G2-369 from26 to26; '
        + '2:tools-and-skills G2-627 from27 to27; 2:reporting-or-tattling G2-817 from28 to28; 2:living-around-1900 G2-119 from29 to29; 2:from-milk-to-cheese G2-123 from30 to30; '
        + '2:bible-stories-order G2-750 from31 to31; 2:globe-toss G2-590 from32 to32; 2:dutch-landscapes G2-120 from33 to33; 2:tools-and-skills G2-627 from34 to34; '
        + 'K:community-helpers G2-687 from35 to35; 2:past-present-future G2-911 from36 to36; 2:class-flea-market G2-906 from37 to37; 2:earn-spend-save G2-836 from38 to38; '
        + '2:living-around-1900 G2-119 from39 to39; 2:equal-worth G2-748 from40 to40',
      social: '1:rules-in-places G1-653 from1 to1; 1:media-in-my-day G1-958 from2 to2; 1:where-in-the-classroom G1-852 from3 to3; 2:respectful-words-kindness G2-811 from4 to4; '
        + '2:majority-decides-vote G2-747 from5 to5; 1:goods-services-near-far G1-666 from6 to6; 2:majority-decides-vote G2-747 from7 to7; 1:jobs-earning-money G1-667 from8 to8; '
        + '1:goods-services-near-far G1-666 from9 to9; 1:landforms-water-weather G1-854 from10 to10; 2:good-friends-fix-a-friendship G2-810 from11 to11; '
        + '1:media-in-my-day G1-958 from12 to12; 1:make-friends-solve-conflicts G1-836 from13 to13; 2:places-change G2-618 from14 to14; 1:caring-for-places G1-661 from15 to15; '
        + '1:different-ways-to-learn G1-837 from16 to16; 2:dutch-holidays G2-121 from17 to17; 1:landforms-water-weather G1-854 from18 to18; 2:map-key-route G2-833 from19 to19; '
        + '1:my-way-to-school-map G1-777 from20 to20; 2:reading-feelings-clues G2-809 from21 to21; 2:living-around-1900 G2-119 from22 to22; 2:money-then-now G2-754 from23 to23; '
        + '1:our-town-places G1-959 from24 to24; 2:religions-symbols-places G2-751 from25 to25; 2:make-a-timeline G2-912 from26 to26; 2:places-change G2-618 from27 to27; '
        + '2:ad-detective G2-677 from28 to28; 2:technology-then-now G2-830 from29 to29; 2:continents G2-370 from30 to30; 1:city-suburb-town G2-679 from31 to31; '
        + '2:family-relationships G2-362 from32 to32; 2:community-laws G2-615 from33 to33; 2:class-flea-market G2-906 from34 to34; 2:earn-spend-save G2-836 from35 to35; '
        + '2:equal-worth G2-748 from36 to36; 2:safe-by-bus G2-680 from37 to37; 2:technology-then-now G2-830 from38 to38; 2:globe-toss G2-590 from39 to39; '
        + '2:money-then-now G2-754 from40 to40',
      logic: '1:jobs-earning-money G1-667 from1 to1; 1:our-town-places G1-959 from2 to2; 1:goods-services-near-far G1-666 from3 to3; 1:landforms-water-weather G1-854 from4 to4; '
        + '1:where-in-the-classroom G1-852 from5 to5; 1:rules-in-places G1-653 from6 to6; 1:good-citizen G1-654 from7 to7; 1:my-way-to-school-map G1-777 from8 to8; '
        + '1:our-town-places G1-959 from9 to9; 2:respectful-words-kindness G2-811 from10 to10; 1:nederland-on-the-map G1-935 from11 to11; '
        + '1:different-ways-to-learn G1-837 from12 to12; 1:my-way-to-school-map G1-777 from13 to13; 1:different-ways-to-learn G1-837 from14 to14; '
        + '2:good-friends-fix-a-friendship G2-810 from15 to15; 1:many-jobs-one-good G1-855 from16 to16; 2:reading-feelings-clues G2-809 from17 to17; '
        + '2:reporting-or-tattling G2-817 from18 to18; 2:dutch-holidays G2-121 from19 to19; 2:natural-cultural-landscape G2-753 from20 to20; '
        + '1:city-suburb-town G2-679 from21 to21; 2:two-accounts G2-624 from22 to22; 2:bible-stories-order G2-750 from23 to23; 1:school-play-long-ago G1-658 from24 to24; '
        + '2:dutch-landscapes G2-120 from25 to25; 2:two-accounts G2-624 from26 to26; 2:past-present-future G2-911 from27 to27; 2:religions-symbols-places G2-751 from28 to28; '
        + '2:money-then-now G2-754 from29 to29; 2:producers-consumers G2-835 from30 to30; 2:earn-spend-save G2-836 from31 to31; 2:pocket-money G2-676 from32 to32; '
        + '2:two-accounts G2-624 from33 to33; 2:equal-worth G2-748 from34 to34; 2:community-laws G2-615 from35 to35; 2:continents G2-370 from36 to36; '
        + 'K:community-helpers G2-687 from37 to37; 2:ad-detective G2-677 from38 to38; 2:safe-by-bus G2-680 from39 to39; 2:class-flea-market G2-906 from40 to40',
      closing: '1:find-the-differences G1-414; 1:read-and-follow G1-308; 2:symmetry-line G2-247; 1:find-the-differences G1-413; 1:read-and-follow G1-340; 1:logic-picture-clues G1-349; '
        + '1:find-the-differences G1-415; 2:symmetry-complete G1-432; 1:read-and-follow G1-341; 1:picture-sudoku G1-158; 1:read-and-follow G1-342; 2:logic-grid G2-345; '
        + 'K:mazes K-405; 2:logic-grid G2-319; 2:logic-grid G2-344; 1:mazes G1-420; 1:how-to-draw G1-417 pg:tekenen-g1417; 1:mazes G1-424; 1:how-to-draw G1-418 pg:tekenen-g1418; '
        + '1:mazes G1-425; 1:how-to-draw G1-419 pg:tekenen-g1419; 1:picture-analogies G1-157; 1:read-and-follow G1-339; 2:symmetry-line G2-248; 1:read-and-follow G1-338; '
        + '1:read-and-follow G1-411; K:spot-the-difference K-399; K:spot-the-difference K-400; 1:find-the-differences G1-412; 1:read-and-follow G1-242; 2:find-differences G2-389; '
        + '1:read-and-follow G1-251; 1:mazes G1-422; 1:read-and-follow G1-409; 1:mazes G1-421; 2:find-differences G2-388; 1:mazes G1-423; 1:read-and-follow G1-252; '
        + '1:read-and-follow G1-410; 2:skip-count-5-10-100 G2-314 from30; 2:skip-count-5-10-100 G2-304 from30; 2:hundreds-chart-moves G2-321 from30',
    },
    literacy: {
      morning: '1:alphabetical-order G1-245 from1 to1; 1:cloze G1-350 from2 to2; 1:articles G1-292 from3 to3; 1:spell-picture-words G1-301 from4 to4; 1:syllables-split G1-326 from5 to5;'
        + ' 1:alphabetical-order G1-245 from6 to6; 1:synonyms G1-395 from7 to7; 1:articles G1-292 from8 to8; 1:spell-picture-words G1-301 from9 to9;'
        + ' 1:syllables-split G1-326 from10 to10; 1:unscramble-sentence G1-302 from11 to11; 1:words-by-category G1-608 from12 to12; 1:syllables-split G1-328 from13 to13;'
        + ' 1:cloze G1-366 from14 to14; 1:words-by-category G1-608 from15 to15; 1:articles G1-292 from16 to16; 1:syllables-split G1-328 from17 to17;'
        + ' 1:alphabetical-order G1-245 from18 to18; 1:unscramble-sentence G1-302 from19 to19; 1:syllables-split G1-328 from20 to20; 1:spell-picture-words G1-301 from21 to21;'
        + ' 1:word-classes G1-293 from22 to22; 1:articles G1-292 from23 to23; 1:cloze G1-350 from24 to24; 1:word-classes G1-293 from25 to25; 1:pronouns G1-352 from26 to26;'
        + ' 1:unscramble-sentence G1-302 from27 to27; 1:syllables-split G1-328 from28 to28; 1:cloze G1-366 from29 to29; 1:pronouns G1-352 from30 to30; 1:cloze G1-366 from31 to31;'
        + ' 1:unscramble-sentence G1-302 from32 to32; 1:pronouns G1-352 from33 to33; 1:cloze G1-350 from34 to34; 1:word-classes G1-293 from35 to35;'
        + ' 1:words-by-category G1-608 from36 to36; 1:unscramble-sentence G1-302 from37 to37; 1:shades-of-meaning G1-396 from38 to38; 1:opposites G1-336 from39 to39;'
        + ' 1:shades-of-meaning G1-396 from40 to40',
      phonics: '1:ch-words G1-171 from1 to1; 1:blends-start G1-493 from2 to2; 1:sch-words G1-165 from3 to3; 1:aai-ooi-oei G1-167 from4 to4; 1:auw-ouw-words G1-174 from5 to5;'
        + ' 1:eer-oor-eur G1-168 from6 to6; 2:write-aai-eeuw-words G2-103 from7 to7; 2:cht-words G2-104 from8 to8; 1:blends-end G1-591 from9 to9;'
        + ' 1:final-b-words G1-173 from10 to10; 2:write-aai-eeuw-words G2-103 from11 to11; 2:cht-words G2-104 from12 to12; 2:end-of-the-sound-group G2-106 from13 to13;'
        + ' 2:open-syllable-one-vowel G2-107 from14 to14; 2:double-consonant-after-short-vowel G2-108 from16 to16; 2:plural-nouns G2-349 from17 to17;'
        + ' 2:open-or-closed G2-109 from18 to18; 2:end-of-the-sound-group G2-106 from20 to20; 2:open-syllable-one-vowel G2-107 from21 to21;'
        + ' 2:double-consonant-after-short-vowel G2-108 from24 to24; 2:lengthen-to-spell G2-643 from25 to25; 2:spelling-rules G2-326 from26 to26 pg:g2326(-2|-3)?$;'
        + ' 2:au-or-ou G2-111 from27 to27; 2:lengthen-to-spell G2-643 from28 to28; 2:spelling-talk G2-650 from29 to29; 2:unstressed-endings G2-891 from30 to30;'
        + ' 2:diminutives-je-tje G2-113 from31 to31; 2:plural-en-or-s G2-114 from32 to32; 2:compound-words G2-330 from33 to33; 2:prefixes G2-376 from34 to34;'
        + ' 2:root-words G2-375 from35 to35; 2:spelling-rules G2-324 from36 to36 pg:g2324-(3-dt|4-dt|5-eiij)$; 2:au-or-ou G2-111 from37 to37; 2:root-words G2-359 from38 to38;'
        + ' 2:unstressed-endings G2-891 from39 to39; 2:spelling-talk G2-650 from40 to40',
      reading: '1:story-key-details G1-579 from1 to1; 1:read-and-follow G1-338 from3 to3; 1:words-by-category G1-608 from5 to5; 1:question-words G1-353 from7 to7;'
        + ' 1:story-key-details G1-579 from8 to8; 2:read-and-answer G2-254 from9 to9; 2:pronouns G2-353 from11 to11; 2:read-and-answer G2-269 from13 to13;'
        + ' 2:text-features G2-660 from15 to15; 2:hard-words-detective G2-923 from16 to16; 2:research-questions-and-sources G2-925 from18 to18;'
        + ' 2:read-and-answer G2-254 from19 to19; 2:poem-parts G2-674 from22 to22; 2:hard-words-detective G2-923 from23 to23; 2:poem-parts G2-674 from26 to26;'
        + ' 2:fairy-tale-features G2-666 from28 to28; 2:describe-a-character G2-412 from29 to29; 2:read-and-answer G2-270 from30 to30; 2:two-versions-of-a-tale G2-889 from32 to32;'
        + ' 2:questions-on-and-between-lines G2-714 from33 to33; 2:tell-the-most-important G2-715 from34 to34; 2:synonyms G2-358 from36 to36;'
        + ' 2:synonyms~doing-stage G2-374 from39 to39; K:two-meanings G2-652 from40 to40',
      writing: '1:compound-and-two-part-words G1-602 from2 to2; 1:unscramble-sentence G1-282 from4 to4; 1:opposites G1-337 from6 to6; 2:sentence-types G2-638 from10 to10;'
        + ' 2:question-words G2-356 from12 to12; 2:sentence-boundaries G2-274 from14 to14; 1:joining-words G1-594 from15 to15; 2:sentence-boundaries G2-307 from17 to17;'
        + ' 2:articles-definite-indefinite G2-639 from19 to19; 1:word-classes G1-300 from20 to20; 2:word-classes G2-275 from21 to21; 2:sentence-types G2-638 from22 to22;'
        + ' 2:verb-forms G2-335 from23 to23; 1:pronouns G1-371 from24 to24; 2:write-an-instruction G2-741 from25 to25; 2:verb-forms G2-335 from27 to27;'
        + ' 2:sentence-boundaries G2-282 from31 to31; 1:opposites G1-335 from35 to35; 2:describe-a-picture G2-300 from37 to37; 2:retell-with-starters G2-378 from38 to38',
      closing: '1:find-the-differences G1-412 from1 once; 1:read-and-follow G1-252 from5 once; 1:mazes G1-420 from1 once; 1:how-to-draw G1-417 from2 once pg:tekenen-g1417;'
        + ' 1:find-the-differences G1-413 from2 once; 1:read-and-follow G1-242 from5 once; 2:drawing G2-390 from3 once pg:tekenen-g2390; 1:mazes G1-421 from3 once;'
        + ' 1:read-and-follow G1-409 from5 once; 1:find-the-differences G1-415 from4 once; 1:how-to-draw G1-418 from4 once pg:tekenen-g1418; 1:read-and-follow G1-410 from5 once;'
        + ' 2:find-differences G2-388 from5 once; 1:mazes G1-422 from5 once; 2:drawing G2-391 from5 once pg:tekenen-g2391; 1:how-to-draw G1-419 from6 once pg:tekenen-g1419;'
        + ' 1:read-and-follow G1-411 from6 once; 2:find-differences G2-389 from6 once; 1:mazes G1-423 from7 once; 1:mazes G1-424 from7 once; 1:mazes G1-425 from7 once;'
        + ' 1:grid-copy G1-416 from8 once pg:tekenen-g1416; 1:picture-sudoku G1-158 from8 once; 1:find-the-differences G1-412 from14 once; 1:read-and-follow G1-252 from14 once;'
        + ' 1:mazes G1-420 from15 once; 1:how-to-draw G1-417 from15 once pg:tekenen-g1417; 1:find-the-differences G1-413 from16 once; 1:read-and-follow G1-242 from16 once;'
        + ' 2:drawing G2-390 from17 once pg:tekenen-g2390; 1:mazes G1-421 from17 once; 1:read-and-follow G1-409 from18 once; 1:find-the-differences G1-415 from18 once;'
        + ' 1:how-to-draw G1-418 from19 once pg:tekenen-g1418; 1:read-and-follow G1-410 from19 once; 2:find-differences G2-388 from20 once; 1:mazes G1-422 from20 once;'
        + ' 2:drawing G2-391 from21 once pg:tekenen-g2391; 1:how-to-draw G1-419 from21 once pg:tekenen-g1419; 1:read-and-follow G1-411 from22 once;'
        + ' 2:find-differences G2-389 from22 once; 1:mazes G1-423 from23 once; 1:mazes G1-424 from23 once; 1:mazes G1-425 from24 once;'
        + ' 1:grid-copy G1-416 from24 once pg:tekenen-g1416; 1:picture-sudoku G1-158 from25 once; 1:find-the-differences G1-412 from27 once; 1:read-and-follow G1-252 from27 once;'
        + ' 1:mazes G1-420 from28 once; 1:how-to-draw G1-417 from28 once pg:tekenen-g1417; 1:find-the-differences G1-413 from29 once; 1:read-and-follow G1-242 from29 once;'
        + ' 2:drawing G2-390 from30 once pg:tekenen-g2390; 1:mazes G1-421 from30 once; 1:read-and-follow G1-409 from31 once; 1:find-the-differences G1-415 from31 once;'
        + ' 1:how-to-draw G1-418 from32 once pg:tekenen-g1418; 1:read-and-follow G1-410 from32 once; 2:find-differences G2-388 from33 once; 1:mazes G1-422 from33 once;'
        + ' 2:drawing G2-391 from34 once pg:tekenen-g2391; 1:how-to-draw G1-419 from34 once pg:tekenen-g1419; 1:read-and-follow G1-411 from35 once;'
        + ' 2:find-differences G2-389 from35 once; 1:mazes G1-423 from36 once; 1:mazes G1-424 from36 once; 1:mazes G1-425 from37 once;'
        + ' 1:grid-copy G1-416 from37 once pg:tekenen-g1416; 1:picture-sudoku G1-158 from38 once',
    },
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
    // (nl-units-world-3) natuur en techniek, mens en maatschappij: every week names its own sheets (stage-p/nl/units-world-3/solve.js)
    science: {
      morning: '2:three-ways-healthy G2-605 from1 to1; 2:seeds-on-the-move G2-600 from2 to2; 1:habitats-needs G2-697 from3 to3; 2:melt-freeze-back G2-596 from4 to4; '
        + '2:thermometer-celsius G2-902 from5 to5; 2:be-a-pollinator G2-601 from6 to6; 1:shadows-near-far G2-689 from7 to7; 2:water-is-liquid G2-690 from8 to8; '
        + '3:wolf-and-dog G3-928 from9 to9; 2:reduce-reuse-recycle-replant G2-885 from10 to10; 2:germs-and-vaccines G2-800 from11 to11; 2:signs-after-a-bite G2-802 from12 to12; '
        + '2:day-and-night G2-368 from13 to13; 3:weather-in-german-cities G3-903 from14 to14; 2:be-a-pollinator G2-601 from15 to15; 3:electricity-safety G3-724 from16 to16; '
        + '3:migration-hibernation-dormancy G3-924 from17 to17; 2:materials G2-348 from18 to18; 2:small-animals-in-the-grass G2-743 from19 to19; '
        + '2:water-is-liquid G2-690 from20 to20; 2:meadow-plants G2-696 from21 to21; 3:read-the-label G3-419 from22 to22; 3:weather-data G3-864 from23 to23; '
        + '3:electric-circuit G3-723 from24 to24; 3:magnet-poles G3-722 from25 to25; 3:electricity-safety G3-724 from26 to26; 3:drinking-water G3-067 from27 to27; '
        + '3:changes-of-state G3-719 from28 to28; 3:traits-environment G3-596 from29 to29; 3:traits-from-parents G3-595 from30 to30; 3:water-pollution G3-886 from31 to31; '
        + '3:electric-circuit G3-723 from32 to32; 3:friction G3-583 from33 to33; 3:weather-in-german-cities G3-903 from34 to34; 3:what-our-senses-do G3-212 from35 to35; '
        + '3:drinking-water G3-067 from36 to36; 3:save-water G3-721 from37 to37; 3:the-eye G3-726 from38 to38; 3:energy-sources G3-725 from39 to39; '
        + '3:water-pollution G3-886 from40 to40',
      science: '2:body-parts-food-water-air G2-857 from1 to1; 2:air-takes-space G2-682 from2 to2; 2:describe-materials G2-584 from3 to3; 2:meadow-plants G2-696 from4 to4; '
        + '2:changes-cannot-undo G2-597 from5 to5; 2:nutrients-and-healthier-choices G2-803 from6 to6; 2:sun-heat-cold G2-612 from7 to7; 3:forest-food-web G3-713 from8 to8; '
        + '3:migration-hibernation-dormancy G3-924 from9 to9; 2:forest-species-hunt G2-742 from10 to10; 2:clean-air G2-900 from11 to11; 2:habitats-adaptations G3-712 from12 to12; '
        + 'K:weather-ready G2-683 from13 to13; 3:seasons-weather G3-927 from14 to14; 3:weather-data G3-864 from15 to15; 3:electric-circuit G3-723 from16 to16; '
        + '3:energy-sources G3-725 from17 to17; 3:people-in-space-timeline G3-220 from18 to18; 3:wolf-and-dog G3-928 from19 to19; 3:seasons-weather G3-927 from20 to20; '
        + '3:the-eye G3-726 from21 to21; 3:what-our-senses-do G3-212 from22 to22; 3:climates-of-the-world G3-865 from23 to23; 3:models-sun-earth-moon G3-916 from24 to24; '
        + '3:energy-sources G3-725 from25 to25; 3:people-in-space-timeline G3-220 from26 to26; 3:water-cycle G3-720 from27 to27; '
        + '3:migration-hibernation-dormancy G3-924 from28 to28; 3:climates-of-the-world G3-865 from29 to29; 3:the-eye G3-726 from30 to30; 3:read-the-label G3-419 from31 to31; '
        + '3:weather-forecast-online G3-904 from32 to32; 3:skeleton-muscles G3-215 from33 to33; 3:balance-devices G3-422 from34 to34; 3:bridge-types G3-420 from35 to35; '
        + '3:water-cycle G3-720 from36 to36; 3:meadow-birds G3-065 from37 to37; 3:water-plants G3-929 from38 to38; 3:way-of-the-food G3-217 from39 to39; '
        + '3:wadden-sea-tides G3-066 from40 to40',
      logic: '2:reduce-reuse-recycle-replant G2-885 from1 to1; 2:germs-and-vaccines G2-800 from2 to2; 2:signs-after-a-bite G2-802 from3 to3; '
        + '2:meadow-and-hedge-adaptations G2-414 from4 to4; 2:sun-moon-telescopes G2-860 from5 to5; 2:windmill-at-work G2-115 from6 to6; 2:food-chains G2-698 from7 to7; '
        + '2:materials G2-348 from8 to8; 3:people-in-space-timeline G3-220 from9 to9; 2:build-a-dike G2-116 from10 to10; 2:water-on-earth G2-589 from11 to11; '
        + '3:weather-forecast-online G3-904 from12 to12; 2:seeds-on-the-move G2-600 from13 to13; 3:models-sun-earth-moon G3-916 from14 to14; '
        + '3:climates-of-the-world G3-865 from15 to15; 3:forest-food-web G3-713 from16 to16; 3:magnet-poles G3-722 from17 to17; 3:camouflage G3-598 from18 to18; '
        + '2:water-on-earth G2-589 from19 to19; 2:habitats-adaptations G3-712 from20 to20; 3:way-of-the-food G3-217 from21 to21; 3:weather-forecast-online G3-904 from22 to22; '
        + '3:skeleton-muscles G3-215 from23 to23; 3:forest-food-web G3-713 from24 to24; 3:weather-in-german-cities G3-903 from25 to25; '
        + '3:states-of-matter-changes G3-919 from26 to26; 3:save-water G3-721 from27 to27; 3:wolf-and-dog G3-928 from28 to28; 3:fossils G3-600 from29 to29; '
        + '3:camouflage G3-598 from30 to30; 3:way-of-the-food G3-217 from31 to31; 3:models-sun-earth-moon G3-916 from32 to32; 3:gravity-falling-balls G3-218 from33 to33; '
        + '3:states-of-matter-changes G3-919 from34 to34; 3:seasons-weather G3-927 from35 to35; 3:changes-of-state G3-719 from36 to36; 3:animals-in-water G3-412 from37 to37; '
        + '3:traits-from-parents G3-595 from38 to38; 3:electricity-safety G3-724 from39 to39; 3:traits-environment G3-596 from40 to40',
      closing: '2:find-differences G2-389; 1:picture-sudoku G1-158; 1:mazes G1-425; 2:grid-coordinates G2-302; 1:find-the-differences G1-414; 2:symmetry-line G2-247; '
        + '1:how-to-draw G1-417 pg:tekenen-g1417; 3:latin-square-sudoku G3-348; 1:find-the-differences G1-412; 2:grid-coordinates G2-303; 1:mazes G1-424; '
        + '1:read-and-follow G1-342; 2:symmetry-complete G1-432; 1:how-to-draw G1-418 pg:tekenen-g1418; 2:logic-grid G2-345; 1:find-the-differences G1-413; '
        + '3:two-attribute-sort~logic-cabinet G3-351; 1:picture-analogies G1-157; 1:how-to-draw G1-419 pg:tekenen-g1419; 1:mazes G1-421; 1:find-the-differences G1-415; '
        + '2:grid-coordinates G2-308; 2:hundreds-chart-moves G2-322; 2:symmetry-line G2-248; 1:mazes G1-423; 1:logic-picture-clues G1-349; 2:grid-coordinates G2-279; '
        + '2:hundreds-chart-moves G2-321; 2:hundreds-chart-moves G2-323',
    },
    social: {
      morning: '2:safe-by-bus G2-680 from1 to1; 2:globe-toss G2-590 from2 to2; 2:community-laws G2-615 from3 to3; 2:map-key-route G2-833 from4 to4; '
        + 'K:community-helpers G2-687 from5 to5; 2:class-flea-market G2-906 from6 to6; 2:tools-and-skills G2-627 from7 to7; 3:childrens-rights G3-708 from8 to8; '
        + '2:living-around-1900 G2-119 from9 to9; 2:safe-by-bus G2-680 from10 to10; 2:make-a-timeline G2-912 from11 to11; 2:ad-detective G2-677 from12 to12; '
        + '2:money-then-now G2-754 from13 to13; 3:timeline-decades G3-733 from14 to14; 3:romans-along-the-rhine G3-069 from15 to15; 3:stone-age G3-734 from16 to16; '
        + '2:two-accounts G2-624 from17 to17; 2:community-laws G2-615 from18 to18; 2:places-change G2-618 from19 to19; 2:globe-toss G2-590 from20 to20; '
        + '2:good-friends-fix-a-friendship G2-810 from21 to21; 3:solve-a-conflict G3-610 from22 to22; 3:news-five-questions G3-241 from23 to23; '
        + '3:polder-and-mill G3-074 from24 to24; 3:timeline-decades G3-733 from25 to25; 3:sustainable-shopping G3-901 from26 to26; 3:childrens-rights G3-708 from27 to27; '
        + '3:adapt-or-modify G3-965 from28 to28; 3:inventions G3-736 from29 to29; 3:neighbours-and-europe G3-073 from30 to30; 3:solve-a-conflict G3-610 from31 to31; '
        + '3:who-made-a-source G3-861 from32 to32; 3:then-and-now G3-626 from33 to33; 3:kingdom-in-the-caribbean G3-081 from34 to34; 3:where-people-live G3-866 from35 to35; '
        + '3:adapt-or-modify G3-965 from36 to36; 3:safe-bicycle G3-731 from37 to37; 3:see-a-question-differently G3-789 from38 to38; 3:dutch-provinces G3-071 from39 to39; '
        + '3:inventions G3-736 from40 to40',
      social: '2:technology-then-now G2-830 from1 to1; 2:cardinal-directions G2-369 from2 to2; 2:dutch-landscapes G2-120 from3 to3; 2:reporting-or-tattling G2-817 from4 to4; '
        + '2:money-then-now G2-754 from5 to5; 2:past-present-future G2-911 from6 to6; 2:from-milk-to-cheese G2-123 from7 to7; 3:stone-age G3-734 from8 to8; '
        + '3:hunebedden G3-068 from9 to9; 2:religions-symbols-places G2-751 from10 to10; 3:history-in-media G3-418 from11 to11; 3:solve-a-conflict G3-610 from12 to12; '
        + '3:knights-and-castles G3-070 from13 to13; 3:primary-secondary G3-735 from14 to14; 3:museum-and-archive G3-417 from15 to15; 3:childrens-rights G3-708 from16 to16; '
        + '3:timeline-thousands-of-years G3-232 from17 to17; 3:history-in-media G3-418 from18 to18; 3:hunebedden G3-068 from19 to19; '
        + '2:natural-cultural-landscape G2-753 from20 to20; 3:romans-along-the-rhine G3-069 from21 to21; 3:knights-and-castles G3-070 from22 to22; 3:grid-map G3-616 from23 to23; '
        + '3:museum-and-archive G3-417 from24 to24; 3:kingdom-in-the-caribbean G3-081 from25 to25; 3:media-functions G3-889 from26 to26; 3:hunebedden G3-068 from27 to27; '
        + '3:timeline-thousands-of-years G3-232 from28 to28; 3:map-types G3-888 from29 to29; 3:jobs-for-everyone G3-429 from30 to30; 3:romans-along-the-rhine G3-069 from31 to31; '
        + '3:museum-and-archive G3-417 from32 to32; 3:knights-and-castles G3-070 from33 to33; 3:media-functions G3-889 from34 to34; 3:polder-and-mill G3-074 from35 to35; '
        + '3:anticipate-traffic-dangers G3-732 from36 to36; 3:child-labour-law G3-079 from37 to37; 3:ways-to-decide G3-709 from38 to38; 3:mayor-and-council G3-415 from39 to39; '
        + '3:jobs-for-everyone G3-429 from40 to40',
      logic: '2:natural-cultural-landscape G2-753 from1 to1; 2:dutch-holidays G2-121 from2 to2; 2:equal-worth G2-748 from3 to3; 2:ad-detective G2-677 from4 to4; '
        + '2:producers-consumers G2-835 from5 to5; 2:reading-feelings-clues G2-809 from6 to6; 2:majority-decides-vote G2-747 from7 to7; 3:civic-virtues G3-612 from8 to8; '
        + '3:timeline-thousands-of-years G3-232 from9 to9; 1:city-suburb-town G2-679 from10 to10; 2:places-change G2-618 from11 to11; 2:cardinal-directions G2-369 from12 to12; '
        + '2:dutch-landscapes G2-120 from13 to13; 3:news-five-questions G3-241 from14 to14; 3:sustainable-shopping G3-901 from15 to15; 3:civic-virtues G3-612 from16 to16; '
        + '3:kingdom-in-the-caribbean G3-081 from17 to17; 3:media-functions G3-889 from18 to18; 2:majority-decides-vote G2-747 from19 to19; 2:dutch-holidays G2-121 from20 to20; '
        + '3:dutch-capitals-and-waters G3-072 from21 to21; 3:neighbours-and-europe G3-073 from22 to22; 3:stone-age G3-734 from23 to23; 3:map-scale G3-729 from24 to24; '
        + '3:primary-secondary G3-735 from25 to25; 3:dutch-provinces G3-071 from26 to26; 3:where-people-live G3-866 from27 to27; 3:history-in-media G3-418 from28 to28; '
        + '3:child-labour-law G3-079 from29 to29; 3:craft-to-factory G3-427 from30 to30; 3:grid-map G3-616 from31 to31; 3:dutch-capitals-and-waters G3-072 from32 to32; '
        + '3:map-scale G3-729 from33 to33; 3:news-five-questions G3-241 from34 to34; 3:cycling-priority-rules G3-076 from35 to35; 3:sustainable-shopping G3-901 from36 to36; '
        + '3:map-types G3-888 from37 to37; 3:neighbours-and-europe G3-073 from38 to38; 3:nonprofits-civic-groups G3-898 from39 to39; '
        + '3:dutch-capitals-and-waters G3-072 from40 to40',
      closing: '1:find-the-differences G1-413; 3:two-attribute-sort~logic-cabinet G3-351; 1:picture-analogies G1-157; 1:how-to-draw G1-419 pg:tekenen-g1419; 1:mazes G1-421; '
        + '1:find-the-differences G1-415; 2:grid-coordinates G2-308; 2:hundreds-chart-moves G2-322; 2:symmetry-line G2-248; 1:mazes G1-423; 1:logic-picture-clues G1-349; '
        + '2:grid-coordinates G2-279; 2:hundreds-chart-moves G2-321; 2:hundreds-chart-moves G2-323; 2:find-differences G2-389; 1:picture-sudoku G1-158; 1:mazes G1-425; '
        + '2:grid-coordinates G2-302; 1:find-the-differences G1-414; 2:symmetry-line G2-247; 1:how-to-draw G1-417 pg:tekenen-g1417; 3:latin-square-sudoku G3-348; '
        + '1:find-the-differences G1-412; 2:grid-coordinates G2-303; 1:mazes G1-424; 1:read-and-follow G1-342; 2:symmetry-complete G1-432; 1:how-to-draw G1-418 pg:tekenen-g1418; '
        + '2:logic-grid G2-345',
    },
    literacy: {
      morning: '1:words-by-category G2-651 from1 to1; 2:synonyms G2-373 from2 to2; 2:question-words G2-357 from3 to3; 2:word-classes G2-285 from4 to4; 2:pronouns G2-355 from5 to5;'
        + ' 2:verb-forms G2-334 from6 to6; 2:word-classes G2-286 from7 to7; 1:words-by-category G2-651 from8 to8; 2:synonyms G2-373 from9 to9; 2:question-words G2-357 from10 to10;'
        + ' 2:synonyms G2-358 from11 to11; 2:pronouns G2-355 from12 to12; 3:commas-in-lists G3-662 from13 to13; 2:word-classes G2-285 from14 to14; 3:finite-verb G3-111 from15 to15;'
        + ' 2:word-classes G2-287 from16 to16; 3:joining-words G3-971 from17 to17; 3:sentence-types-and-effect G3-443 from18 to18; 3:sentence-parts G3-659 from19 to19;'
        + ' 3:commas-in-lists G3-662 from20 to20; 3:f-to-v-s-to-z G3-102 from21 to21; 3:how-sentences-connect G3-829 from22 to22; 3:no-t-before-jij G3-106 from23 to23;'
        + ' 3:stem-plus-t G3-105 from24 to24; 3:verb-stem G3-104 from25 to25; 3:comparing-adjectives-adverbs G3-657 from26 to26; 3:past-tense-te-de G3-108 from27 to27;'
        + ' 3:context-clues G3-973 from28 to28; 3:adjective-with-or-without-e G3-112 from29 to29; 3:parts-of-speech G3-530 from30 to30; 2:pronouns G2-354 from31 to31;'
        + ' 3:time-words-in-stories G3-977 from32 to32; 3:prepositional-phrases G3-934 from33 to33; 3:elen-enen-eren G3-110 from34 to34; 2:pronouns G2-354 from35 to35;'
        + ' 3:comparing-adjectives-adverbs G3-657 from36 to36; 3:prefix-stem-suffix G3-450 from37 to37; 3:time-words-in-stories G3-977 from38 to38;'
        + ' 2:compound-words G3-449 from39 to39; 3:dictionary-glossary G3-665 from40 to40',
      phonics: '2:lengthen-to-spell G2-643 from1 to1; 2:open-or-closed G2-109 from2 to2; 3:sound-groups-in-longer-words G3-101 from3 to3; 3:f-to-v-s-to-z G3-102 from4 to4;'
        + ' 2:lengthen-to-spell G3-448 from5 to5; 3:sound-groups-in-longer-words G3-101 from6 to6; 2:lengthen-to-spell G3-448 from8 to8; 3:f-to-v-s-to-z G3-102 from10 to10;'
        + ' 3:verb-stem G3-104 from15 to15; 3:stem-plus-t G3-105 from16 to16; 3:no-t-before-jij G3-106 from18 to18; 3:stem-on-d G3-107 from19 to19;'
        + ' 3:past-tense-te-de G3-108 from20 to20; 3:past-tense-verbs G3-655 from22 to22; 3:adjective-suffixes-ig-lich G3-984 from23 to23;'
        + ' 3:noun-suffixes-ung-heit-keit G3-653 from24 to24; 3:diminutives-etje-pje-kje G3-109 from26 to26; 3:prefix-stem-suffix G3-450 from28 to28;'
        + ' 3:i-that-sounds-like-ie G3-114 from29 to29; 3:c-as-s-or-k G3-115 from30 to30; 3:words-on-tie G3-116 from31 to31; 3:apostrophe-s G3-117 from32 to32;'
        + ' 3:stem-on-d G3-107 from34 to34; 3:diminutives-etje-pje-kje G3-109 from36 to36; 3:apostrophe-s G3-117 from38 to38; 3:words-on-tie G3-116 from40 to40',
      reading: '2:read-and-answer G2-271 from1 to1; 2:read-and-answer G2-272 from3 to3; 2:questions-on-and-between-lines G2-714 from5 to5; 2:read-and-answer G2-273 from7 to7;'
        + ' 2:hard-words-detective G2-923 from9 to9; 3:context-clues G3-973 from11 to11; 3:how-sentences-connect G3-829 from12 to12; 3:main-idea-key-details G3-672 from13 to13;'
        + ' 3:check-statements-against-text G3-465 from14 to14; 3:how-sentences-connect G3-829 from15 to15; 3:characters-actions G3-679 from16 to16;'
        + ' 3:major-minor-characters G3-941 from17 to17; 3:point-of-view G3-574 from18 to18; 3:story-arc G3-697 from19 to19; 3:central-message G3-978 from20 to20;'
        + ' 3:kinds-of-traditional-tales G3-979 from21 to21; 3:poem-rhyme-simile-repetition G3-685 from22 to22; 3:chapters-scenes-stanzas G3-684 from23 to23;'
        + ' 3:characters-actions G3-679 from25 to25; 3:story-evidence G3-502 from27 to27; 3:major-minor-characters G3-941 from29 to29; 3:check-sources G3-468 from30 to30;'
        + ' 3:who-wrote-it-and-why G3-763 from31 to31; 3:maps-diagrams-photos G3-975 from32 to32; 3:text-purposes G3-673 from33 to33;'
        + ' 3:dialect-colloquial-standard G3-262 from34 to34; 3:old-and-new-words G3-113 from35 to35; 3:word-fields G3-397 from36 to36; 3:setting-shapes-plot G3-980 from37 to37;'
        + ' 3:superordinate-words G3-442 from38 to38; 3:literal-nonliteral G3-970 from39 to39',
      writing: '2:sentence-types G2-638 from2 to2; 2:sentence-boundaries G2-311 from4 to4; 3:sentence-types-and-effect G3-443 from6 to6; 3:commas-in-lists G3-662 from7 to7;'
        + ' 3:joining-words G3-971 from8 to8; 3:dialogue-and-description G3-663 from9 to9; 3:sentence-types-and-effect G3-443 from10 to10;'
        + ' 3:dialogue-and-description G3-664 from11 to11; 3:sentence-parts G3-659 from12 to12; 3:finite-verb G3-111 from13 to13; 3:subject G3-661 from14 to14;'
        + ' 3:subject-verb-agreement G3-536 from17 to17; 3:subject-verb-agreement G3-536 from21 to21; 3:adjective-with-or-without-e G3-112 from24 to24;'
        + ' 3:parts-of-speech G3-530 from25 to25; 3:time-words-in-stories G3-977 from26 to26; 3:prepositional-phrases G3-934 from27 to27; 3:words-for-effect G3-699 from28 to28;'
        + ' 3:proofread-own-text G3-668 from33 to33; 3:spoken-and-written G3-707 from35 to35; 3:parts-of-speech G3-454 from37 to37; 3:proofread-own-text G3-668 from39 to39;'
        + ' 3:parts-of-speech G3-530 from40 to40',
      closing: '2:drawing G2-390 from1 once pg:tekenen-g2390; 2:word-classes G2-287 from1 once; 2:describe-a-picture G2-299 from1 once; 2:drawing G2-391 from1 once pg:tekenen-g2391;'
        + ' 2:synonyms G2-358 from1 once; 1:how-to-draw G1-418 from1 once pg:tekenen-g1418; 2:verb-forms G2-334 from1 once; K:two-meanings G2-652 from1 once;'
        + ' 2:describe-a-picture G2-300 from1 once; 1:grid-copy G1-416 from1 once pg:tekenen-g1416; 2:root-words G2-375 from1 once; 2:read-cursive G2-387 from1 once;'
        + ' 1:how-to-draw G1-419 from1 once pg:tekenen-g1419; 2:synonyms~doing-stage G2-374 from1 once; 2:describe-a-picture G2-278 from1 once; 2:root-words G2-359 from1 once;'
        + ' 2:prefixes G2-376 from1 once; 1:how-to-draw G1-417 from1 once pg:tekenen-g1417; 2:drawing G2-390 from16 once pg:tekenen-g2390; 2:word-classes G2-287 from16 once;'
        + ' 2:describe-a-picture G2-299 from16 once; 3:cursive-sentences G3-401 from17 once; 2:drawing G2-391 from17 once pg:tekenen-g2391;'
        + ' 1:how-to-draw G1-418 from18 once pg:tekenen-g1418; 2:verb-forms G2-334 from18 once; K:two-meanings G2-652 from18 once; 2:describe-a-picture G2-300 from19 once;'
        + ' 1:grid-copy G1-416 from19 once pg:tekenen-g1416; 2:root-words G2-375 from19 once; 2:read-cursive G2-387 from20 once; 1:how-to-draw G1-419 from20 once pg:tekenen-g1419;'
        + ' 2:synonyms~doing-stage G2-374 from20 once; 2:describe-a-picture G2-278 from21 once; 2:root-words G2-359 from21 once; 2:prefixes G2-376 from21 once;'
        + ' 1:how-to-draw G1-417 from22 once pg:tekenen-g1417; 3:cursive-sentences G3-401 from31 once; 3:prepositional-phrases G3-934 from35 once;'
        + ' 3:i-that-sounds-like-ie G3-114 from37 once; 3:root-words-in-context G3-399 from36 once; 3:root-words-in-context G3-399 from38 once;'
        + ' 3:root-words-in-context G3-399 from40 once; 3:word-fields G3-397 from37 once; 3:word-fields G3-397 from39 once; 3:cursive-sentences G3-401 from14 once',
    },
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
    // (nl-units-world-k) natuur en techniek, mens en maatschappij: every week names its own sheets (stage-p/nl/units-world-k/solve.js)
    science: {
      morning: 'K:how-to-draw K-401 from1 to1 pg:k401$; K:spot-the-difference K-399 from2 to2; K:how-to-draw K-402 from3 to3 pg:k402$; P:harvest-table-count K-984 from4 to4; '
        + 'K:how-to-draw K-396 from5 to5 pg:k396$; K:our-tree-through-the-year K-962 from6 to6; K:animals-prepare-for-winter K-963 from7 to7; '
        + 'K:our-tree-through-the-year K-962 from8 to8; K:body-needs K-687 from9 to9; K:flashlight-shadows K-967 from10 to10; K:mazes K-405 from11 to11; '
        + 'P:be-seen K-997 from12 to12; K:autumn-finds-sort K-745 from13 to13; P:bird-table-count K-150 from14 to14; P:be-seen K-997 from15 to15; K:wind-watch K-688 from16 to16; '
        + 'K:body-needs K-687 from17 to17; K:light-helps-us-see K-898 from18 to18; P:snow-tracks K-990 from19 to19; K:from-the-farm-not-the-factory K-094 from20 to20; '
        + 'K:sleep-play K-706 from21 to21; K:bug-bites-and-head-lice K-800 from22 to22; K:snow-ice-melt K-747 from23 to23; K:dot-to-dot-sequence K-285 from24 to24; '
        + 'K:caring-for-animals K-971 from25 to25; K:animal-groups-homes K-209 from26 to26; K:animal-babies K-205 from27 to27; K:from-egg-to-chick K-996 from28 to28; '
        + 'K:bug-bites-and-head-lice K-800 from29 to29; K:tooth-brushing K-968 from30 to30; K:compare-ramps K-698 from31 to31; K:sleep-play K-706 from32 to32; '
        + 'K:how-to-draw K-396 from33 to33 pg:k396-14$; K:bug-bites-and-head-lice K-800 from34 to34; K:kita-garden K-972 from35 to35; K:magnets-push-and-pull K-897 from36 to36; '
        + 'K:boat-compare K-974 from37 to37; K:sun-warms K-703 from38 to38; K:animal-food K-691 from39 to39; K:pre-writing-strokes K-236 from40 to40 pg:k236-120$',
      science: 'P:birds-that-leave K-158 from1 to1; K:five-senses K-355 from2 to2; K:what-my-body-does K-096 from3 to3; P:mushroom-show-an-adult K-145 from4 to4; '
        + 'K:what-my-body-does K-096 from5 to5; P:mushroom-show-an-adult K-145 from6 to6; K:autumn-finds-sort K-745 from7 to7; P:mushroom-show-an-adult K-145 from8 to8; '
        + 'K:light-helps-us-see K-898 from9 to9; P:be-seen K-997 from10 to10; K:electricity-detectives K-975 from11 to11; K:harvest-festival K-964 from12 to12; '
        + 'K:light-helps-us-see K-898 from13 to13; K:harvest-festival K-964 from14 to14; K:seasons K-207 from15 to15; P:snow-tracks K-990 from16 to16; '
        + 'P:be-seen K-997 from17 to17; K:rain-gauge K-689 from18 to18; K:snow-ice-melt K-747 from19 to19; K:weather-ready K-690 from20 to20; '
        + 'K:harvest-festival K-964 from21 to21; K:visit-the-doctor K-994 from22 to22; K:seasons K-207 from23 to23; K:visit-the-doctor K-994 from24 to24; '
        + 'K:wind-watch K-688 from25 to25; K:tooth-brushing K-968 from26 to26; K:safe-scientists K-825 from27 to27; K:from-the-farm-not-the-factory K-094 from28 to28; '
        + 'K:rain-gauge K-689 from29 to29; K:push-pull K-694 from30 to30; P:baking-steps K-987 from31 to31; K:animal-home K-692 from32 to32; K:kita-garden K-972 from33 to33; '
        + 'K:shared-meal K-969 from34 to34; K:build-instruments K-784 from35 to35; K:what-things-are-for K-748 from36 to36; K:caring-for-animals K-971 from37 to37; '
        + 'K:boat-plan K-699 from38 to38; K:make-shade K-704 from39 to39; K:what-travels K-217 from40 to40',
      logic: 'P:my-coat-hook K-149 from1 to1; P:harvest-table-count K-984 from2 to2; P:birds-that-leave K-158 from3 to3; K:people-and-animal-bodies K-215 from4 to4; '
        + 'K:body-needs K-687 from5 to5; K:people-and-animal-bodies K-215 from6 to6; P:harvest-table-count K-984 from7 to7; P:birds-that-leave K-158 from8 to8; '
        + 'K:animals-prepare-for-winter K-963 from9 to9; K:sun-day-night-seasons K-097 from10 to10; K:what-my-body-does K-096 from11 to11; '
        + 'K:animals-prepare-for-winter K-963 from12 to12; K:flashlight-shadows K-967 from13 to13; P:baking-steps K-987 from14 to14; '
        + 'K:from-the-farm-not-the-factory K-094 from15 to15; K:electricity-detectives K-975 from16 to16; P:bird-table-count K-150 from17 to17; K:shared-meal K-969 from18 to18; '
        + 'K:seasons K-207 from19 to19; K:our-tree-through-the-year K-962 from20 to20; K:rain-gauge K-689 from21 to21; K:flashlight-shadows K-967 from22 to22; '
        + 'K:animal-food K-691 from23 to23; P:bird-table-count K-150 from24 to24; K:from-egg-to-chick K-996 from25 to25; K:shared-meal K-969 from26 to26; '
        + 'P:baking-steps K-987 from27 to27; K:push-pull K-694 from28 to28; K:living-nonliving K-201 from29 to29; K:weather-ready K-690 from30 to30; '
        + 'K:people-and-animal-bodies K-215 from31 to31; K:build-towers-bridges K-749 from32 to32; K:magnets-push-and-pull K-897 from33 to33; '
        + 'K:build-towers-bridges K-749 from34 to34; K:tooth-brushing K-968 from35 to35; K:animal-food K-691 from36 to36; K:from-egg-to-chick K-996 from37 to37; '
        + 'K:wind-watch K-688 from38 to38; K:recycling K-366 from39 to39; K:sun-warms K-703 from40 to40',
      closing: 'K:mazes K-405 from1 to1; K:pre-writing-strokes K-430 from2 to2; P:build-like-the-picture K-153 from3 to3; K:pre-writing-strokes K-427 from4 to4; '
        + 'K:mazes K-413 from5 to5; K:pre-writing-strokes K-385 from6 to6; K:how-to-draw K-404 from7 to7 pg:k404$; K:pre-writing-strokes K-426 from8 to8; '
        + 'P:harvest-table-count K-984 from9 to9; K:how-to-draw K-403 from10 to10 pg:k403$; K:spot-the-difference K-397 from11 to11 pg:k397-12$; '
        + 'K:pre-writing-strokes K-424 from12 to12; P:mushroom-show-an-adult K-145 from13 to13; K:how-to-draw K-403 from14 to14 pg:k403-8$; '
        + 'K:pre-writing-strokes K-418 from15 to15; K:how-to-draw K-404 from16 to16 pg:k404-8$; K:pre-writing-strokes K-432 from17 to17; '
        + 'K:how-to-draw K-402 from18 to18 pg:k402-8$; K:pre-writing-strokes G1-431 from19 to19; K:visit-the-doctor K-994 from20 to20; '
        + 'K:pre-writing-strokes K-236 from21 to21 pg:k236-140$; K:spot-the-difference K-397 from22 to22 pg:k397-13$; K:pre-writing-strokes K-420 from23 to23; '
        + 'K:sun-day-night-seasons K-097 from24 to24; K:pre-writing-strokes K-430 from25 to25; P:carnival-mask-mirror K-992 from26 to26; K:pre-writing-strokes K-386 from27 to27; '
        + 'K:sun-day-night-seasons K-097 from28 to28; K:pre-writing-strokes K-427 from29 to29; K:how-to-draw K-401 from30 to30 pg:k401-8$; '
        + 'K:pre-writing-strokes K-425 from31 to31; K:safe-scientists K-825 from32 to32; K:pre-writing-strokes K-423 from33 to33; K:animal-groups-homes K-209 from34 to34; '
        + 'K:what-travels K-217 from35 to35; K:pre-writing-strokes K-425 from36 to36; K:build-towers-bridges K-749 from37 to37; K:pre-writing-strokes K-419 from38 to38; '
        + 'K:boat-compare K-974 from39 to39; K:animal-groups-homes K-209 from40 to40',
    },
    social: {
      morning: 'K:how-to-draw K-401 from1 to1 pg:k401-9$; K:matrix-logic K-068 from2 to2; K:how-to-draw K-404 from3 to3 pg:k404-9$; K:shadow-closure K-069 from4 to4; '
        + 'K:how-to-draw K-396 from5 to5 pg:k396-15$; P:flower-wreath-pattern K-147 from6 to6; K:how-to-draw K-402 from7 to7 pg:k402-9$; P:lantern-patterns K-986 from8 to8; '
        + 'K:how-to-draw K-396 from9 to9 pg:k396-16$; K:pre-writing-strokes K-386 from10 to10; K:how-to-draw K-403 from11 to11 pg:k403-9$; '
        + 'K:pre-writing-strokes K-385 from12 to12; K:how-to-draw K-396 from13 to13 pg:k396-17$; K:spot-the-difference K-397 from14 to14 pg:k397-14$; '
        + 'K:stop-think-do K-219 from15 to15; K:how-to-draw K-401 from16 to16 pg:k401-10$; K:spot-the-difference K-397 from17 to17 pg:k397-16$; '
        + 'K:how-to-draw K-396 from18 to18 pg:k396-18$; K:spot-the-difference K-399 from19 to19; K:how-to-draw K-402 from20 to20 pg:k402-10$; K:mazes K-405 from21 to21; '
        + 'K:feelings-and-what-helps K-872 from22 to22; K:we-found-out K-890 from23 to23; K:long-ago-today K-716 from24 to24; P:carnival-mask-mirror K-992 from25 to25; '
        + '1:my-timeline G1-756 from26 to26; K:choosing-one-thing K-717 from27 to27; K:children-conference K-966 from28 to28; K:if-i-choose-this K-304 from29 to29; '
        + 'K:helping-others K-786 from30 to30; K:rules-at-home-school-street K-746 from31 to31; P:safe-at-the-water K-159 from32 to32; K:helping-others K-786 from33 to33; '
        + 'K:road-safety K-369 from34 to34; K:town-and-country K-777 from35 to35; K:rules-at-home-school-street K-746 from36 to36; K:community-helpers K-213 from37 to37; '
        + 'K:staying-friends K-074 from38 to38; P:safe-at-the-water K-159 from39 to39; K:birds-eye-view K-377 from40 to40',
      social: 'K:teach-a-game K-086 from1 to1; K:take-turns-share K-713 from2 to2; K:teach-a-game K-086 from3 to3; K:take-turns-share K-713 from4 to4; '
        + 'K:picture-signs-for-order K-782 from5 to5; K:take-turns-share K-713 from6 to6; K:compliments K-081 from7 to7; K:we-found-out K-890 from8 to8; '
        + 'P:dressing-order K-991 from9 to9; K:compliments K-081 from10 to10; K:calm-down K-708 from11 to11; K:stop-think-do K-219 from12 to12; K:calm-down K-708 from13 to13; '
        + 'K:picture-signs-for-order K-782 from14 to14; K:we-found-out K-890 from15 to15; K:feelings-and-what-helps K-872 from16 to16; K:compliments K-081 from17 to17; '
        + 'P:dressing-order K-991 from18 to18; K:long-ago-today K-716 from19 to19; K:stop-think-do K-219 from20 to20; 1:my-timeline G1-756 from21 to21; '
        + 'K:good-science-listeners K-827 from22 to22; 1:my-timeline G1-756 from23 to23; K:staying-friends K-074 from24 to24; K:very-long-ago K-095 from25 to25; '
        + 'K:by-accident-or-on-purpose K-301 from26 to26; K:good-science-listeners K-827 from27 to27; K:solve-it-in-six-steps K-900 from28 to28; '
        + 'K:fair-for-everyone K-721 from29 to29; P:safe-at-the-water K-159 from30 to30; K:safety-gear K-803 from31 to31; K:emergency-112 K-970 from32 to32; '
        + 'K:school-way-practice K-977 from33 to33; K:solve-it-in-six-steps K-900 from34 to34; K:safety-gear K-803 from35 to35; K:school-way-practice K-977 from36 to36; '
        + 'K:pretend-bakery K-888 from37 to37; K:sharp-and-dangerous-things K-902 from38 to38; K:our-country-on-the-map K-156 from39 to39; K:pretend-bakery K-888 from40 to40',
      logic: 'K:mazes K-413 from1 to1; K:turn-a-shape-into-a-picture K-770 from2 to2; P:my-coat-hook K-149 from3 to3; K:kita-group-rules K-960 from4 to4; K:mazes K-413 from5 to5; '
        + 'K:what-is-missing K-768 from6 to6; K:mazes K-407 from7 to7; P:my-coat-hook K-149 from8 to8; K:feelings K-331 from9 to9; K:what-is-in-the-wrong-place K-140 from10 to10; '
        + 'P:dressing-order K-991 from11 to11; P:how-many-are-we K-157 from12 to12; P:carnival-word-cards K-993 from13 to13; K:feelings K-331 from14 to14; '
        + 'K:kita-group-rules K-960 from15 to15; K:turn-a-shape-into-a-picture K-770 from16 to16; K:mazes K-272 from17 to17; K:feelings K-331 from18 to18; '
        + 'K:calm-down K-708 from19 to19; K:very-long-ago K-095 from20 to20; K:staying-friends K-074 from21 to21; K:very-long-ago K-095 from22 to22; K:feelings K-331 from23 to23; '
        + 'K:good-science-listeners K-827 from24 to24; K:kind-words K-709 from25 to25; K:solve-it-in-six-steps K-900 from26 to26; K:solve-a-toy-problem K-873 from27 to27; '
        + 'K:kind-words K-709 from28 to28; K:road-safety K-369 from29 to29; K:children-conference K-966 from30 to30; K:choosing-one-thing K-717 from31 to31; '
        + 'K:fair-for-everyone K-721 from32 to32; K:if-i-choose-this K-304 from33 to33; K:solve-a-toy-problem K-873 from34 to34; K:by-accident-or-on-purpose K-301 from35 to35; '
        + 'K:sharp-and-dangerous-things K-902 from36 to36; K:fair-for-everyone K-721 from37 to37; K:land-and-water K-980 from38 to38; K:solve-a-toy-problem K-873 from39 to39; '
        + 'K:emergency-112 K-970 from40 to40',
      closing: 'K:spot-the-difference K-398 from1 to1; K:pre-writing-strokes K-432 from2 to2; K:draw-shapes K-372 from3 to3; K:pre-writing-strokes K-422 from4 to4; '
        + 'K:spot-the-difference K-395 from5 to5 pg:k395$; K:pre-writing-strokes G1-431 from6 to6; K:spot-the-difference K-395 from7 to7 pg:k395-5$; '
        + 'K:pre-writing-strokes K-419 from8 to8; K:spot-the-difference K-399 from9 to9; K:turn-a-shape-into-a-picture K-770 from10 to10; K:arrow-code-paths K-958 from11 to11; '
        + 'P:lantern-patterns K-986 from12 to12; K:move-and-count K-088 from13 to13; K:pre-writing-strokes G1-433 from14 to14; K:mazes K-270 from15 to15; '
        + 'K:pre-writing-strokes K-421 from16 to16; P:bird-table-count K-150 from17 to17; K:pre-writing-strokes K-418 from18 to18; K:dot-to-dot-sequence K-285 from19 to19; '
        + 'K:pre-writing-strokes G1-433 from20 to20; P:how-many-are-we K-157 from21 to21; K:pre-writing-strokes K-428 from22 to22; K:how-to-draw K-401 from23 to23 pg:k401-11$; '
        + 'K:pre-writing-strokes K-427 from24 to24; K:how-to-draw K-396 from25 to25 pg:k396-19$; K:pre-writing-strokes G1-433 from26 to26; '
        + 'P:carnival-mask-mirror K-992 from27 to27; K:how-to-draw K-404 from28 to28 pg:k404-10$; K:pre-writing-strokes K-420 from29 to29; K:mazes K-405 from30 to30; '
        + 'K:feelings K-331 from31 to31; K:pre-writing-strokes K-426 from32 to32; K:how-to-draw K-403 from33 to33 pg:k403-10$; K:choosing-one-thing K-717 from34 to34; '
        + 'K:pre-writing-strokes K-427 from35 to35; K:neighborhood-map K-723 from36 to36; K:pre-writing-strokes K-420 from37 to37; K:transport-flying K-210 from38 to38; '
        + 'K:pre-writing-strokes K-423 from39 to39; K:kind-words K-709 from40 to40',
    },
    // (nl-units-world-1) groep 2: 18 weeks changed, see stage-p/nl/units-world-1/lay-k.js
    literacy: {
      morning: 'K:how-to-draw K-401 from1 to1 pg:k401-12$; K:pre-writing-strokes K-236 from2 to2 pg:k236-157$; K:how-to-draw K-396 from3 to3 pg:k396-20$;'
        + ' K:spot-the-difference K-397 from4 to4 pg:k397-17$; K:how-to-draw K-396 from5 to5 pg:k396-21$; K:spot-the-difference K-397 from6 to6 pg:k397-18$;'
        + ' K:draw-shapes K-372 from7 to7; P:lantern-patterns K-986 from8 to8; K:mazes K-271 from9 to9; P:my-coat-hook K-149 from10 to10;'
        + ' P:lantern-patterns K-986 from11 to11; K:how-to-draw K-402 from12 to12 pg:k402-11$; K:living-nonliving K-201 from13 to13; K:day-night K-208 from14 to14;'
        + ' K:weather-temperature K-211 from15 to15; K:turn-a-shape-into-a-picture K-770 from16 to16; K:day-night K-208 from17 to17; K:mazes K-406 from18 to18;'
        + ' K:weather-temperature K-211 from19 to19; K:mazes K-405 from20 to20; K:hygiene-habits K-380 from21 to21; K:how-to-draw K-402 from22 to22 pg:k402-12$;'
        + ' K:dot-to-dot-sequence K-294 from23 to23; K:animal-babies K-205 from24 to24; K:pre-writing-strokes K-418 from25 to25;'
        + ' K:how-to-draw K-396 from26 to26 pg:k396-22$; P:build-like-the-picture K-153 from27 to27; K:weather-temperature K-211 from28 to28;'
        + ' K:pre-writing-strokes K-420 from29 to29; K:healthy-food K-203 from30 to30; K:animal-groups-homes K-204 from31 to31;'
        + ' K:how-to-draw K-396 from32 to32 pg:k396-23$; K:mazes K-405 from33 to33; K:hygiene-habits K-380 from34 to34; K:dot-to-dot-sequence K-285 from35 to35;'
        + ' K:pre-writing-strokes K-428 from36 to36; K:animal-babies K-205 from37 to37; K:community-helpers K-213 from38 to38; K:wants-needs K-212 from39 to39;'
        + ' K:recycling K-366 from40 to40',
      phonics: 'K:listening-to-noises K-903 from5 to5; K:same-or-different-words K-914 from7 to7; K:make-the-sounds K-186 from9 to9; K:rhyme-and-beat-in-poems K-910 from11 to11;'
        + ' K:rhyme K-232 from12 to12; K:finish-the-rhyme K-187 from13 to13; K:picture-dictionary K-913 from15 to15; K:listening-to-noises K-903 from17 to17;'
        + ' K:long-and-short-words K-904 from18 to18; K:two-words-make-one K-915 from19 to19; K:how-many-words K-911 from20 to20; K:same-or-different-words K-914 from22 to22;'
        + ' K:beginning-sounds K-535 from24 to24; K:push-the-sounds K-916 from25 to25; K:onset-rime-blend K-908 from26 to26; K:syllable-blend-take-away-swap K-912 from28 to28;'
        + ' K:finish-the-rhyme K-187 from29 to29; K:spoken-written-words K-918 from30 to30; K:picture-dictionary K-913 from31 to31; K:rhyme-and-beat-in-poems K-910 from32 to32;'
        + ' K:long-and-short-words K-904 from33 to33; K:two-words-make-one K-915 from35 to35; K:beginning-sounds K-535 from37 to37; K:onset-rime-blend K-908 from39 to39',
      reading: 'P:carnival-word-cards K-993 from1 to1; K:teach-a-game K-086 from2 to2; K:talk-rules K-923 from3 to3; K:greet-ask-and-tell K-922 from4 to4;'
        + ' K:listen-to-an-explanation K-185 from5 to5; K:whole-body-listening K-924 from6 to6; P:carnival-word-cards K-993 from7 to7; K:left-to-right K-917 from8 to8;'
        + ' K:book-parts K-925 from9 to9; K:new-word-in-a-story K-926 from10 to10; K:predict-and-find-clues K-940 from11 to11; K:category-sort K-235 from13 to13;'
        + ' K:use-new-words-in-talk K-188 from14 to14; K:talk-rules K-923 from15 to15; K:two-meanings K-909 from16 to16; K:print-around-us K-905 from17 to17;'
        + ' K:new-word-in-a-story K-926 from20 to20; K:greet-ask-and-tell K-922 from21 to21; K:problem-and-solution K-942 from22 to22; K:real-or-made-up K-192 from23 to23;'
        + ' K:retell-beginning-middle-end K-941 from24 to24; K:compare-two-stories K-943 from25 to25; K:describe-and-say-more K-928 from26 to26; K:stay-on-topic K-194 from27 to27;'
        + ' K:watch-your-listeners K-195 from28 to28; K:types-of-texts K-938 from29 to29; K:predict-and-find-clues K-940 from30 to30; K:voice-that-fits K-930 from31 to31;'
        + ' K:ask-for-help K-932 from32 to32; K:why-we-talk K-196 from33 to33; K:say-it-right K-875 from34 to34; K:place-words K-199 from35 to35; K:act-out-verbs K-935 from36 to36;'
        + ' K:pictures-and-text K-946 from37 to37; K:numbered-steps-how-to K-947 from38 to38; K:class-research-plan K-950 from39 to39; K:choose-a-book-and-read K-951 from40 to40',
      writing: 'K:pre-writing-strokes K-422 from4 to4; K:pre-writing-strokes K-385 from6 to6; K:pre-writing-strokes K-423 from8 to8; K:pre-writing-strokes K-245 from10 to10;'
        + ' K:pre-writing-strokes K-421 from12 to12; K:pre-writing-strokes K-246 from14 to14; K:pre-writing-strokes K-386 from16 to16; K:make-a-list K-189 from18 to18;'
        + ' K:pre-writing-strokes K-432 from19 to19; K:my-own-message K-190 from21 to21; K:pre-writing-strokes K-424 from23 to23; K:pre-writing-strokes K-430 from27 to27;'
        + ' K:pre-writing-strokes K-431 from34 to34; K:listen-and-follow-directions K-933 from36 to36; K:pre-writing-strokes K-246 from38 to38;'
        + ' K:pre-writing-strokes K-248 from40 to40',
      logic: 'K:mazes K-406 from1 to1; K:spot-the-difference K-399 from2 to2; K:mazes K-407 from3 to3',
      closing: 'K:matrix-logic K-068 from1 to1; K:same-different-visual K-044 from2 to2; K:draw-shapes K-372 from3 to3; K:what-is-in-the-wrong-place K-140 from4 to4;'
        + ' K:move-and-count K-088 from5 to5; K:mazes K-405 from6 to6; K:how-to-draw K-404 from7 to7 pg:k404-11$; K:spot-the-difference K-395 from8 to8 pg:k395-6$;'
        + ' K:day-night K-208 from9 to9; K:how-to-draw K-403 from10 to10 pg:k403-11$; K:spot-the-difference K-397 from11 to11 pg:k397-19$;'
        + ' P:build-like-the-picture K-153 from12 to12; P:flower-wreath-pattern K-147 from13 to13; K:how-to-draw K-396 from14 to14 pg:k396-24$;'
        + ' K:five-senses K-355 from15 to15; K:spot-the-difference K-395 from16 to16 pg:k395-7$; K:draw-shapes K-372 from17 to17;'
        + ' K:living-nonliving K-201 from18 to18; K:how-to-draw K-396 from19 to19 pg:k396-25$; K:dot-to-dot-sequence K-285 from20 to20;'
        + ' K:pre-writing-strokes K-424 from21 to21; K:five-senses K-355 from22 to22; K:hygiene-habits K-380 from23 to23; K:healthy-food K-203 from24 to24;'
        + ' K:animal-groups-homes K-204 from25 to25; K:spot-the-difference K-399 from26 to26; P:flower-wreath-pattern K-147 from27 to27;'
        + ' P:carnival-mask-mirror K-992 from28 to28; K:spot-the-difference K-395 from29 to29 pg:k395-8$; K:dot-to-dot-sequence K-294 from30 to30;'
        + ' K:pre-writing-strokes K-422 from31 to31; K:healthy-food K-203 from32 to32; K:natural-made K-214 from33 to33; K:arrow-code-paths K-958 from34 to34;'
        + ' K:weather-temperature K-211 from35 to35; K:wants-needs K-212 from36 to36; K:natural-made K-214 from37 to37; K:transport-flying K-206 from38 to38;'
        + ' K:how-to-draw K-404 from39 to39 pg:k404-12$; K:transport-flying K-210 from40 to40',
    },
    math: {
      morning: 'K:shadow-closure K-057 from2 to2; K:same-different-visual K-039; K:same-different-visual K-044; K:subitize K-018 from5; K:subitize K-017 from5; K:count-how-many K-002 from4;'
        + 'K:numeral-formation K-251 from16; K:numeral-formation K-249 from16; K:numeral-formation K-250 from16; K:numeral-formation K-237 from16; K:compare-size-extremes K-032 from8;'
        + 'K:compare-size-extremes K-035 from8; K:compare-size-extremes K-037 from8; K:compare-size-extremes K-040 from8; K:count-forward-missing K-019 from20; K:dot-to-dot-sequence K-294 from20;'
        + 'K:same-different-visual K-080; K:compare-groups K-606 from33; K:count-how-many K-006 from5; K:numeral-formation K-252 from17; K:numeral-formation K-467 from17;'
        + 'K:before-after-back K-308 from22; K:compare-groups K-008 from10; K:compare-groups K-009 from10; K:same-different-visual K-062; K:shadow-closure K-069 from3;'
        + 'K:shadow-closure K-057 from3; K:same-different-visual K-058',
      math: 'K:grid-copy K-286 to1; P:flower-wreath-pattern K-147 from3 to3; K:count-how-many K-002 from4; K:count-how-many K-004 from5; K:count-how-many K-006 from5; K:count-how-many K-007 from4; K:count-how-many K-024 from32;'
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
      logic: 'K:matrix-logic K-068 to1; K:what-is-missing K-768 from2 to2; K:matrix-logic K-068 from3; K:shadow-closure K-069 from3; K:shadow-closure K-057 from3; K:same-different-visual K-058; K:same-different-visual K-062;'
        + 'K:same-different-visual K-078; K:grid-copy K-286 from4; K:category-odd-one-out K-043 from13',
      closing: 'K:mazes K-405; K:mazes K-406; K:mazes K-407; K:mazes K-413; K:mazes K-408;'
        + 'K:spot-the-difference K-061; K:spot-the-difference K-398; K:spot-the-difference K-399; K:shadow-closure K-057 from5; K:same-different-visual K-062;'
        + 'K:same-different-visual K-058; K:dot-to-dot-sequence K-285 from33;  K:patterns K-077 from24; K:patterns K-050 from24;'
        + 'K:patterns K-052 from24; K:colour-by-number K-266 from17; K:mazes K-411 from33; K:mazes K-242; K:spot-the-difference K-400;'
        + 'K:grid-copy K-286 from4; K:shadow-closure K-069 from5; K:grid-copy K-502; K:dot-to-dot-sequence K-295 from33; K:classify-count-kinds K-060 from26;'
        + 'K:scene-search K-070 from3; 1:patterns-missing G1-155 from24',
    },
  },
};
// (nl-sub-exit, 2026-12-23) appended to scripts/sub-plans/lists/nl-weeks-pools.js: a week whose worksheet a lesson hands out already (often as its exit sheet) and whose type has no other copy takes one of these
{ const at = (g, s, k, w, point, type, pin) => { const P = module.exports[g][s]; P[k] = (P[k] ? P[k].replace(/;?\s*$/, '') + '; ' : '') + point + ' ' + type + ' from' + w + ' to' + w + (pin ? ' pg:' + pin : ''); };
  const not = (g, s, k, w, type) => { const P = module.exports[g][s]; P[k] = P[k].split(';').map((x) => x.trim()).filter((x) => !(x.split(/\s+/)[1] === type && x.includes('from' + w + ' to' + w))).join('; '); };
  at('K', 'math', 'math', 2, 'K:pre-writing-strokes', 'K-430'); at('K', 'math', 'math', 3, 'K:animal-groups-homes', 'K-209'); at('K', 'math', 'math', 4, 'K:pre-writing-strokes', 'K-432');
  at('K', 'math', 'math', 6, 'K:pre-writing-strokes', 'K-427'); at('K', 'math', 'math', 7, 'K:animal-groups-homes', 'K-209'); at('K', 'math', 'numbers', 15, '1:measure-length-units', 'G1-139');
  at('K', 'math', 'numbers', 22, 'K:dot-to-dot-sequence', 'K-285'); at('K', 'math', 'numbers', 24, 'K:dot-to-dot-sequence', 'K-295'); at('K', 'math', 'closing', 31, 'K:grid-copy', 'K-300'); at('K', 'math', 'closing', 40, 'K:grid-copy', 'K-299');
  at('K', 'math', 'numbers', 31, '1:picture-graphs-sort-count', 'G1-142'); at('K', 'math', 'morning', 40, 'K:ordinal-position', 'K-336');
  not(1, 'literacy', 'reading', 1, 'K-043'); not(1, 'literacy', 'reading', 5, 'K-043'); not(1, 'literacy', 'reading', 7, 'K-351'); for (const [w, t] of [[3, 'K-379'], [10, 'K-379'], [8, 'K-235'], [16, 'K-235']]) not(1, 'literacy', 'reading', w, t);
  at(1, 'literacy', 'reading', 1, 'K:category-sort', 'K-235', 'k235-3$'); at(1, 'literacy', 'reading', 3, 'K:story-sequencing', 'K-379', 'k379-6$'); at(1, 'literacy', 'reading', 5, 'K:articles', 'K-288'); at(1, 'literacy', 'reading', 7, 'K:articles', 'K-288');
  at(1, 'literacy', 'reading', 8, 'K:category-sort', 'K-235', 'k235-5$'); at(1, 'literacy', 'reading', 10, 'K:articles', 'K-288'); at(1, 'literacy', 'reading', 16, 'K:articles', 'K-288');
  at(1, 'literacy', 'morning', 11, 'K:count-syllables', 'K-233'); at(1, 'literacy', 'morning', 14, 'K:beginning-sounds', 'K-228'); at(1, 'literacy', 'closing', 18, 'K:mazes', 'K-406');
  at(1, 'literacy', 'morning', 29, '1:rhyming', 'G1-309'); at(1, 'literacy', 'morning', 39, '1:rhyming', 'G1-345'); at(1, 'literacy', 'closing', 7, 'K:mazes', 'K-406'); at(1, 'literacy', 'closing', 12, 'K:mazes', 'K-406');
  at(2, 'literacy', 'morning', 7, '1:rhyming', 'G1-309'); at(2, 'literacy', 'morning', 28, '1:syllables-split', 'G1-327'); at(2, 'literacy', 'morning', 35, '1:rhyming', 'G1-345'); at(2, 'literacy', 'morning', 36, '1:syllables-split', 'G1-327'); at(2, 'literacy', 'morning', 37, '1:opposites', 'G1-307');
  at(1, 'literacy', 'phonics', 8, 'K:beginning-sounds', 'K-535'); at(1, 'literacy', 'phonics', 10, 'K:beginning-sounds', 'K-535'); at(3, 'literacy', 'writing', 2, '2:sentence-boundaries', 'G2-307');
  at(2, 'literacy', 'morning', 23, '1:rhyming', 'G1-346');
  for (const w of [5, 15, 33]) at(2, 'literacy', 'closing', w, 'K:grid-copy', 'K-502');
}
