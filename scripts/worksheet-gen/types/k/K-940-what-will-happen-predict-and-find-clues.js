/** K-940 — What Will Happen? Predict and Find Clues (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:predict-and-find-clues, German page in place of K-839; German Vorschule only). vk-de-lit2.js mode 'vermuten'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-940", slug: "what-will-happen-predict-and-find-clues", mode: "vermuten", exerciseType: "story-sequencing",
  i18n: { en: { title: "What Will Happen? Predict and Find Clues (German)", instruction: "Look at the clue. Listen. Circle what will happen." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-940'));
