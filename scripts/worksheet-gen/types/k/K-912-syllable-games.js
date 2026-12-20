/** K-912 — Syllable Games (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; twin of K-836 (K:syllable-blend-take-away-swap); German Vorschule only). vk-de-lit.js mode 'silben'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-912", slug: "syllable-games", mode: "silben", exerciseType: "syllable-split",
  i18n: { en: { title: "Syllable Games (German)", instruction: "Listen to the syllables. Circle the picture of the word." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-912'));
