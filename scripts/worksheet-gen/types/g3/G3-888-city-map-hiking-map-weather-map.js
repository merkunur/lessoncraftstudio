'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-31. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-888", slug: "city-map-hiking-map-weather-map", mode: "karten", exerciseType: "maps",
  i18n: { en: {"title":"City Map, Hiking Map, Weather Map: Which Map Helps? (German)","instruction":"Match each question to the map that answers it."} },
});
