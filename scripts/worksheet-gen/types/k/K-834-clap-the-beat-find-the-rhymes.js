/** K-834 — Clap the Beat and Find the Rhymes (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.8.B; unit k-talking-about-books; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-834", slug: "clap-the-beat-find-the-rhymes", exerciseType: "rhyming-words",
  i18n: { en: { title: "Clap the Beat and Find the Rhymes", instruction: "Listen to the rhyme. Circle the rhyming words and pictures." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-834"));
