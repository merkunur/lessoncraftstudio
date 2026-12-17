'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-61. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-421", slug: "paper-gets-strong-fold-zigzag-roll", mode: "papierprofile", exerciseType: "graphing-data",
  i18n: { en: {"title":"Paper Gets Strong: Fold, Zigzag, Roll (German)","instruction":"Read how many coins each paper bridge carries. Find the strongest shape."} },
});
