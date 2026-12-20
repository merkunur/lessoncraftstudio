/** K-917 — Left to Right, Top to Bottom (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; twin of K-667 (K:left-to-right); German Vorschule only). vk-de-lit.js mode 'links'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-917", slug: "left-to-right-top-to-bottom", mode: "links", exerciseType: "letter-knowledge",
  i18n: { en: { title: "Left to Right, Top to Bottom (German)", instruction: "Point to each word as the grown-up reads. Trace the arrows." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-917'));
