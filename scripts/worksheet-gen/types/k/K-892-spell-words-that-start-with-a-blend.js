/** K-892 — Spell Words That Start With a Blend (English Texas batch TX7a, Daily Teaching System, 2026-12-16; ELAR.K.2.C.i; unit k-short-vowels-and-cvc-words; American English only). curr-en-tx7a.js, bank data/curr-en/tx5-k.js. */
'use strict';
const { makeTx7aType } = require('../_shared/curr-en-tx7a.js');
module.exports = makeTx7aType({
  id: "K-892", slug: "spell-words-that-start-with-a-blend", exerciseType: "sound-boxes",
  i18n: { en: { title: "Spell Words That Start With a Blend", instruction: "Say each picture’s name. Trace the gray letters, then write the other sounds in the boxes." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-892"));
