/** Level Set config: Year pages, Swedish NO and SO batch NOSO-2 (Daily Teaching System), 2026-12-21. PDF only.
 *  The Swedish åk 2 NO/SO page types: 14 new Swedish types (G2-742 species hunt, G2-743 small
 *  animals in the grass, G2-744 evaporation diary, G2-745 filter water, G2-747 the majority decides, G2-748 equal worth,
 *  G2-749 Sweden and the Nordic countries, G2-753 natural and cultural landscape) and the Swedish pages of 19 German/English
 *  types made Swedish (noso-sv-2.js, noso-sv-2-swedish.js). One Swedish lågstadielärare read them (REVIEW-NOSO2-sv.tsv,
 *  every finding applied at the source; the drawings of art batches 2a and 2b, 2026-12-21).
 *  Themeless: a copy = a seed. Every Swedish face is NEW (noPublished). Noindex. */
'use strict';
const IDS = ['G2-742', 'G2-743', 'G2-744', 'G2-745', 'G2-746', 'G2-747', 'G2-748', 'G2-749', 'G2-750', 'G2-751', 'G2-752', 'G2-753', 'G2-754', 'G2-755', 'G3-712',
  'G2-698', 'G2-682', 'G2-691', 'G2-689', 'G3-726', 'G3-722', 'G2-701', 'G1-670', 'G1-668', 'G3-718', 'G3-585', 'G1-630',
  'G1-626', 'G2-601', 'G2-600', 'G2-618', 'G2-625', 'G1-667'];
const LOC = Object.fromEntries(IDS.map((id) => [id, 'sv']));
module.exports = {
  prefix: 'yfu',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-21: Year pages, Swedish NO and SO NOSO-2. Åk 2 NO/SO page types (a species hunt, small animals, evaporation, filtering water, voting, equal worth, the Nordic map, landscapes, food chains, air, dissolving, shadows, the eye and the ear, magnets, vehicles, prices, saving, where food comes from, light, sound, pollination, seeds, places that change, an old photograph, jobs) in Swedish, three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
