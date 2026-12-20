'use strict';
// Batch DE-SU-B (German Sachunterricht Klasse 1, 2026-12-16): NEEDS row de-su-35 of
// docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md. German only; factory types/_shared/su-de-1b.js,
// words and facts data/sach/su-de-1b.js; gate qa/verify-de-su-b.js.
const { makeSuDe1bType } = require('../_shared/su-de-1b.js');
module.exports = makeSuDe1bType({
  id: "G1-959", slug: "places-in-our-town", mode: "ort", exerciseType: "maps",
  i18n: { en: { title: "Places in Our Town (German)", instruction: "Match each place to what people do there." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-959'));
