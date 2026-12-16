'use strict';
// Batch DE-SU-B (German Sachunterricht Klasse 1, 2026-12-16): NEEDS row de-su-21 of
// docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md. German only; factory types/_shared/su-de-1b.js,
// words and facts data/sach/su-de-1b.js; gate qa/verify-de-su-b.js.
const { makeSuDe1bType } = require('../_shared/su-de-1b.js');
module.exports = makeSuDe1bType({
  id: "G1-953", slug: "my-body-belongs-to-me", mode: "koerper", exerciseType: "all-about-me",
  i18n: { en: { title: "My Body Belongs to Me: Naming Body Parts (German)", instruction: "Write the right number by each word. Check true or false." } },
});
