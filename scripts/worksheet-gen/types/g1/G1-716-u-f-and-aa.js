/** G1-716 — U, F och Å (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-302; Swedish only). bokstavsblad-sv.js. */
'use strict';
const { makeBokstavType } = require('../_shared/bokstavsblad-sv.js');
module.exports = makeBokstavType({
  id: "G1-716", slug: "u-f-and-aa", exerciseType: "letter-of-the-week",
  i18n: { en: { title: "U, F and Å (Swedish)", instruction: "Trace and write capital and small U, F and Å. Circle the pictures that begin with f, and the pictures where you hear u or å. Then say the words in the last row and circle the vowel you hear: u, o or å." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-716'));
