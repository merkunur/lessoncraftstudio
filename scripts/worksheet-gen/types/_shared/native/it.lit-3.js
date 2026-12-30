/**
 * it.lit-3.js: the Italian pages of 65 worksheet types for italiano in classe terza: reading, writing, speaking (Batch it-lit-3, Daily
 * Teaching System, 2026-12-30). Written in Italian, no text is translated. Order: YEAR-ADAPT.it.literacy.md. Titles, level lines and skill
 * sentences: data/literacy/it-lit-3-titoli.js. Parts: _it-lit-3-parti.js. Indicazioni Nazionali 2012. Proof: qa/verify-it-lit-3.js.
 */
'use strict';
const fs = require('fs'), path = require('path');
const X = require('./_it-lit-1-kit.js');
const TIT = require('../../../data/literacy/it-lit-3-titoli.js');
const MODULES = ['libri', 'racconto', 'scrivere', 'tradizione', 'poesia', 'autori', 'studiare', 'informare', 'lettere', 'esporre', 'lingue'].filter((f) => fs.existsSync(path.join(__dirname, `_it-lit-3-${f}.js`))).map((f) => require('./_it-lit-3-' + f + '.js'));
const HOME = {}; for (const M of MODULES) for (const k of Object.keys(M.PAGES)) { if (HOME[k]) throw new Error('it.lit-3: two pages ' + k); HOME[k] = M; }
const isIt = (l) => String(l || 'en').split('-')[0] === 'it', shortOf = (k) => k.replace(/\.$/, '') + '.';
const strs = (s, key, lv) => { const q = TIT[key], nb = (x) => x.replace(/ /g, '\u00a0'); return { ...s, title: q.t, instruction: q.l[(lv || 1) - 1], ...(q.p ? { printTitle: q.p.map(nb).join(' ') } : { printTitle: undefined }) }; };
const base = (spec, id) => ({ ...(spec.themeAxis && spec.themeAxis.applicable ? { levelSetThemeless: true } : {}), ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), it: TIT[id].age }, skillSentence: { ...(spec.skillSentence || {}), it: { full: TIT[id].k, short: shortOf(TIT[id].k) } } });
const REPLACES = new Set(['G3-501']);   // names no onlyLocales, prints no Italian of its own
const one = (id) => ({ build: (args, ctx) => HOME[id].build(id, args, ctx), ...(REPLACES.has(id) ? { replaces: true } : {}), verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: (spec) => base(spec, id) });

/** a page of a live maker: maker, overrides, slots, a theme or a unit = the maker, untouched; the plain Italian call = our catalogue page */
const OFFICINA = new Set(['G2-480']);
function officina(id) {
  return { chain(spec) {
    const { build, verify, levelSetWords, copyStrings } = spec, mine = (a) => isIt(a && a.locale) && !(a && a.theme) && !(a && a.unit), make = (c) => !!(c && (c.maker || c.overrides || c.slotsOut));
    let maker = false, other = copyStrings; const own = (s, a, ...rest) => (!maker && mine(a) ? strs(s, id, a.difficulty) : other ? other.call(spec, s, a, ...rest) : s);
    Object.defineProperty(spec, 'copyStrings', { configurable: true, enumerable: true, set(f) { other = f; }, get() { return own; } });
    return { ...base(spec, id),
      build(args, ctx, ...rest) { maker = make(ctx); if (maker || !mine(args)) return build.call(this, args, ctx, ...rest); const r = HOME[id].build(id, args, ctx), q = strs({}, id, args.difficulty); return { ...r, bodyHtml: r.bodyHtml.replace(/<div class="dk-root"/, '<div data-it-lit3="1" class="dk-root"'), strings: { title: q.title, instruction: q.instruction, ...(q.printTitle ? { printTitle: q.printTitle } : {}), __inPlace: true }, meta: { ...r.meta, itLit3: 1 } }; },
      async verify(page, ...rest) { return (await page.evaluate(() => !!document.querySelector('[data-it-lit3]'))) ? X.verifyAll(page) : verify ? verify.call(this, page, ...rest) : []; },
      levelSetWords(m, ...rest) { return m && m.itLit3 ? X.levelSetWords(m) : levelSetWords ? levelSetWords.call(this, m, ...rest) : []; } };
  } };
}
const NEW = new Set(['G3-252', 'G3-253']);   // their own type files build them
module.exports = Object.fromEntries(Object.keys(HOME).filter((id) => !NEW.has(id)).map((id) => [id, OFFICINA.has(id) ? officina(id) : one(id)]));
Object.defineProperty(module.exports, '_', { enumerable: false, value: { HOME, TIT, strs, OFFICINA } });
