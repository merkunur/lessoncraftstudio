/** G3-712 — Die Stockwerke des Waldes (Batch SU-3, German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08; lesson de-su-3-005; German only). su-de-3.js mode 'wald'. */
'use strict';
const { makeSuDe3Type } = require('../_shared/su-de-3.js');
module.exports = makeSuDe3Type({
  id: "G3-712", slug: "the-layers-of-the-forest", mode: "wald", exerciseType: "habitats",
  i18n: { en: { title: "The Layers of the Forest (German)", instruction: "Write the letter of each forest layer from the picture. Then write in which layer each thing is found." } },
});
// NOSO-2 (2026-12-10): a Swedish build prints the Swedish NO/SO page of lesson sv-no-2-035 (noso-sv-2.js mode 'skikt'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').withSwedish2(module.exports, "skikt");
