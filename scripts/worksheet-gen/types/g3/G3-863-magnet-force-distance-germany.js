'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): German twin of G3-586 (Magnet Force from a Distance, inches). German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-863", slug: "magnet-force-distance-germany", mode: "magnet", exerciseType: "measurement",
  i18n: { en: {"title":"Magnet Force from a Distance in Centimetres (German)","instruction":"Read the ruler where the clip moves. Compare the magnets."} },
});
