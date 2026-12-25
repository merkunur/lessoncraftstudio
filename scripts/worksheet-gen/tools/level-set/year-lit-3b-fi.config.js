/** Level Set config: Year pages, Finnish 3. luokka, units 9 to 17, batch fi-lit-3b (Daily Teaching System), 2026-12-25. PDF only.
 *  58 types: Finnish pages of other languages' types (types/_shared/native/fi.lit-3b.js) and five new Finnish types (G3-018, 019, 020, 045, 047),
 *  in the order of the year (frontend/content/units/lists/fi-literacy-3.json).
 *  Themeless: a copy = a seed; five copies of a level differ (qa/verify-fi-lit-3b.js). Every Finnish face is NEW. Noindex. */
'use strict';
const IDS = ('G3-767 G3-768 G3-156 G3-747 G3-664 G3-971 G3-018 G3-019 G3-970 G3-157 G3-158 G3-755 G3-756 G3-758 G3-266 G3-688 '
  + 'G3-689 G3-783 G3-687 G3-760 G3-761 G3-762 G3-763 G3-764 G3-765 G3-683 G3-766 G3-773 G3-005 G3-774 G3-976 G3-775 '
  + 'G3-776 G3-777 G3-778 G3-450 G3-972 G3-772 G3-113 G3-779 G3-704 G3-780 G3-694 G3-705 G3-706 G3-703 G3-781 G3-784 '
  + 'G3-816 G3-047 G3-020 G3-459 G3-782 G3-707 G3-262 G3-045 G3-986 G3-690').split(' ');
module.exports = {
  prefix: 'yrm',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-fi-lit-3b.js, section 3)
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-25: Year pages, Finnish 3. luokka, units 9 to 17 (äidinkieli ja kirjallisuus). 58 page types in Finnish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'fi' && IDS.includes(id),
};
