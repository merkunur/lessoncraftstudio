/** G3-781 — Skriva och redigera på dator (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-423; Swedish only). skriva-sv-3b.js mode 'dator'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/skriva-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-781", slug: "write-and-edit-on-a-computer", mode: "dator", exerciseType: "sentence-building",
  i18n: { en: { title: "Write and Edit on a Computer (Swedish)", instruction: "Copy the text on the computer and correct the mistakes. Tick each step." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-781'));
