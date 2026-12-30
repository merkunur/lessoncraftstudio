/** Level Set config of batch es-trial (Daily Teaching System), written by stage-p/tools-pages/pk.js. Year pages, Mexican primer grado, unit es1-mat-medir (listón, cuartas, clips y frijoles, brazos, balanza): 5 page types, three levels each, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'K-164 G1-675 G1-676 K-165 G1-911'.split(' ');
module.exports = {
  prefix: 'yvq',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-es-trial.js)
  seeds: 60,
  allowFewer: true,
  note: "Year pages, Mexican primer grado, unit es1-mat-medir (listón, cuartas, clips y frijoles, brazos, balanza): 5 page types, three levels each, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'es' && IDS.includes(id),
};
