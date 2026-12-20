/** K-929 — Ask, Answer and Ask Again (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:keep-a-conversation-going, German page in place of K-762; German Vorschule only). vk-de-lit2.js mode 'nachfragen'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-929", slug: "ask-answer-and-ask-again", mode: "nachfragen", exerciseType: "question-words",
  i18n: { en: { title: "Ask, Answer and Ask Again (German)", instruction: "Listen to the child. Circle the number of the question that fits." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-929'));
