/** Level Set config: Year pages, Finnish 2. luokka, batch fi-lit-2 (Daily Teaching System), 2026-12-24. PDF only.
 *  88 types: Finnish pages of other languages' types (types/_shared/native/fi.lit-2.js), twelve new Finnish types (G2-003 to G2-014) and
 *  nine workshop types, in the order of the year (frontend/content/units/lists/fi-literacy-2.json).
 *  Themeless: a copy = a seed; five copies of a level differ (qa/verify-fi-lit-2.js). Every Finnish face is NEW. Noindex. */
'use strict';
const IDS = ('G2-710 G2-711 G2-712 G2-713 G2-714 G2-715 G2-654 G2-703 G2-704 G2-706 G2-709 G2-003 G3-445 G1-496 G2-004 G2-005 '
  + 'G2-006 G2-725 G2-726 G1-501 G1-502 G1-594 G2-892 G2-727 G2-657 G2-728 G2-656 G2-732 G2-731 G2-659 G2-181 G2-889 '
  + 'G2-663 G2-665 G2-716 G2-666 G2-982 G2-007 G2-674 G2-768 G2-675 G2-008 G1-508 G2-733 G2-734 G2-735 G2-736 G2-737 '
  + 'G3-449 G2-001 G2-724 G2-983 G1-535 G1-537 G2-925 G2-738 G1-890 G2-739 G2-740 G2-741 G2-672 G2-673 G2-009 G2-661 '
  + 'G2-929 G2-642 G2-920 G2-010 G2-180 G2-919 G2-729 G2-182 G2-011 G2-979 G2-658 G1-507 G2-012 G2-013 G2-014 G2-730 '
  + 'G2-879 G2-930 G2-763 G2-924 G1-504 G1-505 G2-874 G2-917').split(' ');
module.exports = {
  prefix: 'yrc',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-fi-lit-2.js, section 3)
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-24: Year pages, Finnish 2. luokka (äidinkieli ja kirjallisuus). 88 page types in Finnish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'fi' && IDS.includes(id),
};
