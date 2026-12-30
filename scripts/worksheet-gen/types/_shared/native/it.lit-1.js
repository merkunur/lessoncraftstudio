/**
 * it.lit-1.js: the Italian pages of 47 worksheet types (66 pages with their units) for italiano in classe prima (Batch it-lit-1, Daily
 * Teaching System, 2026-12-30). Written in Italian, no text is translated. Order and words: YEAR-ADAPT.it.literacy.md, package 2.
 *   _it-lit-1-lettere.js   the letters two at a time in STAMPATO MAIUSCOLO, and J K W X Y
 *   the other modules of MODULES below: sounds and spellings, corsivo, first words, first grammar, talking and rhymes
 * Titles, level lines and skill sentences: data/literacy/it-lit-1-titoli.js. A type with several Italian pages (G1-051:gn …) is a unit
 * type: its Italian units, titles and skills are put on by chain(), every other language keeps its own.
 * Every word a child reads or writes alone is readable at the tappa of its lesson: qa/verify-it-lit-1.js proves it.
 */
'use strict';
const X = require('./_it-lit-1-kit.js');
const TIT = require('../../../data/literacy/it-lit-1-titoli.js');
const MODULES = ['lettere', 'suoni', 'dettati', 'storie', 'corsivo', 'prime', 'frasi', 'parlo'].map((f) => require('./_it-lit-1-' + f + '.js'));
const HOME = {}; for (const M of MODULES) for (const k of Object.keys(M.PAGES)) { if (HOME[k]) throw new Error('it.lit-1: two pages ' + k); HOME[k] = M; }
/** these name no onlyLocales or already list Italian, but had no Italian page */
const REPLACES = new Set(['G1-582']); // the type names no languages, so it counts as printing in all
/** the live makers print these in Italian: their maker page stays, the catalogue page is ours */
const OFFICINA = new Set(['K-571', 'K-533', 'G1-501', 'K-530']);
const isIt = (l) => String(l || '').slice(0, 2) === 'it';
const shortOf = (k) => k.replace(/\.$/, '') + '.';
const strs = (s, key, lv) => { const q = TIT[key], nb = (x) => x.replace(/ /g, '\u00a0'); return { ...s, title: q.t, instruction: q.l[(lv || 1) - 1], ...(q.p ? { printTitle: q.p.map(nb).join(' ') } : { printTitle: undefined }) }; };
const base = (spec, id) => ({ ...(spec.themeAxis && spec.themeAxis.applicable ? { levelSetThemeless: true } : {}), ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), it: '6-8' }, skillSentence: { ...(spec.skillSentence || {}), it: { full: TIT[id].k, short: shortOf(TIT[id].k) } } });

function one(id) { return { build: (args, ctx) => HOME[id].build(id, args, ctx), ...(REPLACES.has(id) ? { replaces: true } : {}), verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: (spec) => base(spec, id) }; }

/** several Italian pages of one type */
function units(id, keys) {
  const U = keys.map((k) => k.split(':')[1]); let last = keys[0];
  const keyOf = (u) => { const k = id + ':' + (u || U[0]); if (!HOME[k]) throw new Error('it.lit-1: no unit ' + k); return k; };
  return {
    build: (args, ctx) => { last = keyOf(args.unit); return HOME[last].build(last, args, ctx); }, verify: X.verifyAll, levelSetWords: X.levelSetWords,
    chain(spec) {
      const ax = spec.unitAxis || {}, other = spec.copyStrings, b = base(spec, keys[0]), skill = { ...b.skillSentence };
      // read by the deck page right after its copy was built: the sentence of the unit that was built last
      Object.defineProperty(skill, 'it', { enumerable: true, get: () => ({ full: TIT[last].k, short: shortOf(TIT[last].k) }) });
      return { ...b, skillSentence: skill,
        unitAxis: { ...ax, applicable: true, units: (l) => (isIt(l) ? U.slice() : ax.units(l)), exemplar: (l) => (isIt(l) ? U[0] : ax.exemplar(l)), tokens: (u, l) => (isIt(l) ? { U: u, L: u, UNIT: u } : ax.tokens ? ax.tokens(u, l) : { U: String(u).charAt(0).toLocaleUpperCase(l) + String(u).slice(1), L: String(u).toLocaleLowerCase(l), UNIT: String(u) }), ...(ax.word ? { word: (u, l) => (isIt(l) ? u : ax.word(u, l)) } : {}) },
        copyStrings: (s, a, ...rest) => { if (isIt(a && a.locale)) { last = keyOf(a.unit); return strs(s, last, a.difficulty); } return other ? other.call(spec, s, a, ...rest) : s; } };
    },
  };
}

/** a page of a live maker: theme, overrides or slots = the maker, untouched; the plain call in Italian = our catalogue page */
function officina(id) {
  return { chain(spec) {
    const { build, verify, levelSetWords, copyStrings } = spec, mine = (a) => isIt(a && a.locale) && !a.theme && !a.unit, make = (c) => !!(c && (c.maker || c.overrides || c.slotsOut));
    let maker = false, other = copyStrings; const own = (s, a, ...rest) => (!maker && mine(a) ? strs(s, id, a.difficulty) : other ? other.call(spec, s, a, ...rest) : s);
    Object.defineProperty(spec, 'copyStrings', { configurable: true, enumerable: true, set(f) { other = f; }, get() { return own; } });
    return { ...base(spec, id),
      build(args, ctx, ...rest) { maker = make(ctx); if (maker || !mine(args)) return build.call(this, args, ctx, ...rest); const r = HOME[id].build(id, args, ctx), q = strs({}, id, args.difficulty); return { ...r, bodyHtml: r.bodyHtml.replace(/<div class="dk-root"/, '<div data-it-lit1="1" class="dk-root"'), strings: { title: q.title, instruction: q.instruction, ...(q.printTitle ? { printTitle: q.printTitle } : {}), __inPlace: true }, meta: { ...r.meta, itLit1: 1 } }; },
      async verify(page, ...rest) { return (await page.evaluate(() => !!document.querySelector('[data-it-lit1]'))) ? X.verifyAll(page) : verify ? verify.call(this, page, ...rest) : []; },
      levelSetWords(m, ...rest) { return m && m.itLit1 ? X.levelSetWords(m) : levelSetWords ? levelSetWords.call(this, m, ...rest) : []; } };
  } };
}

const ids = [...new Set(Object.keys(HOME).map((k) => k.split(':')[0]))];
const NEW = new Set(['G1-186']);   // its own type file builds it
module.exports = Object.fromEntries(ids.filter((id) => !NEW.has(id)).map((id) => { const keys = Object.keys(HOME).filter((k) => k.split(':')[0] === id); return [id, OFFICINA.has(id) ? officina(id) : keys[0].includes(':') ? units(id, keys) : one(id)]; }));
Object.defineProperty(module.exports, '_', { enumerable: false, value: { HOME, TIT, strs, OFFICINA } });
