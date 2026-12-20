'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-53. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-413", slug: "our-district-on-the-map", mode: "landkreis", exerciseType: "maps",
  i18n: { en: {"title":"Our District on the Map (German)","instruction":"Read the district map with its legend. Answer the questions."} },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-413'));
