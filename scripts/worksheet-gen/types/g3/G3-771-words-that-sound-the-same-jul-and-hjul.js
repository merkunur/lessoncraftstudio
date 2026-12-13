/** G3-771 — Ord som låter lika: jul och hjul (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-413; Swedish only). ord-sv-3b.js mode 'lika'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/ord-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-771", slug: "words-that-sound-the-same-jul-and-hjul", mode: "lika", exerciseType: "spelling-rules",
  i18n: { en: { title: "Words That Sound the Same: Jul and Hjul (Swedish)", instruction: "Ring the right word in the ten sentences. Write a sentence of your own." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-771'));
