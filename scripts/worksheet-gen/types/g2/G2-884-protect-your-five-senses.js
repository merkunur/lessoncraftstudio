/** G2-884 — Protect Your Five Senses (English Texas batch TX5, Daily Teaching System, 2026-12-15; HE.2.1; unit g2-healthy-body-and-mind; American English only). curr-en-tx5.js, bank data/curr-en/tx5-g2.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx5Type({
  id: "G2-884", slug: "protect-your-five-senses", exerciseType: "five-senses",
  i18n: { en: { title: "Protect Your Five Senses", instruction: "Read the box. Circle the right picture." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-884"));
