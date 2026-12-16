/** G3-805 — Our Surroundings and Our Health (English C3 batch T1, Daily Teaching System, 2026-12-14; NHES.1.5.6; unit g3-healthy-body-healthy-choices). curr-en-t1.js mode 't1-surround'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-805', slug: 'our-surroundings-and-our-health', mode: 't1-surround', exerciseType: 'science-match', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Our Surroundings and Our Health", instruction: "Draw a line from each thing around us to how it affects health." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-805"));
