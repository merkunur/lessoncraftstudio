/** K-951 — I Choose a Book (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:choose-a-book-and-read, German page in place of K-894; German Vorschule only). vk-de-lit2.js mode 'buchwahl'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-951", slug: "i-choose-a-book", mode: "buchwahl", exerciseType: "matching",
  i18n: { en: { title: "I Choose a Book (German)", instruction: "Listen to the wish. Circle the book that fits." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-951'));
