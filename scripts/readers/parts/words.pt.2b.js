'use strict';
/** Words the livrinhos 181 to 240 (batch 2b) add to words.pt.js; how a word is written here: head of words.pt.js. */
const w = (s) => s.trim().split(/\s+/);
module.exports = {
  WORDS: [
    ...w(`snorkel piada acesa campeões delícia murcho blim gela esqueça puro reto acabe coitado pulso afinal fon pense crec ronc boa-noite`),
  ],
  NAMES: [...w(`Laura`)],
};
