/** G3-818 — Decide Alone or Ask a Grown-Up? (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.5.5.2; unit g3-safe-kind-and-ready-to-help). curr-en-t1.js mode 't1-alonehelp'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-818', slug: 'decide-alone-or-ask-for-help', mode: 't1-alonehelp', exerciseType: 'healthy-habits', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Decide Alone or Ask a Grown-Up?", instruction: "Read each health decision. Circle I can decide, or ask a grown-up." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-818"));
