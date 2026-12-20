/** K-207 — Sort clothing into summer vs winter. SCIENCE concept-sort. */
'use strict';
const { makeScienceCategorySort } = require('../_shared/science-category-sort.js');
module.exports = makeScienceCategorySort({
  id: 'K-207', slug: 'summer-and-winter-clothes', gradeBand: 'K', exerciseType: 'science-sort',
  data: require('../../data/science/summer-vs-winter-clothes.json'),
  i18n: { en: { title: 'Summer and Winter Clothes', instruction: 'Draw a line from each item of clothing to the right group.' } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-207'));
