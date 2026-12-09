/** G3-600 — Fossils Tell About Long Ago (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; science en-3-111). dk-g3.js mode 'g3-fossils'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3.js');
module.exports = makeG3Type({
  id: 'G3-600', slug: 'fossils-tell-about-long-ago', mode: 'g3-fossils', exerciseType: 'earth-and-space',
  difficulty: {"1":{"fossils":2,"circle":true},"2":{"fossils":4},"3":{"fossils":4,"frame":true}},
  i18n: { en: { title: "Fossils Tell About Long Ago", instruction: "Look at each fossil. Write what lived there and what the place was like then and now." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-600'));
