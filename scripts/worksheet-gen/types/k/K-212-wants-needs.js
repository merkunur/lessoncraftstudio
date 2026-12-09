/** K-212 — Sort into needs vs wants. SCIENCE concept-sort (SEL / social studies). */
'use strict';
const { makeScienceCategorySort } = require('../_shared/science-category-sort.js');
module.exports = makeScienceCategorySort({
  id: 'K-212', slug: 'wants-and-needs', gradeBand: 'K', exerciseType: 'science-sort',
  data: require('../../data/science/wants-vs-needs.json'),
  i18n: { en: { title: 'Wants and Needs', instruction: 'Draw a line from each picture to the group it belongs to.' } },
});

// (Sachunterricht, 2026-12-08) the German check cards of this type for the Sachunterricht units; every other language keeps
// its own build (scripts/worksheet-gen/types/_shared/de-checks.js sharedHooks)
Object.assign(module.exports, require('../_shared/de-checks.js').sharedHooks('K-212'));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-212'));
