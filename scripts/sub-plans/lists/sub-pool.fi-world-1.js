/** Sijaistunnit, ympäristöoppi and yhteiskunta 1. luokka (fi-units-world-1, 2026-12-26): the worksheet types of each phase, placed into
 *  lists/fi-weeks-pools.js as [1].science and [1].social. A page of a point of 1. luokka comes only after its unit (the engine refuses it
 *  before); from<n>/to<n> only where the time of year says more. The first weeks repeat esiopetus.
 *  Left out on purpose, they stay with the class teacher: walks, water, ice, tasting, building and growing (G1-011 162-as-diary 399 626 628 629 630 642
 *  770 777 778 953 972 975), the body's limits, being home alone, medicine, the net and bullying, feelings, allergies (every page of the
 *  unit turvataidot, G1-835 836 950 954 834), the child's own family, life and rights (G1-387 657 756 846 043 837 773), and every page of
 *  katsomusaineet and the feasts of the religions (G1-023 024 046 775 776 978 979 980 983 984, G2-910). */
'use strict';
const own = (s) => s.trim().split(/\s*;\s*/).filter(Boolean).join('; ');
const K_SCI = own(`K:five-senses K-355 to14; K:animal-groups-homes K-204 to14; K:animal-groups-homes K-209 to16; K:animal-babies K-205 to18; K:living-nonliving K-201 to20;
  K:weather-temperature K-211 to22; K:natural-made K-214 to20; K:recycling K-357 to26; K:recycling K-366 to30; K:fruit-vegetable K-202 to16; K:human-body K-354 to16; K:day-night K-208 to22;
  K:autumn-finds-sort K-745 from2 to10; K:seasons K-207 from3; K:seasons K-322 from6`);
const S = own(`1:tree-parts G1-754; 1:tree-leaves-fruits G1-764 to14; 1:conifers G1-951; 1:mushrooms-look-never-taste G1-769 to12; 1:migrating-birds G1-952 to14; K:seasons G1-753 from5 to22;
  1:body-parts G1-356; 1:joints-and-bones G1-065; 1:five-senses G1-357; 1:five-senses G1-358; 1:healthy-habits G1-404; 1:food-groups G1-207; 1:animal-products G1-751;
  1:day-night-sky G1-636 to26; 1:daylight-hours G1-637; 1:weather G1-363; 1:dress-in-layers G1-042 to27; 1:winter-birds G1-957 to28; 1:animal-tracks G1-772 to28; 1:weather-through-the-seasons G1-162;
  1:sort-by-property G1-898; 1:materials-recycling G1-364; 1:deposit-return G1-012; 1:hinge-lock-zipper G1-013; 1:sink-float G1-204; 1:puddle-to-ocean G1-899;
  1:like-parents G1-640; 1:farm-animal-families G1-014; 1:pet-care G1-761; 1:dog-cat-body-language G1-768; 1:habitats-needs G1-202; 1:habitats-needs G1-206; 1:animal-classes-coverings G1-201; 1:animal-classes-coverings G1-205;
  1:spring-flowers G1-765; 1:plant-parts G1-376; 1:sow-and-plant G1-955; 1:life-cycles G1-377`);
const K_SOC = own(`K:transport-flying K-210 to18; K:transport-flying K-206 to16; K:birds-eye-view K-377 to30; K:town-and-country K-777; K:fair-for-everyone K-721 to24; K:long-ago-today K-716 to30;
  K:wants-needs K-212; K:community-helpers K-213; K:road-safety K-369; K:road-safety K-373 to20`);
const H = own(`1:where-in-the-classroom G1-852; 1:rules-in-places G1-653; 1:good-citizen G1-654; 1:everyone-can G1-021; K:road-safety G1-767; 1:be-seen-in-the-dark G1-758 from5 to24;
  1:map-key G1-379; 1:map-key G1-528; 1:map-key G1-529; 1:caring-for-places G1-661; 1:home-hundred-years-ago G1-022; 1:school-play-long-ago G1-658; 1:family-generations G1-385; 1:family-generations G1-386;
  1:festivals-of-the-year G1-766; 1:independence-day-finland G1-044 from13 to16; 1:flag-and-national-symbols G1-028; 1:laskiainen-shrovetide G1-047 from22 to26; 1:valborg-to-midsummer G1-026 from33;
  1:fact-or-fiction G1-757; 1:media-in-my-day G1-958; 1:saving-goal G1-668; 1:prices-market G1-670; 1:goods-services-near-far G1-666; 1:many-jobs-one-good G1-855; K:community-helpers G2-687`);
// sheets of the other subjects with a new drawing or new words every time: they open and close the lesson of yhteiskunta
const ANY = own(`K:ordinal-position K-320; K:rhyme K-352; 1:opposites G1-307 from6; 1:opposites G1-336 from8; 1:days-months-seasons G1-321 from8; 1:read-and-follow G1-338 from8; 1:read-and-follow G1-242 from14; 1:question-words G1-373 from14;
  1:cloze G1-367 from16; 1:time-read G1-148 from16; 1:bar-graphs G1-143 from20; 1:picture-graphs-sort-count G1-141 from12; 1:picture-graphs-sort-count G1-146 from10; 1:read-and-follow G1-308 from20; 1:coins G1-228 from24; 1:shape-attributes G1-383 from20; K:compare-groups K-606 to12`);
// a calm last sheet
const DRAW = own(`1:find-the-differences G1-414; K:spot-the-difference K-399; K:shadow-closure K-069; K:mazes K-409; K:mazes K-413; K:mazes K-410; K:mazes K-411 from8; 1:picture-sudoku G1-158 from6; 1:find-the-differences G1-415 from10; K:shadow-closure K-057; K:matrix-logic K-068;
  K:pre-writing-strokes K-385 to16; K:pre-writing-strokes K-247; K:pre-writing-strokes K-246; K:pre-writing-strokes K-430; K:pre-writing-strokes G1-433 to14; K:dot-to-dot-sequence K-294; K:dot-to-dot-sequence K-285 from5; K:dot-to-dot-sequence K-295 from8; K:dot-to-dot-sequence K-296 from14;
  1:skip-counting G1-285 from22; 1:count-on-back-hops G1-294 from14; 1:read-and-follow G1-242 from14; 1:read-and-follow G1-409 from16; 1:read-and-follow G1-411 from18; 1:read-and-follow G1-410 from20; 1:read-and-follow G1-252 from20; K:draw-shapes K-372; 1:read-and-follow G1-342 from20; 1:story-sequencing G1-400 from22; 1:shape-attributes G1-383 from26; 1:find-the-differences G1-412; 1:find-the-differences G1-413 from8; 1:mazes G1-423; 1:mazes G1-420; 1:mazes G1-424; 1:mazes G1-421 from12; 1:mazes G1-425 from14; 1:mazes G1-422 from16; K:spot-the-difference K-398; K:grid-copy K-502 from10; K:pre-writing-strokes G1-431; K:pre-writing-strokes G1-429; K:alphabet-order K-309 from20; K:ordinal-position K-320 from3; K:word-sentence-tracing K-289 from6; K:compare-groups K-606 from9`);
const READ = /G1-(764|951|952|753|769|751|207|363|042|957|637|162|012|013|640|014|761|768|765|955|653|654|021|767|758|766|044|028|047|026|757|958|666|855|658)\b|G2-687/, WRITE = /G1-(356|376|377|065|754|899|379|529|385|386|022|668)\b|K-354/;
const by = (s, f) => s.split('; ').filter(f).join('; ');
const second = (s) => ({ reading: by(s, (x) => READ.test(x)), writing: by(s, (x) => WRITE.test(x)), logic: by(s, (x) => !READ.test(x) && !WRITE.test(x)) });
// the opening sheet is one the class has known for a while, so the main sheet gets the newest one
const later = (s) => s.split('; ').map((x) => (/ from\d+/.test(x) ? x.replace(/ from(\d+)/, (m, n) => ' from' + (+n + 3)) : x)).filter((x) => +(/from(\d+)/.exec(x) || [0, 0])[1] < 38 && !(+(/to(\d+)/.exec(x) || [0, 99])[1] < +(/from(\d+)/.exec(x) || [0, 0])[1])).join('; ');
module.exports = {
  science: { morning: K_SCI + '; ' + later(S), science: S + '; ' + K_SCI, ...second(S + '; ' + K_SCI), closing: DRAW },
  social: { morning: ANY + '; ' + K_SOC, social: H + '; ' + K_SOC, ...second(H + '; ' + K_SOC), closing: DRAW },
};
