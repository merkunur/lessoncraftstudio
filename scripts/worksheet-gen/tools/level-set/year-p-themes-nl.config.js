/** Level Set config: Year pages, Dutch peuters and groep 1 (3 to 5 years), the theme year, batch nl-themes-p (Daily Teaching
 *  System), 2026-12-23. PDF only: glue stick, crayon, real blocks, songs and things from the yard; the adult reads aloud. 25 types
 *  of other languages with their own Dutch page (types/_shared/native/nl.themes-p.js). Themeless: a copy = a seed; copies 1 and 2, 3 and 4
 *  of a level are planned together (other answer places). Every Dutch face is NEW (noPublished). Noindex. */
'use strict';
const { PAGES } = require('../../types/_shared/native/_nl-themes-p-pages.js');
const IDS = Object.keys(PAGES);
module.exports = {
  prefix: 'yqo',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pairs are kept apart by the pages themselves (qa/verify-nl-themes-p.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-23: Year pages, Dutch peuters and groep 1, the theme year (3 to 5 years). 25 page types in Dutch, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'nl' && IDS.includes(id),
};
