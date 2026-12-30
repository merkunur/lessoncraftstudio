/** Level Set config of batch da-world-2s (Daily Teaching System), written by stage-p/tools-pages/pk.js. Year pages, Danish 2. klasse: samfund, faerdsel, foer og nu, kristendomskundskab, sundhed and job. 40 page types of other languages with their own Danish page and 9 new types, three levels each, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G2-614 G2-747 G2-615 G2-748 G2-138 G2-817 G2-117 G2-680 G2-684 G2-685 G2-686 G2-030 G1-025 G2-750 G2-625 G2-139 G2-033 G2-830 G2-754 G2-912 G2-027 G2-620 G2-810 G2-808 G2-809 G2-097 G2-815 G2-816 G2-032 G2-125 G2-676 G2-677 G2-906 G1-667 G2-627 G2-757 G2-126 G2-752 G1-023 G2-751 G2-198 G2-197 G2-196 G2-195 G2-194 G2-193 G2-192 G2-190 G2-191'.split(' ');
module.exports = {
  prefix: 'ytl',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-da-world-2s.js)
  seeds: 60,
  allowFewer: true,
  note: "Year pages, Danish 2. klasse: samfund, faerdsel, foer og nu, kristendomskundskab, sundhed and job. 40 page types of other languages with their own Danish page and 9 new types, three levels each, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'da' && IDS.includes(id),
};
