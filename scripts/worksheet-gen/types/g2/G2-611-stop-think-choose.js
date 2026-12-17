/** G2-611 — Stop, Think, Choose (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; health en-2-023). dk-g2-health.js mode 'g2-safety'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2-health.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG2Type({
  id: 'G2-611', slug: 'stop-think-choose', mode: 'g2-safety', exerciseType: 'healthy-habits',
  difficulty: {"1":{"pairs":2},"2":{"pairs":4},"3":{"pairs":4,"rule":true}},
  i18n: { en: { title: "Stop, Think, Choose", instruction: "Circle the safe choice in each pair. Write what could happen next." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-611'));
