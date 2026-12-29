/**
 * picture-rules-r4.js — the pictures and words a native re-check of the live pages found wrong (live fix round 4,
 * 2026-11-30, REVIEW-5-RESULT / BRIEF-4), in one place:
 *
 *   DUAL_GENDER[loc]  words with two accepted genders in that language («en / ett keyboard»): never on an article page
 *                     (K-288 family, K-324 article cards), with or without the word printed — both columns are right.
 *   ABSTRACT          abstract or mass nouns a child cannot call one or many («vapaudet», a harvest, a sunrise):
 *                     never counted, never on a one-or-many or article page (b2-common countable()).
 *   FI_MASS           fi one-or-many: a drink a child calls «limonadia», never «limonadit» (judged with «vapaudet»).
 *   ASK_KEYS[loc]     pictures that never stand alone UNNAMED (a page that asks for the name and does not print it):
 *                     the round orange look-alike fruits in every language (pesca, albicocca, nettarina, mandarino …),
 *                     and pictures with two regional names (anguria / cocomero; biscoito / bolacha; Brötchen / Semmel).
 *   NAMED_PIC         drawings a child names otherwise in a language: never printed with that word, never asked for
 *                     (theme/noun → locales): a dartboard printed «pil» / «Dartpfeil» / «dardo»; a bat printed «baseboll»;
 *                     an award rosette printed «rosett»; four «pelicans» that are storks (no pouch); nl «straaljager» under
 *                     a cartoon plane; pt «clementina» (Brazil says tangerina / mexerica).
 *   SHEET_GROUPS      look-alikes never two on one sheet: cattle (okse / jak), the jet and the airplane, and in de / sv /
 *                     da / no the kite and a dragon or dinosaur («drakar» / «Drachen» is both).
 *
 * Read by lib/b2-common.js (countable, picExcluded), types/k/K-288-articles.js, types/k/K-324-picture-word-cards.js,
 * types/g1/G1-308-read-and-do.js, lib/read-and-color.js, and the named-otherwise lists of the naming types (generated
 * by the live-fix scripts). Gate: qa/verify-livefix-r4.js.
 */
'use strict';

const ALL = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
// live fix round 7 (2026-12-01, REVIEW-7): my per-language judgments of every drawing an article or a naming page can show
const R7D = require('./picture-rules-r7-data.js');
/** round 7: refused on a naming page in loc (r7 data ask) */
const askR7 = (theme, noun, loc) => { const a = R7D.ask[(String(theme) + '/' + String(noun)).toLowerCase()]; return !!(a && a[1].split(' ').includes(loc)); };

/** words with two accepted genders (article pages refuse them) — vocab keys per locale */
const DUAL_GENDER = {
  de: ['candy', 'cookie', 'biscuit', 'baguette', 'couch', 'muffin', 'eraser', 'tablet', 'macaron', 'chinchilla', 'pepper', 'suv', 'igloo', 'sandwich', 'taxi', 'cupcake', 'domino'],
  nl: ['lid', 'eraser', 'apron', 'tablet', 'perfume', 'skateboard', 'keyboard'],
  sv: ['keyboard'],
  da: ['keyboard', 'badge', 'whiteboard'],
  no: ['skateboard', 'whiteboard', 'trophy', 'cookie'],
  fr: ['kettlebell'],
  es: ['pan', 'pajamas', 'suv'],
  pt: ['suv'],
};

/** abstract or mass nouns: never counted, never one-or-many, never on an article page */
const ABSTRACT = new Set(['liberty', 'harvest', 'picnic', 'science', 'sunrise', 'thunderstorm', 'delivery', 'bowling', 'rain', 'camp',
  'autumn', 'us', 'earth', 'water', 'sand', 'ice', 'cold', 'christmas', 'easter', 'halloween', 'camping']);

/** fi one-or-many: drinks a child names in the partitive, never in the plural */
const FI_MASS = new Set(['lemonade', 'soda']);

const FRUIT_LOOKALIKE = ['apricot', 'clementine', 'orange', 'persimmon', 'nectarine', 'peach', 'mango'];
const REGIONAL = { it: ['watermelon'], pt: ['clementine', 'cookie', 'biscuit', 'kite', 'bun'], de: ['bun', 'pancake'] };
/** pictures that never stand alone unnamed, per locale (vocab keys) */
const ASK_KEYS = {};
for (const L of ALL) ASK_KEYS[L] = new Set(FRUIT_LOOKALIKE.concat(REGIONAL[L] || []));

/** drawings named otherwise: theme/noun (lower case) → { locales, why } */
const PELICANS = ['birds/pelican', 'birds 2/pelican', 'beach/pelican', 'things that fly/pelican'];
const NAMED_PIC = {
  'sports bw/dart': { locales: ALL, why: 'a dartboard printed with the word for the dart (sv «pil», da/no «dartpil», nl «dartpijl», pt «dardo»): a child says darttavla / Dartscheibe' },
  'sports bw/baseball': { locales: ALL, why: 'a bat printed «baseboll» / «baseball» / «béisbol»: the picture shows no ball' },
  'sports bw/rosette': { locales: ['sv', 'no', 'es', 'pt'], why: 'an award rosette printed «rosett» / «roseta»: a bow to a child, who says medalj / medalha' },
  'vehicles/jet': { locales: ['nl'], why: 'a cartoon plane printed «straaljager» (a fighter jet): a child says vliegtuig' },
  'things that fly/jet': { locales: ['nl'], why: 'a cartoon plane printed «straaljager» (a fighter jet): a child says vliegtuig' },
};
// (the abstract words under concrete drawings — liberty, delivery, harvest, bowling, science, camp — stay off counting,
// one-or-many and article pages through ABSTRACT; on a label page they are left as they are)
Object.assign(NAMED_PIC, {
  'activities/picnic': { locales: ALL, why: 'a picnic spread with a wine bottle and a wine glass: alcohol on a sheet for six-year-olds' },
});
// (found 2026-11-30 while scanning round 4: kitchen tools/pan is a lidded pot with two handles — data/b3/compound-words.js and
// syllable-reading.js already pin around the house/pan, the real pan; the shared pools still served it, printed «Pfanne»,
// «poêle», «sartén», «stekpanna» …)
// (found 2026-11-30 in round 5 while building the G2-278 copies in place: the black-and-white cricket BAT carries the vocab
// key of the insect — printed «Krekel», «Grille», «grillon», «grillo», «syrsa» …; in en the plural «crickets» is the insect)
NAMED_PIC['sports bw/cricket'] = { locales: ALL, why: 'a cricket bat printed with the word for the insect (Krekel, Grille, grillon, grillo, grilo, syrsa, fårekylling, siriss, sirkka; en «crickets»): a child sees a bat' };
NAMED_PIC['kitchen tools/pan'] = { locales: ALL.filter((l) => l !== 'nl'), why: 'a lidded pot with two handles printed with the word for a frying pan (Pfanne, poêle, sartén, frigideira, padella, stekpanna, pande, panne, pannu; en «pan», which an American child says of a frying pan): a child says pot / Topf / gryde / kattila — nl «pan» is any cooking pot, right as it is' };
for (const p of PELICANS) NAMED_PIC[p] = { locales: ALL, why: 'a white bird with black wings, a long orange beak and long legs, no pouch: a child says stork (haikara, Storch, cigogne …)' };
/** pt clementina (Brazil: tangerina / mexerica) — every clementine picture, filled in from the library */
const PT_CLEMENTINE = { key: 'clementine', locales: ['pt'], why: '«clementina» is rare in Brazil, where a child says tangerina or mexerica' };

// live fix round 8 (2026-12-01): the SHOULD fallback switch (lib/should-fallback.js). On: the should refusals are lifted for the
// retry of a page that refuses to build without them (every must stays). A counter, so a nested retry restores it.
let _shouldOff = 0;
function setShouldFallback(on) { _shouldOff = Math.max(0, _shouldOff + (on ? 1 : -1)); }
const shouldOff = () => _shouldOff > 0;
// live fix round 8 (2026-12-01, REVIEW-10 ruling 1): the CARD context (lib/card-context.js). A page that PRINTS a word under a
// picture (the card types, CARD_TYPES) prints the everyday NOUN for the drawn object: an activity or verb word under an object or a
// person («singing» under a microphone, «skating» under one skate, «reading» under a reading girl), a weather adjective under a cloud
// or a sun («cloudy», «sunny»), an abstract word under a fir («evergreen») is refused there (CARD_NAMED, filled by the block). The
// same drawings stay where their word IS the lesson (the verb-form pages, the weather-symbol pages): outside a card build the context
// is off. A counter, as the should switch.
let _cardCtx = 0;
function setCardContext(on) { _cardCtx = Math.max(0, _cardCtx + (on ? 1 : -1)); }
const cardContext = () => _cardCtx > 0;
const CARD_NAMED = {};
const CARD_TYPES = new Set(['K-284', 'K-287', 'K-302', 'K-303', 'K-313', 'K-324', 'K-347', 'K-348', 'K-349', 'K-350', 'G1-242', 'G1-251', 'G1-252', 'G1-305', 'G1-308',
  'G1-324', 'G1-325', 'G1-326', 'G1-327', 'G1-328', 'G1-329', 'G1-338', 'G1-339', 'G1-340', 'G1-341', 'G1-409', 'G1-410', 'G1-411', 'G2-274', 'G2-278', 'G2-281', 'G2-282',
  'G2-299', 'G2-300', 'G2-307', 'G2-311']);
// round 10 (2026-12-06, lib/colour-art.js): a REDRAWN drawing whose native read passed in loc (the page's role) is no longer
// refused for a PICTURE fault (named otherwise, a look-alike, a bunch drawn, read as another noun); a refusal about the WORD
// stays (CA.wordWhy; pt «clementina», ASK_KEYS, the round orange fruit). With no passed read nothing changes.
const CA = () => require('./colour-art.js');
const liftOf = (theme, noun, loc, role) => CA().on() && CA().redrawn(theme, noun, loc, role);
/** true when the drawing theme/noun is named otherwise in loc (printing and asking types refuse it) */
function namedPic(theme, noun, loc, vocabKey) { return named0(theme, noun, loc, vocabKey, liftOf(theme, noun, loc), false); }
function namedPicWhy(theme, noun, loc, vocabKey) { return named0(theme, noun, loc, vocabKey, liftOf(theme, noun, loc), true); }
/** (lift: a passed redraw — its picture reasons are lifted; why: the reason, else true / false) */
function named0(theme, noun, loc, vocabKey, lift, why) {
  const k = (String(theme) + '/' + String(noun)).toLowerCase();
  const e = NAMED_PIC[k];
  if (e && e.locales.includes(loc) && !(e.should && shouldOff()) && !(lift && !CA().wordWhy(e.why))) return why ? e.why : true;
  { const c = _cardCtx > 0 && CARD_NAMED[k]; if (c && c.locales.includes(loc) && !(c.should && shouldOff()) && !(lift && !CA().wordWhy(c.why))) return why ? c.why : true; }   // (round 8: on a card page)
  if (vocabKey && String(vocabKey).toLowerCase() === PT_CLEMENTINE.key && PT_CLEMENTINE.locales.includes(loc)) return why ? PT_CLEMENTINE.why : true;
  return why ? null : false;
}

const DINO = ['dinosaur', 'dragon', 'komodo-dragon', 't-rex', 'tyrannosaurus-rex', 'allosaurus', 'ankylosaurus', 'apatosaurus', 'argentinosaurus',
  'brachiosaurus', 'brontosaurus', 'dimetrodon', 'diplodocus', 'giganotosaurus', 'iguanodon', 'maiasaura', 'oviraptor', 'pachycephalosaurus',
  'parasaurolophus', 'stegosaurus', 'styracosaurus', 'therizinosaurus', 'triceratops', 'velociraptor'];
/** look-alikes: never two of a group on one sheet (the first key of a group is the one a redraw keeps) */
const SHEET_GROUPS = [
  { id: 'cattle', keys: ['cow', 'bull', 'ox', 'yak', 'bison', 'calf'], locales: null },
  { id: 'plane', keys: ['airplane', 'jet'], locales: null },
  { id: 'kite', keys: ['kite'].concat(DINO), locales: ['de', 'sv', 'da', 'no'], pairWith: 'kite' },
];
/** the groups of a locale */
const groupsOf = (loc) => SHEET_GROUPS.filter((g) => (!g.locales || g.locales.includes(loc)) && !(g.should && shouldOff()));
/** the id of the first look-alike group a set of vocab keys holds two of (the kite group: the kite and any of the others) */
function sheetClash(keys, loc) {
  const ks = new Set([...keys].map((k) => String(k).toLowerCase()));
  for (const g of groupsOf(loc)) {
    // (round 10: a look-alike group forgets a key every drawing of which is a passed redraw in loc; a group about the WORD never)
    const hit = g.keys.filter((k) => ks.has(k) && !(CA().on() && !CA().WORD_GROUPS.has(g.id) && CA().redrawnKey(k, loc)));
    if (g.pairWith ? (hit.includes(g.pairWith) && hit.length > 1) : hit.length > 1) return g.id;
  }
  return null;
}
/** the keys a redraw drops so no group can clash: every member but the first (the kite group: every dragon and dinosaur) */
function clashDrops(loc) {
  const out = new Set();
  // (round 10: in a look-alike group, a key every drawing of which is a passed redraw is not dropped — sheetClash forgets it too)
  const on = CA().on();
  for (const g of groupsOf(loc)) (g.drop || g.keys.slice(1)).forEach((k) => { if (!(on && !CA().WORD_GROUPS.has(g.id) && CA().redrawnKey(k, loc))) out.add(k); });   // (round 8: a category group drops its word)
  return out;
}

/**
 * askPics(loc) — every library drawing (theme/noun, the library's own theme name) a page that ASKS for the name must not
 * show in loc: the drawings of ASK_KEYS, the drawings named otherwise (NAMED_PIC) and pt «clementina». The shape of
 * data/literacy/named-otherwise.json ({ at, from, why }), so the naming types merge it with their own lists.
 */
const _ask = {};
const _askLift = {};
/** the reason theme/noun is refused on a naming page in loc, or null (lift: a passed round-10 redraw — its PICTURE reasons
 *  go: named otherwise, ASK_PIC, the round-7 asks that are not about the word; the word reasons stay) */
function askWhy(t, n, e, loc, keys, lift) {
  const k = e.vocabKey ? String(e.vocabKey).toLowerCase() : null;
  let why = null;
  if (k && FRUIT_LOOKALIKE.includes(k)) why = 'a round orange fruit drawn alone: a child names it peach, apricot, nectarine or mandarin — the name, and so the answer, is a guess (BRIEF-4 item 16)';
  else if (k && keys.has(k)) why = 'two regional names for one picture (anguria / cocomero; biscoito / bolacha; Brötchen / Semmel): two right answers (BRIEF-4 item 16)';
  const np = named0(t, n, loc, k, lift, true);
  if (np) why = np;
  const ap = lift ? null : ASK_PIC[(t + '/' + n).toLowerCase()];   // round 6: refused only where the name is asked
  if (!why && ap && ap.locales.includes(loc)) why = ap.why;
  if (!why && askR7(t, n, loc)) { const a7 = R7D.ask[(t + '/' + n).toLowerCase()], w7 = R7D.why[a7[0]]; if (!(shouldOff() && a7[2] && a7[2].split(' ').includes(loc)) && !(lift && !CA().wordWhy(w7))) why = w7 + ' (round 7)'; }
  return why;
}
function askPics(loc) {
  const _ck = loc + (shouldOff() ? '~should-lifted' : '');
  let base = _ask[_ck];
  if (!base) {
    const M = require('../image-cache/resolve.js').manifest();
    const out = {};
    const keys = ASK_KEYS[loc] || new Set();
    for (const t of Object.keys(M.themes)) {
      for (const [n, e] of Object.entries(M.themes[t].nouns)) {
        const why = askWhy(t, n, e, loc, keys, false);
        if (why) out[t + '/' + n] = { at: '2026-11-30', from: 'BRIEF-4', why };
      }
    }
    base = _ask[_ck] = out;
  }
  // round 10: the map without the picture reasons of the redraws whose native read passed (in this page's role); off: the base
  if (!CA().on()) return base;
  const lk = _ck + '|' + CA().ctxKey();
  if (_askLift[lk]) return _askLift[lk];
  const M = require('../image-cache/resolve.js').manifest(), keys = ASK_KEYS[loc] || new Set(), o = {};
  let changed = false;
  for (const [key, v] of Object.entries(base)) {
    const j = key.indexOf('/'), t = key.slice(0, j), n = key.slice(j + 1);
    if (!liftOf(t, n, loc)) { o[key] = v; continue; }
    const e = (M.themes[t] && M.themes[t].nouns[n]) || {};
    const why = askWhy(t, n, e, loc, keys, true);
    changed = true;
    if (why) o[key] = { ...v, why };
  }
  return (_askLift[lk] = changed ? o : base);
}
/** the vocab keys of the asking families that refuse by key (lib/picture-name-risk.js nameRisky): ASK_KEYS + the keys whose
 *  every drawing is named otherwise in loc (the dartboard, the award rosette, nl «straaljager», the pelican) */
function askKey(loc, key) {
  const k = String(key || '').toLowerCase();
  if ((ASK_KEYS[loc] || new Set()).has(k)) return true;
  if (k === 'dart') return true;
  if (k === 'rosette') return NAMED_PIC['sports bw/rosette'].locales.includes(loc);
  if (k === 'jet') return loc === 'nl';
  if (k === 'pelican') return true;
  if (k === 'picnic') return true;   // a single drawing, with a wine bottle and glass
  if (k === PT_CLEMENTINE.key) return PT_CLEMENTINE.locales.includes(loc);
  return everyDrawingRefused(loc, k);
}
/** round 6: a key every library drawing of which is named otherwise (or refused where asked) in loc — the generic form of
 *  the hand-kept lines above (fruits/cranberry is not: thanksgivinng/cranberry stays; the finch is: all three drawings) */
const _every = {};
function everyDrawingRefused(loc, k) {
  const _ek = CA().on() ? loc + '|' + CA().ctxKey() : loc;   // (round 10: a passed redraw is not refused in its role)
  const c = _every[_ek] || (_every[_ek] = {});
  if (k in c) return c[k];
  const M = require('../image-cache/resolve.js').manifest();
  let n = 0, refused = 0;
  for (const t of Object.keys(M.themes)) for (const [nn, e] of Object.entries(M.themes[t].nouns)) {
    if (String(e.vocabKey || '').toLowerCase() !== k) continue;
    n++;
    const lift = liftOf(t, nn, loc);
    const ap = lift ? null : ASK_PIC[(t + '/' + nn).toLowerCase()];
    const a7 = askR7(t, nn, loc) && !(lift && !CA().wordWhy(R7D.why[R7D.ask[(t + '/' + nn).toLowerCase()][0]]));
    if (named0(t, nn, loc, k, lift, false) || (ap && ap.locales.includes(loc)) || a7) refused++;
  }
  return (c[k] = n > 0 && refused === n);
}

// ── live fix round 6 (2026-11-30, REVIEW-6-RESULT: the native re-check of round 4) ─────────────────────────────────────
// Every drawing below was opened (contact sheets r6/qA-qD) before its rule was written.
const PLATFORM = require('./platform/index.js');
let _V6 = null;
const vocab6 = () => (_V6 || (_V6 = PLATFORM.vocab()));
let _M6 = null;
const keyOfPic6 = (theme, noun) => {
  if (!_M6) _M6 = require('../image-cache/resolve.js').manifest();
  const t = _M6.themes[theme] || _M6.themes[Object.keys(_M6.themes).find((x) => x.toLowerCase() === String(theme).toLowerCase())];
  const e = t && t.nouns[noun];
  return e ? e.vocabKey : null;
};
// two accepted genders (every article page refuses them, the word printed or not): sv «skateboard» (en / ett, SAOL),
// de «Joghurt» (der / das / die), pt-BR «o alface» beside «a alface». (The reviewer's de Kaugummi, Ketchup, Laptop, Cola,
// Lasso, nl matras, kauwgom, filter, es radio, mar, azúcar, maratón and pt omelete have no drawing in the library.)
DUAL_GENDER.sv.push('skateboard');
DUAL_GENDER.de.push('yogurt');
DUAL_GENDER.pt.push('lettuce');
// two names of two genders, and regional names: refused wherever the child names the picture unnamed (ASK_KEYS: the
// naming pages and the article pages that print no word). sv «suddgummi / sudd», «mandarin / klementin»; es-MX
// «papalote / la cometa», «plátano / banana», «camión» (= the bus), «elote / la mazorca», the beach things with two names
// («el bloqueador / la crema», «el visor / la careta»); it «lo stereo / la radio», «il cocco / la noce di cocco»,
// «gruccia / stampella»; de «Karotte / Möhre / (CH) Rübli», «(AT) Paradeiser», «(AT) Erdapfel»
REGIONAL.sv = ['eraser', 'clementine'];
REGIONAL.es = ['kite', 'banana', 'bus', 'corn', 'sunscreen', 'snorkel'];
REGIONAL.it = REGIONAL.it.concat(['boombox', 'coconut', 'hanger']);
REGIONAL.de = REGIONAL.de.concat(['carrot', 'tomato', 'potato']);
for (const L of ALL) ASK_KEYS[L] = new Set(FRUIT_LOOKALIKE.concat(REGIONAL[L] || []));
// activity names under a thing (a verb under a palette: sv «måla», es «pintar»; «keramik» under a vase, a mass noun;
// «Schach» / «scacchi» under one piece): never counted, never one or many, never on an article page
for (const k of ['painting', 'pottery', 'sewing', 'swimming', 'chess']) ABSTRACT.add(k);
// drawings a child names otherwise (never printed with that word, never asked for)
const SIX = (locales, why) => ({ locales, why });
Object.assign(NAMED_PIC, {
  'fruits/lime': SIX(ALL, 'a green pear-shaped fruit with a stem: a child says pear (päron, Birne, poire …)'),
  'animals bw 2/porcupine': SIX(ALL, 'a hedgehog (a round body, short spines): a child says egel / igelkott / Igel, not porcupine'),
  'zoo animals bw/porcupine': SIX(ALL, 'a hedgehog (a round body, short spines): a child says egel / igelkott / Igel, not porcupine'),
  'animals bw/panda': SIX(ALL, 'a black-and-white bear with no patches: a child says bear (björn, Bär, ours …)'),
  'animals bw 2/panda': SIX(ALL, 'a black-and-white bear with no patches: a child says bear (björn, Bär, ours …)'),
  'zoo animals bw/panda': SIX(ALL, 'a black-and-white bear with no patches: a child says bear (björn, Bär, ours …)'),
  'beach/net': SIX(ALL, 'a dip net with a long handle that reads as a racket (nät, filet, red …)'),
  '4th of july/liberty': SIX(ALL, 'the Statue of Liberty printed «liberty» / «frihet» / «Freiheit» / «vapaus»: a wrong name for what is drawn'),
  'post office/delivery': SIX(ALL, 'a man with a parcel printed «delivery» / «leverans» / «Zustellung» / «toimitus»: a wrong name for what is drawn'),
  'activities/science': SIX(ALL, 'a microscope printed «science» / «vetenskap» / «Wissenschaft» / «tiede»: a wrong name for what is drawn'),
  'travel and holiday bw/camp': SIX(ALL, 'a tent printed «camp» / «läger» / «Lager» / «leiri»: a wrong name for what is drawn'),
  'objects bw/kettle': SIX(ALL, 'a teapot (a lid knob, a spout, no handle over the top) printed with the kettle word'),
  'around the house/kettle': SIX(['de', 'nl', 'sv', 'da', 'no', 'fi'], 'a stovetop kettle printed with the word for an ELECTRIC kettle (Wasserkocher, waterkoker, vattenkokare, elkedel, vannkoker, vedenkeitin): a child says kjele / tekjele / kedel / Kessel'),
  'camping/kettle': SIX(['de', 'nl', 'sv', 'da', 'no', 'fi'], 'a stovetop kettle printed with the word for an ELECTRIC kettle (Wasserkocher, waterkoker, vattenkokare, elkedel, vannkoker, vedenkeitin)'),
  'kitchen tools/kettle': SIX(['de', 'nl', 'sv', 'da', 'no', 'fi'], 'a stovetop kettle printed with the word for an ELECTRIC kettle (Wasserkocher, waterkoker, vattenkokare, elkedel, vannkoker, vedenkeitin)'),
  'kitchen tools/spatula': SIX(['da'], 'a pink silicone spatula printed «paletkniv» (a palette knife): a Danish child says dejskraber or slikkepot'),
  'kitchen tools/mixer': SIX(['sv', 'da', 'fi'], 'a stand mixer printed with the hand-mixer word (elvisp, håndmixer, sähkövatkain): a child says köksmaskin / køkkenmaskine / yleiskone'),
  'home bw/mixer': SIX(['sv', 'da', 'fi'], 'a stand mixer printed with the hand-mixer word (elvisp, håndmixer, sähkövatkain)'),
  'clothing/hoodie': SIX(['sv'], '«huvtröja» is not what a Swedish child says (luvtröja)'),
  'objects bw/hoodie': SIX(['sv'], '«huvtröja» is not what a Swedish child says (luvtröja)'),
  'accessories/goggles': SIX(['es'], '«goggles», an English word that Spanish syllables cannot decode (lentes)'),
  'sports bw/goggles': SIX(['es'], '«goggles», an English word that Spanish syllables cannot decode (lentes de natación)'),
  'kitchen tools/tongs': SIX(['pt'], 'kitchen tongs printed «pinça» (tweezers in Brazil): a child says pegador'),
  'kitchen tools/oven': SIX(['pt'], 'a range with a hob printed «forno»: a Brazilian child says fogão'),
  'home bw/oven': SIX(['pt'], 'a range with a hob printed «forno»: a Brazilian child says fogão'),
  'around the house/oven': SIX(['pt'], 'a range printed «forno»: a Brazilian child says fogão'),
  'sports bw/badminton': SIX(['pt'], 'a shuttlecock printed «badminton»: a Brazilian child calls it a peteca, another game'),
  'birds 2/finch': SIX(ALL, 'a yellow bird with brown wings: a child says canary (Kanarienvogel, kanariefågel …), not finch'),
  'forest creatures/finch': SIX(ALL, 'a yellow bird with brown wings: a child says canary, not finch'),
  'pets/finch': SIX(ALL, 'a yellow bird with brown wings: a child says canary, not finch'),
  'clothing/uniform': SIX(ALL, 'a short-sleeved shirt with pockets and epaulettes: a child says shirt (het overhemd, Hemd …), not uniform'),
  'toys/chess': SIX(['it'], 'one chess piece printed «scacchi»: a child says il re or la pedina'),
  'activities/chess': SIX(['it'], 'one chess piece printed «scacchi»: a child says il re or la pedina'),
  'fruits/cranberry': SIX(ALL, 'one big red fruit with a leaf: a child says apple or cherry (oxicoco, tranbär … are unknown)'),
  'things that fly/duck': SIX(['da'], 'a yellow duckling printed «and»: a Danish child says ælling'),
  'post office/stamp': SIX(['de', 'fr', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'], 'a POSTAGE stamp printed with the rubber-stamp word (Stempel, tampon, carimbo, timbro, stämpel, leima): a child says Briefmarke, timbre, selo, francobollo, postzegel, frimärke, frimærke, frimerke, postimerkki'),
});
NAMED_PIC['sports bw/rosette'] = { locales: NAMED_PIC['sports bw/rosette'].locales.concat(['en']), why: NAMED_PIC['sports bw/rosette'].why + '; an American child calls it a ribbon' };
// drawings refused only where the child NAMES the picture unnamed (asking pages; a printed word is right): pt «pote de mel»
// (a fifth P word on a P page), the jar («pote» or «vidro»), the beach boat (a small ship: «navio» as often as «barco»)
const ASK_PIC = {
  'breakfast/honey': { locales: ['pt'], why: 'a honey jar: a Brazilian child says «pote de mel» (P) as often as mel' },
  'kitchen tools/jar': { locales: ['pt'], why: 'an empty jar: «pote» or «vidro»' },
  'beach/boat': { locales: ['pt'], why: 'a small ship with a cabin: «navio» as often as «barco»' },
  'weather/thunderstorm': { locales: ['fr'], why: 'a dark cloud with a lightning bolt: a French child says «nuage» or «éclair» as often as «orage»' },
};
// article pages: a bunch on a singular page (every article page); a range where «ovn / ugn» and «komfur / spis» differ in
// gender (every article page — the reviewer's da «en ovn» under «et komfur»); and, where no word is printed, a drawing a
// child names with a word of another gender (the curtains drawn in a window: «ett fönster»; the black-and-white
// pomegranate outline: an orange or an apple) or, es-MX, the beach chair («la silla» / «el camastro»)
const ARTICLE_PIC = {
  'activities/basketball': { locales: ['fi', 'da'], named: true },   // (2026-12-25) a boy who plays: three of him are not «koripallot»
  '4th of july/balloon': { always: true, why: 'three balloons on a singular-article page' },
  'valentine bw/balloon': { always: true, why: 'two balloons on a singular-article page' },
  'valentine bw 2/balloon': { always: true, why: 'two balloons on a singular-article page' },
  'easter bw 2/balloon': { always: true, why: 'three balloons on a singular-article page' },
  'kitchen tools/oven': { alt: ['stove'], named: true, why: 'a range: the oven word and the stove word take two genders (da en ovn / et komfur …)' },
  'home bw/oven': { alt: ['stove'], named: true, why: 'a range: the oven word and the stove word take two genders' },
  'around the house/oven': { alt: ['stove'], named: true, why: 'a range: the oven word and the stove word take two genders' },
  'household bw/curtain': { alt: ['window'], why: 'curtains drawn in a window: a child says the window word (ett fönster)' },
  'fruits bw/pomegranate': { alt: ['orange', 'apple'], why: 'a round outline with a crown: an orange or an apple to a child' },
  'beach/chair': { locales: ['es'], why: 'a deck chair: la silla or el camastro' },
};
const BUNCH = new Set(Object.keys(ARTICLE_PIC).filter((k) => ARTICLE_PIC[k].always));
/** true when an article page refuses the drawing theme/noun in loc (named: the page prints the word) */
function articlePic(theme, noun, loc, named, level) {
  // (level: the page's article level — 3 = the it il / lo / la / l' pages; a D entry is refused there only)
  // round 7: my per-language judgments — A (a pair, a bunch, a mass noun) on every article page, U where no word is printed
  // (round 10: a redraw whose native read passed on article pages in loc keeps only the round-7 reasons about the WORD — a mass
  //  noun, a pair noun, a word a child does not know; every ARTICLE_PIC reason is about the drawing)
  const lift = liftOf(theme, noun, loc, 'article page');
  const a7 = (R7D.article[loc] || {})[(String(theme) + '/' + String(noun)).toLowerCase()];
  if (a7 && !(a7[0] === 'S' && shouldOff()) && (a7[0] === 'A' || (!named && (a7[0] !== 'D' || level === 3))) && !(lift && !String(a7).split('|')[1].split(',').filter(Boolean).some((i) => CA().wordWhy(R7D.why[+i])))) return true;
  const e = lift ? null : ARTICLE_PIC[(String(theme) + '/' + String(noun)).toLowerCase()];
  if (!e) return false;
  if (e.always) return true;
  if (named && !e.named) return false;
  if (e.locales) return e.locales.includes(loc);
  const V = vocab6(), k = keyOfPic6(theme, noun);
  const g = k && V[k] && V[k][loc] && V[k][loc][2];
  if (!g) return false;
  return e.alt.some((a) => { const ga = V[a] && V[a][loc] && V[a][loc][2]; return !!ga && ga !== g; });
}
/** a drawing that shows several of its thing (never on a one-or-many card) */
// (round 10: a redraw whose native read passed in the page's language and role shows one thing — lib/colour-art.js)
const bunchPic = (theme, noun) => { const k = (String(theme) + '/' + String(noun)).toLowerCase(); return (BUNCH.has(k) || R7D.bunch.includes(k)) && !liftOf(theme, noun); };
// look-alikes never two on one sheet: the goldfish drawn twice (pets/fish is the goldfish again), the yellow parrot drawn
// twice (the macaw), the toucan and the hornbill, three motor boats (a ship, a boat, a yacht), the gerbil and the mouse
SHEET_GROUPS.push(
  { id: 'goldfish', keys: ['goldfish', 'fish'], locales: null },
  { id: 'parrot', keys: ['parrot', 'macaw'], locales: null },
  { id: 'toucan', keys: ['toucan', 'hornbill'], locales: null },
  { id: 'boat', keys: ['boat', 'ship', 'yacht'], locales: null },
  { id: 'mouse', keys: ['mouse', 'gerbil'], locales: null },
  // (opened 2026-12-01 while reading the round-6 sheets: every «duck» drawing is a yellow duckling, beside the duckling and the
  // chick — three yellow chicks under three words on one card sheet; the chicken and the hen are one drawing twice)
  { id: 'chick', keys: ['duck', 'duckling', 'chick'], locales: null },
  { id: 'hen', keys: ['chicken', 'hen'], locales: null },
);
// borrowing on article pages (ruling 4): only from the page's own kind, colour from colour, black-and-white from
// black-and-white. A theme of no kind (a holiday, a season, the beach, activities …) borrows nothing.
const KIND_THEMES = {
  animals: ['animals', 'farm animals', 'birds', 'birds 2', 'forest creatures', 'insects and bugs', 'ocean life', 'pets', 'reptiles and amphibians', 'zoo animals', 'dinosaurs',
    'animals bw', 'animals bw 2', 'animals bw 3', 'animals bw 4', 'animals bw 5', 'farm animals bw', 'zoo animals bw', 'sea life bw', 'sea life bw 2', 'birds bw', 'birds bw 2', 'bugs bw', 'dinosaurs bw',
    'farm friends bw', 'forest friends bw', 'ocean friends bw', 'pets bw', 'polar friends bw', 'safari friends bw'],
  fruit: ['fruits', 'fruits bw'],
  food: ['at the supermarket', 'bakery', 'breakfast', 'desserts and sweets', 'vegetables', 'vegetables bw', 'vegetables bw 2', 'food bw', 'food bw 2', 'food bw 3', 'dessert bw', 'yummy food bw'],
  music: ['music', 'music bw'],
  clothing: ['clothing', 'accessories', 'apparel bw'],
  home: ['around the house', 'furniture', 'kitchen tools', 'household bw', 'home bw', 'home bw 2', 'kitchen bw', 'furniture bw', 'home friends bw'],
  vehicles: ['vehicles', 'vehicles bw', 'vehicles bw 2', 'vehicles bw 3', 'things that go bw'],
  school: ['classroom', 'classroom bw', 'classroom bw 2', 'education bw', 'school friends bw'],
  toys: ['toys', 'toys bw', 'toys bw 2', 'toys and play bw'],
  sports: ['sports bw', 'sports bw 2', 'sports and play bw'],
  // a holiday or a place with its own sibling sets: the same subject drawn again (Christmas from Christmas …)
  christmas: ['christmas', 'christmas bw', 'christmas bw 2'],
  easter: ['easter', 'easter bw', 'easter bw 2'],
  valentine: ['valentine bw', 'valentine bw 2'],
  beach: ['beach', 'beach bw', 'beach bw 2'],
  space: ['space', 'space bw', 'space friends bw'],
};
// the themes a kind borrows FROM (a food page takes food from the food themes, fruit and vegetables included; never from the
// supermarket theme, which also holds bags, shampoo and toothbrushes), and the things of a theme that are not of its kind
const KIND_SOURCES = { food: KIND_THEMES.food.filter((t) => t !== 'at the supermarket').concat(KIND_THEMES.fruit) };
const NOT_OF_KIND = { animals: ['coral', 'seaweed'], food: ['glass'], clothing: ['umbrella', 'wand', 'whistle'], school: ['teacher', 'student', 'librarian'], toys: ['girl', 'baby'] };
const kindOf = (theme) => { const t = String(theme).toLowerCase(); return Object.keys(KIND_THEMES).find((k) => KIND_THEMES[k].includes(t)) || null; };
/** the library themes (their own spelling) an article page on `theme` may borrow from: its kind's sources; none without a kind */
function borrowThemes(theme, allThemes) {
  const k = kindOf(theme);
  if (!k) return [];
  const src = new Set(KIND_SOURCES[k] || KIND_THEMES[k]);
  return allThemes.filter((t) => src.has(t.toLowerCase()));
}
/** may an article page on `theme` borrow a noun of this vocab key (the things of a kind's themes that are not of the kind) */
const borrowOk = (theme, vocabKey) => { const k = kindOf(theme); const v = String(vocabKey).toLowerCase(); return !!k && !(NOT_OF_KIND[k] || []).includes(v) && (!KIND_ONLY[k] || KIND_ONLY[k].includes(v)); };   // (round 7: KIND_ONLY)

// ── live fix round 7 (2026-12-01, REVIEW-7-RESULT: the native re-check of round 6) ─────────────────────────────────────
// Every drawing below was opened (r7/q-review.png, r7/gsheet.png, the 2,084 drawings of r7/vis-1..14.png) before its rule was
// written; the per-language judgments live in lib/picture-rules-r7-data.js (article pages, naming pages, the bunches).
const SEVEN = (locales, why, should) => ({ locales, why, ...(should ? { should: true } : {}) });   // should: the coordinator's SHOULD class
const NOT = (...ls) => ALL.filter((l) => !ls.includes(l));
Object.assign(NAMED_PIC, {
  // one giant berry that reads as a plum (REVIEW-7 #10, #30, #33): never printed «blueberry», never asked
  'fruits/blueberry': SEVEN(ALL, 'one giant blue berry: a child says plum (prugna, plommon, Pflaume …), not blueberry'),
  'breakfast/blueberry': SEVEN(ALL, 'one giant blue berry: a child says plum, not blueberry'),
  'at the supermarket/blueberry': SEVEN(ALL, 'one giant blue berry: a child says plum, not blueberry'),
  // a heart with wings printed or asked as «angel» (REVIEW-7 #6); the Easter egg with wings the same
  'valentine bw/angel': SEVEN(ALL, 'a heart with wings: a child says heart (hjärta, Herz, cœur …), not angel'),
  'easter bw 2/angel': SEVEN(ALL, 'an egg with wings: a child says egg, not angel'),
  // a TREE under the fruit's word (r7 contact sheets): a child says tree
  'tree/apple': SEVEN(ALL, 'an apple tree under the word for the fruit'), 'tree/banana': SEVEN(ALL, 'a banana palm under the word for the fruit'),
  'tree/cherry': SEVEN(ALL, 'a cherry tree under the word for the fruit'), 'tree/coconut': SEVEN(ALL, 'a coconut palm under the word for the fruit'),
  'tree/lemon': SEVEN(ALL, 'a lemon tree under the word for the fruit'), 'tree/pear': SEVEN(ALL, 'a pear tree under the word for the fruit'),
  // a football HELMET printed «football» (r7/gsheet.png)
  'sports bw/football': SEVEN(ALL, 'a football helmet printed with the word for the ball or the game: a child says helmet'),
  // the American football elsewhere than the US: the game is unknown, its name is long (Football américain, Amerikansk fotboll …)
  'activities/football': SEVEN(NOT('en'), 'an American football printed «Football américain» / «Amerikansk fotboll»: a game a child here does not know', true),
  'sports bw 2/football': SEVEN(NOT('en'), 'an American football printed «Football américain» / «Amerikansk fotboll»: a game a child here does not know', true),
  // a ball printed with the name of the GAME (REVIEW-7 #39 it «calcio» → «pallone»): en «soccer», fr «football», es «fútbol»,
  // pt «futebol», it «calcio» (de Fußball, nl voetbal, sv fotboll … name the ball too); basketball and volleyball the same in
  // fr «basket», es «básquetbol», pt «basquete», it «pallacanestro» / «pallavolo», es «voleibol», pt «vôlei»
  'activities/soccer': SEVEN(['en', 'fr', 'es', 'pt', 'it'], 'a ball printed with the name of the game (soccer, football, fútbol, futebol, calcio): a child says ball'),
  'sports bw/soccer': SEVEN(['en', 'fr', 'es', 'pt', 'it'], 'a ball printed with the name of the game: a child says ball'),
  'activities/basketball': SEVEN(['fr', 'es', 'pt', 'it'], 'a ball printed with the name of the game (básquetbol, basquete, pallacanestro): a child says ball'),
  'sports bw/basketball': SEVEN(['fr', 'es', 'pt', 'it'], 'a ball printed with the name of the game: a child says ball'),
  'sports bw 2/basketball': SEVEN(['fr', 'es', 'pt', 'it'], 'a ball printed with the name of the game: a child says ball'),
  'sports bw/volleyball': SEVEN(['fr', 'es', 'pt', 'it'], 'a ball printed with the name of the game (voleibol, vôlei, pallavolo): a child says ball'),
  'sports bw 2/volleyball': SEVEN(['fr', 'es', 'pt', 'it'], 'a ball printed with the name of the game: a child says ball'),
  // es-MX: a Vespa is «motoneta» (REVIEW-7 #38); the library's «scooter» word is the kick scooter
  'vehicles/scooter': SEVEN(['es'], 'a Vespa printed «scooter»: a Mexican child says motoneta (REVIEW-7 should, es-MX)', true), 'toys/scooter': SEVEN(['es'], 'a Vespa printed «scooter»: a Mexican child says motoneta (REVIEW-7 should, es-MX)', true),
  'vehicles bw/scooter': SEVEN(['es'], 'a Vespa printed «scooter»: a Mexican child says motoneta (REVIEW-7 should, es-MX)', true), 'sports bw/scooter': SEVEN(['es'], 'a Vespa printed «scooter»: a Mexican child says motoneta (REVIEW-7 should, es-MX)', true),
  // the cardinal: a bird unknown in Europe (REVIEW-7 #32 sv «kardinal» → domherre / rödhake); known in the Americas
  'birds 2/cardinal': SEVEN(['de', 'fr', 'it', 'nl', 'sv', 'da', 'no', 'fi'], 'a cardinal: a bird a European child does not know', true),
  'forest creatures/cardinal': SEVEN(['de', 'fr', 'it', 'nl', 'sv', 'da', 'no', 'fi'], 'a cardinal: a bird a European child does not know', true),
  // sv: «jumpsuit», «snödräkt», «sweatshirt» are not a Swedish child's words (REVIEW-7 #24, #28: overall, tröja); da «sweatshirt» (#35)
  'clothing/jumpsuit': SEVEN(['sv'], 'dungarees printed «jumpsuit»: a Swedish child says hängselbyxor (plural) or overall'),
  'clothing/snowsuit': SEVEN(['sv'], '«snödräkt»: a Swedish child says overall', true),
  'clothing/sweatshirt': SEVEN(['sv', 'da'], '«sweatshirt»: a Swedish child says tröja, a Danish child trøje', true),
  'apparel bw/sweatshirt': SEVEN(['sv', 'da'], '«sweatshirt»: a Swedish child says tröja, a Danish child trøje', true),
});
// two accepted genders: de «das / der Croissant» (REVIEW-7 #15)
DUAL_GENDER.de.push('croissant');
// look-alikes never two on one sheet (r7 contact sheets, CLASH; REVIEW-7 #19 the toucan and the hornbill on an ARTICLE page,
// #30/#34 the round orange fruits on every card sheet, #31 «brev» and «kuvert», #35 the two tops, #24 the overalls, #43 the sofas)
SHEET_GROUPS.push(
  { id: 'roundorange', keys: ['orange', 'clementine', 'peach', 'apricot', 'nectarine', 'persimmon', 'mango', 'grapefruit'], locales: null },
  { id: 'envelope', keys: ['envelope', 'letter'], locales: null },
  { id: 'top', keys: ['sweater', 'sweatshirt', 'hoodie'], locales: null },
  { id: 'overall', keys: ['snowsuit', 'jumpsuit', 'overalls'], locales: null },
  { id: 'sofa', keys: ['sofa', 'couch'], locales: null },
  { id: 'swan', keys: ['swan', 'goose'], locales: null },
  { id: 'antelope', keys: ['antelope', 'gazelle'], locales: null },
  { id: 'bag', keys: ['handbag', 'purse'], locales: null },
  { id: 'beewasp', keys: ['bee', 'wasp'], locales: null },
  { id: 'bigcat', keys: ['leopard', 'jaguar', 'cheetah'], locales: null },
  { id: 'canoe', keys: ['canoe', 'kayak'], locales: null },
  { id: 'cook', keys: ['chef', 'cook', 'baker'], locales: null },
  { id: 'crawler', keys: ['caterpillar', 'centipede', 'millipede'], locales: null },
  { id: 'crown', keys: ['crown', 'tiara'], locales: null },
  { id: 'digger', keys: ['excavator', 'bulldozer'], locales: null },
  { id: 'fridge', keys: ['fridge', 'refrigerator'], locales: null },
  { id: 'frog', keys: ['frog', 'toad'], locales: null },
  { id: 'jug', keys: ['jug', 'pitcher'], locales: null },
  { id: 'lizard', keys: ['lizard', 'gecko', 'iguana', 'chameleon', 'salamander'], locales: null },
  { id: 'longleg', keys: ['stork', 'crane', 'heron'], locales: null },
  { id: 'muffin', keys: ['muffin', 'cupcake'], locales: null },
  { id: 'octo', keys: ['octopus', 'squid'], locales: null },
  { id: 'pigeon', keys: ['dove', 'pigeon'], locales: null },
  { id: 'pillow', keys: ['pillow', 'cushion'], locales: null },
  { id: 'ringbread', keys: ['donut', 'doughnut', 'bagel'], locales: null },
  { id: 'shoe', keys: ['shoe', 'sneaker'], locales: null },
  { id: 'shovel', keys: ['shovel', 'spade'], locales: null },
  { id: 'sled', keys: ['sled', 'sleigh'], locales: null },
  { id: 'turtle', keys: ['turtle', 'tortoise'], locales: null },
  { id: 'umbrella', keys: ['umbrella', 'parasol'], locales: null },
);
SHEET_GROUPS.find((g) => g.id === 'mouse').keys.push('hamster');
// borrowing (REVIEW-7 #19, #29, #40: a butterfly and a ray on the birds page, a donkey on the dinosaurs page, an apron, a fence
// and a window on the furniture page, a parsnip on the sweets page, an onion on the bakery page, shampoo on kitchen tools, a
// cactus among the toys): the page's OWN kind, narrower — birds from birds, dinosaurs from dinosaurs, the sea from the sea, the
// farm from the farm …; a general animals page from every animal theme; sweets and bakery from sweets and bakery only (the
// sweet and baked things of the black-and-white food sets too, never their pizza or soup); breakfast from breakfast, bakery and
// fruit; fruit and vegetables apart; furniture and kitchen from their own; the house from the house, furniture and kitchen
const ANIMAL_THEMES = KIND_THEMES.animals.slice();
const FOOD_BW = ['food bw', 'food bw 2', 'food bw 3', 'yummy food bw'];
delete KIND_THEMES.animals; delete KIND_THEMES.food; delete KIND_THEMES.fruit; delete KIND_THEMES.home;
Object.assign(KIND_THEMES, {
  birds: ['birds', 'birds 2', 'birds bw', 'birds bw 2'],
  dinosaurs: ['dinosaurs', 'dinosaurs bw'],
  sea: ['ocean life', 'sea life bw', 'sea life bw 2', 'ocean friends bw'],
  bugs: ['insects and bugs', 'bugs bw'],
  reptiles: ['reptiles and amphibians'],
  farm: ['farm animals', 'farm animals bw', 'farm friends bw'],
  pets: ['pets', 'pets bw'],
  zoo: ['zoo animals', 'zoo animals bw', 'safari friends bw', 'polar friends bw'],
  forest: ['forest creatures', 'forest friends bw'],
  animals: ['animals', 'animals bw', 'animals bw 2', 'animals bw 3', 'animals bw 4', 'animals bw 5'],
  fruit: ['fruits', 'fruits bw'],
  vegetables: ['vegetables', 'vegetables bw', 'vegetables bw 2'],
  sweets: ['desserts and sweets', 'dessert bw'],
  bakery: ['bakery'],
  breakfast: ['breakfast'],
  food: FOOD_BW.slice(),
  furniture: ['furniture', 'furniture bw'],
  kitchen: ['kitchen tools', 'kitchen bw'],
  home: ['around the house', 'household bw', 'home bw', 'home bw 2', 'home friends bw'],
});
for (const k of Object.keys(KIND_SOURCES)) delete KIND_SOURCES[k];
Object.assign(KIND_SOURCES, {
  animals: ANIMAL_THEMES,
  sweets: ['desserts and sweets', 'dessert bw', 'bakery'].concat(FOOD_BW),
  bakery: ['bakery', 'desserts and sweets', 'dessert bw'].concat(FOOD_BW),
  breakfast: ['breakfast', 'bakery', 'fruits'],
  food: FOOD_BW.concat(['fruits bw', 'vegetables bw', 'vegetables bw 2', 'dessert bw']),
  home: ['around the house', 'household bw', 'home bw', 'home bw 2', 'home friends bw', 'furniture', 'furniture bw', 'kitchen tools', 'kitchen bw'],
});
// the only things a sweets or a bakery page takes from another set (vocab keys)
const SWEET_KEYS = ['biscuit', 'brownie', 'cake', 'candy', 'cheesecake', 'chocolate', 'cookie', 'cupcake', 'donut', 'doughnut', 'eclair', 'ice-cream',
  'lollipop', 'macaron', 'milkshake', 'muffin', 'pancake', 'pie', 'popsicle', 'pudding', 'sundae', 'tart', 'waffle'];
const KIND_ONLY = { sweets: SWEET_KEYS, bakery: SWEET_KEYS.concat(['bagel', 'baguette', 'bread', 'bun', 'croissant', 'pretzel', 'toast']) };
delete NOT_OF_KIND.food;
Object.assign(NOT_OF_KIND, { sea: ['coral', 'seaweed'], food: ['glass'], breakfast: ['glass'], toys: NOT_OF_KIND.toys.concat(['cactus']) });

// ── REVIEW-8 (2026-12-01, the native read of the pool sheets; r7/review8-rules.js): every must in its language, its class in every
// language. The per-language refusals are in lib/picture-rules-r7-data.js; here the drawings named otherwise everywhere, the two-
// gender words, and the look-alike groups the reviewer listed (one of each per sheet, naming and article pages included).
Object.assign(NAMED_PIC, {
  'around the house/glass': SEVEN(ALL, 'REVIEW-8: a WINE glass with red wine (retired from the sound pages since round 2): never on a sheet for six-year-olds'),
  'farm animals bw/antelope': SEVEN(ALL, 'REVIEW-8: the antelope retired in round 3: still in the article pools (es, fi)'),
  'valentine bw 2/diamond': SEVEN(ALL, 'REVIEW-8: a ring with a diamond printed «diamond» / «rhombus» / «romb»: a child says ring'),
  'beach bw 2/cocktail': SEVEN(ALL, 'REVIEW-8: a cocktail glass with an umbrella: not a children\'s drink or word'),
  'miscellaneous/orchard': SEVEN(ALL, 'REVIEW-8: ONE apple tree printed «orchard»: a child says tree'),
  'clothing/jumpsuit': SEVEN(ALL.filter((l) => l !== 'pt' && l !== 'fi'), 'REVIEW-8: dungarees printed «jumpsuit» (en: overalls, it: salopette, sv: hängselbyxor)'),
  'toys bw 2/guitar': SEVEN(['pt'], 'pt-BR: an electric guitar is «a guitarra»; «o violão» (the printed word) is the acoustic one'),
  'toys bw/guitar': SEVEN(['pt'], 'pt-BR: an electric guitar is «a guitarra»; «o violão» (the printed word) is the acoustic one'),
  'objects bw/guitar': SEVEN(['pt'], 'pt-BR: an electric guitar is «a guitarra»; «o violão» (the printed word) is the acoustic one'),
});
if (!DUAL_GENDER.es.includes('macaw')) DUAL_GENDER.es.push('macaw');   // es-MX «la guacamaya» beside «el guacamayo»
if (!DUAL_GENDER.de.includes('sock')) DUAL_GENDER.de.push('sock');   // de «der Socken» (south, AT, CH) beside «die Socke»
for (const keys of [["chick","duckling","duck"],["chicken","hen"],["pot","saucepan","pan"],["cup","mug"],["jug","pitcher"],["couch","sofa"],["fridge","refrigerator"],["clock","alarm-clock"],["carpet","rug"],["cushion","pillow"],["kettle","teapot"],["envelope","letter"],["shovel","spade"],["cheetah","jaguar","leopard"],["gerbil","hamster","mouse"],["gecko","lizard","iguana"],["tortoise","turtle"],["goldfish","fish","clownfish"],["eagle","hawk","falcon"],["macaw","parrot"],["moose","reindeer","deer"],["wasp","bee"],["slug","snail"],["frog","toad"],["orca","dolphin"],["octopus","squid"],["hamburger","cheeseburger"],["bagel","donut","doughnut"],["muffin","cupcake"],["pie","tart","cheesecake"],["oatmeal","porridge"],["hoodie","sweatshirt","sweater"],["pants","trousers","jeans","sweatpants"],["sled","sleigh"],["bonfire","campfire"],["bulldozer","excavator","loader"],["ship","boat","ferry","yacht"]]) {
  const g = SHEET_GROUPS.find((x) => !x.locales && !x.pairWith && x.keys.some((k) => keys.includes(k)));
  if (g) { for (const k of keys) if (!g.keys.includes(k)) g.keys.push(k); } else SHEET_GROUPS.push({ id: 'r8-' + keys[0], keys: keys.slice(), locales: null });
}
// (round 10b, the coordinator's ruling 4) the sled / sleigh look-alike is about the WORDS: only where ONE word names both drawings
// (de Schlitten, es trineo, it slitta, pt trenó, nl slee) may a sheet carry just one of them; where each has its own right word
// (sv kälke / släde, da kælk / slæde, no kjelke / slede, fi kelkka / reki, en sled / sleigh, fr luge / traîneau) both may stand
// (qa/verify-livefix-r10.js C59 recomputes these languages from the vocabulary)
SHEET_GROUPS.find((g) => g.id === 'sled').locales = ['de', 'es', 'it', 'pt', 'nl'];

// ── REVIEW-9 (2026-12-01, round 8: the native re-check of round 7; r8/review9-rules.js): every must class in all 11 languages (the
// per-language refusals and their other names are in lib/picture-rules-r7-data.js); here the drawings named otherwise wherever printed
// or asked — the abstract words under a picture (a season, a holiday, an event), the bow printed «barrette», the earmuffs drawn as
// headphones … —, the look-alike groups, the SHOULD groups, and the category word beside its members.
Object.assign(NAMED_PIC, {
  'miscellaneous/autumn': SEVEN(ALL, 'REVIEW-9: an autumn tree printed «autumn» / «höst»: a child says tree (it came back in place of the refused orchard)'),
  'thanksgivinng/autumn': SEVEN(ALL, 'REVIEW-9: a maple leaf printed «autumn»: a child says leaf'),
  'travel and holiday bw/camp': SEVEN(ALL, 'REVIEW-9: a tent printed «camp»: a child says tent'),
  'activities/camping': SEVEN(ALL, 'REVIEW-9: a tent printed «camping»: a child says tent'),
  'christmas bw/christmas': SEVEN(ALL, 'REVIEW-9: a Christmas tree printed «Christmas» / «jul»: a child says tree'),
  'weather/cold': SEVEN(ALL, 'REVIEW-9: a penguin in a scarf printed «cold»: a child says penguin'),
  'post office/delivery': SEVEN(ALL, 'REVIEW-9: a delivery man with a box printed «delivery»: a child says postman'),
  'easter bw/easter': SEVEN(ALL, 'REVIEW-9: a bunny with eggs printed «Easter» / «påsk»: a child says rabbit'),
  'miscellaneous/halloween': SEVEN(ALL, 'REVIEW-9: a jack-o\'-lantern printed «Halloween»: a child says pumpkin'),
  'thanksgivinng/harvest': SEVEN(ALL, 'REVIEW-9: a sheaf of wheat printed «harvest»: a child says wheat'),
  'weather/hot': SEVEN(ALL, 'REVIEW-9: a sun printed «hot»: a child says sun'),
  '4th of july/liberty': SEVEN(ALL, 'REVIEW-9: the Statue of Liberty printed «liberty» / «Freiheit»: a child says statue'),
  'activities/science': SEVEN(ALL, 'REVIEW-9: a microscope printed «science»: a child says microscope'),
  'accessories/barrette': SEVEN(ALL, 'REVIEW-9: a red bow printed «barrette» / «hårspänne»: a hair clip is not a bow (REVIEW-9 #36)'),
  'accessories/earmuffs': SEVEN(ALL, 'REVIEW-9: earmuffs drawn as headphones (REVIEW-9 #41: «kuulokkeet»)'),
  'winter/earmuffs': SEVEN(ALL, 'REVIEW-9: earmuffs drawn as headphones (REVIEW-9 #41: «kuulokkeet»)'),
  'fruits bw/apricot': SEVEN(ALL, 'REVIEW-9: the black-and-white apricot is the round outline of an apple with a leaf (REVIEW-9 #39)'),
  'tree/cherry': SEVEN(ALL, 'REVIEW-9: a blossoming tree printed «cherry»: a child says tree'),
  'fruits/cherry': SEVEN(ALL, 'REVIEW-9: a cherry drawn as one big round fruit with a leaf: a child says apple, also under the word'),
  'at the supermarket/cherry': SEVEN(ALL, 'REVIEW-9: a cherry drawn as one big round fruit with a leaf: a child says apple, also under the word'),
  'camping/cabin': SEVEN(ALL, 'REVIEW-9: a holiday cottage drawn as an ordinary house: a child says house, also under the word'),
  'winter/cabin': SEVEN(ALL, 'REVIEW-9: a holiday cottage drawn as an ordinary house: a child says house, also under the word'),
  'camping/rope': SEVEN(ALL, 'REVIEW-9: the rope reads as a plunger or a ladle, also under the word'),
  'around the house/heater': SEVEN(['sv'], 'REVIEW-9: sv «värmare» is not what a Swedish child calls an oil radiator: «element» (REVIEW-9 #35)'),
  'post office/truck': SEVEN(['sv'], 'REVIEW-9: sv «lastbil» printed under a post van: «postbil» (REVIEW-9 #52)', true),
  'at the supermarket/butter': SEVEN(ALL, 'REVIEW-10: a yellow block with holes: cheese'),
  'breakfast/butter': SEVEN(ALL, 'REVIEW-10: a yellow block with holes: cheese'),
  'bakery/eclair': SEVEN(ALL, 'REVIEW-10: a bun with a red line: a hot dog'),
  'birds 2/magpie': SEVEN(ALL, 'REVIEW-10: a black bird with an orange breast: not a magpie'),
  'birds 2/sparrow': SEVEN(ALL, 'REVIEW-10: a black, white and orange bird: a swallow'),
  'accessories/ribbon': SEVEN(ALL, 'REVIEW-10: a bow, not a ribbon'),
  'weather/puddle': SEVEN(ALL, 'REVIEW-10: water with a grass rim: a pond'),
  'spring/puddle': SEVEN(ALL, 'REVIEW-10: water with a grass rim: a pond'),
  'accessories/badge': SEVEN(ALL, 'REVIEW-10: a medal rosette, not a badge'),
  'around the house/curtains': SEVEN(ALL, 'REVIEW-10: a window with curtains: a window'),
  'zoo animals/otter': SEVEN(ALL, 'REVIEW-10: an upright animal: a meerkat'),
  'zoo animals/armadillo': SEVEN(ALL, 'REVIEW-10: a striped rat-like animal: not an armadillo'),
  'fruits/fig': SEVEN(ALL, 'REVIEW-10: reads as an onion or a plum'),
  'around the house/rug': SEVEN(ALL, 'REVIEW-10: a framed square with dots: a picture'),
  'classroom/eraser': SEVEN(ALL, 'REVIEW-10: a red-and-navy block: not an eraser'),
  'music/trombone': SEVEN(ALL, 'REVIEW-10: reads as a trumpet'),
  'accessories/cape': SEVEN(ALL, 'REVIEW-10: a purple garment with a collar and buttons: a coat'),
  'food bw 2/sausage': SEVEN(ALL, 'REVIEW-10: a chain of beads: a necklace or a caterpillar'),
  'accessories/purse': SEVEN(['de','fr','es','pt','it','nl','sv','fi'], 'REVIEW-10: a handbag under a coin-purse word (Geldbörse, porte-monnaie, monedero, portemonnee, portmonnä, kukkaro …)'),
  'at the supermarket/pretzels': SEVEN(['en','sv'], 'REVIEW-10: a plural word under one pretzel', true),
  'easter bw/cookie': SEVEN(['en','fr','es','sv','da','no'], 'REVIEW-10: the B&W cookie reads as a pizza', true),
  'things that fly/pegasus': SEVEN(['de'], 'REVIEW-10: a child says «Einhorn»', true),
  'breakfast/pancake': SEVEN(['fr'], 'REVIEW-10: a thick pancake is not a «crêpe»', true),
  'birds 2/quail': SEVEN(['fr'], 'REVIEW-10: unknown to a child', true),
  'pets/gerbil': SEVEN(['fr'], 'REVIEW-10: reads as a hamster', true),
  'weather/mittens': SEVEN(['es'], 'REVIEW-10: Mexican children say «guantes»', true),
  'vehicles/boat': SEVEN(['es'], 'REVIEW-10: a ship: «barco»', true),
  'pets/cockatiel': SEVEN(['es','it','fi'], 'REVIEW-10: unknown to a child', true),
  'camping/firefly': SEVEN(['es'], 'REVIEW-10: reads as a fly', true),
  'toys bw 2/ufo': SEVEN(['pt'], 'REVIEW-10: Brazilian children say «disco voador»', true),
  'bakery/toast': SEVEN(['pt'], 'REVIEW-10: a plain bread slice', true),
  'at the supermarket/can': SEVEN(['it'], 'REVIEW-10: a soup tin is «barattolo»', true),
  'camping/rock': SEVEN(['it'], 'REVIEW-10: one stone: «sasso»', true),
  'accessories/headband': SEVEN(['nl'], 'REVIEW-10: «haarband» / «diadeem»', true),
  'at the supermarket/sauce': SEVEN(['sv'], 'REVIEW-10: a ketchup bottle: «ketchup»', true),
  'beach bw 2/umbrella': SEVEN(['sv'], 'REVIEW-10: a beach umbrella is «parasoll»', true),
  'clothing/jeans': SEVEN(['sv'], 'REVIEW-10: knee-length: «jeansshorts»', true),
  'vehicles/subway': SEVEN(['sv'], 'REVIEW-10: an overground train: «tåg»', true),
  'fruits/persimmon': SEVEN(['sv'], 'REVIEW-10: reads as a tomato; unknown to a child', true),
  'valentine bw/card': SEVEN(['sv'], 'REVIEW-10: an envelope, the same drawing as valentine bw 2/letter', true),
  'kitchen tools/jar': SEVEN(['da'], 'REVIEW-10: a glass jar: «glas»', true),
  'at the supermarket/water': SEVEN(['it'], 'REVIEW-10: a water bottle; the object is «bottiglia» («Acqua»)', true),
  'christmas/bell': SEVEN(['nl'], 'REVIEW-10: a church bell is «klok»; «bel» is a doorbell or bike bell («Bel»)', true),
  'zoo animals/antelope': SEVEN(ALL, 'REVIEW-13: the antelope drawing reads as a deer / fawn (it «cerbiatto»): retired in every language, printed or asked'),
  'animals/antelope': SEVEN(ALL, 'REVIEW-13: the antelope drawing reads as a deer / fawn (it «cerbiatto»): retired in every language, printed or asked'),
  'spring/garden': SEVEN(['fr'], 'REVIEW-13: a flower bed reads as «fleurs»', true),
  'bakery/tart': SEVEN(['en'], 'REVIEW-13: a slice that reads as cake / pie', true),
  'sports bw/badminton': SEVEN(['sv'], 'REVIEW-13: a sport printed under a shuttlecock («fjäderboll»)', true),
  'vehicles/bulldozer': SEVEN(['en','de','es','pt','it','sv','da','no','fi'], 'REVIEW-14: the drawing is a yellow WHEEL LOADER: no bulldozer (no «gravemaskin» / «traktor»); batch B\'s crawler bulldozer replaces it once integrated (fr nl sound passed)'),
  'camping/deer': SEVEN(['fr','de'], 'REVIEW-14: the drawing is a spotted FAWN without antlers: «cerf» / «Hirsch» name the antlered adult (fr K-327 «Cerf»); redraw queued'),
  'music/cymbals': SEVEN(ALL, 'REVIEW-14: the drawing is a whole DRUM KIT, not a pair of cymbals (pt «Pratos»: a child says «bateria»); redraw queued'),
  'winter/coat': SEVEN(['it'], 'REVIEW-14: a padded hooded jacket is «giubbotto» / «piumino»', true),
});
// REVIEW-10 ruling 1: a card page prints the everyday NOUN for the drawn object — an activity / verb word, a weather adjective or an
// abstract word under a picture is refused on the card pages (CARD_TYPES), and only there (namedPic in the card context)
Object.assign(CARD_NAMED, {
  '4th of july/baseball': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/baking': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/biking': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/baseball': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/dancing': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/fishing': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/gymnastics': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/hiking': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/jumping': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/knitting': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/painting': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/photography': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/pottery': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/reading': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/running': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/sewing': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/singing': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/skating': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/skiing': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/theater': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/swimming': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/tennis': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'activities/writing': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'summer/swimming': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'winter/hockey': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'winter/skating': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'winter/sledding': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'winter/skiing': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'winter/snowboarding': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'sports bw/baseball': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'sports bw/bowling': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'sports bw/boxing': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'sports bw/golf': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'sports bw/hockey': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'sports bw/tennis': { locales: ALL, why: 'REVIEW-10: an activity or verb word under an object or a person: a card prints the everyday noun («singing» under a microphone, «skating» under one skate)' },
  'weather/cloudy': { locales: ALL, why: 'REVIEW-10: a weather adjective under a cloud or a sun: a card prints the noun («cloudy», «rainy», «sunny», «stormy»)' },
  'weather/partly_cloudy': { locales: ALL, why: 'REVIEW-10: a weather adjective under a cloud or a sun: a card prints the noun («cloudy», «rainy», «sunny», «stormy»)' },
  'weather/rainy': { locales: ALL, why: 'REVIEW-10: a weather adjective under a cloud or a sun: a card prints the noun («cloudy», «rainy», «sunny», «stormy»)' },
  'weather/stormy': { locales: ALL, why: 'REVIEW-10: a weather adjective under a cloud or a sun: a card prints the noun («cloudy», «rainy», «sunny», «stormy»)' },
  'weather/sunny': { locales: ALL, why: 'REVIEW-10: a weather adjective under a cloud or a sun: a card prints the noun («cloudy», «rainy», «sunny», «stormy»)' },
  'nature bw/cloudy': { locales: ALL, why: 'REVIEW-10: a weather adjective under a cloud or a sun: a card prints the noun («cloudy», «rainy», «sunny», «stormy»)' },
  'winter/evergreen': { locales: ['en','fr','es','pt','it','nl','sv','da','no','fi'], why: 'REVIEW-10: an abstract or plant word under a fir (en «evergreen», sv «vintergröna» = periwinkle): a child says pine / fir / tree (de now «Tanne»)' },
});
for (const keys of [['gerbil','hamster','mouse','chinchilla'],['dresser','nightstand'],['wardrobe','cabinet'],['cookie','biscuit']]) {
  const g = SHEET_GROUPS.find((x) => !x.locales && !x.pairWith && !x.should && x.keys.some((k) => keys.includes(k)));
  if (g) { for (const k of keys) if (!g.keys.includes(k)) g.keys.push(k); } else SHEET_GROUPS.push({ id: 'r9-' + keys[0], keys: keys.slice(), locales: null });
}
SHEET_GROUPS.push({ id: 'r10-van-fr', keys: ['van','mail-truck'], locales: ['fr'] });
// (should: new sheets avoid the pair — the guard draws again without the second key —, a live page is not listed for it)
SHEET_GROUPS.push({ id: 'r9s-vulture', keys: ['eagle','vulture'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r9s-jeep', keys: ['car','jeep'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r9s-waffle', keys: ['pie','waffle'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r9s-robin', keys: ['bird','robin'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r9s-bud', keys: ['tulip','bud'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r9s-trombone', keys: ['trumpet','trombone'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r9s-mitten', keys: ['mittens','mitten'], locales: ['nl'], should: true });
SHEET_GROUPS.push({ id: 'r10s-jaguar', keys: ['leopard','jaguar'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-purse', keys: ['handbag','purse'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-badge', keys: ['medal','badge'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-closet', keys: ['wardrobe','closet'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-kettle', keys: ['teapot','kettle'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-chef', keys: ['cook','chef'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-farmer', keys: ['farmer','gardener'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-hanger', keys: ['towel','hanger'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-card', keys: ['letter','card'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-porridge', keys: ['porridge','oatmeal','cereal'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-spade', keys: ['shovel','spade'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-parasol', keys: ['umbrella','parasol'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-snail', keys: ['snail','slug'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-meerkat', keys: ['meerkat','otter'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-sunny', keys: ['sun','sunny'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-cloudy', keys: ['cloud','cloudy'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-stormy', keys: ['thunderstorm','stormy'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-swallow', keys: ['swallow','sparrow'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-pigeon', keys: ['pigeon','dove'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-turtle', keys: ['turtle','tortoise'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-ship', keys: ['ship','boat'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-train', keys: ['train','subway'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r10s-peach', keys: ['apple','peach'], locales: null, should: true });
SHEET_GROUPS.push({ id: 'r12s-wardrobes', keys: ['closet','wardrobe'], locales: ['de'], should: true });
SHEET_GROUPS.push({ id: 'r12s-wolf-dog', keys: ['wolf','dog'], locales: ['de'], should: true });
// (a category word beside one of its members: the bird and the flamingo are both «a bird» — REVIEW-9 #34)
SHEET_GROUPS.push({ id: 'r9h-bird', keys: ['bird','chicken','cardinal','canary','dove','crow','duck','eagle','falcon','finch','flamingo','goose','hen','hawk','heron','hummingbird','macaw','kingfisher','magpie','ostrich','owl','parrot','peacock','pelican','penguin','puffin','pigeon','quail','robin','rooster','seagull','sparrow','stork','swallow','swan','toucan','turkey','vulture','woodpecker','hornbill','duckling','chick'], locales: null, pairWith: 'bird', drop: ['bird'] });
SHEET_GROUPS.push({ id: 'r9h-flower', keys: ['flower','aster','begonia','azalea','bluebell','buttercup','carnation','columbine','cornflower','crocus','daffodil','dahlia','dandelion','forget-me-not','forsythia','hibiscus','hydrangea','jasmine','lavender','lilac','lily','lotus','marigold','orchid','peony','petunia','phlox','snowdrop','rose','sunflower','trillium','tulip','violet','wisteria','zinnia','daisy','bud'], locales: null, pairWith: 'flower', drop: ['flower'] });
SHEET_GROUPS.push({ id: 'r9h-fish', keys: ['fish','angelfish','clownfish','goldfish','pufferfish','tuna','shark','salmon','trout'], locales: null, pairWith: 'fish', drop: ['fish'] });

module.exports = { setShouldFallback, shouldOff, setCardContext, cardContext, CARD_NAMED, CARD_TYPES, ALL, DUAL_GENDER, ABSTRACT, FI_MASS, FRUIT_LOOKALIKE, REGIONAL, ASK_KEYS, NAMED_PIC, PT_CLEMENTINE, namedPic, namedPicWhy, SHEET_GROUPS, sheetClash, clashDrops, askPics, askKey, ASK_PIC, ARTICLE_PIC, articlePic, bunchPic, KIND_THEMES, kindOf, borrowThemes, borrowOk };
