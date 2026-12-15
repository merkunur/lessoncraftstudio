/** G3-788 — Working Together: Benefits and Challenges (English C3 batch T1, Daily Teaching System, 2026-12-14; D2.Civ.6.3-5; unit g3-citizens-rules-and-laws). curr-en-t1.js mode 't1-together'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-788', slug: 'working-together-benefits-and-challenges', mode: 't1-together', exerciseType: 'science-sort', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Working Together: Benefits and Challenges", instruction: "Read each card. Circle benefit or challenge." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-788'));
