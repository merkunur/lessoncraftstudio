/** Level Set config: Year pages, Danish 2. and 3. klasse, batch da-math-23 (Daily Teaching System), 2026-12-28. PDF only.
 *  45 types of other languages with their own Danish page (types/_shared/native/da.math-23.js) and four new Danish types: G2-201 (number dictation),
 *  G2-200 (50 øre), G3-245 (calculator), G3-244 (growing figures), in the order of the year (frontend/content/units/lists/da-math-2.json, da-math-3.json,
 *  da-thinking.json).
 *  Themeless: a copy = a seed; five copies of a level differ (qa/verify-da-math-23.js). Every Danish face is NEW. Noindex. */
'use strict';
const IDS = ('G2-201 G2-635 G2-967 G2-964 G2-940 G2-971 G2-633 G2-637 G2-632 G2-147 G2-631 G2-200 G2-962 G2-167 G3-282 G3-283 '
  + 'G3-633 G3-649 G3-291 G3-292 G3-245 G3-990 G3-297 G3-632 G3-183 G3-288 G3-850 G3-196 G2-841 G3-195 G3-640 G3-181 '
  + 'G3-641 G3-638 G3-176 G3-639 G3-294 G3-180 G2-963 G3-244 G3-636 G3-008 G2-943 G2-002 G2-961 G3-006 G3-646 G3-007 '
  + 'G3-290').split(' ');
module.exports = {
  prefix: 'ytk',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-da-math-23.js)
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-28: Year pages, Danish 2. and 3. klasse (matematik), with the thinking pages of these years. 49 page types in Danish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'da' && IDS.includes(id),
};
