/** G1-717 — Hjärteorden de, som, på och till (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-303; Swedish only). lasa-sv.js mode 'heart'. */
'use strict';
const { makeLasaType } = require('../_shared/lasa-sv.js');
module.exports = makeLasaType({
  id: "G1-717", slug: "heart-words-de-som-pa-and-till", mode: "heart", exerciseType: "sight-words",
  i18n: { en: { title: "Heart Words de, som, på and till (Swedish)", instruction: "Read the heart words and trace them. Read the sentences and write the right heart word on the line: de, som, på or till." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-717'));
