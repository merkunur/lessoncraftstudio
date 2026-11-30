/** K-228 — Sort pictures by their beginning sound (letter bins). LITERACY, reuses science concept-sort. */
'use strict';
const { makeLitSort } = require('../_shared/lit-sort.js');
module.exports = makeLitSort({
  id: 'K-228', slug: 'sort-by-beginning-sound', gradeBand: 'K', exerciseType: 'beginning-sounds',
  data: require('../../data/literacy/sort-by-beginning-sound.json'),
  // REVIEW-5 (2026-11-30): a picture a child of the language names with another word never stands on the page (a card
  // that drew one takes another picture; a page that drew none keeps its draw)
  // REVIEW-4-SIBLINGS (2026-11-30): and this task's own list — a picture whose other name changes THIS answer
  // (data/literacy/sibling-retired.json, merged by types/_shared/sibling-named.js)
  namedOtherwise: require('../_shared/sibling-named.js')('K-228'),
  i18n: { en: { title: 'Sort by Beginning Sound', instruction: 'Draw a line from each picture to the letter it begins with.' } },
});
