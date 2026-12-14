#!/usr/bin/env node
/**
 * The decodability gate of the readers (Daily Teaching System, Part 8.1).
 *
 *   node scripts/readers/gate.js                 checks the word list, its recorded parses and every book
 *   node scripts/readers/gate.js --write         writes scripts/readers/lexicon.en.json from words.en.js (then read it)
 *   node scripts/readers/gate.js --poison        proves each rule: a book or word made wrong on purpose must fail
 *   node scripts/readers/gate.js --list          prints every book with its words by kind (for the reviewer)
 *
 * Rules, decodable books (a book of set N):
 *   F1  every word is in the lexicon with all its correspondences taught by set N, or is a heart word taught by N
 *   F2  a word outside the lexicon is refused (the lexicon is the authority: English cannot be parsed by rule);
 *       the one exception is the ending s on a lexicon word (cats, sits, naps), with the sound English gives it
 *   F3  before the set that teaches blends, a word holds no two consonant letters side by side that each say their own
 *       sound (x and qu count as one unit; the ending s and the word "and" apart)
 *   F4  a book has a cover title and three pages; a page has one or two sentences and 2 to 14 words; from set 5 on
 *       every page has two sentences (one sheet carries three pages, so the later sets must carry more text a page);
 *       the title obeys F1 to F3 too
 *       A set may name its own page (scope.en.js `page`: sets 11 on hold 2 or 3 sentences and up to 16 or 18 words).
 *   F5  a rare word or a word that needs care (words.en.js RARE, CARE) stands in a book only when the book allows it
 *   F6  an ending on a word of the list is read only from the set that teaches it, and spelled as English spells it
 *       (2026-12-13): -ed (jumped, baked, hopped, cried) from the -ed set, -ing (jumping, baking, hopping) from the
 *       -ing set, -es (boxes, wishes, puppies) from the -es set; a short vowel before one consonant doubles it
 *       (hopping, never "hoping" for hop), a silent e drops (baking, never "bakeing")
 *       (2026-12-13, after the US review) the endings come right after silent e: -s/-es at set 11, -ed 12, -ing 13; the
 *       suffixes -er, -est (bigger, nicer, happier) and -ful, -less, -ly (helpful, sadly, happily) at the suffix set,
 *       spelled by the same rules; "goes" is go + es (a heart word ending in o takes -es)
 *   F7  (every book) a page has at most four printed lines of at most 22 characters each (the line fit measured on the
 *       printed page: a fifth line or a longer one pushes the text out of the page or the drawing frame under 110 px)
 *       (2026-12-14) a booklet level may name five lines (LEVELS `lines`: H and I); its pages then obey T4
 *   F8  (2026-12-13) a contraction (can't, it's) is read from the contraction set on, only when it stands in
 *       words.en.js CONTRACTIONS and its two words are readable at the set; a prefix (unpack, refill) is read from the
 *       prefix set on, on a word of three letters or more that is readable at the set
 * Rules, picture readers (levels in LEVELS, in order: A to C the pilot, D to I added 2026-12-13):
 *   T1  every word is a sight word of the level or a level before, decodable by the level's set, a word its page's
 *       picture shows (the adult names the pictures with the child BEFORE reading), or one of the book's new words
 *       (three at most)
 *   T2  every page has a picture, and the picture's word stands in the page's text
 *   T3  a page holds at most the level's words and sentences (A one sentence of 6 words; B 8; C two sentences of 9 in
 *       all; D to I see LEVELS); a book has the level's number of pages (three; G to I: seven, a booklet of two sheets)
 *   T4  (2026-12-14) on a booklet page (G to I) the picture above the text still prints at least 140 px: the size
 *       reader-book.js gives it (page 353 px high, less 62, less the text: lines x type size x 1.3, the type 22 to 30 px
 *       after the longest line). 140 px is the smallest picture a live booklet page printed when H got five lines; a
 *       five-line page passes only when its longest line holds 21 or 22 characters (type 22 or 23 px)
 * Rules of the word list:
 *   L1  lexicon.en.json is exactly what the word list writes (a parse is never edited by hand in the JSON)
 *   L2  every correspondence of a parse is in the scope; the letters of the parse spell the word (a split spelling
 *       such as a_e puts its e after the next letter group: "c:k a_e:ey k:k" spells "cake")
 *   L3  every word has a vowel sound, and a word before the two-syllable set has exactly one (a word with two vowel
 *       sounds is taught at that set)
 *   L4  in a one-syllable word a vowel team or r-controlled spelling the scope teaches (ai, ee, oa, igh, ar, or, er,
 *       oo, ou, oi, aw, air, ear …) is read as ONE unit: "car" is never c-a-r, "rain" never r-a-i-n
 *   L5  (2026-12-13) a letter group a set teaches as one unit (scope.en.js `units`: tch, dge, kn, wr, mb, consonant -le,
 *       tion) is read as one unit in every word that holds it: "match" is never m-a-t-ch, "knot" never k-n-o-t
 *   L6  (2026-12-13) a soft letter (scope.en.js `soft`: c before e, i or y) says its soft sound: "city" is never k-i-t-y
 *
 * In a page's text " | " marks where the line breaks on the printed page (at a phrase, never before a last word alone).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const SCOPE = require('./scope.en.js');
const { WORDS, NAMES, PARSES, EARLY, RARE, CARE, LATER = [], CONTRACTIONS = {} } = require('./words.en.js');
const LEX_FILE = path.join(__dirname, 'lexicon.en.json');

const stageOf = new Map(); const firstSound = new Map(); const FINAL = new Set();
for (const s of SCOPE.stages) { for (const g of s.gpc) { stageOf.set(g, s.n); const sp = g.split(':')[0]; if (!firstSound.has(sp)) firstSound.set(sp, g); } for (const g of s.final || []) FINAL.add(g.split(':')[0]); }
const SPELLINGS = [...firstSound.keys()].filter((x) => !x.includes('_') && !FINAL.has(x)).sort((a, b) => b.length - a.length);
const BLEND_STAGE = SCOPE.stages.find((s) => s.blends).n;
// the set from which a word may hold two vowel sounds, and the set of each ending (none: the scope does not teach it)
const SYLLABLE_STAGE = (SCOPE.stages.find((s) => s.syllables) || { n: 999 }).n;
const ENDING_STAGE = {}; for (const s of SCOPE.stages) for (const e of [...(s.endings || []), ...(s.suffixes || [])]) ENDING_STAGE[e] = s.n;
// (2026-12-13) the set of the contractions, and the set of each prefix (none: the scope does not teach it)
const CONTRACTION_STAGE = (SCOPE.stages.find((s) => s.contractions) || { n: 999 }).n;
const PREFIX_STAGE = {}; for (const s of SCOPE.stages) for (const p of s.prefixes || []) PREFIX_STAGE[p] = s.n;
// the vowel teams and r-controlled spellings of the scope (two letters or more, one vowel sound; a spelling read only at
// the end of a word, such as consonant -le, is no team): L4
const TEAMS = [...new Set(SCOPE.stages.flatMap((s) => s.gpc).filter((g) => { const [sp, ph] = g.split(':'); return sp.length > 1 && !sp.includes('_') && !FINAL.has(sp) && SCOPE.vowels.includes(ph); }).map((g) => g.split(':')[0]))].sort((a, b) => b.length - a.length);
// the letter groups taught as one unit (L5) and the soft letters (L6), from the scope
const UNITS = SCOPE.stages.flatMap((s) => s.units || []).map((p) => new RegExp(p, 'g'));
const SOFT = Object.assign({}, ...SCOPE.stages.map((s) => s.soft || {}));
const GLOSS = Object.assign({}, ...SCOPE.stages.map((s) => s.gloss || {}));
const MAX_LINE = 22; const MAX_LINES = 4;
// T4: the picture of a booklet page, as reader-book.js sizes it on the printed page (published build: page 353 px high)
const BOOKLET_PAGE_H = 353; const BOOKLET_PIC_MIN = 140;
const heartStage = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) heartStage.set(h === 'I' ? 'I' : h.toLowerCase(), s.n);
const isVowel = (ph) => SCOPE.vowels.includes(ph);
const stageName = (n) => (SCOPE.stages.find((s) => s.n === n) || {}).name || '';

/** the default parse: the longest taught spelling first, each with its first sound in the scope */
function defaultParse(word) {
  const w = word.toLowerCase(); const out = [];
  for (let i = 0; i < w.length;) {
    const sp = SPELLINGS.find((x) => w.startsWith(x, i));
    if (!sp) return null;
    out.push(firstSound.get(sp)); i += sp.length;
  }
  return out.join(' ');
}
function entryOf(word, parse) {
  const gs = parse.split(' ');
  const stage = Math.max(...gs.map((g) => stageOf.get(g) || 99));
  const sounds = gs.map((g) => g.split(':')[1]);
  let blend = false; for (let i = 1; i < sounds.length; i++) if (!isVowel(sounds[i]) && !isVowel(sounds[i - 1])) blend = true;
  const early = EARLY[word.toLowerCase()];
  // a word with two vowel sounds (sunset, happy) is read from the two-syllable set on (2026-12-13)
  const two = sounds.filter(isVowel).length > 1 && SYLLABLE_STAGE < 999;
  const at = blend ? Math.max(stage, BLEND_STAGE) : stage;
  return { parse, stage: early || (two ? Math.max(at, SYLLABLE_STAGE) : at), ...(blend ? { blend: true } : {}) };
}
function buildLexicon() {
  const lex = {};
  for (const word of [...WORDS, ...NAMES]) {
    const key = word.toLowerCase();
    const parse = PARSES[key] || defaultParse(word);
    if (!parse) throw new Error('no parse for "' + word + '"');
    lex[key] = Object.assign(entryOf(word, parse), NAMES.includes(word) ? { name: word } : {});
  }
  return lex;
}
// (an apostrophe stays in its word, typed or curly: can't, can’t)
const tokens = (text) => text.replace(/[“”"!?.,|]/g, ' ').replace(/[‘’]/g, "'").split(/\s+/).filter(Boolean);
const norm = (t) => (t === 'I' ? 'I' : t.toLowerCase());
const plain = (text) => text.replace(/\s*\|\s*/g, ' ');
// (what a speaker says inside speech marks ends with its own mark and is still part of ONE sentence: "Quack!" said the duck.)
const sentences = (text) => plain(text).replace(/[“"][^”"]*[”"]/g, 'Q').split(/[.!?]+/).map((x) => x.trim()).filter(Boolean).length;

/** why a word may NOT stand in a decodable book of the set (null = it may) */
function refuseFirst(tok, stage, lex) {
  const w = norm(tok);
  const hs = heartStage.get(w);
  const e = lex[w];
  if (e && e.stage <= stage) return null;
  if (hs !== undefined && hs <= stage) return null;
  if (e) return '"' + tok + '" is taught at set ' + e.stage + (e.blend ? ' (two consonant sounds side by side)' : '');
  if (hs !== undefined) return '"' + tok + '" is a heart word of set ' + hs;
  // the ending s on a word of the list
  if (w.length > 2 && w.endsWith('s') && lex[w.slice(0, -1)]) {
    const b = lex[w.slice(0, -1)]; const last = b.parse.split(' ').pop().split(':')[1];
    // a silent e after a hissing sound (face, page) takes s and says /iz/: the -es set reads it (2026-12-13)
    if (SCOPE.sibilant.includes(last) && silentE(b) && ENDING_STAGE.es) return endingNeed(tok, b, 'es', stage);
    if (SCOPE.sibilant.includes(last)) return '"' + tok + '": English adds -es after ' + last + ', not s';
    const s = SCOPE.unvoiced.includes(last) ? 's:s' : 's:z';
    const need = Math.max(b.stage, stageOf.get(s), 2);
    return need <= stage ? null : '"' + tok + '" (the ending s says ' + s.split(':')[1] + ') is readable from set ' + need;
  }
  const ending = readEnding(w, lex);
  if (ending) return ending.wrong ? '(F6) "' + tok + '": ' + ending.wrong : endingNeed(tok, ending.base, ending.ending, stage);
  // (2026-12-13) a contraction of the list (can't = can + not), and a prefix on a word of the list (unpack, refill)
  if (CONTRACTIONS[w]) {
    if (stage < CONTRACTION_STAGE) return '(F8) "' + tok + '" (a contraction) is readable from set ' + CONTRACTION_STAGE;
    const not = CONTRACTIONS[w].map((p) => refuseFirst(p === 'i' ? 'I' : p, stage, lex)).filter(Boolean);
    return not.length ? '(F8) "' + tok + '": ' + not.join('; ') : null;
  }
  for (const [pre, at] of Object.entries(PREFIX_STAGE)) {
    const base = w.slice(pre.length);
    if (!w.startsWith(pre) || base.length < 3 || refuseFirst(base, 999, lex)) continue;
    if (stage < at) return '(F8) "' + tok + '" (the prefix ' + pre + '-) is readable from set ' + at;
    const r = refuseFirst(base, stage, lex);
    return r ? '(F8) "' + tok + '": ' + r : null;
  }
  return '"' + tok + '" is not in the word list';
}
/** the base word ends in a silent e (bake, face, page): its parse holds a split spelling or a final -ce/-ge */
function silentE(b) { const gs = b.parse.split(' '); const last = gs[gs.length - 1].split(':')[0]; return gs.some((g) => g.split(':')[0].includes('_e')) || FINAL.has(last); }
/** a one-syllable base whose last letter doubles before -ed and -ing: a single short vowel and one consonant letter
 *  (hop, stop, plan), or an r-controlled vowel spelled with two letters (star, stir); never w, x, y */
function doubles(b) {
  const gs = b.parse.split(' ').map((g) => g.split(':'));
  if (gs.filter(([, ph]) => isVowel(ph)).length !== 1) return false;
  const [lsp, lph] = gs[gs.length - 1];
  if (['ar', 'er', 'ir', 'ur', 'or'].includes(lsp)) return true;
  if (gs.length < 2) return false;
  const [vsp, vph] = gs[gs.length - 2];
  return lsp.length === 1 && !'wxy'.includes(lsp) && !isVowel(lph) && vsp.length === 1 && ['ae', 'ih', 'aa', 'uh', 'eh'].includes(vph);
}
function endingNeed(tok, base, ending, stage) {
  const at = ENDING_STAGE[ending];
  if (!at) return '(F6) "' + tok + '": the ending -' + ending + ' is not in the scope';
  const need = Math.max(base.stage, at);
  return need <= stage ? null : '(F6) "' + tok + '" (the ending -' + ending + ') is readable from set ' + need;
}
/** which ending a word that is not in the list carries on a word of the list: { base, ending } or { wrong } */
function readEnding(w, lex) {
  const L = (x) => (lex[x] && !lex[x].name ? lex[x] : null);
  const sib = (b) => SCOPE.sibilant.includes(b.parse.split(' ').pop().split(':')[1]);
  // the endings that start with a vowel (the base doubles, drops its silent e, turns y to i), then (2026-12-13) the
  // suffixes that start with a consonant (only y after a consonant turns to i: happily, never "happyly")
  for (const end of ['ed', 'ing', 'er', 'est']) {
    if (!w.endsWith(end) || w.length < end.length + 2) continue;
    if ((end === 'er' || end === 'est') && !ENDING_STAGE[end]) continue;
    const stem = w.slice(0, -end.length);
    if (L(stem + 'e') && silentE(L(stem + 'e'))) return { base: L(stem + 'e'), ending: end };                     // baked, baking, nicer
    if (end !== 'ing' && stem.endsWith('i') && L(stem.slice(0, -1) + 'y')) return { base: L(stem.slice(0, -1) + 'y'), ending: end }; // cried, happier
    if (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2] && L(stem.slice(0, -1)) && doubles(L(stem.slice(0, -1)))) return { base: L(stem.slice(0, -1)), ending: end }; // hopped, hopping, bigger
    const b = L(stem);
    if (b) {
      if (silentE(b)) return { wrong: 'the silent e drops before -' + end + ' (' + stem.slice(0, -1) + end + ')' };
      if (doubles(b)) return { wrong: 'a short vowel before one consonant doubles it before -' + end + ' (' + stem + stem.slice(-1) + end + ')' };
      if (end !== 'ing' && /[^aeiou]y$/.test(stem)) return { wrong: 'y after a consonant turns to i before -' + end + ' (' + stem.slice(0, -1) + 'i' + end + ')' };
      return { base: b, ending: end };
    }
  }
  for (const end of ['ful', 'less', 'ly']) {
    if (!ENDING_STAGE[end] || !w.endsWith(end) || w.length < end.length + 3) continue;
    const stem = w.slice(0, -end.length);
    if (stem.endsWith('i') && L(stem.slice(0, -1) + 'y') && /[^aeiou]y$/.test(stem.slice(0, -1) + 'y')) return { base: L(stem.slice(0, -1) + 'y'), ending: end }; // happily
    const b = L(stem);
    if (b) return /[^aeiou]y$/.test(stem) ? { wrong: 'y after a consonant turns to i before -' + end + ' (' + stem.slice(0, -1) + 'i' + end + ')' } : { base: b, ending: end };
  }
  if (w.endsWith('ies') && L(w.slice(0, -3) + 'y') && /[^aeiou]y$/.test(w.slice(0, -3) + 'y')) return { base: L(w.slice(0, -3) + 'y'), ending: 'es' };   // puppies, cries
  if (w.endsWith('es') && L(w.slice(0, -2)) && sib(L(w.slice(0, -2))) && !silentE(L(w.slice(0, -2)))) return { base: L(w.slice(0, -2)), ending: 'es' }; // boxes, wishes
  // a heart word that ends in o takes -es (2026-12-13, US review: "goes" is go + es, not a heart word)
  if (w.endsWith('oes') && heartStage.has(w.slice(0, -2)) && ENDING_STAGE.es) return { base: { stage: heartStage.get(w.slice(0, -2)) }, ending: 'es' };
  return null;
}
/** The picture-reader levels, in order (about guided reading levels A to I). `stage`: the decodable set the level
 *  rests on; `words`, `sentences`: what a page holds at most; `sight`: the high-frequency words the level adds (a level
 *  reads the sight words of every level before it too); `grades`: the grades it serves (0 = kindergarten), for the hub
 *  pages and the grade of each book (the first of the two). A to C: the pilot (2026-11-13). D to I (2026-12-13): end of
 *  kindergarten to the end of grade 1 (Level I is the end-of-grade-1 benchmark); their sight words are Dolch and Fry
 *  words of the primer to second-grade lists, added where the level's books need them. After the US review the same
 *  day: E, F, G, H, I rest on the sets of the re-sequenced scope (E on ai/ay, F on oa/ow/oe, G on ar, H on oo/ew/ue, I on
 *  aw/au/all), so from E on the endings -s/-es, -ed and -ing can be sounded out. `pages`: G to I are a longer booklet
 *  (two sheets: a cover and seven pages, up to three sentences a page; built from batch 2 on), A to F a mini-book of
 *  three pages.
 *  (2026-12-14, after the US review of batch 3) H and I were no longer than G (17 and 18 words a page, 80 to 125 words a
 *  book): H now holds 21 words and four sentences a page on five printed lines (`lines`), I 22 words and four
 *  sentences, G unchanged (its live books must not move). Measured on the printed booklet page: five lines of 22
 *  characters hold about 21 words of first-grade text, and keep the picture at 148 px when the longest line has 22
 *  characters (T4); I's 24 words would need a sixth line, which shrinks the picture to 119 px, so I stops at 22. */
const LEVELS = {
  A: { stage: 3, words: 6, sentences: 1, sight: ['I', 'a', 'the', 'see', 'look', 'at', 'like', 'my', 'can', 'go', 'is', 'it', 'in', 'we', 'to', 'and', 'big', 'little'] },
  B: { stage: 7, words: 8, sentences: 1, sight: ['this', 'here', 'you', 'are', 'he', 'she', 'said', 'too', 'very', 'has', 'have', 'not', 'on', 'up', 'no', 'yes'] },
  C: { stage: 8, words: 9, sentences: 2, sight: ['they', 'was', 'with', 'for', 'of', 'what', 'come', 'all', 'when', 'eat', 'eats', 'get', 'put', 'some', 'out', 'day', 'play'] },
  D: { stage: 10, words: 10, sentences: 2, grades: [0, 1], sight: ['away', 'down', 'find', 'one', 'two', 'three', 'where', 'there', 'who', 'now', 'saw', 'good', 'into', 'our', 'new', 'under', 'please', 'do', 'does', 'goes', 'likes', 'looks', 'sees', 'me', 'be', 'by', 'your'] },
  E: { stage: 15, words: 12, sentences: 2, grades: [1, 1], sight: ['after', 'again', 'could', 'would', 'every', 'from', 'give', 'going', 'know', 'old', 'once', 'open', 'over', 'walk', 'were', 'fly', 'how', 'many', 'their', 'want', 'wants', 'water', 'other', 'friend', 'friends', 'mother', 'father', 'people', 'school', 'four'] },
  F: { stage: 17, words: 14, sentences: 2, grades: [1, 1], sight: ['always', 'around', 'because', 'been', 'before', 'both', 'buy', 'call', 'cold', 'first', 'found', 'gave', 'only', 'pull', 'right', 'those', 'use', 'why', 'write', 'warm'] },
  G: { stage: 19, words: 16, sentences: 3, pages: 7, grades: [1, 1], sight: ['about', 'better', 'carry', 'done', 'draw', 'eight', 'fall', 'far', 'full', 'hold', 'hurt', 'kind', 'laugh', 'never', 'own', 'small', 'start', 'today', 'together', 'work', 'world', 'live', 'lives', 'more'] },
  H: { stage: 22, words: 21, sentences: 4, lines: 5, pages: 7, grades: [1, 1], sight: ['animal', 'animals', 'another', 'answer', 'different', 'enough', 'even', 'family', 'great', 'learn', 'story', 'through', 'thought', 'year', 'years', 'earth', 'move', 'moves', 'sometimes', 'something', 'baby', 'babies'] },
  I: { stage: 25, words: 22, sentences: 4, lines: 5, pages: 7, grades: [1, 1], sight: ['above', 'across', 'almost', 'along', 'already', 'began', 'behind', 'between', 'children', 'during', 'early', 'everything', 'heard', 'idea', 'important', 'morning', 'nothing', 'often', 'someone', 'special', 'until', 'without', 'young'] },
};
// a level reads its own sight words and those of every level before it, in the order of LEVELS (2026-12-13: any keys)
const sightOf = (level) => { const out = new Set(); for (const k of Object.keys(LEVELS)) { for (const w of LEVELS[k].sight) out.add(w === 'I' ? 'I' : w.toLowerCase()); if (k === level) break; } return out; };
/** the printed lines of a page (" | " breaks): F7 */
const linesOfPage = (text) => text.split('|').map((x) => x.trim());
const lineFit = (text, where, maxLines = MAX_LINES) => { const ls = linesOfPage(text); const bad = []; if (ls.length > maxLines) bad.push('F7 ' + where + ': ' + ls.length + ' lines (' + maxLines + ' at most)'); for (const l of ls) if ([...l].length > MAX_LINE) bad.push('F7 ' + where + ': the line "' + l + '" holds ' + [...l].length + ' characters (' + MAX_LINE + ' at most)'); return bad; };
/** T4: the px the printed booklet page leaves its picture (reader-book.js: sizeOf, textH, room; a book may still scale
 *  a picture smaller on purpose, the little pumpkin beside the big one) */
const bookletPic = (text) => { const ls = linesOfPage(text); const longest = Math.max(...ls.map((l) => [...l].length)); const size = Math.max(22, Math.min(30, Math.floor(296 / (longest * 0.6)))); return Math.min(BOOKLET_PAGE_H - 62 - Math.ceil(ls.length * size * 1.3), 290); };
const special = (w, b) => ((RARE.includes(w) || CARE.includes(w)) && !(b.allow || []).includes(w) ? (RARE.includes(w) ? 'a rare word' : 'a word that needs care') : null);

function checkBook(b, lex) {
  const bad = [];
  // a book has three pages; a picture reader of a booklet level (G to I) has its level's number (2026-12-13)
  const nPages = (b.series === 'theme' && LEVELS[b.level] && LEVELS[b.level].pages) || 3;
  if (!b.title || !Array.isArray(b.pages) || b.pages.length !== nPages) bad.push('F4/T: a book has a title and ' + nPages + ' pages');
  if (!Array.isArray(b.talk) || b.talk.length < 2 || b.talk.length > 3 || !b.note) bad.push('a book has two or three talk questions and a teacher note');
  for (const [i, text] of (b.pages || []).entries()) if (/\|\s*\S+[.!?"”]*\s*$/.test(text) && tokens(text.split('|').pop()).length < 2) bad.push('page ' + (i + 1) + ': the last line holds one word alone');
  const LV = b.series === 'theme' ? LEVELS[b.level] : null;
  for (const [i, text] of (b.pages || []).entries()) bad.push(...lineFit(text, 'page ' + (i + 1), (LV && LV.lines) || MAX_LINES));
  // T4: a booklet page keeps its picture at 140 px or more on the printed page
  if (LV && LV.pages) for (const [i, text] of (b.pages || []).entries()) { const px = bookletPic(text); if (px < BOOKLET_PIC_MIN) bad.push('T4 page ' + (i + 1) + ': the text leaves the picture ' + px + ' px (' + BOOKLET_PIC_MIN + ' at least: fewer lines, or a longest line of 21 or 22 characters)'); }
  if (b.series === 'first') {
    const st = SCOPE.stages.find((s) => s.n === b.stage);
    if (!st) bad.push('no set ' + b.stage);
    // what a page holds: the set's own `page`, else 2 to 14 words and one or two sentences (two from set 5 on)
    const pg = (st && st.page) || { words: 14, sentences: [b.stage >= 5 ? 2 : 1, 2] };
    for (const [i, text] of [b.title, ...(b.pages || [])].entries()) {
      const ts = tokens(text);
      if (i > 0 && (ts.length < 2 || ts.length > pg.words)) bad.push('F4 page ' + i + ': ' + ts.length + ' words');
      if (i > 0 && sentences(text) > pg.sentences[1]) bad.push('F4 page ' + i + ': ' + sentences(text) + ' sentences');
      if (i > 0 && sentences(text) < pg.sentences[0]) bad.push('F4 page ' + i + ': one sentence (from set 5 on a page has two)');
      for (const t of ts) {
        const r = refuseFirst(t, b.stage, lex); if (r) bad.push('F1 ' + (i ? 'page ' + i : 'title') + ': ' + r);
        const sp = special(norm(t), b); if (sp) bad.push('F5 ' + (i ? 'page ' + i : 'title') + ': "' + t + '" is ' + sp);
      }
    }
    if (b.pics || b.cover) bad.push('a decodable book carries no picture (the child draws)');
  } else if (b.series === 'theme') {
    const L = LEVELS[b.level];
    if (!L) { bad.push('no level ' + b.level); return bad; }
    const sight = sightOf(b.level); const nw = new Set((b.newWords || []).map((x) => x.toLowerCase()));
    if (nw.size > 3) bad.push('T1: ' + nw.size + ' new words (three at most)');
    if (!b.cover || !Array.isArray(b.pics) || b.pics.length !== nPages) bad.push('T2: a picture reader has a cover picture and one picture a page');
    const usedNew = new Set();
    for (const [i, text] of [b.title, ...(b.pages || [])].entries()) {
      const ts = tokens(text);
      const carried = new Set(i > 0 && b.pics && b.pics[i - 1] ? b.pics[i - 1].words.map((x) => x.toLowerCase()) : (b.cover && b.cover.words) || []);
      if (i > 0) {
        if (ts.length > L.words) bad.push('T3 page ' + i + ': ' + ts.length + ' words (level ' + b.level + ': ' + L.words + ' at most)');
        if (sentences(text) > L.sentences) bad.push('T3 page ' + i + ': ' + sentences(text) + ' sentences');
        if (b.pics && b.pics[i - 1] && !b.pics[i - 1].words.some((w) => ts.map(norm).includes(w.toLowerCase()))) bad.push('T2 page ' + i + ': the word of its picture (' + b.pics[i - 1].words.join(', ') + ') is not in the text');
      }
      for (const t of ts) {
        const w = norm(t);
        // a new word counts as used wherever it stands, also where a picture carries it (tow in a tow truck, 2026-12-13)
        if (nw.has(w)) { usedNew.add(w); continue; }
        if (sight.has(w) || carried.has(w)) continue;
        if (!refuseFirst(t, L.stage, lex)) continue;
        bad.push('T1 ' + (i ? 'page ' + i : 'title') + ': "' + t + '" is no sight word of level ' + b.level + ', not decodable by set ' + L.stage + ', not shown by the picture and no new word');
      }
    }
    for (const w of nw) if (!usedNew.has(w)) bad.push('T1: the new word "' + w + '" stands nowhere in the book');
  } else bad.push('series ' + b.series);
  return bad;
}
/** the letters a parse spells: a split spelling x_y (a_e in "cake") puts x where it stands and y after the next letter
 *  group, so "c:k a_e:ey k:k" spells c-a-k-e (added 2026-11-20 for set 10, silent e) */
function spellOf(gs) {
  let out = ''; let tail = '';
  for (const g of gs) {
    const sp = g.split(':')[0];
    if (sp.includes('_')) { const [a, b] = sp.split('_'); out += tail + a; tail = b; } else { out += sp + tail; tail = ''; }
  }
  return out + tail;
}
/** the letter positions each group of a parse covers (as spellOf places them; a split spelling covers two places) */
function coverOf(gs) {
  const out = []; let pos = 0; let tail = null;
  for (const g of gs) {
    const sp = g.split(':')[0]; const c = new Set();
    if (sp.includes('_')) { const [a, b] = sp.split('_'); for (let k = 0; k < a.length; k++) c.add(pos + k); pos += a.length; out.push(c); tail = { c, len: b.length }; continue; }
    for (let k = 0; k < sp.length; k++) c.add(pos + k); pos += sp.length; out.push(c);
    if (tail) { for (let k = 0; k < tail.len; k++) tail.c.add(pos + k); pos += tail.len; tail = null; }
  }
  if (tail) for (let k = 0; k < tail.len; k++) tail.c.add(pos + k);
  return out;
}
function checkLexicon(lex) {
  const bad = [];
  for (const [w, e] of Object.entries(lex)) {
    const gs = e.parse.split(' ');
    for (const g of gs) if (!stageOf.has(g)) bad.push('L2 "' + w + '": ' + g + ' is no correspondence of the scope');
    if (spellOf(gs) !== w) bad.push('L2 "' + w + '": the parse spells "' + spellOf(gs) + '"');
    const v = gs.filter((g) => isVowel(g.split(':')[1])).length;
    if (v < 1 || (e.stage < SYLLABLE_STAGE && v !== 1)) bad.push('L3 "' + w + '": ' + v + ' vowel sounds');
    // L4: a one-syllable word reads every vowel team and r-controlled spelling in it as one unit
    if (v === 1 && spellOf(gs) === w) {
      const cover = coverOf(gs);
      for (const t of TEAMS) for (let s = w.indexOf(t); s >= 0; s = w.indexOf(t, s + 1)) {
        if (!cover.some((c) => [...t].every((_, k) => c.has(s + k)))) bad.push('L4 "' + w + '": "' + t + '" is not read as one unit (' + e.parse + ')');
      }
    }
    if (spellOf(gs) !== w) continue;
    const cover = coverOf(gs);
    // L5: a letter group taught as one unit (tch, kn, consonant -le …) is one group of the parse, in any word
    for (const re of UNITS) for (const m of w.matchAll(re)) {
      const unit = m[1] || m[0]; const at = m.index + m[0].lastIndexOf(unit);
      if (!cover.some((c) => c.size === unit.length && [...unit].every((_, k) => c.has(at + k)))) bad.push('L5 "' + w + '": "' + unit + '" is not read as one unit (' + e.parse + ')');
    }
    // L6: a soft letter before e, i or y says its soft sound (c in city)
    gs.forEach((g, i) => { const [sp, ph] = g.split(':'); const pos = Math.min(...cover[i]); if (SOFT[sp] && cover[i].size === 1 && 'eiy'.includes(w[pos + 1] || '-') && ph !== SOFT[sp]) bad.push('L6 "' + w + '": "' + sp + '" before ' + w[pos + 1] + ' says /' + SOFT[sp] + '/ (' + e.parse + ')'); });
  }
  return bad;
}
/** the words of a book by kind, as the book prints them (a name keeps its capital), for the companion page */
function wordsOf(b, lex) {
  const seen = new Set(); const out = { decodable: [], heart: [], sight: [], picture: [], new: [] };
  const stage = b.series === 'first' ? b.stage : LEVELS[b.level].stage; const sight = b.series === 'theme' ? sightOf(b.level) : new Set();
  const nw = new Set((b.newWords || []).map((x) => x.toLowerCase()));
  // a new word prints as the book spells it in `newWords` (a name keeps its capital: Mexico, Canada; 2026-12-14)
  const nwSpelled = new Map((b.newWords || []).map((x) => [x.toLowerCase(), x]));
  for (const [i, text] of [b.title, ...b.pages].entries()) for (const t of tokens(text)) {
    const w = norm(t); if (seen.has(w)) continue; seen.add(w);
    const shown = lex[w] && lex[w].name && /^[A-Z]/.test(t) ? lex[w].name : w;
    const carried = b.series === 'theme' && (i > 0 ? b.pics[i - 1].words : (b.cover.words || [])).map((x) => x.toLowerCase()).includes(w);
    // a heart word spelled like another word carries its gloss: live (we live here) (scope.en.js `gloss`, 2026-12-13)
    if (b.series === 'first') { const heart = heartStage.has(w) && !(lex[w] && lex[w].stage <= stage); (heart ? out.heart : out.decodable).push(heart && GLOSS[w] ? shown + ' (' + GLOSS[w] + ')' : shown); }
    else if (nw.has(w)) out.new.push(nwSpelled.get(w) || shown); else if (carried) out.picture.push(shown); else if (sight.has(w)) out.sight.push(shown); else out.decodable.push(shown);
  }
  return out;
}
/** six words of the book's own set that are NOT in the book: read before the book is opened (decodable books only) */
function warmUp(b, lex) {
  if (b.series !== 'first') return [];
  const inBook = new Set([b.title, ...b.pages].flatMap((t) => tokens(t).map(norm)));
  // a set that teaches an ending has no words of its own in the list: its warm-up words are named in the scope (`warm`)
  const st = SCOPE.stages.find((s) => s.n === b.stage);
  if (st && st.warm) return st.warm.filter((w) => !inBook.has(w)).slice(0, 6);
  const pool = Object.keys(lex).filter((w) => lex[w].stage === b.stage && !lex[w].name && !inBook.has(w) && !RARE.includes(w) && !CARE.includes(w) && !EARLY[w] && !LATER.includes(w));
  const step = Math.max(1, Math.floor(pool.length / 6));
  return pool.filter((_, i) => i % step === 0).slice(0, 6);
}
module.exports = { SCOPE, LEVELS, readEnding, buildLexicon, checkBook, checkLexicon, wordsOf, warmUp, stageName, refuseFirst, tokens, plain, heartStage };

if (require.main === module) {
  const arg = (k) => process.argv.includes('--' + k);
  const built = buildLexicon();
  const text = JSON.stringify(built, null, 1) + '\n';
  if (arg('write')) { fs.writeFileSync(LEX_FILE, text); console.log('lexicon: ' + Object.keys(built).length + ' words → ' + path.relative(process.cwd(), LEX_FILE)); process.exit(0); }
  let fails = 0; const fail = (m) => { fails++; console.log('FAIL  ' + m); };
  if (!fs.existsSync(LEX_FILE) || fs.readFileSync(LEX_FILE, 'utf8').replace(/\r\n/g, '\n') !== text) fail('L1 lexicon.en.json is not what the word list writes (node scripts/readers/gate.js --write)');
  const lex = fs.existsSync(LEX_FILE) ? JSON.parse(fs.readFileSync(LEX_FILE, 'utf8')) : built;
  for (const m of checkLexicon(lex)) fail(m);
  const books = require('./books.en.js');
  const ids = new Set();
  for (const b of books) { if (ids.has(b.id)) fail(b.id + ' stands twice'); ids.add(b.id); for (const m of checkBook(b, lex)) fail(b.id + ': ' + m); }
  // the warm-up words a set names (the ending sets): readable at the set, and not before it (they practise its ending)
  for (const s of SCOPE.stages) for (const w of s.warm || []) { const r = refuseFirst(w, s.n, lex); if (r) fail('W set ' + s.n + ' warm-up: ' + r); else if (!refuseFirst(w, s.n - 1, lex)) fail('W set ' + s.n + ' warm-up: "' + w + '" is readable before the set'); }
  // two levels never share a sight word (a level reads those of the levels before it)
  { const seen = new Map(); for (const [k, L] of Object.entries(LEVELS)) for (const w of L.sight) { if (seen.has(w)) fail('sight word "' + w + '" stands in level ' + seen.get(w) + ' and level ' + k); else seen.set(w, k); } }
  if (arg('list')) for (const b of books) { const w = wordsOf(b, lex); console.log('\n' + b.id + ' [' + (b.series === 'first' ? 'set ' + b.stage + ': ' + stageName(b.stage) : 'level ' + b.level) + '] ' + b.title + '\n  ' + b.pages.map(plain).join(' / ') + '\n  ' + Object.entries(w).filter(([, v]) => v.length).map(([k, v]) => k + ': ' + v.join(' ')).join(' · ') + (b.series === 'first' ? '\n  warm up: ' + warmUp(b, lex).join(' ') : '')); }
  if (arg('poison')) {
    const clone = (x) => JSON.parse(JSON.stringify(x));
    const first = () => clone(books.find((b) => b.series === 'first' && b.stage === 3));
    const late = () => clone(books.find((b) => b.series === 'first' && b.stage >= 5));
    const theme = () => clone(books.find((b) => b.series === 'theme' && b.level === 'A'));
    // a booklet of the given level: a live G booklet moved to that level (its own words stay readable at H and I)
    const booklet = (level) => Object.assign(clone(books.find((b) => b.series === 'theme' && b.level === 'G')), { level });
    const P = [
      ['a word of a later set (ship at set 3)', 'F1', () => { const b = first(); b.pages[0] = 'Kit sat on a ship.'; return checkBook(b, lex); }],
      ['a heart word of a later set (said at set 3)', 'F1', () => { const b = first(); b.pages[1] = 'A dog said no.'; return checkBook(b, lex); }],
      ['a word outside the list (house)', 'F1', () => { const b = first(); b.pages[2] = 'Kit hid in a house.'; return checkBook(b, lex); }],
      ['a blend before the blend set (frog at set 8)', 'F1', () => { const l = clone(lex); l.frog = entryOf('frog', defaultParse('frog')); const b = first(); b.stage = 8; b.pages[0] = 'A frog sat on a mat. | It is big.'; return checkBook(b, l); }],
      ['an ending s that says z before s:z is taught (dogs at set 3)', 'F1', () => { const b = first(); b.pages[1] = 'The dogs got on the mat.'; return checkBook(b, lex); }],
      ['-s after a hissing sound (boxs)', 'F1', () => { const b = first(); b.stage = 8; b.pages[1] = 'The boxs fell. | It is bad.'; return checkBook(b, lex); }],
      ['a page of fifteen words', 'F4', () => { const b = first(); b.pages[0] = 'Kit sat on a mat and a dog sat on it and a cat sat.'; return checkBook(b, lex); }],
      ['three sentences on a page', 'F4', () => { const b = first(); b.pages[0] = 'Kit sat. A dog sat. A cat sat.'; return checkBook(b, lex); }],
      ['one sentence on a page of set 5 or later', 'F4', () => { const b = late(); b.pages[0] = tokens(b.pages[0].split(/[.!?]/)[0]).join(' ') + '.'; return checkBook(b, lex); }],
      ['a rare word (cot)', 'F5', () => { const b = first(); b.pages[0] = 'Kit the cat sat on a cot.'; return checkBook(b, lex); }],
      ['a word that needs care (hit)', 'F5', () => { const b = first(); b.pages[1] = 'A dog hit the mat.'; return checkBook(b, lex); }],
      ['one word alone on the last line', 'alone', () => { const b = first(); b.pages[0] = 'Kit the cat sat on a | mat.'; return checkBook(b, lex); }],
      ['a picture in a decodable book', 'no picture', () => { const b = first(); b.cover = { theme: 'animals', noun: 'cat', words: [] }; return checkBook(b, lex); }],
      ['a title with an untaught word', 'F1 title', () => { const b = first(); b.title = 'Kit and the Fish'; return checkBook(b, lex); }],
      ['picture reader: a word nobody carries (elephant with a cat picture)', 'T1', () => { const b = theme(); b.pages[0] = 'I see a cat and an elephant.'; return checkBook(b, lex); }],
      ['picture reader: the picture word is not in the text', 'T2', () => { const b = theme(); b.pages[1] = 'I see it.'; return checkBook(b, lex); }],
      ['picture reader: seven words at level A', 'T3', () => { const b = theme(); b.pages[2] = 'I see a big big big fish.'; return checkBook(b, lex); }],
      ['picture reader: four new words', 'T1', () => { const b = theme(); b.newWords = ['pets', 'one', 'two', 'three']; return checkBook(b, lex); }],
      ['picture reader: a new word that stands nowhere', 'T1', () => { const b = theme(); b.newWords = (b.newWords || []).concat(['house']); return checkBook(b, lex); }],
      ['lexicon: a parse with a correspondence the scope lacks', 'L2', () => checkLexicon(Object.assign(clone(lex), { cat: { parse: 'c:ch a:ae t:t', stage: 3 } }))],
      ['lexicon: a parse that spells another word', 'L2', () => checkLexicon(Object.assign(clone(lex), { cat: { parse: 'c:k a:ae p:p', stage: 3 } }))],
      ['lexicon: two vowel sounds at set 5', 'L3', () => checkLexicon(Object.assign(clone(lex), { rabid: { parse: 'r:r a:ae b:b i:ih d:d', stage: 5 } }))],
      ['lexicon: a parse without a vowel (get read as ge + t)', 'L3', () => checkLexicon(Object.assign(clone(lex), { get: { parse: 'ge:j t:t', stage: 10 } }))],
      ['lexicon: a split spelling that spells another word (cake read as c a_e t)', 'L2', () => checkLexicon(Object.assign(clone(lex), { cake: { parse: 'c:k a_e:ey t:t', stage: 10 } }))],
      ['lexicon: a split spelling with its e counted twice (cake read as c a_e k e)', 'L2', () => checkLexicon(Object.assign(clone(lex), { cake: { parse: 'c:k a_e:ey k:k e:eh', stage: 10 } }))],
      ['a silent-e word before set 10 (cake at set 9)', 'F1', () => { const b = first(); b.stage = 9; b.pages[0] = 'Kit sat on a cake. | It was big.'; return checkBook(b, lex); }],
      // grades 1 to 3 (2026-12-13, re-sequenced after the US review): every mechanism of sets 11 to 34 before its set,
      // and every wrong parse or spelling of it; then the line fit, the page sizes and the booklet levels
      ['the ending -es before its set (boxes at set 10)', 'F6', () => { const b = first(); b.stage = 10; b.pages[0] = 'Kit sat on the boxes. | It was fun.'; return checkBook(b, lex); }],
      ['the ending -ed before its set (jumped at set 11)', 'F6', () => { const b = first(); b.stage = 11; b.pages[0] = 'Kit jumped up. | It was fun.'; return checkBook(b, lex); }],
      ['the ending -ing before its set (jumping at set 12)', 'F6', () => { const b = first(); b.stage = 12; b.pages[0] = 'Kit is jumping. | It is fun.'; return checkBook(b, lex); }],
      ['a short vowel not doubled (runing at set 13)', 'F6', () => { const b = first(); b.stage = 13; b.pages[0] = 'Kit is runing. | It is fun.'; return checkBook(b, lex); }],
      ['a silent e kept before -ing (bakeing at set 13)', 'F6', () => { const b = first(); b.stage = 13; b.pages[0] = 'Mom is bakeing a cake. | It is fun.'; return checkBook(b, lex); }],
      ['y not turned to i before -ed (cryed at set 22)', 'F6', () => { const b = first(); b.stage = 22; b.pages[0] = 'The pup cryed. | It was sad.'; return checkBook(b, lex); }],
      ['"goes" before the -es set (goes at set 10)', 'F6', () => { const b = first(); b.stage = 10; b.pages[0] = 'Kit goes to bed. | It is late.'; return checkBook(b, lex); }],
      ['a two-syllable word before its set (sunset at set 13)', 'F1', () => { const b = first(); b.stage = 13; b.pages[0] = 'Kit sat at sunset. | It was fun.'; return checkBook(b, lex); }],
      ['a vowel-team word before its set (rain at set 14)', 'F1', () => { const b = first(); b.stage = 14; b.pages[0] = 'Kit sat in the rain. | It was wet.'; return checkBook(b, lex); }],
      ['an r-controlled word before its set (car at set 18)', 'F1', () => { const b = first(); b.stage = 18; b.pages[0] = 'Kit sat in a car. | It was red.'; return checkBook(b, lex); }],
      ['lexicon: a vowel team read as two vowels (rain = r a i n)', 'L3', () => checkLexicon(Object.assign(clone(lex), { rain: { parse: 'r:r a:ae i:ih n:n', stage: 11 } }))],
      ['lexicon: an r-controlled vowel read as a short vowel and r (car = c a r)', 'L4', () => checkLexicon(Object.assign(clone(lex), { car: { parse: 'c:k a:ae r:r', stage: 19 } }))],
      ['lexicon: or read as a short o and r (corn = c o r n)', 'L4', () => checkLexicon(Object.assign(clone(lex), { corn: { parse: 'c:k o:aa r:r n:n', stage: 20 } }))],
      ['a -tch word before its set (match at set 25)', 'F1', () => { const b = first(); b.stage = 25; b.pages[0] = 'Kit got the match. | It was fun.'; return checkBook(b, lex); }],
      ['lexicon: tch read as t and ch (match = m a t ch)', 'L5', () => checkLexicon({ match: { parse: 'm:m a:ae t:t ch:ch', stage: 26 } })],
      ['lexicon: dge read as d and ge (badge = b a d ge)', 'L5', () => checkLexicon({ badge: { parse: 'b:b a:ae d:d ge:j', stage: 26 } })],
      ['a soft c before its set (city at set 25)', 'F1', () => { const b = first(); b.stage = 25; b.pages[0] = 'Kit is in the city. | It is fun.'; return checkBook(b, lex); }],
      ['lexicon: c before i read as /k/ (city = c:k i t y)', 'L6', () => checkLexicon({ city: { parse: 'c:k i:ih t:t y:iy', stage: 26 } })],
      ['a silent letter before its set (knot at set 26)', 'F1', () => { const b = first(); b.stage = 26; b.pages[0] = 'Kit got a knot. | It was big.'; return checkBook(b, lex); }],
      ['lexicon: kn read as k and n (knot = k n o t)', 'L5', () => checkLexicon({ knot: { parse: 'k:k n:n o:aa t:t', stage: 27 } })],
      ['lexicon: mb read as m and b (lamb = l a m b)', 'L5', () => checkLexicon({ lamb: { parse: 'l:l a:ae m:m b:b', stage: 27 } })],
      ['a consonant -le word before its set (little at set 27)', 'F1', () => { const b = first(); b.stage = 27; b.pages[0] = 'Kit sat on a little mat. | It was fun.'; return checkBook(b, lex); }],
      ['lexicon: consonant -le read as l and e (little = l i t t l e)', 'L5', () => checkLexicon({ little: { parse: 'l:l i:ih t:t t:t l:l e:eh', stage: 28 } })],
      ['an air word before its set (chair at set 28)', 'F1', () => { const b = first(); b.stage = 28; b.pages[0] = 'Kit sat on a chair. | It was fun.'; return checkBook(b, lex); }],
      ['lexicon: air read as ai and r (hair = h ai r)', 'L4', () => checkLexicon({ hair: { parse: 'h:h ai:ey r:r', stage: 29 } })],
      ['ea as in bread before its set (bread at set 29)', 'F1', () => { const b = first(); b.stage = 29; b.pages[0] = 'Kit sat on the bread. | It was fun.'; return checkBook(b, lex); }],
      ['a contraction before its set (can\'t at set 30)', 'F8', () => { const b = first(); b.stage = 30; b.pages[0] = 'Kit can\'t sit. | It is sad.'; return checkBook(b, lex); }],
      ['a possessive is no contraction of the list (Meg\'s)','not in the word list', () => { const b = first(); b.stage = 34; b.pages[0] = 'Kit sat. | Meg\'s cat sat.'; return checkBook(b, lex); }],
      ['a prefix before its set (unpack at set 31)', 'F8', () => { const b = first(); b.stage = 31; b.pages[0] = 'Kit can unpack. | It is fun.'; return checkBook(b, lex); }],
      ['a prefix on a word outside the list (unblick)', 'not in the word list', () => { const b = first(); b.stage = 34; b.pages[0] = 'Kit can unblick. | It is fun.'; return checkBook(b, lex); }],
      ['a suffix before its set (helpful at set 32)', 'F6', () => { const b = first(); b.stage = 32; b.pages[0] = 'Kit is helpful. | It is fun.'; return checkBook(b, lex); }],
      ['a short vowel not doubled before -er (biger at set 33)', 'F6', () => { const b = first(); b.stage = 33; b.pages[0] = 'Kit is biger. | It is fun.'; return checkBook(b, lex); }],
      ['y not turned to i before -ly (happyly at set 33)', 'F6', () => { const b = first(); b.stage = 33; b.pages[0] = 'Kit naps happyly. | It is fun.'; return checkBook(b, lex); }],
      ['-tion before its set (action at set 33)', 'F1', () => { const b = first(); b.stage = 33; b.pages[0] = 'Kit is in action. | It is fun.'; return checkBook(b, lex); }],
      ['lexicon: -tion read as t i o n (action = a c t i o n)', 'L5', () => checkLexicon({ action: { parse: 'a:ae c:k t:t i:ih o:aa n:n', stage: 34 } })],
      ['a page of five printed lines', 'F7', () => { const b = first(); b.pages[0] = 'Kit sat. | Kit sat. | Kit sat. | A dog | sat on it.'; return checkBook(b, lex); }],
      ['a printed line of 23 characters', 'F7', () => { const b = late(); b.pages[0] = 'Ben sat on the big red log. | It is fun.'; return checkBook(b, lex); }],
      ['a page of 17 words at set 11', 'F4', () => { const b = first(); b.stage = 11; b.pages[0] = 'Kit sat on a mat. | Kit sat on a mat. | Kit sat on | a big mat.'; return checkBook(b, lex); }],
      ['picture reader: eleven words at level D', 'T3', () => { const b = theme(); b.level = 'D'; b.pages[0] = 'I see a cat. | I see a big, | big, big cat.'; return checkBook(b, lex); }],
      ['picture reader: a sight word of level E in a level D book (again)', 'T1', () => { const b = theme(); b.level = 'D'; b.pages[0] = 'I see a cat again.'; return checkBook(b, lex); }],
      ['picture reader: a level G book of three pages (G is a booklet of seven)', '7 pages', () => { const b = theme(); b.level = 'G'; return checkBook(b, lex); }],
      // (2026-12-14) the longer pages of H and I: 21 words and four sentences on five lines, the picture kept at 140 px
      ['picture reader: 22 words on a level H page', 'T3', () => { const b = booklet('H'); b.pages[0] = 'I see a cat and a dog. | I see a cat and a dog. | I see a cat. I see | a dog.'; return checkBook(b, lex); }],
      ['picture reader: 23 words on a level I page', 'T3', () => { const b = booklet('I'); b.pages[0] = 'I see a cat and a dog. | I see a cat and a dog. | I see a cat. I see | a big dog.'; return checkBook(b, lex); }],
      ['picture reader: five sentences on a level H page', 'T3', () => { const b = booklet('H'); b.pages[0] = 'I see a cat. I see it. | I see a cat. I see it. | I see a big cat.'; return checkBook(b, lex); }],
      ['picture reader: six lines on a level H page', 'F7', () => { const b = booklet('H'); b.pages[0] = 'I see a cat. | I see it. | I see a cat. | I see it. | I see a big | cat and a dog.'; return checkBook(b, lex); }],
      ['picture reader: five lines on a level G page (G keeps four)', 'F7', () => { const b = booklet('G'); b.pages[0] = 'I see a cat and a dog. | I see a cat. | I see a dog. | I see a cat. | I see it.'; return checkBook(b, lex); }],
      ['picture reader: five short lines on a level H page (larger type: the picture under 140 px)', 'T4', () => { const b = booklet('H'); b.pages[0] = 'I see a cat. | I see a dog. | I see a cat. | I see a dog. | I see it.'; return checkBook(b, lex); }],
    ];
    let caught = 0;
    for (const [name, rule, run] of P) { const got = run(); if (got.some((m) => m.includes(rule))) caught++; else fail('POISON not caught: ' + name + ' (wanted ' + rule + '; got ' + (got.join(' | ') || 'nothing') + ')'); }
    // the other direction: a CORRECT split spelling must pass (a gate that refused every a_e word would also catch the poisons above)
    const OK = [
      ['lexicon: a split spelling that spells its word (cake = c a_e k)', () => checkLexicon({ cake: { parse: 'c:k a_e:ey k:k', stage: 10 } })],
      ['lexicon: a split spelling at the start of a word (ate = a_e t)', () => checkLexicon({ ate: { parse: 'a_e:ey t:t', stage: 10 } })],
      ['lexicon: a split spelling after a digraph (white = wh i_e t)', () => checkLexicon({ white: { parse: 'wh:w i_e:ay t:t', stage: 10 } })],
      ['a silent-e word in a book of set 10 (cake)', () => [refuseFirst('cake', 10, lex)].filter(Boolean)],
      // (2026-12-13) each new mechanism read where it is taught
      ['the endings at their sets (boxes 11, goes 11, jumped 12, hopped 12, baked 12, hopping 13, baking 13, puppies 14, cried 18)', () => [['boxes', 11], ['goes', 11], ['jumped', 12], ['hopped', 12], ['baked', 12], ['hopping', 13], ['baking', 13], ['puppies', 14], ['cried', 18]].map(([w, n]) => refuseFirst(w, n, lex)).filter(Boolean)],
      ['two-syllable words at their set (cannot, sunset at 14)', () => [refuseFirst('cannot', 14, lex), refuseFirst('sunset', 14, lex)].filter(Boolean)],
      ['a vowel-team word at its set (rain at set 15)', () => [refuseFirst('rain', 15, lex)].filter(Boolean)],
      ['lexicon: an r-controlled vowel read as one unit (car = c ar)', () => checkLexicon({ car: { parse: 'c:k ar:ar', stage: 19 } })],
      ['the grade 2 and 3 words at their sets (match, badge, city 26; knot, write, lamb 27; little, apples 28; chair, hear, bear 29; bread 30)', () => [['match', 26], ['badge', 26], ['city', 26], ['knot', 27], ['write', 27], ['lamb', 27], ['little', 28], ['apples', 28], ['chair', 29], ['hear', 29], ['bear', 29], ['bread', 30]].map(([w, n]) => refuseFirst(w, n, lex)).filter(Boolean)],
      ['contractions, prefixes and suffixes at their sets (can\'t, I\'m, it’s 31; unpack, refill, repainted 32; helpful, sadly, happily, bigger, later, fastest 33; action 34)', () => [['can\'t', 31], ['I\'m', 31], ['it’s', 31], ['unpack', 32], ['refill', 32], ['repainted', 32], ['helpful', 33], ['sadly', 33], ['happily', 33], ['bigger', 33], ['later', 33], ['fastest', 33], ['action', 34]].map(([w, n]) => refuseFirst(tokens(w)[0], n, lex)).filter(Boolean)],
      ['lexicon: a silent-e word ending in le is no consonant -le (smile), a word with mb inside keeps both (L5 reads mb at the end only)', () => checkLexicon({ smile: { parse: 's:s m:m i_e:ay l:l', stage: 10 }, number: { parse: 'n:n u:uh m:m b:b er:er', stage: 21 } })],
      ['lexicon: soft c and the hard c of cat in one word (circle = c:s ir c:k le)', () => checkLexicon({ circle: { parse: 'c:s ir:er c:k le:ul', stage: 28 } })],
      ['four printed lines of 22 characters', () => lineFit('Kit sat on a big mat. | Kit sat on a big mat. | Kit sat. | Kit sat on it.', 'page 1')],
      ['picture reader: a level H page of 21 words, four sentences, five lines, the longest of 22 characters (picture 148 px)', () => { const b = booklet('H'); b.pages[0] = 'I see a cat and a dog. | I see a big cat. | I see a big dog. | I see | a cat.'; return checkBook(b, lex).filter((m) => /^(T3|T4|F7) page 1[: ]/.test(m)); }],
    ];
    for (const [name, run] of OK) { const got = run(); if (got.length) fail('POISON (must pass) refused: ' + name + ' (' + got.join(' | ') + ')'); else caught++; }
    if (defaultParse('get') !== 'g:g e:eh t:t') fail('POISON: the default parser reads "get" as ' + defaultParse('get'));
    console.log(caught + ' of ' + (P.length + OK.length) + ' poisons caught (' + OK.length + ' of them must pass)');
  }
  console.log(fails ? fails + ' problem(s)' : 'readers: ' + Object.keys(lex).length + ' words, ' + books.length + ' books (' + books.filter((b) => b.series === 'first').length + ' decodable, ' + books.filter((b) => b.series === 'theme').length + ' picture readers); all gates pass');
  process.exit(fails ? 1 : 0);
}
