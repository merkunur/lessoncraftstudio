/** Level Set config: Year pages, Swedish förskoleklass: two pages the makers already print in Swedish (rhyme memory,
 *  same first sound) as their first published Swedish pages (Daily Teaching System), 2026-12-22.
 *  PDF only, themeless, noindex; units sv-f-sv-* and sv-f-ma-* link them. */
'use strict';
const IDS = ['K-535', 'K-537'];   // K-613 and G1-539 get a Swedish page of their own (yhd)
module.exports = {
  prefix: 'yhc',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-22: Year pages, Swedish förskoleklass: rhyme memory, first sounds. Three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'sv' && IDS.includes(id),
};
