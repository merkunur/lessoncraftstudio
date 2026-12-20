/** G3-442 — Oberbegriffe und Unterbegriffe (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4oberbegriffe'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-442", slug: "umbrella-terms-and-their-members", mode: "c4oberbegriffe", band: "G3", exerciseType: "odd-one-out",
  i18n: { en: { title: "Umbrella Terms and Their Members (German)", instruction: "Circle the umbrella term and the word that does not belong." } },
  skillSentence: { de: { full: "Die Kinder finden zu Wortgruppen den Oberbegriff (Möbel, Werkzeug, Obst) und schreiben zu einem Oberbegriff passende Unterbegriffe.", short: "Oberbegriffe und Unterbegriffe finden." } },
});
