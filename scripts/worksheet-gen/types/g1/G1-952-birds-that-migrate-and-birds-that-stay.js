'use strict';
// Batch DE-SU-B (German Sachunterricht Klasse 1, 2026-12-16): NEEDS row de-su-20 of
// docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md. German only; factory types/_shared/su-de-1b.js,
// words and facts data/sach/su-de-1b.js; gate qa/verify-de-su-b.js.
const { makeSuDe1bType } = require('../_shared/su-de-1b.js');
module.exports = makeSuDe1bType({
  id: "G1-952", slug: "birds-that-migrate-and-birds-that-stay", mode: "zug", exerciseType: "science-sort",
  i18n: { en: { title: "Birds That Fly South and Birds That Stay (German)", instruction: "Does the bird fly away in autumn or stay here? Check." } },
});
