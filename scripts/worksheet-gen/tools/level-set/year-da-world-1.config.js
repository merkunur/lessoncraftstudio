/** Level Set config of batch da-world-1 (Daily Teaching System), written by stage-p/tools-pages/pk.js. Year pages, Danish 1. klasse: natur/teknologi, kristendomskundskab, faerdsel, sundhed and faellesskab. 78 page types of other languages with their own Danish page and 5 new types, three levels each, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G1-971 G1-011 G1-754 G1-764 G1-769 G1-952 G1-065 G1-972 G1-162 G1-073 G1-637 G1-636 G1-753 G1-957 G1-772 G1-042 G1-629 G1-630 G2-689 G1-626 G1-628 G1-898 G1-012 G1-013 G1-642 G1-975 G1-765 G1-955 G1-068 G1-640 G1-014 G1-751 G1-761 G1-768 G1-067 G1-954 G1-771 G1-973 G1-834 G1-653 G1-836 G1-838 G1-837 G1-773 G1-021 G1-777 G1-758 G2-681 G1-950 G1-756 G1-657 G1-658 G1-022 G1-656 G1-766 G1-775 G1-776 G1-978 G1-979 G1-654 G1-980 G1-981 G1-982 G1-835 G1-953 G1-096 G1-651 G1-097 G1-896 G1-024 K-780 G1-046 G3-095 G2-910 G1-778 G1-959 G1-855 G1-661 G1-180 G1-179 G1-178 G1-177 G1-176'.split(' ');
module.exports = {
  prefix: 'yth',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-da-world-1.js)
  seeds: 60,
  allowFewer: true,
  note: "Year pages, Danish 1. klasse: natur/teknologi, kristendomskundskab, faerdsel, sundhed and faellesskab. 78 page types of other languages with their own Danish page and 5 new types, three levels each, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'da' && IDS.includes(id),
};
