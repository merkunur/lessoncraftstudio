/** G2-746 — Enkla mekanismer: hävstång, hjul och lutande plan (Batch NOSO-2, Swedish NO åk 2, Daily Teaching System, 2026-12-10; lesson sv-no-2-051; Swedish only). noso-sv-2.js mode 'mekanism'. */
'use strict';
const { makeNoso2Type } = require('../_shared/noso-sv-2.js');
// German page (Batch DE-SU-D, 2026-12-17): the Swedish build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNoso2Type({
  id: "G2-746", slug: "simple-machines-in-everyday-life", mode: "mekanism", exerciseType: "science-sort", gradeBand: "G2",
  i18n: { en: { title: "Simple Machines: Lever, Wheel and Axle, Ramp (Swedish)", instruction: "Check whether the thing is a lever, has a wheel and axle or is a ramp." } },
}), 'sv');
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-746'));
