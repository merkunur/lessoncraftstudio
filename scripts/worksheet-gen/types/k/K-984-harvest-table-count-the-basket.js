/** K-984 — Unser Erntedank-Tisch: Was liegt im Korb? (Batch DE-KITA, German Kita Themen, Daily Teaching System, 2026-12-16; NEEDS de-p-1; German only). kita-de.js mode 'erntedank'. */
'use strict';
const { makeKitaDeType } = require('../_shared/kita-de.js');
module.exports = makeKitaDeType({
  id: "K-984", slug: "harvest-table-count-the-basket", mode: "erntedank", exerciseType: "counting-pictures",
  i18n: { en: { title: "Harvest Table: What Is in the Basket? (German)", instruction: 'A German Kita page: an adult reads every word aloud.' } },
});
