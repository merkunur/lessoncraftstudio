/** G3-804 — Staying Healthy With Asthma or a Food Allergy (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.1.5.4; unit g3-healthy-body-healthy-choices). curr-en-t1.js mode 't1-condition'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeT1Type({
  id: 'G3-804', slug: 'staying-healthy-with-asthma-or-an-allergy', mode: 't1-condition', exerciseType: 'healthy-habits', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Staying Healthy With Asthma or a Food Allergy", instruction: "Read about the classmate. Circle if each action helps or does not help." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-804"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-804'));
