/** G3-797 — Questions About People Who Made a Change (English C3 batch T1, Daily Teaching System, 2026-12-14; D2.His.3.3-5; unit g3-using-historical-sources). curr-en-t1.js mode 't1-changemaker'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-797', slug: 'questions-about-people-who-made-a-change', mode: 't1-changemaker', exerciseType: 'reading-comprehension', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Questions About People Who Made a Change", instruction: "Read about the people who made a change. Write three questions to research." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-797'));
