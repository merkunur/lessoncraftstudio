/** G3-588 — Design and Compare Magnet Solutions (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; science en-3-096). dk-g3.js mode 'g3-magnet-compare'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3.js');
module.exports = makeG3Type({
  id: 'G3-588', slug: 'design-and-compare-magnet-solutions', mode: 'g3-magnet-compare', exerciseType: 'science-sort',
  difficulty: {"1":{"sketches":2},"2":{"sketches":3,"table":true},"3":{"sketches":3,"table":true,"improve":true}},
  i18n: { en: { title: "Design and Compare Magnet Solutions", instruction: "Sketch three solutions and score them. Choose one to build and tell how the test went." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-588'));
