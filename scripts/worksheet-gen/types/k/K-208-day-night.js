/** K-208 — Sort things we see in the day vs night. SCIENCE concept-sort. */
'use strict';
const { makeScienceCategorySort } = require('../_shared/science-category-sort.js');
module.exports = makeScienceCategorySort({
  id: 'K-208', slug: 'day-and-night', gradeBand: 'K', exerciseType: 'science-sort',
  data: require('../../data/science/day-vs-night.json'),
  i18n: { en: { title: 'Day and Night', instruction: 'Draw a line from each picture to the group it belongs to.' } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-208'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-208'));
