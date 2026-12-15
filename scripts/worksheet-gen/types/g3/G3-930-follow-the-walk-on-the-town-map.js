/** G3-930 — Follow the Walk on the Town Map (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.1.B; unit g3-maps-world-and-state; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-930", slug: "follow-the-walk-on-the-town-map", exerciseType: "maps",
  i18n: { en: { title: "Follow the Walk on the Town Map", instruction: "Listen to three walks. Say each one back, follow it on the map, and circle where you are." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-930"));
