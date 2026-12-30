/** Level Set config of batch it-mat-1 (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian matematica, scuola dell'infanzia (3 to 5 years) and classe prima: 62 page types, three levels each, five copies, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'K-157 K-088 K-713 K-153 K-822 K-749 K-152 K-154 K-986 K-182 K-135 K-885 K-781 K-160 K-796 K-100 K-090 K-129 K-161 K-958 K-955 K-087 K-821 K-180 K-956 K-886 K-137 K-138 K-823 K-181 K-139 G1-988 K-168 G1-987 G1-673 G1-960 G1-989 G1-919 G1-920 G1-905 G1-918 G1-914 G1-916 G1-674 G1-677 G1-453 G1-908 G1-922 G1-913 G1-912 G1-921 G1-671 G1-904 G1-906 G1-907 G1-482 K-768 G1-471 G1-540 G1-542 G1-187 G1-188'.split(' ');
module.exports = {
  prefix: 'yue',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-mat-1.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian matematica, scuola dell'infanzia (3 to 5 years) and classe prima: 62 page types, three levels each, five copies, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
