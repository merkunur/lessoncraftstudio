/**
 * it.lit-12.js: the Italian pages of 77 worksheet types for italiano in classe prima and classe seconda: listening, reading, writing,
 * speaking (Batch it-lit-12, Daily Teaching System, 2026-12-30). Written in Italian, no text is translated. Order: YEAR-ADAPT.it.literacy.md.
 * Titles, level lines and skill sentences: data/literacy/it-lit-12-titoli.js. The parts that know their height: _it-lit-12-parti.js.
 * Class 1 lines: Indicazioni Nazionali 2025; class 2: Indicazioni 2012. Every page is proved by qa/verify-it-lit-12.js.
 */
'use strict';
const X = require('./_it-lit-1-kit.js');
const TIT = require('../../../data/literacy/it-lit-12-titoli.js');
const MODULES = ['parlare', 'leggere', 'scrivo', 'seconda1', 'racconti', 'seconda2', 'seconda3'].map((f) => require('./_it-lit-12-' + f + '.js'));
const HOME = {}; for (const M of MODULES) for (const k of Object.keys(M.PAGES)) { if (HOME[k]) throw new Error('it.lit-12: two pages ' + k); HOME[k] = M; }
const REPLACES = new Set(['G1-581', 'G1-594']);
const strs = (s, key, lv) => { const q = TIT[key], nb = (x) => x.replace(/ /g, '\u00a0'); return { ...s, title: q.t, instruction: q.l[(lv || 1) - 1], ...(q.p ? { printTitle: q.p.map(nb).join(' ') } : { printTitle: undefined }) }; };
const shortOf = (k) => k.replace(/\.$/, '') + '.';
const base = (spec, id) => ({ ...(spec.themeAxis && spec.themeAxis.applicable ? { levelSetThemeless: true } : {}), ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), it: TIT[id].age }, skillSentence: { ...(spec.skillSentence || {}), it: { full: TIT[id].k, short: shortOf(TIT[id].k) } } });
const one = (id) => ({ build: (args, ctx) => HOME[id].build(id, args, ctx), ...(REPLACES.has(id) ? { replaces: true } : {}), verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: (spec) => base(spec, id) });
/** a page of a live maker: overrides or slots = the maker, untouched; the plain call in Italian = our catalogue page */
const OFFICINA = new Set(['G1-506']), isIt = (l) => String(l || 'en').split('-')[0] === 'it';
function officina(id) {
  return { chain(spec) {
    const { build, verify, levelSetWords, copyStrings } = spec, mine = (a) => isIt(a && a.locale) && !a.theme && !a.unit, make = (c) => !!(c && (c.maker || c.overrides || c.slotsOut));
    let maker = false, other = copyStrings; const own = (s, a, ...rest) => (!maker && mine(a) ? strs(s, id, a.difficulty) : other ? other.call(spec, s, a, ...rest) : s);
    Object.defineProperty(spec, 'copyStrings', { configurable: true, enumerable: true, set(f) { other = f; }, get() { return own; } });
    // story-writing is a maker word, not a catalogue category (topics-taxonomy.json): the printed page goes where the other writing pages are, as in fi.lit-2.js
    return { ...base(spec, id), ...(spec.exerciseType === 'story-writing' ? { exerciseType: 'picture-writing' } : {}),
      build(args, ctx, ...rest) { maker = make(ctx); if (maker || !mine(args)) return build.call(this, args, ctx, ...rest); const r = HOME[id].build(id, args, ctx), q = strs({}, id, args.difficulty); return { ...r, bodyHtml: r.bodyHtml.replace(/<div class="dk-root"/, '<div data-it-lit12="1" class="dk-root"'), strings: { title: q.title, instruction: q.instruction, ...(q.printTitle ? { printTitle: q.printTitle } : {}), __inPlace: true }, meta: { ...r.meta, itLit12: 1 } }; },
      async verify(page, ...rest) { return (await page.evaluate(() => !!document.querySelector('[data-it-lit12]'))) ? X.verifyAll(page) : verify ? verify.call(this, page, ...rest) : []; },
      levelSetWords(m, ...rest) { return m && m.itLit12 ? X.levelSetWords(m) : levelSetWords ? levelSetWords.call(this, m, ...rest) : []; } };
  } };
}
module.exports = Object.fromEntries(Object.keys(HOME).map((id) => [id, OFFICINA.has(id) ? officina(id) : one(id)]));
Object.defineProperty(module.exports, '_', { enumerable: false, value: { HOME, TIT, strs, OFFICINA } });
