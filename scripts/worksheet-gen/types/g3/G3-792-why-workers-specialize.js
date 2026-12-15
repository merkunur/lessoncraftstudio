/** G3-792 — Why Workers Specialize (English C3 batch T1, Daily Teaching System, 2026-12-14; D2.Eco.4.3-5; unit g3-community-economy). curr-en-t1.js mode 't1-specialize'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-792', slug: 'why-workers-specialize', mode: 't1-specialize', exerciseType: 'money', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Why Workers Specialize", instruction: "Find how many each way makes in an hour. Circle the way that makes more. Write why." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-792'));
