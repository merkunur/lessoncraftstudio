/** G3-803 — The Parts of Wellness (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.1.5.2; unit g3-healthy-body-healthy-choices). curr-en-t1.js mode 't1-wellness'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-803', slug: 'the-parts-of-wellness', mode: 't1-wellness', exerciseType: 'healthy-habits', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "The Parts of Wellness", instruction: "Read each healthy habit. Circle the part of wellness it helps." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-803"));
