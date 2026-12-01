/** G1-684 — Die Buchstaben O o und S s (Batch DE-1, Daily Teaching System Stage F-3, 2026-11-29; line de-1-145; German only). fibel-de.js stage 3. */
'use strict';
const { makeFibelType } = require('../_shared/fibel-de.js');
module.exports = makeFibelType({
  id: "G1-684", slug: "letters-o-and-s", stage: 3,
  i18n: { en: { title: "The Letters O o and S s (German)", instruction: "Trace the letters. Circle every picture whose word begins with O or S. Read the syllables. Does the s hum or hiss? Circle the bee or the snake. Read the words and join the words with a dot to their pictures." } },
});
// live fix round 4 (2026-11-30, BRIEF-4 item 16): Fibel O/S: the child circles the pictures whose word begins with O or S; a drawing the child names otherwise is never shown without its
// word (lib/ask-guard.js — a page that showed none keeps its draw)
require('../../lib/ask-guard.js').guard(module.exports, ["G1-684"]);
