/** K-704 — Shade for an Ice Cube (Batch K, Daily Teaching System Stage D-5, 2026-11-23; science en-K-029). dk-kinder.js mode 'ice-shade'. English only. */
'use strict';
const { makeDkKinderType } = require('../_shared/dk-kinder.js');
module.exports = makeDkKinderType({
  id: 'K-704', slug: 'shade-for-an-ice-cube', mode: 'ice-shade', exerciseType: 'earth-and-space',
  difficulty: {"1":{"compare":1},"2":{"compare":2},"3":{"compare":2,"better":true}},
  i18n: { en: { title: "Shade for an Ice Cube", instruction: "Circle what you will use (or draw something else in the empty box), and draw your shade over the ice cube. After the test, color how much ice was left under each shade." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-704'));
