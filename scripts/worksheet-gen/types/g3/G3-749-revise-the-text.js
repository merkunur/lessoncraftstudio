/** G3-749 — Bearbeta texten: lägga till, ta bort och byta ord (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-391; Swedish only). skriva-sv-3a.js mode 'bearbeta'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/skriva-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-749", slug: "revise-the-text", mode: "bearbeta", exerciseType: "sentence-building",
  i18n: { en: { title: "Revising: Add, Take Away and Change Words (Swedish)", instruction: "Read the text and find the places that need changing. Draw the right tool at each place. Then write the text better." } },
});
