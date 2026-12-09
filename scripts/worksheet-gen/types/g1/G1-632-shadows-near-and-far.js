/** G1-632 — Shadows Near and Far (Batch 1, Daily Teaching System Stage D-5, 2026-11-23; science en-1-039). dk-g1.js mode 'g1-shadows'. English only. */
'use strict';
const { makeG1Type } = require('../_shared/dk-g1.js');
module.exports = makeG1Type({
  id: 'G1-632', slug: 'shadows-near-and-far', mode: 'g1-shadows', exerciseType: 'science-sort',
  difficulty: {"1":{"pairs":4},"2":{"pairs":3,"draw":1},"3":{"pairs":3,"draw":2}},
  i18n: { en: { title: "Shadows Near and Far", instruction: "Draw a line from each toy to its shadow. Then draw a toy near the light and its shadow on the wall." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-632'));
