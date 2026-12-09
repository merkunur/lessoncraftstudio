/** G1-711 — R, I och M (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-295; Swedish only). bokstavsblad-sv.js. */
'use strict';
const { makeBokstavType } = require('../_shared/bokstavsblad-sv.js');
module.exports = makeBokstavType({
  id: "G1-711", slug: "r-i-and-m", exerciseType: "letter-of-the-week",
  i18n: { en: { title: "R, I and M (Swedish)", instruction: "Trace and write capital and small R, I and M. Circle the pictures that begin with the letter. Then write the words in the boxes, one sound in each box." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-711'));
