/** G2-889 — Zwei Fassungen eines Märchens vergleichen (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G2-580/G2-581 (2:two-versions-of-a-tale); German only). lit-de-litb.js mode 'fassungen'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G2-889", slug: "two-versions-of-a-fairy-tale", mode: "fassungen", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Two Versions of a Fairy Tale (German)", instruction: "Read both versions. Tick: Grimm, Perrault or both?" } },
});
