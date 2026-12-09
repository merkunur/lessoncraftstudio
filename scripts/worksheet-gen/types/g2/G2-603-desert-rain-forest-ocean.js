/** G2-603 — Desert, Rain Forest, Ocean (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-086). dk-g2.js mode 'g2-habitats3'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
module.exports = makeG2Type({
  id: 'G2-603', slug: 'desert-rain-forest-ocean', mode: 'g2-habitats3', exerciseType: 'habitats',
  difficulty: {"1":{"bank":true},"2":{},"3":{"frame":true}},
  i18n: { en: { title: "Desert, Rain Forest, Ocean", instruction: "Draw or write five living things for each habitat from our books. Circle the habitat with the most kinds." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-603'));
