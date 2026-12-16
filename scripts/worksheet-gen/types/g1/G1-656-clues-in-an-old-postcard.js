/** G1-656 — Clues in an Old Postcard (Batch S1, Daily Teaching System Stage D-5, 2026-11-24; social en-1-023). dk-social-1.js mode 's1-postcard'. English only. */
'use strict';
const { makeS1Type } = require('../_shared/dk-social-1.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeS1Type({
  id: 'G1-656', slug: 'clues-in-an-old-postcard', mode: 's1-postcard', exerciseType: 'family',
  difficulty: {"1":{"q":2,"rings":true},"2":{"q":3},"3":{"q":3,"frame":true}},
  i18n: { en: { title: "Clues in an Old Postcard", instruction: "Look at the front and the back of this old postcard. Find the clues. Circle the answer to each question." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-656'));
