/** G1-203 — Order the chicken life cycle (egg -> chick -> hen). SCIENCE sequence. */
'use strict';
const { makeScienceSequence } = require('../_shared/science-sequence.js');
module.exports = makeScienceSequence({
  id: 'G1-203', slug: 'chicken-life-cycle', gradeBand: 'G1', exerciseType: 'science-sequence',
  data: require('../../data/science/chicken-life-cycle.json'),
  i18n: { en: { title: 'The Life Cycle of a Chicken', instruction: 'Write 1, 2, 3 to put the pictures in the right order.' } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-203'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-203'));
