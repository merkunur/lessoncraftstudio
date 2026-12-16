'use strict';
// Batch DE-SU-B (German Sachunterricht Klasse 1, 2026-12-16): NEEDS row de-su-19 of
// docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md. German only; factory types/_shared/su-de-1b.js,
// words and facts data/sach/su-de-1b.js; gate qa/verify-de-su-b.js.
const { makeSuDe1bType } = require('../_shared/su-de-1b.js');
module.exports = makeSuDe1bType({
  id: "G1-951", slug: "conifers-spruce-pine-fir", mode: "nadel", exerciseType: "plants",
  i18n: { en: { title: "Conifers: Spruce, Pine and Fir (German)", instruction: "Match each twig and cone to its tree. Then find the tree from its riddle." } },
});
