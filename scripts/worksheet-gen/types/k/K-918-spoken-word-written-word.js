/** K-918 — One Spoken Word, One Written Word (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; twin of K-669 (K:spoken-written-words); German Vorschule only). vk-de-lit.js mode 'wortpunkte'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-918", slug: "spoken-word-written-word", mode: "wortpunkte", exerciseType: "letter-knowledge",
  i18n: { en: { title: "One Spoken Word, One Written Word (German)", instruction: "Circle the word. Put one dot under each word you hear." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-918'));
