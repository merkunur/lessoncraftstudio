/** G3-795 — How People Live With the Land (English C3 batch T1, Daily Teaching System, 2026-12-14; D2.Geo.4.3-5; unit g3-maps-world-and-state). curr-en-t1.js mode 't1-lands'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-795', slug: 'how-people-live-with-the-land', mode: 't1-lands', exerciseType: 'maps', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "How People Live With the Land", instruction: "Read each card. Circle the place where people live this way." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-795'));
