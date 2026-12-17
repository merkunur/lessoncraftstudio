/** G2-748 — Lika värde: när någon blir illa behandlad (Batch NOSO-2, Swedish SO åk 2, Daily Teaching System, 2026-12-10; lesson sv-so-2-038; Swedish only). noso-sv-2.js mode 'likavarde'. */
'use strict';
const { makeNoso2Type } = require('../_shared/noso-sv-2.js');
// German page (Batch DE-SU-D, 2026-12-17): the Swedish build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNoso2Type({
  id: "G2-748", slug: "equal-worth-when-someone-is-treated-badly", mode: "likavarde", exerciseType: "feelings", gradeBand: "G2",
  i18n: { en: { title: "Equal Worth: When Someone Is Treated Badly (Swedish)", instruction: "Check whether the sentence is true. Check what you do when someone is treated badly." } },
}), 'sv');
