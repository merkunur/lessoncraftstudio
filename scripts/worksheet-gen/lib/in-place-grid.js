'use strict';
/**
 * in-place-grid.js — live fix round 7 (2026-12-01, the coordinator's ruling on the held pages, group B): a LIVE page that the
 * round-7 refusals leave unbuildable at its own grid, and that builds at a smaller grid its type already has (the same task —
 * the same hit position, foil rule, mode and word lengths — fewer items, the same slug and theme), is republished in place at
 * that grid. data/literacy/in-place-grid.json lists each such page by its build key
 *   "<type>|<locale>|<theme>|<level>|<unit>|<variant>|<seedVariant>" → { grid: {the level keys that change}, why, slug }
 * and every other page builds exactly as before (the wrapper only acts on a listed key). Hooked in lib/load-types.js, so the
 * generate path (cli.js) and every tool that loads a type through it build the listed pages at their in-place grid.
 */
let _map = null;
function map() {
  if (_map) return _map;
  try { _map = require('../data/literacy/in-place-grid.json'); } catch (e) { _map = {}; }
  return _map;
}
/** the build key of a page: its type, locale, theme, level, unit, copy and seed copy (as cli.js and lf.js build it) */
const keyOf = (id, p, c) => [id, String((p && p.locale) || 'en').slice(0, 2), (p && p.theme) || '', p && p.difficulty, (p && p.unit) || '', (c && c.variant) || 1, (c && c.seedVariant) || ''].join('|');
/** the level config with the grid keys of the entry (a nested hunt / pair / positions object merged key by key) */
function merge(cfg, g) {
  const out = { ...cfg };
  for (const [k, v] of Object.entries(g || {})) out[k] = v && typeof v === 'object' && !Array.isArray(v) && cfg && cfg[k] && typeof cfg[k] === 'object' ? { ...cfg[k], ...v } : v;
  return out;
}
// (live fix round 10a, 2026-12-01) while a LISTED page builds, its entry is the current one: a type reads `bankAdd` (words of the
// library added to that page's own bank — K-317), and every shared pool refuses the drawings of `drop` (lib/b2-common.js picExcluded)
let _cur = null;
/** the in-place entry of the page being built, or null */
const current = () => _cur;
/** true while a listed page that drops theme/noun is building */
const dropped = (theme, noun) => !!(_cur && _cur.drop && _cur.drop.some((k) => k.toLowerCase() === (String(theme) + '/' + String(noun)).toLowerCase()));
/** wrap a type spec's build once: a listed page builds with its in-place grid, every other page untouched */
function wrap(spec) {
  if (!spec || typeof spec.build !== 'function' || spec.build.__inPlaceGrid) return spec;
  const build0 = spec.build;
  const inPlaceGridBuild = function inPlaceGridBuild(params, ctx) {
    // (WSG_NO_IN_PLACE_GRID=1: a type gate that measures the TYPE's design pages, not the republish list — round 8)
    const e = (typeof process !== 'undefined' && process.env && process.env.WSG_NO_IN_PLACE_GRID === '1') ? null : map()[keyOf(this && this.id, params, ctx)];
    if (!e || !this || !this.difficulty || !this.difficulty[params.difficulty]) return build0.call(this, params, ctx);
    const self = e.grid ? { ...this, difficulty: { ...this.difficulty, [params.difficulty]: merge(this.difficulty[params.difficulty], e.grid) } } : this;
    // (live fix round 9, 2026-12-01) reseed: the page drawn from another seed of its own (print, screen and key alike: one seed)
    const ctx2 = e.reseed && ctx && ctx.rng && typeof ctx.rng.seed === 'string' ? { ...ctx, rng: require('./rng.js').makeRng(ctx.rng.seed + '|r9-reseed-' + e.reseed) } : ctx;
    const prev = _cur;
    let r;
    _cur = e;
    try { r = build0.call(self, params, ctx2); } finally { _cur = prev; }
    if (!e.strings) return r;
    // (live fix round 9, 2026-12-01) the page's own words follow its grid: the entry's instruction (render/render-instance.js reads strings.__inPlace)
    const put = (b) => { if (b && typeof b === 'object') b.strings = { ...(b.strings || {}), ...e.strings, __inPlace: true }; return b; };
    return r && typeof r.then === 'function' ? r.then(put) : put(r);
  };
  inPlaceGridBuild.__inPlaceGrid = true;
  spec.build = inPlaceGridBuild;
  return spec;
}
/**
 * (live fix round 10b, 2026-12-06, RULINGS-10b B) `poolAdd`: { "<page theme>": ["<theme>/<noun>", …] } — library drawings of another
 * theme that join that page's theme pool (lib/b2-common.js entriesFor), drawn from their own file (b2-common fileUri). A theme
 * pool one noun short for a page whose word fault left it (de classroom: the stapler «Tacker») takes a measured, read noun.
 * Returns [{ theme, noun }] for the page building now, or [].
 */
const added = (theme) => {
  const a = _cur && _cur.poolAdd && _cur.poolAdd[theme];
  return Array.isArray(a) ? a.map((k) => { const i = k.lastIndexOf('/'); return { theme: k.slice(0, i), noun: k.slice(i + 1) }; }) : [];
};
module.exports = { wrap, keyOf, merge, map, current, dropped, added };
