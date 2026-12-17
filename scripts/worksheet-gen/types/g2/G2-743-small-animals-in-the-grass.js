/** G2-743 — Smådjur i gräset: håv och lupp (Batch NOSO-2, Swedish NO åk 2, Daily Teaching System, 2026-12-10; lesson sv-no-2-054; Swedish only). noso-sv-2.js mode 'smadjur'. */
'use strict';
const { makeNoso2Type } = require('../_shared/noso-sv-2.js');
// German page (Batch DE-SU-C, 2026-12-17): the Swedish build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNoso2Type({
  id: "G2-743", slug: "small-animals-in-the-grass", mode: "smadjur", exerciseType: "science-sort", gradeBand: "G2",
  i18n: { en: { title: "Small Animals in the Grass: Net and Magnifier (Swedish)", instruction: "Count the legs of the small animals and write how many. Check whether the animal is an insect." } },
}), 'sv');
