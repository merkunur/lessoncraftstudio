/** G1-962 — Geld wechseln: gleicher Betrag, andere Münzen (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'geldwechseln'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G1-962", slug: "changing-money-same-amount-other-coins", mode: "geldwechseln", band: "G1", exerciseType: "money",
  i18n: { en: { title: "Changing money: same amount, other coins (German)", instruction: "Tick the purse with the same amount of money. Write how many you get when you change it." } },
});
