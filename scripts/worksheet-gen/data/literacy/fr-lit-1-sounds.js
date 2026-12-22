/**
 * fr-lit-1-sounds.js — which sounds a child hears in a picture word (Batch fr-lit-1, 2026-12-21), computed from the parse
 * of the word, for the listening tasks of the sound lessons (G1-051). `has(word, sound)` answers true, false or null:
 * null = the sound is there in a way a six-year-old may hear or not (the [a] of « étoile », the [i] of « lion », the [e]
 * of « gilet »), and such a word is never used for that sound, neither as a yes nor as a no.
 *
 * HEAR: the listening work of a lesson. `t` its sounds [sound, as printed on the child's page, without brackets]; `near` for
 * level 3 the pair of sounds that are told apart (the new sound and its neighbour).
 * API: the sign of the sound in the alphabet phonétique, for the teacher's page only (between brackets there, and only there).
 * NEAR: the sounds a child mixes up with a sound: the odd ones out of a listening task come from them once they are known.
 */
'use strict';
const I = require('./fr-lit-1-imagier.js');
/** the closed [o] of « bateau »: only these words are a yes; every other word with an o may be said with the open one */
const CLOSED = new Set('bateau gâteau chapeau seau manteau taureau rideaux marteau vélo robot moto fantôme couteau râteau cadeau pinceau château poireau'.split(' '));
const VOW = new Set(['a', 'i', 'o', 'u', 'é', 'e', 'è', 'ou', 'on', 'an', 'in', 'un', 'oi', 'eu', 'oin', 'ien']);
const list = (w) => I[w].g.split(' ').map((g) => g.split(':'));
// words whose first sound is said [e] by some and [ɛ] by others, or with a sound in between
const EITHER = Object.fromEntries('maison raisin araignée baignoire maîtresse perroquet blaireau'.split(' ').map((w) => [w, ['é', 'è']]));
const HAND = { ...EITHER, coccinelle: ['s', 'k', 'g', 'x'], oignon: ['o', 'oi'], ananas: ['s'], pied: ['é', 'i', 'e'], maïs: ['è', 'i'], paon: ['a', 'o', 'on', 'an'], xylophone: ['s', 'z', 'k', 'g', 'x'], hélicoptère: [], extincteur: ['s', 'k', 'g', 'x'], croissant: [], gland: ['t'], cerf: ['f'], cuillère: ['i', 'l', 'y', 'u', 'iy', 'yy'], tuyau: ['i', 'y', 'u'] };
function has(w, snd) {
  if ((HAND[w] || []).includes(snd)) return null;
  const P = list(w).filter((x) => x[1] !== '_'); const S = P.map((x) => x[1]); const last = P[P.length - 1][0];
  const at = S.indexOf(snd); const semi = (v) => S.some((x, i) => x === v && VOW.has(S[i + 1]));
  switch (snd) {
    case 'oo': return CLOSED.has(w) ? true : S.includes('o') ? null : false;
    case 'a': if (S.some((x) => /^(oi|oin|oiy|èy)$/.test(x))) return null; return at >= 0;
    case 'i': if (semi('i') || S.some((x) => /^(iy|ien|uiy|y)$/.test(x))) return null; return at >= 0;
    case 'u': if (semi('u') || S.includes('uiy')) return null; return at >= 0;
    case 'ou': if (semi('ou') || S.some((x) => /^(oi|oin|oiy)$/.test(x)) || P.some((x) => x[0] === 'w')) return null; return at >= 0;
    case 'é': case 'è': if (last === 'et' || last === 'ai' || S.includes('èy')) return null; return at >= 0;
    case 'eu': if (S.includes('e')) return null; return at >= 0;
    case 'in': if (S.includes('oin') || S.includes('ien') || S.includes('un')) return null; return at >= 0;
    case 's': case 'k': case 'z': if (S.includes('ks') || S.includes('gz')) return null; return at >= 0;
    case 'g': if (S.includes('gz')) return null; return at >= 0;
    case 'n': if (S.includes('gn')) return null; return at >= 0;
    case 'gn': if (S.some((x, i) => x === 'n' && S[i + 1] === 'i' && VOW.has(S[i + 2]))) return null; return at >= 0;
    case 'iy': if (S.includes('y') || semi('i') || S.includes('ien') || S.includes('uiy')) return null; return at >= 0;
    // [y] of ail, eil, euil, ouil; by the sound before it
    case 'ail': case 'eil': case 'euil': case 'ouil': { const k = S.indexOf('y'); return k < 0 || w === 'kayak' ? false : { ail: 'a', eil: 'è', euil: 'eu', ouil: 'ou' }[snd] === S[k - 1]; }
    case 'x': return S.includes('ks');
    case 'yy': if (semi('i') || S.some((x) => /^(iy|ien)$/.test(x))) return null; return S.some((x) => /^(y|oiy|èy|uiy)$/.test(x));
    default: return at >= 0;
  }
}
/** the syllable (0…) that holds the sound, or -1 when the word has it not exactly once or gets no syllable boxes */
function syllableOf(w, snd) {
  const o = I[w]; if (o.m || w === 'nuage' || has(w, snd) !== true) return -1;   // nu-age or nua-ge: both are said
  const ph = { x: ['ks'], yy: ['y', 'oiy', 'èy', 'uiy'], oo: ['o'] }[snd] || [snd];
  const syl = o.s.split('-'); if (syl.length < 2) return -1;
  let pos = 0, hit = -1, n = 0; const L = list(w);
  // a yod opens the next syllable when a vowel is heard after it: cra-yon, tu-yau, o-rei-ller
  for (const [gi, [sp, s]] of L.entries()) { if (ph.includes(s)) { n++; let c = 0; const go = snd === 'yy' && L[gi + 1] && L[gi + 1][1] !== '_' ? sp.length : 0; for (let k = 0; k < syl.length; k++) { if (pos + go < c + syl[k].length) { hit = k; break; } c += syl[k].length; } } pos += sp.length; }
  return n === 1 ? hit : -1;
}
// near: the two sounds of the level 3 task. Never a pair of two sounds that are easily confused and were both met in the
// last three lessons (native review, 2026-12-21): t/d, b/d, ch/j, f/v, on/an, k/g come back later, when both are firm.
const HEAR = {
  'a-i-o': { t: [['a', 'a'], ['i', 'i'], ['o', 'o']], near: [['a', 'a'], ['o', 'o']] },
  'u-e-accent': { t: [['u', 'u'], ['é', 'é']], near: [['u', 'u'], ['i', 'i']] },
  'l-r': { t: [['l', 'l'], ['r', 'r']], near: [['l', 'l'], ['r', 'r']] },
  's-m': { t: [['s', 's'], ['m', 'm']], near: [['s', 's'], ['m', 'm']] },
  'f-e': { t: [['f', 'f']], near: [['f', 'f'], ['r', 'r']] },
  'ch-ou': { t: [['ch', 'ch'], ['ou', 'ou']], near: [['ou', 'ou'], ['u', 'u']] },
  'v-j': { t: [['v', 'v'], ['j', 'j']], near: [['v', 'v'], ['j', 'j']] },
  'n-p': { t: [['n', 'n'], ['p', 'p']], near: [['n', 'n'], ['p', 'p']] },
  t: { t: [['t', 't']], near: [['t', 't'], ['r', 'r']] },
  d: { t: [['d', 'd']], near: [['d', 'd'], ['r', 'r']] },
  'on-om': { t: [['on', 'on']], near: [['on', 'on'], ['ou', 'ou']] },
  b: { t: [['b', 'b']], near: [['b', 'b'], ['p', 'p']] },
  'an-am': { t: [['an', 'an']], near: [['an', 'an'], ['a', 'a']] },
  'c-k-qu': { t: [['k', 'k']], near: [['k', 'k'], ['t', 't']] },
  'g-gu': { t: [['g', 'g']], near: [['g', 'g'], ['f', 'f']] },
  'e-ouvert': { t: [['è', 'è']], near: [['è', 'è'], ['é', 'é']] },
  oi: { t: [['oi', 'oi']], near: [['oi', 'oi'], ['on', 'on']] },
  'eu-oeu': { t: [['eu', 'eu']], near: [['eu', 'eu'], ['u', 'u']] },
  'b-ou-d': { t: [['b', 'b'], ['d', 'd']], near: [['b', 'b'], ['d', 'd']] },
  'z-s-y': { t: [['z', 'z']], near: [['z', 'z'], ['s', 's']] },
  'in-im-un': { t: [['in', 'in']], near: [['in', 'in'], ['an', 'an']] },
  'ain-ein': { t: [['in', 'in']], near: [['in', 'in'], ['on', 'on']] },
  'au-eau': { t: [['oo', 'o']], near: [['oo', 'o'], ['ou', 'ou']] },
  'en-em': { t: [['an', 'an']], near: [['an', 'an'], ['in', 'in']] },
  'ai-ei-h': { t: [['è', 'è']], near: [['è', 'è'], ['i', 'i']] },
  'c-cedille': { t: [['s', 's']], near: [['s', 's'], ['z', 'z']] },
  'g-ge': { t: [['j', 'j']], near: [['j', 'j'], ['ch', 'ch']] },
  'er-ez-et': { t: [['é', 'é']], near: [['é', 'é'], ['i', 'i']] },
  gn: { t: [['gn', 'gn']], near: [['gn', 'gn'], ['n', 'n']] },
  ill: { t: [['iy', 'ille']], near: [['iy', 'ille'], ['l', 'l']] },
  'ail-eil-euil': { t: [['ail', 'ail'], ['eil', 'eil'], ['euil', 'euil'], ['ouil', 'ouille']], near: [['ail', 'ail'], ['eil', 'eil'], ['euil', 'euil'], ['ouil', 'ouille']] },
  'ien-oin-ph': { t: [['f', 'f']], near: [['f', 'f'], ['v', 'v']] },
  'y-x-w-tion': { t: [['yy', 'y']], near: [['yy', 'y'], ['j', 'j']] },
};
const API = { a: 'a', i: 'i', o: 'o', oo: 'o', u: 'y', é: 'e', è: 'ɛ', e: 'ə', ou: 'u', on: 'ɔ̃', an: 'ɑ̃', in: 'ɛ̃', un: 'œ̃', oi: 'wa', eu: 'œ', ch: 'ʃ', j: 'ʒ', gn: 'ɲ', r: 'ʁ', iy: 'ij', y: 'j', yy: 'j', ail: 'aj', eil: 'ɛj', euil: 'œj', ouil: 'uj', ien: 'jɛ̃', oin: 'wɛ̃', x: 'ks' };
const api = (s, w) => `[${s === 'eu' && /^(feu|jeu|bleu|deux|peu)$/.test(w || '') ? 'ø' : API[s] || s}]`;
const NEAR = { f: ['v'], v: ['f'], ch: ['s', 'j'], j: ['ch', 'z'], s: ['z', 'ch'], z: ['s'], p: ['b'], b: ['p'], t: ['d'], d: ['t'], k: ['g', 't'], g: ['k'], gn: ['n'], n: ['m'], m: ['n'], l: ['r'], r: ['l'], on: ['an', 'ou'], an: ['on', 'in'], in: ['an'], oi: ['on', 'in'], eu: ['u', 'oo'], oo: ['ou', 'on'], è: ['é', 'eu'], é: ['i', 'è'], iy: ['l', 'gn'], yy: ['l', 'gn'], ail: ['l'], eil: ['l'], euil: ['l'] };
// ananas: its last s is heard or not, by region. READ: the pictures that may stand beside their printed word; WORDS: those a
// child names alone with this word
const READ = Object.keys(I).filter((w) => w !== 'ananas' && I[w].x !== 1), WORDS = READ.filter((w) => !I[w].x);
/** the words that have sound a and, for sure, none of the sounds others */
const only = (a, others) => WORDS.filter((w) => !(a === 'f' && others.includes('g') && /g/.test(w)) && has(w, a) === true && others.every((b) => b === a || has(w, b) === false || (a === 'gn' && b === 'n' && !list(w).some((g) => g[1] === 'n'))));
/** the words that surely have none of the sounds */
const none = (sounds) => WORDS.filter((w) => sounds.every((b) => has(w, b) === false));
module.exports = { I, has, syllableOf, HEAR, WORDS, READ, only, none, api, NEAR, CLOSED };
