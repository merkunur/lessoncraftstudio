/** K-920 — Something I Did: Draw and Tell (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; twin of K-678 (K:tell-an-experience); German Vorschule only). vk-de-lit.js mode 'erlebt'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-920", slug: "something-i-did-draw-and-tell", mode: "erlebt", exerciseType: "story-sequencing",
  i18n: { en: { title: "Something I Did: Draw and Tell (German)", instruction: "Draw what happened. Circle how you felt. Tell a friend." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-920'));
