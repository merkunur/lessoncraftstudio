/** G2-768 — Rhyme, Repeat, and Beat: The Music of a Poem (English C3 batch T3, Daily Teaching System, 2026-12-14; line 9 RL.2.4; unit g2-stories-beginnings-endings-and-versions; American English only). curr-en-t3.js mode 'poem'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-768", slug: "rhyme-repeat-and-beat-in-a-poem", mode: "poem", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Rhyme, Repeat, and Beat: The Music of a Poem", instruction: "Read the poem aloud and clap the beat. Find the rhymes, the repeated line, and the words that start with the same sound." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-768'));
