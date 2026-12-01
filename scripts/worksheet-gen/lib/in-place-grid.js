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
/** wrap a type spec's build once: a listed page builds with its in-place grid, every other page untouched */
function wrap(spec) {
  if (!spec || typeof spec.build !== 'function' || spec.build.__inPlaceGrid) return spec;
  const build0 = spec.build;
  const inPlaceGridBuild = function inPlaceGridBuild(params, ctx) {
    // (WSG_NO_IN_PLACE_GRID=1: a type gate that measures the TYPE's design pages, not the republish list — round 8)
    const e = process.env.WSG_NO_IN_PLACE_GRID === '1' ? null : map()[keyOf(this && this.id, params, ctx)];
    if (!e || !this || !this.difficulty || !this.difficulty[params.difficulty]) return build0.call(this, params, ctx);
    const self = { ...this, difficulty: { ...this.difficulty, [params.difficulty]: merge(this.difficulty[params.difficulty], e.grid) } };
    return build0.call(self, params, ctx);
  };
  inPlaceGridBuild.__inPlaceGrid = true;
  spec.build = inPlaceGridBuild;
  return spec;
}
module.exports = { wrap, keyOf, merge, map };
