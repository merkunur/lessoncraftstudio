/**
 * sv-3a.js — the bank of Batch SV-3a (Daily Teaching System Stage F-3, 2026-12-09), Swedish årskurs 3: the reading
 * stage of every page (the end of the reading scope, 15: in åk 3 every spelling of åk 1-2 is read; ch, -tion, é, c
 * spoken k and loanword spellings stay out) and the library colour pictures, each named with the word a nine-year-old
 * Swede uses (read at print size on the contact sheet, 2026-12-09). The texts are in sv-3a-texts.js.
 *
 * Pictures read and refused (they show something else at print size): beach/net (a landing net, en håv, not a fishing
 * net), christmas/crystal_ball (a snow globe), Things That Fly/pegasus, forest creatures/bear and toys/teddy_bear (a
 * teddy), camping/river (å or älv: two words), miscellaneous/autumn (one autumn tree, not a forest), summer/sandcastle.
 */
'use strict';
const TX = require('./sv-3a-texts.js');

const STAGE = {};
for (let n = 737; n <= 758; n++) STAGE['G3-' + n] = 15;

const PICS = {
  skog: 'camping/forest', strand: 'summer/beach', 'kök': 'around the house/kitchen',
  flicka: 'toys/girl', 'räv': 'animals/fox', igelkott: 'forest creatures/hedgehog', mus: 'forest creatures/mouse',
  drake: 'Things That Fly/dragon', varg: 'animals/wolf', 'spöke': 'miscellaneous/ghost',
  berg: 'camping/mountain', 'sjö': 'camping/lake', stuga: 'camping/cabin', bro: 'miscellaneous/bridge', 'ö': 'beach/island',
  trollstav: 'accessories/wand', ring: 'accessories/ring', nyckel: 'around the house/key', krona: 'accessories/crown',
  'dörr': 'around the house/door', hund: 'pets/dog', katt: 'pets/cat',
};

module.exports = { STAGE, PICS, ...TX };
