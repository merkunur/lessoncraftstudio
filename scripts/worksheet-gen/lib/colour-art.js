'use strict';
/**
 * colour-art.js — the redrawn and new library drawings (round 10, 2026-12-06; design: livefix-1130/r10/INTEGRATION.md).
 *
 * The protected image library is never touched. The accepted drawings (art-src/colour|bw/<theme>/<noun>.svg, locked by
 * tools/art-guard.js --set=colour|bw) are rendered by tools/colour-art.js install into an OVERLAY beside the picture cache:
 *   cache/overlay/themes/<theme>/<file>      1536 px, framed like the library
 *   cache/overlay/themes-512/<theme>/<file>  512 px (the makers' release copies it on top of makers-assets/themes-512)
 * and listed in data/art/colour-art.json (git-tracked):
 *   entries: { "<theme>/<noun>": { kind: redraw|new, vocabKey, set, file, svgSha1, render: { 3x, 512 }, since,
 *              derived: { extent: [w, l, h, t], masks: { a, i } | null, ink: { l, t, w, h, foot } },
 *              review: { "<lang>": ["<role>" | "*", …] } } }
 *
 * What it changes:
 *   - a REDRAW keeps its noun and its word; image-cache/resolve.js points the noun at the overlay file, so every page that
 *     shows the drawing shows the new one (and its measured extent, masks and ink box);
 *   - a picture rule that refused the OLD drawing for a picture fault is lifted only where `review` says the native read
 *     passed the NEW drawing: in that language, in the page's role (roles of the page's type, below) or "*" for every role.
 *     A refusal about the WORD (two regional names, the round orange fruit, a mass or pair noun on an article page, an
 *     adjective, a word a child does not know, the B2 word guard, same-word sheet groups) is never lifted;
 *   - a NEW drawing (or a redrawn wrong / retired picture) reaches a page only where it passed the read.
 * With an empty `review` nothing is lifted and nothing new appears: every page that shows no redrawn drawing builds
 * byte-identically. Gate: qa/verify-colour-art.js.
 *
 * The page context (which type builds, in which language) is set by wrap() (lib/load-types.js chain) and withPage()
 * (scripts/makers/runtime.js). Outside a page, a lift needs the language's "*".
 */
const path = require('path');
const platform = require('./platform/index.js');

const FILE = path.join(__dirname, '..', 'data', 'art', 'colour-art.json');
const OVERLAY = path.join(__dirname, '..', 'cache', 'overlay');

// the asked role(s) of a page type (livefix r10/roles10.js — the read sheets' roles); every other type prints its
// pictures under their word
const T = (s) => new Set(s.split(' '));
const ROLE_SETS = [
  [T('K-317 K-325 K-326 K-328 G1-311'), ['letter']],
  [T('K-221 K-226 K-227 K-233 K-228 K-234 K-318 K-329 G1-312 G1-313 G1-314'), ['sound']],
  [T('K-352 G1-309 G1-343 G1-344 G1-345'), ['rhyme']],
  [T('G1-380 K-378 G1-394'), ['digraph']],
  [T('G2-326 G2-327'), ['spelling']],
  [new Set([...Array.from({ length: 31 }, (_, i) => 'G1-' + (679 + i)), 'G1-710', 'G1-711', 'G1-714', 'G1-716', 'G1-719', 'G1-720', 'G1-724', 'G1-725', 'G1-727', 'K-730', 'K-731', 'K-733']), ['letter']],
  [T('K-288 K-306 K-307 G1-292 K-348'), ['article page']],
];
const PRINTED = 'printed under its word';
function rolesOfType(typeId) {
  if (typeId === 'K-327') return ['letter', PRINTED];
  for (const [s, r] of ROLE_SETS) if (s.has(typeId)) return r;
  return [PRINTED];
}

// a refusal reason about the WORD, not the drawing (r10/honest10.js, the coordinator's classifier, + the pair rule and the
// adjectives): a redraw never lifts it
const WORD_WHY = /not a K-1 word|mass noun|not a word a child of (?:five|5)|cannot name it|weather adjective|refused by word \(B2\)|two regional names|round orange fruit|abstract|a word with two names|not known to (?:many|most)|regional|^pair: not one object|an adjective, not a noun/i;
const wordWhy = (why) => WORD_WHY.test(String(why || ''));
// sheet groups about the WORD (one word names both drawings, a category word beside a member, the round orange fruit): never lifted
const WORD_GROUPS = new Set(['kite', 'ringbread', 'r8-bonfire', 'sled', 'roundorange', 'r9h-bird', 'r9h-flower', 'r9h-fish']);
// the B2 word guard's PICTURE faults (the plum drawn as an apple, the dinosaurs, the snowdrop): a passed redraw lifts them
const B2_PICTURE_FAULTS = new Set(['plum', 'deinonychus', 'parasaurolophus', 'snowdrop']);

let _data, _lc, _anyReview, _byVk;
function file() {
  // a gate's temporary fixture (qa/verify-colour-art.js) — never a fake review in the real file; Node only
  const env = typeof process !== 'undefined' && process.env ? process.env.LCS_COLOUR_ART_FILE : null;
  return platform.kind === 'node' && env ? env : FILE;
}
function data() {
  if (_data !== undefined) return _data;
  const f = file();
  _data = platform.exists(f) ? platform.readJson(f) : null;
  _lc = new Map();
  _byVk = new Map();
  _anyReview = false;
  for (const [k, e] of Object.entries((_data && _data.entries) || {})) {
    _lc.set(k.toLowerCase(), [k, e]);
    if (e.vocabKey) { const v = String(e.vocabKey).toLowerCase(); if (!_byVk.has(v)) _byVk.set(v, []); _byVk.get(v).push(k); }
    if (Object.values(e.review || {}).some((r) => Array.isArray(r) && r.length)) _anyReview = true;
  }
  return _data;
}
/** the entries ({ key: entry }), or {} when no colour art is installed */
const entries = () => ((data() && data().entries) || {});
/** the entry of theme/noun (case-insensitive), or null */
function entry(theme, noun) { data(); const x = _lc.get((String(theme) + '/' + String(noun)).toLowerCase()); return x ? x[1] : null; }
/** true when any drawing has a passed read: only then can a rule be lifted or a new drawing appear */
const on = () => { data(); return _anyReview; };
const reviewed = (theme, noun) => { const e = entry(theme, noun); return !!(e && Object.values(e.review || {}).some((r) => Array.isArray(r) && r.length)); };
/** the overlay keys (the library keys the overlay replaces or adds), as "<theme>/<noun>" */
const overlayKeys = () => Object.keys(entries());

// ── the page context ─────────────────────────────────────────────────────────────────────────────────────────────────
const _ctx = [];
const ctxNow = () => (_ctx.length ? _ctx[_ctx.length - 1] : null);
/** runs fn while a page of typeId builds in loc (a promise keeps the context until it settles) */
function withPage(typeId, loc, fn, theme) {
  if (!on()) return fn();
  const c = { type: typeId, loc: String(loc || 'en').slice(0, 2), roles: rolesOfType(typeId), theme: String(theme || '').toLowerCase().replace(/_/g, ' ') };
  _ctx.push(c);
  let r;
  const pop = () => { const i = _ctx.lastIndexOf(c); if (i >= 0) _ctx.splice(i, 1); };
  try { r = fn(); } catch (e) { pop(); throw e; }
  if (r && typeof r.then === 'function') return r.then((x) => { pop(); return x; }, (e) => { pop(); throw e; });
  pop();
  return r;
}
/** a type's build runs in its page context (lib/load-types.js chain) */
function wrap(spec) {
  if (!spec || typeof spec.build !== 'function' || spec.build.__colourArt) return spec;
  const build0 = spec.build;
  const colourArtBuild = function colourArtBuild(params, ctx) {
    const id = (this && this.id) || spec.id;
    return withPage(id, (params && params.locale) || 'en', () => build0.call(this, params, ctx), params && params.theme);
  };
  colourArtBuild.__colourArt = true;
  if (build0.askGuard) colourArtBuild.askGuard = build0.askGuard;   // (scripts/makers/build-bundles.js reads it)
  spec.build = colourArtBuild;
  return spec;
}
/** a cache key for answers that depend on the context (only ever used when on()) */
const ctxKey = () => { const c = ctxNow(); return c ? c.loc + ':' + c.roles.join('+') : '-'; };

/**
 * true when theme/noun is an overlay drawing whose native read PASSED in loc for role (or, without role, for every role of
 * the page building now; outside a page, only "*")
 */
function redrawn(theme, noun, loc, role) {
  if (!on()) return false;
  const e = entry(theme, noun);
  if (!e || !e.review) return false;
  const L = String(loc || (ctxNow() && ctxNow().loc) || '').slice(0, 2);
  const got = e.review[L];
  if (!Array.isArray(got) || !got.length) return false;
  if (got.includes('*')) return true;
  const c = ctxNow();
  const roles = role ? [role] : (c && c.loc === L ? c.roles : null);
  return !!roles && roles.every((r) => got.includes(r));
}
/** the overlay keys carrying vocabKey */
const keysOfVk = (vk) => { data(); return _byVk.get(String(vk || '').toLowerCase()) || []; };
/** true when some passed redraw carries vocabKey in loc (the context's roles) */
const anyRedrawnKey = (vk, loc, role) => on() && keysOfVk(vk).some((k) => { const j = k.indexOf('/'); return redrawn(k.slice(0, j), k.slice(j + 1), loc, role); });
/**
 * true when EVERY drawing of vocabKey the page can draw (the resolved manifest, theme nouns) is a passed overlay drawing in
 * loc — a key-level rule (a look-alike sheet group) is lifted only then, so no old drawing of the key slips through
 */
const _allMemo = new Map();
function redrawnKey(vk, loc, role) {
  if (!on()) return false;
  const k = String(vk || '').toLowerCase();
  if (!keysOfVk(k).length) return false;
  const mk = k + '|' + loc + '|' + (role || ctxKey());
  if (_allMemo.has(mk)) return _allMemo.get(mk);
  const M = require('../image-cache/resolve.js').manifest();
  let n = 0, ok = true;
  for (const [t, th] of Object.entries(M.themes)) for (const [nn, e] of Object.entries(th.nouns)) {
    if (String(e.vocabKey || '').toLowerCase() !== k) continue;
    n++;
    if (!redrawn(t, nn, loc, role)) { ok = false; break; }
  }
  const r = n > 0 && ok;
  _allMemo.set(mk, r);
  return r;
}
/**
 * a drawing gated by its read: a NEW drawing, or a redraw of a picture the library had taken off (WRONG / RETIRED,
 * image-cache/resolve.js). It appears only where redrawn() says it passed.
 */
const gated = (theme, noun) => { const e = entry(theme, noun); return !!(e && (e.kind === 'new' || e.restores)); };
/** true when theme/noun is a gated drawing that has NOT passed the read in loc (the page's roles): no page shows it */
const unread = (theme, noun, loc) => gated(theme, noun) && !redrawn(theme, noun, loc);

/** a named-otherwise list ({ "theme/noun": { why } }) without the lines of drawings whose redraw passed in loc; keep: keys
 *  that are about the word (a family's own list, sibling-retired) and are never lifted. Off: the same object. */
function liftNamed(list, loc, keep) {
  if (!list || !on()) return list;
  const out = {};
  let changed = false;
  for (const [k, v] of Object.entries(list)) {
    const j = k.indexOf('/');
    if (j > 0 && !(keep && keep.has(k)) && !wordWhy(v && v.why) && redrawn(k.slice(0, j), k.slice(j + 1), loc)) { changed = true; continue; }
    out[k] = v;
  }
  return changed ? out : list;
}

/** the overlay file of theme/noun in Node (full = 1536 px), or null when it is not an overlay drawing */
function overlayFile(theme, noun, full) {
  const e = entry(theme, noun);
  if (!e) return null;
  return path.join(OVERLAY, full ? 'themes' : 'themes-512', theme, e.file);
}
/**
 * (2026-12-08, art batch A) the file href of a PAGE drawing's 512 overlay render (full: the 1536 px one): a drawing a page
 * type draws by name (tools/colour-art.js source --page; entry page: true, kind new, no word, a theme the library lacks).
 * A page shows it as it shows a library picture (image-cache/resolve.js fileUri). Never a noun of a library theme, so no
 * maker, picture rule or theme listing reaches it. Node only (the makers do not build these pages).
 */
function pageArtUri(theme, noun, full) {
  const e = entry(theme, noun);
  if (!e || !e.page || !e.file) throw new Error(`colour-art: ${theme}/${noun} is not an installed page drawing (tools/colour-art.js source --page, art-guard.js --set=colour --lock, colour-art.js install)`);
  if (platform.kind !== 'node') return platform.fileHref(require('../image-cache/resolve.js').overlayPath(theme, noun, e.file));   // a maker: its own path, shipped by release-pack.js
  const f = path.join(OVERLAY, full ? 'themes' : 'themes-512', theme, e.file);
  if (!platform.exists(f)) throw new Error(`colour-art: the overlay render of ${theme}/${noun} is missing (tools/colour-art.js install --only=${theme}/${noun})`);
  return platform.fileHref(f);
}

/**
 * (2026-12-22, fr-defects) A LANGUAGE'S OWN PICTURE in place of a library picture that does not show that language's word: the
 * library flag is the flag of the United States, its cone is cut off and its cube is a box, its pancake is no crêpe, and its
 * camel has one hump (in French a dromadaire, never a chameau). Only pages of the language take it, inside withPage(); the draw
 * of a page stays the same, the picture alone changes. "<theme>/<noun>" (lower case) → a page drawing or a library picture.
 * A maker shows the same picture from its own overlay path (2026-12-23): the live makers get it with their next release.
 */
const NO_WORD_TYPES = ['G1-143', 'G1-142', 'G2-209', 'G2-210', 'G2-211', 'G2-212', 'G2-213', 'G2-216', 'G2-217', 'G2-235', 'G2-236', 'G2-238', 'G2-239', 'G2-248', 'G2-276', 'G2-291', 'G2-293',
  'G2-295', 'G3-301', 'G3-302', 'G3-309', 'G3-311', 'G3-312', 'G3-314', 'G3-320', 'G3-333', 'G3-377', 'K-027', 'K-044', 'K-069', 'K-236', 'K-320'];
// (2026-12-23, closing) the six languages alike: a nest with eggs (the library one shows two hens), a grown moose (two library drawings read as deer), a
// peach that is no apple. Not where the page asks for a mirror line (G2-247, G2-248).
const NOT_MIRROR = ['G2-247', 'G2-248'];
const DUCKLING_STAYS = [...NOT_MIRROR, 'K-628', 'K-629', 'K-630', 'K-631', 'G2-235', 'G2-236', 'G1-139', 'G1-140'];   // (da) the readers tell of the duckling itself; a measured picture is not named, its page keeps its things
const SHARED_PICTURES = {
  'spring/nest': { to: 'camping/nest', notTypes: NOT_MIRROR }, 'animals/moose': { to: 'zoo animals/moose', notTypes: NOT_MIRROR },
  'forest creatures/moose': { to: 'zoo animals/moose', notTypes: NOT_MIRROR }, 'at the supermarket/peach': 'fruits/peach',
};
const LOC_PICTURES = {
  fr: {
    ...SHARED_PICTURES,
    // (native review, 2026-12-22) a page of the theme « 4 juillet » shows the statue of Liberty and the eagle: there the American flag is right
    '4th of july/flag': { to: 'fr-images/drapeau', notTheme: '4th of july' }, 'shapes/cone': 'fr-images/cone', 'shapes/cube': 'fr-images/cube',
    // the crêpe reads as a crêpe beside its word; a page of counting, measuring or prices keeps the library picture
    'desserts and sweets/pancake': { to: 'fr-images/crepe-repliee', notTypes: NO_WORD_TYPES }, 'breakfast/pancake': { to: 'fr-images/crepe-repliee', notTypes: NO_WORD_TYPES },
    // filed as crows: an alpine chough with a red beak, a blackbird
    'birds 2/crow': 'fr-images/corbeau', 'miscellaneous/crow': 'fr-images/corbeau',
    // the library honey is a comb and a dipper: nothing there is glass; the recycling pages ask for a jar
    'breakfast/honey': { to: 'fr-images/pot-de-miel', types: ['K-357', 'K-366', 'K-367', 'G1-364', 'G2-348'] },
    'forest creatures/toad': { to: 'nl-images/pad', notTypes: ['G2-247', 'G2-248'] },   // (2026-12-23) a toad, no green frog
    'at the supermarket/salt': 'fr-images/sel',   // the salt cellar of the library carries the English word SALT
    'animals/camel': 'fr-images/chameau', 'zoo animals/camel': 'fr-images/chameau',
    'animals/jaguar': 'zoo animals/jaguar',   // the picture in animals has plain spots, a cheetah's; the redrawn one has rosettes
    'animals bw/camel': 'fr-images/chameau-trait', 'animals bw 3/camel': 'fr-images/chameau-trait',
    'animals bw 5/camel': 'fr-images/chameau-trait', 'farm animals bw/camel': 'fr-images/chameau-trait',
    // only where the picture is asked for its mirror line: the library slice has more seeds on one side, the blueberry one leaf
    'fruits/watermelon': { to: 'fr-images/pasteque', types: ['G2-247', 'G2-248'] }, 'fruits/blueberry': { to: 'fr-images/myrtille', types: ['G2-247', 'G2-248'] },
  },
  // (2026-12-23, sv-fr-defects-3) German: a cone with a point, a true cube, a jaguar with rosettes; the German flag; the black crow; a toad; a salt
  // cellar without an English word; a jar of honey where the page asks what is glass; fruits that are symmetrical where the page says so
  de: {
    ...SHARED_PICTURES,
    'shapes/cone': 'fr-images/cone', 'shapes/cube': 'fr-images/cube', 'animals/jaguar': 'zoo animals/jaguar',
    '4th of july/flag': { to: 'de-images/flagge', notTheme: '4th of july' }, 'birds 2/crow': 'fr-images/corbeau', 'miscellaneous/crow': 'fr-images/corbeau',
    'forest creatures/toad': { to: 'nl-images/pad', notTypes: ['G2-247', 'G2-248'] }, 'at the supermarket/salt': 'fr-images/sel',
    'breakfast/honey': { to: 'fr-images/pot-de-miel', types: ['K-357', 'K-366', 'K-367', 'G1-364', 'G2-348'] },
    'fruits/watermelon': { to: 'fr-images/pasteque', types: ['G2-247', 'G2-248'] }, 'fruits/blueberry': { to: 'fr-images/myrtille', types: ['G2-247', 'G2-248'] },
  },
  // English (US): the same drawings; the American flag, the pancakes, the salt and the camel of the library are right there
  en: {
    ...SHARED_PICTURES,
    'shapes/cone': 'fr-images/cone', 'shapes/cube': 'fr-images/cube', 'animals/jaguar': 'zoo animals/jaguar',
    'birds 2/crow': 'fr-images/corbeau', 'miscellaneous/crow': 'fr-images/corbeau', 'forest creatures/toad': { to: 'nl-images/pad', notTypes: ['G2-247', 'G2-248'] },
    'breakfast/honey': { to: 'fr-images/pot-de-miel', types: ['K-357', 'K-366', 'K-367', 'G1-364', 'G2-348'] },
    'fruits/watermelon': { to: 'fr-images/pasteque', types: ['G2-247', 'G2-248'] }, 'fruits/blueberry': { to: 'fr-images/myrtille', types: ['G2-247', 'G2-248'] },
  },
  // (2026-12-22, sv-defects-2) Swedish: a cone with a point, a true cube, a jaguar with rosettes; the Swedish flag; the hooded crow of Sweden; one
  // thin folded pancake; a camel with two humps (pages say « har två pucklar på ryggen »; one hump is a dromedar)
  sv: {
    ...SHARED_PICTURES,
    'shapes/cone': 'fr-images/cone', 'shapes/cube': 'fr-images/cube', 'animals/jaguar': 'zoo animals/jaguar',
    'forest creatures/toad': { to: 'nl-images/pad', notTypes: ['G2-247', 'G2-248'] }, 'at the supermarket/salt': 'fr-images/sel',   // (2026-12-23, sv-fr-defects-3)
    'breakfast/honey': { to: 'fr-images/pot-de-miel', types: ['G1-364', 'G2-348'] },
    '4th of july/flag': { to: 'sv-images/flagga', notTheme: '4th of july' }, 'birds 2/crow': 'sachunterricht/krake', 'miscellaneous/crow': 'sachunterricht/krake',
    'desserts and sweets/pancake': { to: 'fr-images/crepe-repliee', notTypes: NO_WORD_TYPES }, 'breakfast/pancake': { to: 'fr-images/crepe-repliee', notTypes: NO_WORD_TYPES },
    'animals/camel': 'fr-images/chameau', 'zoo animals/camel': 'fr-images/chameau', 'animals bw/camel': 'fr-images/chameau-trait', 'animals bw 3/camel': 'fr-images/chameau-trait',
    'animals bw 5/camel': 'fr-images/chameau-trait', 'farm animals bw/camel': 'fr-images/chameau-trait',
    'fruits/watermelon': { to: 'fr-images/pasteque', types: ['G2-247', 'G2-248'] }, 'fruits/blueberry': { to: 'fr-images/myrtille', types: ['G2-247', 'G2-248'] },
  },
  // (2026-12-23, nl-defects) Dutch: a cone with a point, a true cube, a jaguar with rosettes; the Dutch flag; the black crow; a toad that is no green
  // frog; a comb that is no brush; one thin folded pancake; a kameel has two humps (one hump is a dromedaris: K-724 writes that word and keeps the library drawing); a salt cellar without an English word
  nl: {
    ...SHARED_PICTURES,
    'shapes/cone': 'fr-images/cone', 'shapes/cube': 'fr-images/cube', 'animals/jaguar': 'zoo animals/jaguar',
    '4th of july/flag': { to: 'nl-images/vlag', notTheme: '4th of july' }, 'birds 2/crow': 'fr-images/corbeau', 'miscellaneous/crow': 'fr-images/corbeau',
    'forest creatures/toad': { to: 'nl-images/pad', notTypes: ['G2-247', 'G2-248'] }, 'around the house/comb': 'nl-images/kam', 'at the supermarket/salt': 'fr-images/sel',
    'desserts and sweets/pancake': { to: 'fr-images/crepe-repliee', notTypes: NO_WORD_TYPES }, 'breakfast/pancake': { to: 'fr-images/crepe-repliee', notTypes: NO_WORD_TYPES },
    // (round 2) taart = the whole round cake; a slice is a taartpunt: every page shows the whole one. The library korenbloem is red. « Een ei » = one egg.
    'bakery/cake': '4th of July/cake', 'at the supermarket/cake': '4th of July/cake', 'desserts and sweets/cake': '4th of July/cake', 'food bw 2/cake': 'dessert bw/cake',
    'bakery/pie': 'thanksgivinng/pie', 'at the supermarket/pie': 'thanksgivinng/pie', 'bakery/tart': 'desserts and sweets/tart',
    'flowers/cornflower': 'nl-images/korenbloem', 'at the supermarket/egg': { to: 'bakery/egg', notTypes: ['G2-236'] },
    'winter/ice': { to: 'desserts and sweets/ice_cream', types: ['G1-344'] },   // (nl-defects) « Ik win een prijs en krijg een ijs »: the ice you eat
    'animals/camel': 'fr-images/chameau', 'zoo animals/camel': { to: 'fr-images/chameau', notTypes: ['K-724'] }, 'animals bw/camel': 'fr-images/chameau-trait', 'animals bw 3/camel': 'fr-images/chameau-trait',
    'animals bw 5/camel': 'fr-images/chameau-trait', 'farm animals bw/camel': 'fr-images/chameau-trait',
    'fruits/watermelon': { to: 'fr-images/pasteque', types: ['G2-247', 'G2-248'] }, 'fruits/blueberry': { to: 'fr-images/myrtille', types: ['G2-247', 'G2-248'] },
  },
  // (2026-12-23, no-defects) Norwegian: a cone with a point, a true cube, a jaguar with rosettes; the Norwegian flag; the hooded crow of Norway; a toad that
  // is no green frog; a comb that is no brush; one thin folded pancake; a kamel has two humps; a salt cellar without an English word
  no: {
    ...SHARED_PICTURES,
    'shapes/cone': 'fr-images/cone', 'shapes/cube': 'fr-images/cube', 'animals/jaguar': 'zoo animals/jaguar',
    '4th of july/flag': { to: 'sachunterricht/norsk-flagg', notTheme: '4th of july' }, 'birds 2/crow': 'sachunterricht/krake', 'miscellaneous/crow': 'sachunterricht/krake',
    'forest creatures/toad': { to: 'nl-images/pad', notTypes: ['G2-247', 'G2-248'] }, 'around the house/comb': 'nl-images/kam', 'at the supermarket/salt': 'fr-images/sel',
    'desserts and sweets/pancake': { to: 'fr-images/crepe-repliee', notTypes: NO_WORD_TYPES }, 'breakfast/pancake': { to: 'fr-images/crepe-repliee', notTypes: NO_WORD_TYPES },
    'animals/camel': 'fr-images/chameau', 'zoo animals/camel': 'fr-images/chameau', 'animals bw/camel': 'fr-images/chameau-trait', 'animals bw 3/camel': 'fr-images/chameau-trait',
    'animals bw 5/camel': 'fr-images/chameau-trait', 'farm animals bw/camel': 'fr-images/chameau-trait',
    'fruits/watermelon': { to: 'fr-images/pasteque', types: ['G2-247', 'G2-248'] }, 'fruits/blueberry': { to: 'fr-images/myrtille', types: ['G2-247', 'G2-248'] },
  },
  // (2026-12-29, da-defects) Danish: a cone with a point, a true cube, a jaguar with rosettes; Dannebrog; the hooded crow of Denmark; a toad that is no green frog; a comb that
  // is no brush; a thin pancake; a kamel has two humps; a salt cellar without an English word; no alcohol; a jar of honey where the page asks what is glass; the blue
  // kornblomst; the yellow ambulance, the taxi and the letter box of Denmark
  da: {
    ...SHARED_PICTURES,
    'shapes/cone': 'fr-images/cone', 'shapes/cube': 'fr-images/cube', 'animals/jaguar': 'zoo animals/jaguar',
    '4th of july/flag': { to: 'sachunterricht/dannebrog-flagstang', notTheme: '4th of july' }, 'birds 2/crow': 'sachunterricht/krake', 'miscellaneous/crow': 'sachunterricht/krake',
    'forest creatures/toad': { to: 'nl-images/pad', notTypes: ['G2-247', 'G2-248'] }, 'around the house/comb': 'nl-images/kam', 'at the supermarket/salt': 'fr-images/sel',
    'around the house/glass': 'kitchen tools/glass', 'beach bw 2/cocktail': 'food bw 3/glass',
    'breakfast/honey': { to: 'fr-images/pot-de-miel', types: ['K-357', 'K-366', 'K-367', 'G1-364', 'G2-348'] },
    'desserts and sweets/pancake': { to: 'fr-images/crepe-repliee', notTypes: NO_WORD_TYPES }, 'breakfast/pancake': { to: 'fr-images/crepe-repliee', notTypes: NO_WORD_TYPES },
    'animals/camel': 'fr-images/chameau', 'zoo animals/camel': 'fr-images/chameau', 'animals bw/camel': 'fr-images/chameau-trait', 'animals bw 3/camel': 'fr-images/chameau-trait',
    'animals bw 5/camel': 'fr-images/chameau-trait', 'farm animals bw/camel': 'fr-images/chameau-trait', 'flowers/cornflower': 'nl-images/korenbloem',
    'fruits/watermelon': { to: 'fr-images/pasteque', types: ['G2-247', 'G2-248'] }, 'fruits/blueberry': { to: 'fr-images/myrtille', types: ['G2-247', 'G2-248'] },
    'vehicles/taxi': 'sachunterricht/taxi-europa', 'vehicles/ambulance': 'sachunterricht/ambulans-norden', 'hospital/ambulance': 'sachunterricht/ambulans-norden',
    'around the house/mailbox': 'sachunterricht/postkasse-hus', 'post office/mailbox': 'sachunterricht/postkasse-hus',
    'camping/rock': { to: 'sachunterricht/kivi', types: ['K-355', 'G1-357', 'G1-358', 'G1-359'] },   // a stone one can feel, not a rock face with a flower
    // «and»: the grown duck (the library ones are yellow ducklings, « ælling »); « høne »: a living hen (the Easter one is a roast on a dish)
    'animals/duck': { to: 'farm animals/duck', notTypes: DUCKLING_STAYS }, 'birds 2/duck': { to: 'farm animals/duck', notTypes: DUCKLING_STAYS }, 'things that fly/duck': { to: 'farm animals/duck', notTypes: DUCKLING_STAYS }, 'easter bw 2/chicken': 'farm animals bw/chicken',
  },
  fi: {
    ...SHARED_PICTURES,
    'around the house/glass': 'kitchen tools/glass', 'beach bw 2/cocktail': 'food bw 3/glass',   // (2026-12-25: a glass of red wine, a cocktail: no alcohol on a child's page)
    'shapes/cone': 'fr-images/cone', 'shapes/cube': 'fr-images/cube', 'animals/jaguar': 'zoo animals/jaguar',
    'birds 2/crow': 'sachunterricht/krake', 'miscellaneous/crow': 'sachunterricht/krake',
    'forest creatures/toad': { to: 'nl-images/pad', notTypes: ['G2-247', 'G2-248'] }, 'at the supermarket/salt': 'fr-images/sel',
    'breakfast/honey': { to: 'fr-images/pot-de-miel', types: ['K-357', 'K-366', 'K-367', 'G1-364', 'G2-348'] },
    'fruits/watermelon': { to: 'fr-images/pasteque', types: ['G2-247', 'G2-248'] }, 'fruits/blueberry': { to: 'fr-images/myrtille', types: ['G2-247', 'G2-248'] },
    // (2026-12-27, fi-defects) a taxi with the Finnish roof sign, the yellow and green ambulance (no red cross), the letter box and the wall socket of Finland
    'vehicles/taxi': 'sachunterricht/taksi', 'vehicles/ambulance': 'sachunterricht/ambulans-norden', 'hospital/ambulance': 'sachunterricht/ambulans-norden',
    'around the house/mailbox': 'sachunterricht/postilaatikko', 'post office/mailbox': 'sachunterricht/postilaatikko', 'around the house/outlet': 'sachunterricht/pistorasia',
    '4th of july/flag': { to: 'sachunterricht/suomen-lippu', notTheme: '4th of july' },   // « lippu » is the flag of Finland; the pages of the American holiday keep theirs
  },
  // (2026-12-29) es, it, pt: where the page asks what is glass, a jar of honey (the library picture is honey on a comb: false content). Their other rows come with their own correction batch
  es: {
    ...SHARED_PICTURES,
    'breakfast/honey': { to: 'fr-images/pot-de-miel', types: ['K-357', 'K-366', 'K-367', 'G1-364', 'G2-348'] },
  },
  it: {
    ...SHARED_PICTURES,
    'breakfast/honey': { to: 'fr-images/pot-de-miel', types: ['K-357', 'K-366', 'K-367', 'G1-364', 'G2-348'] },
  },
  pt: {
    ...SHARED_PICTURES,
    'breakfast/honey': { to: 'fr-images/pot-de-miel', types: ['K-357', 'K-366', 'K-367', 'G1-364', 'G2-348'] },
  },
};
/** { theme, noun, page } of the picture the language of the page building now shows instead of theme/noun, or null */
function localPicture(theme, noun) {
  const c = ctxNow();
  if (!c || !LOC_PICTURES[c.loc]) return null;
  const row = LOC_PICTURES[c.loc][(String(theme) + '/' + String(noun)).toLowerCase()];
  const to = !row || typeof row === 'string' ? row
    : (row.types && !row.types.includes(c.type)) || (row.notTypes && row.notTypes.includes(c.type)) || (row.notTheme && row.notTheme === c.theme) ? null : row.to;
  if (!to) return null;
  const j = to.indexOf('/'), e = entry(to.slice(0, j), to.slice(j + 1));
  return { theme: to.slice(0, j), noun: to.slice(j + 1), page: !!(e && e.page), file: e ? e.file : null };
}

/** (2026-12-23, closing) true when the page shows the grown moose in place of animals/moose: that picture is not on the list of names a child may give
 *  otherwise (the zoo and forest drawings are), so the ask guard must not take it for the zoo page's own */
function standIn(key) {
  const c = ctxNow();
  return key === 'zoo animals/moose' && !!c && !!LOC_PICTURES[c.loc] && !NOT_MIRROR.includes(c.type) && !/^(zoo animals|forest creatures)$/i.test(c.theme || '');
}

/** a named-otherwise list with the line of spring/nest also under camping/nest, the drawing the six languages show in its place (unless its read passed) */
function withStandIns(list, loc) {
  if (!list || !list['spring/nest'] || list['camping/nest'] || !LOC_PICTURES[loc] || redrawn('camping', 'nest', loc)) return list;
  return Object.assign({}, list, { 'camping/nest': list['spring/nest'] });
}

/** { <locale>: { <library noun>: [file stems a page of the language may show for it] } }: a verify() that compares a picture's file
 *  with the stamped noun reads this table (passed into the page), so a language's own picture is no fault */
function localFileStems() {
  const out = {};
  for (const [loc, rows] of Object.entries(LOC_PICTURES)) for (const [k, row] of Object.entries(rows)) {
    const noun = k.slice(k.indexOf('/') + 1), to = typeof row === 'string' ? row : row.to;
    const l = (out[loc] = out[loc] || {});
    (l[noun] = l[noun] || []).push(to.slice(to.indexOf('/') + 1));
  }
  return out;
}

/** the measured extent / masks / ink box of an overlay drawing (what tools/build-art-extents, build-picture-masks and
 *  hm-ink-boxes would measure on the overlay render), or null */
const derived = (theme, noun) => { const lp = localPicture(theme, noun), e = lp ? entry(lp.theme, lp.noun) : entry(theme, noun); return (e && e.derived) || null; };

/** the drawings read and passed in loc for role (for lib/converge.js): ["theme/noun" lower case] */
function readKeys(loc, role) {
  if (!on()) return [];
  const out = [];
  for (const [k, e] of Object.entries(entries())) {
    const got = (e.review || {})[loc];
    if (Array.isArray(got) && (got.includes('*') || got.includes(role))) out.push(k.toLowerCase());
  }
  return out;
}

/** tests only: forget what was read (the gate runs each case in a child process; this is for a single process) */
function reset() { _data = undefined; _lc = null; _anyReview = false; _byVk = null; _allMemo.clear(); _ctx.length = 0; }

module.exports = {
  FILE, OVERLAY, PRINTED, rolesOfType, wordWhy, WORD_GROUPS, B2_PICTURE_FAULTS,
  data, entries, entry, on, reviewed, overlayKeys, withPage, wrap, ctxNow, ctxKey,
  redrawn, keysOfVk, anyRedrawnKey, redrawnKey, gated, unread, liftNamed, overlayFile, pageArtUri, localPicture, standIn, withStandIns, localFileStems, derived, readKeys, reset,
};
