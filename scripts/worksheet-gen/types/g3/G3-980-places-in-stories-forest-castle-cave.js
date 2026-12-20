/** G3-980 — Orte in Geschichten: Wald, Schloss und Höhle (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G3-942 (3:setting-shapes-plot); German only). lit-de-litb.js mode 'orte'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-980", slug: "places-in-stories-forest-castle-cave", mode: "orte", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Places in Stories: Forest, Castle and Cave (German)", instruction: "Circle the place. Tick what could happen at a place." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-980'));
