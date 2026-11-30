/** K-226 — Write the ending sound (final grapheme) of each picture. LITERACY sound-match. */
'use strict';
const { makeLitSoundMatch } = require('../_shared/lit-sound-match.js');
module.exports = makeLitSoundMatch({
  id: 'K-226', slug: 'ending-sounds', gradeBand: 'K', exerciseType: 'phonological-awareness', mode: 'ending',
  spread: true,
  data: require('../../data/literacy/ending-sounds.json'),
  // REVIEW-5 (2026-11-30): a picture a child of the language names with another word never stands on the page (a card
  // that drew one takes another picture; a page that drew none keeps its draw)
  // REVIEW-4-SIBLINGS (2026-11-30): and this task's own list — a picture whose other name changes THIS answer
  // (data/literacy/sibling-retired.json, merged by types/_shared/sibling-named.js)
  namedOtherwise: require('../_shared/sibling-named.js')('K-226'),
  i18n: { en: { title: 'Ending Sounds', instruction: 'Write the letter that each picture ends with.' } },
});
