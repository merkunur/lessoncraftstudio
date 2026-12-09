/** K-702 — My Bean Seed Journal (Batch K, Daily Teaching System Stage D-5, 2026-11-23; science en-K-024). dk-kinder.js mode 'seed'. English only. */
'use strict';
const { makeDkKinderType } = require('../_shared/dk-kinder.js');
// German page (Batch SU-1, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-1-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeDkKinderType({
  id: 'K-702', slug: 'my-bean-seed-journal', mode: 'seed', exerciseType: 'plants',
  difficulty: {"1":{},"2":{"taller":true},"3":{"taller":true,"leaves":true}},
  i18n: { en: { title: "My Bean Seed Journal", instruction: "Look at our bean seed every few days. Write the day, draw what you see in the cup, and circle taller or the same." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-702'));
