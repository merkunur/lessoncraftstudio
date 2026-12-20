/** K-235 — Sort pictures into vocabulary categories. LITERACY, reuses science concept-sort. */
'use strict';
const { makeScienceCategorySort } = require('../_shared/science-category-sort.js');
module.exports = makeScienceCategorySort({
  id: 'K-235', slug: 'sort-by-category', gradeBand: 'K', exerciseType: 'picture-vocabulary',
  data: require('../../data/literacy/category-vocab.json'),
  i18n: { en: { title: 'Sort by Category', instruction: 'Draw a line from each picture to the group it belongs to.' } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-235'));
