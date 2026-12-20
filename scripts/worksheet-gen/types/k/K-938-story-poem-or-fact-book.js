/** K-938 — Story, Poem or Fact Book? (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:types-of-texts, German page in place of K-760; German Vorschule only). vk-de-lit2.js mode 'textsorten'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-938", slug: "story-poem-or-fact-book", mode: "textsorten", exerciseType: "sorting-categories",
  i18n: { en: { title: "Story, Poem or Fact Book? (German)", instruction: "Listen. What kind of text is it? Color the dot under its sign." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-938'));
