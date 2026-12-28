/** G1-184: Is and fisk: one letter, two sounds (Batch da-lit-1, Daily Teaching System, 2026-12-28; Danish 1. klasse, the lesson da-literacy-1). Pages: types/_shared/native/_da-lit-1-sider-e.js */
'use strict';
const { makeType } = require('../_shared/native/_da-lit-1-nye.js');

module.exports = makeType({
  id: 'G1-184', slug: 'vowel-letter-two-sounds-danish', exerciseType: 'phonological-awareness',
  i18n: { en: { title: "Is and fisk: one letter, two sounds", instruction: "Say the word. Does the vowel letter say its name or another sound?" }, da: { title: "Is og fisk: ét bogstav, to lyde", instruction: "Sig ordet, og find det rigtige hus til vokalen." } },
  skillSentence: { da: { full: "Eleven hører, at en vokal kan have to lyde, i som i is og i som i fisk, og prøver den anden lyd, når et ord lyder forkert.", short: "Høre, at et vokalbogstav kan have to lyde." } },
});
