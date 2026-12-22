/** Level Set config: Year pages, Swedish förskoleklass, batch sv-lit-k (Daily Teaching System), 2026-12-22. PDF only.
 *  27 types of other languages with their own Swedish page (types/_shared/native/sv.lit-k.js) and eight new Swedish types
 *  (K-081 to K-088). Reviewed (stage-p/sv/lit-k/REVIEW.tsv), every finding applied at the source. Themeless: a copy = a seed;
 *  copies 1 and 2, 3 and 4 … of a level share no row. Every Swedish face is NEW (noPublished). Noindex. */
'use strict';
const { NATIVE, NEW } = require('../../types/_shared/native/_sv-lit-k-pages.js');
const IDS = Object.keys({ ...NATIVE, ...NEW });
module.exports = {
  prefix: 'yfw',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pairs are kept apart by the pages themselves (qa/verify-sv-lit-k.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-22: Year pages, Swedish förskoleklass (svenska, tal, bild, musik, lek). 35 page types in Swedish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'sv' && IDS.includes(id),
};
