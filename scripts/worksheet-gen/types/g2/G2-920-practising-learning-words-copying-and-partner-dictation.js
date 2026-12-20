/** G2-920 — Lernwörter üben: Abschreiben und Partnerdiktat (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4lernwoerter'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-920", slug: "practising-learning-words-copying-and-partner-dictation", mode: "c4lernwoerter", band: "G2", exerciseType: "spelling-rules",
  i18n: { en: { title: "Practising Learning Words: Copying and Partner Dictation (German)", instruction: "Order the steps, sort learning words by strategy and tick how partner dictation works." } },
  skillSentence: { de: { full: "Die Kinder üben Lernwörter mit Abschreiben in fünf Schritten und Partnerdiktat und sortieren sie nach Rechtschreibstrategien.", short: "Lernwörter mit Abschreiben und Partnerdiktat üben." } },
});
