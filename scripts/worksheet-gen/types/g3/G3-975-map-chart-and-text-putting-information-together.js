/** G3-975 — Karte, Schaubild und Text: Informationen verbinden (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G3-510/G3-511 (3:maps-diagrams-photos); German only). lit-de-litb.js mode 'karte'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-975", slug: "map-chart-and-text-putting-information-together", mode: "karte", exerciseType: "maps",
  i18n: { en: { title: "Map, Chart and Text: Putting Information Together (German)", instruction: "Read the text and the map. Write the square or circle." } },
});
