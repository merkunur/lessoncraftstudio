/** G3-802 — My Strengths and Supports (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.1.5.1; unit g3-healthy-body-healthy-choices). curr-en-t1.js mode 't1-strengths'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-802', slug: 'my-strengths-and-supports', mode: 't1-strengths', exerciseType: 'all-about-me', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "My Strengths and Supports", instruction: "Name your strengths and the people and places that support you. Plan how a strength helps you stay healthy." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-802"));
