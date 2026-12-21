/** G2-923 — Unklare Wörter klären: Satz, Bild oder Nachfragen (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4unklar'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-923", slug: "clearing-up-unclear-words-sentence-picture-or-asking", mode: "c4unklar", band: "G2", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Clearing Up Unclear Words: Sentence, Picture or Asking (German)", instruction: "Read two texts. Tick for every marked word how you clear it up and what it means." } },
  skillSentence: { de: { full: "Die Kinder markieren beim Lesen unklare Wörter und klären sie aus dem Satz, mit dem Bild oder durch Nachfragen.", short: "Unklare Wörter beim Lesen klären." } },
});
// its German check cards (2026-12-21): scripts/worksheet-gen/types/_shared/de-check-items-g5c4.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-923'));
