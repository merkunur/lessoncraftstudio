/** Level Set config of batch it-world-3 (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian scuola primaria, classe terza, scienze e storia: 70 page types, three levels each, five copies, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G3-719 G3-124 G3-024 G3-025 G3-067 G3-721 G3-886 G3-864 G3-904 G3-166 G3-164 G3-600 G3-922 G3-121 G3-049 G3-215 G3-216 G3-023 G3-217 G3-086 G3-419 G3-604 G3-585 G3-722 G3-583 G3-203 G3-723 G3-724 G3-428 G3-725 G3-222 G3-129 G3-126 G3-127 G3-213 G3-119 G3-598 G3-713 G3-924 G3-928 G3-225 G3-916 G3-082 G3-220 G3-731 G3-214 G3-732 G3-607 G3-887 G3-417 G3-735 G3-861 G3-733 G3-232 G3-230 G3-231 G3-233 G3-131 G3-734 G3-132 G3-188 G3-068 G3-736 G3-418 G3-255 G3-256 G3-257 G3-258 G3-259 G3-270'.split(' ');
module.exports = {
  prefix: 'yup',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-world-3.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian scuola primaria, classe terza, scienze e storia: 70 page types, three levels each, five copies, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
