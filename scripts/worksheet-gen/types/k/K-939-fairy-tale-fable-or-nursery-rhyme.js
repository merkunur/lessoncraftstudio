/** K-939 — Fairy Tale, Fable or Nursery Rhyme? (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:fairy-tale-fable-rhyme, German page in place of K-833; German Vorschule only). vk-de-lit2.js mode 'maerchen'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-939", slug: "fairy-tale-fable-or-nursery-rhyme", mode: "maerchen", exerciseType: "sorting-categories",
  i18n: { en: { title: "Fairy Tale, Fable or Nursery Rhyme? (German)", instruction: "Listen. Is it a fairy tale, a fable or a nursery rhyme? Color the dot." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-939'));
