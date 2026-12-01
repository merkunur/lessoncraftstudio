/** G2-534 — er, ir, and ur: One Sound, Three Spellings (vowels-g2 factory; English literacy year 2026-11-17) */
'use strict';
const { makeVowelG2Type } = require('../_shared/vowels-g2.js');
module.exports = makeVowelG2Type({
  id: 'G2-534', slug: 'er-ir-and-ur-one-sound-three-spellings', mode: 'erirur',
  i18n: { en: { title: "er, ir, and ur: One Sound, Three Spellings", instruction: "er, ir, and ur say the same sound: her, first, turn." } },
});
// (live fix round 6, C24: a picture a child names otherwise — lib/picture-rules-r4.js NAMED_PIC, the net — never stands on
// the page, its word printed or not; a page that showed none keeps its draw)
require('../../lib/ask-guard.js').guard(module.exports, ['G2-534'], { ask: false, named: true });
