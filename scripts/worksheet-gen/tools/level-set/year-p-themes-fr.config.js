/** Level Set config: Year pages, French maternelle, petite and moyenne section (3 to 5 years), the theme year, batch fr-units-p (Daily
 *  Teaching System), 2026-12-22. PDF only: glue stick, crayon, real blocks, songs and things from the yard; the adult reads aloud. 31 types
 *  of other languages with their own French page (types/_shared/native/fr.units-p.js). Themeless: a copy = a seed; copies 1 and 2, 3 and 4
 *  of a level are planned together (other answer places). Every French face is NEW (noPublished). Noindex. */
'use strict';
const { PAGES } = require('../../types/_shared/native/_fr-units-p-pages.js');
const IDS = Object.keys(PAGES);
module.exports = {
  prefix: 'yqn',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pairs are kept apart by the pages themselves (qa/verify-fr-units-p.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-22: Year pages, French petite and moyenne section, the theme year (3 to 5 years). 31 page types in French, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'fr' && IDS.includes(id),
};
