/** G3-800 — Three Sources About a Flood: Ask and Answer (English C3 batch T1, Daily Teaching System, 2026-12-14; D2.His.12.3-5; unit g3-using-historical-sources). curr-en-t1.js mode 't1-flood'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-800', slug: 'questions-from-three-sources', mode: 't1-flood', exerciseType: 'reading-comprehension', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Three Sources About a Flood: Ask and Answer", instruction: "Look at the three sources. Circle the source that best answers each question." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-800'));
