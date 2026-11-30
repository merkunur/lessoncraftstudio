/** G2-642 — Richtig abschreiben in fünf Schritten (Batch DE-2a, Daily Teaching System Stage F-3, 2026-11-30; line de-2-199; German only). lit-de-2a.js mode 'abschreiben'. */
'use strict';
const { makeLitDe2aType } = require('../_shared/lit-de-2a.js');
module.exports = makeLitDe2aType({
  id: "G2-642", slug: "copy-correctly-in-five-steps", mode: "abschreiben", exerciseType: "word-building",
  i18n: { en: { title: "Copy Correctly in Five Steps (German)", instruction: "Copy each word group in five steps: read, remember, cover, write, compare. Tick every group without a mistake. Count at the end." } },
});
