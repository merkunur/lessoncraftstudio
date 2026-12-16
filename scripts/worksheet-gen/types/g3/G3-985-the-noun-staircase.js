/** G3-985 — Die Nomentreppe: Nomen erkennen und großschreiben (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; de-lit-10 (3:noun-staircase); German only). lit-de-litb.js mode 'nomentreppe'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-985", slug: "the-noun-staircase", mode: "nomentreppe", exerciseType: "word-classes",
  i18n: { en: { title: "The Noun Staircase: Spot Nouns, Write Them with a Capital (German)", instruction: "Build two noun staircases. Circle the noun and copy correctly." } },
});
