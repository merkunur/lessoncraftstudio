/** Level Set config of batch it-civica-13 (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian scuola primaria, classes 1 to 3, educazione civica, sicurezza, salute, diritti: 36 page types, three levels each, five copies, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G1-653 G1-084 G1-852 G1-654 G1-081 G1-773 G1-777 G1-759 G1-758 G1-650 G1-043 G1-021 G1-835 G1-836 G1-838 G1-651 G1-953 G2-614 G2-747 G2-809 G2-082 G2-810 G2-817 G2-680 G2-117 G2-686 G2-685 G2-684 G2-619 G3-708 G3-079 G3-610 G3-878 G3-969 G3-882 G3-816'.split(' ');
module.exports = {
  prefix: 'yuo',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-civica-13.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian scuola primaria, classes 1 to 3, educazione civica, sicurezza, salute, diritti: 36 page types, three levels each, five copies, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
