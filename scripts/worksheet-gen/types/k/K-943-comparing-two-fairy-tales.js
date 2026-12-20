/** K-943 — Comparing Two Fairy Tales (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:compare-two-stories, German page in place of K-686; German Vorschule only). vk-de-lit2.js mode 'vergleich'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-943", slug: "comparing-two-fairy-tales", mode: "vergleich", exerciseType: "sorting-categories",
  i18n: { en: { title: "Comparing Two Fairy Tales (German)", instruction: "In which fairy tale is it? Color the dot." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-943'));
