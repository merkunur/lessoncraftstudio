'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-46. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-903", slug: "weather-in-four-german-cities", mode: "staedtewetter", exerciseType: "graphing-data",
  i18n: { en: {"title":"The Weather in Four German Cities (German)","instruction":"Read the weather table. Find the warmest, wettest and sunniest city."} },
});
