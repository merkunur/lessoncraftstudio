/** K-664 — Which Word Matches? One Letter Is Different (cvc-k factory; English literacy year 2026-11-17) */
'use strict';
const { makeCvcKType } = require('../_shared/cvc-k.js');
module.exports = makeCvcKType({
  id: 'K-664', slug: 'which-word-matches-the-picture', mode: 'pair', exerciseType: 'syllable-reading',
  i18n: { en: { title: "Which Word Matches? One Letter Is Different", instruction: "Two words can look almost the same: one letter makes them different words." } },
});
// (live fix round 6, C24: a picture a child names otherwise — lib/picture-rules-r4.js NAMED_PIC, the net — never stands on
// the page, its word printed or not; a page that showed none keeps its draw)
require('../../lib/ask-guard.js').guard(module.exports, ['K-664'], { ask: false, named: true });
