/** G3-793 — Barter or Money? Trading for What You Want (English C3 batch T1, Daily Teaching System, 2026-12-14; D2.Eco.5.3-5; unit g3-community-economy). curr-en-t1.js mode 't1-barter'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-793', slug: 'barter-or-money', mode: 't1-barter', exerciseType: 'money', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Barter or Money? Trading for What You Want", instruction: "Find the trades that get Sam what he wants. Write them in order." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-793'));
