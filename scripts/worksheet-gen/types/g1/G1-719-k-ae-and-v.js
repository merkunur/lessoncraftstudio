/** G1-719 — K, Ä och V (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-312; Swedish only). bokstavsblad-sv.js. */
'use strict';
const { makeBokstavType } = require('../_shared/bokstavsblad-sv.js');
module.exports = makeBokstavType({
  id: "G1-719", slug: "k-ae-and-v", exerciseType: "letter-of-the-week",
  i18n: { en: { title: "K, Ä and V (Swedish)", instruction: "Trace and write capital and small K, Ä and V. Circle the pictures that begin with the letter. Then read the words and draw lines to the right pictures." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-719'));
