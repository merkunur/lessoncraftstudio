'use strict';
/**
 * should-fallback.js — live fix round 8 (2026-12-01): a SHOULD never makes a page unbuildable.
 *
 * The native reviewers' «should» lines (a word a child might say otherwise, a drawing that is merely unusual — the coordinator's
 * SHOULD class) are refused by every draw exactly like a «must» (lib/picture-rules-r4.js: the «SHOULD:» naming-page refusals, the S
 * article codes, the should entries of NAMED_PIC, the should look-alike groups), so a new page avoids them. But a page whose pool is
 * too small WITHOUT them would refuse to build at all — and a live page held for that keeps its real «must» defect. So: a page is
 * built as before (should drawings refused); only when that build REFUSES (a pool, a foil or a mix it cannot fill) is it built once
 * more with the should refusals lifted (picture-rules-r4.js setShouldFallback), every «must» still in force. A page that builds
 * the first time is byte for byte what it was. Measured 2026-12-01: 46 of the 489 held build refusals came from should refusals alone.
 *
 * Hooked in lib/load-types.js (after the in-place grid), so cli.js and every tool that loads a type through it build the same way.
 * WSG_NO_SHOULD_FALLBACK=1 turns it off (the live-page rebuilds of the fix tooling, which must build a live page as it was built).
 */
const REFUSAL = /refus|cannot|<\s*\d|only \d+ eligible/i;
function rules() {
  try { const R4 = require('./picture-rules-r4.js'); return typeof R4.setShouldFallback === 'function' ? R4 : null; } catch (e) { return null; }
}
function wrap(spec) {
  if (!spec || typeof spec.build !== 'function' || spec.build.__shouldFallback) return spec;
  const build0 = spec.build;
  const shouldFallbackBuild = function shouldFallbackBuild(params, ctx) {
    const R4 = rules();
    if (!R4 || process.env.WSG_NO_SHOULD_FALLBACK === '1' || R4.shouldOff()) return build0.call(this, params, ctx);
    try {
      return build0.call(this, params, ctx);
    } catch (err) {
      if (!REFUSAL.test(String((err && err.message) || ''))) throw err;
      R4.setShouldFallback(true);
      let res;
      // (the second build starts from the SAME seed: the first attempt consumed the context's rng, and a page drawn from where it
      // stopped differs between the print, the screen and the key — each refuses at another point. A fresh rng of the same seed
      // makes the fallback page one page, the same in every view)
      const ctx2 = ctx && ctx.rng && typeof ctx.rng.seed === 'string' ? { ...ctx, rng: require('./rng.js').makeRng(ctx.rng.seed) } : ctx;
      try { res = build0.call(this, params, ctx2); } catch (e2) { throw err; } finally { R4.setShouldFallback(false); }
      // (a check that reads the rules over a built page reads them with the should refusals lifted for this one: shouldLifted(b)
      // — non-enumerable, so nothing the page writes changes)
      if (res && typeof res === 'object') Object.defineProperty(res, '__shouldLifted', { value: true, enumerable: false });
      return res;
    }
  };
  shouldFallbackBuild.__shouldFallback = true;
  spec.build = shouldFallbackBuild;
  return spec;
}
/** run fn with the should refusals lifted when the built page b took the fallback (a gate's rule check over that page) */
function readAs(b, fn) {
  const R4 = rules();
  if (!b || !b.__shouldLifted || !R4) return fn();
  R4.setShouldFallback(true);
  try { return fn(); } finally { R4.setShouldFallback(false); }
}
module.exports = { wrap, readAs, REFUSAL };
