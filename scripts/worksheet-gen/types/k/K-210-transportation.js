/** K-210 — Sort vehicles by where they travel (land / water / air). SCIENCE concept-sort. */
'use strict';
const { makeScienceCategorySort } = require('../_shared/science-category-sort.js');
module.exports = makeScienceCategorySort({
  id: 'K-210', slug: 'land-water-air-transportation', gradeBand: 'K', exerciseType: 'science-sort',
  data: require('../../data/science/transportation-land-water-air.json'),
  i18n: { en: { title: 'Land, Water, and Air Transportation', instruction: 'Draw a line from each vehicle to where it travels.' } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-210'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-210'));
