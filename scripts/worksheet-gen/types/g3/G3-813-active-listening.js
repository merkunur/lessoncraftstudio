/** G3-813 — Active Listening (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.4.5.2; unit g3-safe-kind-and-ready-to-help). curr-en-t1.js mode 't1-listen'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeT1Type({
  id: 'G3-813', slug: 'active-listening', mode: 't1-listen', exerciseType: 'feelings', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Active Listening", instruction: "Read each action. Circle listening or not listening." } },
}));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-813'));
