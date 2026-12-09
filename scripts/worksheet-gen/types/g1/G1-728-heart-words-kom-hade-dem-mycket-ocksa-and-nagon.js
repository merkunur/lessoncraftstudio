/** G1-728 — Hjärteorden kom, hade, dem, mycket, också och någon (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-322; Swedish only). lasa-sv.js mode 'heart'. */
'use strict';
const { makeLasaType } = require('../_shared/lasa-sv.js');
module.exports = makeLasaType({
  id: "G1-728", slug: "heart-words-kom-hade-dem-mycket-ocksa-and-nagon", mode: "heart", exerciseType: "sight-words",
  i18n: { en: { title: "Heart Words kom, hade, dem, mycket, också and någon (Swedish)", instruction: "Read the heart word. The heart shows the part you learn by heart. Trace the word and write it yourself. Read the sentences and draw a picture in each box." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-728'));
