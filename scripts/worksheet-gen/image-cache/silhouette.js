/**
 * Silhouette derivation — turns a cached theme image into a solid-ink shadow
 * shape (alpha-preserving), cached at cache/silhouettes/<theme>/<noun>.png.
 * Used by shadow-match / visual-perception types.
 *
 * S6 (2026-11-01): the pixel work goes through lib/platform (the same sharp chains in Node; a canvas in a maker —
 * there the silhouette is a data URL and nothing is cached on disk).
 */
'use strict';
const path = require('path');
const platform = require('../lib/platform/index.js');
const { themeEntry, sourceFile } = require('./resolve.js');
const { localPicture } = require('../lib/colour-art.js');

const CACHE = path.join(__dirname, '..', 'cache');
const INK = { r: 0x3A, g: 0x35, b: 0x30 }; // tokens.color.ink

async function silhouetteUri(theme, noun) {
  const entry = themeEntry(theme).nouns[noun];
  if (!entry) throw new Error('silhouette: noun not cached: ' + theme + '/' + noun);
  // (round 10: an overlay drawing's silhouette is cut from its overlay render and cached beside it — never the old one)
  const src = sourceFile(theme, noun);
  const lp = localPicture(theme, noun);   // a language's own picture has its own silhouette
  const dest = lp ? path.join(CACHE, 'overlay', 'silhouettes', lp.theme, lp.noun + '.png') : path.join(CACHE, entry.overlay ? path.join('overlay', 'silhouettes') : 'silhouettes', theme, noun + '.png');
  return platform.picture.silhouette(src, dest, INK);
}

const keyOf = (theme, noun) => { const lp = localPicture(theme, noun); return lp ? lp.theme + '/' + lp.noun : theme + '/' + noun; };
const _maskCache = new Map();

/**
 * Low-res binary alpha mask (24×24) for shape-similarity checks.
 * Used to keep shadow-match pairs visually DISTINCT (two round fruits would
 * make near-identical, ambiguous shadows).
 */
async function maskSignature(theme, noun) {
  const key = keyOf(theme, noun);
  if (_maskCache.has(key)) return _maskCache.get(key);
  const src = sourceFile(theme, noun);   // (round 10: an overlay drawing measures its overlay render)
  const buf = await platform.picture.alphaMask24(src);
  const mask = Array.from(buf, (v) => (v > 64 ? 1 : 0));
  _maskCache.set(key, mask);
  return mask;
}

/** Intersection-over-union of two binary masks (1 = identical shape). */
function maskIoU(a, b) {
  let inter = 0, union = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] & b[i]) inter++;
    if (a[i] | b[i]) union++;
  }
  return union === 0 ? 0 : inter / union;
}

/**
 * Pick `count` nouns whose silhouettes are pairwise distinct (IoU below
 * threshold). Greedy over an rng-shuffled candidate order — deterministic
 * per seed. Throws if the theme cannot supply enough distinct shapes.
 */
async function pickDistinctSilhouettes(theme, nouns, count, rng, threshold) {
  // 0.72 calibrated on the fruits theme (apple-vs-peach/persimmon/nectarine
  // confusables sit at 0.74-0.91; legitimately distinct pairs at <=0.71)
  const thr = threshold || 0.72;
  const order = rng.shuffle(nouns);
  const picked = [];
  for (const cand of order) {
    const m = await maskSignature(theme, cand.noun);
    let ok = true;
    for (const p of picked) {
      if (maskIoU(m, p._mask) >= thr) { ok = false; break; }
    }
    if (ok) picked.push(Object.assign({ _mask: m }, cand));
    if (picked.length === count) return picked.map(({ _mask, ...rest }) => rest);
  }
  throw new Error(`silhouette: theme ${theme} cannot supply ${count} shape-distinct nouns (got ${picked.length})`);
}

const _extentCache = new Map();

/**
 * Horizontal art extent of an icon: the fraction of the image width the
 * actual (non-transparent) art occupies, and where it starts. Lets
 * measurement types register the ART (not the padded box) against a ruler.
 * Returns { widthFrac, leftFrac } from sharp's trim bounding box.
 */
async function artExtent(theme, noun) {
  const key = keyOf(theme, noun);
  if (_extentCache.has(key)) return _extentCache.get(key);
  const src = sourceFile(theme, noun);   // (round 10: an overlay drawing measures its overlay render)
  const ext = await platform.picture.extent(src);
  _extentCache.set(key, ext);
  return ext;
}

/** artExtent, synchronously, from data/art-extents.json (tools/build-art-extents.js — the same sharp measurement,
 *  stored): a builder the wave tools call must be synchronous (Measurement Level Set 2026-10-09). Refuses a picture
 *  it has no extent for — re-run the tool after the image cache changes. */
let _extentFile = null;
function artExtentSync(theme, noun) {
  if (!_extentFile) _extentFile = platform.readJson(path.join(__dirname, '..', 'data', 'art-extents.json'));
  // (round 10: an overlay drawing's extent was measured on its overlay render — tools/colour-art.js install)
  const lp = localPicture(theme, noun), d = require('../lib/colour-art.js').derived(theme, noun);
  const e = (d && d.extent) || _extentFile[(lp && !lp.page ? lp.theme + '//' + lp.noun : theme + '//' + noun)];
  if (!e) throw new Error('artExtentSync: no extent for ' + theme + '/' + noun + ' (run tools/build-art-extents.js)');
  return { widthFrac: e[0], leftFrac: e[1], heightFrac: e[2], topFrac: e[3] };
}

module.exports = { silhouetteUri, maskSignature, maskIoU, pickDistinctSilhouettes, artExtent, artExtentSync };
