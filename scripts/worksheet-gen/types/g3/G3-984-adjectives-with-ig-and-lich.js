/** G3-984 — Adjektive mit -ig und -lich (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; de-lit-9 (3:adjective-suffixes-ig-lich); German only). lit-de-litb.js mode 'iglich'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-984", slug: "adjectives-with-ig-and-lich", mode: "iglich", exerciseType: "word-parts",
  i18n: { en: { title: "Adjectives with -ig and -lich (German)", instruction: "Make an adjective from the noun in brackets. Write it in the gap." } },
});
