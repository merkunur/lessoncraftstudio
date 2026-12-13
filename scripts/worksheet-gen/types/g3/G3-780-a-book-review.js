/** G3-780 — Tipsa om en bok: en bokrecension (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-422; Swedish only). skriva-sv-3b.js mode 'recension'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/skriva-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-780", slug: "a-book-review", mode: "recension", exerciseType: "picture-writing",
  i18n: { en: { title: "Recommend a Book: a Book Review (Swedish)", instruction: "Write about a book you have read under the headings. Draw the cover and colour the stars." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-780'));
