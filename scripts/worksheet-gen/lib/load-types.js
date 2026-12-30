/**
 * Shared type-spec loader (extracted from render/batch.js + render/one.js).
 * One spec per file under types/{k,g1,g2,g3}/<TYPE-ID>-<slug>.js.
 */
'use strict';
const fs = require('fs');
const path = require('path');
// live fix round 7 (2026-12-01): a live page listed in data/literacy/in-place-grid.json builds at the smaller grid its type
// already has (lib/in-place-grid.js); every other page builds as before
const { wrap: wrapInPlace0 } = require('./in-place-grid.js');
// live fix round 8 (2026-12-01): a page the reviewers' SHOULD refusals alone leave unbuildable builds once more with them lifted
// (lib/should-fallback.js; every «must» still in force); a page that builds the first time is unchanged
const { wrap: wrapShould } = require('./should-fallback.js');
// (REVIEW-10) a card type builds in the card context: the everyday NOUN under each picture (lib/card-context.js)
const { wrap: wrapCard } = require('./card-context.js');
// (REVIEW-10 ruling 6) a page fix round 8 republishes draws a replacement only from read drawings or its live page's (lib/converge.js)
const { wrap: wrapConverge } = require('./converge.js');
const { wrap: wrapColourArt } = require('./colour-art.js');
// (2026-12-25) a page that counts pictures never counts a picture of several things (lib/counted-pictures.js); every other page is byte for byte as before
const { wrap: wrapCounted } = require('./counted-pictures.js');
// a language's own page of an existing type, one file per batch (types/_shared/native/<loc>.<batch>.js; lib/native-pages.js)
const { apply: applyNative } = require('./native-pages.js');
// The chain is put on a spec ONCE: each wrapper only sees its own flag on the OUTERMOST function, so a spec wrapped a second time
// (loadAllTypes re-wraps every spec it loads) stacked a second chain — measured 2026-12-01: 104 chains on K-318 after one long run, the
// nested fallbacks retrying the page a hundred times, and a page's result depending on what was built before it in the process.
const CHAINED = Symbol.for('lcs.load-types.chained');
const wrapInPlace = (spec) => {
  if (!spec || spec[CHAINED]) return spec;
  applyNative(spec);
  // (round 10: the outermost layer says which page builds — lib/colour-art.js lifts a passed redraw only in its language and role)
  const s = wrapColourArt(wrapCounted(wrapShould(wrapCard(wrapConverge(wrapInPlace0(spec))))));
  Object.defineProperty(s, CHAINED, { value: true });
  return s;
};

const TYPE_DIRS = ['k', 'g1', 'g2', 'g3'];
const _typeCache = new Map();
// WSG_SKIP_TYPES=G3-510,K-654: type files another session is still writing (a half-written module can throw at load and
// stop every generation). Only for a local run next to work in progress; a wave that names a skipped type fails as 'not found'.
const SKIP = new Set(String(process.env.WSG_SKIP_TYPES || '').split(',').map((x) => x.trim()).filter(Boolean));
// WSG_MINE=it.rdr-1b[,…] (2026-12-30, rehearsal with 15 agents): many people write at the same time. A type file that does not load is
// left out with ONE line on stderr instead of stopping everybody; a wave that names it still fails as 'not found'. Batches of native
// pages: lib/native-pages.js. Never set in a gate, a build for publishing or a release: there every file must load.
const MINE = !!process.env.WSG_MINE;
const idOfFile = (f) => (/^((?:K|G[123])-\d{3})/.exec(f) || [])[1];

function loadType(typeId) {
  if (_typeCache.has(typeId)) return _typeCache.get(typeId);
  for (const d of TYPE_DIRS) {
    const dir = path.join(__dirname, '..', 'types', d);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      if (f.startsWith(typeId + '-') || f === typeId + '.js') {
        const t = wrapInPlace(require(path.join(dir, f)));
        _typeCache.set(typeId, t);
        return t;
      }
    }
  }
  throw new Error('type not found: ' + typeId);
}

/** All 200 specs in deterministic (dir, filename) order. */
function loadAllTypes() {
  const out = [];
  for (const d of TYPE_DIRS) {
    const dir = path.join(__dirname, '..', 'types', d);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).sort()) {
      if (SKIP.size && SKIP.has(idOfFile(f))) continue;
      let spec;
      try { spec = wrapInPlace(require(path.join(dir, f))); } catch (e) {
        if (!MINE) throw e;
        console.error('WSG_MINE: left out ' + d + '/' + f + ' (' + String(e.message).split('\n')[0].slice(0, 140) + ')'); continue;
      }
      out.push(spec);
      if (spec.id) _typeCache.set(spec.id, spec);
    }
  }
  return out;
}

module.exports = { loadType, loadAllTypes, TYPE_DIRS };
