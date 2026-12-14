/** G2-756 — Hundreds: 100 to 900 (English C3 batch T1, Daily Teaching System, 2026-12-14; 2.NBT.A.1.b; unit g2-place-value-to-1000). curr-en-t1.js mode 't1-hundreds'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G2-756', slug: 'hundreds-100-to-900', mode: 't1-hundreds', exerciseType: 'base-ten', gradeBand: 'G2',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Hundreds: 100 to 900", instruction: "Count the hundred-flats. Write how many hundreds, tens and ones. Then write the number." } },
});
