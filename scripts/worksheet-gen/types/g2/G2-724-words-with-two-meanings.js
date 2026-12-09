/** G2-724 — Ord med två betydelser (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-367; Swedish only). ord-sv-2a.js mode 'tvabet'. */
'use strict';
const { makeOrdSv2aType } = require('../_shared/ord-sv-2a.js');
module.exports = makeOrdSv2aType({
  id: "G2-724", slug: "words-with-two-meanings", mode: "tvabet", exerciseType: "picture-vocabulary",
  i18n: { en: { title: "Words with Two Meanings (Swedish)", instruction: "Read the sentence. What does the word mean here? Tick the picture that fits." } },
});
