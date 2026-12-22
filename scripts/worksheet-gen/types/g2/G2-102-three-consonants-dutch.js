/** G2-102: Drie medeklinkers bij elkaar: strik en worst (Batch nl-lit-2, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-2-new.js mode 'drie'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-2-new.js');
module.exports = makeType({
  id: 'G2-102', slug: 'three-consonants-dutch', mode: 'drie',
  i18n: { en: { title: "Three Consonants Together: Strik and Worst (Dutch)", instruction: "Say the word sound by sound and write all the consonants." }, nl: { title: "Drie medeklinkers bij elkaar: strik en worst", instruction: "Schrijf de drie medeklinkers op, vooraan of achteraan. Doe daarna het dictee." } },
  skillSentence: { nl: { full: "Strik, spring, worst en markt: daar staan drie medeklinkers bij elkaar. Het kind hakt het woord in klanken en schrijft ze allemaal op.", short: "Woorden met drie medeklinkers bij elkaar schrijven." } },
});
