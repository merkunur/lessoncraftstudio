/** Level Set config of batch it-mat-2 (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian matematica, classe seconda, first half: 29 page types, three levels each, five copies, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G2-168 G1-440 G2-635 G1-923 G2-489 G2-961 G2-963 G2-964 G2-967 G2-940 G2-971 G2-973 G2-145 G2-146 G2-637 G2-632 G2-160 G2-633 G2-162 G2-163 G2-631 G2-970 G2-962 G2-167 G2-943 G2-002 G2-214 G2-215 G2-280'.split(' ');
module.exports = {
  prefix: 'yum',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-mat-2.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian matematica, classe seconda, first half: 29 page types, three levels each, five copies, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
