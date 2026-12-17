'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-28. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-869", slug: "the-potato-plant-tuber-farming", mode: "kartoffel", exerciseType: "plants",
  i18n: { en: {"title":"The Potato: Plant, Tuber and Farming (German)","instruction":"Match the parts of the potato plant. Number the year on the field."} },
});
