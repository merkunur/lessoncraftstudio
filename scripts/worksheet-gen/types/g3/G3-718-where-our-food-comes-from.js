/** G3-718 — Woher unsere Lebensmittel kommen (Batch SU-3, German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08; lesson de-su-3-012; German only). su-de-3.js mode 'saison'. */
'use strict';
const { makeSuDe3Type } = require('../_shared/su-de-3.js');
module.exports = makeSuDe3Type({
  id: "G3-718", slug: "where-our-food-comes-from", mode: "saison", exerciseType: "science-sort",
  i18n: { en: { title: "Where Our Food Comes From (German)", instruction: "Read the harvest calendar and check yes or no. Then check whether each food grows here or comes from far away." } },
});
// NOSO-2 (2026-12-10): a Swedish build prints the Swedish NO/SO page of lesson sv-so-2-058 (noso-sv-2.js mode 'maten'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').withSwedish2(module.exports, "maten");
