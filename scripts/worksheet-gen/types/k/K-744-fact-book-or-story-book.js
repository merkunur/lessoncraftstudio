/** K-744 — Faktabok eller sagobok? (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-K-287; Swedish only). bocker-sv.js mode 'faktasaga'. */
'use strict';
const { makeBockerType } = require('../_shared/bocker-sv.js');
module.exports = makeBockerType({
  id: "K-744", slug: "fact-book-or-story-book", mode: "faktasaga", exerciseType: "sorting-categories",
  i18n: { en: { title: "Fact Book or Storybook? (Swedish)", instruction: "Listen as your teacher says what the bear does. Is it real or made up? Draw a line from the picture to the fact book or the storybook." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'K-744'));
