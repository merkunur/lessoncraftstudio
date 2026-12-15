/** G3-796 — Why Climates Differ Around the World (English C3 batch T1, Daily Teaching System, 2026-12-14; D2.Geo.10.3-5; unit g3-maps-world-and-state). curr-en-t1.js mode 't1-climate'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-796', slug: 'why-climates-differ', mode: 't1-climate', exerciseType: 'maps', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Why Climates Differ Around the World", instruction: "Find each place on the map. Write the letter of the place each reason explains." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-796'));
