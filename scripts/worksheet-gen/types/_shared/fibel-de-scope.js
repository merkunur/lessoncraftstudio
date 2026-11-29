/**
 * fibel-de-scope.js — the German reading scope as a CHECK (Batch DE-1, Daily Teaching System Stage F-3, 2026-11-29).
 *
 * scripts/readers/scope.de.js lists, stage by stage, the letters and Buchstabengruppen a German Klasse 1 teaches and the
 * Merkwörter of each stage. This file turns that list into a parser: a word is cut into its Buchstaben and
 * Buchstabengruppen the way a Klasse-1 child reads it (the longest group first: sch before s, ei before e and i), each
 * piece gets the stage that teaches it, and the word's stage is the highest of them. A page of stage N may print a word
 * for reading or writing only when that stage is at most N, or when the word is a Merkwort taught up to N.
 *
 * The parser never guesses: a spelling the scope does not teach in Klasse 1 is REFUSED (stage 99) with its reason —
 *   ai / ay / ey (Mai, Hai)                      not a Klasse-1 group
 *   aa / ee / oo (Haar, See, Boot)               the doubled vowel is a Klasse-2 Merkstelle
 *   an inner h after a vowel (Kuh, Uhr, Schuhe)  the Dehnungs-h and the silent h are left to Klasse 2 (scope.de.js);
 *                                                 a word where the inner h is spoken (U-hu, A-horn) is listed in SPOKEN_H
 *   chs (Fuchs, Dachs, sechs)                    ch spoken k: not the ach- or ich-Laut the scope teaches
 *   ph / th / rh                                 foreign spellings
 *   ie spoken i-e (Begonie, Familie, Lilie)      not the long i of ie (IE_SPLIT)
 *   a foreign spelling (Clown, Baby, Comic …)    FOREIGN: spoken against the German letters
 * st and sp are the groups scht / schp only at the START of a word (Stern, Spinne); elsewhere s and t stay two letters
 * (Kis-te, Fens-ter, ist). n before g or k is the group ng / nk (Ring, Bank, Anker, Finger).
 * A word may be given with its Silben ("Ro-se"); the hyphens are ignored by the parser and used by the pages.
 */
'use strict';
const SCOPE = require('../../../readers/scope.de.js');

/** the stage that first teaches each spelling (a spelling with two sounds keeps its first stage) */
const STAGE_OF = new Map();
for (const s of SCOPE.stages) for (const g of s.gpc) { const sp = g.split(':')[0]; if (!STAGE_OF.has(sp)) STAGE_OF.set(sp, s.n); }
/** the Merkwörter: word → the stage that teaches it */
const HEART = new Map();
for (const s of SCOPE.stages) for (const h of s.heart) HEART.set(h.toLowerCase(), s.n);
const GROUPS = ['sch', 'äu', 'eu', 'ei', 'au', 'ie', 'ch', 'ck', 'pf', 'qu', 'ng', 'nk', 'st', 'sp'];
const VOWEL_LETTERS = new Set(['a', 'e', 'i', 'o', 'u', 'ä', 'ö', 'ü', 'y']);
/** words whose inner h is SPOKEN (h at the start of a Silbe after a vowel): allowed from stage 7 */
const SPOKEN_H = new Set(['uhu', 'ahorn', 'oho', 'aha', 'uhus']);
/** ie spoken i-e (two Silben), never the long i */
const IE_SPLIT = /(?:^|[^a-zäöüß])(begonie|dahlie|hortensie|petunie|familie|lilie|linie|ferien|kastanie|geranie|studie|serie|arie|pinie|orchidee|zinnie|azalee|aktie|hostie|mumie|prämie|folie|komödie|tragödie|olympiade|italien|spanien|belgien|australien|asien)/;
/** foreign words spoken against the German letters (never offered for reading) */
const FOREIGN = new Set(['clown', 'baby', 'babys', 'comic', 'comics', 'computer', 'pony', 'ponys', 'teddy', 'jeans', 'handy', 'party', 'cowboy', 'toast', 'team', 'surfen', 'joghurt', 'jogger', 'cello', 'café', 'cafe', 'city', 'show', 'pizza', 'spaghetti', 'zucchini', 'quiz', 'chips', 'chef', 'chance', 'garage', 'orange', 'jongleur', 'ingenieur', 'trainer', 'computer', 'keyboard', 'boxer', 'jazz', 'jeep', 'jet', 'juni', 'jogurt']);
/**
 * Exceptions the stage table cannot see: a word spoken with a letter the scope teaches but in a sound it does not
 * (Baby: the a is spoken e). Pony keeps its y = i (scope stage 19 teaches y:i), so it is NOT here.
 */
const SPOKEN_OTHER = new Set(['baby', 'clown', 'comic', 'computer', 'jeans', 'handy', 'party', 'cowboy', 'toast', 'team', 'show', 'chips', 'chef', 'cello', 'café', 'cafe', 'city']);

/** cut a word into its pieces; returns { pieces: [{g, stage}], stage, why } (why = the reason of a refusal) */
function parse(word) {
  const raw = String(word).normalize('NFC');
  const w = raw.toLowerCase().replace(/-/g, '');
  if (!/^[a-zäöüß]+$/.test(w)) return { pieces: [], stage: 99, why: `"${raw}" holds a sign that is no German letter` };
  if (IE_SPLIT.test(' ' + w)) return { pieces: [], stage: 99, why: `"${raw}": ie spoken i-e, not the long i` };
  const why = [];
  if (/ai|ay|ey/.test(w)) why.push('ai/ay/ey');
  if (/aa|ee|oo/.test(w)) why.push('a doubled vowel (aa, ee, oo)');
  if (/chs/.test(w)) why.push('chs (spoken ks)');
  if (/ph|th|rh/.test(w.replace(/sch/g, '').replace(/ch/g, ''))) why.push('ph/th/rh');
  const pieces = [];
  for (let i = 0; i < w.length;) {
    let g = null;
    for (const G of GROUPS) {
      if (!w.startsWith(G, i)) continue;
      if ((G === 'st' || G === 'sp') && i !== 0) continue;   // scht / schp only at the start of a word
      g = G; break;
    }
    if (!g) g = w[i];
    if (g === 'q') { why.push('q without u'); }
    pieces.push(g); i += g.length;
  }
  // an inner h after a vowel: the Dehnungs-h or a silent h (Kuh, Uhr, Schu-he), unless the word speaks it (U-hu)
  pieces.forEach((g, k) => {
    if (g !== 'h' || k === 0) return;
    const prev = pieces[k - 1];
    if ((VOWEL_LETTERS.has(prev) || ['ei', 'au', 'eu', 'äu', 'ie'].includes(prev)) && !SPOKEN_H.has(w)) why.push('an inner h after a vowel (Dehnungs-h)');
  });
  let stage = 0;
  const out = pieces.map((g) => { const s = STAGE_OF.has(g) ? STAGE_OF.get(g) : 99; if (s === 99) why.push(`"${g}" is not taught`); stage = Math.max(stage, s); return { g, stage: s }; });
  if (SPOKEN_OTHER.has(w)) why.push('spoken against its letters (a foreign word)');
  if (why.length) return { pieces: out, stage: 99, why: `"${raw}": ${[...new Set(why)].join(', ')}` };
  return { pieces: out, stage, why: '' };
}
/** the stage of a word for reading: a Merkwort counts from its own stage, any other word by its letters */
function wordStage(word) {
  const w = String(word).toLowerCase().replace(/-/g, '');
  const p = parse(word);
  const h = HEART.has(w) ? HEART.get(w) : 99;
  return Math.min(p.stage, h);
}
/** may a page of stage N print this word for the child to read or write? */
function readable(word, N) { return wordStage(word) <= N; }
/** every word of a sentence or phrase (letters only); the words a stage-N child cannot read */
function wordsOf(text) { return String(text).normalize('NFC').split(/[^A-Za-zÄÖÜäöüß-]+/).map((x) => x.replace(/^-+|-+$/g, '')).filter(Boolean); }
function unreadable(text, N) { return wordsOf(text).filter((w) => !readable(w, N)); }
/** the Silben of a word given as "Ro-se" (a word without a hyphen is one Silbe) */
const sylls = (w) => String(w).split('-');
const plain = (w) => String(w).replace(/-/g, '');
/** the letters (as pieces) of a word: the target counts only as its own piece (the c of sch is no c) */
function hasPiece(word, g) { return parse(word).pieces.some((p) => p.g === g); }
function firstPiece(word) { const p = parse(word).pieces; return p.length ? p[0].g : ''; }

module.exports = { SCOPE, STAGE_OF, HEART, parse, wordStage, readable, unreadable, wordsOf, sylls, plain, hasPiece, firstPiece, FOREIGN, SPOKEN_H };
