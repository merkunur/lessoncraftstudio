'use strict';
// Batch DE-SU-C (German Sachunterricht Klasse 2, 2026-12-17): NEEDS row de-su-38 of
// docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md. German only; factory types/_shared/su-de-2c.js,
// words and facts data/sach/su-de-2c.js; gate qa/verify-de-su-c.js.
const { makeSuDe2cType } = require('../_shared/su-de-2c.js');
module.exports = makeSuDe2cType({
  id: "G2-904", slug: "paediatrician-or-dentist", mode: "arzt", exerciseType: "healthy-habits",
  i18n: { en: {"title":"To the Paediatrician or the Dentist? (German)","instruction":"Check where each child should go."} },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-904'));
