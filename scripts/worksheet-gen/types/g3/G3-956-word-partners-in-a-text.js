/** G3-956 — Word Partners in a Text (English Texas batch TX7a, Daily Teaching System, 2026-12-16; ELAR.3.3.D; unit g3-words-and-their-meanings; American English only). curr-en-tx7a.js, bank data/curr-en/tx5-g3.js. */
'use strict';
const { makeTx7aType } = require('../_shared/curr-en-tx7a.js');
module.exports = makeTx7aType({
  id: "G3-956", slug: "word-partners-in-a-text", exerciseType: "synonyms",
  i18n: { en: { title: "Word Partners in a Text", instruction: "Circle the kind of word partners: antonyms, synonyms, homophones, homographs, or idiom." } },
});
// its own skill sentence: the synonyms family sentence does not say what this page teaches (emit/deck-html.js)
module.exports.skillSentence = { en: { full: "Telling synonyms, antonyms, homophones, homographs and idioms apart in a real text grows the vocabulary children read and write with.", short: "Builds synonyms, antonyms, homophones, homographs, and idioms.", levelSetShort: "Builds synonyms, antonyms, homophones, homographs, and idioms." } };
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-956"));
