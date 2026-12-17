'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-69. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-429", slug: "jobs-for-everyone", mode: "berufe", exerciseType: "reading-comprehension",
  i18n: { en: {"title":"Jobs for Everyone (German)","instruction":"Match each job to its work. Check the sentences."} },
});
