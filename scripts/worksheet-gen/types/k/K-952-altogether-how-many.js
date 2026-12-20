/** K-952 — Zusammen, wie viele? (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'zusammen'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "K-952", slug: "altogether-how-many", mode: "zusammen", band: "K", exerciseType: "counting-pictures",
  i18n: { en: { title: "Altogether, how many? (German)", instruction: "Listen to the picture story. How many are there altogether? Count them all and circle the number." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-952'));
