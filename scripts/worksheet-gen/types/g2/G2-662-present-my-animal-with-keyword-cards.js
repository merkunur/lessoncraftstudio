/** G2-662 — Mein Tier vorstellen: frei sprechen mit Stichwortkarten (Batch DE-2b, Daily Teaching System Stage F-3, 2026-12-07; line de-2-188; German only). lit-de-2b.js mode 'stichwortkarten'. */
'use strict';
const { makeLitDe2bType } = require('../_shared/lit-de-2b.js');
module.exports = makeLitDe2bType({
  id: "G2-662", slug: "present-my-animal-with-keyword-cards", mode: "stichwortkarten", exerciseType: "animal-fact-file",
  i18n: { en: { title: "Presenting My Animal with Keyword Cards (German)", instruction: "Write three keywords about your animal on each card, not whole sentences. Cut out the cards and present your animal freely. Your partner ticks the checklist." } },
});
