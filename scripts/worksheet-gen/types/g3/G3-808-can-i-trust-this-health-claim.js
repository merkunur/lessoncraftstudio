/** G3-808 — Can I Trust This Health Claim? (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.3.5.3; unit g3-healthy-body-healthy-choices). curr-en-t1.js mode 't1-trust'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-808', slug: 'can-i-trust-this-health-claim', mode: 't1-trust', exerciseType: 'healthy-habits', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Can I Trust This Health Claim?", instruction: "Ask who says it and why. Circle trust it, or check it with a trusted grown-up." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-808"));
