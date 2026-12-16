/** G3-819 — Health Decisions: Options and Outcomes (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.5.5.3; unit g3-safe-kind-and-ready-to-help). curr-en-t1.js mode 't1-outcomes'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-819', slug: 'options-and-outcomes', mode: 't1-outcomes', exerciseType: 'science-match', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Health Decisions: Options and Outcomes", instruction: "Read the situation. Draw a line from each choice to what will likely happen." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-819"));
