/** Level Set config: Year pages, Finnish 1. luokka, batch fi-lit-1 (Daily Teaching System), 2026-12-24. PDF only.
 *  67 types of other languages with their own Finnish page (types/_shared/native/fi.lit-1.js) and eight new Finnish types
 *  (G1-001 to G1-008), in the order of the year (frontend/content/units/lists/fi-literacy-1.json).
 *  Themeless: a copy = a seed; five copies of a level differ (qa/verify-fi-lit-1.js). Every Finnish face is NEW. Noindex. */
'use strict';
const IDS = ('G1-964 G1-710 G1-731 G1-683 G1-711 G1-713 G1-732 G1-737 G1-738 G1-795 G2-668 G1-969 G1-714 G1-716 G1-719 G1-163 '
  + 'G1-884 G1-733 G1-734 G1-735 G1-803 G1-804 G1-004 G1-886 G1-720 G1-724 G1-725 G1-001 G1-882 G1-736 G1-002 G1-003 '
  + 'G1-064 G1-692 G1-495 G1-806 G1-005 G1-702 G1-166 G1-967 G1-008 G1-519 G1-552 G1-723 G1-685 G1-718 G1-730 G1-727 '
  + 'G1-726 G1-739 G1-786 G1-581 G1-582 G1-888 G1-708 G1-740 G1-741 G1-750 G1-510 G1-742 G1-743 G1-798 G1-744 G1-745 '
  + 'G1-746 G1-747 G1-801 G1-748 G1-749 G1-970 G2-651 G1-680 G1-006 G1-966 G1-007').split(' ');
module.exports = {
  prefix: 'yrb',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-fi-lit-1.js, section 3)
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-24: Year pages, Finnish 1. luokka (äidinkieli ja kirjallisuus). 75 page types in Finnish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'fi' && IDS.includes(id),
};
