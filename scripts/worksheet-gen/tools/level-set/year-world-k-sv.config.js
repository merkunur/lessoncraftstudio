/** Level Set config: Year pages, Swedish förskoleklass, batch sv-world-k (Daily Teaching System), 2026-12-22. PDF only.
 *  48 types of other languages with their own Swedish page (types/_shared/native/sv.world-k.js) and nine new Swedish types
 *  (K-097 to K-105): NO, teknik, SO and idrott. Themeless: a copy = a seed; copies 1 and 2, 3 and 4 of a level are planned
 *  together (other rows, other answer places). Every Swedish face is NEW (noPublished). Noindex. */
'use strict';
const { NATIVE, NEW } = require('../../types/_shared/native/_sv-world-k-pages.js');
const IDS = Object.keys({ ...NATIVE, ...NEW });
module.exports = {
  prefix: 'yfy',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pairs are kept apart by the pages themselves (qa/verify-sv-world-k.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-22: Year pages, Swedish förskoleklass (NO, teknik, SO, idrott). 57 page types in Swedish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'sv' && IDS.includes(id),
};
