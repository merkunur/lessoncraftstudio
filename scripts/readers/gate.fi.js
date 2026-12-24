#!/usr/bin/env node
/**
 * The decodability gate of the FINNISH readers, minikirjat (Daily Teaching System, Part 8). Same interface as gate.js (English),
 * gate.de.js, gate.sv.js and gate.no.js, so the book engine (types/_shared/reader-book.js) takes the gate of the book's language.
 *
 *   node scripts/readers/gate.fi.js            checks the word list, the syllables and every book
 *   node scripts/readers/gate.fi.js --write    writes scripts/readers/lexicon.fi.json from words.fi.js (then read it)
 *   node scripts/readers/gate.fi.js --poison   proves each rule in both directions: a book or word made wrong on purpose must
 *                                              fail, and a word read right must pass
 *   node scripts/readers/gate.fi.js --list     prints every book with its words by kind (for the reviewer)
 *   node scripts/readers/gate.fi.js --word "talossa kesä|mökki"   syllables, stage and reason of any word (nothing is written)
 *   node scripts/readers/gate.fi.js --missing [--books=1b]        the words the books use and the list lacks, by stage, ready to paste
 *
 * Finnish is read BY RULE (scope.fi.js). The gate divides a word into syllables, finds what the child must know to read it, and
 * the word's stage is the latest stage among these. The word list (words.fi.js) says which words may stand in a book (spelling and
 * compounds are read once by a person there); no word gets its stage from the list.
 *
 * SYLLABLES (Kielitoimiston ohjepankki, Tavutus, opened 2026-12-24; addresses in scope.fi.js):
 *   R1  A boundary stands before every consonant that is followed by a vowel: ka-la, kis-sa, met-sä, tont-tu, trak-to-ri, pals-ta.
 *   R2  Two vowels stay together when they are a long vowel (aa) or one of the 18 diphthongs: ai ei oi ui yi äi öi · au eu iu ou · ey
 *       iy äy öy · ie uo yö. Any other pair is divided: ko-e, lu-ke-a, pi-an, ai-no-a, kau-an, maa-il-ma.
 *   R3  ie, uo and yö are diphthongs only in the first syllable: tie-tää, but pa-pe-ri-en.
 *   R4  After the first syllable a pair that ends in u or y is divided when the syllable ends in a consonant (ta-lo-us, rak-ka-ut-ta) and
 *       stays together when it does not (ta-lou-den): "Käytännössä tavuraja on usein …" in the same guide.
 *   R5  A compound word is divided between its parts first, and each part starts again as a word of its own: ke-sä-mök-ki, jou-lu-il-ta, not
 *       jou-luil-ta. The list writes the seam: 'joulu|ilta'.
 *   R6  A word whose spelling hides the boundary (la-in from laki beside lain-aa, ha-un from haku, hi-en from hiki, pi-en from piki) is
 *       REFUSED until the list says which it is: 'la.in', 'ha.un'; or '=pien' when the rule reads it right.
 * WHAT A WORD NEEDS (the codes of scope.fi.js): its letters; closed (a consonant at the end of a syllable); long (aa); dip-i, dip-u, dip-ie,
 *   dip-y (the diphthongs by their last letter; ie and uo together); double and double-stop (ll, kk between two syllables); nk (nk and ng, äng-äänne;
 *   the g of ng is not the letter g); hiatus (two vowels side by side in two syllables); onset (two consonants at the start of a syllable); coda
 *   (two at its end); compound; and the number of its syllables.
 * Refused outright: sh, ch, th, ph, qu, ck and gn inside a part; three equal letters; an apostrophe or a hyphen; a mix of a/o/u with ä/ö/y in one
 *   part (vowel harmony: it is a compound without its seam, or a loan word marked '=').
 *
 * Rules, tavutetut minikirjat (decodable, a book of stage N):
 *   F1  every word is in the list with its stage at most N, or a word read whole of a stage at most N (on, ja, ei, hän); the title too
 *   F4  a title and three pages; a page has one or two sentences and 2 to 11 words (stages 2 to 4: 2 to 9); from stage 7 on two
 *       sentences; vaihe 15 to 17: up to 13 words, three sentences and five lines (F8: the frame to draw in keeps 110 px)
 *   F5  a word that needs care (words.fi.js CARE) stands only where the book allows it (`allow`)
 *   F6  six warm-up words: those the book names (`warm`: read by its stage, three of them of the stage itself, none in the book) or those of
 *       the stage's list
 * Rules, kuvalliset minikirjat (picture readers, taso A to I in LEVELS):
 *   T1  every word is a sight word of the level, readable by the level's stage, shown by its page's picture, or a new word (three at most)
 *   T2  one picture a page, its word in the text; the cover shows a picture of the book
 *   T3  words and sentences a page after the level
 *   T4  a page of five lines, and every booklet page (G to I), keeps its picture at 140 px or more on paper
 *   T5  at the levels printed with syllable hyphens (A to D) every word stands in the word list, so its syllables are known
 *   S1  a sight word stands in one level only
 * Every book: F7 at most four printed lines (five where the level says so) of at most 22 characters AS PRINTED, hyphens counted; the last line
 * never holds one word alone; two or three questions and a note. H1 no hyphen is typed into a text; a word divided in a note or a question
 * (lu-ke-a) is divided as the rules divide it.
 * Word list: L1 lexicon.fi.json is what the list writes; L2 no word stands twice with different seams; L4 the warm-up words of a stage belong
 * to exactly that stage; L5 no word is the sum of two other words of the list without a seam (lumiukko beside lumi and ukko).
 * In a page's text " | " marks the line break on the printed page. Speech stands in ” ”: ”Tule!” sanoo Ali.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const SCOPE = require('./scope.fi.js');
const LISTS = require('./words.fi.js');
const { CARE, WARM } = LISTS;
const LEX_FILE = path.join(__dirname, 'lexicon.fi.json');

// ── the scope as look-ups ──
const letterStage = new Map(); const codeStage = new Map(); const lengthStage = []; let COMPOUND_STAGE = 99;
for (const s of SCOPE.stages) {
  for (const l of s.letters) letterStage.set(l, s.n);
  for (const c of s.syllable) codeStage.set(c, s.n);
  if (s.length) lengthStage.push([s.length, s.n]);
  if (s.compound) COMPOUND_STAGE = s.n;
}
const heartStage = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) heartStage.set(h.toLowerCase(), s.n);
const stageOf = (n) => SCOPE.stages.find((s) => s.n === n);

// ── syllables ──
const VOWELS = 'aeiouyäöå'; const isV = (c) => !!c && VOWELS.includes(c);
const DIPH = { ai: 'dip-i', ei: 'dip-i', oi: 'dip-i', ui: 'dip-i', yi: 'dip-i', äi: 'dip-i', öi: 'dip-i', au: 'dip-u', eu: 'dip-u', iu: 'dip-u', ou: 'dip-u', ey: 'dip-y', iy: 'dip-y', äy: 'dip-y', öy: 'dip-y', ie: 'dip-ie', uo: 'dip-ie', yö: 'dip-y' };
const FIRST_ONLY = new Set(['ie', 'uo', 'yö']);
/** R6: a k, p or t has fallen out of the word (laki: la-in), and the letters look like a diphthong */
const HIDDEN = /^(lai(n|t|ssa|sta|lla|lta|lle)|hau(n|t|ssa|sta|lla|lta|lle|issa|illa|ista)|mau(n|t|ssa|sta|lla|lta|lle)|hie(n|t|ssä|stä|llä|ltä|lle)|pie(n|t|ssä|stä|llä)|ruoi(ssa|sta|lla|n)|vai(n|t)|nau(n|t)|rau(n|t))$/;
const LOAN = /sh|ch|th|ph|qu|ck|gn/;

/** one part of a word (a whole word, or one member of a compound) → { syl: [syllables] } or { refuse } */
function dividePart(p) {
  const nucleusEnd = (i, first) => {                                        // where the vowels that begin at i stop belonging together
    const two = p.slice(i, i + 2);
    if (!isV(p[i + 1])) return i + 1;
    if (two[0] === two[1]) return i + 2;                                    // aa
    if (!DIPH[two] || (FIRST_ONLY.has(two) && !first)) return i + 1;        // R2, R3
    if (!first && /[uy]/.test(two[1])) {                                    // R4: ta-lo-us, ta-lou-den
      let j = i + 2; while (j < p.length && !isV(p[j])) j++;
      const run = p.slice(i + 2, j); const closed = j === p.length ? run.length > 0 : run.length > 1;
      if (isV(p[i + 2])) return i + 1;
      if (closed) return i + 1;
    }
    return i + 2;
  };
  const cuts = []; let i = 0; let first = true;
  while (i < p.length && !isV(p[i])) i++;
  if (i === p.length) return { refuse: 'no vowel' };
  while (i < p.length) {
    const end = nucleusEnd(i, first); first = false;
    if (end >= p.length) break;
    if (isV(p[end])) { cuts.push(end); i = end; continue; }
    let j = end; while (j < p.length && !isV(p[j])) j++;
    if (j === p.length) break;                                              // the consonants that close the word
    cuts.push(j - 1); i = j;                                                // R1
  }
  const syl = []; let from = 0; for (const c of [...cuts, p.length]) { syl.push(p.slice(from, c)); from = c; }
  return { syl };
}

/** A word as the list writes it ('kissa', 'lumi|ukko', 'la.in', '=pien') → { word, parts: [[syllables]], syl: 'lu-mi-uk-ko' } or { word, refuse } */
function divide(entry) {
  const marked = entry.startsWith('='); const raw = (marked ? entry.slice(1) : entry).toLowerCase();
  const word = raw.replace(/[|.]/g, '');
  if (/[^a-zäöåšž]/.test(word)) return { word, refuse: /['’-]/.test(word) ? 'an apostrophe or a hyphen' : 'a letter outside the Finnish alphabet' };
  if (/(.)\1\1/.test(word)) return { word, refuse: 'three equal letters in a row' };
  const parts = [];
  for (const part of raw.split('|')) {
    const p = part.replace(/\./g, '');
    if (LOAN.test(p)) return { word, refuse: '"' + p.match(LOAN)[0] + '" (a foreign spelling: not in the scope)' };
    if (!marked && /[aou]/.test(p) && /[äöy]/.test(p)) return { word, refuse: 'a, o, u with ä, ö, y in one part: a compound without its seam (|), or a loan word (mark it =)' };
    if (!marked && !part.includes('.') && HIDDEN.test(p)) return { word, refuse: 'the spelling hides the syllable boundary: write "' + p.slice(0, 2) + '.' + p.slice(2) + '" or "=' + p + '"' };
    const syl = [];
    for (const piece of part.split('.')) { const d = dividePart(piece); if (d.refuse) return { word, refuse: d.refuse + ' in "' + piece + '"' }; syl.push(...d.syl); }
    parts.push(syl);
  }
  return { word, parts, syl: parts.map((x) => x.join('-')).join('-') };
}

/** what the child must know to read a divided word: [[code, stage] …] */
function needsOf(d) {
  const need = new Map(); const add = (code, st) => { if (!need.has(code)) need.set(code, st === undefined ? 99 : st); };
  const flat = d.parts.flat();
  for (const part of d.parts) {
    for (const [k, s] of part.entries()) {
      const m = s.match(/^([^aeiouyäöå]*)([aeiouyäöå]+)([^aeiouyäöå]*)$/); if (!m) { add('unreadable syllable ' + s); continue; }
      const [, onset, nuc, coda] = m; const next = part[k + 1] || '';
      for (const [i, c] of [...s].entries()) if (!(c === 'g' && i === 0 && k > 0 && part[k - 1].endsWith('n'))) add(c, letterStage.get(c));
      if (onset.length > 1) add('onset', codeStage.get('onset'));
      if (coda.length) add('closed', codeStage.get('closed'));
      if (coda.length > 1) add('coda', codeStage.get('coda'));
      if (nuc.length === 2) { const code = nuc[0] === nuc[1] ? 'long' : DIPH[nuc]; add(code, codeStage.get(code)); }
      if (nuc.length > 2) add('unreadable syllable ' + s);
      if (!coda && next && isV(next[0])) add('hiatus', codeStage.get('hiatus'));
      if (coda && next && !isV(next[0])) {
        const last = coda[coda.length - 1];
        if (last === next[0]) add('kpt'.includes(last) ? 'double-stop' : 'double', codeStage.get('kpt'.includes(last) ? 'double-stop' : 'double'));
        if (last === 'n' && 'kg'.includes(next[0])) add('nk', codeStage.get('nk'));
      }
      if (/n[kg]$/.test(coda)) add('nk', codeStage.get('nk'));                  // pank-ki
    }
  }
  if (d.parts.length > 1) add('compound', COMPOUND_STAGE);
  const len = lengthStage.find(([max]) => flat.length <= max); add(flat.length + ' syllables', len ? len[1] : 99);
  return [...need.entries()];
}
/** the stage of a word and the newest thing in it: { word, syl, stage, why } or { word, refuse } */
function parse(entry) {
  const d = divide(entry); if (d.refuse) return d;
  const need = needsOf(d); const stage = Math.max(...need.map(([, s]) => s));
  return { word: d.word, syl: d.syl, stage, why: need.filter(([, s]) => s === stage).map(([c]) => c).join(', '), ...(d.parts.length > 1 ? { parts: d.parts.map((x) => x.join('')).join('|') } : {}) };
}
const stageOfParse = (p) => p.stage;

function buildLexicon(lists = LISTS) {
  const lex = {}; const bad = [];
  const isName = new Set(lists.NAMES);
  for (const entry of [...lists.WORDS, ...lists.NAMES]) {
    const r = parse(entry); const name = isName.has(entry) ? entry.replace(/[|.=]/g, '') : null;
    if (r.refuse) { bad.push('"' + entry + '": ' + r.refuse); continue; }
    if (lex[r.word] && lex[r.word].syl !== r.syl) { bad.push('L2 "' + entry + '": the list divides it as ' + lex[r.word].syl + ' and as ' + r.syl); continue; }
    lex[r.word] = { syl: r.syl, stage: r.stage, why: r.why, ...(r.parts ? { parts: r.parts } : {}), ...(name ? { name } : {}) };
  }
  if (bad.length) throw new Error('words.fi.js holds words the rules cannot read: ' + bad.join('; '));
  return lex;
}

// ── printing the syllables ──
const LETTER = /[a-zäöåšž]+/gi;
/** 'Talo' by 'ta-lo' → 'Ta-lo' */
const withHyphens = (written, syl) => { let i = 0; return syl.split('-').map((s) => written.slice(i, (i += s.length))).join('-'); };
/** the hyphens of a book: 'all', 'long' (words of three syllables or more) or null */
const hyphensOf = (b) => (b.series === 'first' ? (stageOf(b.stage) || {}).hyphens : (LEVELS[b.level] || {}).hyphens) || null;
const sylOf = (w, lex) => { const e = lex[w.toLowerCase()]; if (e) return e.syl; const r = parse(w); return r.refuse ? null : r.syl; };
const inSyllables = (text, mode, lex) => (mode ? text.replace(LETTER, (w) => { const s = sylOf(w, lex); if (!s) return w; const n = s.split('-').length; return n > (mode === 'all' ? 1 : 2) ? withHyphens(w, s) : w; }) : text);
/** what the engine prints: `text` (a page of the book, with the hyphens of its stage or level), `chip` (a word of the companion page: always in
 *  syllables in a decodable book and wherever the book prints hyphens) */
function syllables(b, lex) {
  const mode = hyphensOf(b); const chips = b.series === 'first' ? 'all' : mode;
  return { mode, text: (t) => inSyllables(t, mode, lex), chip: (w) => inSyllables(w, chips, lex) };
}
/** H1: is a word somebody typed with hyphens (lu-ke-a) divided as the rules divide it? */
function checkSyllables(typed, lex = {}) {
  if (/^[a-zäöåšž]-(kirjai|kirjam|ään)[a-zäö]*$/i.test(typed)) return [];   // ”p-kirjain”, ”h-äänne”: ordinary spelling, not a division
  const w = typed.replace(/-/g, ''); const s = sylOf(w, lex);
  if (!s) return ['H1 "' + typed + '": ' + (parse(w).refuse || 'cannot be read')];
  return s === typed.toLowerCase() ? [] : ['H1 "' + typed + '" is divided ' + s];
}

/** the letters of a stage as an ABC book shows them: «O o, L l, E e»; a named stage by its name */
const stageName = (n) => {
  const st = stageOf(n); if (!st) return '';
  const parts = st.name.split(/\s+/).filter(Boolean);
  return parts.every((t) => [...t].length === 1) ? parts.map((t) => t.toUpperCase() + ' ' + t.toLowerCase()).join(', ') : st.name;
};
/** what is new at a stage, for the companion page: the letters, then the new kind of syllable */
const stageLines = (n) => { const st = stageOf(n); return !st ? [stageName(n)] : st.lines || [stageName(n), ...(st.also ? [st.also] : [])]; };

const tokens = (text) => text.replace(/[”“"’'!?.,:;–—…|()]/g, ' ').split(/\s+/).filter(Boolean);
const norm = (t) => t.toLowerCase();
const plain = (text) => text.replace(/\s*\|\s*/g, ' ');
// speech in ” ” belongs to the sentence that names the speaker (”Hei!” sanoo Ida.), and is a sentence of its own when it ends one and a
// new sentence or the end of the page follows
const sentences = (text) => plain(text).replace(/”[^”]*([.!?])”(?=\s*(?:$|[A-ZÄÖ”]))/g, 'Q. ').replace(/”[^”]*”/g, 'Q').split(/[.!?]+/).map((x) => x.trim()).filter(Boolean).length;

function refuseFirst(tok, stage, lex) {
  const w = norm(tok); const hs = heartStage.get(w); const e = lex[w];
  if (e && e.stage <= stage) return null;
  if (hs !== undefined && hs <= stage) return null;
  if (hs !== undefined) return '"' + tok + '" is a word read whole from stage ' + hs;
  if (e) return '"' + tok + '" (' + e.syl + ') is read from stage ' + e.stage + ': ' + e.why;
  return '"' + tok + '" is not in the word list';
}

/** The picture readers. `stage`: what the child can sound out by then; `sight`: common words of the level the class already knows (each at one
 *  level; a level reads those of every level before it). `hyphens`: how words are printed (scope.fi.js). A: 1. luokka in October; B: December;
 *  C: February; D, E: spring of 1. luokka; F: around the summer; G, H: 2. luokka; I: 2. to 3. luokka. G to I are a booklet (two sheets, a cover and
 *  seven pages), A to F one sheet (three pages). Text sizes measured on natural Finnish (2026-12-24): PLAN-300.md of the Finnish series. */
const LEVELS = {
  A: { stage: 5, words: 5, sentences: 1, hyphens: 'all', grades: [1, 1], sight: ['minä', 'on', 'ja', 'tämä', 'se', 'ei', 'tässä', 'täällä', 'oma', 'iso', 'pieni', 'minun', 'minulla', 'näen', 'olen', 'mikä', 'kuka', 'missä'] },
  B: { stage: 8, words: 6, sentences: 1, hyphens: 'all', grades: [1, 1], sight: ['sinä', 'hän', 'me', 'he', 'nämä', 'nyt', 'niin', 'myös', 'kun', 'mutta', 'tuo', 'kaikki', 'leikkii', 'uusi', 'sinun', 'hänen', 'meillä', 'hänellä', 'kiva', 'kanssa', 'tykkään', 'haluan'] },
  C: { stage: 10, words: 8, sentences: 2, hyphens: 'long', grades: [1, 1], sight: ['sitten', 'vielä', 'siellä', 'tuolla', 'ulkona', 'kotona', 'paljon', 'monta', 'katso', 'hyvä', 'hyvää', 'haluaa', 'tykkää', 'lopuksi', 'ensin'] },
  D: { stage: 12, words: 9, sentences: 2, hyphens: 'long', grades: [1, 1], sight: ['koska', 'melkein', 'yhdessä', 'etsii', 'löytää', 'auttaa', 'kaveri', 'aurinko', 'lapset', 'pitkä'] },
  E: { stage: 13, words: 10, sentences: 2, hyphens: null, grades: [1, 1], sight: ['että', 'jos', 'miksi', 'joka', 'toinen', 'hiljaa', 'ihmiset', 'opettaja', 'yhtäkkiä'] },
  F: { stage: 14, words: 12, sentences: 3, lines: 5, hyphens: null, grades: [1, 2], sight: ['kuitenkin', 'esimerkiksi', 'ennen', 'jälkeen', 'kaupunki', 'eläimet', 'vuotta', 'metriä'] },
  G: { stage: 16, words: 13, sentences: 3, lines: 5, pages: 7, hyphens: null, grades: [2, 2], sight: ['puhelin', 'ihmeellinen', 'kysymys', 'tarkoittaa', 'melkoinen'] },
  H: { stage: 17, words: 15, sentences: 4, lines: 5, pages: 7, hyphens: null, grades: [2, 2], sight: [] },
  I: { stage: 17, words: 16, sentences: 4, lines: 5, pages: 7, hyphens: null, grades: [2, 3], sight: [] },
};
const MAX_LINE = 22; const MAX_LINES = 4; const PAGE_H = 353; const PIC_MIN = 140;
const linesOfPage = (text) => text.split('|').map((x) => x.trim());
const lineFit = (text, where, maxLines = MAX_LINES) => {
  const ls = linesOfPage(text); const bad = [];
  if (ls.length > maxLines) bad.push('F7 ' + where + ': ' + ls.length + ' lines (' + maxLines + ' at most)');
  for (const l of ls) if ([...l].length > MAX_LINE) bad.push('F7 ' + where + ': the line "' + l + '" holds ' + [...l].length + ' characters (' + MAX_LINE + ' at most)');
  return bad;
};
/** the picture a page of printed text leaves, as reader-book.js sizes it */
const pagePic = (text) => { const ls = linesOfPage(text); const longest = Math.max(...ls.map((l) => [...l].length)); const size = Math.max(22, Math.min(30, Math.floor(296 / (longest * 0.6)))); return Math.min(PAGE_H - 62 - Math.ceil(ls.length * size * 1.3), 290); };
const sightOf = (level) => { const out = new Set(); for (const k of Object.keys(LEVELS)) { for (const w of LEVELS[k].sight) out.add(w.toLowerCase()); if (k === level) break; } return out; };
const TWO_FROM = 7; const LONG_FROM = 15; const FRAME_MIN = 110;
/** what a page of a decodable book holds at most */
const roomOf = (stage) => (stage >= LONG_FROM ? { words: 13, sentences: 3, lines: 5 } : { words: stage <= 4 ? 9 : 11, sentences: 2, lines: MAX_LINES });
/** THE FIRST 60 BOOKS ARE FIXED: what their pages print is read from words.fi.js alone (OWN), never from what a part adds (a part with the name
 *  Lumi would otherwise take the word "lumi" from a published page). */
const LIVE = LISTS.OWN; const LIVE_LEX = buildLexicon(LIVE);
const LIVE_IDS = new Set(require('./books.fi.js').OWN_IDS);
const isLive = (b) => LIVE_IDS.has(b.id);
const special = (w, b) => (isLive(b) ? LIVE.CARE : CARE).includes(w) && !(b.allow || []).includes(w);

/** F6 */
function checkWarm(b, lex) {
  if (!b.warm) return warmUp(b).length < 6 ? ['F6: fewer than six warm-up words left at stage ' + b.stage + ' (name six in the book: warm)'] : [];
  const bad = []; const inBook = new Set([b.title, ...(b.pages || [])].flatMap((t) => tokens(t).map(norm)));
  if (b.warm.length !== 6 || new Set(b.warm.map(norm)).size !== 6) bad.push('F6: ' + b.warm.length + ' warm-up words (six different ones)');
  for (const w of b.warm) {
    const e = lex[norm(w)];
    if (!e) bad.push('F6: the warm-up word "' + w + '" is not in the word list'); else if (e.stage > b.stage) bad.push('F6: the warm-up word "' + w + '" is read from stage ' + e.stage + ': ' + e.why);
    if (inBook.has(norm(w))) bad.push('F6: the warm-up word "' + w + '" stands in the book');
    if (special(norm(w), b)) bad.push('F5 warm-up: "' + w + '" needs care');
  }
  if (b.warm.filter((w) => lex[norm(w)] && lex[norm(w)].stage === b.stage).length < 3) bad.push('F6: fewer than three warm-up words of stage ' + b.stage);
  return bad;
}

function checkBook(b, lex) {
  if (isLive(b)) lex = { ...lex, ...LIVE_LEX };
  const bad = [];
  const LV = b.series === 'theme' ? LEVELS[b.level] : null;
  const nPages = (LV && LV.pages) || 3;
  const mode = hyphensOf(b); const shown = (t) => inSyllables(t, mode, lex);
  if (!b.title || !Array.isArray(b.pages) || b.pages.length !== nPages) bad.push('F4/T: a book has a title and ' + nPages + ' pages');
  for (const [i, text] of (b.pages || []).entries()) bad.push(...lineFit(shown(text), 'page ' + (i + 1), LV ? LV.lines || MAX_LINES : roomOf(b.stage).lines));
  if (LV) for (const [i, text] of (b.pages || []).entries()) if (LV.pages || linesOfPage(text).length > MAX_LINES) { const px = pagePic(shown(text)); if (px < PIC_MIN) bad.push('T4 page ' + (i + 1) + ': the text leaves the picture ' + px + ' px (' + PIC_MIN + ' at least)'); }
  if (!Array.isArray(b.talk) || b.talk.length < 2 || b.talk.length > 3 || !b.note) bad.push('a book has two or three talk questions and a teacher note');
  for (const [i, text] of (b.pages || []).entries()) if (text.includes('|') && tokens(text.split('|').pop()).length < 2) bad.push('page ' + (i + 1) + ': the last line holds one word alone');
  for (const t of [b.title, b.coverLines || '', ...(b.pages || [])]) if (/[a-zäöå]-[a-zäöå]/i.test(t)) bad.push('H1: a hyphen is typed into "' + t + '" (the engine prints the syllables)');
  for (const t of [b.note || '', ...(b.talk || [])]) for (const m of t.match(/[a-zäöåšž]+(?:-[a-zäöåšž]+)+/gi) || []) bad.push(...checkSyllables(m, lex));
  if (b.series === 'first') {
    if (!stageOf(b.stage)) { bad.push('no stage ' + b.stage); return bad; }
    const room = roomOf(b.stage);
    if (b.stage >= LONG_FROM) for (const [i, text] of (b.pages || []).entries()) { const px = pagePic(shown(text)); if (px < FRAME_MIN) bad.push('F8 page ' + (i + 1) + ': the text leaves the frame to draw in ' + px + ' px (' + FRAME_MIN + ' at least)'); }
    bad.push(...checkWarm(b, lex));
    for (const [i, text] of [b.title, ...(b.pages || [])].entries()) {
      const ts = tokens(text);
      if (i > 0 && (ts.length < 2 || ts.length > room.words)) bad.push('F4 page ' + i + ': ' + ts.length + ' words (' + room.words + ' at most)');
      if (i > 0 && sentences(text) > room.sentences) bad.push('F4 page ' + i + ': ' + sentences(text) + ' sentences');
      if (i > 0 && b.stage >= TWO_FROM && sentences(text) < 2) bad.push('F4 page ' + i + ': one sentence (from stage ' + TWO_FROM + ' on a page has two)');
      for (const t of ts) {
        const r = refuseFirst(t, b.stage, lex); if (r) bad.push('F1 ' + (i ? 'page ' + i : 'title') + ': ' + r);
        if (special(norm(t), b)) bad.push('F5 ' + (i ? 'page ' + i : 'title') + ': "' + t + '" needs care');
      }
    }
    if (b.pics || b.cover) bad.push('a decodable book carries no picture (the child draws)');
  } else if (b.series === 'theme') {
    const L = LEVELS[b.level];
    if (!L) { bad.push('no level ' + b.level); return bad; }
    const sight = sightOf(b.level); const nw = new Set((b.newWords || []).map((x) => x.toLowerCase()));
    if (nw.size > 3) bad.push('T1: ' + nw.size + ' new words (three at most)');
    if (!b.cover || !Array.isArray(b.pics) || b.pics.length !== nPages) bad.push('T2: a picture reader has a cover picture and one picture a page');
    else if (!b.pics.some((p) => p.theme === b.cover.theme && p.noun === b.cover.noun)) bad.push('T2: the cover picture is not one of the pictures of the book');
    const usedNew = new Set();
    for (const [i, text] of [b.title, ...(b.pages || [])].entries()) {
      const ts = tokens(text);
      const carried = new Set((i > 0 && b.pics && b.pics[i - 1] ? b.pics[i - 1].words : (b.cover && b.cover.words) || []).map((x) => x.toLowerCase()));
      if (i > 0) {
        if (ts.length > L.words) bad.push('T3 page ' + i + ': ' + ts.length + ' words (level ' + b.level + ': ' + L.words + ' at most)');
        if (sentences(text) > L.sentences) bad.push('T3 page ' + i + ': ' + sentences(text) + ' sentences');
        if (b.pics && b.pics[i - 1] && !b.pics[i - 1].words.some((w) => ts.map(norm).includes(w.toLowerCase()))) bad.push('T2 page ' + i + ': the word of its picture (' + b.pics[i - 1].words.join(', ') + ') is not in the text');
      }
      for (const t of ts) {
        const w = norm(t);
        if (L.hyphens && i > 0 && !lex[w]) bad.push('T5 page ' + i + ': "' + t + '" is not in the word list (level ' + b.level + ' prints syllables)');
        if (sight.has(w) || carried.has(w)) continue;
        if (nw.has(w)) { usedNew.add(w); continue; }
        if (!refuseFirst(t, L.stage, lex)) continue;
        bad.push('T1 ' + (i ? 'page ' + i : 'title') + ': "' + t + '" is no sight word of level ' + b.level + ', not readable by stage ' + L.stage + ', not shown by the picture and no new word');
      }
    }
    for (const w of nw) if (!usedNew.has(w)) bad.push('T1: the new word "' + w + '" stands nowhere in the book');
  } else bad.push('series ' + b.series);
  return bad;
}
function checkLexicon(lex, warm = WARM, entries = [...LISTS.WORDS, ...LISTS.NAMES]) {
  const bad = [];
  for (const [w, e] of Object.entries(lex)) if (e.syl.replace(/-/g, '') !== w) bad.push('L1 "' + w + '": its syllables spell "' + e.syl.replace(/-/g, '') + '"');
  for (const [n, list] of Object.entries(warm)) for (const w of list) if (!lex[w] || lex[w].stage !== Number(n)) bad.push('L4 warm-up of stage ' + n + ': "' + w + '" ' + (lex[w] ? 'is a word of stage ' + lex[w].stage + ' (' + lex[w].why + ')' : 'is not in the word list'));
  // L5: a word that is two words of the list set together, without a seam
  const marked = new Set(entries.filter((x) => /[|=.]/.test(x)).map((x) => x.replace(/[|=.]/g, '').toLowerCase()));
  for (const w of Object.keys(lex)) {
    if (marked.has(w)) continue;
    for (let k = 3; k <= w.length - 3; k++) if (lex[w.slice(0, k)] && lex[w.slice(k)] && w.slice(k).length >= 4) bad.push('L5 "' + w + '" looks like ' + w.slice(0, k) + ' + ' + w.slice(k) + ': write the seam (|), or "=' + w + '" when it is one word');
  }
  return bad;
}
const checkLevels = (levels = LEVELS) => { const seen = new Map(); const bad = []; for (const [k, L] of Object.entries(levels)) for (const w of L.sight) { const x = w.toLowerCase(); if (seen.has(x)) bad.push('S1: the sight word "' + w + '" stands at level ' + seen.get(x) + ' and ' + k); seen.set(x, k); } return bad; };
function wordsOf(b, lex) {
  if (isLive(b)) lex = LIVE_LEX;
  const seen = new Set(); const out = { decodable: [], heart: [], sight: [], picture: [], new: [] };
  const stage = b.series === 'first' ? b.stage : LEVELS[b.level].stage; const sight = b.series === 'theme' ? sightOf(b.level) : new Set();
  const nw = new Map((b.newWords || []).map((x) => [x.toLowerCase(), x]));
  // a word the book itself writes small is no name; a capital inside a sentence always is one
  const small = new Set([b.title, ...b.pages].flatMap((t) => tokens(t)).filter((t) => t === norm(t)));
  const inner = new Map([b.title, ...b.pages].flatMap((t) => [...t.replace(/\|/g, ' ').matchAll(/[a-zäö,]\s+([A-ZÄÖ][a-zäö]+)/g)].map((m) => [norm(m[1]), m[1]])));
  for (const [i, text] of [b.title, ...b.pages].entries()) for (const t of tokens(text)) {
    const w = norm(t); if (seen.has(w)) continue; seen.add(w);
    const shown = inner.has(w) ? inner.get(w) : small.has(w) ? w : (lex[w] && lex[w].name) || nw.get(w) || w;
    const carried = b.series === 'theme' && [...(b.cover.words || []), ...b.pics.flatMap((p) => p.words)].map((x) => x.toLowerCase()).includes(w);
    if (b.series === 'first') (heartStage.has(w) && !(lex[w] && lex[w].stage <= stage) ? out.heart : out.decodable).push(shown);
    else if (nw.has(w)) out.new.push(shown); else if (carried) out.picture.push(shown); else if (sight.has(w)) out.sight.push(shown); else out.decodable.push(shown);
  }
  return out;
}
/** the warm-up of a decodable book: the six words it names itself (`warm`), else the first six of its stage's list (words.fi.js WARM) that it does not print */
function warmUp(b) {
  if (b.series !== 'first') return [];
  if (b.warm) return b.warm;
  const inBook = new Set([b.title, ...b.pages].flatMap((t) => tokens(t).map(norm)));
  return (LIVE.WARM[b.stage] || []).filter((w) => !inBook.has(w)).slice(0, 6);
}
module.exports = { stageLines, SCOPE, LEVELS, buildLexicon, checkBook, checkLexicon, wordsOf, warmUp, stageName, refuseFirst, tokens, plain, heartStage, parse, divide, stageOfParse, pagePic, checkLevels, lineFit, sentences, syllables, checkSyllables, hyphensOf, inSyllables };

if (require.main === module) {
  const arg = (k) => process.argv.includes('--' + k); const val = (k) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : null; };
  if (arg('word')) { for (const w of (process.argv[process.argv.indexOf('--word') + 1] || '').split(/\s+/).filter(Boolean)) { const r = parse(w); console.log(r.refuse ? w + ': REFUSED, ' + r.refuse : r.syl + '  vaihe ' + r.stage + ' (' + r.why + ')'); } process.exit(0); }
  const built = buildLexicon();
  const text = JSON.stringify(built, null, 1) + '\n';
  if (arg('missing')) {
    const list = val('books') ? require(path.join(__dirname, 'parts', 'books.fi.' + val('books') + '.js')) : require('./books.fi.js'); const out = new Map();
    for (const b of list) for (const t of [b.title, ...b.pages, ...(b.warm || [])].flatMap(tokens)) if (!built[norm(t)] && !out.has(norm(t))) { const r = parse(t); out.set(norm(t), [r.refuse ? 0 : r.stage, r.refuse ? r.word + '  <- ' + r.refuse : (/^[A-ZÄÖ]/.test(t) ? t : norm(t)) + ' (' + r.syl + ')', b.id]); }
    for (const [, [s, line, id]] of [...out].sort((a, b) => a[1][0] - b[1][0])) console.log((s || '??') + '\t' + line + '\t' + id); process.exit(0);
  }
  if (arg('write')) { fs.writeFileSync(LEX_FILE, text); console.log('lexicon: ' + Object.keys(built).length + ' words → ' + path.relative(process.cwd(), LEX_FILE)); process.exit(0); }
  let fails = 0; const fail = (m) => { fails++; console.log('FAIL  ' + m); };
  if (!fs.existsSync(LEX_FILE) || fs.readFileSync(LEX_FILE, 'utf8').replace(/\r\n/g, '\n') !== text) fail('L1 lexicon.fi.json is not what the word list writes (node scripts/readers/gate.fi.js --write)');
  const lex = fs.existsSync(LEX_FILE) ? JSON.parse(fs.readFileSync(LEX_FILE, 'utf8')) : built;
  for (const m of [...checkLexicon(lex), ...checkLevels()]) fail(m);
  const books = require('./books.fi.js');
  const ids = new Set(); const titles = new Map();
  for (const b of books) {
    if (ids.has(b.id)) fail(b.id + ' stands twice'); ids.add(b.id);
    if (titles.has(norm(b.title))) fail(b.id + ': the title "' + b.title + '" is also that of ' + titles.get(norm(b.title))); titles.set(norm(b.title), b.id);
    for (const m of checkBook(b, lex)) fail(b.id + ': ' + m);
  }
  if (arg('list')) for (const b of books) { const w = wordsOf(b, lex); const S = syllables(b, lex); console.log('\n' + b.id + ' [' + (b.series === 'first' ? 'vaihe ' + b.stage + ': ' + stageName(b.stage) : 'taso ' + b.level) + '] ' + b.title + '\n  ' + b.pages.map((t) => S.text(plain(t))).join(' / ') + '\n  ' + Object.entries(w).filter(([, v]) => v.length).map(([k, v]) => k + ': ' + v.join(' ')).join(' · ') + (b.series === 'first' ? '\n  warm up: ' + warmUp(b).join(' ') : '')); }
  if (arg('poison')) {
    const early = (o) => ({ id: 'zz-koe', series: 'first', stage: 4, title: 'Aino maalaa', pages: ['Aino maalaa.', 'Mato ui.', 'Se on iso | talo.'.replace(' | talo', '')], talk: ['Kuka maalaa?', 'Mikä ui?'], note: 'Koe.', ...o });
    const late = (o) => early({ stage: 9, title: 'Emma ja nalle', pages: ['Emma leipoo. | Nalle katsoo.', 'Hän istuu. Hän syö.', 'Nalle ui. Se on iso.'], ...o });
    const theme = (level, o) => { const n = LEVELS[level].pages || 3; const p = { theme: 'animals', noun: 'cat', words: ['kissa'] }; return { id: 'zz-taso', series: 'theme', level, title: 'Kissa', cover: p, pics: Array(n).fill(p), pages: Array(n).fill('Tässä on kissa.'), talk: ['Mikä?', 'Kuka?'], note: 'Koe.', ...o }; };
    const run = (b) => checkBook(b, lex); const page = (mk, t, o) => { const b = mk(o); b.pages = [t, ...b.pages.slice(1)]; return run(b); };
    const st = (w) => { const r = parse(w); return r.refuse ? 'refused' : r.stage; };
    const P = [
      ['a word of a later stage (kissa at stage 4)', 'F1', () => page(early, 'Aino ja kissa.')],
      ['a word read whole before its stage (hän at stage 3)', 'read whole from stage 4', () => run(early({ stage: 3, title: 'Muna', pages: ['Hän on Elsa.', 'Elsa sanoo.', 'Muna on iso.'] }))],
      ['a word outside the list', 'not in the word list', () => page(early, 'Aino maalaa marimbaa.')],
      ['a title with an untaught word', 'F1 title', () => run(early({ title: 'Ainon kissa' }))],
      ['ten words on a page of stage 4', 'F4', () => page(early, 'Se on Aino. Se on | Aino. Se on Aino. | Se ui.')],
      ['three sentences on a page', 'F4', () => page(early, 'Aino ui. Ali ui. | Mato ui.')],
      ['speech counts as a sentence (”Ui!” Aino ui. Ali ui.)', 'sentences', () => page(early, '”Ui!” Aino ui. | Ali ui.')],
      ['one sentence on a page from stage 7 on', 'one sentence', () => page(late, 'Emma leipoo.')],
      ['one word alone on the last line', 'alone', () => page(early, 'Aino | soittaa.')],
      ['a line of more than 22 characters', 'F7', () => page(early, 'Aino maalaa ja mato ui.')],
      ['a line that is too long only with its hyphens', 'F7', () => page(late, 'Emma leipoo ja katsoo. | Hän syö.')],
      ['the same line at a stage without hyphens fits', 'fits', () => (page(late, 'Emma leipoo ja katsoo. | Hän syö nyt.', { stage: 15, warm: LIVE.WARM[15].slice(0, 6) }).some((m) => /F7/.test(m)) ? [] : ['fits'])],
      ['five lines at stage 4', 'F7', () => page(early, 'Aino | ui. | Ali | ui | ja soi.')],
      ['four sentences at stage 15', 'F4', () => page(late, 'Emma ui. Ali ui. | Nalle ui. Hän syö.', { stage: 15, warm: LIVE.WARM[15].slice(0, 6) })],
      ['five short lines at stage 15 (the frame under 110 px)', 'F8', () => page(late, 'Emma ui. | Ali ui. | Nalle | ui | nyt. | Hän syö.', { stage: 15, warm: LIVE.WARM[15].slice(0, 6) })],
      ['a picture in a decodable book', 'no picture', () => run(early({ cover: { theme: 'animals', noun: 'cat', words: [] } }))],
      ['a word that needs care where the book does not allow it', 'F5', () => page(late, 'Possu ui. | Emma ui nyt.', { stage: 10, warm: LIVE.WARM[10].slice(0, 6) })],
      ['a hyphen typed into a page', 'H1', () => page(early, 'Ai-no maalaa.')],
      ['a word divided wrongly in a note (luk-ea)', 'is divided lu-ke-a', () => run(early({ note: 'Lue luk-ea.' }))],
      ['a compound divided across its seam in a note (lu-miuk-ko)', 'is divided lu-mi-uk-ko', () => run(early({ note: 'Sana on lu-miuk-ko.' }))],
      ['a warm-up word of a later stage', 'F6', () => run(early({ warm: ['talo', 'meri', 'mato', 'lintu', 'raita', 'kissa'] }).pages ? early({ title: 'Aino', warm: ['talo', 'meri', 'tuuli', 'lintu', 'raita', 'kissa'] }) : early())],
      ['a warm-up word that stands in the book', 'stands in the book', () => run(early({ warm: ['talo', 'meri', 'mato', 'lintu', 'raita', 'tuuli'] }))],
      ['a warm-up of five words', 'F6', () => run(early({ warm: ['talo', 'meri', 'lintu', 'raita', 'tuuli'] }))],
      ['a warm-up with two words of the stage', 'fewer than three', () => run(early({ warm: ['talo', 'meri', 'lumi', 'nimi', 'maa', 'uni'] }))],
      ['a cover picture the book does not show', 'cover picture is not', () => run(theme('C', { cover: { theme: 'animals', noun: 'whale' } }))],
      ['picture reader: a word nobody carries', 'T1', () => page((o) => theme('A', o), 'Tässä on kissa Helsinki.')],
      ['picture reader: the picture word is not in the text', 'T2', () => page((o) => theme('C', o), 'Tässä on nalle.')],
      ['picture reader: four new words', 'T1', () => run(theme('C', { newWords: ['a', 'b', 'c', 'd'] }))],
      ['picture reader: a new word the book never uses', 'nowhere', () => run(theme('C', { newWords: ['marimba'] }))],
      ['picture reader: a word whose syllables nobody has read (level B)', 'T5', () => page((o) => theme('B', o), 'Tässä on kissa Marimba.', { newWords: ['marimba'] })],
      ...['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'].map((k) => ['picture reader: ' + (LEVELS[k].words + 1) + ' words at level ' + k, 'T3', () => page((o) => theme(k, o), Array(LEVELS[k].words).fill('nyt').join(' ') + ' kissa.')]),
      ['picture reader: two sentences at level B', 'sentences', () => page((o) => theme('B', o), 'Kissa ui. Se ui.')],
      ['picture reader: a level G book of three pages', '7 pages', () => run({ ...theme('C'), level: 'G' })],
      ['picture reader: five short lines at level G (large type)', 'T4', () => page((o) => theme('G', o), 'Kissa ui. | Se ui. | Se on | ja se | ui nyt.')],
      ['picture reader: six lines at level I', 'F7', () => page((o) => theme('I', o), 'Kissa | on | iso | ja | se | ui nyt.')],
      ['a sight word at two levels', 'S1', () => checkLevels({ A: { sight: ['minä', 'on'] }, B: { sight: ['Minä'] } })],
      ['lexicon: syllables that spell another word', 'L1', () => checkLexicon({ talo: { syl: 'ta-la', stage: 4 } }, {}, [])],
      ['list: one word with two divisions', 'L2', () => { try { buildLexicon({ WORDS: ['joulu|ilta', 'jouluilta'], NAMES: [] }); return []; } catch (e) { return [e.message]; } }],
      ['list: a compound without its seam (lumiukko beside lumi and ukko)', 'L5', () => checkLexicon({ lumi: { syl: 'lu-mi', stage: 3 }, ukko: { syl: 'uk-ko', stage: 10 }, lumiukko: { syl: 'lu-miuk-ko', stage: 11 } }, {}, ['lumi', 'ukko', 'lumiukko'])],
      ['warm-up: a word of another stage', 'L4', () => checkLexicon(lex, { 3: ['talo'] })],
      ...[['ilo', 2, 'the letters o, l'], ['asuu', 2, 'a long vowel'], ['on', 3, 'a consonant closes the syllable'], ['Elsa', 3, 'a closed syllable inside'], ['ei', 4, 'a diphthong in i'], ['äiti', 5, 'ä'], ['auto', 6, 'a diphthong in u'],
        ['tie', 7, 'ie'], ['tuo', 7, 'uo'], ['yö', 8, 'yö'], ['käyn', 8, 'äy'], ['kissa', 9, 'ss'], ['pallo', 9, 'll'], ['kukka', 10, 'kk'], ['tyttö', 10, 'tt'], ['kauppa', 10, 'pp after a diphthong'], ['omena', 11, 'three syllables'], ['orava', 11, 'three syllables'],
        ['koe', 12, 'o and e do not belong together'], ['lukea', 12, 'e and a'], ['hiiriä', 12, 'i and ä'], ['maailma', 12, 'aa and i'], ['talous', 12, 'o and u before a closing s'], ['kenkä', 13, 'nk'], ['kengät', 13, 'ng'], ['perunoita', 14, 'four syllables'], ['paperien', 14, 'ie after the first syllable is two'],
        ['banaani', 15, 'b'], ['pizza', 15, 'z'], ['tonttu', 16, 'two consonants close the syllable'], ['traktori', 16, 'two consonants open it'], ['pankki', 16, 'nk and k'], ['kynttilä', 16, 'ntt'], ['lumi|ukko', 17, 'a compound'], ['opiskelijoiden', 17, 'six syllables']]
        .map(([w, n, why]) => ['vaihe: ' + w + ' waits for vaihe ' + n + ' (' + why + ')', 'stage', () => (st(w) === n ? ['stage'] : ['got ' + st(w)])]),
      ...[['lain', 'hides'], ['haun', 'hides'], ['hien', 'hides'], ['pien', 'hides'], ['polkupyörä', 'without its seam'], ['shakki', 'sh'], ['magneetti', 'gn'], ['vaa’an', 'apostrophe'], ['vapaa-aika', 'hyphen'], ['kaaaos', 'three equal'], ['señor', 'outside'], ['psst', 'no vowel']]
        .map(([w, why]) => ['the list refuses ' + w, why, () => [parse(w).refuse || '']]),
    ];
    const syl = (typed) => ['syllables: ' + typed, () => checkSyllables(typed)];
    const wrongSyl = (typed) => ['wrong syllables are caught: ' + typed, 'H1', () => checkSyllables(typed)];
    P.push(...['tal-o', 'ki-ssa', 'kiss-a', 'lu-kea', 'ko-ulu', 'ma-ailma', 'met-sä-ä', 'tont-t-u', 'on-gen', 'pi-e-ni', 'tu-oli', 'pa-pe-rien', 'ta-lous', 'kau-pun-g-in', 'maail-ma', 'o-men-a', 'sy-ö', 'aut-o'].filter((x) => x !== 'on-gen').map(wrongSyl));
    const seam = (entry, want) => ['the seam decides: ' + entry + ' is ' + want, () => (parse(entry).syl === want ? [] : [parse(entry).syl || parse(entry).refuse])];
    const sen = (t, n) => ['sentences: ' + t, () => (sentences(t) === n ? [] : ['got ' + sentences(t)])];
    const OK = [
      ...['ka-la', 'kis-sa', 'met-sä', 'tont-tu', 'pals-ta', 'trak-to-ri', 'saa', 'sii-li', 'kou-lu', 'tie-tää', 'tuo-li', 'työ', 'ko-e', 'lu-ke-a', 'pi-an', 'ai-no-a', 'kau-an', 'maa-il-ma', 'kui-ten-kin', 'kurs-si', 'ken-gät', 'hert-tu-aa', 'puo-lu-ei-ta', 'pa-pe-ri-en', 'kor-ke-a', 'myl-ly-ä',
        'ta-lo-us', 'ta-lou-den', 'no-pe-us', 'no-peu-den', 'rak-ka-ut-ta', 'te-os', 'ra-e', 'pi-a-no', 'os-taa', 'yk-si', 'ih-mi-nen', 'lap-si', 'vih-re-ä', 'au-rin-ko', 'kau-pun-gin', 'an-taa', 'hiih-to', 'pyö-räi-lee', 'ta-los-sa', 'sit-ruu-na', 'lei-jo-na', 'nau-raa', 'loi-mu', 'vael-taa'.replace('vael-taa', 'va-el-taa')].map(syl),
      ['a letter named in a note: p-kirjainta', () => run(early({ note: 'Sanassa on kaksi p-kirjainta.' }))],
      seam('la.in', 'la-in'), seam('=lain', 'lain'), seam('ha.un', 'ha-un'), seam('hi.en', 'hi-en'), seam('=pien', 'pien'), seam('lumi|ukko', 'lu-mi-uk-ko'), seam('kesä|yö', 'ke-sä-yö'), seam('polku|pyörä', 'pol-ku-pyö-rä'), seam('maan|alainen', 'maan-a-lai-nen'),
      sen('”Tule!” sanoo Aino.', 1), sen('”Hei”, sanoo Ali.', 1), sen('Aino nauraa. ”Tule!”', 2), sen('”Tule!” ”En!”', 2), sen('Missä Ali on? Täällä!', 2),
      ['a page as printed: Kis-sa nä-kee o-me-nan.', () => (inSyllables('Kissa näkee omenan.', 'all', lex) === 'Kis-sa nä-kee o-me-nan.' ? [] : [inSyllables('Kissa näkee omenan.', 'all', lex)])],
      ['only long words from vaihe 11: Kissa näkee o-me-nan.', () => (inSyllables('Kissa näkee omenan.', 'long', lex) === 'Kissa näkee o-me-nan.' ? [] : [inSyllables('Kissa näkee omenan.', 'long', lex)])],
      ['no hyphens at vaihe 15 and taso E, hyphens at vaihe 10 and taso A', () => (hyphensOf({ series: 'first', stage: 15 }) === null && hyphensOf({ series: 'theme', level: 'E' }) === null && hyphensOf({ series: 'first', stage: 10 }) === 'all' && hyphensOf({ series: 'theme', level: 'A' }) === 'all' ? [] : ['hyphensOf'])],
      ['on is read whole at stage 2 and sounded out from stage 3', () => (!refuseFirst('on', 2, lex) && lex.on.stage === 3 && !refuseFirst('on', 3, lex) ? [] : ['on'])],
      ['from stage 7 on no word is read whole', () => [...heartStage.keys()].filter((h) => !lex[h] || lex[h].stage > 7)],
      ['a good book of stage 4', () => run(early())], ['a good book of stage 9', () => run(late())],
      ['a good book with its own warm-up', () => run(early({ warm: ['talo', 'meri', 'lintu', 'raita', 'tuuli', 'uni'] }))],
      ['a care word the book allows', () => page(late, 'Possu ui. | Emma ui nyt.', { stage: 10, allow: ['possu'], warm: LIVE.WARM[10].slice(0, 6) })],
      ['three sentences and four lines at stage 15', () => page(late, 'Emma ui. | Nalle katsoo kissaa. | Hän syö nyt | ja kissa ui.', { stage: 15, warm: LIVE.WARM[15].slice(0, 6) })],
      ['a picture reader of level C', () => run(theme('C'))],
      ['a fifth line at level F', () => page((o) => theme('F', o), 'Tässä on iso kissa. | Se katsoo pientä. | Se on nyt siellä.')],
      ['names and words added by a part leave the first 60 books as they are', () => { const L2 = { ...lex, lumi: { ...lex.lumi, name: 'Lumi' }, talo: { syl: 'ta-lo', stage: 17, why: 'x' } }; return books.filter(isLive).filter((b) => JSON.stringify([warmUp(b), wordsOf(b, L2), checkBook(b, L2)]) !== JSON.stringify([warmUp(b), wordsOf(b, LIVE_LEX), []])).map((b) => b.id); }],
      ['every real book passes', () => books.flatMap((b) => checkBook(b, lex))],
    ];
    let caught = 0;
    for (const [name, rule, go] of P) { const got = go(); if (got.some((m) => m.includes(rule))) caught++; else fail('POISON not caught: ' + name + ' (wanted ' + rule + '; got ' + (got.join(' | ') || 'nothing') + ')'); }
    for (const [name, go] of OK) { const got = go(); if (got.length) fail('POISON (must pass) refused: ' + name + ' (' + got.join(' | ') + ')'); else caught++; }
    console.log(caught + ' of ' + (P.length + OK.length) + ' poisons caught (' + OK.length + ' of them must pass)');
  }
  console.log(fails ? fails + ' problem(s)' : 'readers fi: ' + Object.keys(lex).length + ' words, ' + books.length + ' books (' + books.filter((b) => b.series === 'first').length + ' decodable, ' + books.filter((b) => b.series === 'theme').length + ' picture readers); all gates pass');
  process.exit(fails ? 1 : 0);
}
