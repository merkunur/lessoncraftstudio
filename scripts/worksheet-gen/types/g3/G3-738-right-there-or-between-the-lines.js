/** G3-738 — Svaret står i texten eller mellan raderna (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-380; Swedish only). lasa-sv-3a.js mode 'svar'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/lasa-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-738", slug: "right-there-or-between-the-lines", mode: "svar", exerciseType: "reading-comprehension",
  i18n: { en: { title: "The Answer Is in the Text or Between the Lines (Swedish)", instruction: "Read the text. Write the answer to each question in the question's colour. Underline the clue in the text in the same colour." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-738'));
