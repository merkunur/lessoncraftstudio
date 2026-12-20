/** G2-926 — Alltagssprache und Schulsprache (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4schulsprache'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-926", slug: "everyday-language-and-school-language", mode: "c4schulsprache", band: "G2", exerciseType: "sentence-building",
  i18n: { en: { title: "Everyday Language and School Language (German)", instruction: "Tick the precise sentence and circle the precise word that replaces “thing” or “does”." } },
  skillSentence: { de: { full: "Die Kinder verwandeln Alltagssätze in genaue Schulsätze und vergleichen, wie eine Szene erzählt und wie sie aufgeschrieben wird.", short: "Vom Alltagssatz zum genauen Schulsatz." } },
});
