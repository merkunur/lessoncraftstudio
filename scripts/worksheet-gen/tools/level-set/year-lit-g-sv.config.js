/** Level Set config: Year pages, Swedish åk 1-3, batch sv-lit-g (Daily Teaching System), 2026-12-22. PDF only.
 *  26 types of other languages with their own Swedish page (types/_shared/native/sv.lit-g.js) and eleven new Swedish types
 *  (G2-001, G2-002, G3-001 to G3-008 …). Reviewed (stage-p/sv/lit-g/REVIEW.tsv), every finding applied at the source.
 *  Themeless: a copy = a seed; five copies of a level differ (qa/verify-sv-lit-g.js). Every Swedish face is NEW. Noindex. */
'use strict';
const IDS = ('G1-786 G1-581 G1-582 G1-886 G1-888 G2-768 G2-521 G2-524 G1-890 G1-594 G2-892 G2-001 G3-984 G3-973 G3-970 G3-672 G3-501 G3-979 '
  + 'G3-981 G3-678 G3-971 G3-837 G3-976 G3-689 G3-816 G3-001 G3-002 G3-003 G3-004 G3-005 G2-943 G2-961 G3-290 G2-002 G3-006 G3-007 G3-008').split(' ');
module.exports = {
  prefix: 'yfx',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-sv-lit-g.js, section C)
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-22: Year pages, Swedish åk 1-3 (svenska, problemlösning). 37 page types in Swedish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'sv' && IDS.includes(id),
};
