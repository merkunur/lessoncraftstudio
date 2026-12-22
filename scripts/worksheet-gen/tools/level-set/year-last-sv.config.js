/** Level Set config: Year pages, Swedish årskurs 2 and 3, batch sv-units-last (Daily Teaching System), 2026-12-22. PDF only.
 *  Seven new Swedish types in bild (G2-037 to G2-039, G3-009 to G3-012). Themeless: a copy = a seed; copies 1 and 2, 3 and 4 of a level are planned
 *  together (other rows, other answer places). Every Swedish face is NEW (noPublished). Noindex. */
'use strict';
const { NEW } = require('../../types/_shared/native/_sv-last-pages.js');
const IDS = Object.keys(NEW);
module.exports = {
  prefix: 'yqm',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pairs are kept apart by the pages themselves (qa/verify-sv-last.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-22: Year pages, Swedish årskurs 2 and 3 (bild). 7 page types in Swedish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'sv' && IDS.includes(id),
};
