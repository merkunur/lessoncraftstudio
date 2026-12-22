/** Level Set config: Year pages, Swedish förskola (3 to 5 years), the theme year, batch sv-p-pages (Daily Teaching System), 2026-12-22.
 *  PDF only: glue stick, crayon, real blocks, songs and things from the yard; the adult reads aloud. 29 types of other languages with
 *  their own Swedish page (types/_shared/native/sv.p-themes.js) and 19 new Swedish types (K-141 to K-159). Themeless: a copy = a seed;
 *  copies 1 and 2, 3 and 4 of a level are planned together (other answer places). Every Swedish face is NEW (noPublished). Noindex. */
'use strict';
const { NATIVE, NEW } = require('../../types/_shared/native/_sv-p-themes-pages.js');
const IDS = Object.keys({ ...NATIVE, ...NEW });
module.exports = {
  prefix: 'yhe',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pairs are kept apart by the pages themselves (qa/verify-sv-p-pages.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-22: Year pages, Swedish förskola, the theme year (3 to 5 years). 48 page types in Swedish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'sv' && IDS.includes(id),
};
