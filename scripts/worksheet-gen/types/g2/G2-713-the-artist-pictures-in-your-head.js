/** G2-713 — Konstnären: bilder i huvudet (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-349; Swedish only). lasa-sv-2a.js mode 'konstnar'. */
'use strict';
const { makeLasaSv2aType } = require('../_shared/lasa-sv-2a.js');
module.exports = makeLasaSv2aType({
  id: "G2-713", slug: "the-artist-pictures-in-your-head", mode: "konstnar", exerciseType: "reading-comprehension",
  i18n: { en: { title: "The Artist: Pictures in Your Head (Swedish)", instruction: "Read the six sentences. Underline colour words in red, size words in blue and place words in green. Then draw what you have read and compare with a friend." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-713'));
