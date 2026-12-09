/** G2-594 — Which Solution Is Best? (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-074). dk-g2.js mode 'g2-solutions'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
module.exports = makeG2Type({
  id: 'G2-594', slug: 'which-solution-is-best', mode: 'g2-solutions', exerciseType: 'earth-and-space',
  difficulty: {"1":{"n":2},"2":{"n":4},"3":{"n":4,"frame":true}},
  i18n: { en: { title: "Which Solution Is Best?", instruction: "Circle what each one slows. Write how it works and one problem with it. Color the star of your pick." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-594'));
