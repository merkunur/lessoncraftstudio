'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-45. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-902", slug: "beautiful-like-in-the-advert", mode: "werbung", exerciseType: "reading-comprehension",
  i18n: { en: {"title":"Beautiful Like in the Advert? (German)","instruction":"Compare the real photo with the advert photo. Check what was changed."} },
});
