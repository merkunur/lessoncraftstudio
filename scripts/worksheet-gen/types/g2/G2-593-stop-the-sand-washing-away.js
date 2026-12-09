/** G2-593 — Stop the Sand Washing Away (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-073). dk-g2.js mode 'g2-sand-designs'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
module.exports = makeG2Type({
  id: 'G2-593', slug: 'stop-the-sand-washing-away', mode: 'g2-sand-designs', exerciseType: 'earth-and-space',
  difficulty: {"1":{},"2":{"count":true},"3":{"count":true,"judge":true}},
  i18n: { en: { title: "Stop the Sand Washing Away", instruction: "Draw both designs and write how many spoonfuls of sand washed down. Circle the one that kept more sand." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-593'));
