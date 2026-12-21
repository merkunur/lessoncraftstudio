/** G3-227 — Matsvinn i skolan: väg maten som slängs i en vecka (Batch NOSO-3, Swedish NO/SO åk 3, Daily Teaching System, 2026-12-21; lesson sv-so-3-078; Swedish only). noso-sv-3.js mode 'matsvinn'. */
'use strict';
const { makeNoso3Type } = require('../_shared/noso-sv-3.js');
module.exports = makeNoso3Type({
  id: "G3-227", slug: "weigh-our-food-waste", mode: "matsvinn", exerciseType: "graphing-data",
  i18n: { en: { title: "Food Waste at School (Swedish)", instruction: "Read the chart and find the difference. Weigh your food waste, write the weight and color." } },
});
