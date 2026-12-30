/** Level Set config of batch it-lit-3 (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian classe terza: reading, writing, speaking (package PI5) PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G3-676 G3-269 G3-741 G3-737 G3-678 G3-687 G3-738 G3-739 G3-973 G3-740 G3-501 G3-458 G3-698 G3-744 G3-745 G3-746 G3-748 G3-749 G3-750 G3-979 G3-978 G3-752 G3-035 G3-753 G3-266 G3-684 G3-755 G3-756 G3-689 G3-758 G3-688 G3-757 G3-683 G3-981 G3-780 G3-670 G3-671 G3-672 G3-003 G3-974 G3-765 G3-468 G3-705 G3-004 G3-766 G3-706 G3-703 G3-779 G3-704 G3-781 G3-784 G3-773 G3-005 G3-774 G3-775 G3-776 G3-777 G3-262 G3-986 G3-113 G2-480 G3-782 G3-690 G3-252 G3-253'.split(' ');
module.exports = {
  prefix: 'yul',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-lit-3.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian classe terza: reading, writing, speaking (package PI5)",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
