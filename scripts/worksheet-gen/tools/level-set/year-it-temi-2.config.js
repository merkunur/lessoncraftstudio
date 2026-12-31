/** Level Set config of batch it-temi-2 (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian scuola dell'infanzia, 3 e 4 anni, temi da febbraio a giugno: 41 page types, three levels each, five copies, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'K-993 K-992 K-192 K-054 K-193 K-931 K-872 K-219 K-936 K-855 K-801 K-994 K-995 K-771 K-188 K-147 K-185 K-727 K-949 K-743 K-772 K-913 K-108 K-071 K-804 K-105 K-779 K-802 K-852 K-134 K-700 K-041 K-790 K-098 K-795 K-159 K-704 K-092 K-183 K-799 K-798'.split(' ');
module.exports = {
  prefix: 'yuk',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-temi-2.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian scuola dell'infanzia, 3 e 4 anni, temi da febbraio a giugno: 41 page types, three levels each, five copies, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
