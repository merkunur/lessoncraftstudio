/** G3-294 — Wie schwer ungefähr? Stützpunkte, schätzen, wiegen (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'gewichte'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G3-294", slug: "how-heavy-roughly-benchmarks-estimating-weighing", mode: "gewichte", band: "G3", exerciseType: "measurement",
  i18n: { en: { title: "How heavy roughly? Benchmarks, estimating, weighing (German)", instruction: "Estimate weights, read scales, convert and compare weights." } },
  skill: { full: "Die Kinder schätzen Gewichte mit Stützpunkten, lesen Waagen ab und rechnen zwischen Kilogramm und Gramm um.", short: "Gewichte schätzen, wiegen und umrechnen." },
});
