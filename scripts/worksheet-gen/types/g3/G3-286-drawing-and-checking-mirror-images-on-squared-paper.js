/** G3-286 — Spiegelbilder auf Karopapier zeichnen und prüfen (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'spiegeln'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G3-286", slug: "drawing-and-checking-mirror-images-on-squared-paper", mode: "spiegeln", band: "G3", exerciseType: "symmetry",
  i18n: { en: { title: "Drawing and checking mirror images on squared paper (German)", instruction: "Find and draw mirror images at a distance from the axis and check whether they are right." } },
  skill: { full: "Die Kinder zeichnen Spiegelbilder auf Karopapier, zählen Kästchen bis zur Achse und prüfen mit dem Spiegel.", short: "Spiegelbilder auf Karopapier zeichnen und prüfen." },
});
