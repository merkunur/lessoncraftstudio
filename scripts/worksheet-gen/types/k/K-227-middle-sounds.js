/** K-227 — Write the middle (medial vowel) sound of each picture. LITERACY sound-match. */
'use strict';
const { makeLitSoundMatch } = require('../_shared/lit-sound-match.js');
module.exports = makeLitSoundMatch({
  id: 'K-227', slug: 'middle-sounds', gradeBand: 'K', exerciseType: 'phonological-awareness', mode: 'middle',
  spread: true,
  data: require('../../data/literacy/middle-sounds.json'),
  // REVIEW-5 (2026-11-30): a picture a child of the language names with another word never stands on the page (a card
  // that drew one takes another picture; a page that drew none keeps its draw)
  // REVIEW-4-SIBLINGS (2026-11-30): and this task's own list — a picture whose other name changes THIS answer
  // (data/literacy/sibling-retired.json, merged by types/_shared/sibling-named.js)
  namedOtherwise: require('../_shared/sibling-named.js')('K-227'),
  i18n: { en: { title: 'Middle Sounds', instruction: 'Write the vowel you hear in the middle of each word.' } },
});
