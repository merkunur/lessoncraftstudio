/** G3-801 — Make a Claim About the Past With Evidence (English C3 batch T1, Daily Teaching System, 2026-12-14; D2.His.16.3-5; unit g3-using-historical-sources). curr-en-t1.js mode 't1-claim'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-801', slug: 'make-a-claim-about-the-past', mode: 't1-claim', exerciseType: 'reading-comprehension', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Make a Claim About the Past With Evidence", instruction: "Read the claim and the evidence. Circle whether each piece supports the claim." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-801'));
