/** G2-757 — Who Does What? Working Together in Town (English C3 batch T1, Daily Teaching System, 2026-12-14; D2.Civ.6.K-2; unit g2-our-class-and-community). curr-en-t1.js mode 't1-cleanup'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeT1Type({
  id: 'G2-757', slug: 'who-does-what-on-clean-up-day', mode: 't1-cleanup', exerciseType: 'science-match', gradeBand: 'G2',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Who Does What? Working Together in Town", instruction: "Read the story. Draw a line from each job to who does it." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-757'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-757'));
