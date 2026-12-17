'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-70. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-430", slug: "comparing-ways-to-travel", mode: "verkehrsmittel", exerciseType: "reading-comprehension",
  i18n: { en: {"title":"Comparing Ways to Travel (German)","instruction":"Read the table. Check which way to travel fits best."} },
});
