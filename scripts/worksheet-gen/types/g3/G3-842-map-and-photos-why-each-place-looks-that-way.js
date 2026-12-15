/** G3-842 — Map and Photos: Why Each Place Looks That Way (English C3 batch T4, Daily Teaching System, 2026-12-15; line 10 D2.Geo.2.3-5; unit g3-maps-world-and-state; American English only). curr-en-t4.js mode 'mapphoto'. */
'use strict';
const { makeCurrEnT4Type } = require('../_shared/curr-en-t4.js');
module.exports = makeCurrEnT4Type({
  id: "G3-842", slug: "map-and-photos-why-each-place-looks-that-way", mode: "mapphoto", exerciseType: "maps",
  i18n: { en: { title: "Map and Photos: Why Each Place Looks That Way", instruction: "Write the letter of each photo’s spot on the map. Then check why the place looks that way." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-842'));
