/** K-937 — Say More: Making Sentences Longer (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:make-the-sentence-longer, German page in place of K-657; German Vorschule only). vk-de-lit2.js mode 'satzbau'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-937", slug: "say-more-make-the-sentence-longer", mode: "satzbau", exerciseType: "question-words",
  i18n: { en: { title: "Say More: Making Sentences Longer (German)", instruction: "Circle one picture in each row. Say a long sentence." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-937'));
