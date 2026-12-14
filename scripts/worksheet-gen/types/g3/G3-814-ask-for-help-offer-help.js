/** G3-814 — Ask for Help, Offer Help (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.4.5.3; unit g3-safe-kind-and-ready-to-help). curr-en-t1.js mode 't1-help'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-814', slug: 'ask-for-help-offer-help', mode: 't1-help', exerciseType: 'feelings', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Ask for Help, Offer Help", instruction: "Read each situation. Circle the clear, kind thing to say." } },
});
