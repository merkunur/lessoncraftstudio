/** G1-777 — Min skolväg: en karta (Batch NOSO-1, Swedish SO åk 1, Daily Teaching System, 2026-12-09; lesson sv-so-1-024; Swedish only). noso-sv-1.js mode 'karta'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
// German page (Batch DE-SU-B, 2026-12-16): the Swedish build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNosoType({
  id: "G1-777", slug: "my-way-to-school-a-map", mode: "karta", exerciseType: "maps", gradeBand: "G1",
  i18n: { en: { title: "My Way to School: a Map (Swedish)", instruction: "Draw your way to school. Color a red dot at a dangerous place and a green dot at a safe place." } },
}), 'sv');
