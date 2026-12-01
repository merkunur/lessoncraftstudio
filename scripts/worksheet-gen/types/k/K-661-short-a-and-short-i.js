/** K-661 — Short a and Short i (cvc-k factory; English literacy year 2026-11-17) */
'use strict';
const { makeCvcKType } = require('../_shared/cvc-k.js');
module.exports = makeCvcKType({
  id: 'K-661', slug: 'short-a-and-short-i', mode: 'vowel', set: 'ai', exerciseType: 'word-building',
  i18n: { en: { title: "Short a and Short i", instruction: "Short a says /⁠ă⁠/, as in apple. Short i says /⁠ĭ⁠/, as in igloo." } },
});
// (live fix round 6, C24: a picture a child names otherwise — lib/picture-rules-r4.js NAMED_PIC, the net — never stands on
// the page, its word printed or not; a page that showed none keeps its draw)
require('../../lib/ask-guard.js').guard(module.exports, ['K-661'], { ask: false, named: true });
