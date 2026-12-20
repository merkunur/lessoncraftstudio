/** K-180 — Wie viele Hände lang? Erst schätzen, dann messen (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'haende'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "K-180", slug: "how-many-hands-long-estimate-first-then-measure", mode: "haende", band: "K", exerciseType: "measurement",
  i18n: { en: { title: "How many hands long? Estimate first, then measure (German)", instruction: "Count the hands, compare which is longer and measure with your own hand." } },
  skill: { full: "Die Kinder messen Längen mit Händen und Füßen, schätzen vorher und vergleichen, was länger ist.", short: "Längen mit Händen und Füßen messen." },
});
