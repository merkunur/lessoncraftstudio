/** G1-887 — Clues and Smart Guesses (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.1.6.F; unit g1-reading-stories-characters-and-lessons; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g1.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G1-887", slug: "clues-and-smart-guesses", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Clues and Smart Guesses", instruction: "Read the box. Then read the story and circle three answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-887"));
