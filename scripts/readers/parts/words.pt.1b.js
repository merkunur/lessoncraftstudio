'use strict';
/** Words the livrinhos 61 to 120 add to words.pt.js. Batch 1b, 2 January 2027. */
const w = (s) => s.trim().split(/\s+/);
module.exports = {
  WORDS: [
    ...w(`curva curvas enfim alarme mana`),
  ].filter(Boolean),
  NAMES: [],
};
