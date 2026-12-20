/** K-778 — Gut für morgen: Was hilft der Erde? (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'erde'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "K-778", slug: "good-for-tomorrow-what-helps-the-earth", mode: "erde", band: "K", exerciseType: "recycling",
  i18n: { en: { title: "Good for Tomorrow: What Helps the Earth? (German)", instruction: "Listen and look at the six pictures. Tick the happy or the sad face." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-778'));
