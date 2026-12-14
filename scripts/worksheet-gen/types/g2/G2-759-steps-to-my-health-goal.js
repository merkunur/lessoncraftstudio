/** G2-759 — Steps to My Health Goal (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.6.2.4; unit g2-healthy-choices-and-goals). curr-en-t1.js mode 't1-goalsteps'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G2-759', slug: 'steps-to-my-health-goal', mode: 't1-goalsteps', exerciseType: 'healthy-habits', gradeBand: 'G2',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Steps to My Health Goal", instruction: "Read the goal. Circle if each step helps or does not help." } },
});
