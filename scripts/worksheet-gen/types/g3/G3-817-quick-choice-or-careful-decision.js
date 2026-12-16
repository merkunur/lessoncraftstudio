/** G3-817 — Quick Choice or Careful Decision? (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.5.5.1; unit g3-safe-kind-and-ready-to-help). curr-en-t1.js mode 't1-quickcareful'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-817', slug: 'quick-choice-or-careful-decision', mode: 't1-quickcareful', exerciseType: 'healthy-habits', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Quick Choice or Careful Decision?", instruction: "Read each situation. Circle quick choice or careful decision." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-817"));
