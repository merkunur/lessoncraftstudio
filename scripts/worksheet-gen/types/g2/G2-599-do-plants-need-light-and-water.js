/** G2-599 — Do Plants Need Light and Water? (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-080). dk-g2.js mode 'g2-plant-log'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
module.exports = makeG2Type({
  id: 'G2-599', slug: 'do-plants-need-light-and-water', mode: 'g2-plant-log', exerciseType: 'plants',
  difficulty: {"1":{"cups":2},"2":{"cups":4},"3":{"cups":4,"graph":true}},
  i18n: { en: { title: "Do Plants Need Light and Water?", instruction: "Each week, measure each plant in inches and circle its leaf color. Then finish the sentence." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-599'));
