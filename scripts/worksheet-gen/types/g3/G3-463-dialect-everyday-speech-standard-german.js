/** G3-463 — Dialekt, Umgangssprache, Standardsprache (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'sprache'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-463", slug: "dialect-everyday-speech-standard-german", mode: "sprache", band: "G3", exerciseType: "synonyms",
  i18n: { en: { title: "Dialect, Everyday Speech, Standard German (German)", instruction: "Circle and tick. Write a sentence in standard German." } },
});
