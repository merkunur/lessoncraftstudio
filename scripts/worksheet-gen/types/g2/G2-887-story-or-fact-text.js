/** G2-887 — Geschichte oder Sachtext? (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G1-792 (1:story-or-information); German only). lit-de-litb.js mode 'sachtext'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G2-887", slug: "story-or-fact-text", mode: "sachtext", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Story or Fact Text? (German)", instruction: "Read the texts and tick the kind. Tick how you can tell." } },
});
