/** G2-670 — Meinen Text laut vorlesen und verbessern (Batch DE-2b, Daily Teaching System Stage F-3, 2026-12-07; line de-2-212; German only). lit-de-2b.js mode 'ueberarbeiten'. */
'use strict';
const { makeLitDe2bType } = require('../_shared/lit-de-2b.js');
module.exports = makeLitDe2bType({
  id: "G2-670", slug: "reading-my-text-aloud-and-improving-it", mode: "ueberarbeiten", exerciseType: "picture-writing",
  i18n: { en: { title: "Reading My Text Aloud and Improving It (German)", instruction: "Read Mia's text aloud and check it with the checklist. Then fix what the checklist found: a missing word, new sentence starts, the order or an ending." } },
});
