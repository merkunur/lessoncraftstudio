/** G3-446 — Wortstamm und Ableiten: ä oder e, äu oder eu? (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'wortstamm'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-446", slug: "word-stem-and-deriving-or-e-u-or-eu", mode: "wortstamm", band: "G3", exerciseType: "word-parts",
  i18n: { en: { title: "Word Stem and Deriving: ä or e, äu or eu? (German)", instruction: "Circle: ä or e, äu or eu? Find the odd one out." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-446'));
