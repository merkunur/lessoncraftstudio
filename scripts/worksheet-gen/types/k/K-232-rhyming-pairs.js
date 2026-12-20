/**
 * K-232 — Match the two pictures that rhyme. LITERACY, reuses science pair-match.
 *
 * Pairs PER LOCALE (2026-11-30, live fix: the pairs of rhyming-pairs.json are English — cat/hat, dog/frog — and did not
 * rhyme in any other language: Katze/Hut, Hund/Frosch). en keeps data/literacy/rhyming-pairs.json and its pages
 * byte-identical; every other locale draws from data/literacy/rhyming-pairs-native.json: two members of ONE class of the
 * reviewed rhyme bank (data/b3/rhyming-words.js + data/b3/locales), one pair per class, every class sound distinct (es, it,
 * pt: every vowel pattern too). A locale with no native list, or with fewer pairs than a level needs, REFUSES — never
 * the English pairs, never a short page. Gate: qa/verify-k232-rhyming-pairs.js.
 */
'use strict';
const { makeSciencePairMatch } = require('../_shared/science-pair-match.js');
const CFG = {
  id: 'K-232', slug: 'rhyming-pairs', gradeBand: 'K', exerciseType: 'phonological-awareness',
  // 2026-11-30 (native review): the page has 4-5 pairs, so the instruction speaks of every picture and its partner
  i18n: { en: { title: 'Rhyming Pairs', instruction: 'Draw a line from each picture to the picture that rhymes with it.' } },
};
const EN = makeSciencePairMatch({ ...CFG, data: require('../../data/literacy/rhyming-pairs.json') });
const NATIVE = require('../../data/literacy/rhyming-pairs-native.json');
const _byLoc = {};
/** the pair-match spec of a locale: en its own; another locale its native list (absent = refuse) */
function forLocale(L) {
  if (L === 'en') return EN;
  if (!_byLoc[L]) {
    const d = NATIVE.locales && NATIVE.locales[L];
    if (!d || !Array.isArray(d.pairs) || !d.pairs.length) throw new Error('K-232: no native rhyme pairs for ' + L + ' (refuse: never the English pairs)');
    // (live fix round 8, R11-1: two pairs whose classes rhyme or near-rhyme BY SOUND never share a page — lib/rhyme-sound.js)
    const RS = require('../../lib/rhyme-sound.js');
    const badPage = (ps, loc) => ps.some((p, i) => ps.some((q, j) => j > i && p.sound && q.sound && !!RS.clash(p.sound, q.sound, loc)));
    _byLoc[L] = makeSciencePairMatch({ ...CFG, data: d, badPage });
  }
  return _byLoc[L];
}

module.exports = {
  ...EN,
  build(args, ctx) {
    const L = String((args && args.locale) || 'en').slice(0, 2);
    const spec = forLocale(L);
    if (L !== 'en') {
      const need = (spec.difficulty[args.difficulty] || spec.difficulty[2]).pairs;
      const have = NATIVE.locales[L].pairs.filter((p) => !(p.retired === true || (Array.isArray(p.retired) && p.retired.includes(L)))).length;
      if (have < need) throw new Error('K-232 ' + L + ': ' + have + ' native rhyme pairs, level ' + args.difficulty + ' needs ' + need + ' (refuse: never a short page)');
    }
    return spec.build.call(spec, args, ctx);
  },
};
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-232'));
