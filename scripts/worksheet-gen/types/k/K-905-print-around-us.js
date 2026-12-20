/** K-905 — Print Around Us (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; de-lit-3 K:print-around-us; German Vorschule only). vk-de-lit.js mode 'schrift'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-905", slug: "print-around-us", mode: "schrift", exerciseType: "letter-knowledge",
  i18n: { en: { title: "Print Around Us (German)", instruction: "Circle every place where something is written." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-905'));
