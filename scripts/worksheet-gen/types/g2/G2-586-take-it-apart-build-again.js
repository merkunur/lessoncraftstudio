/** G2-586 — Take It Apart, Build Again (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-064). dk-g2.js mode 'g2-rebuild'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
module.exports = makeG2Type({
  id: 'G2-586', slug: 'take-it-apart-build-again', mode: 'g2-rebuild', exerciseType: 'science-sort',
  difficulty: {"1":{},"2":{"count":true},"3":{"count":true,"frame":true}},
  i18n: { en: { title: "Take It Apart, Build Again", instruction: "Draw both objects and write how many pieces each one used. Circle “yes” or “no.”" } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-586'));
