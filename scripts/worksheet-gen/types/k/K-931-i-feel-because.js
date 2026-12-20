/** K-931 — I Feel …, Because … (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:speak-clearly, German page in place of K-765; German Vorschule only). vk-de-lit2.js mode 'gefuehl'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-931", slug: "i-feel-because", mode: "gefuehl", exerciseType: "feelings",
  i18n: { en: { title: "I Feel …, Because … (German)", instruction: "Listen to the sentence. Color the dot under the feeling that fits." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-931'));
