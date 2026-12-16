/** G3-949 — Liquid Volume or Weight? Choose What to Measure (English Texas batch TX5, Daily Teaching System, 2026-12-15; 3.7.D; unit g3-time-temperature-mass-volume; American English only). curr-en-tx5.js, bank data/curr-en/tx5-g3.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
module.exports = makeTx5Type({
  id: "G3-949", slug: "liquid-volume-or-weight", exerciseType: "measurement",
  i18n: { en: { title: "Liquid Volume or Weight? Choose What to Measure", instruction: "Read each question. Circle liquid volume or weight." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-949"));
