/** G3-812 — Speak Up for Health: Make a Message (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.8.5.3, NHES.8.5.4; unit g3-healthy-body-healthy-choices). curr-en-t1.js mode 't1-advocate'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-812', slug: 'speak-up-for-health-make-a-message', mode: 't1-advocate', exerciseType: 'healthy-habits', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Speak Up for Health: Make a Message", instruction: "Match each advocacy skill to its example. Then make your own health message." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-812"));
