'use strict';
// Batch DE-SU-B (German Sachunterricht Klasse 1, 2026-12-16): NEEDS row de-su-33 of
// docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md. German only; factory types/_shared/su-de-1b.js,
// words and facts data/sach/su-de-1b.js; gate qa/verify-de-su-b.js.
const { makeSuDe1bType } = require('../_shared/su-de-1b.js');
module.exports = makeSuDe1bType({
  id: "G1-957", slug: "birds-at-the-bird-feeder", mode: "futterhaus", exerciseType: "science-match",
  i18n: { en: { title: "Birds at the Bird Feeder (German)", instruction: "Use the bird key. Check which bird it is. Count the birds at the feeder." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-957'));
