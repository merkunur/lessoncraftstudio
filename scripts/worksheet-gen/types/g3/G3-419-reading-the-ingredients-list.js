'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-59. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-419", slug: "reading-the-ingredients-list", mode: "zutaten", exerciseType: "reading-comprehension",
  i18n: { en: {"title":"Reading the Ingredients List: Sugar and Allergens (German)","instruction":"Read the pack. Find the sugar and the allergens."} },
});
