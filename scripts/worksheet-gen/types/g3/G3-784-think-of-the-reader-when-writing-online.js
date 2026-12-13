/** G3-784 — Tänk på mottagaren när du skriver på nätet (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-426; Swedish only). skriva-sv-3b.js mode 'natet'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/skriva-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-784", slug: "think-of-the-reader-when-writing-online", mode: "natet", exerciseType: "feelings",
  i18n: { en: { title: "Think of the Reader When You Write Online (Swedish)", instruction: "Tick the right box for the six messages. Rewrite two so they become kind and clear." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-784'));
