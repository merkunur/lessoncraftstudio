/** G1-967 — Blitzwörter: schnell lesen und wiederfinden (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4blitz'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G1-967", slug: "flash-words-read-fast-and-find-again", mode: "c4blitz", band: "G1", exerciseType: "sight-words",
  i18n: { en: { title: "Flash Words: Read Fast and Find Again (German)", instruction: "Circle the words on the flash cards. Count how often two words are in the text." } },
  skillSentence: { de: { full: "Die Kinder lesen häufige kleine Wörter wie und, ist, die und ein auf einen Blick und finden sie in einem Text wieder.", short: "Häufige Wörter auf einen Blick lesen." } },
});
