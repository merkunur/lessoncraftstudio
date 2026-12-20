/** K-777 — Stadt oder Land: Was gibt es wo? (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'stadtland'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "K-777", slug: "town-or-country-what-is-where", mode: "stadtland", band: "K", exerciseType: "sorting-categories",
  i18n: { en: { title: "Town or Country: What Is Where? (German)", instruction: "Look at the five pictures. Tick: town or country? Then draw where you live." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-777'));
