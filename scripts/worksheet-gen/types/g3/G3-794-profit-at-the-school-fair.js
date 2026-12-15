/** G3-794 — Profit at the School Fair (English C3 batch T1, Daily Teaching System, 2026-12-14; D2.Eco.7.3-5; unit g3-community-economy). curr-en-t1.js mode 't1-profit'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-794', slug: 'profit-at-the-school-fair', mode: 't1-profit', exerciseType: 'money', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Profit at the School Fair", instruction: "Find the profit of each stand: money in minus costs. Circle the stand that made more profit." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-794'));
