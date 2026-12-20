/** G1-968 — Kleine Wörter: lesen, abdecken, schreiben, vergleichen (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4lacs1'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G1-968", slug: "little-words-read-cover-write-compare", mode: "c4lacs1", band: "G1", exerciseType: "sight-words",
  i18n: { en: { title: "Little Words: Read, Cover, Write, Compare (German)", instruction: "Circle, fill the gap with the word that fits and practise with read, cover, write." } },
  skillSentence: { de: { full: "Die Kinder schreiben die Wörter und, ist, der, die, das, ein, nicht und mit richtig: lesen, abdecken, schreiben, vergleichen.", short: "Kleine Wörter richtig schreiben." } },
});
