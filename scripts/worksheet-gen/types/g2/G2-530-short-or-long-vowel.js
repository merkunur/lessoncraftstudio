/** G2-530 — Short or Long Vowel? (vowels-g2 factory; English literacy year 2026-11-17) */
'use strict';
const { makeVowelG2Type } = require('../_shared/vowels-g2.js');
module.exports = makeVowelG2Type({
  id: 'G2-530', slug: 'short-or-long-vowel', mode: 'shortlong',
  i18n: { en: { title: "Short or Long Vowel?", instruction: "A short vowel says its sound: hop. A long vowel says its name: hope." } },
});
// (live fix round 6, C24: a picture a child names otherwise — lib/picture-rules-r4.js NAMED_PIC, the net — never stands on
// the page, its word printed or not; a page that showed none keeps its draw)
require('../../lib/ask-guard.js').guard(module.exports, ['G2-530'], { ask: false, named: true });
