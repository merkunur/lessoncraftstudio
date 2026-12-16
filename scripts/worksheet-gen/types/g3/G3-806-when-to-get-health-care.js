/** G3-806 — When to Get Health Care (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.1.5.7; unit g3-healthy-body-healthy-choices). curr-en-t1.js mode 't1-care'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-806', slug: 'when-to-get-health-care', mode: 't1-care', exerciseType: 'healthy-habits', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "When to Get Health Care", instruction: "Read each problem. Circle the care it needs." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-806"));
