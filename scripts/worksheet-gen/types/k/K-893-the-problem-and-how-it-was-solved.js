/** K-893 — The Problem and How It Was Solved (English Texas batch TX7a, Daily Teaching System, 2026-12-16; ELAR.K.7.C; unit k-reading-stories; American English only). curr-en-tx7a.js, bank data/curr-en/tx5-k.js. */
'use strict';
const { makeTx7aType } = require('../_shared/curr-en-tx7a.js');
module.exports = makeTx7aType({
  id: "K-893", slug: "the-problem-and-how-it-was-solved", exerciseType: "story-sequencing",
  i18n: { en: { title: "The Problem and How It Was Solved", instruction: "Listen to the story. Circle the problem, then circle how it was solved." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-893"));
