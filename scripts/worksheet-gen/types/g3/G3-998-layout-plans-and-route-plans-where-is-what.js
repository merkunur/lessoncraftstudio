/** G3-998 — Lageplan und Wegeplan: Wo liegt was? (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'lageplan'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G3-998", slug: "layout-plans-and-route-plans-where-is-what", mode: "lageplan", band: "G3", exerciseType: "maps",
  i18n: { en: { title: "Layout plans and route plans: where is what? (German)", instruction: "The child looks the way the arrow points. Circle what is in front, behind, left and right." } },
});
