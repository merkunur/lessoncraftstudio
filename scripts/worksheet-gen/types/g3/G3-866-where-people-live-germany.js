'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): German twin of G3-617 (Where People Live and Why, a US map). German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-866", slug: "where-people-live-germany", mode: "wohnen", exerciseType: "maps",
  i18n: { en: {"title":"Where People Live in Germany and Why (German)","instruction":"Read about each area. Check many or few people."} },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-866'));
