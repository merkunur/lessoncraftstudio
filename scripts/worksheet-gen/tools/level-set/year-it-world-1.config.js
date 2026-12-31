/** Level Set config of batch it-world-1 (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian scuola primaria, classe prima, scienze, tempo, famiglia, feste, paese, racconti antichi: 75 page types, three levels each, five copies, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G1-754 G1-764 G1-769 G1-011 G1-772 G1-952 G1-770 G1-065 G1-971 G1-898 G1-013 G1-077 G1-642 G1-162 G1-073 G1-637 G1-957 G1-629 G1-630 G2-689 G1-634 G1-626 G1-628 G1-072 G1-638 G1-761 G1-768 G1-876 G1-955 G1-765 G2-076 G1-752 G1-954 G1-841 G1-834 G1-067 G1-874 G1-875 G1-899 G1-751 G1-755 G1-092 G1-091 G1-085 G1-090 G1-756 G1-657 G1-774 G1-658 G1-022 G1-847 G1-766 G1-775 G1-776 G2-910 G1-023 G1-778 G1-959 G1-029 G2-679 G1-661 G2-695 G1-655 G1-981 G1-855 G1-667 G1-958 G1-896 G1-189 G1-190 G1-191 G1-192 G1-193 G1-194 G1-195'.split(' ');
module.exports = {
  prefix: 'yuh',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-world-1.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian scuola primaria, classe prima, scienze, tempo, famiglia, feste, paese, racconti antichi: 75 page types, three levels each, five copies, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
