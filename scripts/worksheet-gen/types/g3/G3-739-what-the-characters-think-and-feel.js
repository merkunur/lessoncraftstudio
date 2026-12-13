/** G3-739 — Vad tänker och känner personerna? (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-381; Swedish only). lasa-sv-3a.js mode 'kansla'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/lasa-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-739", slug: "what-the-characters-think-and-feel", mode: "kansla", exerciseType: "feelings",
  i18n: { en: { title: "What Do the Characters Think and Feel? (Swedish)", instruction: "Read the story. Draw a face at the beginning, the middle and the end. Write the feeling and copy the sentence that shows it." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-739'));
