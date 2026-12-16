'use strict';
// Batch DE-SU-B (German Sachunterricht Klasse 1, 2026-12-16): NEEDS row de-su-23 of
// docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md. German only; factory types/_shared/su-de-1b.js,
// words and facts data/sach/su-de-1b.js; gate qa/verify-de-su-b.js.
const { makeSuDe1bType } = require('../_shared/su-de-1b.js');
module.exports = makeSuDe1bType({
  id: "G1-955", slug: "sowing-and-planting-garden-tools", mode: "saeen", exerciseType: "plants",
  i18n: { en: { title: "Sowing and Planting: Steps and Garden Tools (German)", instruction: "Match each garden tool to its name. Number the steps of sowing radishes." } },
});
