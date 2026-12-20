/** K-950 — Our Project: Ask, Search, Find, Show (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:class-research-plan, German page in place of K-844; German Vorschule only). vk-de-lit2.js mode 'projekt'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-950", slug: "our-project-ask-search-find-show", mode: "projekt", exerciseType: "picture-writing",
  i18n: { en: { title: "Our Project: Ask, Search, Find, Show (German)", instruction: "Circle your question. Circle where we look. Draw what we found." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-950'));
