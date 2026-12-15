/** K-839 — Guess, Listen, and Find the Clues (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.5.C, ELAR.K.5.F; unit k-reading-stories; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-839", slug: "guess-listen-and-find-the-clues", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Guess, Listen, and Find the Clues", instruction: "Draw your guess. Listen to the story. Circle the answer." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-839"));
