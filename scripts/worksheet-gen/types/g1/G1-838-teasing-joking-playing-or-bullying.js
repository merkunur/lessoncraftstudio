/** G1-838 — Teasing, Joking, Playing or Bullying? (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.1.13.A, HE.1.13.B, HE.1.13.C; unit g1-feelings-and-friendships; American English only; a sensitive topic, worded as US elementary health curricula do). curr-en-tx1.js, bank data/curr-en/tx1-g1.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "G1-838", slug: "teasing-joking-playing-or-bullying",
  i18n: { en: { title: "Teasing, Joking, Playing or Bullying?", instruction: "Read the box. Circle playing, teasing or bullying for each card." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-838"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-838'));
