'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-29. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-886", slug: "what-pollutes-the-water", mode: "wasser", exerciseType: "recycling",
  i18n: { en: {"title":"What Pollutes the Water (German)","instruction":"Check where things belong: down the drain or in the bin."} },
});
