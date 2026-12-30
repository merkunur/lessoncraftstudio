/** Level Set config of batch da-world-3s (Daily Teaching System), written by stage-p/tools-pages/pk.js. Year pages, Danish 3. klasse: historie, kristendomskundskab, samfund, faerdsel, sundhed, seksualundervisning, uddannelse og job. 53 page types of other languages with their own Danish page and 17 new types, three levels each, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G3-735 G3-417 G3-733 G3-232 G3-416 G3-231 G3-734 G3-131 G3-032 G3-233 G3-234 G3-235 G3-236 G3-626 G3-079 G3-426 G3-736 G3-041 G3-078 G3-201 G3-010 G3-009 G3-037 G3-415 G3-709 G3-038 G3-898 G3-043 G3-044 G3-192 G3-789 G3-100 G3-708 G3-191 G3-710 G3-087 G3-088 G3-815 G3-728 G3-608 G3-969 G3-902 G3-882 G3-731 G3-214 G3-732 G3-887 G3-031 G3-607 G3-429 G3-427 G3-894 G3-901 G3-229 G3-199 G3-198 G3-242 G3-194 G2-015 G3-243 G3-046 G3-167 G2-040 G2-041 G2-042 G2-043 G2-044 G2-048 G2-049 G2-050'.split(' ');
module.exports = {
  prefix: 'ytm',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-da-world-3s.js)
  seeds: 60,
  allowFewer: true,
  note: "Year pages, Danish 3. klasse: historie, kristendomskundskab, samfund, faerdsel, sundhed, seksualundervisning, uddannelse og job. 53 page types of other languages with their own Danish page and 17 new types, three levels each, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'da' && IDS.includes(id),
};
