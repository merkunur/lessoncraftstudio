/**
 * it.lit-23.js: the Italian pages of 80 worksheet types for italiano in classe seconda and classe terza (four of them for classe prima):
 * spelling, grammar, words (Batch it-lit-23, Daily Teaching System, 2026-12-30). Written in Italian, no text is translated. Order:
 * YEAR-ADAPT.it.literacy.md. Titles, level lines and skill sentences: data/literacy/it-lit-23-titoli.js. Parts: _it-lit-23-parti.js.
 * Indicazioni Nazionali 2012 (classes 2 and 3), 2025 (class 1). A type with several Italian pages (G2-059:imperfetto …) is a unit type: its
 * Italian units, titles and ages are put on by chain(), every other language keeps its own. Proof: qa/verify-it-lit-23.js.
 */
'use strict';
const fs = require('fs'), path = require('path');
const X = require('./_it-lit-1-kit.js');
const TIT = require('../../../data/literacy/it-lit-23-titoli.js');
const MODULES = ['acca', 'orto', 'frase2', 'verbi', 'parole2', 'terza1', 'terza2'].filter((f) => fs.existsSync(path.join(__dirname, `_it-lit-23-${f}.js`))).map((f) => require('./_it-lit-23-' + f + '.js'));
const HOME = {}; for (const M of MODULES) for (const k of Object.keys(M.PAGES)) { if (HOME[k]) throw new Error('it.lit-23: two pages ' + k); HOME[k] = M; }
const isIt = (l) => String(l || 'en').split('-')[0] === 'it', shortOf = (k) => k.replace(/\.$/, '') + '.';
const strs = (s, key, lv) => { const q = TIT[key], nb = (x) => x.replace(/ /g, '\u00a0'); return { ...s, title: q.t, instruction: q.l[(lv || 1) - 1], ...(q.p ? { printTitle: q.p.map(nb).join(' ') } : { printTitle: undefined }) }; };
const base = (spec, id) => ({ ...(spec.themeAxis && spec.themeAxis.applicable ? { levelSetThemeless: true } : {}), ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), it: TIT[id].age }, skillSentence: { ...(spec.skillSentence || {}), it: { full: TIT[id].k, short: shortOf(TIT[id].k) } } });
const one = (id) => ({ build: (args, ctx) => HOME[id].build(id, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: (spec) => base(spec, id) });
const getter = (o, k, get) => Object.defineProperty(o, k, { enumerable: true, configurable: true, get });

/** several Italian pages of one type; sentence and age follow the unit that was built last (both are read right after the build) */
function units(id, keys) {
  const U = keys.map((k) => k.split(':')[1]); let last = keys[0];
  const keyOf = (u) => { const k = id + ':' + (u || U[0]); if (!HOME[k]) throw new Error('it.lit-23: no unit ' + k); return k; };
  return {
    build: (args, ctx) => { last = keyOf(args.unit); return HOME[last].build(last, args, ctx); }, verify: X.verifyAll, levelSetWords: X.levelSetWords,
    chain(spec) {
      const ax = spec.unitAxis || {}, other = spec.copyStrings, b = base(spec, keys[0]);
      return { ...b, skillSentence: getter({ ...b.skillSentence }, 'it', () => ({ full: TIT[last].k, short: shortOf(TIT[last].k) })), ageRangeByLocale: getter({ ...b.ageRangeByLocale }, 'it', () => TIT[last].age),
        unitAxis: { ...ax, applicable: true, units: (l) => (isIt(l) ? U.slice() : ax.units ? ax.units(l) : []), exemplar: (l) => (isIt(l) ? U[0] : ax.exemplar(l)), tokens: (u, l) => (isIt(l) ? { U: u, L: u, UNIT: u } : ax.tokens ? ax.tokens(u, l) : { U: String(u).charAt(0).toLocaleUpperCase(l) + String(u).slice(1), L: String(u).toLocaleLowerCase(l), UNIT: String(u) }), ...(ax.word ? { word: (u, l) => (isIt(l) ? u : ax.word(u, l)) } : {}) },
        copyStrings: (s, a, ...rest) => { if (isIt(a && a.locale)) { last = keyOf(a.unit); return strs(s, last, a.difficulty); } return other ? other.call(spec, s, a, ...rest) : s; } };
    },
  };
}

/** a page of a live maker: maker, overrides, slots, a theme or a unit that is not ours = the maker, untouched; the plain Italian call (or our unit) = our catalogue page */
const OFFICINA = new Set(['G2-315', 'G2-326', 'G2-482', 'G2-485', 'G2-486', 'G2-487']);
function officina(id, keys) {
  const U = keys[0].includes(':') ? keys.map((k) => k.split(':')[1]) : null, keyOf = (a) => (U ? `${id}:${a.unit}` : id); let last = keys[0];
  return { chain(spec) {
    const { build, verify, levelSetWords, copyStrings } = spec, mine = (a) => isIt(a && a.locale) && !(a && a.theme) && (U ? !!(a && U.includes(a.unit)) : !(a && a.unit)), make = (c) => !!(c && (c.maker || c.overrides || c.slotsOut)), b = base(spec, keys[0]), ax = spec.unitAxis;
    let maker = false, other = copyStrings; const own = (s, a, ...rest) => { if (maker || !mine(a)) return other ? other.call(spec, s, a, ...rest) : s; last = keyOf(a); return strs(s, last, a.difficulty); };
    Object.defineProperty(spec, 'copyStrings', { configurable: true, enumerable: true, set(f) { other = f; }, get() { return own; } });
    return { ...b, skillSentence: getter({ ...b.skillSentence }, 'it', () => ({ full: TIT[last].k, short: shortOf(TIT[last].k) })),
      ...(U && ax ? { unitAxis: { ...ax, tokens: (u, l) => { try { return ax.tokens(u, l); } catch (e) { if (isIt(l) && U.includes(u)) return { U: u, L: u, UNIT: u }; throw e; } } } } : {}),
      build(args, ctx, ...rest) { maker = make(ctx); if (maker || !mine(args)) return build.call(this, args, ctx, ...rest); last = keyOf(args); const r = HOME[last].build(last, args, ctx), q = strs({}, last, args.difficulty); return { ...r, bodyHtml: r.bodyHtml.replace(/<div class="dk-root"/, '<div data-it-lit23="1" class="dk-root"'), strings: { title: q.title, instruction: q.instruction, ...(q.printTitle ? { printTitle: q.printTitle } : {}), __inPlace: true }, meta: { ...r.meta, itLit23: 1 } }; },
      async verify(page, ...rest) { return (await page.evaluate(() => !!document.querySelector('[data-it-lit23]'))) ? X.verifyAll(page) : verify ? verify.call(this, page, ...rest) : []; },
      levelSetWords(m, ...rest) { return m && m.itLit23 ? X.levelSetWords(m) : levelSetWords ? levelSetWords.call(this, m, ...rest) : []; } };
  } };
}
const NEW = new Set(['G2-204', 'G3-250', 'G3-251']);   // their own type files build them
const ids = [...new Set(Object.keys(HOME).map((k) => k.split(':')[0]))].filter((id) => !NEW.has(id));
module.exports = Object.fromEntries(ids.map((id) => { const keys = Object.keys(HOME).filter((k) => k.split(':')[0] === id); return [id, OFFICINA.has(id) ? officina(id, keys) : keys[0].includes(':') ? units(id, keys) : one(id)]; }));
Object.defineProperty(module.exports, '_', { enumerable: false, value: { HOME, TIT, strs, OFFICINA } });
