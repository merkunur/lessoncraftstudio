/** G3-971 — Sätze verbinden: und, aber, weil, denn (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G3-520/G3-521 (3:joining-words); German only). lit-de-litb.js mode 'bindewoerter'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-971", slug: "joining-sentences-und-aber-weil-denn", mode: "bindewoerter", exerciseType: "word-classes",
  i18n: { en: { title: "Joining Sentences: und, aber, weil, denn (German)", instruction: "Tick the joining word that fits from three. Watch the verb." } },
});
