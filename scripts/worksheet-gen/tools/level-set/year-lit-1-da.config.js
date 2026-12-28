/** Level Set config: Year pages, Danish 1. klasse, batch da-lit-1 (Daily Teaching System), 2026-12-28. PDF only.
 *  68 types of other languages with their own Danish page (types/_shared/native/da.lit-1.js) and two new Danish types
 *  (G1-183, G1-184), in the order of the year (frontend/content/units/lists/da-literacy-1.json).
 *  Themeless: a copy = a seed; five copies of a level differ (qa/verify-da-lit-1.js). Every Danish face is NEW. Noindex. */
'use strict';
const IDS = ('G1-710 G1-964 G1-731 G1-711 K-732 G1-713 G1-712 G1-732 G1-737 G1-738 G1-680 G1-795 G2-668 G1-714 G1-716 G1-717 '
  + 'G1-736 G1-719 G1-724 G1-726 G1-720 G1-725 G1-721 G1-727 G1-733 G1-734 G1-735 G1-803 G1-804 G1-966 G1-886 G1-715 '
  + 'G1-882 G1-170 G1-729 G1-184 G1-806 G1-183 G1-706 G1-728 G1-967 G1-723 G1-722 G1-718 G1-739 G1-786 G1-581 G1-582 '
  + 'G1-888 G1-730 G1-708 G1-740 G1-741 G1-750 G1-742 G1-743 G1-744 G1-745 G1-746 G1-747 G1-748 G1-749 G1-970 G2-651 '
  + 'G1-002 G1-003 G1-004 G1-692 G1-006 G1-007').split(' ');
module.exports = {
  prefix: 'ytb',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-da-lit-1.js)
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-28: Year pages, Danish 1. klasse (dansk). 70 page types in Danish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'da' && IDS.includes(id),
};
