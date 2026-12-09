/** G3-599 — Survive Well, Less Well or Not at All (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; science en-3-110). dk-g3.js mode 'g3-survive-sort'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3.js');
module.exports = makeG3Type({
  id: 'G3-599', slug: 'survive-well-less-well-or-not-at-all', mode: 'g3-survive-sort', exerciseType: 'habitats',
  difficulty: {"1":{"cards":5},"2":{"cards":8},"3":{"cards":8,"frame":true}},
  i18n: { en: { title: "Survive Well, Less Well or Not at All", instruction: "Read the desert card. Sort the eight cards into the three columns and write why." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-599'));
