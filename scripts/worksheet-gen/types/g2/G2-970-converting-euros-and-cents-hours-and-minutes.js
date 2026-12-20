/** G2-970 — Euro und Cent, Stunden und Minuten umwandeln (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'umwandeln'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G2-970", slug: "converting-euros-and-cents-hours-and-minutes", mode: "umwandeln", band: "G2", exerciseType: "measurement",
  i18n: { en: { title: "Converting euros and cents, hours and minutes (German)", instruction: "Convert hours to minutes and days to hours. Circle the unit that fits." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-970'));
