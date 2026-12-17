'use strict';
// Batch DE-SU-C (German Sachunterricht Klasse 2, 2026-12-17): NEEDS row de-su-25 of
// docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md. German only; factory types/_shared/su-de-2c.js,
// words and facts data/sach/su-de-2c.js; gate qa/verify-de-su-c.js.
const { makeSuDe2cType } = require('../_shared/su-de-2c.js');
module.exports = makeSuDe2cType({
  id: "G2-901", slug: "old-buildings-castle-town-wall-mill", mode: "bau", exerciseType: "maps",
  i18n: { en: {"title":"Old Buildings: Castle, Town Wall and Mill (German)","instruction":"Match each old building to what it was for."} },
});
