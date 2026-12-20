/** G3-262 — Dialekt, Umgangssprache, Standardsprache: Wann spricht man wie? (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4varietaeten'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-262", slug: "dialect-colloquial-language-standard-german", mode: "c4varietaeten", band: "G3", exerciseType: "sorting-categories",
  i18n: { en: { title: "Dialect, Colloquial Language, Standard German (German)", instruction: "Circle the standard word for each dialect word and sort." } },
  skillSentence: { de: { full: "Die Kinder ordnen sächsische Dialektwörter, Umgangssprache und Standardsprache für dieselbe Sache zu und sagen, wann man wie spricht.", short: "Drei Arten zu sprechen im Vergleich." } },
});
