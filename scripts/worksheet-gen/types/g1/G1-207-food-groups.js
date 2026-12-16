/** G1-207 — Sort foods into four of the five food groups (fruits, vegetables, grains, protein; no dairy bin). SCIENCE concept-sort (4-bin). */
'use strict';
const { makeScienceCategorySort } = require('../_shared/science-category-sort.js');
// foods with two food groups (tomato, cucumber, corn) retired on this page; lettuce + celery join (2026-11-23 D-2)
const { oneGroupFoods } = require('../_shared/food-groups-one-group.js');

module.exports = makeScienceCategorySort({
  id: 'G1-207', slug: 'food-groups', gradeBand: 'G1', exerciseType: 'science-sort',
  // 4 bins: keep perBin lower so the strip stays one tidy row
  // level 1 one food a group (it was level 2 again; only level 2 is published)
  difficulty: { 1: { perBin: 1 }, 2: { perBin: 2 }, 3: { perBin: 3 } },
  data: oneGroupFoods(require('../../data/science/food-groups.json')),
  i18n: { en: { title: 'Sort Foods into Food Groups', instruction: 'Draw a line from each food to its food group.' } },
});
