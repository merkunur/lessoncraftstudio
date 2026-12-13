/** G2-691 — Was löst sich in Wasser? (Batch SU-2, German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08; lesson de-su-2-022; German only). su-de-2.js mode 'loesen'. */
'use strict';
const { makeSuDe2Type } = require('../_shared/su-de-2.js');
module.exports = makeSuDe2Type({
  id: "G2-691", slug: "what-dissolves-in-water", mode: "loesen", exerciseType: "science-sort",
  i18n: { en: { title: "What Dissolves in Water? (German)", instruction: "Stir all six substances into water. Does the substance dissolve? Check. Then check where the oil stays." } },
});
// NOSO-2 (2026-12-10): a Swedish build prints the Swedish NO/SO page of lesson sv-no-2-044 (noso-sv-2.js mode 'losa'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').withSwedish2(module.exports, "losa");
