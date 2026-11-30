/** K-233 — Write how many syllables each picture's word has. LITERACY sound-match (digit answer). */
'use strict';
const { makeLitSoundMatch } = require('../_shared/lit-sound-match.js');
module.exports = makeLitSoundMatch({
  id: 'K-233', slug: 'count-the-syllables', gradeBand: 'K', exerciseType: 'phonological-awareness', mode: 'syllable-count',
  spread: true,
  data: require('../../data/literacy/syllable-count.json'),
  // REVIEW-5 (2026-11-30): a picture a child of the language names with another word never stands on the page (a card
  // that drew one takes another picture; a page that drew none keeps its draw)
  // REVIEW-4-SIBLINGS (2026-11-30): and this task's own list — a picture whose other name changes THIS answer
  // (data/literacy/sibling-retired.json, merged by types/_shared/sibling-named.js)
  namedOtherwise: require('../_shared/sibling-named.js')('K-233'),
  i18n: { en: { title: 'Count the Syllables', instruction: 'Write how many syllables you hear in each word.' } },
});
