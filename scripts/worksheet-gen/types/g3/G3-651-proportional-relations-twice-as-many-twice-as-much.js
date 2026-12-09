/** G3-651 — Proportionella samband: dubbelt så många, dubbelt så mycket (Batch SV, Daily Teaching System Stage E-2, 2026-11-26; Swedish only, new:samband-slump-statistik). e2-math-sv.js mode 'sv-proportion'. */
'use strict';
const { makeSvType } = require('../_shared/e2-math-sv.js');
module.exports = makeSvType({
  id: 'G3-651', slug: 'proportional-relations-twice-as-many-twice-as-much', mode: 'sv-proportion', exerciseType: 'number-charts', gradeBand: 'G3',
  i18n: { en: { title: "Proportional Relations: Twice as Many, Twice as Much", instruction: "In each table all the things cost the same. Fill in the tables. Work out the recipe for other numbers of people. Circle the right words in the sentences." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-651'));
