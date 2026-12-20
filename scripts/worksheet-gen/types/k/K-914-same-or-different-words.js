/** K-914 — Same or Different? Listen Closely (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; twin of K-876 (K:same-or-different-words); German Vorschule only). vk-de-lit.js mode 'gleich'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-914", slug: "same-or-different-words", mode: "gleich", exerciseType: "phonological-awareness",
  i18n: { en: { title: "Same or Different? Listen Closely (German)", instruction: "Listen to the two words. Circle the same shapes or the different shapes." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-914'));
