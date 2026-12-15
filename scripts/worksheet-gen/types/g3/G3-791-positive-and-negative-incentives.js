/** G3-791 — Positive and Negative Incentives (English C3 batch T1, Daily Teaching System, 2026-12-14; D2.Eco.2.3-5; unit g3-community-economy). curr-en-t1.js mode 't1-incentives'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-791', slug: 'positive-and-negative-incentives', mode: 't1-incentives', exerciseType: 'science-sort', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Positive and Negative Incentives", instruction: "Read each incentive. Circle positive or negative." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-791'));
