/** G1-204 — Predict-and-sort: things that float vs sink. SCIENCE concept-sort. */
'use strict';
const { makeScienceCategorySort } = require('../_shared/science-category-sort.js');
module.exports = makeScienceCategorySort({
  id: 'G1-204', slug: 'sink-or-float', gradeBand: 'G1', exerciseType: 'science-sort',
  data: require('../../data/science/sink-vs-float.json'),
  i18n: { en: { title: 'Sink or Float?', instruction: 'Draw a line from each object to the group you think it belongs to.' } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-204'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-204'));
