/** G2-649 — Wörter mit ß (Batch DE-2a, Daily Teaching System Stage F-3, 2026-11-30; line de-2-206; German only). lit-de-2a.js mode 'sz'. */
'use strict';
const { makeLitDe2aType } = require('../_shared/lit-de-2a.js');
module.exports = makeLitDe2aType({
  id: "G2-649", slug: "words-with-sharp-s-or-ss", mode: "sz", exerciseType: "spelling-rules",
  i18n: { en: { title: "Words with ß (German)", instruction: "Say each word. Before the s, do you hear a short vowel, a long vowel or au, ei, eu? Circle it. Then circle ß or ss and write it in the gap." } },
});
