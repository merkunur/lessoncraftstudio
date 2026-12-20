/** K-928 — I Show and Tell: Riddles (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:describe-and-say-more, German page in place of K-764; German Vorschule only). vk-de-lit2.js mode 'raetsel'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-928", slug: "show-and-tell-riddles", mode: "raetsel", exerciseType: "word-guess",
  i18n: { en: { title: "I Show and Tell: Riddles (German)", instruction: "Listen to all the clues. Circle the thing that fits every clue." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-928'));
