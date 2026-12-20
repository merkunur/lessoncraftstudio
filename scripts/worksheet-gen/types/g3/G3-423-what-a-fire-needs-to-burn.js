'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-63. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-423", slug: "what-a-fire-needs-to-burn", mode: "feuerdreieck", exerciseType: "science-match",
  i18n: { en: {"title":"What a Fire Needs to Burn: the Fire Triangle (German)","instruction":"Read the fire triangle. Check what the fire is missing."} },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-423'));
