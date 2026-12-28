/** Level Set config: Year pages, Danish 3. klasse, batch da-lit-3 (Daily Teaching System), 2026-12-28. PDF only.
 *  112 types of other languages with their own Danish page, the Danish catalogue page of the verb table G2-485
 *  (types/_shared/native/da.lit-3.js) and four new Danish types (G3-246 to G3-249), in the order of the year (frontend/content/units/lists/da-literacy-3.json).
 *  Themeless: a copy = a seed; five copies of a level differ (qa/verify-da-lit-3.js). Every Danish face is NEW. Noindex. */
'use strict';
const IDS = ('G3-676 G3-269 G3-737 G3-738 G3-739 G3-740 G3-678 G3-741 G3-670 G3-671 G3-672 G3-003 G3-973 G3-501 G3-548 G3-151 '
  + 'G3-533 G3-532 G3-452 G3-657 G3-984 G3-743 G3-246 G3-152 G2-485 G3-656 G3-742 G3-060 G3-744 G3-745 G3-748 G3-746 '
  + 'G3-004 G3-837 G3-749 G3-750 G3-759 G3-771 G3-153 G3-154 G3-770 G3-772 G3-103 G3-668 G3-751 G3-979 G3-752 G3-754 '
  + 'G3-757 G3-753 G3-001 G3-002 G3-247 G3-248 G3-249 G3-155 G3-760 G3-761 G3-762 G3-763 G3-764 G3-765 G3-683 G3-766 '
  + 'G3-767 G3-769 G3-768 G3-660 G3-661 G3-156 G3-747 G3-971 G3-755 G3-756 G3-158 G3-157 G3-684 G3-773 G3-005 G3-774 '
  + 'G3-976 G3-775 G3-776 G3-777 G3-778 G3-441 G3-442 G3-970 G3-268 G3-064 G3-267 G3-053 G3-758 G3-266 G3-783 G3-688 '
  + 'G3-689 G3-687 G3-779 G3-704 G3-780 G3-703 G3-694 G3-705 G3-047 G3-020 G3-781 G3-784 G3-816 G3-782 G3-162 G3-159 '
  + 'G3-161 G3-262 G3-986 G3-113 G3-707').split(' ');
module.exports = {
  prefix: 'ytd',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-da-lit-3.js)
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-28: Year pages, Danish 3. klasse (dansk). 117 page types in Danish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'da' && IDS.includes(id),
};
