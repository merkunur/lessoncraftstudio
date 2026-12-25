'use strict';
/**
 * counted-pictures.js: the library pictures a child cannot COUNT as one thing (2026-12-25, fi-defects).
 *
 * "toys/crayons" shows three crayons, "toys/cards" a fan of two cards: a page that draws the picture three times and
 * keys 3 is wrong, in every language. The list was read on contact sheets of every picture of every theme. On it:
 * - a picture with two or more of its thing (blocks, balloons, cherries, two pillows, a garden, a forest),
 * - a pair (boots, mittens, gloves, sandals, skis, cymbals), a bunch or a pile (grapes, hay, pancakes, paper),
 * - a whole fruit beside its cut half (lime, fig, beetroot),
 * - a picture that shows other things to count (dice, domino, lego, eggs in a basket or a nest, a pod of peas, stairs).
 * Not on it: one thing with parts (a tree with apples, a bookcase, a person with a tool, sunglasses, trousers).
 *
 * wrap(spec) (lib/load-types.js) looks at every built page of a type that counts (data/counting-types.json: its pictures are
 * counted, added, taken away, shared, compared by number, tallied or graphed). A page without a listed picture is returned as
 * it was built, byte for byte. A page with one is built again from the same seed, another picture of the same theme in the
 * place of the listed one: the numbers, the places and the other pictures stay. When no picture fits the place, the page is
 * drawn from the theme without the listed pictures. The printed page decides; its screen and its key follow it.
 * Test: qa/verify-counted-pictures.js.
 */
const { makeRng } = require('./rng.js');
const L = (theme, nouns) => nouns.split(' ').map((n) => (theme + '/' + n.replace(/_/g, ' ')).toLowerCase());
const NOT_ONE = new Set([
  ...L('4th of July', 'baseball watermelon'),
  ...L('At the Supermarket', 'egg grapes peas'),
  ...L('Easter bw', 'basket easter'), ...L('Easter bw 2', 'basket balloon cookies'), ...L('easter', 'basket daffodil'),
  ...L('activities', 'chess skiing puzzle'),
  ...L('animals bw', 'kangaroo'),
  ...L('apparel bw', 'boots mittens'), ...L('clothing', 'boots flip-flops slippers'),
  ...L('around the house', 'stairs curtains'), ...L('furniture', 'curtains'),
  ...L('beach', 'flip-flops sandals'), ...L('beach bw', 'flip-flops'), ...L('beach bw 2', 'island'),
  ...L('body parts', 'cheeks eyelashes'),
  ...L('breakfast', 'blueberry grapes jam pancake'),
  ...L('camping', 'boots forest nest'),
  ...L('christmas', 'garland lights nativity'),
  ...L('classroom', 'paper'), ...L('classroom bw', 'puzzle'),
  ...L('colors', 'lime'), ...L('dessert bw', 'waffle'),
  ...L('farm bw', 'hay vegetables'),
  ...L('flowers', 'orchid violet wisteria'),
  ...L('food bw 2', 'chips'),
  ...L('fruits', 'cherry fig grapefruit lime mango papaya plum'), ...L('fruits bw', 'cherry grapes'),
  ...L('home and nature bw', 'nest'), ...L('home bw 2', 'pillow'), ...L('household bw', 'curtain'),
  ...L('hospital', 'crutches gloves medicine'),
  ...L('insects and bugs', 'worm'),
  ...L('miscellaneous', 'orchard'), ...L('music', 'cymbals'), ...L('nature bw', 'flower'),
  ...L('objects bw', 'gloves key sneakers'),
  ...L('space bw', 'sky'), ...L('sports bw', 'bowling'),
  ...L('spring', 'garden nest'), ...L('summer', 'flip-flops sandals'),
  ...L('thanksgivinng', 'harvest'), ...L('tools bw', 'gloves'),
  ...L('toys', 'blocks cards chess crayons dice domino lego'), ...L('toys bw 2', 'dice lego puzzle'),
  ...L('travel and holiday bw', 'island'),
  ...L('valentine bw', 'balloon ring'), ...L('valentine bw 2', 'balloon'),
  ...L('vegetables', 'beetroot cabbage garlic'), ...L('vegetables bw 2', 'pea'),
  ...L('weather', 'mittens raindrop'), ...L('winter', 'boots mittens'),
]);
// the number tracing family (types/_shared/number-tracing-more.js) has kept these WORDS off its pools since 2026-11-02; its published pages keep their draws
const NOT_COUNTED_WORDS = new Set(['dice', 'domino', 'cards', 'crayons', 'blocks', 'lego', 'chess']);
// a language shows another file for the library picture (lib/colour-art.js LOC_PICTURES): the shown one -> the pool's own
const SHOWN_FOR = { 'camping/nest': ['spring/nest'] };
const key = (theme, noun) => (String(theme) + '/' + String(noun)).toLowerCase();
/** true when the drawing theme/noun is one thing for a child who counts */
const oneThing = (theme, noun) => !NOT_ONE.has(key(theme, noun));

const PIC_RE = /(?:themes-512|overlay-512\/[0-9a-f]{12})\/([^/"'()]+)\/([^/"'()@]+?)(?:@|%40)/g;
const htmlOf = (r) => [r && r.bodyHtml, ...((r && r.extraPages) || []).map((x) => x && x.bodyHtml)].filter(Boolean).join('');
/** the drawings of a built page: [{ theme, noun, key }] */
function drawn(built) {
  const out = new Map();
  for (const m of htmlOf(built).matchAll(PIC_RE)) { const theme = decodeURIComponent(m[1]), noun = decodeURIComponent(m[2]), k = key(theme, noun); if (!out.has(k)) out.set(k, { theme, noun, key: k }); }
  return [...out.values()];
}
/** the listed drawings a built page shows */
const listed = (built) => drawn(built).filter((d) => NOT_ONE.has(d.key));

// a theme too short of single things for a page (a class of words, a gender) borrows from its neighbour; the coloured themes from coloured ones
const NEIGHBOURS = { '4th of july': ['summer'], fruits: ['vegetables', 'At the Supermarket'], vegetables: ['fruits', 'At the Supermarket'], 'fruits bw': ['vegetables bw'], activities: ['toys', 'music', 'accessories'], christmas: ['winter', 'bakery', 'accessories'],
  weather: ['spring', 'summer', 'winter'], 'dessert bw': ['food bw', 'food bw 2', 'fruits bw'], 'valentine bw': ['valentine bw 2'], 'valentine bw 2': ['valentine bw'], 'space bw': ['vehicles bw 2'],
  'beach bw 2': ['beach bw', 'sea life bw', 'nature bw'], 'beach bw': ['beach bw 2', 'sea life bw'], 'travel and holiday bw': ['vehicles bw', 'beach bw', 'nature bw'], 'home and nature bw': ['home bw', 'nature bw'],
  'home bw 2': ['home bw', 'household bw'], hospital: ['accessories', 'clothing'], 'nature bw': ['home and nature bw', 'animals bw 4'], 'easter bw 2': ['Easter bw'], 'easter bw': ['Easter bw 2'] };
const neighbours = (theme) => NEIGHBOURS[String(theme).toLowerCase()] || (/ bw/i.test(theme) ? ['objects bw', 'household bw'] : ['around the house', 'toys']);
// the last way of a page whose neighbour is too short as well (sv valentine bw: words with an irregular plural)
const WIDE = { 'valentine bw': ['objects bw', 'home bw', 'household bw', 'apparel bw'] };
const wide = (theme) => WIDE[String(theme).toLowerCase()] || [];
const _lent = new Set();   // theme/noun a counting page of this process took from a neighbour
let _deep = 0, _inner = false;
let _swap = null;   // { map: Map(theme/noun lower -> { noun, entry? }), out, add }
/** image-cache/resolve.js labelSafeNouns: the pool while a page is built again */
function pool(theme, list) {
  if (!_swap) return list;
  if (_swap.out) {
    const own = list.filter((n) => oneThing(theme, n.noun));
    return _swap.add ? [...own, ..._swap.add(theme, own).map((y) => y.entry)] : own;
  }
  // the two pictures change places in the list (a list without doubles: the page's other draws stay as they were)
  const back = new Map([..._swap.map].filter(([k, y]) => !y.entry && k.startsWith(key(theme, ''))).map(([k, y]) => [y.noun, k]));
  return list.map((n) => {
    const y = _swap.map.get(key(theme, n.noun)), b = !y && back.get(n.noun);
    return b ? list.find((o) => key(theme, o.noun) === b) || n : !y ? n : y.entry || list.find((o) => o.noun === y.noun) || n;
  });
}
/** image-cache/resolve.js: { theme, noun } of a picture a counting page took from the neighbour of its theme (theme/noun is no drawing of the
 *  library), or null. It holds after the build too: the screen and the page's list of pictures look the drawing up again. */
function borrowed(theme, noun) {
  const M = require('../image-cache/resolve.js').manifest().themes;
  if (!_lent.has(key(theme, noun)) || !M[theme] || M[theme].nouns[noun]) return null;
  return lender(M, theme, noun);
}
function lender(M, theme, noun) {
  for (const t of [...neighbours(theme), ...wide(theme)]) if (M[t] && M[t].nouns[noun] && oneThing(t, noun)) return { theme: t, noun };
  return null;
}
function fromNeighbours(M, theme, own, ok, far) {
  const nb = [], man = M.manifest().themes;
  for (const t of far ? [...neighbours(theme), ...wide(theme)] : neighbours(theme)) for (const n of M.labelSafeNouns(t)) if (ok(t, n.noun) && !man[theme].nouns[n.noun] && (lender(man, theme, n.noun) || {}).theme === t && ![...own, ...nb.map((y) => y.entry)].some((o) => o.noun === n.noun || o.vocabKey === n.vocabKey)) nb.push({ entry: { noun: n.noun, vocabKey: n.vocabKey, px: n.px }, from: t });
  for (const y of nb) _lent.add(key(theme, y.entry.noun));
  return nb;
}
/** the pictures that may stand in the place of the listed drawing theme/noun: the theme's own, then its neighbour's */
function standIns(M, theme, noun, seed, taken, loc) {
  const own = M.labelSafeNouns(theme), B2 = require('./b2-common.js');
  const turn = (l, tag) => { if (!l.length) return []; const at = makeRng(seed + '|one|' + tag).int(0, l.length - 1); return [...l.slice(at), ...l.slice(0, at)]; };
  const mine = own.filter((n) => oneThing(theme, n.noun) && !taken.has(key(theme, n.noun))).map((n) => ({ noun: n.noun }));
  const nb = fromNeighbours(M, theme, own, (t, n) => oneThing(t, n) && !B2.picExcluded(t, n, loc)).filter((y) => !taken.has(key(y.from, y.entry.noun)));
  return [...turn(mine, key(theme, noun)), ...turn(nb, 'next ' + key(theme, noun))];
}
let _types = null;
const counting = (id) => { if (!_types) _types = new Set(require('../data/counting-types.json').types); return _types.has(id); };

function wrap(spec) {
  if (!spec || typeof spec.build !== 'function' || spec.build.__counted || !counting(spec.id)) return spec;
  const build0 = spec.build;
  const PRINT = { answerKey: false, interactive: false, screen: false, keyFill: false, slotsOut: null };
  const chain = (r, fn) => (r && typeof r.then === 'function' ? r.then(fn) : fn(r));
  const countedBuild = function countedBuild(params, ctx) {
    const seed = ctx && ctx.rng && typeof ctx.rng.seed === 'string' ? ctx.rng.seed : null;
    if (_swap || !seed || (typeof process !== 'undefined' && process.env && process.env.WSG_NO_COUNTED === '1')) return build0.call(this, params, ctx);
    // a screen or a key that builds its page inside itself: the outer build decides, once, from the printed page (else the two could take different pictures)
    if (_deep) { const r = build0.call(this, params, ctx); if (r && typeof r.then !== 'function' && listed(r).length) _inner = true; return r; }
    _inner = false;
    const before = ctx.slotsOut ? new Set(Object.keys(ctx.slotsOut)) : null;
    const again = (swap, extra) => {
      if (before && !extra) for (const k of Object.keys(ctx.slotsOut)) if (!before.has(k)) delete ctx.slotsOut[k];
      _swap = swap;
      const off = (x) => { _swap = null; return x; };
      let r;
      _deep++;
      try { r = build0.call(this, params, { ...ctx, rng: makeRng(seed), ...(extra || {}) }); } catch (e) { _swap = null; throw e; } finally { _deep--; }
      return r && typeof r.then === 'function' ? r.then(off, (e) => { _swap = null; throw e; }) : off(r);
    };
    const loc = String((params && params.locale) || 'en').slice(0, 2);
    const sig = (r) => drawn(r).map((d) => d.key).sort().join('|');
    /** the swap the printed page p0 needs (pure over the seed), or { out: true } */
    const decide = (p0) => {
      const M = require('../image-cache/resolve.js');
      let map = new Map(), cur = p0;
      for (let round = 0; round < 12; round++) {
        const bad = listed(cur);
        if (!bad.length) return { map };
        const d = bad[0];
        const targets = [d.key, ...(SHOWN_FOR[d.key] || [])];
        const have = new Set(drawn(cur).map((x) => x.key));
        const now = sig(cur).split('|');
        let hit = null, loose = null;
        for (const t of targets) {
          const j = t.indexOf('/'), theme = Object.keys(M.manifest().themes).find((x) => x.toLowerCase() === t.slice(0, j));
          if (!theme) continue;
          const own = M.labelSafeNouns(theme).find((n) => n.noun.toLowerCase() === t.slice(j + 1));
          if (!own) continue;
          const taken = new Set([...have, ...[...map].map(([k, y]) => key(k.slice(0, k.indexOf('/')), y.noun || y.entry.noun))]);
          for (const y of standIns(M, theme, own.noun, seed, taken, loc)) {
            if (y.entry && loose && !loose.lent) break;   // the theme's own picture comes before a neighbour's
            const m2 = new Map(map).set(t, y);
            let r;
            try { r = again({ map: m2 }, PRINT); } catch (e) { continue; }
            if (r && typeof r.then === 'function') return { out: true };   // (no counting type builds in a promise)
            const s = sig(r).split('|'), kept = now.filter((k) => k !== d.key);
            if (s.includes(d.key) || !kept.every((k) => s.includes(k))) { const n = kept.filter((k) => s.includes(k)).length; if (listed(r).length < bad.length && (!loose || n > loose.n)) loose = { m2, r, n, lent: !!y.entry }; continue; }
            if (s.length === now.length) { hit = { m2, r }; break; }
          }
          if (hit) break;
        }
        hit = hit || loose;
        if (!hit) return { out: true };
        map = hit.m2; cur = hit.r;
      }
      return { out: true };
    };
    const plain = !(ctx.answerKey || ctx.interactive || ctx.screen || ctx.keyFill || (ctx.overrides && Object.keys(ctx.overrides).length));
    const first = () => { _deep++; try { return build0.call(this, params, ctx); } finally { _deep--; } };
    return chain(first(), (r0) => {
      if (!listed(r0).length && !_inner) return r0;
      const p0 = plain ? r0 : again(null, { ...PRINT, overrides: null });
      return chain(p0, (p) => {
        if (!listed(p).length) return r0;   // (a teacher chose the picture in a maker)
        // (a pool too short without its listed pictures takes its neighbour's too; a theme that still cannot: the page as it was, and the test names it)
        const M = require('../image-cache/resolve.js'), B2 = require('./b2-common.js'), memo = {};
        const adder = (far) => (theme) => memo[theme + far] || (memo[theme + far] = (() => { const s0 = _swap; _swap = null; try { return fromNeighbours(M, theme, M.labelSafeNouns(theme), (t, n) => oneThing(t, n) && !B2.picExcluded(t, n, loc), far); } catch (e) { return []; } finally { _swap = s0; } })());
        for (const f of [() => decide(p), () => ({ out: true, add: adder(0) }), () => (wide(params && params.theme).length ? { out: true, add: adder(1) } : null)]) try { const sw = f(); if (!sw) continue; const r = again(sw, sw.out && !plain ? { ...PRINT, overrides: null } : undefined); if (!listed(r).length) return plain || !sw.out ? r : again(sw); } catch (e) { /* the next way */ }
        _deep++; try { return build0.call(this, params, { ...ctx, rng: makeRng(seed) }); } finally { _deep--; _swap = null; }
      });
    });
  };
  countedBuild.__counted = true;
  if (build0.askGuard) countedBuild.askGuard = build0.askGuard;   // (scripts/makers/build-bundles.js reads it)
  spec.build = countedBuild;
  return spec;
}
module.exports = { NOT_ONE, NOT_COUNTED_WORDS, oneThing, drawn, listed, pool, borrowed, counting, wrap };
