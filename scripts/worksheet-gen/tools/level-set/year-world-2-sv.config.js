/** Level Set config: Year pages, Swedish årskurs 2, batch sv-world-2 (Daily Teaching System), 2026-12-22. PDF only.
 *  36 types of other languages with their own Swedish page (types/_shared/native/sv.world-2.js) and 20 new Swedish types
 *  (G2-016 to G2-035): NO, teknik, SO and idrott. Themeless: a copy = a seed; copies 1 and 2, 3 and 4 of a level are planned
 *  together (other rows, other answer places). Every Swedish face is NEW (noPublished). Noindex. */
'use strict';
const { NATIVE, NEW } = require('../../types/_shared/native/_sv-world-2-pages.js');
const IDS = Object.keys({ ...NATIVE, ...NEW });
module.exports = {
  prefix: 'yha',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pairs are kept apart by the pages themselves (qa/verify-sv-world-2.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-22: Year pages, Swedish årskurs 2 (NO, teknik, SO, idrott). 56 page types in Swedish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'sv' && IDS.includes(id),
};
