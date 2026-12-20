/** K-771 — My Bean Journal: I Think, I See, I Found Out (English C3 batch T4, Daily Teaching System, 2026-12-15; line 4 P-SCI 2; unit p-theme-plants-gardens; American English only). curr-en-t4.js mode 'journal'. */
'use strict';
const { makeCurrEnT4Type } = require('../_shared/curr-en-t4.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeCurrEnT4Type({
  id: "K-771", slug: "my-bean-journal-i-think-i-see-i-found-out", mode: "journal", exerciseType: "plants",
  i18n: { en: { title: "My Bean Journal: I Think, I See, I Found Out", instruction: "Circle what you think will happen. Draw the bean on day 1, day 5, and day 10. Tell what you found out." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-771'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-771'));
