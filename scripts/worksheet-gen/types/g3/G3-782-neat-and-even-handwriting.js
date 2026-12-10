/** G3-782 — Handstil: läsligt och jämnt (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-424; Swedish only). skriva-sv-3b.js mode 'handstil'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/skriva-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-782", slug: "neat-and-even-handwriting", mode: "handstil", exerciseType: "picture-writing",
  i18n: { en: { title: "Handwriting: Clear and Even (Swedish)", instruction: "Copy the poem on plain lines. Tick how it went." } },
});
