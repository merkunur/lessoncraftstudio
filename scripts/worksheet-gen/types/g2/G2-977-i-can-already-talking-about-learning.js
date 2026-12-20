/** G2-977 — Das kann ich schon: über das Lernen sprechen (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'kannschon'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G2-977", slug: "i-can-already-talking-about-learning", mode: "kannschon", band: "G2", exerciseType: "all-about-me",
  i18n: { en: { title: "I Can Already: Talking about Learning (German)", instruction: "Tick what helps learning. Tick what you say in a learning talk." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-977'));
