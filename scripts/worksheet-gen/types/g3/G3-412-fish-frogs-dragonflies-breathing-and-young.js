'use strict';
// Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS row de-su-51. German only; factory types/_shared/su-de-3d.js,
// words and facts data/sach/su-de-3d*.js; gate qa/verify-de-su-d.js.
const { makeSuDe3dType } = require('../_shared/su-de-3d.js');
module.exports = makeSuDe3dType({
  id: "G3-412", slug: "fish-frogs-dragonflies-breathing-and-young", mode: "wassertiere", exerciseType: "animal-life-cycles",
  i18n: { en: {"title":"Fish, Frogs, Dragonflies: Breathing and Young (German)","instruction":"Check how the animals breathe and where they lay their eggs."} },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-412'));
