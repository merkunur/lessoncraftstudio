/** G3-759 — Och eller att? (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-401; Swedish only). ord-sv-3b.js mode 'ochatt'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/ord-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-759", slug: "och-or-att", mode: "ochatt", exerciseType: "cloze",
  i18n: { en: { title: "Och or Att? (Swedish)", instruction: "Test with ska before the word after the gap. Write och or att in the box. Ring the verb after att." } },
});
