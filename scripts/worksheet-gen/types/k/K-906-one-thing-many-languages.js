/** K-906 — One Thing, Many Languages (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; de-lit-4 K:bilingual-cards; German Vorschule only). vk-de-lit.js mode 'sprachen'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-906", slug: "one-thing-many-languages", mode: "sprachen", exerciseType: "picture-word-cards",
  i18n: { en: { title: "One Thing, Many Languages (German)", instruction: "Say each word in German and in your family language. Draw the flag or a sign for your language." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-906'));
