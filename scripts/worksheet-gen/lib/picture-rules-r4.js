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

/** true when the drawing theme/noun is named otherwise in loc (printing and asking types refuse it) */
function namedPic(theme, noun, loc, vocabKey) {
  const k = (String(theme) + '/' + String(noun)).toLowerCase();
  const e = NAMED_PIC[k];
  if (e && e.locales.includes(loc)) return true;
  if (vocabKey && String(vocabKey).toLowerCase() === PT_CLEMENTINE.key && PT_CLEMENTINE.locales.includes(loc)) return true;
  return false;
}
function namedPicWhy(theme, noun, loc, vocabKey) {
  const k = (String(theme) + '/' + String(noun)).toLowerCase();
  const e = NAMED_PIC[k];
  if (e && e.locales.includes(loc)) return e.why;
  if (vocabKey && String(vocabKey).toLowerCase() === PT_CLEMENTINE.key && PT_CLEMENTINE.locales.includes(loc)) return PT_CLEMENTINE.why;
  return null;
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
const groupsOf = (loc) => SHEET_GROUPS.filter((g) => !g.locales || g.locales.includes(loc));
/** the id of the first look-alike group a set of vocab keys holds two of (the kite group: the kite and any of the others) */
function sheetClash(keys, loc) {
  const ks = new Set([...keys].map((k) => String(k).toLowerCase()));
  for (const g of groupsOf(loc)) {
    const hit = g.keys.filter((k) => ks.has(k));
    if (g.pairWith ? (hit.includes(g.pairWith) && hit.length > 1) : hit.length > 1) return g.id;
  }
  return null;
}
/** the keys a redraw drops so no group can clash: every member but the first (the kite group: every dragon and dinosaur) */
function clashDrops(loc) {
  const out = new Set();
  for (const g of groupsOf(loc)) g.keys.slice(1).forEach((k) => out.add(k));
  return out;
}

/**
 * askPics(loc) — every library drawing (theme/noun, the library's own theme name) a page that ASKS for the name must not
 * show in loc: the drawings of ASK_KEYS, the drawings named otherwise (NAMED_PIC) and pt «clementina». The shape of
 * data/literacy/named-otherwise.json ({ at, from, why }), so the naming types merge it with their own lists.
 */
const _ask = {};
function askPics(loc) {
  if (_ask[loc]) return _ask[loc];
  const M = require('../image-cache/resolve.js').manifest();
  const out = {};
  const keys = ASK_KEYS[loc] || new Set();
  for (const t of Object.keys(M.themes)) {
    for (const [n, e] of Object.entries(M.themes[t].nouns)) {
      const k = e.vocabKey ? String(e.vocabKey).toLowerCase() : null;
      let why = null;
      if (k && FRUIT_LOOKALIKE.includes(k)) why = 'a round orange fruit drawn alone: a child names it peach, apricot, nectarine or mandarin — the name, and so the answer, is a guess (BRIEF-4 item 16)';
      else if (k && keys.has(k)) why = 'two regional names for one picture (anguria / cocomero; biscoito / bolacha; Brötchen / Semmel): two right answers (BRIEF-4 item 16)';
      const np = namedPicWhy(t, n, loc, k);
      if (np) why = np;
      const ap = ASK_PIC[(t + '/' + n).toLowerCase()];   // round 6: refused only where the name is asked
      if (!why && ap && ap.locales.includes(loc)) why = ap.why;
      if (why) out[t + '/' + n] = { at: '2026-11-30', from: 'BRIEF-4', why };
    }
  }
  return (_ask[loc] = out);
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
  const c = _every[loc] || (_every[loc] = {});
  if (k in c) return c[k];
  const M = require('../image-cache/resolve.js').manifest();
  let n = 0, refused = 0;
  for (const t of Object.keys(M.themes)) for (const [nn, e] of Object.entries(M.themes[t].nouns)) {
    if (String(e.vocabKey || '').toLowerCase() !== k) continue;
    n++;
    const ap = ASK_PIC[(t + '/' + nn).toLowerCase()];
    if (namedPic(t, nn, loc, k) || (ap && ap.locales.includes(loc))) refused++;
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
function articlePic(theme, noun, loc, named) {
  const e = ARTICLE_PIC[(String(theme) + '/' + String(noun)).toLowerCase()];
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
const bunchPic = (theme, noun) => BUNCH.has((String(theme) + '/' + String(noun)).toLowerCase());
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
const borrowOk = (theme, vocabKey) => { const k = kindOf(theme); return !!k && !(NOT_OF_KIND[k] || []).includes(String(vocabKey).toLowerCase()); };

module.exports = { ALL, DUAL_GENDER, ABSTRACT, FI_MASS, FRUIT_LOOKALIKE, REGIONAL, ASK_KEYS, NAMED_PIC, PT_CLEMENTINE, namedPic, namedPicWhy, SHEET_GROUPS, sheetClash, clashDrops, askPics, askKey, ASK_PIC, ARTICLE_PIC, articlePic, bunchPic, KIND_THEMES, kindOf, borrowThemes, borrowOk };
