/** G3-790 — Benefits and Costs of a Choice (English C3 batch T1, Daily Teaching System, 2026-12-14; D2.Eco.1.3-5; unit g3-community-economy). curr-en-t1.js mode 't1-choice'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeT1Type({
  id: 'G3-790', slug: 'benefits-and-costs-of-a-choice', mode: 't1-choice', exerciseType: 'science-sort', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Benefits and Costs of a Choice", instruction: "Read the choice. For each card, circle what it is: a benefit or a cost of one choice." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-790'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-790'));
