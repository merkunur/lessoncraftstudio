'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-27. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-868", slug: "value-food-do-not-waste-it", mode: "reste", exerciseType: "science-sort",
  i18n: { en: {"title":"Value Food Instead of Throwing It Away (German)","instruction":"Check: can you still eat it, or must it go?"} },
});
