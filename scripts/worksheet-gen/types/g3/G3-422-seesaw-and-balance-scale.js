'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-62. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-422", slug: "seesaw-and-balance-scale", mode: "gleichgewicht", exerciseType: "science-match",
  i18n: { en: {"title":"Seesaw and Balance Scale (German)","instruction":"Look at each seesaw. Check which side goes down."} },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-422'));
// NOSO-3 (2026-12-21): a Swedish build prints the Swedish NO/SO page of lesson sv-no-3-062; every other build is unchanged.
module.exports = require('../_shared/noso-sv-3.js').withSwedish3(module.exports, "balans");
