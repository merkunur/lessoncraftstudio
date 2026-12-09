/** G3-596 — Traits the Environment Changes (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; science en-3-107). dk-g3.js mode 'g3-env-traits'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3.js');
module.exports = makeG3Type({
  id: 'G3-596', slug: 'traits-the-environment-changes', mode: 'g3-env-traits', exerciseType: 'animal-life-cycles',
  difficulty: {"1":{"traits":4},"2":{"traits":8},"3":{"traits":8,"frame":true}},
  i18n: { en: { title: "Traits the Environment Changes", instruction: "Cut out the eight cards. Glue each one under “a trait from the parents” or “a trait changed by the environment.”" } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-596'));
