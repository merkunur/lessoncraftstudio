/** Level Set config: Year pages, Danish 2. and 3. klasse, batch da-math-4 (Daily Teaching System), 2026-12-29. PDF only.
 *  Ten types that only the worksheet makers printed in Danish, now with their own Danish pages (types/_shared/native/da.math-4.js); G1-540 and G1-542
 *  are thinking, 1. klasse. In the order of the year (frontend/content/units/lists/da-math-2.json, da-math-3.json, da-thinking.json).
 *  Themeless: a copy = a seed; five copies of a level differ (qa/verify-da-math-4.js). Every Danish face is NEW. Noindex. */
'use strict';
const IDS = ('G1-440 G1-483 G2-402 G2-403 G2-399 G2-398 G3-475 G2-478 G1-540 G1-542').split(' ');
module.exports = {
  prefix: 'ytn',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-da-math-4.js)
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-29: Year pages, Danish 2. and 3. klasse (matematik), and the secret code of 1. klasse (thinking). 10 page types in Danish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'da' && IDS.includes(id),
};
