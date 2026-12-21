/** G2-924 — Was weiß ich jetzt Neues? Vorher und nachher (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4vorher'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-924", slug: "what-do-i-know-now-before-and-after", mode: "c4vorher", band: "G2", exerciseType: "reading-comprehension",
  i18n: { en: { title: "What Do I Know Now? Before and After (German)", instruction: "Tick what is new for Tom and what is really in the text." } },
  skillSentence: { de: { full: "Die Kinder notieren vor dem Lesen, was sie schon wissen, schreiben danach das Neue dazu und schauen zurück, was beim Verstehen geholfen hat.", short: "Vorher wissen, nachher Neues dazulernen." } },
});
// its German check cards (2026-12-21): scripts/worksheet-gen/types/_shared/de-check-items-g5c4.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-924'));
