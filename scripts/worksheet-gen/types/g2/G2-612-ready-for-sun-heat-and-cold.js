/** G2-612 — Ready for Sun, Heat and Cold (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; health en-2-024). dk-g2-health.js mode 'g2-weather-ready'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2-health.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG2Type({
  id: 'G2-612', slug: 'ready-for-sun-heat-and-cold', mode: 'g2-weather-ready', exerciseType: 'healthy-habits',
  difficulty: {"1":{"n":2},"2":{"n":4},"3":{"n":4,"frame":true}},
  i18n: { en: { title: "Ready for Sun, Heat and Cold", instruction: "Draw a line from each kind of weather to everything that protects you in it." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-612'));
