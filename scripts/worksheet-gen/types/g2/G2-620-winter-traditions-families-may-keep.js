/** G2-620 — Winter Traditions Families May Keep (Batch S2, Daily Teaching System Stage D-5, 2026-11-25; social en-2-046). dk-social-2.js mode 's2-traditions'. English only. */
'use strict';
const { makeS2Type } = require('../_shared/dk-social-2.js');
module.exports = makeS2Type({
  id: 'G2-620', slug: 'winter-traditions-families-may-keep', mode: 's2-traditions', exerciseType: 'family',
  difficulty: {"1":{"n":3},"2":{"n":5},"3":{"n":5,"map":true}},
  i18n: { en: { title: "Winter Traditions Families May Keep", instruction: "Read about each tradition and draw a line to its symbol. If you want to, write a tradition you know." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-620'));
