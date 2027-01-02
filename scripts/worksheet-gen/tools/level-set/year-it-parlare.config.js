/** Level Set config of batch it-parlare (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian scuola dell'infanzia, 5 anni, «Parlo, ascolto, dico la mia»: 6 page types, three levels each, five copies, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'K-196 K-194 K-929 K-197 K-832 K-174'.split(' ');
module.exports = {
  prefix: 'yur',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-parlare.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian scuola dell'infanzia, 5 anni, «Parlo, ascolto, dico la mia»: 6 page types, three levels each, five copies, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
