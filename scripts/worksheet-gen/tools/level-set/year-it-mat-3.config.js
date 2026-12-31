/** Level Set config of batch it-mat-3 (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian matematica, classe terza: 52 page types, three levels each, five copies, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G3-282 G3-283 G2-398 G2-399 G3-633 G3-291 G3-292 G3-635 G3-636 G3-989 G3-910 G3-990 G3-637 G3-297 G3-170 G3-172 G3-173 G3-175 G2-165 G3-299 G2-166 G3-994 G3-179 G3-638 G3-176 G3-639 G3-294 G3-295 G3-180 G3-475 G3-850 G3-196 G3-195 G3-640 G3-181 G3-641 G3-280 G3-908 G3-183 G3-632 G3-288 G3-646 G3-998 G3-210 G3-197 G3-471 G3-472 G3-006 G3-007 G3-290 G3-008 G3-254'.split(' ');
module.exports = {
  prefix: 'yun',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-mat-3.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian matematica, classe terza: 52 page types, three levels each, five copies, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
