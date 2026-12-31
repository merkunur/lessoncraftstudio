/** Level Set config of batch it-temi-1 (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian scuola dell'infanzia, 3 e 4 anni, temi da settembre a gennaio: 38 page types, three levels each, five copies, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'K-149 K-140 K-770 K-130 K-082 K-984 K-145 K-998 K-164 K-985 K-989 K-688 K-099 K-003 K-089 K-103 K-969 K-305 K-106 K-997 K-085 K-189 K-987 K-155 K-190 K-144 K-613 K-976 K-128 K-990 K-101 K-934 K-131 K-991 K-945 K-150 K-215 K-797'.split(' ');
module.exports = {
  prefix: 'yuf',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-temi-1.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian scuola dell'infanzia, 3 e 4 anni, temi da settembre a gennaio: 38 page types, three levels each, five copies, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
