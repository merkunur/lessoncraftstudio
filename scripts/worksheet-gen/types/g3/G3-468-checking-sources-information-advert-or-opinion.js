/** G3-468 — Quellen prüfen: Information, Werbung oder Meinung? (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'quellen'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-468", slug: "checking-sources-information-advert-or-opinion", mode: "quellen", band: "G3", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Checking Sources: Information, Advert or Opinion? (German)", instruction: "Tick: information, advert or opinion? Compare two sources." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-468'));
// NOSO-3 (2026-12-21): a Swedish build prints the Swedish NO/SO page of lesson sv-so-3-072; every other build is unchanged.
module.exports = require('../_shared/noso-sv-3.js').withSwedish3(module.exports, "kallkritik");
