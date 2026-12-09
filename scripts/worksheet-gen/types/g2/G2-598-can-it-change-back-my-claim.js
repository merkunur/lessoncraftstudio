/** G2-598 — Can It Change Back? My Claim (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-078). dk-g2.js mode 'g2-claim'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
module.exports = makeG2Type({
  id: 'G2-598', slug: 'can-it-change-back-my-claim', mode: 'g2-claim', exerciseType: 'science-sort',
  difficulty: {"1":{},"2":{"frames":true},"3":{"frames":true,"two":true}},
  i18n: { en: { title: "Can It Change Back? My Claim", instruction: "Circle a change. Write your claim, draw your test, and write your evidence." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-598'));
