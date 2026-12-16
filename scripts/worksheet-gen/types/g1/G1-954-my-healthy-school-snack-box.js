'use strict';
// Batch DE-SU-B (German Sachunterricht Klasse 1, 2026-12-16): NEEDS row de-su-22 of
// docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md. German only; factory types/_shared/su-de-1b.js,
// words and facts data/sach/su-de-1b.js; gate qa/verify-de-su-b.js.
const { makeSuDe1bType } = require('../_shared/su-de-1b.js');
module.exports = makeSuDe1bType({
  id: "G1-954", slug: "my-healthy-school-snack-box", mode: "pausenbrot", exerciseType: "healthy-habits",
  i18n: { en: { title: "My Healthy School Snack Box (German)", instruction: "Pack your snack box. Which part of the food circle does each food belong to?" } },
});
