/** G3-820 — Looking Back on a Decision (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.5.5.5; unit g3-safe-kind-and-ready-to-help). curr-en-t1.js mode 't1-lookback'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-820', slug: 'looking-back-on-a-decision', mode: 't1-lookback', exerciseType: 'feelings', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Looking Back on a Decision", instruction: "Read the story. Tell what happened to the decider and to others. Then look back on a decision of your own." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-820"));
