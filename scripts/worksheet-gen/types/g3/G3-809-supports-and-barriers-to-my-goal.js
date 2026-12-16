/** G3-809 — Supports and Barriers to My Health Goal (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.6.5.4; unit g3-healthy-body-healthy-choices). curr-en-t1.js mode 't1-barriers'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-809', slug: 'supports-and-barriers-to-my-goal', mode: 't1-barriers', exerciseType: 'healthy-habits', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Supports and Barriers to My Health Goal", instruction: "Read the goal. Circle support or barrier. Plan a way around a barrier." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-809"));
