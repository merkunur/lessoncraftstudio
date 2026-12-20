/** K-946 — Pictures That Explain Something (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:pictures-and-text, German page in place of K-647; German Vorschule only). vk-de-lit2.js mode 'erklaerbild'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-946", slug: "pictures-that-explain-something", mode: "erklaerbild", exerciseType: "plants",
  i18n: { en: { title: "Pictures That Explain Something (German)", instruction: "Follow the arrow. Circle the number." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-946'));
