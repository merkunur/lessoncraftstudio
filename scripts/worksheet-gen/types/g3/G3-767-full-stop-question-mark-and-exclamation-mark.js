/** G3-767 — Punkt, frågetecken och utropstecken (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-409; Swedish only). ord-sv-3b.js mode 'skiljetecken'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/ord-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-767", slug: "full-stop-question-mark-and-exclamation-mark", mode: "skiljetecken", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Full Stop, Question Mark and Exclamation Mark (Swedish)", instruction: "Mark capitals and the right marks in the text in colour. Write three sentences of your own." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-767'));
