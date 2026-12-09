/** G1-724 — G, Y och P (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-318; Swedish only). bokstavsblad-sv.js. */
'use strict';
const { makeBokstavType } = require('../_shared/bokstavsblad-sv.js');
module.exports = makeBokstavType({
  id: "G1-724", slug: "g-y-and-p", exerciseType: "letter-of-the-week",
  i18n: { en: { title: "G, Y and P (Swedish)", instruction: "Trace and write capital and small G, Y and P. Circle the pictures that begin with g and p, and the pictures where you hear y. Then say the words in the last row and circle i or y." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-724'));
