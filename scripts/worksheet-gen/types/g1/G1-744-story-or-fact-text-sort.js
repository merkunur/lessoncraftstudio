/** G1-744 — Berättelse eller faktatext? (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-331; Swedish only). bocker-sv.js mode 'sortera'. */
'use strict';
const { makeBockerType } = require('../_shared/bocker-sv.js');
module.exports = makeBockerType({
  id: "G1-744", slug: "story-or-fact-text-sort", mode: "sortera", exerciseType: "sorting-categories",
  i18n: { en: { title: "Story or Fact Text? (Swedish)", instruction: "Read the sentences. Does the sentence tell what happened to Hugo the hare, or give facts about all hares? Cut out the sentences and glue them under the right card." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-744'));
