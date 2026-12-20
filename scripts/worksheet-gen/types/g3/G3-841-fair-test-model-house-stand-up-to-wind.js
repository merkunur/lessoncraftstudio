/** G3-841 — A Fair Test: Make Our Model House Stand Up to Wind (English C3 batch T4, Daily Teaching System, 2026-12-15; line 6 3-5-ETS1-3; unit g3-weather-and-climate; American English only). curr-en-t4.js mode 'fairtest'. */
'use strict';
const { makeCurrEnT4Type } = require('../_shared/curr-en-t4.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeCurrEnT4Type({
  id: "G3-841", slug: "fair-test-model-house-stand-up-to-wind", mode: "fairtest", exerciseType: "weather-symbols",
  i18n: { en: { title: "A Fair Test: Make Our Model House Stand Up to Wind", instruction: "Check if each test is fair. Read the class data: what failed first, and which change fixed it? Plan your next change." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-841'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-841'));
