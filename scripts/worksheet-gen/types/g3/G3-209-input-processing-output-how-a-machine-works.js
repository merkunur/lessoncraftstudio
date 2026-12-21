/** G3-209 — Eingabe, Verarbeitung, Ausgabe: So arbeitet ein Automat (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'eva'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G3-209", slug: "input-processing-output-how-a-machine-works", mode: "eva", band: "G3", exerciseType: "science-sort",
  i18n: { en: { title: "Input, Processing, Output: How a Machine Works (German)", instruction: "Tick and work out what the drinks machine gives out." } },
  skillSentence: { de: { full: "Die Kinder spielen einen Getränkeautomaten nach und ordnen die Schritte von Geräten nach dem EVA-Prinzip (Eingabe, Verarbeitung, Ausgabe).", short: "Das EVA-Prinzip an einem Beispiel." } },
});
