/** K-796 — Küche als Labor: unser Bildrezept (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4rezept'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "K-796", slug: "the-kitchen-as-a-lab-our-picture-recipe", mode: "c4rezept", band: "K", exerciseType: "counting-pictures",
  i18n: { en: { title: "The Kitchen as a Lab: Our Picture Recipe (German)", instruction: "Count the ingredients, tick the dot card and tick what is heavier." } },
  skillSentence: { de: { full: "Die Kinder lesen ein Bildrezept, zählen die Zutaten, lesen eine Waage und malen den Teig vorher und nachher.", short: "Ein Bildrezept lesen, zählen und wiegen." } },
});
