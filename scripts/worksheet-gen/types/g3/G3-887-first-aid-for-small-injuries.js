'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-30. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-887", slug: "first-aid-for-small-injuries", mode: "erstehilfe", exerciseType: "healthy-habits",
  i18n: { en: {"title":"First Aid for Small Injuries (German)","instruction":"Match each injury to the first step."} },
});
