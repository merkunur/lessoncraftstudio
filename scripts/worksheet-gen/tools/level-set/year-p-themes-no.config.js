/** Level Set config: Year pages, Norwegian barnehage, the youngest (3 to 5 years), the theme year, batch no-themes-p (Daily Teaching
 *  System), 2026-12-23. PDF only: glue stick, crayon, real blocks, songs and things from the yard; the adult reads aloud. 37 types
 *  of other languages with their own Norwegian page (types/_shared/native/no.themes-p.js). Themeless: a copy = a seed; copies 1 and 2, 3 and 4
 *  of a level are planned together (other answer places). Every Norwegian face is NEW (noPublished). Noindex. */
'use strict';
const { PAGES } = require('../../types/_shared/native/_no-themes-p-pages.js');
const IDS = Object.keys(PAGES);
module.exports = {
  prefix: 'yqp',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pairs are kept apart by the pages themselves (qa/verify-no-themes-p.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-23: Year pages, Norwegian barnehage, the theme year (3 to 5 years). 37 page types in Norwegian, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'no' && IDS.includes(id),
};
