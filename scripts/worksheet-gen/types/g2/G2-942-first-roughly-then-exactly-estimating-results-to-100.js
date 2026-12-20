/** G2-942 — Zuerst ungefähr, dann genau: Ergebnisse bis 100 überschlagen (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'ueberschlag'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G2-942", slug: "first-roughly-then-exactly-estimating-results-to-100", mode: "ueberschlag", band: "G2", exerciseType: "rounding",
  i18n: { en: { title: "First roughly, then exactly: estimating results to 100 (German)", instruction: "Estimate subtractions with tens, calculate exactly and compare both results." } },
  skill: { full: "Die Kinder runden auf Zehner, überschlagen Ergebnisse bis 100, rechnen genau und prüfen, ob ein Ergebnis stimmen kann.", short: "Ergebnisse bis 100 überschlagen." },
});
