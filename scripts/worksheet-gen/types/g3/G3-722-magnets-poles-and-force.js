/** G3-722 — Magnete: Pole und Kraft (Batch SU-3, German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08; lesson de-su-3-017; German only). su-de-3.js mode 'magnet'. */
'use strict';
const { makeSuDe3Type } = require('../_shared/su-de-3.js');
module.exports = makeSuDe3Type({
  id: "G3-722", slug: "magnets-poles-and-force", mode: "magnet", exerciseType: "science-match",
  i18n: { en: { title: "Magnets: Poles and Force (German)", instruction: "Check: do the magnets attract or repel? Then read the measurements and check the strongest magnet." } },
});
// NOSO-2 (2026-12-10): a Swedish build prints the Swedish NO/SO page of lesson sv-no-2-050 (noso-sv-2.js mode 'magnet'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').withSwedish2(module.exports, "magnet");
