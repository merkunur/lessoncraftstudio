/** Level Set config of batch da-world-3n (Daily Teaching System), written by stage-p/tools-pages/pk.js. Year pages, Danish 3. klasse, natur/teknologi: 53 page types of other languages with their own Danish page, three levels each, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G3-219 G3-719 G3-024 G3-025 G3-226 G3-224 G3-121 G3-119 G3-713 G3-598 G3-924 G3-215 G3-123 G3-216 G3-023 G3-217 G3-086 G3-604 G3-916 G3-082 G3-220 G3-067 G3-886 G3-864 G3-904 G3-166 G3-723 G3-724 G3-725 G3-089 G3-428 G3-722 G3-222 G3-421 G3-027 G3-209 G3-202 G3-227 G3-213 G3-127 G3-869 G3-716 G3-066 G3-225 G3-600 G3-022 G3-928 G3-085 G3-729 G3-432 G3-042 G3-240 G3-071'.split(' ');
module.exports = {
  prefix: 'ytj',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-da-world-3n.js)
  seeds: 60,
  allowFewer: true,
  note: "Year pages, Danish 3. klasse, natur/teknologi: 53 page types of other languages with their own Danish page, three levels each, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'da' && IDS.includes(id),
};
