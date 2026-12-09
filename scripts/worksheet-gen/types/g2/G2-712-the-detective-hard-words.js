/** G2-712 — Detektiven: svåra ord (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-348; Swedish only). lasa-sv-2a.js mode 'detektiv'. */
'use strict';
const { makeLasaSv2aType } = require('../_shared/lasa-sv-2a.js');
module.exports = makeLasaSv2aType({
  id: "G2-712", slug: "the-detective-hard-words", mode: "detektiv", exerciseType: "reading-comprehension",
  i18n: { en: { title: "The Detective: Hard Words (Swedish)", instruction: "Read the text. Ring clues around the marked words and tick the explanation that fits. Write a new word in your word list." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-712'));
