/** G3-283 — Zahlen bis 1000: lesen, schreiben und darstellen (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'zahlen1000'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G3-283", slug: "numbers-to-1000-reading-writing-and-representing", mode: "zahlen1000", band: "G3", exerciseType: "base-ten",
  i18n: { en: { title: "Numbers to 1000: reading, writing and representing (German)", instruction: "Read numbers, find number words, read blocks, number line and money and find the other number." } },
  skill: { full: "Die Kinder lesen und schreiben Zahlen bis 1000 als Zahlwort, in der Stellenwerttafel, mit Blöcken, Geld und am Zahlenstrahl.", short: "Zahlen bis 1000 lesen, schreiben und darstellen." },
});
