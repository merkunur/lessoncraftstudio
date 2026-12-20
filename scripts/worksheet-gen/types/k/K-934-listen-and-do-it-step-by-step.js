/** K-934 — Listen and Do It: Step by Step (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:follow-steps-in-order, German page in place of K-830; German Vorschule only). vk-de-lit2.js mode 'schritte'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-934", slug: "listen-and-do-it-step-by-step", mode: "schritte", exerciseType: "read-and-do",
  i18n: { en: { title: "Listen and Do It: Step by Step (German)", instruction: "Listen to all the steps. Then do them in order." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-934'));
