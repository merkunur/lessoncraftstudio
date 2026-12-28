/** Level Set config: Year pages, Danish børnehaveklasse and 1. klasse, batch da-math-k1 (Daily Teaching System), 2026-12-28. PDF only.
 *  36 types of other languages with their own Danish page (types/_shared/native/da.math-k1.js) and two new Danish types, G1-182 and G1-181 (the Danish
 *  number names), in the order of the year (frontend/content/units/lists/da-math-k.json, da-math-1.json, da-thinking.json).
 *  Themeless: a copy = a seed; five copies of a level differ (qa/verify-da-math-k1.js). Every Danish face is NEW. Noindex. */
'use strict';
const IDS = ('K-157 K-088 K-129 K-161 K-822 K-153 K-154 K-958 K-955 K-087 K-821 K-180 K-956 K-135 K-885 K-886 '
  + 'K-137 K-138 K-823 K-160 K-181 K-139 G1-988 G1-673 G1-989 G1-914 G1-916 G1-674 G1-677 G1-909 G1-910 G1-911 '
  + 'G1-912 G1-671 G1-182 G1-181 G1-920 K-768').split(' ');
module.exports = {
  prefix: 'yte',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-da-math-k1.js)
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-28: Year pages, Danish børnehaveklasse and 1. klasse (matematik), one thinking page. 38 page types in Danish, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'da' && IDS.includes(id),
};
