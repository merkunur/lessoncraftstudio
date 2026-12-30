/** Level Set config of batch it-lit-23 (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian classes seconda and terza (three pages of classe prima): spelling, grammar, words (package PI4) PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G1-061 G1-062 G3-062 G2-728 G2-003 G3-445 G2-004 G2-315 G2-326 G2-051 G2-180 G2-920 G2-053 G2-725 G1-783 G2-892 G1-063 G2-726 G2-639 G2-057 G2-760 G2-482 G2-642 G2-919 G2-485 G2-059 G2-060 G2-983 G2-486 G2-718 G2-412 G2-734 G2-724 G2-487 G3-665 G2-925 G2-010 G3-770 G3-057 G3-444 G3-055 G3-103 G3-743 G3-658 G3-452 G3-657 G3-261 G3-054 G3-656 G3-060 G3-061 G3-660 G3-661 G3-659 G3-971 G3-443 G3-767 G3-768 G3-663 G3-747 G3-450 G3-442 G3-772 G3-771 G3-970 G2-204 G3-250 G3-251'.split(' ');
module.exports = {
  prefix: 'yud',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-lit-23.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian classes seconda and terza (three pages of classe prima): spelling, grammar, words (package PI4)",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
