'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-26. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-867", slug: "egg-code-organic-free-range-barn", mode: "eier", exerciseType: "science-match",
  i18n: { en: {"title":"The Egg Code: Organic, Free-Range, Barn (German)","instruction":"Read the code on the egg. Match the digit to how the hens live."} },
});
