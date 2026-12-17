'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-58. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-418", slug: "history-in-films-was-it-really-like-that", mode: "filmgeschichte", exerciseType: "reading-comprehension",
  i18n: { en: {"title":"Knights in Films: How Was It Really? (German)","instruction":"Check: really like that, or made up?"} },
});
