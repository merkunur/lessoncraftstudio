/** G2-619 — When Disaster Strikes (Batch S2, Daily Teaching System Stage D-5, 2026-11-25; social en-2-045). dk-social-2.js mode 's2-disaster'. English only. */
'use strict';
const { makeS2Type } = require('../_shared/dk-social-2.js');
module.exports = makeS2Type({
  id: 'G2-619', slug: 'when-disaster-strikes', mode: 's2-disaster', exerciseType: 'maps',
  difficulty: {"1":{},"2":{"kit":true},"3":{"kit":true,"coasts":true}},
  i18n: { en: { title: "When Disaster Strikes", instruction: "Circle the 3 things the flood changed. Then draw or write 4 things for a family emergency kit." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-619'));
