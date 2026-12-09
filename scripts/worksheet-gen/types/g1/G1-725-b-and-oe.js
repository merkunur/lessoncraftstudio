/** G1-725 — B och Ö (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-319; Swedish only). bokstavsblad-sv.js. */
'use strict';
const { makeBokstavType } = require('../_shared/bokstavsblad-sv.js');
module.exports = makeBokstavType({
  id: "G1-725", slug: "b-and-oe", exerciseType: "letter-of-the-week",
  i18n: { en: { title: "B and Ö (Swedish)", instruction: "Trace and write capital and small B and Ö. Circle the pictures that begin with the letter. Then write the words in the boxes, one sound in each box." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-725'));
