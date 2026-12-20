/** K-201 — Sort living vs non-living things. SCIENCE concept-sort. */
'use strict';
const { makeScienceCategorySort } = require('../_shared/science-category-sort.js');
module.exports = makeScienceCategorySort({
  id: 'K-201', slug: 'living-and-nonliving', gradeBand: 'K', exerciseType: 'science-sort',
  data: require('../../data/science/living-vs-nonliving.json'),
  i18n: { en: { title: 'Living and Non-living Things', instruction: 'Draw a line from each picture to the group it belongs to.' } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-201'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-201'));
