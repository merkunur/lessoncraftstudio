/** Level Set config of batch it-trial (Daily Teaching System), written by stage-p/tools-pages/pk.js. Year pages, Italian classe prima, unit it1-mat-misure (spanne, righello, metro, bilancia): 4 page types of other languages with their own Italian page, three levels each, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G1-675 G1-910 G1-909 G1-911'.split(' ');
module.exports = {
  prefix: 'yuq',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-trial.js)
  seeds: 60,
  allowFewer: true,
  note: "Year pages, Italian classe prima, unit it1-mat-misure (spanne, righello, metro, bilancia): 4 page types of other languages with their own Italian page, three levels each, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
