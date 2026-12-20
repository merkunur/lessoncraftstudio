/** G2-921 — Häufige Wörter sicher schreiben (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4lacs2'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-921", slug: "writing-frequent-words-correctly", mode: "c4lacs2", band: "G2", exerciseType: "sight-words",
  i18n: { en: { title: "Writing Frequent Words Correctly (German)", instruction: "Circle, fill the gap with the word that fits and practise with read, cover, write, check." } },
  skillSentence: { de: { full: "Die Kinder schreiben häufige Wörter wie sind, sie, hat, war und sehr sicher: lesen, abdecken, schreiben und prüfen.", short: "Häufige Wörter sicher schreiben." } },
});
