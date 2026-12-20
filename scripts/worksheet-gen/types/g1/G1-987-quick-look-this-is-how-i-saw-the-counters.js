/** G1-987 — Blitzblick: So habe ich die Plättchen gesehen (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'blitzwie'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G1-987", slug: "quick-look-this-is-how-i-saw-the-counters", mode: "blitzwie", band: "G1", exerciseType: "counting-frames",
  i18n: { en: { title: "Quick look: this is how I saw the counters (German)", instruction: "Look briefly, tick how you saw them and write it down yourself." } },
  skill: { full: "Die Kinder erfassen Plättchen im Zwanzigerfeld auf einen Blick und beschreiben, wie sie die Anzahl gesehen haben.", short: "Anzahlen auf einen Blick sehen und beschreiben." },
});
