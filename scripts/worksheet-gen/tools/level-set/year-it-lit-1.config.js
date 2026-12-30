/** Level Set config of batch it-lit-1 (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian classe prima, italiano: letters in stampato maiuscolo, spellings, corsivo, first words and first grammar: 47 page types with 66 pages (units), three levels each, five copies, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G1-679 G1-964 G1-710 G1-711 K-571 K-533 G1-714 G1-683 G1-716 G1-712 G1-713 G1-002 G1-003 G1-736 G1-719 G1-720 G1-163 G1-717 G1-724 G1-725 G1-699 G1-723 K-115 G1-726 G1-051 G1-056 G1-053 G1-731 K-116 K-117 G1-054 G1-730 G1-718 G1-501 G1-708 G1-052 G1-806 G1-005 G1-715 G1-057 G1-059 G2-651 G1-582 G1-727 K-530 G1-967 G1-186'.split(' ');
module.exports = {
  prefix: 'yub',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-lit-1.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian classe prima, italiano: letters in stampato maiuscolo, spellings, corsivo, first words and first grammar: 47 page types with 66 pages (units), three levels each, five copies, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
