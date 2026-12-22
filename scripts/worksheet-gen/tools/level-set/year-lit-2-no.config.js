/** Level Set config: Year pages, Norwegian 2. trinn, batch no-lit-2 (Daily Teaching System), 2026-12-22. PDF only.
 *  58 types of other languages with their own Norwegian page (types/_shared/native/no.lit-2.js) and eight new Norwegian types
 *  (G2-176 to G2-183), in the order of the year (frontend/content/units/lists/no-literacy-2.json).
 *  Themeless: a copy = a seed; five copies of a level differ (qa/verify-no-lit-2.js). Every Norwegian face is NEW. Noindex. */
'use strict';
const IDS = ('G2-710 G2-711 G2-712 G2-713 G2-714 G2-715 G2-654 G2-703 G2-704 G2-705 G2-706 G2-707 G2-708 G2-709 G2-725 G2-726 '
  + 'G1-594 G2-892 G2-719 G2-720 G2-721 G2-723 G2-889 G2-982 G2-663 G2-665 G2-733 G2-734 G2-735 G2-736 G2-737 G2-722 '
  + 'G2-176 G2-872 G2-177 G2-178 G2-179 G2-921 G2-180 G2-727 G2-728 G2-730 G2-731 G2-732 G2-659 G2-181 G2-717 G2-718 '
  + 'G2-001 G2-724 G2-768 G2-674 G2-675 G2-729 G2-182 G2-183 G2-738 G1-890 G2-739 G2-740 G2-741 G2-672 G2-673 G2-661 '
  + 'G2-716 G2-642').split(' ');
module.exports = {
  prefix: 'ykc',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-no-lit-2.js, section 3)
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-22: Year pages, Norwegian 2. trinn (norsk). 66 page types in Norwegian, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'no' && IDS.includes(id),
};
