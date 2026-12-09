/** G2-588 — Landform Model Map (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-066). dk-g2.js mode 'g2-landform-model'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
module.exports = makeG2Type({
  id: 'G2-588', slug: 'landform-model-map', mode: 'g2-landform-model', exerciseType: 'maps',
  difficulty: {"1":{"circle":true},"2":{},"3":{"five":true}},
  i18n: { en: { title: "Landform Model Map", instruction: "Draw your model from the side and from above. Label three landforms." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-588'));
