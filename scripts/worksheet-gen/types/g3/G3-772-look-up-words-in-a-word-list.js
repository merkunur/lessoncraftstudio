/** G3-772 — Slå upp ord i en ordlista (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-414; Swedish only). ord-sv-3b.js mode 'ordlista'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/ord-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-772", slug: "look-up-words-in-a-word-list", mode: "ordlista", exerciseType: "alphabetical-order",
  i18n: { en: { title: "Look Up Words in a Word List (Swedish)", instruction: "Number the words in alphabetical order, also by the third letter. Would the word be on the page? Look up the spelling." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-772'));
