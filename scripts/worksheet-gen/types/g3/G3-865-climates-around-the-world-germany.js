'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): German twin of G3-591 (Climates Around the World, °F/inches). German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-865", slug: "climates-around-the-world-germany", mode: "klima", exerciseType: "science-sort",
  i18n: { en: {"title":"Climate Zones of the Earth in °C and mm (German)","instruction":"Read the values of the places. Check what the climate is like."} },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-865'));
