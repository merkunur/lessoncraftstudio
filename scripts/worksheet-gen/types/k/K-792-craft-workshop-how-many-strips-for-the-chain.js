/** K-792 — Bastelwerkstatt: Wie viele Streifen braucht die Kette? (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4streifen'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "K-792", slug: "craft-workshop-how-many-strips-for-the-chain", mode: "c4streifen", band: "K", exerciseType: "measurement",
  i18n: { en: { title: "Craft Workshop: How Many Strips for the Chain? (German)", instruction: "Compare the chains and tick how many strips the chain needs." } },
  skillSentence: { de: { full: "Die Kinder messen Material für ein Bastelstück mit Papierstreifen ab, vergleichen Ketten und zählen die Streifen.", short: "Papierstreifen abmessen, vergleichen und zählen." } },
});
