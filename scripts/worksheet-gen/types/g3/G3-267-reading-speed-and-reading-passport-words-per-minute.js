/** G3-267 — Lesetempo und Lesepass: Wörter pro Minute (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4lesetempo'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-267", slug: "reading-speed-and-reading-passport-words-per-minute", mode: "c4lesetempo", band: "G3", exerciseType: "graphing-data",
  i18n: { en: { title: "Reading Speed and Reading Passport: Words per Minute (German)", instruction: "Count the words read, subtract the mistakes and compare two weeks." } },
  skillSentence: { de: { full: "Die Kinder messen ihr Lesetempo in Wörtern pro Minute, zählen Fehler ab und zeigen ihren Fortschritt im Lesepass mit Säulen.", short: "Lesetempo messen und Fortschritt zeigen." } },
});
