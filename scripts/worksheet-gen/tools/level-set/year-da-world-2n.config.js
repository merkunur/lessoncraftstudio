/** Level Set config of batch da-world-2n (Daily Teaching System), written by stage-p/tools-pages/pk.js. Year pages, Danish 2. klasse: natur/teknologi. 52 page types of other languages with their own Danish page and 1 new type, three levels each, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G2-742 G2-017 G2-698 G2-600 G2-023 G3-718 G2-123 G2-134 G2-803 G2-693 G2-018 G2-064 G2-065 G2-063 G2-067 G2-884 G1-635 G2-136 G2-133 G2-800 G2-019 G2-605 G2-904 G2-595 G2-596 G2-691 G2-744 G2-745 G2-682 G2-071 G2-902 G2-585 G2-700 G2-746 G2-701 G2-586 G2-115 G2-073 G2-694 G2-903 G2-601 G2-696 G2-743 G2-066 G2-602 G2-137 G2-116 G2-118 G2-885 G2-833 G2-028 G2-753 G2-199'.split(' ');
module.exports = {
  prefix: 'yti',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-da-world-2n.js)
  seeds: 60,
  allowFewer: true,
  note: "Year pages, Danish 2. klasse: natur/teknologi. 52 page types of other languages with their own Danish page and 1 new type, three levels each, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'da' && IDS.includes(id),
};
