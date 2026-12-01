/** G2-533 — Bossy r: ar and or (vowels-g2 factory; English literacy year 2026-11-17) */
'use strict';
const { makeVowelG2Type } = require('../_shared/vowels-g2.js');
module.exports = makeVowelG2Type({
  id: 'G2-533', slug: 'bossy-r-ar-and-or', mode: 'aror',
  i18n: { en: { title: "Bossy r: ar and or", instruction: "Bossy r changes the vowel sound: ar says the sound in park, and or says the sound in storm." } },
});
// (live fix round 6, C24: a picture a child names otherwise — lib/picture-rules-r4.js NAMED_PIC, the net — never stands on
// the page, its word printed or not; a page that showed none keeps its draw)
require('../../lib/ask-guard.js').guard(module.exports, ['G2-533'], { ask: false, named: true });
