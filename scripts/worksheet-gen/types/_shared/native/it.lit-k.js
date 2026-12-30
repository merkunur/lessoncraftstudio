/**
 * it.lit-k.js: the Italian pages of 58 types for the last year of the scuola dell'infanzia (5 anni), italiano (batch it-lit-k, Daily
 * Teaching System, 2026-12-30; Indicazioni Nazionali 2025, campo «I discorsi e le parole»). Written in Italian for children who do not
 * read yet: the insegnante reads aloud, the child answers with pictures, circles, numbers and drawings; capitals are looked at and
 * copied, never asked to be read. No text is translated. Pages: _it-lit-k-pagine-a.js to -d.js and _it-lit-k-officina.js (five types
 * that are live makers too), words: data/literacy/it-lit-k.js, check: qa/verify-it-lit-k.js.
 */
'use strict';
const K = require('./_it-lit-k-kit.js');
const { pagina } = require('./_it-lit-k-parti.js');
const ALL = {}, OFFICINA = new Set(Object.keys(require('./_it-lit-k-officina.js')));
for (const f of ['pagine-a', 'pagine-b', 'pagine-c', 'pagine-d', 'officina']) for (const [id, q] of Object.entries(require(`./_it-lit-k-${f}.js`))) { if (ALL[id]) throw new Error('it.lit-k: two pages for ' + id); ALL[id] = { id, ...q }; }
const isIt = (l) => String(l || '').slice(0, 2) === 'it';
/** title, level lines and skill sentence of each type, as strings.js of the batch reads them */
const TIT = Object.fromEntries(Object.entries(ALL).map(([id, q]) => [id, { t: q.title, l: q.l.map((x) => x.i), k: q.full, ...(q.stampa ? { p: q.stampa } : {}), age: '5-7' }]));
const strs = (s, key, lv) => { const q = TIT[key], nb = (x) => x.replace(/ /g, '\u00a0'); return { ...s, title: q.t, instruction: q.l[(lv || 1) - 1], printTitle: q.p ? q.p.map(nb).join(' ') : undefined }; };
const build = (id, lv, ctx) => K.root(ALL[id].mode, (l, rng, c) => pagina(ALL[id], l, rng, c), lv, ctx);
const base = (spec, id) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), it: '5-7' }, skillSentence: { ...(spec.skillSentence || {}), it: { full: ALL[id].full, short: ALL[id].short } } });
const nativa = (id) => ({ build: ({ difficulty }, ctx) => build(id, difficulty, ctx), verify: K.verify, levelSetWords: K.levelSetWords, chain: (spec) => base(spec, id) });
/** a page of a live maker: theme, overrides or slots = the maker, untouched; the plain call in Italian = our catalogue page */
const officina = (id) => ({ chain(spec) {
  const { build: own, verify, levelSetWords, copyStrings } = spec, mine = (a) => isIt(a && a.locale) && !a.theme && !a.unit, live = (c) => !!(c && (c.maker || c.overrides || c.slotsOut));
  let maker = false, other = copyStrings; const nostre = (s, a, ...rest) => (!maker && mine(a) ? strs(s, id, a.difficulty) : other ? other.call(spec, s, a, ...rest) : s);
  Object.defineProperty(spec, 'copyStrings', { configurable: true, enumerable: true, set(f) { other = f; }, get() { return nostre; } });
  return { ...base(spec, id), ...(spec.themeAxis && spec.themeAxis.applicable ? { levelSetThemeless: true } : {}),
    build(args, ctx, ...rest) { maker = live(ctx); if (maker || !mine(args)) return own.call(this, args, ctx, ...rest); const r = build(id, args.difficulty, ctx), q = strs({}, id, args.difficulty); return { ...r, strings: { title: q.title, instruction: q.instruction, ...(q.printTitle ? { printTitle: q.printTitle } : {}), __inPlace: true }, meta: { ...r.meta, itLitK: 1 } }; },
    async verify(page, ...rest) { return (await page.evaluate(() => !!document.querySelector('[data-dk^="svk-it-"]'))) ? K.verify.call(this, page, ...rest) : verify ? verify.call(this, page, ...rest) : []; },
    levelSetWords(m, ...rest) { return m && m.itLitK ? K.levelSetWords.call(this, m, ...rest) : levelSetWords ? levelSetWords.call(this, m, ...rest) : []; } };
} });
module.exports = Object.fromEntries(Object.keys(ALL).map((id) => [id, (OFFICINA.has(id) ? officina : nativa)(id)]));
Object.defineProperty(module.exports, '_', { enumerable: false, value: { ALL, TIT, strs, OFFICINA } });
