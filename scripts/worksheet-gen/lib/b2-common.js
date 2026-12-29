/**
 * b2-common.js — shared helpers for the nt20-B specs: vocab entries WITH
 * gender, the display-case rule, the traceability guard, and a few HTML
 * scaffolds. Reads the vocab SoT the same way image-cache/resolve.js does.
 */
'use strict';
const { labelSafeNouns, labels, fileUri } = require('../image-cache/resolve.js');
const platform = require('./platform/index.js');   // makers: the browser build swaps in its own vocab (was publish-cli/deck-rich-alt, Node-only)
const loadVocab = () => platform.vocab();
const letterStrokes = require('../data/tracing/letter-strokes.js');

let _vocab = null;
function vocab() { if (!_vocab) _vocab = loadVocab(); return _vocab; }

/** Locales that keep the vocab capital on a bare noun (Nomen großschreiben). */
const KEEP_CASE = new Set(['de']);

// (live fix round 8: a lower-case label keeps the capitals of a name — «US», «Halloween», «Rudolf», «Jorden» — lib/proper-nouns.js)
const { lowerLabel } = require('./proper-nouns.js');
function displayWord(word, loc, mode) {
  const m = mode || (KEEP_CASE.has(loc) ? 'keep' : 'lower');
  return m === 'keep' ? word : lowerLabel(word, loc);
}

/** Label-safe nouns of a theme with singular/plural/gender for `loc`. */
/**
 * Vocab entries a page must not use in a locale: the stored word is wrong for the picture
 * (`crane` = the BIRD in es/no/da/sv/fi; da toys-bw `tank`/`loader` mislabelled). The
 * vocabulary file is operator-locked (§10.3) — this is the batch-side guard, reported for the fix.
 */
// `crane` is the BIRD, not the machine, in far more locales than were originally
// guarded: de Kranich, pt Grou and nl Kraanvogel are unambiguously the bird, and
// the artwork at image-library/vehicles/crane.png is a construction crane. de was
// found by the German panel reading the vocabulary; pt and nl by checking the
// same row. fr "grue" and it "gru" genuinely mean both, so they stay unguarded.
// The vocabulary file itself is operator-locked, so this exclusion list is the
// sanctioned guard.
// `plum` (2026-09-30): all three plum pictures (fruits/plum, At the Supermarket/plum, tree/plum) are drawn as a red
// APPLE — a page that names one "plum" teaches a wrong word (found by the Rhyming Words native panels; 132 live decks
// measured). Excluded in every locale until real plum art exists.
const ALL_LOCALES = ['en', 'de', 'es', 'fr', 'it', 'pt', 'nl', 'sv', 'da', 'no', 'fi'];
const B2_EXCLUDE = { crane: ['es', 'no', 'da', 'sv', 'fi', 'de', 'pt', 'nl'], tank: ['da'], loader: ['da'], lego: ['no'], plum: ALL_LOCALES,
  // 2026-11-04: the pictures show another animal / flower than the word (lib/picture-refusals.js says which)
  deinonychus: ALL_LOCALES, parasaurolophus: ALL_LOCALES, snowdrop: ALL_LOCALES };
// (round 10, lib/colour-art.js: the PICTURE faults of the list — the plum drawn as an apple, the two dinosaurs, the snowdrop —
//  are lifted where a redraw of the key passed the native read; picExcluded then refuses the key's OLD drawings. The word
//  faults — crane, tank, loader, lego — never)
const CA = () => require('./colour-art.js');
function excluded(vocabKey, loc) { const k = String(vocabKey).toLowerCase(), l = B2_EXCLUDE[k]; return !!(l && l.includes(loc)) && !(CA().B2_PICTURE_FAULTS.has(k) && CA().anyRedrawnKey(k, loc)); }
// 2026-11-30 (native review, BRIEF-3 item 7): the drawings filed as "scooter" in vehicles, toys, sports bw and vehicles bw
// are a MOPED (a Vespa), and fr it pt nl sv da no fi name "scooter" with their word for a KICK scooter (trottinette,
// monopattino, patinete, step, sparkcykel, løbehjul, sparkesykkel, potkulauta): a picture named otherwise — refused there,
// on every page that names it. (en Scooter, de Roller and es-MX scooter name the moped too; the kick scooter of
// things that go bw is no label picture.) By theme + noun: the vocabulary entry itself is right for a kick scooter.
const KICK_SCOOTER = ['fr', 'it', 'pt', 'nl', 'sv', 'da', 'no', 'fi'];
// pictures that do not belong to their theme in a language. sv, 2026-12-22 (defect queue): a farm page never shows a crab or a camel; the
// pocket gopher lives in no Swedish wood. The other languages carry the same farm theme: they follow with their own batch (add the
// locale here, then rebuild its pages). offTheme() is for the types that take a theme without entriesFor (K-236)
const OFF_THEME = { ...Object.fromEntries(['antelope', 'camel', 'crab', 'fish', 'swan', 'unicorn', 'yak'].map((n) => ['farm animals bw/' + n, n === 'swan' ? ['sv'] : ['sv', 'fr', 'nl', 'no', 'en', 'de', 'fi', 'da']])), 'forest creatures/gopher': ['sv', 'fr', 'nl', 'no', 'de', 'fi', 'da'], 'forest creatures/raccoon': ['sv', 'fr', 'nl', 'no', 'fi', 'da'], 'forest creatures/eagle': ['sv', 'fr', 'nl', 'no', 'de', 'fi', 'da'],// (the eagle is the American bald eagle)
  // the drawing is another animal: a smooth green frog called «padda», an alpine chough with a red beak called «kråka» (art/WISHES.md)
  'forest creatures/toad': ['sv', 'fr'], 'birds 2/crow': ['sv'], 'miscellaneous/crow': ['sv'],   // (misc: a blackbird; fr shows its own black crow, lib/colour-art.js LOC_PICTURES)
  'colors/orange': ['sv', 'fr', 'nl', 'no', 'de', 'fi', 'da'], 'colors/peach': ['sv', 'fr', 'nl', 'no', 'de', 'fi', 'da'],   // (a drop of paint called «apelsin», «persika» …
  // … and, 2026-12-23, «viol» / «violette» / «Veilchen», «korall» / «corail», «lime» / «citron vert» / «Limette»: words for a flower, a sea
  //  animal and a fruit, not for a colour, in these languages; en keeps the names, its sentence pages leave them out: G2-274)
  ...Object.fromEntries(['violet', 'coral', 'lime'].map((n) => ['colors/' + n, ['sv', 'fr', 'nl', 'no', 'de', 'fi', 'da']])),
  'kitchen tools/kettle': ['fi'], 'camping/kettle': ['fi'], 'objects bw/kettle': ['fi'],   // (fi: a coffee pot, a stove kettle and a teapot, the word is vedenkeitin)
  'easter/cross': ['fi'], 'easter bw/cross': ['fi'], 'easter bw/bible': ['fi'],   // (fi: a sign of faith is no thing to count or to colour in a maths or word page)
  'colors/scarlet': ['no', 'fr', 'fi', 'da'],
  // (2026-12-29, da-defects) the drawing is not what the Danish word says: a seal «hvalros», a coin purse «håndtaske», a child «pige» among the toys, a lidded glass
  //  «krukke», a dough scraper «paletkniv», a long-sleeved top «skjorte», a wardrobe «garderobe» (a cloakroom), a chilli «peberfrugt», a beach parasol «paraply», an egg
  //  «engel», a lamp «lys», a crown «tiara», swimming goggles named «skibriller», a red forget-me-not, a star flower «blåklokke»; and out of their place:
  //  a raccoon in a Danish wood, an owl among the farm animals, a rain umbrella on the beach. «Lunefuld», «væmmet» and «karmin» are no words of this age
  ...Object.fromEntries(['sea life bw/walrus', 'accessories/purse', 'toys/girl', 'kitchen bw/jar', 'kitchen bw/spatula', 'kitchen tools/spatula', 'apparel bw/shirt', 'around the house/wardrobe',
    'furniture bw/wardrobe', 'home bw 2/wardrobe', 'around the house/heater', 'vegetables bw 2/pepper', 'beach bw/umbrella', 'beach bw 2/umbrella', 'beach/umbrella', 'summer/umbrella', 'easter bw 2/angel',
    'household bw/light', 'household bw/curtain', 'accessories/tiara', 'accessories/goggles', 'flowers/forget-me-not', 'flowers/bluebell', 'flowers/snowdrop', 'flowers/trillium',
    'camping/raccoon', 'farm animals/owl', 'emotions/capricious', 'emotions/disgusted', 'colors/crimson', 'birds 2/crane', '4th of july/liberty'].map((k) => [k, k === 'birds 2/crane' ? ['fi', 'da'] : ['da']])) };   // scarlet: beside the red drop a child of the age sees two red ones
const offTheme = (theme, noun, loc) => (OFF_THEME[(String(theme) + '/' + String(noun)).toLowerCase()] || []).includes(loc);
const B2_EXCLUDE_PIC = { 'vehicles/scooter': KICK_SCOOTER, 'toys/scooter': KICK_SCOOTER, 'sports bw/scooter': KICK_SCOOTER, 'vehicles bw/scooter': KICK_SCOOTER, ...OFF_THEME };
delete B2_EXCLUDE_PIC['toys/girl'];   // no toy: out of the theme toys (safeNouns); a rhyme page may show her («pige» – «stige»)
// 2026-11-30 (BRIEF-4 items 18-21, lib/picture-rules-r4.js NAMED_PIC): a dartboard printed «pil» / «Dartpfeil», a bat
// printed «baseboll», four storks filed as «pelican», nl «straaljager» under a cartoon plane, pt «clementina»
const R4 = require('./picture-rules-r4.js');
let _M = null;
const keyOfPic = (theme, noun) => { if (!_M) _M = require('../image-cache/resolve.js').manifest(); const t = _M.themes[theme]; const e = t && t.nouns[noun]; return e ? e.vocabKey : null; };
// live fix round 4 (2026-11-30, lib/ask-guard.js): while a naming page that showed a drawing the child names otherwise
// is drawn again, every shared pool refuses those drawings too (lib/picture-rules-r4.js askPics); off at all other times
let _askOff = null;
const _askSets = {};
// live fix round 6 (2026-11-30, REVIEW-6): a guard may add its own list (the rhyme pages: data/literacy/named-otherwise.json)
// and, for a page drawn again because it held two look-alikes, the look-alikes a redraw drops (picture-rules-r4 clashDrops)
let _askExtra = null, _askClash = false;
function askOff(loc, on, extra, clash) {
  _askOff = on ? loc : null;
  _askExtra = on && extra ? new Set(Object.keys(extra).map((k) => k.toLowerCase())) : null;
  _askClash = !!(on && clash);
}
function askOffOn(loc) { return _askOff === loc; }
/** round 6: the drawing theme/noun is on the list a guard asked this redraw to refuse too (the rhyme lists) */
function askExtraHas(theme, noun) { return !!(_askExtra && _askExtra.has((String(theme) + '/' + String(noun)).toLowerCase())); }
function askOffHas(theme, noun, loc) {
  // (round 8: one set per state of the SHOULD fallback switch — lib/should-fallback.js)
  // (round 10: and, when a native read passed, per page context — askPics lifts the passed redraws in the page's role)
  const ck = loc + (typeof R4.shouldOff === 'function' && R4.shouldOff() ? '~should-lifted' : '') + (CA().on() ? '|' + CA().ctxKey() : '');
  if (!_askSets[ck]) _askSets[ck] = new Set(Object.keys(R4.askPics(loc)).map((k) => k.toLowerCase()));
  return _askSets[ck].has((String(theme) + '/' + String(noun)).toLowerCase());
}
// (2026-12-23, nl-defects) words no child of groep 1-4 has for the picture: on a page that prints or asks the word the picture is left out (a drop of
// paint called koraal, limoen, viooltje; a flower called vlambloem; SUV, dunschiller; sofa beside bank)
const NL_NO_WORD = new Set(['colors/coral', 'colors/crimson', 'colors/lime', 'colors/scarlet', 'colors/turquoise', 'colors/violet', 'flowers/phlox', 'kitchen tools/peeler', 'vehicles bw/suv',
  ...['furniture', 'around the house', 'furniture bw', 'home and nature bw', 'household bw'].map((t) => t + '/sofa')]);
const NL_WORD_TYPES = new Set(['G1-242', 'G1-244', 'G1-249', 'G1-251', 'G1-252', 'G1-259', 'G1-263', 'G1-262', 'G1-283', 'G1-291', 'G1-292', 'G1-293', 'G1-300', 'G1-301', 'G1-409', 'G2-275', 'G2-278', 'G2-299', 'G2-300', 'G2-311', 'K-303', 'K-306', 'K-307', 'K-324', 'K-347', 'K-348']);
// one name per picture: « taart » is the whole cake; « taartje » beside it asks two names for one thing
const NL_TART_TYPES = new Set([...NL_WORD_TYPES, 'G1-264', 'G1-325', 'G1-326', 'G1-327', 'G1-328', 'G1-329', 'G1-331', 'G1-332', 'G1-334', 'K-284', 'K-290', 'K-291', 'G2-286']);
const nlNoWord = (theme, noun) => { const c = CA().ctxNow(); if (!c) return false; const k = (String(theme) + '/' + String(noun)).toLowerCase(); if (NL_TART_TYPES.has(c.type) && (c.type === 'G1-329' ? /\/(cake|pie|sofa|peeler)$/ : /\/(tart|sofa|peeler)$/).test(k)) return true; if (!NL_WORD_TYPES.has(c.type)) return false; return (NL_NO_WORD.has(k) && !(c.type === 'K-324' && k === 'colors/turquoise')) || (c.type === 'G2-311' && /\/(microwave|chandelier)$/.test(k)); };
function picExcluded(theme, noun, loc) {
  if (loc === 'nl' && nlNoWord(theme, noun)) return true;
  // (live fix round 8, REVIEW-10 ruling 6) a page round 8 republishes draws only read drawings or its live page's (lib/converge.js)
  if (!require('./converge.js').allows(theme, noun)) return true;
  // (live fix round 10a) a listed page that drops a drawing (data/literacy/in-place-grid.json `drop`: a word fault its face kept)
  if (require('./in-place-grid.js').dropped(theme, noun)) return true;
  // (round 10, lib/colour-art.js) a new drawing (or a redraw of a picture the library had taken off) only where its native
  // read passed; a redraw that passed is no longer a picture named otherwise; the OLD drawings of a key whose B2 picture
  // fault a redraw lifted (excluded above) stay refused
  const ca = CA().on();
  if (ca && CA().unread(theme, noun, loc)) return true;
  const lift = ca && CA().redrawn(theme, noun, loc);
  if (ca && !lift) { const k = String(keyOfPic(theme, noun) || '').toLowerCase(); if (CA().B2_PICTURE_FAULTS.has(k) && (B2_EXCLUDE[k] || []).includes(loc)) return true; }
  const l = B2_EXCLUDE_PIC[(String(theme) + '/' + String(noun)).toLowerCase()];
  if (l && l.includes(loc) && !lift) return true;
  if (_askOff && _askOff === loc && askOffHas(theme, noun, loc)) return true;
  if (_askOff && _askOff === loc && _askExtra && _askExtra.has((String(theme) + '/' + String(noun)).toLowerCase())) return true;
  if (_askOff && _askOff === loc && _askClash) { const k = keyOfPic(theme, noun); if (k && R4.clashDrops(loc).has(String(k).toLowerCase())) return true; }
  return R4.namedPic(theme, noun, loc, keyOfPic(theme, noun));
}
/** labelSafeNouns minus the locale's exclusions — every b2 type that picks nouns goes through this. */
function safeNouns(theme, loc) { return labelSafeNouns(theme).filter((n) => !excluded(n.vocabKey, loc) && !picExcluded(theme, n.noun, loc) && !(n.noun === 'girl' && offTheme(theme, n.noun, loc))); }

// (live fix round 10b, RULINGS-10b B: a listed page's `poolAdd` — lib/in-place-grid.js added — joins drawings of another theme to
// its theme pool; every other page: none, its pool as before)
function addedNouns(theme, loc) {
  const IPG = require('./in-place-grid.js');
  const a = IPG.added(theme);
  if (!a.length) return [];
  const M = require('../image-cache/resolve.js').manifest();
  return a.map((x) => { const t = M.themes[x.theme]; const e = t && t.nouns[x.noun]; return e && e.vocabKey ? { noun: x.noun, vocabKey: e.vocabKey, px: e.px, src: x.theme } : null; })
    .filter((n) => n && !excluded(n.vocabKey, loc) && !picExcluded(n.src, n.noun, loc));
}
function entriesFor(theme, loc) {
  const v = vocab();
  const own = safeNouns(theme, loc);
  const add = addedNouns(theme, loc).filter((n) => !own.some((o) => o.noun === n.noun));
  return [...own, ...add].map((n) => {
    // (fi 2026-12-24: the spotted deer of the theme animals is a peura; poro is the grey one of the zoo and Christmas themes)
    const k = loc === 'fi' && theme === 'animals' && n.noun === 'reindeer' ? 'deer' : n.vocabKey;
    const e = v[k] && v[k][loc];
    if (!e || !e[0]) return null;
    return { noun: n.noun, vocabKey: k, px: n.px, singular: e[0], plural: e[1] || '', gender: e[2] || null };
  }).filter(Boolean);
}
/** fileUri, with a `poolAdd` noun of the page building now read from its own theme */
function fileUriAdded(theme, noun, ...rest) {
  const a = require('./in-place-grid.js').added(theme);
  const hit = a.length ? a.find((x) => x.noun === noun) : null;
  if (hit) { const t = require('../image-cache/resolve.js').manifest().themes[theme]; if (!(t && t.nouns[noun])) return fileUri(hit.theme, noun, ...rest); }
  return fileUri(theme, noun, ...rest);
}

/** True when the entry has a distinct plural — an invariant-plural noun (dice, chess, lego; es dados/ajedrez) never enters a counted sentence slot. */
// (2026-11-30, BRIEF-4 item 17: nor an abstract or mass noun — «vapaudet», a harvest, a sunrise — lib/picture-rules-r4.js)
function countable(e) { return !!(e && e.singular && e.plural && e.plural.trim().toLocaleLowerCase() !== e.singular.trim().toLocaleLowerCase()) && !(e.vocabKey && R4.ABSTRACT.has(String(e.vocabKey).toLowerCase())); }

/** True when every code point of `word` has centreline stroke data. */
function traceable(word) {
  try { for (const ch of String(word)) letterStrokes.glyphFor(ch); return true; } catch (e) { return false; }
}

/** Distinct by display string (two nouns can share a word in one locale). */
function distinctByWord(entries, pick) {
  const seen = new Set();
  return entries.filter((e) => { const w = pick(e); if (seen.has(w)) return false; seen.add(w); return true; });
}

/** Sample `n` entries with a predicate, refusing (throw) when short. */
function sampleEntries(rng, entries, n, who) {
  if (entries.length < n) throw new Error(`${who}: only ${entries.length} eligible nouns, need ${n}`);
  return rng.sample(entries, n);
}

module.exports = { countable, excluded, picExcluded, offTheme, askOff, askOffOn, askExtraHas, safeNouns, vocab, entriesFor, displayWord, traceable, distinctByWord, sampleEntries, labels, fileUri: fileUriAdded, KEEP_CASE };
