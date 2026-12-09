/** G1-649 — Listen with Your Whole Body (Batch 1, Daily Teaching System Stage D-5, 2026-11-23; health en-1 teacher-led (unit 0 lesson 0)). dk-g1-health.js mode 'g1-listening'. English only. */
'use strict';
const { makeG1Type } = require('../_shared/dk-g1-health.js');
module.exports = makeG1Type({
  id: 'G1-649', slug: 'listen-with-your-whole-body', mode: 'g1-listening', exerciseType: 'feelings',
  difficulty: {"1":{"parts":3},"2":{"parts":5},"3":{"parts":5,"frame":true}},
  i18n: { en: { title: "Listen with Your Whole Body", instruction: "Color the sun next to each part of your body that listened." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-649'));
