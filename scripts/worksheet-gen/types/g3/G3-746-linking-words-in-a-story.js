/** G3-746 — Sambandsord (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-388; Swedish only). skriva-sv-3a.js mode 'samband'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/skriva-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-746", slug: "linking-words-in-a-story", mode: "samband", exerciseType: "sentence-building",
  i18n: { en: { title: "Linking Words (Swedish)", instruction: "Write a linking word in each box. Then rewrite the sentences so that they do not all begin with sedan." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-746'));
