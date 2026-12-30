/** Level Set config of batch pt-trial (Daily Teaching System), written by stage-p/tools-pages/pk.js. Year pages, Brazilian 1º ano, unit pt1-mat-medidas (tira de papel, palmos, balança, capacidade): 4 page types of other languages with their own Portuguese page, three levels each, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'K-164 G1-675 G1-911 K-885'.split(' ');
module.exports = {
  prefix: 'ywn',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-pt-trial.js)
  seeds: 60,
  allowFewer: true,
  note: "Year pages, Brazilian 1º ano, unit pt1-mat-medidas (tira de papel, palmos, balança, capacidade): 4 page types of other languages with their own Portuguese page, three levels each, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'pt' && IDS.includes(id),
};
