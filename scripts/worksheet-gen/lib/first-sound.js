'use strict';
/**
 * first-sound.js — Letter of the Week sound fix (2026-12-16). A child of 4-6 judges a picture's name by its SOUND, not
 * its spelling: on "circle the pictures whose name begins with K" a car (/k/) is a second right answer, an owl (/aʊ/) is
 * no O word, and "K or C?" cannot be heard at all. This module says, per language, which sound a word BEGINS with and
 * which sounds a letter stands for, so the K-317 family (types/k/K-317-letter-of-the-week.js) and its validator
 * (tools/level-set/validate-lotw-content.js) can tell:
 *   - a hit that does not begin with its letter's sound       (rule 2: arm / owl / oven on A / O pages)
 *   - a foil that begins with the page letter's sound         (rule 1: car on K, kite on C, eau on O, eye on I)
 *   - a foil that carries the page letter's sound inside      (the "hear it anywhere" face: fox on K, pez on S)
 *   - a pair or avoid letter that sounds like the page letter (rule 3: K or C?)
 * Judged by a K-1 phonics teacher of each language: en = American, es = Mexican (z and soft c say s; ll and y one sound;
 * b and v one sound), fr / de / it standard. Only en de es fr it carry rules; every other locale answers null (no rule).
 * A letter with no sound of its own (fr / es / it h: silent) answers null too: its page is a spelling page, never judged
 * here. Pure functions, no I/O (the maker bundle loads the type in the browser).
 */

const strip = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '');
const lower = (w, loc) => String(w).normalize('NFC').toLocaleLowerCase(loc).trim();

/* ------------------------------------------------------------------ en (American) */
// Judged words: a vowel-initial word (and the few consonant spellings a rule gets wrong). Tokens: ă ā ĕ ē ĭ ī ŏ ō ŭ ū
// (short / long), ar or er ir air (r-controlled), oi ow aw (diphthongs), ə (schwa), and consonant sounds.
const EN_WORDS = {
  acorn: 'ā', airplane: 'air', angel: 'ā', angry: 'ă', ant: 'ă', apron: 'ā', arm: 'ar', armadillo: 'ar', artist: 'ar',
  avocado: 'ă', apple: 'ă', alligator: 'ă', astronaut: 'ă', ambulance: 'ă', anchor: 'ă', arrow: 'ă', axe: 'ă', ax: 'ă',
  ape: 'ā', alien: 'ā', acorns: 'ā', ankle: 'ă', antelope: 'ă', apricot: 'ă', aquarium: 'ə', alarm: 'ə', 'alarm clock': 'ə',
  ear: 'ir', earth: 'er', earthworm: 'er', eagle: 'ē', easel: 'ē', egg: 'ĕ', eggplant: 'ĕ', elbow: 'ĕ', elephant: 'ĕ', elf: 'ĕ',
  envelope: 'ĕ', excavator: 'ĕ', excited: 'ĭ', eye: 'ī', eyes: 'ī', eight: 'ā', elk: 'ĕ', emu: 'ē', engine: 'ĕ', eel: 'ē',
  igloo: 'ĭ', iron: 'ī', island: 'ī', ice: 'ī', 'ice cream': 'ī', icicle: 'ī', iguana: 'ĭ', insect: 'ĭ', ink: 'ĭ', inch: 'ĭ',
  oar: 'or', oatmeal: 'ō', oat: 'ō', octopus: 'ŏ', oil: 'oi', orange: 'or', orca: 'or', orchid: 'or', ostrich: 'ŏ', otter: 'ŏ',
  oval: 'ō', oven: 'ŭ', owl: 'ow', ocean: 'ō', olive: 'ŏ', onion: 'ŭ', ox: 'ŏ', one: 'w', owner: 'ō',
  umbrella: 'ŭ', underpants: 'ŭ', unicorn: 'ū', uniform: 'ū', up: 'ŭ', udder: 'ŭ', ukulele: 'ū', utensils: 'ū',
  hour: 'ow', honest: 'ŏ', herb: 'er', chef: 'sh', chameleon: 'k', chorus: 'k', choir: 'k', chrome: 'k', christmas: 'k',
  'christmas tree': 'k', chemist: 'k', sugar: 'sh', sure: 'sh', who: 'h', whole: 'h', giraffe: 'j', girl: 'g', gift: 'g',
  geese: 'g', gear: 'g', gecko: 'g', get: 'g', giggle: 'g', gills: 'g', 'gift box': 'g', tiger: 't', xylophone: 'z', angelfish: 'ā', apatosaurus: 'ə', azalea: 'ə', orangutan: 'ə', asparagus: 'ə', evergreen: 'ĕ', us: 'ū',
};
const EN_HARD_G = /^(girl|gift|give|geese|gear|gecko|get|gig|gil|gir|gim)/;
function enFirst(w) {
  const k = EN_WORDS[w] || EN_WORDS[w.split(/[\s-]/)[0]];
  if (k) return k;
  if (/^(kn|gn|pn)/.test(w)) return 'n';
  if (/^wr/.test(w)) return 'r';
  if (/^wh/.test(w)) return 'w';
  if (/^ps/.test(w)) return 's';
  if (/^ph/.test(w)) return 'f';
  if (/^rh/.test(w)) return 'r';
  if (/^gh/.test(w)) return 'g';
  if (/^sh/.test(w)) return 'sh';
  if (/^ch(r|ameleon|orus|oir|emist|aos|aracter|lorine|ord)/.test(w)) return 'k';
  if (/^ch(ef|alet|andelier|ampagne|ute|auffeur)/.test(w)) return 'sh';
  if (/^ch/.test(w)) return 'ch';
  if (/^th/.test(w)) return 'th';
  if (/^c[eiy]/.test(w)) return 's';
  if (/^[ckq]/.test(w)) return 'k';
  if (/^x/.test(w)) return 'z';
  if (/^g[eiy]/.test(w)) return EN_HARD_G.test(w) ? 'g' : 'j';
  if (/^(one|once)/.test(w)) return 'w';
  if (/^(eu|ew)/.test(w)) return 'ū';
  if (/^[bdfghjlmnprstvwyz]/.test(w)) return w[0];
  // a vowel letter the table does not know: the common spellings, then closed (short) or open (long)
  if (/^(ar|or|er|ir|ur)(?![aeiouyr])/.test(w)) return w.slice(0, 2) === 'ur' || w.slice(0, 2) === 'ir' ? 'er' : w.slice(0, 2);
  if (/^air/.test(w)) return 'air';
  if (/^ear/.test(w)) return 'ir';
  if (/^(oi|oy)/.test(w)) return 'oi';
  if (/^(ou|ow)/.test(w)) return 'ow';
  if (/^(au|aw)/.test(w)) return 'aw';
  if (/^oo/.test(w)) return 'ū';
  if (/^(ai|ay|ei)/.test(w)) return 'ā';
  if (/^(ea|ee)/.test(w)) return 'ē';
  if (/^oa/.test(w)) return 'ō';
  const v = w[0];
  if (/^[aeiou][^aeiouy]e$/.test(w) || /^[aeiou][^aeiouy][aeiouy]/.test(w) && !/^[aeiou](ll|ss|ff|tt|pp|nn|mm|rr|bb|dd|gg|cc|zz)/.test(w)) return ({ a: 'ā', e: 'ē', i: 'ī', o: 'ō', u: 'ū' })[v];
  return ({ a: 'ă', e: 'ĕ', i: 'ĭ', o: 'ŏ', u: 'ŭ' })[v] || v;
}

/* ------------------------------------------------------------------ es (Mexican) */
function esFirst(w0) {
  let w = w0;
  if (/^h(ue|ui)/.test(w)) return 'w';
  if (/^hie/.test(w)) return 'y';
  if (/^h/.test(w)) w = w.slice(1);
  if (/^ch/.test(w)) return 'ch';
  if (/^ll/.test(w)) return 'y';
  if (/^y[aeiouáéíóú]/.test(w)) return 'y';
  if (/^y/.test(w)) return 'i';
  if (/^qu/.test(w)) return 'k';
  if (/^c[eiéí]/.test(w)) return 's';
  if (/^[ckq]/.test(w)) return 'k';
  if (/^[szx]/.test(w)) return 's';   // México: z and soft c say s; x: xilófono, Xóchitl (s)
  if (/^g[eiéí]/.test(w)) return 'j';
  if (/^g/.test(w)) return 'g';
  if (/^[bv]/.test(w)) return 'b';
  if (/^rr?/.test(w)) return 'r';
  const c = strip(w[0] || '');
  return w[0] === 'ñ' ? 'ñ' : c;
}

/* ------------------------------------------------------------------ fr */
const FR_WORDS = { ail: 'a', oignon: 'o', oignons: 'o', short: 'ʃ', chorale: 'k', chœur: 'k', orchestre: 'o', hamster: 'a', yaourt: 'j', yoyo: 'j', 'yo-yo': 'j', wagon: 'v', xylophone: 'g', kiwi: 'k', week: 'w' };
function frFirst(w0) {
  const k = FR_WORDS[w0] || FR_WORDS[w0.split(/[\s-]/)[0]];
  if (k) return k;
  let w = w0;
  if (/^h/.test(w)) w = w.slice(1);   // h muet and h aspiré: no sound
  if (/^ch(r|l|or|œ)/.test(w)) return 'k';
  if (/^ch/.test(w)) return 'ʃ';
  if (/^sh/.test(w)) return 'ʃ';
  if (/^ph/.test(w)) return 'f';
  if (/^th/.test(w)) return 't';
  if (/^rh/.test(w)) return 'r';
  if (/^qu?/.test(w)) return 'k';
  if (/^c[eiyéèêëîï]/.test(w) || /^ç/.test(w)) return 's';
  if (/^[ck]/.test(w)) return 'k';
  if (/^g[eiyéèêëîï]/.test(w)) return 'ʒ';
  if (/^g/.test(w)) return 'g';
  if (/^j/.test(w)) return 'ʒ';
  if (/^x/.test(w)) return 'g';   // xylophone [gz]
  if (/^y[aeiouéèê]/.test(w)) return 'j';
  if (/^w/.test(w)) return 'w';
  // vowels: the spellings of one sound
  if (/^(eau|au)/.test(w)) return 'o';
  if (/^(œu|eu|œ)/.test(w)) return 'ø';
  if (/^ou/.test(w)) return 'u';
  if (/^oin/.test(w)) return 'w';
  if (/^oi/.test(w)) return 'w';
  if (/^(ain|ein)(?![aeiouyn])/.test(w) || /^(in|im)(?![aeiouynm])/.test(w)) return 'ɛ̃';
  if (/^(an|am|en|em)(?![aeiouynmé])/.test(w)) return 'ɑ̃';
  if (/^(on|om)(?![aeiouynm])/.test(w)) return 'ɔ̃';
  if (/^(un|um)(?![aeiouynm])/.test(w)) return 'œ̃';
  if (/^(ai|ei)/.test(w)) return 'e';   // aigle, aiguille: [ɛ] — an E sound
  const c = strip(w[0] || '');
  if (c === 'u') return 'y';
  if (c === 'y' || c === 'i') return 'i';
  if (c === 'e') return 'e';
  return c;
}

/* ------------------------------------------------------------------ de */
const DE_WORDS = { vase: 'v', vulkan: 'v', video: 'v', ventilator: 'v', violine: 'v', vanille: 'v', giraffe: 'ʒ', garage: 'g', chamäleon: 'k', chor: 'k', chef: 'ʃ', computer: 'k', clown: 'k', clownfisch: 'k', yak: 'j', yoga: 'j', yoyo: 'j', 'jo-jo': 'j' };
function deFirst(w) {
  const k = DE_WORDS[w] || DE_WORDS[w.split(/[\s-]/)[0]];
  if (k) return k;
  if (/^sch/.test(w)) return 'ʃ';
  if (/^s[pt]/.test(w)) return 'ʃ';
  if (/^s/.test(w)) return 's';
  if (/^z/.test(w)) return 'ts';
  if (/^ch/.test(w)) return 'ç';
  if (/^c[eiäy]/.test(w)) return 'ts';
  if (/^[ck]/.test(w)) return 'k';
  if (/^qu/.test(w)) return 'k';
  if (/^ph/.test(w)) return 'f';
  if (/^pf/.test(w)) return 'pf';
  if (/^v/.test(w)) return 'f';
  if (/^w/.test(w)) return 'v';
  if (/^x/.test(w)) return 'ks';
  if (/^th/.test(w)) return 't';
  if (/^(ei|ai)/.test(w)) return 'ai';
  if (/^(eu|äu)/.test(w)) return 'oi';
  if (/^au/.test(w)) return 'au';
  if (/^ie/.test(w)) return 'i';
  return w[0];
}

/* ------------------------------------------------------------------ it */
function itFirst(w0) {
  let w = w0;
  if (/^h/.test(w)) w = w.slice(1);
  if (/^ch/.test(w)) return 'k';
  if (/^gh/.test(w)) return 'g';
  if (/^sc[ei]/.test(w)) return 'ʃ';
  if (/^c[ei]/.test(w)) return 'tʃ';
  if (/^[ckq]/.test(w)) return 'k';
  if (/^gn/.test(w)) return 'ɲ';
  if (/^gli/.test(w)) return 'ʎ';
  if (/^g[ei]/.test(w)) return 'dʒ';
  if (/^g/.test(w)) return 'g';
  if (/^z/.test(w)) return 'z';
  if (/^x/.test(w)) return 'ks';
  if (/^[jy]/.test(w)) return 'j';
  return strip(w[0] || '');
}

const FIRST = { en: enFirst, es: esFirst, fr: frFirst, de: deFirst, it: itFirst };

/** The sounds a letter stands for at the start of a word (the page's sound); null = no rule (locale or silent letter). */
const LETTER = {
  en: { a: ['ă', 'ā'], e: ['ĕ', 'ē'], i: ['ĭ', 'ī'], o: ['ŏ', 'ō'], u: ['ŭ', 'ū'], c: ['k'], k: ['k'], q: ['k'], x: ['z'], y: ['y'] },
  es: { c: ['k'], k: ['k'], q: ['k'], z: ['s'], s: ['s'], x: ['s'], v: ['b'], b: ['b'], g: ['g'], j: ['j'], y: ['y'], ll: ['y'], h: null, ch: ['ch'], ñ: ['ñ'] },
  fr: { c: ['k'], k: ['k'], q: ['k'], g: ['g'], j: ['ʒ'], u: ['y'], h: null, x: null, y: null, w: ['w', 'v'], e: ['e'] },
  de: { s: ['s'], z: ['ts'], c: ['k', 'ts'], v: ['f'], w: ['v'], x: ['ks'], q: ['k'], ä: ['ä'], ö: ['ö'], ü: ['ü'], j: ['j'], y: ['y', 'j'], sch: ['ʃ'], ch: ['ç'], ei: ['ai'], au: ['au'], eu: ['oi'] },
  it: { c: ['k'], k: ['k'], q: ['k'], g: ['g'], h: null, z: ['z'], j: ['j'] },
};
/** Sounds a FOIL must not begin with either, beyond the letter's own: too close to tell apart (US short o = the a of "arm"). */
const NEAR = {
  en: { o: ['ar', 'aw'], i: ['ir'] },
  de: { e: ['ä'], ä: ['e'] },
  fr: { e: ['ø'] },
};
const has = (loc) => Object.prototype.hasOwnProperty.call(FIRST, loc);

/** the sound a word begins with (a token), or null when the locale has no rule */
function firstSound(word, loc) {
  const l = String(loc || 'en').slice(0, 2);
  if (!has(l) || !word) return null;
  return FIRST[l](lower(word, l).replace(/^[^\p{L}]+/u, ''));
}
/** the sounds the letter (or grapheme) L stands for at a word's start; null = not judged (no rule, or a silent letter) */
function letterSounds(L, loc) {
  const l = String(loc || 'en').slice(0, 2);
  if (!has(l) || !L) return null;
  const t = LETTER[l] || {};
  const x = String(L).toLocaleLowerCase(l);
  if (Object.prototype.hasOwnProperty.call(t, x)) return t[x];
  if (x.length > 1) return null;   // a unit the table does not know
  return [l === 'en' || l === 'es' || l === 'it' || l === 'de' || l === 'fr' ? strip(x) : x];
}
/** rule 2: true when the word does NOT begin with the letter's sound (null when not judged) */
function wrongStart(word, L, loc) {
  const s = letterSounds(L, loc);
  if (!s) return null;
  return !s.includes(firstSound(word, loc));
}
/** rule 1: true when the word begins with the letter's sound (or one too close to tell apart) — never a foil */
function soundsLike(word, L, loc) {
  const s = letterSounds(L, loc);
  if (!s) return false;
  const l = String(loc || 'en').slice(0, 2);
  const f = firstSound(word, loc);
  return s.includes(f) || ((NEAR[l] || {})[String(L).toLocaleLowerCase(l)] || []).includes(f);
}
/** rule 3: true when two letters share a sound at a word's start (K and C) — never a pair, never an avoid letter */
function sameSound(L, P, loc) {
  const a = letterSounds(L, loc), b = letterSounds(P, loc);
  if (!a || !b) return false;
  return a.some((x) => b.includes(x));
}

/**
 * The "hear it anywhere" face: true when a word that does NOT write the letter L still CARRIES L's sound after its first
 * sound (spelled another way): en fox / taxi / bacon on K or C, juice on S, elephant on F, queen on W; es pez / azul on
 * S, oso on Z, kiwi on C; fr gâteau on O, lys on I, rose on Z; de Hund on T, Korb on P, Zug on K, Fuß on S, Keks on X;
 * it kiwi / squalo on C. Consonant spellings only (+ the fr o / i spellings), each one sure.
 */
function carriesSound(word, L, loc) {
  const l = String(loc || 'en').slice(0, 2);
  const w = lower(word, l), x = String(L).toLocaleLowerCase(l);
  if (!has(l) || !w || w.includes(x)) return false;
  const t = w.slice(1);   // after the first letter
  const R = {
    en: {
      k: /c(?![eiyh])|q|x|ch(?=r)/, c: /(?<!^)k|q|x/, q: /c(?![eiyh])|k|x/,
      s: /c(?=[eiy])|x/, j: /dge|(?<![n])g(?=[eiy])(?!(er|et|ear|ive|irl|ift))/, f: /ph|gh$/, w: /qu|^one/, z: null,
    },
    es: { s: /z|c(?=[eiéí])|x/, z: /s|c(?=[eiéí])|x/, c: /k|qu/, k: /c(?![eiéíh])|qu/, q: /c(?![eiéíh])|k/, j: /g(?=[eiéí])/, b: /v/, v: /b/, y: /ll/, i: /y$/ },
    fr: { k: /c(?![eiyéèêh])|q/, c: /k|q/, q: /c(?![eiyéèêh])|k/, s: /ç|c(?=[eiyéèê])/, z: /(?<=[aeiouyéèêàâôû])s(?=[aeiouyéèê])|x(?=i[eè]me)/, j: /g(?=[eiyéèê])/, f: /ph/, v: /^w/, o: /eau|au/, i: /y/ },
    de: { t: /dt|d$|d(?=[^aeiouäöüy])/, p: /b$|b(?=[^aeiouäöüyl r])/, k: /ck|g$|chs|x|qu/, s: /ß/, x: /chs|cks|ks|gs$/, f: /ph|v/, z: /tz|ts|c(?=[eiä])/ },
    it: { c: /k|q/, k: /c(?![eiè])|q/, q: /c(?![eiè])|k/ },
  };
  const re = (R[l] || {})[x];
  return !!(re && re.test(x === 'c' || x === 'w' || x === 'v' ? w : t));
}

module.exports = { firstSound, letterSounds, wrongStart, soundsLike, sameSound, carriesSound, RULE_LOCALES: Object.keys(FIRST) };
