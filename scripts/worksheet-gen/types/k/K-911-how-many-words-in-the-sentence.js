/** K-911 — How Many Words Are in the Sentence? (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; twin of K-835 (K:how-many-words); German Vorschule only). vk-de-lit.js mode 'woerter'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-911", slug: "how-many-words-in-the-sentence", mode: "woerter", exerciseType: "phonological-awareness",
  i18n: { en: { title: "How Many Words Are in the Sentence? (German)", instruction: "Listen to the sentence. Clap each word. Color one box for each word." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-911'));
