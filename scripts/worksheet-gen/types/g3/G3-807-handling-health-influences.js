/** G3-807 — Handling Health Influences (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.2.5.4; unit g3-healthy-body-healthy-choices). curr-en-t1.js mode 't1-strategies'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-807', slug: 'handling-health-influences', mode: 't1-strategies', exerciseType: 'healthy-habits', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Handling Health Influences", instruction: "Read each influence. Circle every good way to handle it." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-807"));
