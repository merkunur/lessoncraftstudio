'use strict';
/** Words the minilibros 61 to 120 add to words.es.js. Batch 1b, 2 January 2027. */
const w = (s) => s.trim().split(/\s+/);
module.exports = {
  WORDS: [
    ...w(`pasea pasean miren chas jala jalan deja llegué gusto talán puntas campana olvidado peluquero pantuflas soplamos duérmete llegó`),
  ].filter(Boolean),
  NAMES: [],
};
