/** G3-292 — Probe: mit Umkehraufgabe und Überschlag prüfen (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'probe'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G3-292", slug: "checking-with-the-inverse-calculation-and-an-estimate", mode: "probe", band: "G3", exerciseType: "mental-math",
  i18n: { en: { title: "Checking: with the inverse calculation and an estimate (German)", instruction: "Find inverse calculations also for multiplication, check with an estimate and do the check." } },
  skill: { full: "Die Kinder prüfen Ergebnisse mit der Umkehraufgabe und mit einem Überschlag auf Hunderter und machen bei eigenen Rechnungen die Probe.", short: "Ergebnisse mit Probe und Überschlag prüfen." },
});
