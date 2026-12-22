/**
 * fr-lit-1-scope.js — the 32 sound lessons and one revision (b ou d) of the French CP year (Batch fr-lit-1, 2026-12-21), in the order of the units
 * fr1-lit-premiers-sons … fr1-lit-sons-er-gn-ill-ail-ien (docs/daily-teaching-system/year/YEAR-ADAPT.fr.literacy.md §2).
 *
 * The correspondances graphèmes-phonèmes come from the French readers (scripts/readers/scope.fr.js, 18 stages). A stage
 * holds one to three lessons of the year, so a lesson has its own share of the stage's codes: `gpc`. A word stands on the
 * page of lesson N only when every code of its parse belongs to lessons 1 to N, which is stricter than the stage. The gate
 * (qa/verify-fr-lit-1.js) proves that the lessons of a stage hold exactly the codes and the mots-outils of that stage.
 *
 * d and b never share a lesson (native review of the readers, 2026-12-21): d is lesson 10, b lesson 12, on and an stand on
 * the two sides of b. The revision « b ou d ? » (rev: true, 18.5) teaches nothing new: it comes when both are firm.
 *
 * Codes: "spelling:sound"; `_` = the letter is not heard and is printed grey. `blends`: from this lesson two consonant
 * sounds may stand side by side (livre, porte).
 */
'use strict';
const LESSONS = [
  { n: 1, id: 'a-i-o', stage: 1, name: 'a, i, o', gpc: ['a:a', 'à:a', 'i:i', 'o:o'], heart: ['et', 'est'] },
  { n: 2, id: 'u-e-accent', stage: 1, name: 'u, é', gpc: ['u:u', 'é:é'] },
  { n: 3, id: 'l-r', stage: 1, name: 'l, r', gpc: ['l:l', 'll:l', 'r:r', 'rr:r'] },
  { n: 4, id: 's-m', stage: 2, name: 's, m', gpc: ['s:s', 'ss:s', 'm:m', 'mm:m'], heart: ['un', 'une'] },
  { n: 5, id: 'f-e', stage: 2, name: 'f, e', gpc: ['f:f', 'ff:f', 'e:e', 'e:_'] },
  { n: 6, id: 'ch-ou', stage: 3, name: 'ch, ou', gpc: ['ch:ch', 'ou:ou', 'où:ou'], heart: ['les'] },
  { n: 7, id: 'v-j', stage: 3, name: 'v, j', gpc: ['v:v', 'j:j'] },
  { n: 8, id: 'n-p', stage: 4, name: 'n, p', gpc: ['n:n', 'nn:n', 'p:p', 'pp:p'], heart: ['des'] },
  { n: 9, id: 't', stage: 4, name: 't', gpc: ['t:t', 'tt:t'] },
  { n: 10, id: 'd', stage: 5, name: 'd', gpc: ['d:d', 'dd:d', 's:_', 'x:_', 't:_', 'd:_', 'p:_', 'z:_', 'c:_', 'g:_', 'b:_', 'l:_'], heart: ['c’', 'mes', 'dans'], blends: true },
  { n: 11, id: 'on-om', stage: 6, name: 'on, om', gpc: ['on:on', 'om:on'], heart: ['y', 'ses'] },
  { n: 12, id: 'b', stage: 6, name: 'b', gpc: ['b:b', 'bb:b'] },
  { n: 13, id: 'an-am', stage: 6, name: 'an, am', gpc: ['an:an', 'am:an'] },
  { n: 14, id: 'c-k-qu', stage: 7, name: 'c, k, qu', gpc: ['c:k', 'cc:k', 'k:k', 'ck:k', 'qu:k', 'q:k'], heart: ['tes', 'avec'] },
  { n: 15, id: 'g-gu', stage: 7, name: 'g, gu', gpc: ['g:g', 'gg:g', 'gu:g'] },
  { n: 16, id: 'e-ouvert', stage: 8, name: 'è, ê, e (mer)', gpc: ['è:è', 'ê:è', 'ë:è', 'e:è', 'â:a', 'î:i', 'ô:o', 'û:u', 'ù:u'], heart: ['deux'] },
  { n: 17, id: 'oi', stage: 9, name: 'oi', gpc: ['oi:oi', 'oî:oi'], heart: ['chez'] },
  { n: 18, id: 'eu-oeu', stage: 9, name: 'eu, œu', gpc: ['eu:eu', 'œu:eu'] },
  { n: 18.5, id: 'b-ou-d', stage: 9, name: 'b et d', gpc: ['b:b', 'd:d'], rev: true },
  { n: 19, id: 'z-s-y', stage: 10, name: 'z, s, y', gpc: ['z:z', 's:z', 'x:z', 'y:i'], heart: ['aussi'] },
  { n: 20, id: 'in-im-un', stage: 11, name: 'in, im, un', gpc: ['in:in', 'im:in', 'yn:in', 'ym:in', 'un:un', 'um:un'], heart: ['fait'] },
  { n: 21, id: 'ain-ein', stage: 11, name: 'ain, ein', gpc: ['ain:in', 'aim:in', 'ein:in'] },
  { n: 22, id: 'au-eau', stage: 12, name: 'au, eau', gpc: ['au:o', 'eau:o'], heart: ['ces', 'ce'] },
  { n: 23, id: 'en-em', stage: 12, name: 'en, em', gpc: ['en:an', 'em:an'] },
  { n: 24, id: 'ai-ei-h', stage: 13, name: 'ai, ei, h', gpc: ['ai:è', 'aî:è', 'ei:è', 'h:_', 'th:t'], heart: ['pied', 'cet', 'cette'] },
  { n: 25, id: 'c-cedille', stage: 14, name: 'c, ç', gpc: ['c:s', 'ç:s', 'x:s'], heart: ['monsieur', 'aujourd’hui'] },
  { n: 26, id: 'g-ge', stage: 14, name: 'g, ge', gpc: ['g:j', 'ge:j'] },
  { n: 27, id: 'er-ez-et', stage: 15, name: 'er, ez, et', gpc: ['er:é', 'ez:é', 'et:è'], heart: ['femme'] },
  { n: 28, id: 'gn', stage: 15, name: 'gn', gpc: ['gn:gn'] },
  { n: 29, id: 'ill', stage: 16, name: 'ill', gpc: ['ill:iy', 'ent:_'] },
  { n: 30, id: 'ail-eil-euil', stage: 16, name: 'ail, eil, euil, ouil', gpc: ['ill:y', 'il:y', 'ue:eu', 'œ:eu'] },
  { n: 31, id: 'ien-oin-ph', stage: 17, name: 'ien, oin, ph', gpc: ['ien:ien', 'en:in', 'oin:oin', 'ph:f'] },
  { n: 32, id: 'y-x-w-tion', stage: 18, name: 'y, x, w, tion', gpc: ['y:y', 'oy:oiy', 'ay:èy', 'uy:uiy', 'x:ks', 'x:gz', 'w:ou', 'w:v', 'tion:sion', 'ï:i', 'ch:k', 'm:_', 'f:_', 'sc:s'] },
];
const VOWELS = ['a', 'i', 'o', 'u', 'é', 'e', 'è', 'ou', 'on', 'an', 'in', 'un', 'oi', 'eu', 'oin', 'ien', 'iy', 'oiy', 'èy', 'uiy', 'sion'];
const BLEND = LESSONS.find((l) => l.blends).n;
const lessonOfCode = new Map(); for (const l of LESSONS) for (const g of l.gpc) if (!lessonOfCode.has(g)) lessonOfCode.set(g, l.n);
const lessonOfHeart = new Map(); for (const l of LESSONS) for (const h of l.heart || []) lessonOfHeart.set(h, l.n);
/** the lesson from which a parse can be read */
function lessonOfParse(p) {
  let n = 1, cons = false;
  for (const g of p.split(' ')) {
    const snd = g.split(':')[1]; n = Math.max(n, lessonOfCode.has(g) ? lessonOfCode.get(g) : 99);
    if (snd === '_') continue;
    const c = !VOWELS.includes(snd) && snd !== 'y'; if (c && cons) n = Math.max(n, BLEND); cons = c;
  }
  return n;
}
/** the positions of the letters that are not heard */
function muteOf(p) { const out = []; let k = 0; for (const g of p.split(' ')) { const [sp, snd] = g.split(':'); if (snd === '_') for (let j = 0; j < sp.length; j++) out.push(k + j); k += sp.length; } return out; }
module.exports = { LESSONS, VOWELS, BLEND, lessonOfCode, lessonOfHeart, lessonOfParse, muteOf, byId: Object.fromEntries(LESSONS.map((l) => [l.id, l])) };
