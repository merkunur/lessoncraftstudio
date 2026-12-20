/** K-904 — Long Words, Short Words (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; de-lit-2 K:long-and-short-words; German Vorschule only). vk-de-lit.js mode 'wortlaenge'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-904", slug: "long-words-short-words", mode: "wortlaenge", exerciseType: "syllable-split",
  i18n: { en: { title: "Long Words, Short Words (German)", instruction: "Clap both picture words. Circle the longer word." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-904'));
