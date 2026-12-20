/** G3-440 — Verlängern und Doppelkonsonant: gemischt trainieren (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4verlaengern'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-440", slug: "lengthening-and-double-consonants-mixed-training", mode: "c4verlaengern", band: "G3", exerciseType: "spelling-rules",
  i18n: { en: { title: "Lengthening and Double Consonants: Mixed Training (German)", instruction: "Lengthen it yourself, circle and decide: double consonant or not?" } },
  skillSentence: { de: { full: "Die Kinder verlängern Wörter (Rad – Räder, kalt – kälter), um den Endbuchstaben zu hören, und schreiben nach kurzem Vokal den doppelten Mitlaut.", short: "Verlängern und Mitlaut verdoppeln." } },
});
