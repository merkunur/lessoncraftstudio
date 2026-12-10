/** G1-774 — Intervjublad: fråga en vuxen (Batch NOSO-1, Swedish SO åk 1, Daily Teaching System, 2026-12-09; lesson sv-so-1-018; Swedish only). noso-sv-1.js mode 'intervju'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
module.exports = makeNosoType({
  id: "G1-774", slug: "interview-a-grown-up", mode: "intervju", exerciseType: "family", gradeBand: "G1",
  i18n: { en: { title: "Interview a Grown-Up (Swedish)", instruction: "Ask a grown-up at home. Write the answers." } },
});
