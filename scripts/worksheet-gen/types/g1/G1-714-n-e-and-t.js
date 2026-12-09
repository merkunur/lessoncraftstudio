/** G1-714 — N, E och T (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-300; Swedish only). bokstavsblad-sv.js. */
'use strict';
const { makeBokstavType } = require('../_shared/bokstavsblad-sv.js');
module.exports = makeBokstavType({
  id: "G1-714", slug: "n-e-and-t", exerciseType: "letter-of-the-week",
  i18n: { en: { title: "N, E and T (Swedish)", instruction: "Trace and write capital and small N, E and T. Circle the pictures that begin with n and t, and the pictures where you hear e. Then read the words and draw lines to the right pictures." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-714'));
