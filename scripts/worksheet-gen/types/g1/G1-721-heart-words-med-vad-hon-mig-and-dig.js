/** G1-721 — Hjärteorden med, vad, hon, mig och dig (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-314; Swedish only). lasa-sv.js mode 'heart'. */
'use strict';
const { makeLasaType } = require('../_shared/lasa-sv.js');
module.exports = makeLasaType({
  id: "G1-721", slug: "heart-words-med-vad-hon-mig-and-dig", mode: "heart", exerciseType: "sight-words",
  i18n: { en: { title: "Heart Words med, vad, hon, mig and dig (Swedish)", instruction: "Read the heart words and trace them. Read the sentences and write the right heart word on the line." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-721'));
