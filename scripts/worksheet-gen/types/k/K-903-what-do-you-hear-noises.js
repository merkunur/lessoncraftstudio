/** K-903 — What Do You Hear? Noises (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; de-lit-1 K:listening-to-noises; German Vorschule only). vk-de-lit.js mode 'geraeusche'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-903", slug: "what-do-you-hear-noises", mode: "geraeusche", exerciseType: "five-senses",
  i18n: { en: { title: "What Do You Hear? Noises (German)", instruction: "Listen to the noise. Circle the thing that makes it." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-903'));
