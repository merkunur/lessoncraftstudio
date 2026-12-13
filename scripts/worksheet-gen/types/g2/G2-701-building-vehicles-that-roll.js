/** G2-701 — Fahrzeuge bauen, die rollen (Batch SU-2, German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08; lesson de-su-2-035; German only). su-de-2.js mode 'fahrzeug'. */
'use strict';
const { makeSuDe2Type } = require('../_shared/su-de-2.js');
module.exports = makeSuDe2Type({
  id: "G2-701", slug: "building-vehicles-that-roll", mode: "fahrzeug", exerciseType: "science-sort",
  i18n: { en: { title: "Building Vehicles That Roll (German)", instruction: "Where does the car roll farther? Check. Read the question and check. Then test your car and change only one thing each time." } },
});
// NOSO-2 (2026-12-10): a Swedish build prints the Swedish NO/SO page of lesson sv-no-2-052 (noso-sv-2.js mode 'fordon'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').withSwedish2(module.exports, "fordon");
