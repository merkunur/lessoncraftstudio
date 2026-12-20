/** K-947 — Step by Step: a Picture How-To (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:numbered-steps-how-to, German page in place of K-843; German Vorschule only). vk-de-lit2.js mode 'anleitung'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-947", slug: "step-by-step-a-picture-how-to", mode: "anleitung", exerciseType: "read-and-do",
  i18n: { en: { title: "Step by Step: a Picture How-To (German)", instruction: "Listen to the steps. Write 1, 2, 3 … under the pictures." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-947'));
