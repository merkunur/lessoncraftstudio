#!/usr/bin/env node
/**
 * The decodability gate of the ITALIAN readers, libretti (Daily Teaching System, Part 8). Same interface as gate.js (English) and the gates of
 * de, sv, no, nl, fr, fi and da, so the book engine (types/_shared/reader-book.js) takes the gate of the book's language.
 *
 *   node scripts/readers/gate.it.js            checks the word list, the syllables and every book
 *   node scripts/readers/gate.it.js --write    writes scripts/readers/lexicon.it.json from words.it.js (then read it)
 *   node scripts/readers/gate.it.js --poison   proves each rule in both directions
 *   node scripts/readers/gate.it.js --list     prints every book with its words by kind (for the reviewer)
 *   node scripts/readers/gate.it.js --word "tavolo farmaci.a l’uva"      syllables, tappa and reason of any word (nothing is written)
 *   node scripts/readers/gate.it.js --missing [--books=1b]               the words the books use and the list lacks, by tappa, ready to paste
 *
 * Italian is read BY RULE (scope.it.js). The gate divides a word into syllables, finds what the child must know to read it, and the word's tappa is
 * the latest among these. The list (words.it.js) says which words may stand in a book; no word gets its tappa from the list. What the letters do NOT
 * show is written there once: the stress of a sdrucciola ('tàvolo') and two vowels that are said apart ('farmaci.a', 'pa.ura').
 *
 * SYLLABLES (the division taught in the scuola primaria)
 *   R1  One consonant between two vowels opens the next syllable: me-la, ca-ne. gn, gl(i), sc(i, e), ch, gh, qu are one sound: ra-gno, fo-glia, pe-sce.
 *   R2  A double consonant and cqu are divided: pal-la, gat-to, ac-qua.
 *   R3  s before a consonant stays with it: pa-sta, na-stro. p b t d c g f v with l or r stay together: li-bro, qua-dro.
 *   R4  Any other first consonant closes the syllable before: al-be-ro, cam-po, com-pra-re.
 *   R5  a, e, o side by side are two syllables: le-o-ne, ma-e-stra. i or u beside another vowel stays with it: fio-re, piu-ma, zai-no; i between two
 *       vowels opens the next syllable: gio-ia, bu-io, a-iuo-la.
 *   R6  A short word that ends in i or u with a, e, o and has no other vowel is divided: mi-o, zi-a, du-e, tu-o (not più, può).
 *   R7  In cia, cio, ciu, gia, gio, giu, scia, glia and in cie, gie the i is only a sign for the sound: cia-o, cie-lo, ca-mi-cia.
 *   R8  A word whose spelling hides two vowels said apart (bugia, paura, Maria) is REFUSED until the list says so: 'bugi.a', 'pa.ura'; or '=' when the
 *       rule reads it right.
 * STRESS: a word of three syllables or more is read on the last but one. A word whose ending is often said otherwise (-olo, -ico, -ano, -ono, -ere …)
 *   is REFUSED until the list marks the stressed vowel ('tàvolo', 'sàltano') or says '=' ('=amico'). An accent the list writes is never printed,
 *   except the one on the last letter (città), which is spelling.
 * WHAT A WORD NEEDS: the codes of scope.it.js.
 *
 * Rules, libretti tappa per tappa (decodable, a book of tappa N):
 *   F1  every word is in the list with its tappa at most N, or a word read whole of a tappa at most N; the title too
 *   F4  a title and three pages; one to four short sentences a page (from tappa 8 on one page at most has only one); words a page: tappa 2 and 3 at most 8, 4 to 7 at most 11, 8 to 14 at most 13,
 *       15 to 17 at most 16 (four sentences, five lines)
 *   F5  a word that needs care (words.it.js CARE) stands only where the book allows it (`allow`)
 *   F6  six warm-up words: the book's own (`warm`) or those of its tappa's list
 *   F8  the frame to draw in keeps 110 px
 * Rules, libretti con le figure (livello A to I in LEVELS): T1 every word is a sight word, readable, shown by the page's picture or new (three at most);
 *   T2 one picture a page with its word in the text, the cover is a picture of the book; T3 words and sentences; T4 the picture keeps 140 px;
 *   T6 no picture of the FORBIDDEN list
 * Every book:
 *   F7  at most four printed lines (five where said) of at most 22 characters, 18 in a book printed in capitals (tappe 2 to 7, livelli A and B); no
 *       word alone on the last line
 *   Q   `answers`: the answer to each question (for the reviewer; never printed). It stands in the pages, not in the title, not in its own question,
 *       it is not simply the picture of the cover, and two questions never have one answer. An answer the child must infer begins with '~' (from
 *       livello D and tappa 13 on).
 *   N   the teacher's note: opens "Novità della tappa N: …." with words of the book that are new at N; "Parole da riconoscere: …." names exactly the
 *       words read whole; a single word in « » stands in the book; a figure (3 metri, dieci chili) needs a source (`src`, a key of SOURCES.md)
 *   Q-A no question in the first person · Q-B «per primo» only when the cover is the picture of page 2 · Q-C no question with two readings («Chi chiama
 *       Cecilia?») · Q-D no «com’è», «dov’è» in a picture reader · D il nonno, la nonna (bare only when called) · IO no needless «io» · TANA for wild
 *       animals or a game · WRONG and SAFE what a child might learn wrongly or copy · T7 a picture has its right name · E names of today's classes
 *   P   punctuation: « » for speech, comma after them («Ho fame», dice Lia.), none after ! and ?; the curly apostrophe; perché, po’, È
 *   S1  a sight word stands in one level only · K1 a cover stands once in a level · no title twice
 * In a page's text " | " marks the line break on the printed page. The books are written in ordinary letters; the engine prints capitals (`caps`).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const SCOPE = require('./scope.it.js');
const LISTS = require('./words.it.js');
const { CARE, WARM } = LISTS;
const LEX_FILE = path.join(__dirname, 'lexicon.it.json');

// ── the scope as look-ups ──
const letterStage = new Map(); const codeStage = new Map(); const lengthStage = [];
for (const s of SCOPE.stages) {
  for (const l of s.letters) letterStage.set(l, s.n);
  for (const c of s.codes) codeStage.set(c, s.n);
  if (s.length) lengthStage.push([s.length, s.n]);
}
const heartStage = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) heartStage.set(h.toLowerCase(), s.n);
const stageOf = (n) => SCOPE.stages.find((s) => s.n === n);
const CAPS_TO = Math.max(...SCOPE.stages.filter((s) => s.caps).map((s) => s.n));

// ── syllables ──
const FINAL_ACC = 'àèéìòù'; const isV = (c) => !!c && ('aeiou' + FINAL_ACC).includes(c);
const isStrong = (c) => 'aeo'.includes(c) || FINAL_ACC.includes(c); const isWeak = (c) => c === 'i' || c === 'u';
const bare = { à: 'a', á: 'a', è: 'e', é: 'e', ì: 'i', í: 'i', ò: 'o', ó: 'o', ù: 'u', ú: 'u' };
const OBSTRUENT = 'pbtdcgfv';
/** R8: words whose i or u is said apart from its neighbour although the rule would join them */
const HIDDEN_IA = /(?:^|[^aeiou])(?:bugi|magi|farmaci|luci|mari|sofi|tobi|matti|eli|allegri|compagni|fantasi|poesi|polizi|malatti|energi|nostalgi|geografi|fotografi|geometri|trattori|pizzeri|latteri|gelateri|panetteri|pasticceri|libreri|cartoleri|lavanderi|batteri|galleri|periferi|pulizi|melodi|armoni|epifani|teori|sci|spi|scommetti|simpati|osteri|gerarchi|economi|ecologi|biologi|autonomi|cortesi|gelosi|segreteri|macelleri|falegnameri|fattori|scuderi|bigiotteri|birreri|sangri|regi|vallori|carezzi|scì)[ae]$|(?:addi|ronzi|frusci|brusi|mormori|pendi|cigoli|luccichi|sfavilli|scintilli|calpesti|leggi|bisbigli)o$/;
const HIDDEN_IN = /pau[r]|baul|faina|(?:^|[^gqc])ui[^\s]|riuni|diurn|^scia(?:re|va|no|tor)|^scia$|spiar|spiav|triang|viavai|egoist|trioc|oriz.*on|aeroplanin|cliente|priorit/;
/** endings said on the last syllable but two about as often as on the last but one: the list must say which */
const OPEN_END = /(?:[aeiou]l[oaie]|ic[oai]|iche|[ao]no|er[oaie]|id[oaie]|il[ei]|im[oaie]|ine)$/;
/** sdrucciole with an ending that is otherwise regular: refused unmarked */
const KNOWN = /^(?:pagin|macchin|sabat|stomac|fegat|anim|semafor|telefon|bufal|asin|gomit|attim|lampad|scatol|mandorl|fulmin|grandin|zuccher|maschera|pecor|tartar|undic|dodic|tredic|quindic|vomit|numer|pettin|rondin|forbic|femmin|domenic|sassofon|tessere|ostric|gondol|vongol|pentagon|canap|orafo|compit|manic|musica|termomet|chilomet|perimet|centimet|albicocc=|cocomer|zinger|orfan|elefant=|pilot=|scivol|abit(?:o|i|a|ano)$|visit|sembran|desider|telecomand=|fabbric|immagin|aquil|lucertol=|nespol|origan|ippopotam|rosmarin=|sedan|prezzemol|basilic|giovan|passer|principe$|principi$|acid|fradic|solid|liquid|tiepid|timid|rapid|livid|mito$|orefic|carcer|cerniera=|trappol|briciol|piccol|debol|agil|util|simil|mobil|vigil|ettor|jacop)/;

/** the consonant sounds and vowels of a word: [{ v } | { c, len, codes, dbl }] */
function units(w, cut) {
  const out = []; let i = 0;
  while (i < w.length) {
    const c = w[i]; const n = w[i + 1]; const at = i;
    if (isV(c)) { out.push({ v: c, at }); i++; continue; }
    if (c === n) { out.push({ c, len: 1, at, dbl: true, codes: ['doppia'] }); i++; continue; }
    const softI = (k) => w[k] === 'i' && isV(w[k + 1]) && !cut.has(k + 1);           // the i that is only a sign (R7)
    const one = (len, codes) => { out.push({ c: w.slice(i, i + len), len, at, codes }); i += len; };
    if (w.slice(i, i + 3) === 'gli') { one(softI(i + 2) ? 3 : 2, ['gli']); continue; }
    if (c === 'g' && n === 'n') { one(2, ['gn']); continue; }
    if (c === 's' && n === 'c' && 'ei'.includes(w[i + 2] || '-')) { one(softI(i + 2) ? 3 : 2, ['sc']); continue; }
    if (c === 'c' && n === 'q') { out.push({ c, len: 1, at, dbl: true, codes: ['cqu'] }); i++; continue; }
    if (c === 'q') { if (n !== 'u' || !isV(w[i + 2])) return null; one(2, ['qu']); continue; }
    if ('cg'.includes(c)) {
      if (n === 'h') { if (!'ei'.includes(bare[w[i + 2]] || w[i + 2] || '-')) return null; one(2, ['c-dura']); continue; }
      if (n && 'ei'.includes(bare[n] || n)) { one(softI(i + 1) ? 2 : 1, ['c-dolce']); continue; }
      one(1, c === 'c' && n === 'u' && isV(w[i + 2]) && !cut.has(i + 2) ? ['c-dura', 'cu'] : ['c-dura']); continue;
    }
    one(1, c === 'h' ? ['h'] : 'jkwxy'.includes(c) ? ['straniera'] : []);
  }
  return out;
}
/** a run of vowels → its syllables (R5, R6) */
function splitRun(run, start, cut, alone) {
  const out = []; let cur = '';
  for (let k = 0; k < run.length; k++) {
    const c = run[k]; const p = run[k - 1]; const nx = run[k + 1];
    const parted = k > 0 && (cut.has(start + k) || c === p || (isStrong(c) && isStrong(p)) || (c === 'i' && nx) || (c === 'u' && isStrong(p) && nx) || (alone && run.length === 2 && isWeak(p) && 'aeo'.includes(c)));
    if (parted) { out.push(cur); cur = ''; }
    cur += c;
  }
  out.push(cur); return out;
}
/** 'tàvolo', 'farmaci.a', '=amico', 'yo-gurt', '*jeans' → { word, syl: [..], codes, stressed (syllables from the end) } or { word, refuse } */
function divide(entry) {
  const sure = entry.startsWith('='); let raw = (sure ? entry.slice(1) : entry).toLowerCase().replace(/'/g, '’');
  const foreign = raw.startsWith('*'); if (foreign) raw = raw.slice(1);
  if (foreign || /-/.test(raw)) {                                                                 // a foreign word: the list writes its syllables
    const syl = raw.split('-'); const word = syl.join('');
    if (/[^a-zàèéìòù]/.test(word)) return { word, refuse: 'a letter outside the alphabet' };
    return { word, syl, codes: new Set(['straniera']), foreign: true };
  }
  const elided = raw.endsWith('’'); if (elided) raw = raw.slice(0, -1);                // po’
  let word = ''; const cut = new Set(); let stressAt = -1;
  for (const [i, ch] of [...raw].entries()) {
    if (ch === '.') { cut.add(word.length); continue; }
    if (bare[ch] && i < raw.length - 1) { stressAt = word.length; word += bare[ch]; } else word += ch;
  }
  const show = word + (elided ? '’' : '');
  if (/[^a-zàèéìòù]/.test(word)) return { word: show, refuse: /’/.test(word) ? 'an apostrophe inside (the list holds the two words)' : 'a letter outside the alphabet' };
  if (/(.)\1\1/.test(word)) return { word: show, refuse: 'three equal letters in a row' };
  if (!sure && !cut.size && (HIDDEN_IA.test(word) || HIDDEN_IN.test(word)) && word !== 'zio') return { word: show, refuse: 'two vowels said apart? write the place ("farmaci.a", "pa.ura"), or "=' + word + '"' };
  const us = units(word, cut); if (!us) return { word: show, refuse: 'a q, ch or gh the rules cannot read' };
  if (!us.some((u) => u.v)) return { word: show, refuse: 'no vowel' };
  // nuclei
  const runs = []; for (const [k, u] of us.entries()) if (u.v) { if (k && us[k - 1].v) runs[runs.length - 1].s += u.v; else runs.push({ s: u.v, at: u.at, k }); }
  const alone = runs.length === 1 && us[us.length - 1].v;
  const codes = new Set(); for (const u of us) if (u.codes) for (const c of u.codes) codes.add(c);
  const syl = []; let onset = us.slice(0, runs[0].k);
  const txt = (xs) => xs.map((x) => x.c).join('');
  const seen = (xs) => { if (xs.length > 1) codes.add(xs[0].c === 's' || (xs.length === 2 && OBSTRUENT.includes(xs[0].c[0]) && 'lr'.includes(xs[1].c)) ? 'gruppo' : 'straniera'); };
  for (const [r, run] of runs.entries()) {
    seen(onset);
    const nuc = splitRun(run.s, run.at, cut, alone);
    const from = run.k + run.s.length; const to = r + 1 < runs.length ? runs[r + 1].k : us.length; const mid = us.slice(from, to);
    let coda = []; let next = mid;
    if (r + 1 === runs.length) { coda = mid; next = []; } else if (mid.length > 1) {
      const [a, b] = mid;
      if (a.dbl) { coda = [a]; next = mid.slice(1); } else if (a.c === 's') { next = mid; } else if (mid.length === 2 && OBSTRUENT.includes(a.c[0]) && 'lr'.includes(b.c)) { next = mid; } else { coda = [a]; next = mid.slice(1); }
    }
    if (coda.length && !coda[0].dbl) {
      codes.add('closed'); const last = r + 1 === runs.length;
      if (coda.length > 1 || (last ? !'nlr'.includes(coda[0].c) : false)) codes.add('straniera');
      else if (!'nlrm'.includes(coda[0].c)) codes.add('gruppo');
    } else if (coda.length > 1 || (coda.length && r + 1 === runs.length)) codes.add('straniera');
    for (const [k, v] of nuc.entries()) syl.push((k ? '' : txt(onset)) + v + (k === nuc.length - 1 ? txt(coda) : ''));
    onset = next;
  }
  if (elided) codes.add('apostrofo');
  if (FINAL_ACC.includes(word[word.length - 1])) codes.add('accento');
  // stress
  if (syl.length >= 3 && !FINAL_ACC.includes(word[word.length - 1])) {
    if (stressAt >= 0) { let n = 0; let k = 0; while (n + syl[k].length <= stressAt) { n += syl[k].length; k++; } if (syl.length - k >= 3) codes.add('sdrucciola'); }
    else if (!sure && !cut.size && (OPEN_END.test(word) || KNOWN.test(word)) && !/[aeiou]ll[oaie]$|issim[oaie]$|ier[oaie]$/.test(word)) return { word: show, refuse: 'where is the stress? mark the vowel ("' + word.replace(/^([^aeiou]*)([aeiou])/, (m, a, b) => a + { a: 'à', e: 'è', i: 'ì', o: 'ò', u: 'ù' }[b]) + '"), or "=' + word + '" when it is the last syllable but one' };
  }
  return { word: show, syl: elided ? [...syl.slice(0, -1), syl[syl.length - 1] + '’'] : syl, codes };
}
/** what the child must know: [[code, tappa] …] */
function needsOf(d) {
  const need = new Map(); const add = (code, st) => { if (!need.has(code)) need.set(code, st === undefined ? 99 : st); };
  for (const c of d.word.replace(/’/g, '')) { const l = bare[c] || c; if (l === 'h' && !d.codes.has('h')) continue; add(l, letterStage.get(l)); }
  for (const c of d.codes) add(c, codeStage.get(c));
  const len = lengthStage.find(([max]) => d.syl.length <= max); add(d.syl.length + ' syllables', len ? len[1] : 99);
  return [...need.entries()];
}
const ELIDED = new Set(['l', 'un', 'dell', 'all', 'nell', 'sull', 'dall', 'c', 'd', 's', 'm', 't', 'v', 'n', 'quest', 'quell', 'com', 'dov', 'cos', 'anch', 'tutt', 'bell', 'mezz', 'quant', 'quand', 'senz', 'nient', 'sant', 'grand', 'degl', 'buon']);
/** 'l’uva' → { piece: 'l’', core: 'uva' } */
const splitElided = (w) => { const m = /^([a-zàèéìòù]+)’([a-zàèéìòù].*)$/i.exec(w); return m && ELIDED.has(m[1].toLowerCase()) ? { piece: m[1] + '’', core: m[2] } : null; };
function parse(entry) {
  const d = divide(entry); if (d.refuse) return d;
  const need = needsOf(d); const stage = Math.max(...need.map(([, s]) => s));
  return { word: d.word, syl: d.syl.join('-'), stage, why: need.filter(([, s]) => s === stage).map(([c]) => c).join(', ') };
}
const stageOfParse = (p) => p.stage;

function buildLexicon(lists = LISTS) {
  const lex = {}; const bad = []; const isName = new Set(lists.NAMES);
  for (const entry of [...lists.WORDS, ...lists.NAMES]) {
    const r = parse(entry); if (r.refuse) { bad.push('"' + entry + '": ' + r.refuse); continue; }
    const name = isName.has(entry) ? r.word.charAt(0).toUpperCase() + r.word.slice(1) : null; const old = lex[r.word];
    if (old && (old.syl !== r.syl || old.stage !== r.stage)) { bad.push('L2 "' + entry + '": the list reads it as ' + old.syl + ' (tappa ' + old.stage + ') and as ' + r.syl + ' (tappa ' + r.stage + ')'); continue; }
    if (old && name) continue;                                                        // a word that is also a name (Rosa) is listed as a word
    lex[r.word] = { syl: r.syl, stage: r.stage, why: r.why, ...(name ? { name } : {}) };
  }
  if (bad.length) throw new Error('words.it.js holds words the rules cannot read:\n  ' + bad.join('\n  '));
  return lex;
}

// ── printing ──
const caps = (b) => (b.series === 'first' ? b.stage <= CAPS_TO : !!(LEVELS[b.level] || {}).caps);
/** 'Un’ape' by its parts → 'U-n’a-pe' (the apostrophe binds the two words) */
function sylOf(w, lex) {
  const x = w.toLowerCase(); if (lex[x]) return lex[x].syl;
  const e = splitElided(x);
  if (e) {
    const core = lex[e.core] ? lex[e.core].syl : (parse(e.core).syl || null); if (!core) return null;
    const p = e.piece.slice(0, -1); if (!/[aeiou]/.test(p)) return p + '’' + core;
    const r = parse(p + 'a'); if (r.refuse) return null;                               // dell(a) → del-l’, un(a) → u-n’, quest(a) → que-st’
    return r.syl.slice(0, -1) + '’' + core;
  }
  const r = parse(x); return r.refuse ? null : r.syl;
}
const withHyphens = (written, syl) => { let i = 0; return syl.split('-').map((s) => written.slice(i, (i += s.length))).join('-'); };
/** what the engine prints: the pages as written; the chips of a decodable book's companion page in syllables (ME-LA), a word read whole undivided */
function syllables(b, lex) {
  if (isLive(b)) lex = LIVE_LEX;
  const whole = (w) => heartStage.has(w.toLowerCase()) && !(lex[w.toLowerCase()] && lex[w.toLowerCase()].stage <= b.stage);
  return { text: (t) => t, chip: (w) => { if (b.series !== 'first' || whole(w)) return w; const s = sylOf(w, lex); return s ? withHyphens(w, s) : w; } };
}
/** the letters of a tappa in capitals while the class reads capitals («M, L»); a named tappa by its name */
const stageName = (n) => { const st = stageOf(n); if (!st) return ''; const parts = st.name.split(/\s+/); return parts.every((t) => [...t].length === 1) ? parts.map((t) => (st.caps ? t.toUpperCase() : t)).join(', ') : st.name; };
const stageLines = (n) => { const st = stageOf(n); return st ? st.lines : [stageName(n)]; };

const tokens = (text) => text.replace(/[«»“”"!?.,:;–—…|()]/g, ' ').replace(/(^|\s)’|’’/g, ' ').split(/\s+/).filter(Boolean);
const norm = (t) => t.toLowerCase();
const plain = (text) => text.replace(/\s*\|\s*/g, ' ');
// speech belongs to the sentence that names the speaker («Vieni!» dice Lia.), and is a sentence of its own when it ends one
const sentences = (text) => plain(text).replace(/…(?=\s+[a-zà-ù])/g, ' ').replace(/«([^»]*[.!?…])»(?=\s*(?:$|[A-ZÀ-Ù«]))/g, '$1 ').replace(/«[^»]*»/g, 'Q').split(/[.!?…]+/).map((x) => x.trim()).filter(Boolean).length;

function refuseFirst(tok, stage, lex) {
  const w = norm(tok); const hs = heartStage.get(w); const e = lex[w];
  if (e && e.stage <= stage) return null;
  if (hs !== undefined && hs <= stage) return null;
  if (hs !== undefined && !e) return '"' + tok + '" is a word read whole from tappa ' + hs;
  if (e) return '"' + tok + '" (' + e.syl + ') is read from tappa ' + e.stage + ': ' + e.why;
  const el = splitElided(w);
  if (el) { if (stage < codeStage.get('apostrofo')) return '"' + tok + '": the apostrophe is taught at tappa ' + codeStage.get('apostrofo'); return refuseFirst(el.core, stage, lex); }
  return '"' + tok + '" is not in the word list';
}

/** The picture readers. `stage`: what the child can sound out by then; `sight`: common words of the level the class already knows (each at one level; a
 *  level reads those of every level before it; 'l’' = the elided word before any word). A and B are printed in capitals. A: classe prima from
 *  October; B: December; C: January, February; D: March; E: April, May; F: end of classe prima and the summer; G, H: classe seconda; I: end of classe
 *  seconda and classe terza. G to I are a booklet (two sheets, a cover and seven pages). Text sizes measured on natural Italian (2026-12-28). */
const LEVELS = {
  A: { stage: 5, caps: true, words: 6, sentences: 1, grades: [1, 1], sight: ['è', 'il', 'un', 'c’è', 'in', 'con', 'per', 'che', 'ho', 'ha', 'qui', 'ecco', 'questo', 'questa', 'mamma', 'papà', 'al', 'anche', 'dove', 'grande', 'piccolo', 'piccola', 'piace', 'vedo', 'vede', 'non', 'sì', 'del', 'sul', 'nel', 'nonno', 'nonna', 'me'] },
  B: { stage: 7, caps: true, words: 8, sentences: 2, grades: [1, 1], sight: ['chi', 'cosa', 'gli', 'più', 'tutti', 'bello', 'bella', 'l’', 'un’', 'gioca', 'mangia', 'della', 'alla', 'dal', 'sta', 'guarda', 'col', 'due', 'tre', 'dice'] },
  C: { stage: 9, words: 10, sentences: 3, grades: [1, 1], sight: ['nella', 'sulla', 'dalla', 'dei', 'delle', 'perché', 'quando', 'oggi', 'acqua', 'molto', 'ancora', 'sempre', 'sto', 'facciamo', 'notte', 'adesso', 'bambini', 'sotto', 'sopra', 'dell’', 'all’', 'nell’', 'sull’', 'c’', 'ci', 'tutto', 'giù', 'suoi'] },
  D: { stage: 11, words: 12, sentences: 3, grades: [1, 1], sight: ['quello', 'quella', 'allora', 'altro', 'altri', 'altra', 'troppo', 'fratello', 'sorella', 'scuola', 'maestra', 'finestra', 'dentro', 'presto', 'dall’', 'd’', 'dov’', 'com’', 's’', 'quanti', 'quante', 'già', 'fa', 'nessuno', 'così', 'può'] },
  E: { stage: 13, words: 13, sentences: 3, grades: [1, 1], sight: ['quattro', 'però', 'strada', 'finalmente', 'grandi', 'm’', 't’', 'quest’', 'quell’', 'cos’', 'mentre', 'po’', 'laggiù', 'lassù', 'nient’', 'tutt’', 'nostro', 'nostra', 'prima'] },
  F: { stage: 14, words: 15, sentences: 3, lines: 5, grades: [1, 2], sight: ['città', 'metà', 'chissà', 'verità', 'libertà', 'arrivederci', 'animali'] },
  G: { stage: 15, words: 16, sentences: 3, lines: 5, pages: 7, grades: [2, 2], sight: ['improvvisamente', 'velocemente', 'lentamente', 'naturalmente', 'autobus'] },
  H: { stage: 17, words: 17, sentences: 4, lines: 5, pages: 7, grades: [2, 2], sight: [] },
  I: { stage: 17, words: 18, sentences: 4, lines: 5, pages: 7, grades: [2, 3], sight: [] },
};
/** pictures that show something that is not so, or that a child of today reads wrongly (seen on the contact sheets, 2026-12-28) */
const FORBIDDEN = {
  'sachunterricht/igel': 'shows a leech (Blutegel), no hedgehog: forest creatures/hedgehog',
  'sachunterricht/terrier': 'shows a rabbit burrow, no dog',
  'sachunterricht/linsen': 'shows lentils, no lenses',
  'sachunterricht/handzeichen': 'shows a child on a pogo-like scooter, no sign with the hand to a child',
  'sachunterricht/ecole': 'has French flags',
  'sachunterricht/rathaus': 'has a flag that is not Italian',
  'sachunterricht/da-foedselsdagsbord': 'has Danish flags',
  'sachunterricht/barn-morkt': 'a child who is hardly seen: nothing to read from it',
  'sachunterricht/kerze-am-vorhang': 'shows a danger with fire',
  'sachunterricht/feuerzeug': 'a lighter: not for children',
  'sachunterricht/ambulans-norden': 'a Nordic ambulance',
  'vehicles/train': 'is a steam train: only for a train of the past (allow: [\'vehicles/train\'])',
  'toys/train': 'is a steam train: today’s train is sachunterricht/regionaltog',
  'vehicles/mail_truck': 'is American',
  'vehicles/school_bus': 'is American',
  'vehicles/police_car': 'says “Police”',
  'vehicles/ambulance': 'has a red cross',
  'hospital/nurse': 'has a red cross on the cap',
  'hospital/ambulance': 'has a red cross',
  'hospital/thermometer': 'has a red cross',
  'hospital/medicine': 'has a red cross, and medicine is not for children to take',
  'occupations/bus_driver_2': 'is American',
  'occupations/crossing_guard_2': 'is American',
  'around the house/glass': 'is a wine glass',
  'around the house/outlet': 'is an American socket',
  'around the house/mailbox': 'is an American letter box',
  'post office/mailbox': 'is an American letter box',
  'around the house/computer': 'is an old computer',
  'around the house/telephone': 'is an old telephone',
  'around the house/television': 'is an old television: sachunterricht/platt-tv',
  'body parts/heart': 'shows the organ',
  'body parts/skeleton': 'is for older readers: sachunterricht/luuranko-ilman-katta',
  'dinosaurs/ichthyosaurus': 'walks on land, which it never did',
  'animals/fish': 'is an aquarium fish: ocean life/fish or At the Supermarket/fish',
  'birds/eagle': 'is the American eagle',
  'birds 2/eagle': 'is the American eagle',
  'kitchen tools/bottle': 'is a bottle of ketchup or syrup',
  // the review of batch 1 (2026-12-28)
  'sachunterricht/kastanie': 'shows a castagna matta (horse chestnut, poisonous), never the castagna we eat: sachunterricht/castagna-riccio (a castagna matta may be shown by its own name: allow)',
  'occupations/police_officer': 'wears an American uniform',
  'desserts and sweets/candy_cane': 'is an American sweet of Christmas',
  'activities/biking': 'rides without a helmet: sachunterricht/casque-velo or vehicles/bicycle',
  'forest creatures/firefly': 'looks like a wasp or a fly, no child sees a lucciola', 'camping/firefly': 'looks like a fly, no child sees a lucciola',
  'forest creatures/toad': 'is a green frog with red eyes, no rospo', 'birds 2/heron': 'has the red bill and legs of a stork, no airone', 'tree/walnut': 'carries orange fruit, no noce',
  'sachunterricht/vanha-purjelaiva': 'is a ship of later centuries with a flag',
};
/** T7: pictures with one right name; the word of the page must be this one (or the picture is another one) */
const PIC_NAME = {
  'sachunterricht/kastanie': ['matta', 'castagna matta'], 'sachunterricht/castagna-riccio': ['castagna', 'riccio', 'castagne'], 'zoo animals/camel': ['dromedario'], 'sachunterricht/flyttekasse': ['scatolone', 'scatola'], 'sachunterricht/ogre': ['orco'],
  'toys/car': ['macchinina'], 'toys/swing': ['altalena'], 'space/telescope': ['telescopio'], 'vegetables/green_beans': ['fagiolini', 'fagiolino'], 'forest creatures/deer': ['cerbiatto', 'capriolo', 'cucciolo'], 'sachunterricht/smasten': ['sassi', 'sasso', 'sassolini'],
  'sachunterricht/sumuinen-ranta': ['pontile', 'lago', 'nebbia'], 'camping/rope': ['corda'], 'sachunterricht/recht-schutz': ['stop', 'basta', 'mano'], 'sachunterricht/spaghetti': ['spaghetti'], 'sachunterricht/sorciere': ['strega'], 'accessories/medal': ['coccarda'], 'At the Supermarket/can': ['barattolo', 'scatoletta'], 'beach/net': ['retino'], 'occupations/veterinarian': ['veterinaria', 'dottoressa'], 'occupations/tailor': ['sarta'], 'sachunterricht/hochrad': ['biciclo'],
};
/** SAFE: what a child might copy is made safe in the note ("adulto"), or the book says why not (allow: ['sicuro']) */
const SAFE = [[/\b(?:tetto|tetti|scala a pioli)\b/, 'someone on a roof or a ladder'], [/\bnuot[a-zò]+|\bpiscina\b/, 'a child in the water'], [/\bfuoco\b|\bcandel[ae]\b|\bfornell/, 'fire'], [/\bfungh?[io]\b/, 'mushrooms'], [/\bmartello\b|\bsega\b|\bcoltell/, 'a tool that hurts']];
/** WRONG: what is said wrongly, or teaches a danger */
const WRONG = [[/dal finestrino (?:passa|escono|esce)|(?:passa|passano) dal(?:la)? finestr/i, '«dal finestrino passa» means that it comes in or goes out through the window: davanti al finestrino'],
  [/(?:piov|temporal|fulmin|lampo)[^]*?sotto (?:un |una |la |l’|il )?(?:alber|querci|pin[oi](?![a-z]))|sotto (?:un |una |la |l’|il )?(?:alber|querci|pino(?![a-z]))[^]*?(?:piov|temporal|fulmin)/i, 'nobody shelters under a tree in the rain'],
  [/(?:pane|briciol)[^]{0,40}\b(?:oche|anatre|cigni)\b|\b(?:oche|anatre|cigni)\b[^]{0,40}\bpane\b/i, 'no bread for geese and ducks']];
const MAX_LINE = 22; const CAPS_LINE = 18; const MAX_LINES = 4; const PAGE_H = 353; const PIC_MIN = 140; const FRAME_MIN = 110;
const linesOfPage = (text) => text.split('|').map((x) => x.trim());
const lineFit = (text, where, maxLines = MAX_LINES, max = MAX_LINE) => {
  const ls = linesOfPage(text); const bad = [];
  if (ls.length > maxLines) bad.push('F7 ' + where + ': ' + ls.length + ' lines (' + maxLines + ' at most)');
  for (const l of ls) if ([...l].length > max) bad.push('F7 ' + where + ': the line "' + l + '" holds ' + [...l].length + ' characters (' + max + ' at most)');
  return bad;
};
/** the picture (or frame) a page leaves, as reader-book.js sizes it */
const pagePic = (text, big = false) => { const ls = linesOfPage(text); const longest = Math.max(...ls.map((l) => [...l].length)); const size = Math.max(22, Math.min(30, Math.floor(296 / (longest * (big ? 0.73 : 0.6))))); return Math.min(PAGE_H - 62 - Math.ceil(ls.length * size * 1.3), 290); };
const sightOf = (level) => { const out = new Set(); for (const k of Object.keys(LEVELS)) { for (const w of LEVELS[k].sight) out.add(w.toLowerCase()); if (k === level) break; } return out; };
const TWO_FROM = 8; const LONG_FROM = 15;
const roomOf = (stage) => (stage >= LONG_FROM ? { words: 16, sentences: 4, lines: 5 } : { words: stage <= 3 ? 8 : stage <= CAPS_TO ? 11 : 13, sentences: 4, lines: MAX_LINES });
/** THE FIRST 60 BOOKS ARE FIXED: what their pages print is read from words.it.js alone (OWN), never from what a part adds */
const LIVE = LISTS.OWN; const LIVE_LEX = buildLexicon(LIVE);
let LIVE_IDS = null;
const isLive = (b) => { if (!LIVE_IDS) LIVE_IDS = new Set(require('./books.it.js').OWN_IDS); return LIVE_IDS.has(b.id); };
const special = (w, b) => (isLive(b) ? LIVE.CARE : CARE).includes(w) && !(b.allow || []).includes(w);

/** F6 */
function checkWarm(b, lex) {
  if (!b.warm) return warmUp(b).length < 6 ? ['F6: fewer than six warm-up words left at tappa ' + b.stage + ' (name six in the book: warm)'] : [];
  const bad = []; const inBook = new Set([b.title, ...(b.pages || [])].flatMap((t) => tokens(t).map(norm)));
  if (b.warm.length !== 6 || new Set(b.warm.map(norm)).size !== 6) bad.push('F6: ' + b.warm.length + ' warm-up words (six different ones)');
  for (const w of b.warm) {
    const e = lex[norm(w)];
    if (!e) { const r = refuseFirst(w, b.stage, lex); if (r) bad.push('F6: the warm-up word ' + r); } else if (e.stage > b.stage) bad.push('F6: the warm-up word "' + w + '" is read from tappa ' + e.stage + ': ' + e.why);
    if (inBook.has(norm(w))) bad.push('F6: the warm-up word "' + w + '" stands in the book');
    if (special(norm(w), b)) bad.push('F5 warm-up: "' + w + '" needs care');
  }
  const atStage = (w) => (lex[norm(w)] ? lex[norm(w)].stage === b.stage : !!splitElided(norm(w)) && b.stage === codeStage.get('apostrofo'));
  if (b.warm.filter(atStage).length < 3) bad.push('F6: fewer than three warm-up words of tappa ' + b.stage);
  return bad;
}

/** P: punctuation and spelling signs of any text */
const SAY = '(?:dice|dico|dicono|chiede|chiedono|grida|gridano|risponde|rispondono|ride|urla|sussurra|esclama|pensa|legge|canta|borbotta|aggiunge|ripete|sbuffa|spiega|racconta|disse|chiese|rispose|gridò|fa)';
function checkSigns(text, where) {
  const bad = []; const t = plain(text); const say = (m) => bad.push('P ' + where + ': ' + m + ' in "' + t.slice(0, 70) + '"');
  if (/["“”„]/.test(t)) say('quotation marks other than « »');
  if (/'/.test(t)) say('a straight apostrophe');
  if ((t.match(/«/g) || []).length !== (t.match(/»/g) || []).length || /«[^»]*«/.test(t)) say('« without its »');
  if (/,»/.test(t)) say('the comma stands after » («Ho fame», dice Lia.)');
  if (/[!?…]»,/.test(t)) say('no comma after ! or ? and »');
  if (new RegExp('[^!?…]»\\s+(?:[a-zà-ù]+\\s+)?' + SAY + '\\b').test(t) && new RegExp('[^!?…]»\\s+' + SAY + '\\b').test(t)) say('a comma is missing after »');
  if (new RegExp('\\.»,?\\s+' + SAY + '\\b').test(t)) say('no full stop before » when the sentence goes on');
  if (/(^|[\s«])[eE]’(?=\s)/.test(t)) say('È is written with its accent, not E’');
  if (/\b(perch|poich|affinch|bench|giacch|sicch|finch|anzich|n|s|macch|ventitr)è(?![a-zà-ù])/i.test(t)) say('perché, né, sé carry the acute accent');
  if (/\b(caff|t|cio|coccod|piè|canap|bignè)é(?![a-zà-ù])/i.test(t)) say('caffè, tè, cioè carry the grave accent');
  if (/\bp[òo]’?(?![a-zà-ù’])/i.test(t) && /\bpò\b|(?:^|\s)pò(?=\s|[.,!?]|$)/i.test(t)) say('po’ takes an apostrophe');
  if (/qual’è/i.test(t)) say('qual è has no apostrophe');
  if (/(?:^|[\s«])(?:quì|quà|sù|fà|sà|stò|dò|fù|blù|trè|rè|gù|mè|tè lo|ò|ànno)(?=[\s.,!?;:»]|$)/i.test(t)) say('an accent too many');
  if (/\bun’(?=[a-zà-ù]*[oe]?(?:lbero|rso|cchio|mico|nimale|ggetto|ltro|sino|rologio|spedale|ovo|omo|fficio|perai?o))/i.test(t)) say('un has no apostrophe before a masculine word');
  if (/\s[,.;:!?»]|«\s|  /.test(t.replace(/« »/g, 'Q'))) say('a space too many');
  if (/\.\.\./.test(t)) say('… is one sign');
  if (/\bgratis\b|\bgratuit/i.test(t)) say('never "gratis"');
  return bad;
}
const SMALL = new Set('il lo la i gli le l’ un uno una un’ di a da in con su per tra fra del dello della dell’ dei degli delle al allo alla all’ ai agli alle dal dallo dalla dall’ dai nel nello nella nell’ nei nelle sul sullo sulla sull’ sui sulle col e ed o ma è ha ho c’è che si suo sua suoi sue mio mia miei mie loro lui lei non no sì ci poi c’ d’ s’ m’ t’'.split(' '));
const NUMBER_WORD = '(?:due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici|quindici|venti|trenta|quaranta|cinquanta|sessanta|settanta|ottanta|novanta|cento|duecento|trecento|mille|duemila|mila)';
const content = (t) => tokens(t).map(norm).map((w) => (splitElided(w) ? splitElided(w).core : w)).filter((w) => !SMALL.has(w));
/** D: il nonno, la zia (never «per nonno», «È nonna!»); without the article only when somebody is called («Nonno, vieni!») */
const ARTICLE = /^(?:il|lo|la|al|allo|alla|del|dello|della|dal|dallo|dalla|nel|nello|nella|sul|sullo|sulla|col|un|uno|una|mio|mia|tuo|tua|suo|sua|nostro|nostra|vostro|vostra|quel|quello|quella|questo|questa|caro|cara|ogni|altro|altra)$/i;
const bareKin = (t) => { const out = []; const ws = plain(t).split(/\s+/); for (const [i, w] of ws.entries()) { const m = /^([«(]?)(nonno|nonna|zio|zia)([,!?…]?)/i.exec(w); if (!m || /^[a-zà-ù]/i.test(w.slice(m[0].length))) continue; const before = (ws[i - 1] || '').replace(/^[«(]+/, ''); if (ARTICLE.test(before)) continue; const called = m[3] && (m[1] || i === 0 || /[.,!?:…»]$/.test(before) || /^(?:ciao|sì|no|e|grazie)$/i.test(before)); if (!called) out.push(m[2]); } return out; };
const ME = /(?:^|[\s,’])(?:io|ho|vedo|metto|dico|suono|mangio|prendo|faccio|vado|mi|me|mio|mia|miei|mie)(?=[\s?,!]|$)/i;
/** the questions the review of batch 1 found wrong: Q-A first person, Q-B «per primo» against the cover, Q-C two readings, Q-D the picture answers too */
function checkQuestions(b, lex) {
  const bad = []; const may = (x) => (b.allow || []).includes(x); const same = b.cover && b.pics && b.pics[0] && b.cover.theme === b.pics[0].theme && b.cover.noun === b.pics[0].noun;
  const isName = (w) => /^(?:mamma|papà|nonno|nonna)$/i.test(w) || (/^[A-ZÀ-Ù]/.test(w) && !!lex[norm(w)]);
  for (const [i, t] of (b.talk || []).entries()) {
    const q = 'Q ' + (i + 1); const said = t.replace(/«[^»]*»/g, '');
    if (ME.test(said)) bad.push(q + ': Q-A the question speaks in the first person ("' + t + '"): il bambino, la bambina, a name, or no person');
    if (b.series === 'theme' && !same && /per prim[oaie](?![a-z])|prima di tutto/i.test(t)) bad.push(q + ': Q-B «per primo» while the cover shows another picture than page 2: «prima di …», «oltre a …»');
    const m = /^(?:Chi|(?:Quale|Che) (?:animale|bambino|bambina|amico|amica)) ([a-zà-ùè]+) (?:il |la )?([A-Za-zÀ-ù]+)\?$/.exec(t.trim()); if (m && m[1] !== 'è' && isName(m[2]) && !may('due letture')) bad.push(q + ': Q-C two readings, "' + m[2] + '" may do it or have it done: «E ' + m[2] + ', chi …?», «A chi …?», «Che cosa …?» (allow: [\'due letture\'] when both give the same answer)');
    if (b.series === 'theme' && /^(?:Com’è|Come sono|Dov’è|Dove sono)(?=\s)/.test(t.trim()) && !may('figura')) bad.push(q + ': Q-D the picture gives other right answers to "' + t + '"');
  }
  return bad;
}
/** how the text itself speaks: D, «Io vedo», tana, WRONG, SAFE */
const WILD = /\b(?:top[oi]|topolin[oi]|volp[ei]|conigli[oa]?|lup[oi]|ors[oiae]|ricci[oa]?|talp[ae]|tass[oi]|marmott[ae]|verm[ei]|grill[oi]|ghir[oi]|leprott[oi]|drag[oh]i?)\b/i;
function checkSpeech(b) {
  const bad = []; const may = (x) => (b.allow || []).includes(x); const all = plain([b.title, ...(b.pages || [])].join(' ')); const note = b.note || '';
  for (const [k, t] of [['title', b.title || ''], ...(b.pages || []).map((t, i) => ['page ' + (i + 1), t]), ...(b.talk || []).map((t, i) => ['question ' + (i + 1), t]), ...(b.answers || []).map((t, i) => ['answer ' + (i + 1), t])]) for (const w of bareKin(t)) bad.push('D ' + k + ': "' + w + '" without its article (il nonno, la nonna; bare only when someone is called)');
  if (!may('io')) for (const [i, t] of (b.pages || []).entries()) if (/(?:^|[.!?»:«]\s*|\s)Io (?!sono\s)[a-zà-ù]*o(?=[\s:,.!?])/.test(plain(t))) bad.push('IO page ' + (i + 1) + ': the verb says who speaks (Vedo la mucca); «io» only against another person (allow: [\'io\'])');
  if (/\btana\b/i.test(all) && !WILD.test(all) && !/\btana\b/i.test(note)) bad.push('TANA: a child, papà or a dog has no tana (la cuccia, il nascondiglio); as a game the note says so');
  for (const [i, t] of (b.pages || []).entries()) for (const [re, why] of WRONG) if (re.test(plain(t))) bad.push('WRONG page ' + (i + 1) + ': ' + why);
  if (!may('sicuro')) for (const [re, why] of SAFE) if (re.test(all.toLowerCase()) && !/adult|espert|vigili del fuoco/i.test(note)) bad.push('SAFE: ' + why + ': the note says what an adult does (or allow: [\'sicuro\'])');
  return bad;
}
/** Q and N */
function checkTalkAndNote(b, lex) {
  const bad = [...checkQuestions(b, lex), ...checkSpeech(b)]; const text = new Set((b.pages || []).flatMap(content)); const title = new Set(content(b.title || '')); const A = b.answers || [];
  if (A.length !== (b.talk || []).length) bad.push('Q: ' + A.length + ' answers for ' + (b.talk || []).length + ' questions (answers: one each)');
  const seen = new Map(); const coverWords = new Set([b.cover, ...(b.pics || [])].filter((p) => p && b.cover && p.theme === b.cover.theme && p.noun === b.cover.noun).flatMap((p) => p.words || []).map(norm));
  for (const [i, a] of A.entries()) {
    const q = 'Q ' + (i + 1); const infer = a.startsWith('~'); const c = content(a.replace(/^~\s*/, '')); const key = [...c].sort().join(' ');
    if (!c.length) { bad.push(q + ': the answer "' + a + '" says nothing'); continue; }
    if (infer) { if (!(b.series === 'first' ? b.stage >= 13 : b.level >= 'D')) bad.push(q + ': an answer to infer (~) only from livello D and tappa 13 on'); } else for (const w of c) if (!text.has(w)) bad.push(q + ': "' + w + '" of the answer stands on no page');
    if (c.every((w) => title.has(w))) bad.push(q + ': the title already answers it ("' + a + '")');
    if (b.series === 'theme' && c.every((w) => coverWords.has(w))) bad.push(q + ': the cover picture already answers it ("' + a + '")');
    const asked = new Set(content((b.talk || [])[i] || '')); if (c.every((w) => asked.has(w))) bad.push(q + ': the question holds its answer ("' + a + '")');
    if (seen.has(key)) bad.push(q + ': the same answer as question ' + seen.get(key)); seen.set(key, i + 1);
  }
  for (const [i, t] of (b.talk || []).entries()) { if (!/\?$/.test(t.trim())) bad.push('Q ' + (i + 1) + ': a question ends in ?'); if (/copertina|prima pagina|figura/i.test(t)) bad.push('Q ' + (i + 1) + ': it asks about a page or a picture, not about the story'); }
  const note = b.note || ''; const words = new Set([b.title || '', ...(b.pages || [])].flatMap((t) => tokens(t).map(norm)).flatMap((w) => (splitElided(w) ? [w, splitElided(w).core] : [w])));
  let rest = note;
  if (b.series === 'first') {
    const m = /^Novità della tappa (\d+): (.*?)\.(?=\s|$)/.exec(note);
    if (!m) bad.push('N: the note opens "Novità della tappa ' + b.stage + ': ….", words of the book in « »'); else {
      rest = note.slice(m[0].length);
      if (Number(m[1]) !== b.stage) bad.push('N: the note speaks of tappa ' + m[1]);
      const named = [...m[2].matchAll(/«([^»]+)»/g)].map((x) => norm(x[1]));
      if (!named.length) bad.push('N: name words of the book in « » after "Novità della tappa"');
      for (const w of named) { if (!words.has(w)) bad.push('N: "' + w + '" of the note stands not in the book'); const e = lex[w]; const st = e ? e.stage : splitElided(w) ? codeStage.get('apostrofo') : null; if (st !== b.stage) bad.push('N: "' + w + '" is not new at tappa ' + b.stage + (st ? ' (tappa ' + st + ')' : '')); }
    }
    const h = /Parol[ae] da riconoscere: (.*?)\./.exec(note); const said = new Set(h ? [...h[1].matchAll(/«([^»]+)»/g)].map((x) => norm(x[1])) : []); const heart = new Set(wordsOf(b, lex).heart.map(norm));
    for (const w of heart) if (!said.has(w)) bad.push('N: the note does not name the word read whole "' + w + '" (Parole da riconoscere: …)');
    for (const w of said) if (!heart.has(w)) bad.push('N: "' + w + '" is no word read whole of this book');
  }
  for (const m of rest.matchAll(/«([^»\s]+)»/g)) { const w = norm(m[1]).replace(/[!?.…,]/g, ''); if (w.length > 3 && !words.has(w) && !(b.warm || []).map(norm).includes(w)) bad.push('N: "' + m[1] + '" of the note stands not in the book'); }
  if ((/\d/.test(rest.replace(/pagin[ae] \d( e \d)?/g, '')) || new RegExp('\\b' + NUMBER_WORD + '\\s+(?:metr|chil|gramm|quintal|tonnellat|centimetr|ann|mes|or[ae]\\b|giorn|settiman|grad|minut|second|volt[ae] (?:al|all)|uov|piccol|dent|zamp|litr|speci)').test(rest.toLowerCase())) && !(b.src && b.src.length)) bad.push('N: a figure in the note without a source (src: a key of SOURCES.md)');
  return bad;
}

function checkBook(b, lex) {
  if (isLive(b)) lex = { ...lex, ...LIVE_LEX };
  const bad = [];
  const LV = b.series === 'theme' ? LEVELS[b.level] : null; const nPages = (LV && LV.pages) || 3; const big = caps(b);
  if (!b.title || !Array.isArray(b.pages) || b.pages.length !== nPages) bad.push('F4/T: a book has a title and ' + nPages + ' pages');
  for (const [i, text] of (b.pages || []).entries()) bad.push(...lineFit(text, 'page ' + (i + 1), LV ? LV.lines || MAX_LINES : roomOf(b.stage).lines, big ? CAPS_LINE : MAX_LINE));
  if (LV) for (const [i, text] of (b.pages || []).entries()) { const px = pagePic(text, big); if (px < PIC_MIN) bad.push('T4 page ' + (i + 1) + ': the text leaves the picture ' + px + ' px (' + PIC_MIN + ' at least)'); }
  if (!Array.isArray(b.talk) || b.talk.length < 2 || b.talk.length > 3 || !b.note) bad.push('a book has two or three talk questions and a teacher note');
  for (const [i, text] of (b.pages || []).entries()) if (text.includes('|') && tokens(text.split('|').pop()).length < 2) bad.push('F7 page ' + (i + 1) + ': the last line holds one word alone');
  for (const [k, t] of [['title', b.title || ''], ...(b.pages || []).map((t, i) => ['page ' + (i + 1), t]), ...(b.talk || []).map((t, i) => ['question ' + (i + 1), t]), ['note', b.note || '']]) bad.push(...checkSigns(t, k));
  for (const [i, t] of (b.pages || []).entries()) if (!/[.!?…]»?$/.test(plain(t).trim())) bad.push('P page ' + (i + 1) + ': no sign at the end of the sentence');
  if (b.series === 'first') {
    if (!stageOf(b.stage)) { bad.push('no tappa ' + b.stage); return bad; }
    const room = roomOf(b.stage);
    for (const [i, text] of (b.pages || []).entries()) { const px = pagePic(text, big); if (px < FRAME_MIN) bad.push('F8 page ' + (i + 1) + ': the text leaves the frame to draw in ' + px + ' px (' + FRAME_MIN + ' at least)'); }
    bad.push(...checkWarm(b, lex));
    for (const [i, text] of [b.title, ...(b.pages || [])].entries()) {
      const ts = tokens(text);
      if (i > 0 && (ts.length < 2 || ts.length > room.words)) bad.push('F4 page ' + i + ': ' + ts.length + ' words (' + room.words + ' at most)');
      if (i > 0 && sentences(text) > room.sentences) bad.push('F4 page ' + i + ': ' + sentences(text) + ' sentences');
      for (const t of ts) {
        const r = refuseFirst(t, b.stage, lex); if (r) bad.push('F1 ' + (i ? 'page ' + i : 'title') + ': ' + r);
        if (special(norm(t), b)) bad.push('F5 ' + (i ? 'page ' + i : 'title') + ': "' + t + '" needs care');
      }
    }
    if (!tokens([b.title, ...(b.pages || [])].join(' ')).some((t) => { const e = lex[norm(t)]; return e ? e.stage === b.stage : !!splitElided(norm(t)) && b.stage === codeStage.get('apostrofo'); })) bad.push('F1: no word of tappa ' + b.stage + ' itself stands in the book');
    if (b.stage >= TWO_FROM && (b.pages || []).filter((t) => sentences(t) < 2).length > 1) bad.push('F4: two pages of one sentence (from tappa ' + TWO_FROM + ' on a page has two; one page may have one)');
    if (b.pics || b.cover) bad.push('a decodable book carries no picture (the child draws)');
  } else if (b.series === 'theme') {
    const L = LEVELS[b.level];
    if (!L) { bad.push('no level ' + b.level); return bad; }
    const sight = sightOf(b.level); const nw = new Set((b.newWords || []).map((x) => x.toLowerCase()));
    if (nw.size > 3) bad.push('T1: ' + nw.size + ' new words (three at most)');
    if (!b.cover || !Array.isArray(b.pics) || b.pics.length !== nPages) bad.push('T2: a picture reader has a cover picture and one picture a page');
    else if (!b.pics.some((p) => p.theme === b.cover.theme && p.noun === b.cover.noun)) bad.push('T2: the cover picture is not one of the pictures of the book');
    for (const p of [b.cover, ...(b.pics || [])].filter(Boolean)) { const f = FORBIDDEN[p.theme + '/' + p.noun]; if (f && !(b.allow || []).includes(p.theme + '/' + p.noun)) bad.push('T6: the picture ' + p.theme + '/' + p.noun + ' ' + f); }
    for (const p of (b.pics || []).filter(Boolean)) { const names = PIC_NAME[p.theme + '/' + p.noun]; if (names && !(p.words || []).some((w) => names.includes(norm(w)))) bad.push('T7: the picture ' + p.theme + '/' + p.noun + ' shows ' + names[0] + ', not "' + (p.words || []).join(', ') + '"'); }
    const usedNew = new Set();
    for (const [i, text] of [b.title, ...(b.pages || [])].entries()) {
      const ts = tokens(text);
      const carried = new Set((i > 0 && b.pics && b.pics[i - 1] ? b.pics[i - 1].words : (b.cover && b.cover.words) || []).map((x) => x.toLowerCase()));
      const cores = ts.map(norm).flatMap((w) => (splitElided(w) ? [w, splitElided(w).core] : [w]));
      if (i > 0) {
        if (ts.length > L.words) bad.push('T3 page ' + i + ': ' + ts.length + ' words (livello ' + b.level + ': ' + L.words + ' at most)');
        if (sentences(text) > L.sentences) bad.push('T3 page ' + i + ': ' + sentences(text) + ' sentences');
        if (b.pics && b.pics[i - 1] && !b.pics[i - 1].words.some((w) => cores.includes(w.toLowerCase()))) bad.push('T2 page ' + i + ': the word of its picture (' + b.pics[i - 1].words.join(', ') + ') is not in the text');
      }
      const ok = (w) => { if (sight.has(w) || carried.has(w)) return true; if (nw.has(w)) { usedNew.add(w); return true; } return !refuseFirst(w, L.stage, lex); };
      for (const t of ts) {
        const w = norm(t); if (special(w, b)) bad.push('F5 ' + (i ? 'page ' + i : 'title') + ': "' + t + '" needs care');
        if (ok(w)) continue; const e = splitElided(w); if (e && (sight.has(e.piece.toLowerCase()) || L.stage >= codeStage.get('apostrofo')) && ok(e.core)) continue;
        bad.push('T1 ' + (i ? 'page ' + i : 'title') + ': "' + t + '" is no sight word of livello ' + b.level + ', not readable by tappa ' + L.stage + ', not shown by the picture and no new word (' + refuseFirst(e ? e.core : t, L.stage, lex) + ')');
      }
    }
    for (const w of nw) if (!usedNew.has(w)) bad.push('T1: the new word "' + w + '" stands nowhere in the book, or needs no place among the new words (read by rule, a sight word, or the word of its picture)');
  } else { bad.push('series ' + b.series); return bad; }
  bad.push(...checkTalkAndNote(b, lex));
  return bad;
}
function checkLexicon(lex, warm = WARM) {
  const bad = [];
  for (const [w, e] of Object.entries(lex)) if (e.syl.replace(/-/g, '') !== w) bad.push('L1 "' + w + '": its syllables spell "' + e.syl.replace(/-/g, '') + '"');
  for (const [n, list] of Object.entries(warm)) for (const w of list) { const s = lex[w] ? lex[w].stage : splitElided(w) && !refuseFirst(w, 17, lex) ? codeStage.get('apostrofo') : null; if (s !== Number(n)) bad.push('L4 warm-up of tappa ' + n + ': "' + w + '" ' + (s ? 'is a word of tappa ' + s + (lex[w] ? ' (' + lex[w].why + ')' : '') : 'is not in the word list')); }
  return bad;
}
const checkLevels = (levels = LEVELS) => { const seen = new Map(); const bad = []; for (const [k, L] of Object.entries(levels)) for (const w of L.sight) { const x = w.toLowerCase(); if (seen.has(x)) bad.push('S1: the sight word "' + w + '" stands at livello ' + seen.get(x) + ' and ' + k); seen.set(x, k); } return bad; };
/** the rules between books: no title twice, no cover twice in one level (K1) */
function checkTogether(books) {
  const bad = []; const ids = new Set(); const titles = new Map(); const covers = new Map();
  for (const b of books) {
    if (ids.has(b.id)) bad.push(b.id + ' stands twice'); ids.add(b.id);
    const t = norm(b.title).replace(/[^a-zà-ù ]/g, ''); if (titles.has(t)) bad.push(b.id + ': the title "' + b.title + '" is also that of ' + titles.get(t)); titles.set(t, b.id);
    if (b.cover) { const c = b.level + ' ' + b.cover.theme + '/' + b.cover.noun; if (covers.has(c)) bad.push('K1 ' + b.id + ': the cover ' + c + ' is also that of ' + covers.get(c)); covers.set(c, b.id); }
  }
  const named = books.filter((b) => b.pages && !isLive(b)).map((b) => tokens([b.title, ...b.pages].join(' ')).filter((w) => NAMES_ALL.has(w))).filter((x) => x.length);
  if (named.length >= 10 && named.filter((x) => x.some((w) => WIDE.has(w))).length * 5 < named.length) bad.push('E: of ' + named.length + ' later books that name somebody fewer than one in five has a name like ' + [...WIDE].slice(0, 6).join(', '));
  return bad;
}
/** E: names of children in today's classes (never only for the child who loses or lacks something) */
const WIDE = new Set('Samira Samir Omar Amina Karim Chen Wei Ioana Blessing Ahmed Yasmin Youssef Kevin Jasmine Noah'.split(' '));
const NAMES_ALL = new Set(LISTS.NAMES.map((n) => { const d = divide(n); return d.word.charAt(0).toUpperCase() + d.word.slice(1); }));
function wordsOf(b, lex) {
  if (isLive(b)) lex = LIVE_LEX;
  const seen = new Set(); const out = { decodable: [], heart: [], sight: [], picture: [], new: [] };
  const stage = b.series === 'first' ? b.stage : LEVELS[b.level].stage; const sight = b.series === 'theme' ? sightOf(b.level) : new Set();
  const nw = new Map((b.newWords || []).map((x) => [x.toLowerCase(), x]));
  const small = new Set([b.title, ...b.pages].flatMap((t) => tokens(t)).filter((t) => t === norm(t)));
  const inner = new Map([b.title, ...b.pages].flatMap((t) => [...t.replace(/\|/g, ' ').matchAll(/[a-zà-ù,]\s+([A-ZÀ-Ù][a-zà-ù]+)/g)].map((m) => [norm(m[1]), m[1]])));
  const carriers = b.series === 'theme' ? new Set([...(b.cover.words || []), ...b.pics.flatMap((p) => p.words)].map((x) => x.toLowerCase())) : new Set();
  for (const text of [b.title, ...b.pages]) for (const t of tokens(text)) {
    const w = norm(t); if (seen.has(w)) continue; seen.add(w); const core = splitElided(w) ? splitElided(w).core : w;
    const shown = inner.has(w) ? inner.get(w) : small.has(w) ? w : (lex[w] && lex[w].name) || nw.get(w) || w;
    if (b.series === 'first') (heartStage.has(w) && !(lex[w] && lex[w].stage <= stage) && !(core !== w && stage >= codeStage.get('apostrofo') && lex[core] && lex[core].stage <= stage) ? out.heart : out.decodable).push(shown);
    else if (nw.has(w) || nw.has(core)) out.new.push(shown); else if (carriers.has(w) || carriers.has(core)) out.picture.push(shown); else if (sight.has(w) || (core !== w && sight.has(core))) out.sight.push(shown); else out.decodable.push(shown);
  }
  return out;
}
/** the warm-up of a decodable book: the six words it names itself (`warm`), else the first six of its tappa's list that it does not print */
function warmUp(b) {
  if (b.series !== 'first') return [];
  if (b.warm) return b.warm;
  const inBook = new Set([b.title, ...b.pages].flatMap((t) => tokens(t).map(norm)));
  return (LIVE.WARM[b.stage] || []).filter((w) => !inBook.has(w)).slice(0, 6);
}
module.exports = { WIDE, NAMES_ALL, PIC_NAME, SAFE, WRONG, bareKin, sightOf, stageLines, SCOPE, LEVELS, FORBIDDEN, buildLexicon, checkBook, checkLexicon, checkTogether, checkSigns, wordsOf, warmUp, stageName, refuseFirst, tokens, plain, heartStage, parse, divide, stageOfParse, pagePic, checkLevels, lineFit, sentences, syllables, sylOf, splitElided, caps };

if (require.main === module) {
  const arg = (k) => process.argv.includes('--' + k); const val = (k) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : null; };
  if (arg('word')) { for (const w of (process.argv[process.argv.indexOf('--word') + 1] || '').split(/\s+/).filter(Boolean)) { const listed = buildLexicon()[norm(w)]; if (listed) { console.log(listed.syl + '  tappa ' + listed.stage + ' (' + (listed.why || 'aperta') + '; in the list)'); continue; } const e = splitElided(w.replace(/'/g, '’')); const r = parse(e ? e.core : w); console.log(r.refuse ? w + ': REFUSED, ' + r.refuse : (e ? sylOf(w.replace(/'/g, '’'), {}) + '  tappa ' + Math.max(15, r.stage) : r.syl + '  tappa ' + r.stage) + ' (' + r.why + ')'); } process.exit(0); }
  const built = buildLexicon();
  const text = '{\n' + Object.entries(built).map(([k, v]) => ' ' + JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n') + '\n}\n';
  if (arg('missing')) {
    const list = val('books') ? require(path.join(__dirname, 'parts', 'books.it.' + val('books') + '.js')) : require('./books.it.js'); const out = new Map();
    for (const b of list) for (const t0 of [b.title, ...b.pages, ...(b.warm || [])].flatMap(tokens)) { const e = splitElided(t0); const t = e ? e.core : t0; if (!built[norm(t)] && !heartStage.has(norm(t)) && !out.has(norm(t))) { const r = parse(t); out.set(norm(t), [r.refuse ? 0 : r.stage, r.refuse ? r.word + '  <- ' + r.refuse : (/^[A-ZÀ-Ù]/.test(t) ? t : norm(t)) + ' (' + r.syl + ')', b.id]); } }
    for (const [, [s, line, id]] of [...out].sort((a, b) => a[1][0] - b[1][0])) console.log((s || '??') + '\t' + line + '\t' + id); process.exit(0);
  }
  if (arg('write')) { fs.writeFileSync(LEX_FILE, text); console.log('lexicon: ' + Object.keys(built).length + ' words → ' + path.relative(process.cwd(), LEX_FILE)); process.exit(0); }
  let fails = 0; const fail = (m) => { fails++; console.log('FAIL  ' + m); };
  if (!fs.existsSync(LEX_FILE) || fs.readFileSync(LEX_FILE, 'utf8').replace(/\r\n/g, '\n') !== text) fail('L1 lexicon.it.json is not what the word list writes (node scripts/readers/gate.it.js --write)');
  const lex = fs.existsSync(LEX_FILE) ? JSON.parse(fs.readFileSync(LEX_FILE, 'utf8')) : built;
  for (const m of [...checkLexicon(lex), ...checkLevels()]) fail(m);
  const books = require('./books.it.js');
  for (const m of checkTogether(books)) fail(m);
  for (const b of books) for (const m of checkBook(b, lex)) fail(b.id + ': ' + m);
  if (arg('list')) for (const b of books) { const w = wordsOf(b, lex); console.log('\n' + b.id + ' [' + (b.series === 'first' ? 'tappa ' + b.stage + ': ' + stageName(b.stage) : 'livello ' + b.level) + '] ' + b.title + '\n  ' + b.pages.map(plain).join(' / ') + '\n  ' + Object.entries(w).filter(([, v]) => v.length).map(([k, v]) => k + ': ' + v.join(' ')).join(' · ') + (b.series === 'first' ? '\n  warm up: ' + warmUp(b).join(' ') : '')); }
  if (arg('poison')) require('./gate.it.poison.js')({ lex, fail, books, LIVE, LIVE_LEX, isLive });
  console.log(fails ? fails + ' problem(s)' : 'readers it: ' + Object.keys(lex).length + ' words, ' + books.length + ' books (' + books.filter((b) => b.series === 'first').length + ' decodable, ' + books.filter((b) => b.series === 'theme').length + ' picture readers); all gates pass');
  process.exit(fails ? 1 : 0);
}
