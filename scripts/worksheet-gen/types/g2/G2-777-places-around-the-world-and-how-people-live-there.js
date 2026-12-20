/** G2-777 — Places Around the World and How People Live There (English C3 batch T4, Daily Teaching System, 2026-12-15; line 7 D2.Geo.6.K-2; unit g2-communities-near-and-far; American English only). curr-en-t4.js mode 'places'. */
'use strict';
const { makeCurrEnT4Type } = require('../_shared/curr-en-t4.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeCurrEnT4Type({
  id: "G2-777", slug: "places-around-the-world-and-how-people-live-there", mode: "places", exerciseType: "maps",
  i18n: { en: { title: "Places Around the World and How People Live There", instruction: "Read the place cards. Write the letter of the place each sentence tells about." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-777'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-777'));
