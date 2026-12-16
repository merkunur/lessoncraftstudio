/** G3-986 — Sprachen vergleichen: ein Wort in vielen Sprachen (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; de-lit-11 (3:compare-languages); German only). lit-de-litb.js mode 'sprachen'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-986", slug: "comparing-languages-one-word-in-many-languages", mode: "sprachen", exerciseType: "picture-vocabulary",
  i18n: { en: { title: "Comparing Languages: One Word in Many Languages (German)", instruction: "Write each word in the right row: English, Dutch, Swedish." } },
});
