/** G2-591 — Fast and Slow Earth Changes (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-071). dk-g2.js mode 'g2-fast-slow'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
module.exports = makeG2Type({
  id: 'G2-591', slug: 'fast-and-slow-earth-changes', mode: 'g2-fast-slow', exerciseType: 'earth-and-space',
  difficulty: {"1":{"cards":4},"2":{"cards":8},"3":{"cards":8,"source":true}},
  i18n: { en: { title: "Fast and Slow Earth Changes", instruction: "Cut out the cards. Glue each one on the side that tells how fast the change happens." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-591'));
