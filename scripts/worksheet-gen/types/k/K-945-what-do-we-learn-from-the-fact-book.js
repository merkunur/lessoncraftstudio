/** K-945 — What Do We Learn from the Fact Book? (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:fact-text-key-details, German page in place of K-645; German Vorschule only). vk-de-lit2.js mode 'sachtext'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-945", slug: "what-do-we-learn-from-the-fact-book", mode: "sachtext", exerciseType: "animal-fact-file",
  i18n: { en: { title: "What Do We Learn from the Fact Book? (German)", instruction: "Listen to the fact text. Circle the answer." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-945'));
