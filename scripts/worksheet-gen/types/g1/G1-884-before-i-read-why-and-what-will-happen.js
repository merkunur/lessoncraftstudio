/** G1-884 — Before I Read: Why, and What Will Happen? (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.1.6.A, ELAR.1.6.C; unit g1-reading-sentences-and-stories; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g1.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G1-884", slug: "before-i-read-why-and-what-will-happen", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Before I Read: Why, and What Will Happen?", instruction: "Draw your guess. Read the story. Circle two answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-884"));
