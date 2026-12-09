/** G2-623 — Why Countries Trade (Batch S2, Daily Teaching System Stage D-5, 2026-11-25; social en-2-049). dk-social-2.js mode 's2-islands'. English only. */
'use strict';
const { makeS2Type } = require('../_shared/dk-social-2.js');
module.exports = makeS2Type({
  id: 'G2-623', slug: 'why-countries-trade', mode: 's2-islands', exerciseType: 'maps',
  difficulty: {"1":{"n":2},"2":{"n":3},"3":{"n":3,"what":true}},
  i18n: { en: { title: "Why Countries Trade", instruction: "Draw an arrow from the island that has each thing to the island that needs it. Then finish the sentence." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-623'));
