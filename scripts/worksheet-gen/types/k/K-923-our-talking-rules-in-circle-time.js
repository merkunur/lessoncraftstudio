/** K-923 — Our Talking Rules in Circle Time (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:talk-rules, German page in place of K-761; German Vorschule only). vk-de-lit2.js mode 'regeln'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-923", slug: "our-talking-rules-in-circle-time", mode: "regeln", exerciseType: "picture-word-cards",
  i18n: { en: { title: "Our Talking Rules in Circle Time (German)", instruction: "Look at the child on the right. Does it keep our rules? Color the thumb." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-923'));
