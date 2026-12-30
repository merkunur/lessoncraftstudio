/**
 * native-pages.js — a language's OWN page of an existing worksheet type (Daily Teaching System, 2026-12-21).
 *
 * Until now a type got its German or Swedish page by a wrapper written into the type's own file (germanKita(…), withSwedish3(…)).
 * With four languages in work at the same time that puts four builders into the same type files. Here each batch keeps its
 * pages in its own file, and no type file is touched:
 *
 *   scripts/worksheet-gen/types/_shared/native/<loc>.<batch>.js      module.exports = { 'K-910': { … }, 'K-940': { … } }
 *
 * One entry:
 *   build(args, ctx, base)   the page in this language; returns { bodyHtml, meta, extraPages? } like every type.
 *                            args = { difficulty, locale, … }. base(args2, ctx2) is the type's build as it was, for a page that
 *                            keeps the original drawing and changes its words: base({ ...args, locale: 'en' }, ctx).
 *   verify(page)?            the render check of this language's page; without it the type's own check runs.
 *   levelSetWords(meta)?     what a copy prints, to keep the copies of a set apart; without it the type's own.
 *   replaces?: true          only when the type already prints in this language and the page is meant to be new. Otherwise refused.
 *   chain(spec)?             returns properties that wrap the type's own, as sv-checks.js / de-checks.js chain(type, id) do (check
 *                            cards). An entry may have chain and no build: a type that prints in the language already.
 *   props?                   more properties that belong to this language alone and that the type does not have yet
 *                            (a name the type already has is refused: use chain).
 *
 * The entry's page carries data-native="<loc>" on its first element (put there by this file): verify and levelSetWords
 * are chosen by it. Every page of every other language is built by the untouched original function.
 *
 * Who calls it: lib/load-types.js for every type it loads; a program that requires a type file directly calls apply(spec).
 *   WSG_SKIP_NATIVE=fr.lit-a,nl.world-k   leaves out batch files somebody is still writing.
 *   WSG_MINE=it.rdr-1b                    (2026-12-30) many write at once: a batch file that is NOT named here and has a fault is left out
 *                                         with one line on stderr; your own batches stay strict. Never set for a gate or a release.
 *   node scripts/worksheet-gen/lib/native-pages.js            lists the batches and checks them against the types
 *   node scripts/worksheet-gen/lib/native-pages.js --test     the self test
 */
'use strict';
const fs = require('fs');
const path = require('path');
const DIR = path.join(__dirname, '..', 'types', '_shared', 'native');
const DONE = Symbol.for('lcs.native-pages.applied');
const LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
const FIELDS = new Set(['build', 'verify', 'levelSetWords', 'replaces', 'props', 'chain']);
const loc2 = (l) => String(l || 'en').slice(0, 2);

const mine = () => new Set(String(process.env.WSG_MINE || '').split(',').map((x) => x.trim()).filter(Boolean));
const leftOut = new Set();
const leave = (name, e) => { if (!leftOut.has(name)) { leftOut.add(name); console.error('WSG_MINE: left out ' + name + ' (' + String(e.message).split('\n')[0].slice(0, 140) + ')'); } };

/** Map type id → [{ loc, batch, entry }] of every batch file. */
function readBatches(dir = DIR) {
  const byId = new Map();
  if (!fs.existsSync(dir)) return byId;
  const skip = new Set(String(process.env.WSG_SKIP_NATIVE || '').split(',').map((x) => x.trim()).filter(Boolean));
  for (const f of fs.readdirSync(dir).sort()) {
    const m = /^([a-z]{2})\.([a-z0-9-]+)\.js$/.exec(f);
    if (!m) continue;                       // helpers of a batch: any other name, for example _fr-parts.js
    const [, loc, batch] = m;
    if (skip.has(loc + '.' + batch)) continue;
    if (!LOCALES.includes(loc)) throw new Error('native-pages: ' + f + ': unknown language ' + loc);
    const M = mine(), others = M.size > 0 && !M.has(loc + '.' + batch);
    let file; try { file = require(path.join(dir, f)); } catch (e) { if (!others) throw e; leave(loc + '.' + batch, e); continue; }
    for (const [id, entry] of Object.entries(file)) { try {
      if (!/^(?:K|G[123])-\d{3}$/.test(id)) throw new Error('native-pages: ' + f + ': not a type id: ' + id);
      if (!entry || (typeof entry.build !== 'function' && typeof entry.chain !== 'function')) throw new Error('native-pages: ' + f + ' ' + id + ': neither build nor chain');
      for (const k of Object.keys(entry)) if (!FIELDS.has(k)) throw new Error('native-pages: ' + f + ' ' + id + ': unknown field ' + k);
      const list = byId.get(id) || byId.set(id, []).get(id);
      const other = entry.build && list.find((x) => x.loc === loc && x.entry.build);
      if (other) throw new Error('native-pages: ' + id + ' has two ' + loc + ' pages: ' + other.batch + ' and ' + batch);
      list.push({ loc, batch, entry });
      } catch (e) { if (!others) throw e; leave(loc + '.' + batch + ' ' + id, e); }
    }
  }
  return byId;
}
let _batches = null;
const batches = () => (_batches = _batches || readBatches());

const mark = (html, loc) => {
  const out = String(html).replace(/<(?!style|link|script|!)([a-z][a-z0-9-]*)/i, `<$1 data-native="${loc}"`);
  if (out === String(html)) throw new Error('native-pages: the page has no element to carry data-native');
  return out;
};

/** Puts the native pages on a type; returns the same object. A type without any is returned untouched. */
function apply(spec, map = batches()) {
  if (!spec || !spec.id || spec[DONE]) return spec;
  let list = map.get(spec.id);
  if (!list || !list.length) return spec;
  const M = mine();
  if (M.size) list = list.filter(({ loc, batch, entry }) => {   // an entry of somebody else that would be refused below is left out
    if (M.has(loc + '.' + batch)) return true;
    const has = spec.onlyLocales ? spec.onlyLocales.includes(loc) : true;
    const bad = entry.build && has && !entry.replaces ? 'already prints in ' + loc : Object.keys(entry.props || {}).find((k) => k in spec);
    if (bad) leave(loc + '.' + batch + ' ' + spec.id, { message: String(bad) });
    return !bad;
  });
  const id = spec.id, build = spec.build, verify = spec.verify, words = spec.levelSetWords;
  const pages = list.filter((x) => x.entry.build);
  const by = Object.fromEntries(pages.map((x) => [x.loc, x]));
  for (const { loc, batch, entry } of list) {
    const has = spec.onlyLocales ? spec.onlyLocales.includes(loc) : true;
    if (entry.build && has && !entry.replaces) throw new Error(`native-pages: ${spec.id} already prints in ${loc} (batch ${batch}): use the type as it is, or say replaces: true`);
    for (const k of Object.keys(entry.props || {})) if (k in spec) throw new Error(`native-pages: ${spec.id}: props.${k} would overwrite the type's own (batch ${batch})`);
  }
  if (pages.length && spec.onlyLocales) spec.onlyLocales = [...new Set([...spec.onlyLocales, ...Object.keys(by)])];
  if (pages.length) spec.build = function (args, ctx, ...rest) {
    const n = by[loc2(args && args.locale)];
    // a type made of this one ({ ...base }) copies this function: it has another id and keeps the page as it was drawn
    if (!n || (this && this.id && this.id !== id)) return build.call(this, args, ctx, ...rest);
    const out = n.entry.build.call(this, args, ctx, (a, c) => build.call(this, a, c || ctx, ...rest));
    return { ...out, bodyHtml: mark(out.bodyHtml, n.loc), meta: { ...out.meta, native: n.loc } };
  };
  if (pages.some((x) => x.entry.verify)) {
    spec.verify = async function (page, ...rest) {
      const loc = await page.evaluate(() => { const e = document.querySelector('[data-native]'); return e ? e.getAttribute('data-native') : ''; });
      const n = by[loc];
      if (n && n.entry.verify) return n.entry.verify.call(this, page, ...rest);
      return verify ? verify.call(this, page, ...rest) : [];
    };
  }
  if (pages.some((x) => x.entry.levelSetWords)) {
    spec.levelSetWords = function (meta, ...rest) {
      const n = meta && by[meta.native];
      if (n && n.entry.levelSetWords) return n.entry.levelSetWords.call(this, meta, ...rest);
      return words ? words.call(this, meta, ...rest) : [];
    };
    if (!words) spec.levelSetWords.nativeOnly = true;
  }
  for (const { entry } of list) { Object.assign(spec, entry.props || {}); if (entry.chain) Object.assign(spec, entry.chain(spec)); }
  Object.defineProperty(spec, DONE, { value: true });
  return spec;
}

module.exports = { apply, readBatches, batches, DIR };

function selfTest() {
  const assert = require('assert');
  const mk = (o) => ({ id: 'K-910', onlyLocales: ['de'], build: ({ locale }) => ({ bodyHtml: '<style>a{}</style><div class="x">' + locale + '</div>', meta: { mode: 'm' } }), verify: async () => ['own'], levelSetWords: () => ['own'], ...o });
  const map = (loc, entry) => new Map([['K-910', [{ loc, batch: 't', entry }]]]);
  const e = { build: (a, ctx, base) => ({ ...base({ ...a, locale: 'de' }, ctx), meta: { mode: 'n' } }), levelSetWords: () => ['sv'] };
  const s = apply(mk(), map('sv', e));
  assert.deepStrictEqual(s.onlyLocales, ['de', 'sv']);
  assert.strictEqual(s.build({ locale: 'de' }, {}).bodyHtml, mk().build({ locale: 'de' }).bodyHtml, 'another language changed');
  const sv = s.build({ locale: 'sv' }, {});
  assert.strictEqual(sv.bodyHtml, '<style>a{}</style><div data-native="sv" class="x">de</div>');
  assert.deepStrictEqual(s.levelSetWords(sv.meta), ['sv']);
  assert.ok(!/data-native/.test(({ ...s, id: 'K-911' }).build({ locale: 'sv' }, {}).bodyHtml), 'a type made of this one shows its native page');
  assert.deepStrictEqual(s.levelSetWords({ mode: 'm' }), ['own']);
  const once = s.build; assert.strictEqual(apply(s, map('sv', e)).build, once, 'applied twice');
  assert.throws(() => apply(mk(), map('de', e)), /already prints in de/);
  assert.throws(() => apply(mk({ onlyLocales: undefined }), map('fr', e)), /already prints in fr/);
  assert.doesNotThrow(() => apply(mk(), map('de', { ...e, replaces: true })));
  assert.throws(() => apply(mk(), map('sv', { ...e, props: { verify: 1 } })), /would overwrite/);
  assert.throws(() => apply(mk(), map('sv', { build: () => ({ bodyHtml: 'text only', meta: {} }) })).build({ locale: 'sv' }, {}), /no element/);
  const plain = mk({ id: 'K-001' }); const b = plain.build; assert.strictEqual(apply(plain, map('sv', e)).build, b, 'a type without native pages was touched');
  const c0 = mk({ cards: (l) => l === 'de' ? ['de'] : null }), cb = c0.build;
  apply(c0, map('sv', { chain: (t) => { const own = t.cards; return { cards: (l) => (l === 'sv' ? ['sv'] : own(l)) }; } }));
  assert.deepStrictEqual([c0.cards('sv'), c0.cards('de'), c0.onlyLocales], [['sv'], ['de'], ['de']]);
  assert.strictEqual(c0.build, cb, 'an entry with only a chain changed the page');
  const v = apply(mk(), map('sv', { ...e, verify: async () => ['native'] }));
  const page = (loc) => ({ evaluate: async () => loc });
  return Promise.all([v.verify(page('sv')), v.verify(page(''))]).then(([a, c]) => { assert.deepStrictEqual([a, c], [['native'], ['own']]); console.log('native-pages: self test passed'); });
}
if (require.main === module) {
  if (process.argv.includes('--test')) selfTest().catch((err) => { console.error(err); process.exit(1); });
  else {
    const { loadType } = require('./load-types.js');
    const n = {};
    for (const [id, list] of batches()) { loadType(id); for (const x of list) (n[x.loc + '.' + x.batch] = n[x.loc + '.' + x.batch] || []).push(id); }
    for (const [k, ids] of Object.entries(n)) console.log(k + ': ' + ids.length + ' types');
    console.log(Object.keys(n).length + ' batches; every entry fits its type');
  }
}
