/** K-953 — Weiterzählen ab der Kiste (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'weiterzaehlen'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "K-953", slug: "count-on-from-the-crate", mode: "weiterzaehlen", band: "K", exerciseType: "counting-pictures",
  i18n: { en: { title: "Count on from the crate (German)", instruction: "The crate shows how many are inside. Count on from that number and circle how many there are altogether." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-953'));
