/**
 * Image-cache resolver — the ONLY API other modules use to reference theme
 * images. Resolves (theme, noun) → absolute file:// URI + vocab labels.
 */
'use strict';
const path = require('path');
const platform = require('../lib/platform/index.js');   // disk + file:// in Node, preload + CDN in the makers' browser bundle
const loadVocab = () => platform.vocab();

const CACHE = path.join(__dirname, '..', 'cache');
const MANIFEST = path.join(CACHE, 'manifest.json');

// Pictures that show ANOTHER thing than their word: not a look-alike a child might name otherwise (lib/picture-refusals.js
// keeps those off the pages that name a picture), but a different animal or object. They leave the cache as it is read,
// so no page can draw or name them, whatever path it takes to a theme's pictures.
//   2026-11-25 (the pre-K designer, reading the things-that-fly word cards): Things That Fly/firefly is a HOUSEFLY (red
//   compound eyes, a hairy body, no light).
//   2026-11-25 (the pre-K reviewer, the same day, every picture opened): kitchen tools/timer is a ringing ALARM CLOCK;
//   vegetables/turnip is a solid red BEET (the black-and-white turnip, a white bulb, stays; the letter-of-the-week rows
//   that pinned the colour one for "nauris" and "navet" left their banks).
// A picture that shows a thing the vocabulary HAS a word for keeps its place under that word instead (RENAMED_PICTURES):
//   (live fix round 10b, REVIEW-13: the winter hat is a knitted bobble cap — the beanie of clothing / accessories; the music singer
//   is a woman — female-singer, de «Sängerin», fr «Chanteuse», pt «Cantora», nl «Zangeres»; occupations/singer, a man, keeps singer)
//   (REVIEW-14: the camping kettle is a STOVETOP kettle — stovetop-kettle, de «Wasserkessel», nl «fluitketel», sv «kittel», da «kedel»,
//   no «kjele», fi «pannu»; it stays off the naming pages there: children say «teapot»)
//   (RULINGS-10b B: the beach chair is a folding DECK chair — deck-chair, de «Liegestuhl», it «Sdraio», nl «Ligstoel», sv/no «Solstol»,
//   da «Liggestol», fi «Aurinkotuoli»; the plain chair stays right for the house and classroom chairs)
// its pages keep their layout and print the right word.
//   2026-11-25: space bw/sky is a crescent MOON with two stars (the theme has no other moon).
// (space/venus, a banded orange planet, was weighed and KEPT: Venus is drawn with swirled cloud bands in picture books
// too; a stylized look-alike, as lib/picture-refusals.js treats the squids.)
// The live printable pages that showed a wrong picture were regenerated and republished in place (11 languages).
//   2026-12-01 (live fix round 8, the native read REVIEW-10): post office/truck is a mail VAN lettered POST, not a lorry: it prints
//   the key «mail-truck» (de/nl Postauto, sv/da/no Postbil, it Furgone postale, fr Camion postal …); the key «truck» stays right for
//   the vehicles and toys trucks.
const WRONG_PICTURES = { 'Things That Fly': ['firefly'], 'kitchen tools': ['timer'], vegetables: ['turnip'] };
const RENAMED_PICTURES = { 'space bw': { sky: 'moon' }, 'post office': { truck: 'mail-truck' }, winter: { hat: 'beanie' }, music: { singer: 'female-singer' }, camping: { kettle: 'stovetop-kettle' }, beach: { chair: 'deck-chair' } };
// A rename that acts on LISTED pages only (live fix round 10b, FIX-10b): the drawing takes its new key while a page whose
// data/literacy/in-place-grid.json entry names it in `rename` builds; every other build reads the old key, as before. Measured
// (r10/fix10c): the global beach/chair → deck-chair rename moved 96 live beach pages that never show the chair, because the new
// word («Liegestuhl», «Deck chair» …) leaves or enters a word-length / phrase / sound-box pool and every draw after it shifts.
// The pages that show the chair, and the held pages of the ruling, are listed (r10/rename10c.js).
const RENAMED_ON_LISTED = { 'beach/chair': true };
const renamedHere = (pic) => { const c = require('../lib/in-place-grid.js').current(); return !!(c && Array.isArray(c.rename) && c.rename.includes(pic)); };
let _manifest = null;
function manifest() {
  if (!_manifest) {
    _manifest = platform.readJson(MANIFEST);
    const removed = {};
    for (const [theme, nouns] of Object.entries(WRONG_PICTURES)) {
      const t = _manifest.themes && _manifest.themes[theme];
      if (t && t.nouns) for (const n of nouns) { if (t.nouns[n]) removed[theme + '/' + n] = t.nouns[n]; delete t.nouns[n]; }
    }
    for (const [theme, names] of Object.entries(RENAMED_PICTURES)) {
      const t = _manifest.themes && _manifest.themes[theme];
      if (t && t.nouns) for (const [n, key] of Object.entries(names)) {
        if (!t.nouns[n]) continue;
        if (!RENAMED_ON_LISTED[theme + '/' + n]) { t.nouns[n] = Object.assign({}, t.nouns[n], { vocabKey: key }); continue; }
        const e = Object.assign({}, t.nouns[n]), old = e.vocabKey, pic = theme + '/' + n;
        delete e.vocabKey;
        Object.defineProperty(e, 'vocabKey', { enumerable: true, configurable: true, get: () => (renamedHere(pic) ? key : old) });
        t.nouns[n] = e;
      }
    }
    applyColourArt(_manifest, removed);
  }
  return _manifest;
}

/**
 * Round 10 (2026-12-06, lib/colour-art.js): the redrawn and new drawings of data/art/colour-art.json. A REDRAW keeps its
 * noun entry and its word, its file now the overlay render (cache/overlay/…, the same file name); a NEW drawing, or a
 * redraw of a WRONG picture, enters only once its native read passed somewhere (and then reaches only the pages it passed
 * for: labelSafeNouns + lib/b2-common.js picExcluded). The protected library is never touched.
 */
function applyColourArt(M, removed) {
  const C = require('../lib/colour-art.js');
  for (const [key, e] of Object.entries(C.entries())) {
    const j = key.indexOf('/'), theme = key.slice(0, j), noun = key.slice(j + 1);
    const t = M.themes && M.themes[theme];
    if (!t || !t.nouns || !e.file) continue;
    const cur = t.nouns[noun];
    if (e.kind === 'redraw' && cur) t.nouns[noun] = Object.assign({}, cur, { files: [e.file], overlay: true });
    else if (e.kind === 'redraw' && removed[key] && C.reviewed(theme, noun)) t.nouns[noun] = Object.assign({}, removed[key], { files: [e.file], overlay: true });
    else if (e.kind === 'new' && !cur && C.reviewed(theme, noun)) t.nouns[noun] = { files: [e.file], vocabKey: e.vocabKey, px: [1536, 1536], alpha: true, overlay: true };
  }
}

function themeEntry(theme) {
  const t = manifest().themes[theme];
  if (!t) throw new Error('resolve: theme not in cache manifest: ' + theme + ' (run pull-themes.js first)');
  return t;
}

/**
 * Drawings RETIRED from every page in every language (live fix round 5, 2026-11-30): the picnic spread shows a wine bottle
 * and a wine glass — wine has no place on a K-3 page, named or not. A retired drawing is never a noun of its theme.
 */
const RETIRED_PICTURES = new Set(['activities/picnic']);
// (round 10: a retired drawing that was REDRAWN comes back where its native read passed — lib/colour-art.js redrawn)
const retiredPicture = (theme, noun) => RETIRED_PICTURES.has((String(theme) + '/' + String(noun)).toLowerCase()) && !require('../lib/colour-art.js').redrawn(theme, noun);
/** All nouns of a theme that resolve to a vocab key (label-safe), retired drawings left out. */
// (sv-fr-defects-3, 2026-12-23) no crab, fish, camel, antelope, yak or unicorn on a farm page: the types that take their pictures from here and
// print no word beside them. The types with words leave them out through OFF_THEME in lib/b2-common.js. The makers follow with their next release
// (parity: the browser build draws what Node draws).
const NOT_ON_A_FARM = new Set(['antelope', 'camel', 'crab', 'fish', 'unicorn', 'yak']);
const FARM_LOCALES = new Set(['sv', 'fr', 'de', 'en', 'no', 'nl', 'fi', 'da']);   // (no and nl: closing, 2026-12-23; da 2026-12-29)
const FAITH_FI = new Set(['cross', 'bible']);   // (fi, 2026-12-24: a sign of faith is no thing to count)
function labelSafeNouns(theme) {
  const t = themeEntry(theme);
  const C = require('../lib/colour-art.js');
  const farm = theme === 'farm animals bw' && FARM_LOCALES.has((C.ctxNow() || {}).loc);
  const list = Object.entries(t.nouns)
    .filter(([noun]) => !(farm && NOT_ON_A_FARM.has(noun)))
    .filter(([noun]) => !(FAITH_FI.has(noun) && /^easter( bw)?$/i.test(theme) && (C.ctxNow() || {}).loc === 'fi'))
    .filter(([noun, v]) => v.vocabKey && !retiredPicture(theme, noun) && !(v.overlay && C.unread(theme, noun)))
    .map(([noun, v]) => ({ noun, vocabKey: v.vocabKey, px: v.px }));
  return require('../lib/counted-pictures.js').pool(theme, list);   // (while a counting page is built again: another picture in the place of a listed one)
}

/** the @3x source file of a picture on this machine (Node: an overlay drawing's overlay render) — for the pixel readers */
function sourceFile(theme, noun) {
  const entry = themeEntry(theme).nouns[noun], nb = entry ? null : require('../lib/counted-pictures.js').borrowed(theme, noun);
  if (nb) return sourceFile(nb.theme, nb.noun);
  if (!entry) throw new Error('resolve: noun not cached: ' + theme + '/' + noun);
  const lp = require('../lib/colour-art.js').localPicture(theme, noun);   // (a language's own picture, lib/colour-art.js LOC_PICTURES)
  if (lp && lp.page && platform.kind !== 'node') return overlayPath(lp.theme, lp.noun, lp.file);
  if (lp) return lp.page ? path.join(CACHE, 'overlay', 'themes', lp.theme, lp.file) : sourceFile(lp.theme, lp.noun);
  if (entry.overlay && platform.kind === 'node') return path.join(CACHE, 'overlay', 'themes', theme, entry.files[0]);
  if (entry.overlay) return overlayPath(theme, noun, entry.files[0]);
  return path.join(CACHE, 'themes', theme, entry.files[0]);
}
/**
 * (2026-12-07) where a maker (the browser) finds an overlay drawing: its own content-addressed path
 * cache/overlay/themes-512/<sha1 of the 512 render, 12>/<theme>/<file> → makers-assets/overlay-512/… (lib/platform/browser.js;
 * scripts/makers/release-pack.js ships it there). Never the library's path: the release installer never overwrites an asset,
 * the asset cache is 30 days, and the flagship engines that show a library picture beside data measured on it (Picture
 * Tracing's model) must keep getting the library picture.
 */
function overlayPath(theme, noun, file) {
  const e = require('../lib/colour-art.js').entry(theme, noun);
  const sha = e && e.render && e.render['512'];
  if (!sha) throw new Error('resolve: no 512 render sha1 for the overlay drawing ' + theme + '/' + noun + ' (data/art/colour-art.json)');
  return path.join(CACHE, 'overlay', 'themes-512', String(sha).slice(0, 12), theme, file);
}

function fileUri(theme, noun, variantIndex, opts) {
  const t = themeEntry(theme);
  const entry = t.nouns[noun], nb = entry ? null : require('../lib/counted-pictures.js').borrowed(theme, noun);
  if (nb) return fileUri(nb.theme, nb.noun, 0, opts);   // (a counting page's picture from the neighbour of its theme)
  if (!entry) throw new Error('resolve: noun not cached: ' + theme + '/' + noun);
  const C = require('../lib/colour-art.js'), lp = C.localPicture(theme, noun);
  if (lp) return lp.page ? C.pageArtUri(lp.theme, lp.noun, !!(opts && opts.full)) : fileUri(lp.theme, lp.noun, 0, opts);
  const file = entry.files[variantIndex || 0];
  // an overlay drawing (round 10, lib/colour-art.js) reads ONLY its overlay render in Node — never the old file. In a maker
  // it is served from its own path (overlayPath above).
  if (entry.overlay && platform.kind !== 'node') return platform.fileHref(overlayPath(theme, noun, file));
  if (entry.overlay && platform.kind === 'node') {
    const d512 = path.join(CACHE, 'overlay', 'themes-512', theme, file), d3 = path.join(CACHE, 'overlay', 'themes', theme, file);
    if ((!opts || !opts.full) && platform.exists(d512)) return platform.fileHref(d512);
    if (platform.exists(d3)) return platform.fileHref(d3);
    throw new Error('resolve: the overlay render of ' + theme + '/' + noun + ' is missing (node scripts/worksheet-gen/tools/colour-art.js install)');
  }
  // Prefer the derived 512px copy (image-cache/derive.js) — icons render at
  // ≤~240px CSS so 512 device px is full retina sharpness at a fraction of the
  // embedded-PDF weight. opts.full opts back into the @3x source for call
  // sites that scale art larger (e.g. measurement-tasks artExtent objects).
  if (!opts || !opts.full) {
    const derived = path.join(CACHE, 'themes-512', theme, file);
    if (platform.exists(derived)) return platform.fileHref(derived);
  }
  return platform.fileHref(path.join(CACHE, 'themes', theme, file));
}

/** Localized [singular, plural] for a noun (vocab SoT; never re-authored). */
function labels(noun, locale) {
  const t = manifest();
  // find vocabKey from any cached theme containing this noun
  for (const theme of Object.values(t.themes)) {
    if (theme.nouns[noun] && theme.nouns[noun].vocabKey) {
      const v = loadVocab()[theme.nouns[noun].vocabKey];
      if (v && v[locale]) return v[locale];
    }
  }
  return null;
}

/**
 * Localized [singular, plural, gender] for a VOCABULARY KEY (a picture's vocabKey). A noun name is not a key: the vehicles
 * crane and the birds crane share the name, their keys differ (construction-crane / crane, 2026-11-01) — a caller holding a
 * vocabKey uses this, never labels(), whose name search finds the first theme with that noun.
 */
function labelsForKey(vocabKey, locale) {
  const v = loadVocab()[vocabKey];
  return (v && v[locale]) || null;
}

module.exports = { manifest, themeEntry, labelSafeNouns, fileUri, sourceFile, overlayPath, labels, labelsForKey, retiredPicture, RETIRED_PICTURES, WRONG_PICTURES, RENAMED_PICTURES };
