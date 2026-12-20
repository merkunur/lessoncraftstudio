/** G1-986 — Ein Betrag, viele Wege: Geld legen und wechseln (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'betragwege'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G1-986", slug: "one-amount-many-ways-making-and-changing-money", mode: "betragwege", band: "G1", exerciseType: "money",
  i18n: { en: { title: "One amount, many ways: making and changing money (German)", instruction: "Compare purses, find the missing amount and make one amount in two ways." } },
  skill: { full: "Die Kinder vergleichen Geldbeträge, ergänzen fehlende Beträge und legen denselben Betrag mit verschiedenen Münzen und Scheinen.", short: "Geldbeträge vergleichen, ergänzen und anders legen." },
});
