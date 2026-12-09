/** K-203 — Sort foods into healthy vs not-healthy. SCIENCE concept-sort. */
'use strict';
const { makeScienceCategorySort } = require('../_shared/science-category-sort.js');
module.exports = makeScienceCategorySort({
  id: 'K-203', slug: 'healthy-and-not-healthy-foods', gradeBand: 'K', exerciseType: 'science-sort',
  data: require('../../data/science/healthy-vs-unhealthy-food.json'),
  i18n: { en: { title: 'Healthy and Not-Healthy Foods', instruction: 'Draw a line from each picture to the group it belongs to.' } },
});

// (Sachunterricht, 2026-12-08) the German check cards of this type for the Sachunterricht units; every other language keeps
// its own build (scripts/worksheet-gen/types/_shared/de-checks.js sharedHooks)
Object.assign(module.exports, require('../_shared/de-checks.js').sharedHooks('K-203'));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-203'));
