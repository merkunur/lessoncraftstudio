/** G2-630 — Class Market Day (Batch S2, Daily Teaching System Stage D-5, 2026-11-25; teacher-led D2.Eco.5.K-2 (Class market day)). dk-social-2.js mode 's2-market'. English only. */
'use strict';
const { makeS2Type } = require('../_shared/dk-social-2.js');
module.exports = makeS2Type({
  id: 'G2-630', slug: 'class-market-day', mode: 's2-market', exerciseType: 'money',
  difficulty: {"1":{},"2":{},"3":{}},
  i18n: { en: { title: "Class Market Day", instruction: "After our market, write what you bought, what it cost and how many of each coin you paid with. Then circle the coins that pay each price exactly." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-630'));
