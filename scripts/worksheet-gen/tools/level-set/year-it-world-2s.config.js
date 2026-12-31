/** Level Set config of batch it-world-2s (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian scuola primaria, classe seconda, scienze: 49 page types, three levels each, five copies, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G2-600 G2-742 G2-017 G2-023 G2-018 G2-064 G2-063 G2-884 G2-019 G2-800 G2-803 G2-690 G2-595 G2-596 G2-744 G2-691 G2-745 G1-074 G2-682 G2-071 G2-902 G2-136 G2-900 G2-584 G2-585 G2-699 G2-746 G2-700 G2-702 G2-701 G2-072 G2-073 G2-694 G2-123 G2-693 G2-903 G2-601 G2-696 G2-743 G2-081 G2-067 G2-857 G2-066 G2-698 G2-612 G2-118 G2-802 G2-611 G2-283'.split(' ');
module.exports = {
  prefix: 'yui',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-world-2s.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian scuola primaria, classe seconda, scienze: 49 page types, three levels each, five copies, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
