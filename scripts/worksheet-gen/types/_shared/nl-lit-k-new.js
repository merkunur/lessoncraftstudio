/**
 * nl-lit-k-new.js: the factory of K-185, K-186 and K-188 to K-199, the types that the Dutch groep 2 year needs and no type had
 * (batch nl-lit-k, Daily Teaching System, 2026-12-22), and of K-187, the rhyming page that batch nl-lit-3 wrote
 * (finish-the-rhyme.js, data/literacy/nl-lit-3-rijm.js). Printed in Dutch only until another language adds its own page as a
 * native entry (types/_shared/native/<loc>.*.js) with its own words.
 */
'use strict';
const K = require('./native/_nl-lit-k-kit.js');
const { modes } = require('./native/_nl-lit-k-modes.js');
const { NEW } = require('./native/_nl-lit-k-pages.js');
const base = (id, p) => ({ id, slug: p.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: p.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['nl'], difficulty: { 1: {}, 2: {}, 3: {} }, i18n: { en: { title: p.en[0], instruction: p.en[2] } }, skillSentence: { nl: { full: p.full, short: p.short } } });
const dutch = (id, locale) => { if (String(locale || 'en').slice(0, 2) !== 'nl') throw new Error(`${id}: printed in Dutch only (no ${locale} page yet)`); };
function makeNlLitKType(id) {
  const p = NEW[id];
  if (!p) throw new Error('nl-lit-k-new: unknown type ' + id);
  return { ...base(id, p), build({ difficulty, locale }, ctx) { dutch(id, locale); return K.root(p.mode, modes()[p.mode], difficulty, ctx); }, levelSetWords: K.levelSetWords, verify: K.verify };
}
/** "Zelf rijmen: maak het versje af": the task and the verses of batch nl-lit-3, on the kit of groep 5 */
function makeRhymeType(id) {
  const K3 = require('./nl-lit-3-kit.js'), B = require('../../data/literacy/nl-lit-3-rijm.js'), page = require('./finish-the-rhyme.js')(K3, B);
  const p = { slug: 'finish-the-rhyme', exerciseType: 'rhyming-words', en: ['Finish the Rhyme: Make Up the Verse', '', 'Listen to the verse. Which picture rhymes and fits? Circle it.'], full: B.sk[0], short: B.sk[1] };
  return { ...base(id, p), build(args, ctx) { dutch(id, args.locale); return K3.page(page, null, { ...args, unit: null }, ctx); }, levelSetWords: K3.levelSetWords, verify: K3.verify };
}
module.exports = { makeNlLitKType, makeRhymeType };
