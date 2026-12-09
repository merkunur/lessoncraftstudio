/** G1-712 — Hjärteorden och, jag, är och det (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-296; Swedish only). lasa-sv.js mode 'heart'. */
'use strict';
const { makeLasaType } = require('../_shared/lasa-sv.js');
module.exports = makeLasaType({
  id: "G1-712", slug: "heart-words-och-jag-ar-and-det", mode: "heart", exerciseType: "sight-words",
  i18n: { en: { title: "Heart Words och, jag, är and det (Swedish)", instruction: "Read the heart words. The heart shows the part you learn by heart. Trace the words and write them yourself. Colour every box with a heart word." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-712'));
