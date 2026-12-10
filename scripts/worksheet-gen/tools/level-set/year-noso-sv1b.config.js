/** Level Set config: Year pages, Swedish NO and SO batch NOSO-1, second part (Daily Teaching System), 2026-12-10. PDF only.
 *  The 12 Swedish förskoleklass, åk 1 and åk 3 NO/SO page types that waited for drawings (art batch 1, 46 drawings
 *  installed 2026-12-10): G1-769 mushrooms, G1-772 animal tracks, G1-775 Advent, Lucia and Christmas, G1-776 the
 *  Christmas story, and the Swedish pages of G1-754 trees, G1-758 be seen in the dark, G1-764 trees by leaves and fruits,
 *  G1-765 spring flowers, G3-710 festivals, G3-719 ice, water and steam, G3-728 my body belongs to me, G3-736 inventions.
 *  Their text had the same native review as the first part (year-noso-sv1.config.js); the drawings were judged beside the
 *  library at full size and at print size. Themeless: a copy = a seed. Every Swedish face is NEW (noPublished). Noindex. */
'use strict';
const IDS = ['G1-754', 'G1-758', 'G1-764', 'G1-765', 'G1-769', 'G1-772', 'G1-775', 'G1-776', 'G3-710', 'G3-719', 'G3-728', 'G3-736'];
const LOC = Object.fromEntries(IDS.map((id) => [id, 'sv']));
module.exports = {
  prefix: 'yft',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-10: Year pages, Swedish NO and SO NOSO-1 (second part). Åk 1 and åk 3 NO/SO page types with new drawings (mushrooms, animal tracks, Advent and Lucia, the Christmas story, trees, be seen in the dark, spring flowers, festivals, ice and steam, my body, inventions) in Swedish, three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
