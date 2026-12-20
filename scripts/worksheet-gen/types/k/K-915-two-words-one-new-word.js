/** K-915 — Two Words Make One New Word (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; twin of K-877 (K:two-words-make-one); German Vorschule only). vk-de-lit.js mode 'komposita'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-915", slug: "two-words-one-new-word", mode: "komposita", exerciseType: "compound-words",
  i18n: { en: { title: "Two Words Make One New Word (German)", instruction: "Say the two words together. Circle the picture of the new word." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-915'));
