/** K-779 — Essen aus aller Welt: Womit isst man das? (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'essenwelt'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "K-779", slug: "food-from-around-the-world-what-do-you-eat-it-with", mode: "essenwelt", band: "K", exerciseType: "matching",
  i18n: { en: { title: "Food from Around the World: What Do You Eat It With? (German)", instruction: "Listen. Tick what people often eat each of three foods with." } },
});
