'use strict';
/**
 * converge.js — live fix round 8 (2026-12-01, the coordinator's ruling 6: CONVERGENCE).
 *
 * The native reviewers read the drawings a fix round puts in front of a child; each round's refusals drew replacements nobody had
 * read, and the next read found new faults among them. So for the pages fix round 8 republishes, a replacement may only be
 *   - a drawing the reviewer has READ in that ROLE and not flagged (the round-8 review sheets minus REVIEW-10's lines), or
 *   - a drawing the page's LIVE version already shows.
 * data/literacy/converge-r8.json lists each such page by its build key (lib/in-place-grid.js keyOf — the key the generate path and
 * every fix tool share) with its role(s) — letter, sound, rhyme, digraph, spelling, article page, printed under its word: the asked
 * role of its type — and the drawings its live page shows; and per language the drawings read in each role. While a listed page builds,
 * every shared pool (lib/b2-common.js picExcluded) refuses any other drawing; a page that cannot be built from that set refuses, and is
 * held. Every page NOT listed builds exactly as before. Hooked in lib/load-types.js. WSG_NO_CONVERGE=1 turns it off (the live-page
 * rebuilds of the fix tooling).
 */
let _data = null;
let _allowed = null;
function data() {
  if (_data) return _data;
  try { _data = require('../data/literacy/converge-r8.json'); } catch (e) { _data = { pics: [], roles: [], read: {}, pages: {} }; }
  return _data;
}
function wrap(spec) {
  if (!spec || typeof spec.build !== 'function' || spec.build.__converge) return spec;
  const build0 = spec.build;
  const { keyOf } = require('./in-place-grid.js');
  const convergeBuild = function convergeBuild(params, ctx) {
    if (_allowed || (typeof process !== 'undefined' && process.env && process.env.WSG_NO_CONVERGE === '1')) return build0.call(this, params, ctx);
    const D = data();
    const id = (this && this.id) || spec.id;
    const page = D.pages[keyOf(id, params, ctx)];
    if (!page) return build0.call(this, params, ctx);
    const L = String((params && params.locale) || 'en').slice(0, 2);
    const read = (D.read || {})[L] || {};
    const ids = [...page.p];
    for (const r of page.r) for (const i of read[D.roles[r]] || []) ids.push(i);
    _allowed = new Set(ids.map((i) => String(D.pics[i]).toLowerCase()));
    // (round 10, lib/colour-art.js: a redrawn or new drawing whose native read passed in this role is read like any other tile)
    const CA = require('./colour-art.js');
    if (CA.on()) for (const r of page.r) for (const k of CA.readKeys(L, D.roles[r])) _allowed.add(k);
    // (2026-12-23, nl-defects; fi 2026-12-24, fi-defects) a Dutch or Finnish page that cannot be built from the drawings read in round 8 is built from the whole library: every such page is
    // looked at before it goes live. A page that can be built keeps its drawings. (The seed again: the first try used up the draws.)
    if ((L === 'nl' || L === 'fi') && ctx && ctx.rng && typeof ctx.rng.seed === 'string') {
      try { return build0.call(this, params, ctx); } catch (e) { _allowed = null; return build0.call(this, params, { ...ctx, rng: require('./rng.js').makeRng(ctx.rng.seed) }); } finally { _allowed = null; }
    }
    try { return build0.call(this, params, ctx); } finally { _allowed = null; }
  };
  convergeBuild.__converge = true;
  spec.build = convergeBuild;
  return spec;
}
/** false when a listed page is building and theme/noun is neither read in its role nor on its live page */
const allows = (theme, noun) => !_allowed || _allowed.has((String(theme) + '/' + String(noun)).toLowerCase()) || !!require('./counted-pictures.js').borrowed(theme, noun);   // (2026-12-25: a single thing in the place of a picture of several, on a page that counts)
const active = () => !!_allowed;
module.exports = { wrap, allows, active, data };
