/** Level Set config: Year pages, Danish 2. klasse, batch da-lit-2 (Daily Teaching System), 2026-12-28. PDF only.
 *  80 types of other languages with their own Danish page and six workshop types with a Danish catalogue page
 *  (types/_shared/native/da.lit-2.js) and one new Danish type (G2-202), in the order of the year (frontend/content/units/lists/da-literacy-2.json).
 *  Themeless: a copy = a seed; five copies of a level differ (qa/verify-da-lit-2.js). Every Danish face is NEW. Noindex. */
'use strict';
const IDS = ('G2-710 G2-711 G2-712 G2-713 G2-714 G2-715 G2-654 G2-703 G2-704 G2-705 G2-706 G2-708 G2-709 G1-501 G1-502 G2-725 '
  + 'G2-726 G1-594 G2-892 G2-176 G2-722 G2-872 G2-177 G2-180 G2-178 G1-702 G2-179 G2-051 G2-720 G2-921 G2-920 G1-504 '
  + 'G1-505 G2-663 G2-665 G2-666 G2-889 G2-982 G2-007 G2-733 G2-734 G2-735 G2-736 G2-737 G2-727 G2-728 G2-730 G2-731 '
  + 'G2-732 G2-659 G2-181 G1-522 G2-717 G2-349 G2-718 G2-486 G2-202 G2-001 G2-724 G2-768 G2-674 G2-675 G2-008 G2-729 '
  + 'G2-182 G1-805 G2-183 G2-763 G2-930 G2-642 G2-929 G2-919 G2-010 G2-738 G1-890 G2-739 G2-740 G2-741 G2-672 G2-673 '
  + 'G2-009 G2-661 G2-716 G2-013 G2-012 G2-014 G2-917').split(' ');
module.exports = {
  prefix: 'ytc',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-da-lit-2.js)
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-28: Year pages, Danish 2. klasse (dansk). 87 page types in Danish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'da' && IDS.includes(id),
};
