/** G2-929 — Schreibgeräte erproben und meine Schrift prüfen (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4schreibgeraete'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-929", slug: "trying-pens-and-checking-my-handwriting", mode: "c4schreibgeraete", band: "G2", exerciseType: "cursive-writing",
  i18n: { en: { title: "Trying Pens and Checking My Handwriting (German)", instruction: "Write the swing row with two pens, tick what is wrong with the handwriting and circle the pen that fits." } },
  skillSentence: { de: { full: "Die Kinder erproben Bleistift, Buntstift, Füller und Filzstift und prüfen ihre Schulausgangsschrift auf Größe, Lage, Abstände und Lesbarkeit.", short: "Stifte erproben und die eigene Schrift prüfen." } },
});
