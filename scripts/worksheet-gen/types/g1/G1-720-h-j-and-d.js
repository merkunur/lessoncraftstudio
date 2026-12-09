/** G1-720 — H, J och D (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-313; Swedish only). bokstavsblad-sv.js. */
'use strict';
const { makeBokstavType } = require('../_shared/bokstavsblad-sv.js');
module.exports = makeBokstavType({
  id: "G1-720", slug: "h-j-and-d", exerciseType: "letter-of-the-week",
  i18n: { en: { title: "H, J and D (Swedish)", instruction: "Trace and write capital and small H, J and D. Circle the pictures that begin with the letter. Then write the words in the boxes, one sound in each box." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-720'));
