'use strict';
/**
 * rhyme-sound.js — live fix round 8 (2026-12-01, REVIEW-11 and the coordinator's ruling R11-1): two rhyme classes of a bank can RHYME
 * BY SOUND although their ids and spellings differ — fr «-eau» / «-ot» / «-o» are all /o/; «citron» sits beside «camion» / «mouton»;
 * sv «get» rhymes with «raket» / «staket»; nl «maan» with «kraan»; pt «tomate» with «abacate» — and two can NEAR-rhyme: fi «kukka» /
 * «kukko», «kuutio» / «kolmio», «maljakko» / «lepakko», «maapallo» / «talo»; pt «violino» / «-ina»; sv «klocka» / «stock». The pages
 * drew their non-rhyming choices from OTHER classes and tested nothing beyond the class id (or an exact sound string), so a «does not
 * rhyme» picture could rhyme: two right answers. This is the one test, for every rhyme type and face.
 *
 *   clash(ra, rb, loc) → 'rhyme' | 'near' | null — two rimes as the banks write a class's `sound` (IPA from the stressed vowel on, or a
 *   spelled ending like fi «ukka»):
 *     rhyme  — the same sound (length and stress marks aside), or one ends the other (fr «o» / «bo»: the final vowel is the rhyme);
 *              es / it / pt also the same vowels from the stressed one on (assonance counts there, as G1-309 already notes)
 *     near   — the same but for the LAST vowel (kukka / kukko, violino / bailarina, anillo / ardilla); one is the other plus a final
 *              vowel (klocka / stock); fi: the same consonant and final vowel at the end, a doubled consonant read once (kuutio /
 *              kolmio, maljakko / kukko, simpukka / takka, maapallo / talo)
 *   rimeOfWord(word, loc) — a class-less word's rime read from its spelling, for a foil outside every class
 * Gate: qa/verify-livefix-r8.js C47 (the reviewer's pairs fire, correct live rows pass).
 */
const MARKS = /[ːˑˈˌ.'’\-]/gu;
const VSET = new Set([...'aeiouyæøœɑɐɒɔəɛɜɪʊʏɨʉɯɤɵɘɞåäöüɶ']);
const NORMV = { 'ɛ': 'e', 'ɔ': 'o', 'ɐ': 'a', 'ə': 'e', 'ɑ': 'a', 'ɒ': 'o', 'æ': 'a', 'ɪ': 'i', 'ʊ': 'u', 'ʏ': 'y' };
function segs(s) {
  const out = [];
  for (const ch of String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(MARKS, '')) {
    if (/\p{M}/u.test(ch) && out.length) out[out.length - 1] += ch; else if (!/\s/u.test(ch)) out.push(ch);
  }
  return out;
}
/** the segments with stress marks dropped and the length mark kept (a length mark joins its segment) */
function segsLen(x) {
  const out = [];
  for (const ch of String(x == null ? '' : x).toLowerCase().normalize('NFD').replace(/[ˈˌ.'’\-]/gu, '')) {
    if ((/\p{M}/u.test(ch) || ch === 'ː' || ch === 'ˑ') && out.length) out[out.length - 1] += ch; else if (!/\s/u.test(ch)) out.push(ch);
  }
  return out;
}
const isV = (seg) => VSET.has(seg.normalize('NFD')[0]);
const flat = (a) => a.join('');
/** a doubled consonant (kk, ll, tt, kː) is one sound for the comparison */
function collapse(a) { const out = []; for (const s of a) { if (out.length && out[out.length - 1] === s && !isV(s)) continue; out.push(s); } return out; }
const skel = (a) => a.filter(isV).map((s) => { const b = s.normalize('NFD')[0]; return NORMV[b] || b; }).join('');
function clash(ra, rb, loc) {
  if (ra == null || rb == null || ra === '' || rb === '') return null;
  const L = String(loc || 'en').slice(0, 2);
  // one notation per language: the fi banks write a class sound in letters («ukka») and the level-set classes in IPA («ɑllo», «uː»);
  // no writes the one short a as «a» (att, all) and as «ɑ» (ls-and, ls-ass)
  const nrm = (x) => (L === 'fi' ? String(x).replace(/ɑ/g, 'a').replace(/æ/g, 'ä').replace(/ø/g, 'ö').replace(/(\p{L})ː/gu, '$1$1')
    : L === 'no' ? String(x).replace(/ɑ/g, 'a') : x);
  ra = nrm(ra); rb = nrm(rb);
  // the RHYME tier reads the sound as written, length kept (no «ell» / «eːl», fi «ikka» / «ika», «uu» / «annu»: length is a sound)
  const A0 = segsLen(ra), B0 = segsLen(rb);
  if (!A0.length || !B0.length) return null;
  if (flat(A0) === flat(B0)) return 'rhyme';
  // the NEAR tier keeps vowel length (de Krone / Sonne, no «ell» / «eːl»: another vowel, not a near rhyme) and reads a doubled
  // consonant once only where it is the consonant's own length (fi maapallo / talo, it palla / pala, es / pt); in de, nl and the
  // Nordic spellings a doubled consonant marks a short — another — vowel
  const GEM = L === 'fi' || L === 'it' || L === 'es' || L === 'pt';
  const A = GEM ? collapse(segsLen(ra)) : segsLen(ra), B = GEM ? collapse(segsLen(rb)) : segsLen(rb);
  const a = flat(A), b = flat(B);
  // fr: the final vowel is the rhyme — one rime ends the other from a vowel group on (never inside a diphthong)
  if (L === 'fr') {
    const tail = (X, Y) => { const x = flat(X), y = flat(Y); if (!isV(X[0]) || !y.endsWith(x) || x === y) return false; const k = Y.length - X.length; return k > 0 && !isV(Y[k - 1]); };
    if (tail(A, B) || tail(B, A)) return 'rhyme';
  }
  if ((L === 'es' || L === 'it' || L === 'pt') && skel(A).length && skel(A) === skel(B)) return 'rhyme';
  // NEAR: the same with length and doubled consonants read once
  if (a === b) return 'near';
  // equal but for the LAST vowel — an unstressed one after the stressed vowel (kukka / kukko, violino / -ina); never the only vowel
  // of the rime, which is the stressed one (cat / sit share a coda and do not rhyme)
  const groups = (X) => X.reduce((n, t, j) => n + (isV(t) && (j === 0 || !isV(X[j - 1])) ? 1 : 0), 0);
  const blank = (X) => { let i = -1; X.forEach((t, j) => { if (isV(t)) i = j; }); return i < 0 || groups(X) < 2 ? null : flat(X.slice(0, i)) + '_' + flat(X.slice(i + 1)); };
  const ba = blank(A), bb = blank(B);
  if (ba && ba === bb && ba !== '_') return 'near';
  // (live fix round 9, 2026-12-01) es / it / pt: one rime is the other with a vowel before it (it «zaino» / «-ino», pt «-ueca» / «-eca»): the ending a child
  // hears is the same — a near rhyme
  if (L === 'es' || L === 'it' || L === 'pt') {
    const sub = (X, Y) => { const x = flat(X), y = flat(Y); return X.length >= 2 && isV(X[0]) && Y.length > X.length && y.endsWith(x) && isV(Y[Y.length - X.length - 1]); };
    if (sub(A, B) || sub(B, A)) return 'near';
  }
  // one is the other plus a final vowel (klocka / stock)
  const dropV = (X) => (X.length > 1 && isV(X[X.length - 1]) ? flat(X.slice(0, -1)) : null);
  if ((dropV(A) && dropV(A) === b) || (dropV(B) && dropV(B) === a)) return 'near';
  // fi (stress on the first syllable: a rhyme is heard at the end): the same final vowel after the same DOUBLED consonant
  // (lumiukko / lepakko, simpukka / takka) or the same two final vowels (kuutio / kolmio) — one plain consonant is not enough
  // (juna / kana share only «-na»)
  if (L === 'fi' && A.length >= 2 && B.length >= 2 && flat(A.slice(-2)) === flat(B.slice(-2))) {
    const raw = (x) => segs(x);
    const gem = (X) => X.length >= 3 && !isV(X[X.length - 2]) && X[X.length - 2] === X[X.length - 3];
    const vv = (X) => isV(X[X.length - 1]) && isV(X[X.length - 2]);
    if ((gem(raw(ra)) && gem(raw(rb))) || (vv(A) && vv(B))) return 'near';
  }
  return null;
}
/** the rime of a word outside every class, read from its spelling: from the last vowel group (with the vowel group before it when
 *  the word ends in a vowel — the stressed syllable of a trochee), as the spelled class rimes are written */
function rimeOfWord(word, loc) {
  const w = segs(word);
  if (!w.length) return null;
  const L = String(loc || 'en').slice(0, 2);
  // (live fix round 9, 2026-12-01) es / pt / fr / it: the u of «qu» / «gu» before a vowel is part of the consonant (panqueca → «-eca», not «-ueca»)
  const glideU = (i) => (L === 'es' || L === 'pt' || L === 'fr' || L === 'it') && w[i] === 'u' && i > 0 && (w[i - 1] === 'q' || w[i - 1] === 'g') && i + 1 < w.length && isV(w[i + 1]);
  const V = (i) => isV(w[i]) && !glideU(i);
  const groups = [];
  for (let i = 0; i < w.length; ) { if (!V(i)) { i++; continue; } let j = i; while (j < w.length && V(j)) j++; groups.push(i); i = j; }
  if (!groups.length) return null;
  const endsV = isV(w[w.length - 1]);
  const start = endsV && groups.length > 1 && L !== 'fr' ? groups[groups.length - 2] : groups[groups.length - 1];
  return flat(w.slice(start));
}
module.exports = { clash, rimeOfWord, segs };
