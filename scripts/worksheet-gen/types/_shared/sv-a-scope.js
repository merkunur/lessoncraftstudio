/**
 * sv-a-scope.js — the Swedish reading scope as a CHECK (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29).
 *
 * scripts/readers/scope.sv.js lists, stage by stage, the letters a Swedish förskoleklass and årskurs 1 teach in their
 * ljudningsordning and the hjärteord of each stage. This file turns that list into a parser: a word is cut into the
 * letters and letter groups a child reads (the longest group first: skj before sk, ng before n), each piece gets the
 * stage that teaches it, and the word's stage is the highest of them. A page of stage N may print a word for reading
 * or writing only when that stage is at most N, or when the word is a hjärteord taught up to N.
 *
 * What the letters alone cannot show, the scope's own rules add:
 *   two consonants side by side (sten, tre, häst, Nils)       stage 3 at least (scope.sv.js `blends` from stage 3)
 *   a doubled consonant or ck (katt, glass, säck)              stage 11 (dubbelteckning)
 *   ng, nk, gn (ring, bank, regn)                              stage 12
 *   sj, skj, stj, and sk before e i y ä ö at the start (sjö,  stage 13 (inside a word, before an ending, sk stays
 *     sked)                                                    hard: fisken, busken)
 *   tj, kj, and k before e i y ä ö at the START (tjugo, kyrka, stage 14 (a hard k there — kex, keps — is refused too:
 *     kex); inside a word k stays hard (cykel, paket)           a child reading by the rule would say tj)
 *   g before e i y ä ö at the start, gj, hj dj lj at the       stage 15
 *     start, and lg / rg (get, gjorde, hjul, ljus, älg, berg); inside a word g stays hard (fågel, spegel)
 *   c before a o u å or another consonant (camping)            refused (c is taught only as s, before e i y)
 *   ch (choklad), é (idé)                                      refused (not taught in åk 1)
 *   a SHORT vowel before ONE consonant (han, kan, den, kam,    stage 10 (scope.sv.js: stage 10 "also accepts a short
 *     hem, fem, vem, hon, som, kom, en, hej …): SHORT_ONE      vowel before one consonant"); the spelling does not
 *                                                              show it, so the words are listed (SHORT_ONE)
 *   o read as å (som, kom, sova, morgon, son): O_AS_AA         stage 10 (scope.sv.js o:å, o:åå)
 * A word given with capitals (Ola, Mia) is read in lowercase. Hyphens and the full stop, comma, question and
 * exclamation marks are not letters and are ignored by the parser.
 *
 * The parser never guesses: a spelling the scope does not teach in årskurs 1 is REFUSED (stage 99) with its reason.
 */
'use strict';
const SCOPE = require('../../../readers/scope.sv.js');

/** the stage of each letter a child reads as its own sound (stages 1-9) */
const LETTER_STAGE = new Map();
for (const s of SCOPE.stages) {
  if (s.n > 9) continue;
  for (const g of s.gpc) { const sp = g.split(':')[0]; if (sp.length === 1 && !LETTER_STAGE.has(sp)) LETTER_STAGE.set(sp, s.n); }
}
/** the hjärteord: word → the stage that teaches it */
const HEART = new Map();
for (const s of SCOPE.stages) for (const h of s.heart) HEART.set(h.toLowerCase(), s.n);
/** a hjärteord leaves the heart list at the stage it is read as spelled (scope.sv.js) */
const HEART_LEAVES = { 'är': 5, 'på': 7, som: 10, kom: 10, hon: 10, hade: 10, till: 11 };

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u', 'y', 'å', 'ä', 'ö']);
const SOFT = new Set(SCOPE.softVowels);

/**
 * Words with a SHORT vowel before ONE consonant (stage 10): the spelling cannot show it. The list holds the words such
 * pages might reach for; a new bank word with this pattern is added here (the gate keeps its own copy).
 */
const SHORT_ONE = new Set(['han', 'kan', 'den', 'man', 'hon', 'som', 'kom', 'vem', 'hem', 'fem', 'kam', 'rum', 'dum', 'tom',
  'om', 'in', 'en', 'hej', 'nej', 'sin', 'din', 'min', 'sig', 'vad', 'med', 'mig', 'dig', 'dem', 'det', 'jag', 'hade', 'lem', 'tum', 'dom',
  // the Swedish teacher's review: short i before one consonant (Tim, hit), short a before one j (haj, paj, kaj, maj), short y before one k (cykel)
  'tim', 'hit', 'haj', 'paj', 'kaj', 'maj', 'cykel']);
// Several of these are hjärteord (read whole: a hjärteord is accepted by HEART first, at its own stage); the list only
// says that the word cannot be READ BY ITS LETTERS before stage 10. Checked long, so NOT here: bra, ska, nu, har, var,
// tar, far, sol, ros, ris, lim, ram, mor, mos, ren, sten, tre, mus, fot, får, tå, ful, ko, kul, val, vas, räv, säl,
// hus, ja, duk, häst (ä before two consonants), gås, gul, pil, fyr, bil, båt, ben, lök, öra.
/** an o read as å (stage 10) */
const O_AS_AA = new Set(['som', 'kom', 'sova', 'sover', 'morgon', 'son', 'kol', 'lov', 'mor-gon', 'tolv', 'tom', 'boll', 'dom', 'hon', 'ost-ron']);

/** cut a word into its pieces; returns { pieces, stage, why } (why = the reason of a refusal or of a raised stage) */
function parse(word) {
  const raw = String(word).normalize('NFC');
  const w = raw.toLowerCase().replace(/[-.,!?]/g, '');
  if (!w) return { pieces: [], stage: 0, why: '' };
  if (!/^[a-zåäö]+$/.test(w)) return { pieces: [], stage: 99, why: `"${raw}" holds a sign that is no Swedish letter of åk 1` };
  const why = [];
  let stage = 0;
  const raise = (n, reason) => { if (n > stage) stage = n; if (reason) why.push(reason); };
  if (/ch/.test(w)) raise(99, 'ch is not taught');
  if (/c(?![eiy])/.test(w.replace(/ck/g, 'kk'))) raise(99, 'c not before e, i or y (spoken k)');
  if (/ck/.test(w) || /(bb|dd|ff|gg|kk|ll|mm|nn|pp|rr|ss|tt|vv|jj)/.test(w)) raise(11, 'a doubled consonant or ck (stage 11)');
  if (/ng|nk|gn/.test(w)) raise(12, 'ng / nk / gn (stage 12)');
  if (/sj|skj|stj/.test(w) || /^sk[eiyäö]/.test(w)) raise(13, 'the sj-ljud (stage 13)');
  if (/tj|kj/.test(w) || /^k[eiyäö]/.test(w)) raise(14, 'the tj-ljud or k before a soft vowel at the start (stage 14)');
  if (/^g[eiyäö]/.test(w) || /gj/.test(w) || /^(hj|dj|lj)/.test(w) || /[lr]g/.test(w)) raise(15, 'the j-ljud spelled g, gj, hj, dj, lj or lg / rg (stage 15)');
  if (SHORT_ONE.has(w)) raise(10, 'a short vowel before one consonant (stage 10)');
  if (O_AS_AA.has(w)) raise(10, 'o read as å (stage 10)');
  // two different consonants side by side (stage 3)
  for (let i = 1; i < w.length; i++) if (!VOWELS.has(w[i]) && !VOWELS.has(w[i - 1]) && w[i] !== w[i - 1]) { raise(3, 'two consonants side by side (stage 3)'); break; }
  const pieces = [];
  for (const ch of w) {
    const s = LETTER_STAGE.get(ch);
    if (!s) { raise(99, `"${ch}" is not taught`); pieces.push({ g: ch, stage: 99 }); continue; }
    pieces.push({ g: ch, stage: s });
    raise(s);
  }
  return { pieces, stage, why: why.join(', ') };
}
/** the stage at which a word can be read: a hjärteord of a stage counts from that stage */
function stageOf(word) {
  const w = String(word).normalize('NFC').toLowerCase().replace(/[-.,!?]/g, '');
  if (HEART.has(w)) return { stage: HEART.get(w), heart: true, why: 'hjärteord' };
  const p = parse(word);
  return { stage: p.stage, heart: false, why: p.why };
}
/** may this word be printed for reading or writing on a page of stage N */
function readable(word, N) { return stageOf(word).stage <= N; }
/** the words of a text (letters only; a hyphen stays inside a word) */
const wordsOf = (t) => String(t).normalize('NFC').split(/[^A-Za-zÅÄÖåäö-]+/).map((x) => x.replace(/^-+|-+$/g, '')).filter(Boolean);
/** may a whole text (a sentence) be printed on a page of stage N */
function textReadable(t, N) { return wordsOf(t).every((w) => readable(w, N)); }
/** the words of a text that are NOT readable at stage N, with their reasons */
function unreadable(t, N) { return wordsOf(t).filter((w) => !readable(w, N)).map((w) => `"${w}" (${stageOf(w).why || 'stage ' + stageOf(w).stage})`); }
/** the hjärteord taught up to stage N */
function heartUpTo(N) { return [...HEART.entries()].filter(([, s]) => s <= N).map(([w]) => w); }
/** the letters taught up to stage N */
function lettersUpTo(N) { return [...LETTER_STAGE.entries()].filter(([, s]) => s <= N).map(([c]) => c); }
/** the sounds of a word, one per sound box (a doubled consonant or ck is ONE sound; ng, sj, tj count as one too) */
function sounds(word) {
  const w = String(word).normalize('NFC').toLowerCase().replace(/[-.,!?]/g, '');
  const out = [];
  for (let i = 0; i < w.length;) {
    let g = null;
    for (const G of ['skj', 'stj', 'sj', 'tj', 'kj', 'ck', 'ng']) if (w.startsWith(G, i)) { g = G; break; }
    if (!g && i + 1 < w.length && w[i] === w[i + 1] && !VOWELS.has(w[i])) g = w[i] + w[i];
    if (!g) g = w[i];
    out.push(g); i += g.length;
  }
  return out;
}

module.exports = { SCOPE, LETTER_STAGE, HEART, HEART_LEAVES, SHORT_ONE, O_AS_AA, VOWELS, SOFT, parse, stageOf, readable, wordsOf, textReadable, unreadable, heartUpTo, lettersUpTo, sounds };
