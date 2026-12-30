/** Level Set config of batch it-lit-12 (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian classes prima and seconda: listening, reading, writing, speaking (package PI3) PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G1-737 G1-738 G1-680 G1-795 G1-733 G1-687 G1-581 G1-692 G1-006 G1-804 G1-884 G1-739 G1-734 G1-747 G1-786 G1-886 G1-888 G1-744 G1-745 G1-746 G1-748 G1-740 G1-741 G1-594 G1-506 G1-750 G1-742 G1-803 G1-004 G1-966 G1-732 G1-007 G2-653 G1-055 G2-654 G2-763 G2-930 G2-657 G2-727 G2-659 G2-656 G2-732 G2-731 G2-711 G2-712 G2-714 G2-713 G2-665 G2-716 G2-666 G2-889 G2-982 G2-007 G2-674 G2-768 G2-675 G2-008 G2-660 G2-738 G2-739 G2-730 G2-740 G2-741 G2-009 G2-672 G2-673 G2-661 G2-733 G2-735 G2-736 G2-737 G2-879 G2-011 G2-729 G2-182 G2-013 G2-917'.split(' ');
module.exports = {
  prefix: 'yuc',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-lit-12.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian classes prima and seconda: listening, reading, writing, speaking (package PI3)",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
