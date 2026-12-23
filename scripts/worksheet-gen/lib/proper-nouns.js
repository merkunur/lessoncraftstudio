/**
 * proper-nouns.js — the vocabulary words a language writes with a capital even inside a lower-case label (live fix round 8,
 * 2026-12-01, the lead's finding 3a: en K-324 printed «us» under the map of the USA and «halloween»; no G2-300 printed «rudolf»).
 *
 * The vocabulary stores every word capitalised ("Halloween", "Jul", "Hund"), so it cannot tell a proper noun from a common one,
 * and every factory that lowers a label — b2-common displayWord(word, loc, 'lower'), or toLocaleLowerCase on a vocabulary word —
 * lost the capital of a name. This table is the per-language answer: a holiday, a planet, a person, a country, a proper
 * adjective. Its lower-case keys are whole labels (singular and plural as the vocabulary stores them), never single tokens:
 * «ver de terre» keeps its lower-case «terre», «Farbror» (uncle) is not «Farbror Sam».
 *
 *   properCase(word, loc)  → the word as the language writes it when the word is one of these labels, else null
 *   lowerLabel(word, loc)  → toLocaleLowerCase(word), except a label of this table keeps its capitals
 *
 * de is absent: every German noun keeps its capital (b2-common KEEP_CASE). Languages that write a holiday in lower case (sv jul,
 * påsk, halloween; da / no / fi likewise) list only their names, planets and countries. A browser bundle (the makers) loads this
 * file as it is: no Node-only code.
 */
'use strict';
// key → { loc: [singular as written, plural as written] } — the plural only where the vocabulary stores one that is printed
const PROPER = {
  christmas: { en: ['Christmas'], fr: ['Noël'], es: ['Navidad'], pt: ['Natal'], it: ['Natale'], nl: ['Kerstmis'] },
  easter: { en: ['Easter'], fr: ['Pâques'], es: ['Pascua'], pt: ['Páscoa'], it: ['Pasqua'], nl: ['Pasen'] },
  halloween: { en: ['Halloween'], fr: ['Halloween'], es: ['Halloween'], pt: ['Halloween'], it: ['Halloween'], nl: ['Halloween'] },
  'christmas-stocking': { en: ['Christmas stocking', 'Christmas stockings'], fr: ['chaussette de Noël', 'chaussettes de Noël'],
    pt: ['meia de Natal', 'meias de Natal'], it: ['calza di Natale', 'calze di Natale'] },
  'christmas-tree': { en: ['Christmas tree', 'Christmas trees'], fr: ['sapin de Noël', 'sapins de Noël'], es: ['árbol de Navidad', 'árboles de Navidad'],
    pt: ['árvore de Natal', 'árvores de Natal'], it: ['albero di Natale', 'alberi di Natale'] },
  'easter-egg': { en: ['Easter egg', 'Easter eggs'], fr: ['œuf de Pâques', 'œufs de Pâques'], es: ['huevo de Pascua', 'huevos de Pascua'],
    pt: ['ovo de Páscoa', 'ovos de Páscoa'], it: ['uovo di Pasqua', 'uova di Pasqua'] },
  santa: { en: ['Santa', 'Santas'], fr: ['père Noël', 'pères Noël'], es: ['Santa Claus'], pt: ['Papai Noel'], it: ['Babbo Natale'] },
  'santa-claus': { en: ['Santa Claus', 'Santa Clauses'], fr: ['père Noël', 'pères Noël'], es: ['Santa Claus'], pt: ['Papai Noel'], it: ['Babbo Natale'] },
  'santa-hat': { en: ['Santa hat', 'Santa hats'], fr: ['bonnet de père Noël', 'bonnets de père Noël'], es: ['gorro de Santa', 'gorros de Santa'],
    pt: ['gorro de Papai Noel', 'gorros de Papai Noel'], it: ['cappello di Babbo Natale', 'cappelli di Babbo Natale'] },
  rudolph: { en: ['Rudolph', 'Rudolphs'], fr: ['Rudolph', 'Rudolphs'], es: ['Rodolfo', 'Rodolfos'], pt: ['Rudolph', 'Rudolphs'], it: ['Rudolph'], nl: ['Rudolph'], sv: ['Rudolf'], da: ['Rudolf', 'Rudolfer'], no: ['Rudolf', 'Rudolfer'], fi: ['Rudolf', 'Rudolfit'] },
  'uncle-sam': { en: ['Uncle Sam', 'Uncle Sams'], fr: ['Oncle Sam', 'Oncles Sams'], es: ['Tío Sam', 'Tíos Sames'], pt: ['Tio Sam', 'Tios Sam'], it: ['Zio Sam', 'Zii Sam'], nl: ['Oom Sam'], sv: ['Farbror Sam'], da: ['Onkel Sam', 'Onkel Samer'], no: ['Onkel Sam', 'Onkel Samer'], fi: ['Setä Sam', 'Setä Samit'] },
  us: { en: ['US'], fr: ['États-Unis'], es: ['EE. UU.'], pt: ['EUA'], it: ['USA'], nl: ['VS'], sv: ['USA'], da: ['USA'], no: ['USA'], fi: ['USA'] },
  't-shirt': { en: ['T-shirt', 'T-shirts'] }, ufo: { en: ['UFO', 'UFOs'] },   // (2026-12-23; the other languages write ufo / ovni / t-shirt small)
  'french-fries': { en: ['French fries', 'French fries'] },
  'native-american': { en: ['Native American', 'Native Americans'], fr: ['Amérindien', 'Amérindiens'], nl: ['Indiaan', 'Indianen'] },
  lego: { en: ['Lego', 'Legos'], fr: ['Lego', 'Legos'], es: ['Lego', 'Legos'], pt: ['Lego', 'Legos'], it: ['Lego'] },
  // the planets, the Earth among them (the drawing is the planet: its name)
  earth: { en: ['Earth'], fr: ['Terre'], es: ['Tierra'], pt: ['Terra'], it: ['Terra'], nl: ['Aarde'], sv: ['Jorden'], da: ['Jorden'], no: ['Jorden'], fi: ['Maa'] },
  mercury: { en: ['Mercury'], fr: ['Mercure'], es: ['Mercurio'], pt: ['Mercúrio'], it: ['Mercurio'], nl: ['Mercurius'], sv: ['Merkurius'], da: ['Merkur'], no: ['Merkur'], fi: ['Merkurius'] },
  venus: { en: ['Venus'], fr: ['Vénus'], es: ['Venus'], pt: ['Vênus'], it: ['Venere'], nl: ['Venus'], sv: ['Venus'], da: ['Venus'], no: ['Venus'], fi: ['Venus'] },
  mars: { en: ['Mars'], fr: ['Mars'], es: ['Marte'], pt: ['Marte'], it: ['Marte'], nl: ['Mars'], sv: ['Mars'], da: ['Mars'], no: ['Mars'], fi: ['Mars'] },
  jupiter: { en: ['Jupiter'], fr: ['Jupiter'], es: ['Júpiter'], pt: ['Júpiter'], it: ['Giove'], nl: ['Jupiter'], sv: ['Jupiter'], da: ['Jupiter'], no: ['Jupiter'], fi: ['Jupiter'] },
  saturn: { en: ['Saturn'], fr: ['Saturne'], es: ['Saturno'], pt: ['Saturno'], it: ['Saturno'], nl: ['Saturnus'], sv: ['Saturnus'], da: ['Saturn'], no: ['Saturn'], fi: ['Saturnus'] },
  uranus: { en: ['Uranus'], fr: ['Uranus'], es: ['Urano'], pt: ['Urano'], it: ['Urano'], nl: ['Uranus'], sv: ['Uranus'], da: ['Uranus'], no: ['Uranus'], fi: ['Uranus'] },
  neptune: { en: ['Neptune'], fr: ['Neptune'], es: ['Neptuno'], pt: ['Netuno'], it: ['Nettuno'], nl: ['Neptunus'], sv: ['Neptunus'], da: ['Neptun'], no: ['Neptun'], fi: ['Neptunus'] },
};
// … and the holiday names inside a longer label («pallina di Natale», «boule de Noël», «Easter egg»), token by token. Only tokens that
// are never anything but the name in that language's vocabulary (a planet's word can be the soil — fr «ver de terre» —, so the
// planets stay whole labels above).
const TOKENS = {
  en: ['Christmas', 'Easter', 'Halloween', 'Santa', 'Rudolph'],
  fr: ['Noël', 'Pâques', 'Halloween'],
  es: ['Navidad', 'Pascua', 'Halloween', 'Santa', 'Santas', 'Claus'],
  pt: ['Natal', 'Páscoa', 'Halloween', 'Papai', 'Papais', 'Noel', 'Noéis'],
  it: ['Natale', 'Pasqua', 'Halloween', 'Befana', 'Babbo', 'Babbi'],
  nl: ['Kerstmis', 'Pasen', 'Halloween'],
};
// (the vocabulary's plural «Pères Noëls» is written «pères Noël»)
const WHOLE_EXTRA = { fr: { 'pères noëls': 'pères Noël' } };
const lc = (s, loc) => String(s).toLocaleLowerCase(loc);
const BY_WORD = {};   // loc → lower-case label → as written
for (const [key, byLoc] of Object.entries(PROPER)) {
  for (const [loc, forms] of Object.entries(byLoc)) {
    const m = BY_WORD[loc] || (BY_WORD[loc] = {});
    for (const f of forms) m[lc(f, loc)] = f;
  }
}
function properCase(word, loc) {
  const L = String(loc || 'en').slice(0, 2);
  const m = BY_WORD[L];
  if (!m || word == null) return null;
  const hit = m[lc(word, L)];
  return hit === undefined ? null : hit;
}
const TOKEN_MAP = {};
for (const [loc, toks] of Object.entries(TOKENS)) { const m = TOKEN_MAP[loc] = {}; for (const t of toks) m[t.toLocaleLowerCase(loc)] = t; }
function lowerLabel(word, loc) {
  const L = String(loc || 'en').slice(0, 2);
  const p = properCase(word, L);
  if (p !== null) return p;
  const lo = String(word).toLocaleLowerCase(L);
  const x = (WHOLE_EXTRA[L] || {})[lo];
  if (x) return x;
  const tm = TOKEN_MAP[L];
  return tm ? lo.replace(/\p{L}+/gu, (t) => tm[t] || t) : lo;
}
/** true when a word printed in a lower-case label is exactly as it should print: lower case, a name keeping its capital */
const printedLowerOk = (word, loc) => lowerLabel(word, loc) === String(word);
/**
 * The tables behind lowerLabel, as plain data for a type's verify() that runs INSIDE the page (page.evaluate cannot reach this
 * module): { byWord: {loc: {lower: written}}, whole: {loc: {lower: written}}, tokens: {loc: {lower: written}} }. In the page:
 *   const disp = (w, L) => { const lo = w.toLocaleLowerCase(L); return (T.byWord[L] || {})[lo] || (T.whole[L] || {})[lo] ||
 *     lo.replace(/\p{L}+/gu, (t) => (T.tokens[L] || {})[t] || t); };   — a word is right when disp(w, L) === w.
 */
const tables = () => ({ byWord: BY_WORD, whole: WHOLE_EXTRA, tokens: TOKEN_MAP });
module.exports = { PROPER, TOKENS, properCase, lowerLabel, printedLowerOk, tables };
