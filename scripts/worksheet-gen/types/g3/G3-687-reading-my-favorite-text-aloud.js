/** G3-687 — Meinen Lieblingstext vorlesen (Batch DE-3b, Daily Teaching System Stage F-3, 2026-12-07; line de-3-271; German only). lit-de-3b.js mode 'lieblingstext'. */
'use strict';
const { makeLitDe3bType } = require('../_shared/lit-de-3b.js');
module.exports = makeLitDe3bType({
  id: "G3-687", slug: "reading-my-favorite-text-aloud", mode: "lieblingstext", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Reading My Favorite Text Aloud (German)", instruction: "Choose a passage from your favorite book. Plan a short introduction, fill in the plan and practice. Two listeners fill in the sheet on page 2." } },
});
