#!/usr/bin/env node
/**
 * The decodability gate of the BRAZILIAN PORTUGUESE readers, livrinhos (Daily Teaching System, Part 8). Same interface as gate.js (English) and the gates of
 * de, sv, no, nl, fr, fi, da, it and es, so the book engine (types/_shared/reader-book.js) takes the gate of the book's language.
 *
 *   node scripts/readers/gate.pt.js            checks the word list, the syllables and every book
 *   node scripts/readers/gate.pt.js --write    writes scripts/readers/lexicon.pt.json from words.pt.js (then read it)
 *   node scripts/readers/gate.pt.js --poison   proves each rule in both directions
 *   node scripts/readers/gate.pt.js --list     prints every book with its words by kind (for the reviewer)
 *   node scripts/readers/gate.pt.js --word "pinguim quati"               syllables, etapa and reason of any word (nothing is written)
 *   node scripts/readers/gate.pt.js --missing [--books=1b]               the words the books use and the list lacks, by etapa, ready to paste
 *
 * Portuguese is read BY RULE (scope.pt.js). The gate divides a word into syllables, finds what the child must know to read it, and the word's etapa is the
 * latest among these. The list (words.pt.js) says which words may stand in a book (and so is the spelling check); no word gets its etapa from the list.
 * Portuguese writes the stress that breaks the rule (vovó, sofá) and most hiatuses (saída, baú). A word the rules divide wrongly carries its syllables with
 * dots ('re.u.ni.ão'); a foreign word a star and dots ('*pi.zza').
 *
 * SYLLABLES (the division taught in the 1º ano)
 *   R1  One consonant between two vowels opens the next syllable: bo-la. ch, nh, lh, qu, gu (gue, gui) are one sound and stay whole: ga-li-nha.
 *   R2  p b t d c g f v with l or r stay together: li-vro, a-tle-ta. rr and ss print divided in dictionaries (car-ro), so the chips divide them: pás-sa-ro.
 *   R3  Of two other consonants the first closes the syllable before: pas-ta, cam-po; of three the last two stay when R2 holds (com-pra).
 *   R4  a, e, o side by side are two syllables: le-ão, vo-o; i or u after another vowel stays with it (pai, meu, viu), unless nh follows or l m n r z closes
 *       the syllable (ra-i-nha, ra-iz, ca-ir, a-in-da); í and ú stand alone (sa-í-da). After such a pair a new syllable begins: mei-a, goi-a-ba; ca-iu.
 *   R5  i or u before a, e, o are two syllables: ti-a, lu-a, vi-a-jar; at the end of a word with an accent before it, one: his-tó-ria, á-rea.
 * WHAT A WORD NEEDS: the codes of scope.pt.js.
 *
 * Rules, livrinhos etapa por etapa (decodable, a book of etapa N):
 *   F1  every word is in the list with its etapa at most N, or a "palavra frequente" of an etapa at most N; the title too
 *   F4  a title and three pages; one to four short sentences a page (from etapa 8 on one page at most has only one); words a page: etapa 2 and 3 at most
 *       8, 4 to 7 at most 11, 8 to 14 at most 13, 15 to 17 at most 16 (four sentences, five lines)
 *   F5  a word that needs care (words.pt.js CARE) stands only where the book allows it (`allow`)
 *   F6  six warm-up words: the book's own (`warm`) or those of its etapa's list
 *   F8  the frame to draw in keeps 110 px
 * Rules, livrinhos com figuras (nível A to I in LEVELS): T1 every word is a sight word, readable, shown by the page's picture or new (three at most);
 *   T2 one picture a page with its word in the text, the cover is a picture of the book; T3 words and sentences; T4 the picture keeps 140 px; T6 no picture
 *   of the FORBIDDEN list; T7 a picture has its right name
 * Every book:
 *   F7  at most four printed lines (five where said) of at most 22 characters, 18 where the book prints in capitals; no word alone on the last line
 *   Q   `answers`: the answer to each question (for the reviewer; never printed). It stands in the pages, not in the title, not in its own question,
 *       it is not simply the picture of the cover, and two questions never have one answer. An answer the child must infer begins with '~' (from nível D
 *       and etapa 13 on).
 *   N   the teacher's note: opens "Novo na etapa N: …." with words of the book that are new at N in “ ”; "Palavras frequentes: …." names exactly the words
 *       read as a whole; a single word in “ ” stands in the book; a figure (3 metros, dez quilos) needs a source (`src`, a key of SOURCES.md)
 *   Q-A no question in the first person · Q-B "primeiro" only when the cover is the picture of page 2 · Q-C no question with two readings (Que animal vê o
 *       gato?) · Q-D no "como é", "de que cor", "onde está" in a picture reader · D a vovó, o papai, a tia (bare only when called) · ART a person's name
 *       without article (Lia lê; a bola de Lia) · WRONG and SAFE what a child might learn wrongly or copy · FAM no question of the note about the child's own
 *       mother, father, brothers · E names of today's classes in Brazil · PT words of Portugal · FEIO words that are coarse, or that hurt, in Brazil
 *   Q-E no question that asks for a deed the text gives to a thing for fun (A cama mia! Quem mia?) · Q-F no bare «O que … faz?» · PRON no «a leva» before nível H
 *   FIG (review 1, 2026-12-28) one word, one drawing in a book · what the text says is gone is not shown · the pink cloud is no rain cloud
 *   PAG no «segunda página» (the pages carry the numbers 2, 3, 4) · POUSA only birds, insects and aeroplanes «pousam»
 *   VIRA `turn` names the kind of ending (TURNS): at most two books of one etapa or nível end alike · PAI the father sleeps, falls or loses things in one
 *       book of five at most · HUB the key words of the overview page (hub-text/pt.js) are readable at their etapa
 *   P   punctuation: “ ” for speech up to nível F and in decodable books, the travessão from nível G on (DASH: — Vem! — diz Lia.), comma after ” before the
 *       verb (“Vem!”, diz Lia.), after a colon the end mark inside (Lia diz: “Vem!”); accents; contractions; a title capitalizes its first word and names only
 *   S1  a sight word stands in one level only · K1 a cover stands once in a level · K2 no title twice or nearly twice (one letter, one small word)
 * In a page's text " | " marks the line break on the printed page. The books are written in ordinary letters; the engine prints capitals (`caps`).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const SCOPE = require('./scope.pt.js');
const LISTS = require('./words.pt.js');
const { CARE, WARM } = LISTS;
const LEX_FILE = path.join(__dirname, 'lexicon.pt.json');

// ── the scope as look-ups ──
const codeStage = new Map(); const lengthStage = [];
for (const s of SCOPE.stages) { for (const c of s.codes) codeStage.set(c, s.n); if (s.length) lengthStage.push([s.length, s.n]); }
const heartStage = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) heartStage.set(h.toLowerCase(), s.n);
/** words that are not said as they are written (muito = mũi-to): never sounded out, so never in words.pt.js; their plural is read whole with them (L5) */
const NOT_SOUNDED = /^muit[oa]s?$/; for (const w of ['muito', 'muita']) if (heartStage.has(w)) heartStage.set(w + 's', heartStage.get(w));
const stageOf = (n) => SCOPE.stages.find((s) => s.n === n);
/** etapas (and níveis) whose books print in capitals (letra bastão) */
const CAPS_TO = Math.max(...SCOPE.stages.filter((s) => s.caps).map((s) => s.n));
const caps = (b) => (b.series === 'first' ? b.stage <= CAPS_TO : !!(LEVELS[b.level] || {}).caps);

// ── syllables ──
const V = 'aeiouáâàãéêíóôõúü'; const isV = (c) => !!c && V.includes(c);
const bare = { á: 'a', â: 'a', à: 'a', ã: 'a', é: 'e', ê: 'e', í: 'i', ó: 'o', ô: 'o', õ: 'o', ú: 'u', ü: 'u' };
const isWeak = (c) => c === 'i' || c === 'u' || c === 'y';      // í and ú stand alone (R4)
const EI = 'eiéêíy';
/** words whose u is heard after g or q, and words whose x does not sound like ch although no rule shows it (starts of words) */
const U_HEARD = /^(?:pingu|lingui[çc]|lingue|cinquent|tranquil|aguent|aguei|agui|sagui|bilíngue|frequ[eê]n|sequ[eê]n|consequ[eê]n|unguent|equestre|enxagu)/;
const X_OTHER = /^(?:táxi|taxist|fix|boxe|saxo|máxim|próxim|aproxim|auxíli|auxili|troux|oxig|anex|reflex|tóxic|intoxic|sintax|complex|circunflex|flex|maxil|perplex|hexa|luxemb|galáxi)/;
/** the sounds of a word: [{ v } | { c, codes }]; c is written as the word writes it */
function units(w) {
  const out = []; let i = 0;
  const one = (len, codes) => { out.push({ c: w.slice(i, i + len), codes }); i += len; };
  while (i < w.length) {
    const c = w[i]; const n = w[i + 1]; const n2 = w[i + 2]; const soft = n && EI.includes(n); const p = w[i - 1];
    if (isV(c)) { out.push({ v: c }); i++; continue; }
    if (c === 'y') { if (isV(n)) one(1, ['k']); else { out.push({ v: c, k: true }); i++; } continue; }                 // Yasmin, Kelly
    if (c === 'k' || c === 'w') { one(1, ['k']); continue; }
    if (n === 'h' && 'cnl'.includes(c)) { one(2, [c + 'h']); continue; }
    if (c === 'r' && n === 'r') { one(2, ['rr']); continue; }
    if (c === 's' && n === 's') { one(2, ['ss']); continue; }
    if (c === 'q') { if (n !== 'u' || !isV(n2)) return null; one(2, U_HEARD.test(w) && EI.includes(n2) ? ['que', 'üe'] : ['que']); continue; }
    if (c === 'g' && n === 'u' && n2 && EI.includes(n2)) { one(2, U_HEARD.test(w) ? ['gue', 'üe'] : ['gue']); continue; }
    if (c === 'g' && n === 'u' && n2 && 'aáâãoóô'.includes(n2)) { one(2, ['ga']); continue; }                       // á-gua, gua-ra-ná
    if (c === 'g') { one(1, [soft ? 'ge' : 'ga']); continue; }
    if (c === 'c') { one(1, [soft ? 'ce' : 'ca']); continue; }
    if (c === 'ç') { if (!isV(n) || soft) return null; one(1, ['ç']); continue; }
    if ((c === 's' || c === 'x') && ((n === 'c' && n2 && EI.includes(n2)) || n === 'ç')) { one(1, ['sc']); continue; }
    if (c === 's' && isV(p) && isV(n)) { one(1, ['s', 's-z']); continue; }
    if (c === 'x') { one(1, [/^[eéê]x/.test(w) || !isV(n) || X_OTHER.test(w) ? 'x2' : 'x']); continue; }
    one(1, [c]);
  }
  return out;
}
/** two consonants that stay together before the vowel (R2) */
const together = (a, b) => (a && b && a.c.length === 1 && 'pbtdcgfvk'.includes(a.c) && (b.c === 'l' || b.c === 'r') && !(a.c === 'd' && b.c === 'l')) || false;
/** a run of vowels → its syllables (R4, R5). `after`: the consonant that follows ('' at the end); `shut`: that consonant closes the syllable;
 *  `last`: the run closes the word (an s may follow); `stressed`: an accent stands earlier in the word */
function splitRun(run, { after, shut, last, stressed }) {
  const out = []; let cur = run[0];
  for (let k = 1; k < run.length; k++) {
    const p = run[k - 1], c = run[k], end = k === run.length - 1; let join;
    if ((p === 'ã' && 'oei'.includes(c)) || (p === 'õ' && c === 'e')) join = true;
    else if (cur.length > 1 || !isWeak(c) || c === p) join = last && end && run.length === 2 && stressed && 'ieuo'.includes(p) && 'aeo'.includes(c) && c !== p;
    else if (c === 'i' && k === run.length - 2 && run[k + 1] === 'u') join = false;                                  // ca-iu
    else if (end && (after === 'nh' || (shut && 'lmnrz'.includes(after)))) join = false;                             // ra-i-nha, ra-iz
    else join = true;
    if (join) cur += c; else { out.push(cur); cur = c; }
  }
  out.push(cur); return out;
}
const SHUTS = 'slrzmnxh';
/** 'tatu', 're.u.ni.ão', '*pi.zza', 'guarda-chuva' → { word, syl: [..], codes } or { word, refuse } */
function divide(entry) {
  let raw = entry.toLowerCase(); const foreign = raw.startsWith('*'); if (foreign) raw = raw.slice(1);
  const given = raw.includes('.') ? raw.split('.') : null; const word = raw.replace(/\./g, '');
  if (/[^a-zà-ü-]/.test(word) || /[ñìèòùîûäëïö]/.test(word)) return { word, refuse: 'a letter outside the alphabet' };
  if (foreign) return { word, syl: given || [word], codes: new Set(['k']), foreign: true };
  if (word.includes('-')) {
    const parts = word.split('-').map((x) => divide(x)); const r = parts.find((x) => x.refuse); if (r) return { word, refuse: r.refuse };
    return { word, syl: parts.flatMap((x) => x.syl), codes: new Set(parts.flatMap((x) => [...x.codes])) };
  }
  if (/(.)\1\1/.test(word)) return { word, refuse: 'three equal letters in a row' };
  if (/([bcdfghjklmnpqtvwxzç])\1/.test(word)) return { word, refuse: 'a double consonant Portuguese does not write (a foreign word: "*pi.zza")' };
  if ((word.match(/[áâéêíóôú]/g) || []).length > 1) return { word, refuse: 'two accents' };
  if (/m[^bp aeiouáâàãéêíóôõúms]/.test(word) && !/^(?:mn|amn|indemn|calmn)/.test(word)) return { word, refuse: 'm before a consonant stands only before p and b' };
  if (/n[bp]/.test(word)) return { word, refuse: 'n before p or b (m)' };
  const us = units(word); if (!us) return { word, refuse: 'a q or ç the rules cannot read' };
  if (!us.some((u) => u.v)) return { word, refuse: 'no vowel' };
  const codes = new Set(); for (const u of us) { if (u.v) { codes.add(bare[u.v] || (u.v === 'y' ? 'i' : u.v)); if ('ãõ'.includes(u.v)) codes.add('til'); if (u.v === 'ü' || u.k) codes.add('k'); } else for (const c of u.codes) codes.add(c); }
  if (/^aos?$/.test(word)) return { word, syl: [word], codes: new Set([...codes, ...(word === 'aos' ? ['fecha'] : [])]) };
  const runs = []; for (const [k, u] of us.entries()) if (u.v) { if (k && us[k - 1].v) runs[runs.length - 1].s.push(u.v); else runs.push({ s: [u.v], k }); }
  const txt = (xs) => xs.map((x) => x.c).join(''); const syl = [];
  let onset = us.slice(0, runs[0].k); let stressed = false;
  for (const [r, run] of runs.entries()) {
    if (onset.length > 1) codes.add(onset.length === 2 && together(onset[0], onset[1]) ? 'grupo' : 'muda');
    const from = run.k + run.s.length; const last = r + 1 === runs.length; const mid = us.slice(from, last ? us.length : runs[r + 1].k);
    let coda = []; let next = mid;
    if (last) { coda = mid; next = []; } else if (mid.length > 1) { const keep = together(mid[mid.length - 2], mid[mid.length - 1]) ? 2 : 1; coda = mid.slice(0, mid.length - keep); next = mid.slice(mid.length - keep); }
    const nuc = splitRun(run.s, { after: (mid[0] || { c: '' }).c, shut: coda.length > 0, last: last && (!coda.length || txt(coda) === 's'), stressed });
    if (run.s.some((c) => 'áâéêíóôú'.includes(c))) stressed = true;
    for (const [k, c] of coda.entries()) {
      if (c.c === 'm' || c.c === 'n') codes.add('nasal'); else if ('slrz'.includes(c.c)) codes.add('fecha'); else if (!SHUTS.includes(c.c)) codes.add('muda');
      if (k && !(c.c === 's' && 'nmrlb'.includes(coda[k - 1].c))) codes.add('muda');
    }
    for (const [k, v] of nuc.entries()) syl.push((k ? '' : txt(onset)) + v + (k === nuc.length - 1 ? txt(coda) : ''));
    onset = next;
  }
  // rr and ss: the chips divide them as the dictionaries do (car-ro)
  for (let k = 1; k < syl.length; k++) if (/^(?:rr|ss)/.test(syl[k])) { syl[k - 1] += syl[k][0]; syl[k] = syl[k].slice(1); }
  return { word, syl: given || syl, codes };
}
/** what the child must know: [[code, etapa] …] */
function needsOf(d) {
  const need = new Map(); const add = (code, st) => { if (!need.has(code)) need.set(code, st === undefined ? 99 : st); };
  for (const c of d.codes) add(c, codeStage.get(c));
  const len = lengthStage.find(([max]) => d.syl.length <= max); add(d.syl.length + ' sílabas', len ? len[1] : 99);
  return [...need.entries()];
}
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
    if (r.stage === 99) { bad.push('"' + entry + '": no etapa for ' + r.why); continue; }
    const name = isName.has(entry) ? r.word.charAt(0).toUpperCase() + r.word.slice(1) : null; const old = lex[r.word];
    if (old && (old.syl !== r.syl || old.stage !== r.stage)) { bad.push('L2 "' + entry + '": the list reads it as ' + old.syl + ' (etapa ' + old.stage + ') and as ' + r.syl + ' (etapa ' + r.stage + ')'); continue; }
    if (old && name) continue;                                                        // a word that is also a name (Rosa) is listed as a word
    lex[r.word] = { syl: r.syl, stage: r.stage, why: r.why, ...(name ? { name } : {}) };
  }
  for (const w of Object.keys(lex)) if (NOT_SOUNDED.test(w)) bad.push('L5 "' + w + '" is not said as it is written: a word read as a whole (scope.pt.js heart), never in the word list');
  // the accent is spelling: two forms of one word stand in the list only when both exist
  for (const w of Object.keys(lex)) { const b = w.replace(/[áâàãéêíóôõú]/g, (c) => bare[c]); if (b !== w && lex[b] && !PAIRS.has(b)) bad.push('L3 "' + b + '" and "' + w + '" both stand in the list: one is misspelt (or add the pair to PAIRS)'); }
  if (bad.length) throw new Error('words.pt.js holds words the rules cannot read:\n  ' + bad.join('\n  '));
  return lex;
}
/** words that exist with and without the accent (or with another one) */
const PAIRS = new Set('porque calculo que saia sais saiam caia forro carimbo metro fotografa fotografo e esta estas da de do la as a para por pode avo cai sai pais so ai coco secretaria numero sabia sabias bebe bebes ate pela tem vem publico musica forma toco esse medico babado dai duvida jaca mama ma no nos pelo cara maio meia magoa historia rubia caqui le ve te sera ca'.split(' '));
const sylOf = (w, lex) => { const x = w.toLowerCase(); if (lex[x]) return lex[x].syl; const r = parse(x); return r.refuse ? null : r.syl; };
const withHyphens = (written, syl) => { const w = written.replace(/-/g, ''); let i = 0; return syl.split('-').map((s) => w.slice(i, (i += s.length))).join('-'); };
/** what the engine prints: the pages as written; the chips of a decodable book's companion page in syllables (bo-la), a word read as a whole undivided */
function syllables(b, lex) {
  if (isLive(b)) lex = LIVE_LEX;
  const whole = (w) => heartStage.has(w.toLowerCase()) && !(lex[w.toLowerCase()] && lex[w.toLowerCase()].stage <= b.stage);
  return { text: (t) => t, chip: (w) => { if (b.series !== 'first' || whole(w)) return w; const s = sylOf(w, lex); return s ? withHyphens(w, s) : w; } };
}
/** the letters of an etapa («M, L» while the class reads capitals); a named etapa by its name */
const stageName = (n) => { const st = stageOf(n); if (!st) return ''; const parts = st.name.split(/\s+/); const up = (t) => (st.caps ? t.toLocaleUpperCase('pt') : t); return parts.every((t) => [...t].length === 1) ? parts.map(up).join(', ') : st.caps ? st.name.split(' e ').map(up).join(' e ') : st.name; };
const stageLines = (n) => { const st = stageOf(n); return st ? st.lines : [stageName(n)]; };

const tokens = (text) => text.replace(/[“”"!?.,:;–—…|()]/g, ' ').split(/\s+/).filter(Boolean);
const norm = (t) => t.toLowerCase();
const plain = (text) => text.replace(/\s*\|\s*/g, ' ');
// speech belongs to the sentence that names the speaker (“Vem!”, diz Lia. · Lia diz: “Vem!”); alone it is a sentence (or more) of its own (“Vem!”)
const sentences = (text) => plain(text).replace(/([.!?…])\s+—\s+(?=[a-zà-ü])/g, ' ').replace(/…(?=\s+[a-zà-ü])/g, ' ').replace(/:\s+“[^”]*”(?=\s|$)/g, ' Q. ').replace(/(^|[.!?…”]\s+)“([^”]*)”(?=\s+[“A-ZÀ-Ü]|\s*$)/g, (m, a, q) => a + q + '. ').replace(/“[^”]*”/g, 'Q').split(/[.!?…]+/).map((x) => x.trim()).filter((x) => /[\p{L}]/u.test(x)).length;
function refuseFirst(tok, stage, lex) {
  const w = norm(tok); const hs = heartStage.get(w); const e = lex[w];
  if (e && e.stage <= stage) return null;
  if (hs !== undefined && hs <= stage) return null;
  if (hs !== undefined && !e) return '"' + tok + '" is a «palavra frequente» from etapa ' + hs;
  if (e) return '"' + tok + '" (' + e.syl + ') is read from etapa ' + e.stage + ': ' + e.why;
  return '"' + tok + '" is not in the word list';
}

/** The picture readers. `stage`: what the child can sound out by then; `sight`: common words of the level the class already knows (each at one level; a
 *  level reads those of every level before it). `caps`: printed in capitals. A: 1º ano, April and May; B: June and July; C: August; D: September, October;
 *  E: October to December; F: the end of the 1º ano and the holidays; G, H: 2º ano; I: the end of the 2º ano and the 3º ano. G to I are a booklet (two
 *  sheets, a cover and seven pages). */
const LEVELS = {
  A: { stage: 5, caps: true, words: 6, sentences: 1, grades: [1, 1], sight: ['aqui', 'está', 'vejo', 'tenho', 'gosto', 'quero', 'olha', 'minha', 'grande', 'para', 'mas', 'onde', 'quem', 'bem', 'também', 'meus', 'minhas', 'os', 'as', 'dos', 'das', 'este', 'esta', 'bom', 'come', 'mais', 'cadê', 'vou', 'foi', 'faz', 'dá', 'gosta', 'sou', 'dia'] },
  B: { stage: 7, caps: true, words: 8, sentences: 2, grades: [1, 1], sight: ['agora', 'todos', 'todas', 'fica', 'dois', 'três', 'hoje', 'já', 'quer', 'água', 'isso', 'esse', 'essa', 'você', 'pão', 'festa', 'vem', 'vamos', 'ninguém', 'nós', 'pequeno', 'pequena', 'seus', 'suas', 'nos', 'nas', 'bebem', 'casa', 'amigo', 'amiga', 'dança'] },
  C: { stage: 10, words: 10, sentences: 3, grades: [1, 1], sight: ['irmão', 'irmã', 'então', 'porque', 'outro', 'outra', 'sempre', 'amanhã', 'coisa', 'dentro', 'embaixo', 'nunca', 'quando', 'chega', 'chão', 'brinca', 'encontra', 'cima', 'sem', 'tanto', 'assim', 'estão', 'são', 'vão', 'cedo', 'mãe', 'mão', 'lá', 'têm', 'nem', 'começa'] },
  D: { stage: 12, words: 12, sentences: 3, grades: [1, 1], sight: ['chuva', 'filho', 'filha', 'olho', 'olhos', 'homem', 'mulher', 'trabalho', 'velho', 'velha', 'cheio', 'cheia', 'entre', 'quatro', 'abre', 'livro', 'professora', 'professor', 'quase', 'acha', 'tinha', 'cinco', 'brincar', 'hora', 'sobre', 'contra', 'primeiro', 'primeira', 'aquele', 'aquela', 'frente', 'trás'] },
  E: { stage: 14, words: 13, sentences: 3, grades: [1, 1], sight: ['quente', 'quanto', 'qual', 'pronto', 'pronta', 'atrás', 'através', 'enquanto', 'aquilo', 'pergunta', 'compra', 'próximo', 'próxima', 'porquê', 'quantos', 'quantas'] },
  F: { stage: 15, words: 15, sentences: 3, lines: 5, grades: [1, 2], sight: ['brasil', 'brasileiro', 'brasileira', 'animais'] },
  G: { stage: 16, words: 16, sentences: 3, lines: 5, pages: 7, grades: [2, 2], sight: ['rapidamente', 'devagarinho', 'imediatamente'] },
  H: { stage: 17, words: 17, sentences: 4, lines: 5, pages: 7, grades: [2, 2], sight: [] },
  I: { stage: 17, words: 18, sentences: 4, lines: 5, pages: 7, grades: [2, 3], sight: [] },
};
/** VIRA: the kinds of ending. `turn` of a book is one of these; a new kind is added here with its meaning */
const TURNS = {
  'era-outro': 'somebody or something is not what we thought', 'dono': 'the owner, or the guest nobody expected, shows up', 'troca': 'two swap their parts, or their things',
  'junto': 'two find a way to share or to do it together', 'consegue': 'after trying, somebody manages it', 'descobre': 'a question or a riddle is solved', 'surpresa': 'something appears that nobody waited for',
  'pergunta': 'the end asks the reader something', 'resposta': 'a funny or clever last word', 'ajuda': 'the small one helps the big one', 'espera': 'what was waited for comes at last', 'volta': 'what was lost, or left, comes back',
  'conta': 'the number at the end is not the one we thought', 'some': 'something is suddenly gone', 'dorme': 'the noise ends and somebody sleeps', 'muda': 'something grows or changes before our eyes', 'medo': 'the fear turns out small', 'plano': 'a plan goes another way',
};
/** pictures that show something that is not so, or that a child of today reads wrongly (seen on the contact sheets, 2026-12-28) */
const FORBIDDEN = {
  'sachunterricht/igel': 'shows a leech, no hedgehog: forest creatures/hedgehog',
  'sachunterricht/terrier': 'shows a rabbit burrow, no dog',
  'sachunterricht/linsen': 'shows lentils, no lenses',
  'sachunterricht/handzeichen': 'shows a child on a pogo-like scooter, no sign with the hand to a child',
  'sachunterricht/ecole': 'has French flags',
  'sachunterricht/rathaus': 'has a flag that is not Brazilian',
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
  'occupations/police_officer': 'wears an American uniform',
  'desserts and sweets/candy_cane': 'is an American sweet of Christmas',
  'activities/biking': 'rides without a helmet: sachunterricht/casque-velo or vehicles/bicycle',
  'forest creatures/firefly': 'looks like a wasp or a fly, no child sees a vaga-lume', 'camping/firefly': 'looks like a fly, no child sees a vaga-lume',
  'forest creatures/toad': 'is a green frog with red eyes, no sapo', 'birds 2/heron': 'has the red bill and legs of a stork, no garça', 'tree/walnut': 'carries orange fruit, no nogueira',
  'sachunterricht/vanha-purjelaiva': 'is a ship of later centuries with a flag',
  'accessories/badge': 'is the star of an American sheriff',
  'post office/mailbox': 'is an American letter box',
  '4th of July/flag': 'is the flag of the United States',
};
/** T7: pictures with one right name in Brazil; the word of the page must be this one (or the picture is another one) */
const PIC_NAME = {
  'birds 2/macaw': ['papagaio', 'periquito'], 'sachunterricht/br-arara': ['arara', 'araras'], 'sachunterricht/br-pao-de-queijo': ['queijo', 'pão de queijo', 'pão'],
  'sachunterricht/kastanie': ['castanha'], 'zoo animals/camel': ['dromedário'], 'sachunterricht/flyttekasse': ['caixa'], 'sachunterricht/ogre': ['ogro'],
  'toys/car': ['carrinho'], 'toys/swing': ['balanço'], 'toys/slide': ['escorregador'], 'space/telescope': ['telescópio'], 'vegetables/green_beans': ['vagem', 'vagens'], 'forest creatures/deer': ['cervo'],
  'sachunterricht/smasten': ['pedrinhas', 'pedras', 'pedra'], 'camping/rope': ['corda'], 'sachunterricht/recht-schutz': ['pare', 'mão'], 'sachunterricht/spaghetti': ['macarrão', 'espaguete'], 'sachunterricht/sorciere': ['bruxa'],
  'accessories/medal': ['medalha'], 'At the Supermarket/can': ['lata'], 'beach/net': ['rede'], 'occupations/veterinarian': ['veterinária', 'doutora'], 'occupations/tailor': ['costureira'], 'sachunterricht/hochrad': ['biciclo'],
  'vegetables/corn': ['milho'], 'At the Supermarket/corn': ['milho'], 'fruits/peach': ['pêssego', 'pêssegos'], 'fruits/watermelon': ['melancia', 'melancias'], 'toys/kite': ['pipa', 'pipas'], 'clothing/t-shirt': ['camiseta', 'camisetas'],
  'farm animals/turkey': ['peru'], 'birds 2/turkey': ['peru'], 'forest creatures/turkey': ['peru'], 'insects and bugs/ladybug': ['joaninha', 'joaninhas'], 'forest creatures/ladybug': ['joaninha', 'joaninhas'], 'birds 2/hummingbird': ['beija-flor'],
};
/** \b does not know á or ç: the edge of a word, for the lists below */
const EDGE = '(?:(?<![a-zà-ü])(?=[a-zà-ü])|(?<=[a-zà-ü])(?![a-zà-ü]))';
const edged = (list) => { for (const x of list) x[0] = new RegExp(x[0].source.replace(/\\b/g, EDGE), x[0].flags); return list; };
/** SAFE: what a child might copy is made safe in the note ("adulto"), or the book says why not (allow: ['seguro']) */
const SAFE = edged([[/\b(?:telhados?|laje|escada de mão)\b/, 'someone on a roof or a ladder'], [/\b(?:nadar|nadam|nadando|nadou|nadamos|piscinas?|mergulh[a-zà-ü]+|cachoeiras?|banho de rio|banho de mar)\b/, 'a child in the water'],
  [/\b(?:fogueiras?|fogo|velas?|velinhas?|fogão|fósforos?|churrasqueira)\b/, 'fire'], [/\bcogumelos?\b/, 'mushrooms'], [/\b(?:martelo|serrote|facas?|facão)\b/, 'a tool that hurts'], [/\b(?:pipas?|pandorgas?)\b/, 'a kite: open field, no wires, no cerol']]);
/** WRONG: what is said wrongly, or teaches a danger */
const WRONG = edged([
  [/(?:chov|chuv|tempestade|trovão|trovoa|relâmpago|raios?\b)[^]*?(?:debaixo d[aeo]|embaixo d[aeo]|sob) (?:uma |um |a |o )?(?:árvore|mangueira|ipê|goiabeira|coqueiro)|(?:debaixo d[aeo]|embaixo d[aeo]|sob) (?:uma |um |a |o )?(?:árvore|mangueira|ipê|goiabeira|coqueiro)[^]*?(?:chov|chuv|tempestade|trovão|relâmpago)/i, 'nobody shelters under a tree in the rain'],
  [/(?:\bpão\b|\bmigalh)[^]{0,40}\b(?:patos?|patinhos?|gansos?|cisnes?)\b|\b(?:patos?|patinhos?|gansos?|cisnes?)\b[^]{0,40}\b(?:pão|migalhas?)\b/i, 'no bread for ducks and geese'],
  [/\bneva\b|\bnevou\b|boneco de neve/i, 'no snow outside a Brazilian window (say where, in the note)'],
  [/balão de são joão|\bsolt(?:a|am|ar|ou) (?:um |o |os )?bal(?:ão|ões)\b/i, 'a paper balloon with fire is a crime and a danger: «bexiga», or «o balão voou»'],
  [/\bcerol\b/i, 'no cerol on the line of a kite'], [/\bfogos de artifício\b|\brojão\b|\bbombinhas?\b/i, 'no fireworks in the hand of a child'],
  [/(?:inverno|junho|julho|são joão)[^]{0,40}\b(?:neve|calorão)\b|(?:natal|dezembro)[^]{0,40}\b(?:neve|frio)\b/i, 'the seasons of Brazil: Christmas in the summer, Festa Junina in the cool season'],
]);
/** PT: what Brazil says otherwise */
const PORTUGAL = edged([[/\bautocarros?\b/i, 'ônibus'], [/\bcomboios?\b/i, 'trem'], [/\btelem[óo]ve(?:l|is)\b/i, 'celular'], [/\bgelados?\b(?= de)/i, 'sorvete'], [/\bsumos?\b/i, 'suco'], [/\bfact?os?\b/i, 'fato'], [/\bequipas?\b/i, 'equipe'], [/\bfrigoríficos?\b/i, 'geladeira'], [/\bcasas? de banho\b/i, 'banheiro'],
  [/\braparig[a]s?\b/i, 'menina'], [/\bmiúd[oa]s?\b/i, 'criança'], [/\bpequenos?-almoços?\b/i, 'café da manhã'], [/\bcamisolas?\b/i, 'camiseta (a camisola is a nightdress)'], [/\bpass(?:adeira|eio) (?:de peões|dos peões)\b|\bpeões\b/i, 'faixa de pedestres, pedestres'], [/\bpeúgas?\b/i, 'meia'], [/\bfato de banho\b/i, 'maiô, sunga'], [/\bbicha\b/i, 'fila'],
  [/\brebuçados?\b/i, 'bala'], [/\bpastilhas? elásticas?\b/i, 'chiclete'], [/\bmontras?\b/i, 'vitrine'], [/\bpropinas?\b/i, 'mensalidade'], [/\bpassageir[oa]s? do comboio\b/i, 'do trem'], [/\bcarruage(?:m|ns)\b(?= do)/i, 'vagão'], [/\bagrafador\b/i, 'grampeador'], [/\bautoclismo\b/i, 'descarga'], [/\bchávenas?\b/i, 'xícara'],
  [/\btu\b|\bteus?\b|\btuas?\b|\bcontigo\b|\bvós\b|\bvoss[oa]s?\b|\bconvosco\b/i, 'você, seu, sua'], [/\b(?:foste|fizeste|disseste|vieste|comeste|bebeste|deste-me|[a-zà-ü]{3,}aste(?<!contraste|desgaste))\b/i, 'a verb of «tu»: você'],
  [/\best(?:á|ão|ou|amos|ava|avam) a [a-zà-ü]+[aei]r\b/i, 'está brincando (never «está a brincar»)'], [/\bgir[oa]s?\b(?= !|!)/i, 'legal, bonito'], [/\bfixe\b/i, 'legal'], [/\btreta\b|\bputos?\b/i, ''], [/\bpapagaios? de papel\b/i, 'pipa'], [/\bbaloiços?\b/i, 'balanço'], [/\brelva(?:do)?\b/i, 'grama, gramado'], [/\bficheiros?\b/i, 'arquivo'],
  [/\becrã\b/i, 'tela'], [/\bstock\b/i, ''], [/\btalho\b/i, 'açougue'], [/\bmarisco\b/i, 'frutos do mar'], [/\bcoelhinho da páscoa\b/i, 'coelho da Páscoa'], [/\bpai natal\b/i, 'Papai Noel'], [/\bjardim infantil\b|\bjardim de infância\b/i, 'educação infantil'], [/\bbata\b(?= da escola)/i, 'uniforme'], [/\bdurex\b/i, 'fita adesiva'],
  [/\b(?:actividade|direct[oa]|correct[oa]|óptim[oa]|acção|baptiza[a-zà-ü]*|adopt[a-zà-ü]+)\b/i, 'the spelling of today: atividade, direto, correto, ótimo, ação'], [/\b(?:António|Mónica|bebé|bebés|ténis|génio|fenómeno|económico|cómodo|quilómetros?|cómic[oa]|colónia|académic[oa]|pónei|judo|puré|croché)\b/i, 'Brazil writes ô, ê: Antônio, bebê, tênis, gênio, quilômetro']]);
/** FEIO: words that have a coarse second meaning in Brazil, or that hurt somebody (allow: the word itself) */
const FEIO = edged([[/\bpintos?\b/i, 'pintinho'], [/(?<!-)\bpaus?\b(?!-)/i, 'graveto, galho, madeira'], [/\bpirus?\b/i, 'peru'], [/\bveados?\b/i, 'cervo'], [/\bsacos?\b(?! de)/i, 'sacola, saquinho'], [/\brolas?\b/i, 'rolinha (the bird); «rolou», «vai rolando» for a ball'], [/\bpicas?\b(?!-)/i, ''], [/\bchup(?:a|am|ar|ou|o|ei|ando)\b/i, 'toma (sorvete), come (bala)'],
  [/\bpererecas?\b/i, 'rã'], [/\bperiquitas?\b/i, 'periquito'], [/\bpombas?\b/i, 'pombo'], [/\btrepa[a-z]*\b|\btrepou\b/i, 'sobe'], [/\bxanas?\b|\bxotas?\b|\bcus?\b|\bbundas?\b/i, 'bumbum'], [/\bbichas?\b/i, 'bicho'], [/\btetas?\b/i, ''], [/\bmoleques?\b/i, 'menino'], [/\bmulat[oa]s?\b|\bdenegr[a-z]+\b|\bjudi(?:a|ar|ou|ação)\b/i, 'a word that hurts'],
  [/\bíndi[oa]s?\b/i, 'indígena, or the name of the people'], [/\bcriado-mudo\b/i, 'mesinha'], [/\bquentão\b|\bcachaça\b|\bcerveja\b|\bvinho\b|\b(?:a|uma|de|da|com|tomou|bebe) pinga\b/i, 'no alcohol'], [/\bcacetes?\b|\bcacetada\b/i, ''], [/\bmijo\b|\bmijou\b|\bpeid[oa][a-z]*\b/i, 'xixi, pum'], [/\bburr[oa]!/i, 'nobody is called burro'], [/\bgord[oa]s?\b(?!ur)/i, 'a body is not laughed at: redondo, enorme'], [/\banão\b|\banões\b/i, 'gnomo, duende']]);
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
const roomOf = (stage) => (stage >= LONG_FROM ? { words: 16, sentences: 4, lines: 5 } : { words: stage <= 3 ? 8 : stage < TWO_FROM ? 11 : 13, sentences: 4, lines: MAX_LINES });
/** THE FIRST 60 BOOKS ARE FIXED: what their pages print is read from words.pt.js alone (OWN), never from what a part adds */
const LIVE = LISTS.OWN; const LIVE_LEX = buildLexicon(LIVE);
let LIVE_IDS = null;
const isLive = (b) => { if (!LIVE_IDS) LIVE_IDS = new Set(require('./books.pt.js').OWN_IDS); return LIVE_IDS.has(b.id); };
const special = (w, b) => (isLive(b) ? LIVE.CARE : CARE).includes(w) && !(b.allow || []).includes(w);

/** F6 */
function checkWarm(b, lex) {
  if (!b.warm) return warmUp(b).length < 6 ? ['F6: fewer than six warm-up words left at etapa ' + b.stage + ' (name six in the book: warm)'] : [];
  const bad = []; const inBook = new Set([b.title, ...(b.pages || [])].flatMap((t) => tokens(t).map(norm)));
  if (b.warm.length !== 6 || new Set(b.warm.map(norm)).size !== 6) bad.push('F6: ' + b.warm.length + ' warm-up words (six different ones)');
  for (const w of b.warm) {
    const e = lex[norm(w)];
    if (!e) { const r = refuseFirst(w, b.stage, lex); if (r) bad.push('F6: the warm-up word ' + r); } else if (e.stage > b.stage) bad.push('F6: the warm-up word "' + w + '" is read from etapa ' + e.stage + ': ' + e.why);
    if (inBook.has(norm(w))) bad.push('F6: the warm-up word "' + w + '" stands in the book');
    if (special(norm(w), b)) bad.push('F5 warm-up: "' + w + '" needs care');
  }
  if (b.warm.filter((w) => lex[norm(w)] && lex[norm(w)].stage === b.stage).length < 3) bad.push('F6: fewer than three warm-up words of etapa ' + b.stage);
  return bad;
}
/** P: punctuation and spelling signs of any text */
const SAY = '(?:diz|dizem|digo|dizemos|pergunta|perguntam|pergunto|grita|gritam|grito|responde|respondem|ri|riem|canta|cantam|pensa|lê|leem|leio|sussurra|repete|repetem|explica|conta|avisa|chama|pede|pedem|suspira|fala|falam|disse|disseram|perguntou|gritou|respondeu|falou|pediu|cantou|pensou|avisou)';
const L_ = '(?<![a-zà-üA-ZÀ-Ü])'; const _R = '(?![a-zà-ü])';
/** words nobody writes without their accent (the ones that also exist without it are left out) */
const NEEDS_ACCENT = 'voce|voces|vovo|vovos|tambem|ninguem|alguem|nao|entao|irmao|irma|mae|maes|pao|paes|mao|maos|chao|aviao|leao|balao|baloes|macarrao|feijao|coracao|limao|limoes|botao|fogao|portao|violao|cafe|picole|jacare|jacares|robo|robos|sofa|ate|agua|aguas|aguia|arvore|arvores|passaro|passaros|onibus|maquina|musicas|lapis|facil|dificil|ultimo|ultima|proximo|numeros|pagina|paginas|familia|familias|historias|aniversario|otimo|otima|ja|tres|pe|pes|cha|chapeu|ceu|veu|trofeu|papeis|aneis|heroi|saude|bau|taxi|maca verde|sotao|porao|violoes|sao|estao|vao|daqui a|amanha|manha|manhas|rapido|rapida|relogio|oculos|chines|frances|ingles|portugues|tenis|onca pintada|alo|ola|ali?s|atras|atraves|lampada|lampiao|medica|helicoptero|hipopotamo|esta (?:em|no|na|nos|nas|aqui|ali|com|muito|chei[oa]|vazi[oa]|pront[oa]|triste|feliz|alegre)';
const TOO_MANY = 'idéias?|assembléia|jibóia|jóias?|vôo|enjôo|zôo|lêem|vêem|pára|pêlos?|pólo|pêras?|tranqüil[oa]|lingüiça|freqüente|heróico|feiúra|côco|urubús?|bambús?|tatús?|perús?|caquí|sací|ítem|alí|aquí|assím|cajú|cajús|bôlo|êle|êles|bóia|fôr|tôda|tôdas|gôsto|bumba-meu-boi|kimonos?|saúva s';
function checkSigns(text, where, dash = false) {
  const bad = dash ? checkDash(text, where) : []; const t = plain(text); const say = (m) => bad.push('P ' + where + ': ' + m + ' in "' + t.slice(0, 70) + '"');
  if (/["«»„]/.test(t)) say('quotation marks other than “ ”');
  if (/['’‘]/.test(t.replace(/d’água/g, ''))) say('an apostrophe');
  if (/[¿¡]/.test(t)) say('¿ and ¡ are Spanish');
  if (!dash && /—/.test(t.replace(/travessão \(—\)/g, ''))) say('no travessão (up to nível F and in decodable books speech stands in “ ”; a break is – with spaces)');
  if ((t.match(/“/g) || []).length !== (t.match(/”/g) || []).length || /“[^”]*“/.test(t)) say('“ without its ”');
  if (/,”/.test(t)) say('the comma stands after ” (“Vem”, diz Lia.)');
  if (/[.!?…]”\./.test(t)) say('one end mark is enough (Lia diz: “Vem!”)');
  if (new RegExp('”\\s+(?:me |lhe )?' + SAY + _R).test(t)) say('a comma is missing after ” (“Vem!”, diz Lia.)');
  if (/\.”,/.test(t)) say('no full stop before ”, (“Vem”, diz Lia.)');
  const story = /^(?:page|x)/.test(where);
  if (/:\s+“[^”]*[^.!?…”]”/.test(t) && story) say('after a colon the end mark stands inside (Lia diz: “Vem.”)');
  if (story && /(?:^|[.!?…”]\s+)“[^”]*[^.!?…”]”(?=\s+[A-ZÀ-Ü“]|\s*$|\.)/.test(t)) say('speech that stands alone ends inside (“Vem.”)');
  if (story && new RegExp(L_ + SAY + _R + ',?\\s+“').test(t)) say('a colon is missing before “ (Lia diz: “Vem.”)');
  if (/\s[?!]/.test(t)) say('a space before ? !');
  const na = new RegExp(L_ + '(?:' + NEEDS_ACCENT + ')' + _R, 'i').exec(t); if (na) say('"' + na[0] + '" lacks its accent');
  const tm = new RegExp(L_ + '(?:' + TOO_MANY + ')' + _R, 'i').exec(t); if (tm) say('"' + tm[0] + '": an accent too many (the spelling since 2009)');
  if (new RegExp(L_ + '(?:(?:de|em) (?:ele|ela|eles|elas|este|esta|esse|essa|isso|aqui)|(?:de|em|por) (?:o|a|os|as))' + _R).test(t.replace(/(?:depois|antes) de (?:o|a|ele|ela) [a-zà-ü]+ [a-zà-ü]*r\b/g, ''))) say('a contraction: do, na, pelo, dele, nesta, daqui');
  if (new RegExp(L_ + 'a (?:o|a|os|as)' + _R).test(t)) say('ao, à');
  if (new RegExp('(?:^|[.!?“]\\s*|, )(?:Por que|por que|O que|o que|Que|que)[?]').test(t) || /(?:por que|o que)[?!.]/i.test(t)) say('at the end of a question it is quê (Por quê?)');
  if (/porque [^?.!]*\?/i.test(t) && /^porque|[.!?“] ?porque/i.test(t)) say('a question asks «por que»');
  if (new RegExp(L_ + '(?:mim (?:faz|dá)|menas|a gente vamos|nós vai|fazem \\w+ anos|meia cansad[oa]|houveram)' + _R, 'i').test(t)) say('the norm of the school');
  if (/\s[,.;:”]|“\s|  /.test(t.replace(/“ ”/g, 'Q'))) say('a space too many');
  if (/\.\.\./.test(t)) say('… is one sign');
  if (/\bgr[áa]tis\b|\bgratuit/i.test(t)) say('never "grátis"');
  return bad;
}
/** DASH: the pages of níveis G to I write speech as Brazilian children's books do (decided 2026-12-28; BNCC EF03LP07: travessão in dialogue, 3º ano):
 *    — Você me ajuda? — pergunta Tainá. | — Ajudo! | — Vem — diz Ravi —, que já é tarde.
 *  A travessão before a capital opens a voice, a travessão before a small letter the words of the narrator; "—," gives the word back to the voice. When the
 *  narrator has closed with a full stop, the voice has ended: more speech needs its own line and stands for the next voice. paragraphs() = the voices of a
 *  page and the narrator between them. Each begins a printed line; Ler e conversar prints them the same way. */
function paragraphsAt(text) {
  const ws = plain(text).split(/\s+/).filter(Boolean); const starts = [0]; let turn = false; let inside = false; let closed = false;
  for (const [i, w] of ws.entries()) {
    const next = ws[i + 1] || '';
    if (w === '—' && /^[“A-ZÀ-Ü0-9…]/.test(next)) { if (i) starts.push(i); turn = true; inside = false; closed = false; continue; }
    if (turn && closed) { starts.push(i); turn = false; closed = false; }
    if (turn) { if (w === '—' && /^[a-zà-ü]/.test(next)) inside = true; else if (/^—,$/.test(w)) inside = false; else if (inside && /[.!?…]$/.test(w)) closed = true; }
  }
  return { ws, starts: [...new Set(starts)] };
}
const paragraphs = (text) => { const { ws, starts } = paragraphsAt(text); return starts.map((a, k) => ws.slice(a, starts[k + 1]).join(' ')); };
function checkDash(text, where) {
  const bad = []; const t = plain(text); const say = (m) => bad.push('P ' + where + ': DASH ' + m + ' in "' + t.slice(0, 70) + '"');
  if (new RegExp('”[,.]?\\s+(?:me |lhe )?' + SAY + _R + '|:\\s+“|(?:^|[.!?…]\\s+)“').test(t)) say('speech stands after a travessão from nível G on, not in “ ” (— Vem! — diz Lia.); “ ” only for a word or a title inside a sentence (allow: [\'aspas\'] for what is read from a letter or a sign)');
  if (/—[^\s,]|[^\s]—/.test(t)) say('a space on both sides of the travessão (— Vem! — diz Lia.)');
  if (/[,.;:]\s+—\s+[a-zà-ü]/.test(t)) say('no comma or full stop before the words of the narrator (— Vem — diz Lia.)');
  if (new RegExp('—\\s[^—]*[!?…]\\s+(?:me |lhe )?' + SAY + _R).test(t)) say('a travessão is missing before the verb (— Vem! — diz Lia.)');
  for (const p of paragraphs(text)) { if (/—$/.test(p)) say('no travessão at the end of a voice'); if (/^—/.test(p) && (p.match(/—/g) || []).length > 3) say('one voice, one remark of the narrator'); }
  const ls = text.split('|').map((x) => x.trim()); if (ls.some((l) => /—$/.test(l))) say('a travessão stands with its word, not at the end of a line');
  if (ls.some((l) => /^—,/.test(l))) say('«—,» stays on the line of the narrator');
  const lineStarts = new Set(); let n = 0; for (const l of ls) { lineStarts.add(n); n += l.split(/\s+/).filter(Boolean).length; }
  const { ws, starts } = paragraphsAt(text); for (const i of starts) if (!lineStarts.has(i)) say('a new voice, and the narrator after it, begin a new line (" | " before "' + ws[i] + '")');
  return bad;
}
const SMALL = new Set('o a os as um uma uns umas ao à aos às de do da dos das em no na nos nas num numa com por pelo pela para pra sem e ou é são era sou está estão há tem que se me te lhe nos seu sua seus suas meu minha meus minhas não sim já muito mais aí aqui ali lá foi ele ela eles elas eu você'.split(' '));
const NUMBER_WORD = '(?:dois|duas|três|quatro|cinco|seis|sete|oito|nove|dez|onze|doze|quinze|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|cem|cento|duzentos|trezentos|mil)';
const content = (t) => tokens(t).map(norm).filter((w) => !SMALL.has(w));
/** D: a vovó, o papai (never «para vovó»); without the article only when somebody is called («Vovó, vem!») */
const ARTICLE = /^(?:o|a|os|as|um|uma|ao|à|do|da|no|na|pelo|pela|meu|minha|seu|sua|nosso|nossa|outro|outra|cada|este|esta|esse|essa|querido|querida)$/i;
const bareKin = (t) => { const out = []; const ws = plain(t).split(/\s+/).filter((w) => w !== '—'); for (const [i, w] of ws.entries()) { const m = /^([“(]*)(mamãe|papai|vovó|vovô|vó|vô|tio|tia|titio|titia)([,!?…”.]?)/i.exec(w); if (!m || /^[a-zà-ü]/i.test(w.slice(m[0].length))) continue; const before = (ws[i - 1] || '').replace(/^[“(]+/, ''); if (ARTICLE.test(before)) continue; const called = (m[3] && (m[1] || i === 0 || /[.,!?:…”]$/.test(before) || /^(?:oi|olá|sim|não|e|obrigado|obrigada|tchau|ai|ei)$/i.test(before))); if (!called) out.push(m[2]); } return out; };
/** ART: a child's name without article, in every book the same way: Lia lê, a bola de Lia, para Lia */
const namedWithArticle = (t) => { const ws = plain(t).split(/\s+/); return ws.flatMap((w, i) => { const x = w.replace(/[“”?!.,:;…]/g, ''); return NAMES_ALL.has(x) && /^(?:o|a|os|as|do|da|dos|das|ao|à|no|na|pelo|pela)$/i.test(ws[i - 1] || '') ? [ws[i - 1] + ' ' + x] : []; }); };
const ME = /(?<![a-zà-ü])(?:eu|vejo|tenho|digo|faço|vou|sou|quero|posso|me|meu|minha|meus|minhas|comigo|mim|nós|nosso|nossa)(?![a-zà-ü])/i;
/** the questions the reviews found wrong: Q-A first person, Q-B «primeiro» against the cover, Q-C two readings, Q-D the picture answers too */
function checkQuestions(b, lex) {
  const bad = []; const may = (x) => (b.allow || []).includes(x); const same = b.cover && b.pics && b.pics[0] && b.cover.theme === b.pics[0].theme && b.cover.noun === b.pics[0].noun;
  for (const [i, t] of (b.talk || []).entries()) {
    const q = 'Q ' + (i + 1); const said = t.replace(/“[^”]*”/g, '');
    if (ME.test(said)) bad.push(q + ': Q-A the question speaks in the first person ("' + t + '"): o menino, a menina, a name, or no person');
    if (b.series === 'theme' && !same && /(?<![a-zà-ü])primeir[oa]s?(?![a-zà-ü])|antes de tudo|no começo/i.test(t)) bad.push(q + ': Q-B «primeiro» while the cover shows another picture than page 2: «antes de …», «além de …»');
    const m = /^(?:Que|Qual) (?:animal|bicho|bichinho|ave|menino|menina|amigo|amiga|criança|pessoa) ([a-zà-ü]+) ((?:o |a )[a-zà-ü]+|[A-ZÀ-Ü][a-zà-ü]+)\?$/.exec(t.trim()); if (m && !/^(?:é|está|há|vai|vive|mora|tem)$/.test(m[1]) && !may('duas leituras')) bad.push(q + ': Q-C two readings, "' + m[2] + '" may do it or have it done: «Quem …?», «Que bicho o menino …?» (allow: [\'duas leituras\'] when both give the same answer)');
    { const j = JOKE.exec(plain([b.title, ...(b.pages || [])].join(' '))); const v = /^(?:Quem|O que|Que [a-zà-ü]+)(?: é que)? ([a-zà-ü]+)/.exec(t.trim()); if (j && v && norm(j[1]) === v[1] && !/ de verdade\?/.test(t) && !may('brincadeira')) bad.push(q + ': Q-E the text gives this deed to a thing for fun ("' + j[0] + '"), so the question has two right answers: ask where, who is born, what comes before'); }
    if (/^O que (?:o |a |os |as )?[A-ZÀ-Üa-zà-ü-]+ (?:faz|fazem)(?: no fim)?\?$/.test(t.trim()) && !may('faz')) bad.push(q + ': Q-F «O que … faz?» is right only when the book tells one deed of this character: ask for the thing itself (allow: [\'faz\'] when it is only one)');
    if (b.series === 'theme' && /^(?:Como (?:é|são|está|estão)|Onde (?:está|estão|fica)|De que cor|Qual é a cor)(?![a-zà-ü])/i.test(t.trim()) && !may('figura')) bad.push(q + ': Q-D the picture gives other right answers to "' + t + '"');
  }
  return bad;
}
/** Q-E: a joke gives the deed to a thing («A cama mia!», «O chapéu pia»); a question «Quem mia?», «O que pia?» then has two right answers. */
const DEED = '(?:mia|pia|late|ri|fala|canta|chora|ronca|muge|berra|coaxa|conversa|grita)'; const THING = '(?:cama|chapéu|panela|bota|sofá|caixa|mala|sapato|armário|tapete|meia|gaveta|saco|sacola|mochila|cesta|porta|parede|livro|balde|rede|sino|lua|sol)';
const JOKE = new RegExp('(?<![a-zà-ü])' + THING + ' (' + DEED + ')(?![a-zà-ü])', 'i');
/** PRON: «Uma onda a leva»: a child reads this a, o as an article */
const PRON = /(?<=[a-zà-ü”] )(?:o|a|os|as) (?:leva|levou|pega|pegou|vê|viu|abraça|segue|come|comeu|encontra|puxa|deixa|põe|cobre|procura|chama)(?= [a-zà-ü]|[.,!?…]|$)(?! (?:da|do|de|que))/;
/** FIG: one word, one drawing in a book (the owl is not orange first and blue then); the drawings of two themes that are the same animal are listed */
const SAME_ART = new Set(['gato', 'gata', 'cavalo']);
const pictureClash = (list) => { const by = new Map(); const bad = []; for (const p of list) { const w = norm((p.words || [])[0] || ''); if (!w || SAME_ART.has(w)) continue; const f = p.theme + '/' + p.noun; if (by.has(w) && by.get(w) !== f) bad.push('"' + w + '" is ' + by.get(w) + ' and ' + f); else by.set(w, f); } return bad; };
function checkPictures(b) {
  if (b.series !== 'theme' || !b.cover || !Array.isArray(b.pics)) return [];
  const bad = []; const may = (x) => (b.allow || []).includes(x);
  if (!may('duas figuras')) for (const m of pictureClash([b.cover, ...b.pics].filter(Boolean))) bad.push('FIG: one character or thing, two drawings: ' + m);
  for (const [i, text] of (b.pages || []).entries()) {
    const p = b.pics[i]; if (!p) continue; const t = plain(text).toLowerCase();
    for (const w of p.words || []) if (new RegExp('(?:cadê (?:o|a|os|as|meu|minha) ' + w.toLowerCase() + '|(?<![a-zà-ü])' + w.toLowerCase() + ' (?:some|sumiu|sumiram)|(?:some|sumiu|sumiram) (?:o|a|os|as) ' + w.toLowerCase() + ')(?![a-zà-ü])').test(t) && !may('figura some')) bad.push('FIG page ' + (i + 1) + ': the text says that "' + w + '" is gone, and the page shows it large');
    if (p.theme === 'weather' && p.noun === 'cloud' && /(?<![a-zà-ü])(?:escur[ao]s?|cinzas?|pret[ao]s?|branc[ao]s?|chuva|chove|choveu|trovão|trovoada|vento|raios?)(?![a-zà-ü])/.test(t)) bad.push('FIG page ' + (i + 1) + ': weather/cloud is a pink cloud that smiles: for a dark or white cloud, rain and wind weather/cloudy');
  }
  return bad;
}
const WALKS = /(?<![a-zà-ü])(?:gat[oa]|gatinh[oa]|cachorr[oa]|cachorrinh[oa]|cão|sapo|rã|rato|ratinho|onça|leão|tigre|mico|macac[oa]|coelh[oa]|urso|burro|cavalo|vaca|bode|cabra|ovelha|porc[oa]|lobo|raposa|quati|tatu|capivara|anta|preguiça|lagartixa|jacaré|tartaruga|jabuti|elefante|girafa|hipopótamo|menin[oa]|bebê)s?(?![a-zà-ü])/i;
const FLIES = /(?<![a-zà-ü])(?:pássar[oa]|passarinh[oa]|ave|pomb[oa]|beija-flor|papagaio|periquito|tucano|arara|coruja|pardal|corvo|gaivota|pelicano|flamingo|águia|gavião|garça|andorinha|sabiá|bem-te-vi|urubu|maritaca|joão-de-barro|pato|galo|galinha|pintinho|peru|pavão|borboleta|abelha|vespa|mosca|mosquito|pernilongo|libélula|joaninha|vaga-lume|grilo|gafanhoto|besouro|cigarra|inseto|avião|helicóptero|foguete|nave|balão)(?:e?s)?(?![a-zà-ü])/i;
/** how the text itself speaks: D, ART, PT, FEIO, WRONG, SAFE, PAG, POUSA and a title in capitals */
function checkSpeech(b) {
  const bad = []; const may = (x) => (b.allow || []).includes(x); const all = plain([b.title, ...(b.pages || [])].join(' ')); const note = b.note || '';
  const pages = (b.pages || []).map((t, i) => ['page ' + (i + 1), t]); const asks = (b.talk || []).map((t, i) => ['question ' + (i + 1), t]); const says = (b.answers || []).map((t, i) => ['answer ' + (i + 1), t]);
  for (const [k, t] of [['title', b.title || ''], ...pages, ...asks, ...says]) { for (const w of bareKin(t)) bad.push('D ' + k + ': "' + w + '" without its article (a vovó, o papai; bare only when someone is called)'); if (!may('artigo')) for (const w of namedWithArticle(t)) bad.push('ART ' + k + ': "' + w + '": the series says a name without article (Lia, de Lia, para Lia)'); }
  for (const [k, t] of [['title', b.title || ''], ...pages, ...asks, ['note', note]]) for (const [rule, list] of [['PT', PORTUGAL], ['FEIO', FEIO]]) for (const [re, br] of list) { const m = re.exec(plain(t)); if (m && !may(m[0].toLowerCase())) bad.push(rule + ' ' + k + ': "' + m[0] + '" ' + (rule === 'PT' ? 'is not what Brazil says' : 'has a second meaning in Brazil, or hurts') + ': ' + (br || 'another word')); }
  for (const [k, t] of [...pages, ...asks, ['note', note]]) if (/(?:primeir[oa]s?|segund[oa]|terceir[oa]|quart[oa]) páginas?|páginas? (?:um|dois|três|quatro)(?![a-zà-ü])/i.test(plain(t))) bad.push('PAG ' + k + ': the pages carry the numbers 2, 3, 4, so nobody counts them: «no começo», «no fim», «na última página», or say what happens');
  if (!may('pousar')) { const book = [b.title, ...(b.pages || [])].join(' '); for (const [k, t] of [...pages, ...asks, ['note', note]]) { const m = /([^.!?]*)(?<![a-zà-ü])pous(?:a|am|ou|aram|ar|ando)(?![a-zà-ü])/i.exec(plain(t)); if (m && (WALKS.test(m[1].split(/\s+/).slice(-4).join(' ')) || !FLIES.test(book))) bad.push('POUSA ' + k + ': only birds, insects and aeroplanes «pousam»; a cat or a frog sobe, pula, senta'); } }
  if (!(b.series === 'theme' && b.level >= 'H') && !may('pronome')) for (const [k, t] of pages) { const m = PRON.exec(plain(t).replace(/“[^”]*”/g, '“”')); if (m) bad.push('PRON ' + k + ': "' + m[0] + '": this o, a reads like an article (before nível H write the noun)'); }
  for (const [k, t] of pages) for (const [re, why] of WRONG) if (re.test(plain(t)) && !may('explica')) bad.push('WRONG ' + k + ': ' + why);
  if (!may('seguro')) for (const [re, why] of SAFE) if (re.test(all.toLowerCase()) && !/adult|bombeir|professor|defesa civil/i.test(note)) bad.push('SAFE: ' + why + ': the note says what an adult does (or allow: [\'seguro\'])');
  if (/(?<![a-zà-ü])(?:seus?|suas?) (?:mãe|mamãe|pai|papai|pais|irmãos?|irmãs?|av[óô]s?|vov[óô]|família)(?![a-zà-ü])[^.?]*\?/i.test(note.replace(/“[^”]*”/g, ''))) bad.push('FAM note: a question about the child’s own family (nobody knows who lives at home): «na sua casa», «alguém»');
  const ts = (b.title || '').split(/\s+/); for (const [i, w] of ts.entries()) if (i > 0 && !/[.!?:]$/.test(ts[i - 1])) { const x = w.replace(/[“”?!.,:;]/g, ''); if (/^[A-ZÀ-Ü]/.test(x) && !/^“/.test(w) && !NAMES_ALL.has(x) && !PLACES.has(x) && !may(x)) bad.push('P title: "' + x + '" with a capital (only the first word and names)'); }
  return bad;
}
const PLACES = new Set('Brasil Terra Lua Sol Marte Júpiter Saturno Vênus Natal Páscoa Carnaval Junina João São Amazônia Amazonas Pantanal Bahia Recife Salvador Ceará Pará Belém Minas Rio Paulo Brasília Atlântico Ano-Novo Noel Independência Bandeira'.split(' '));
/** Q and N */
function checkTalkAndNote(b, lex) {
  const bad = [...checkQuestions(b, lex), ...checkSpeech(b)]; const text = new Set((b.pages || []).flatMap(content)); const title = new Set(content(b.title || '')); const A = b.answers || [];
  if (A.length !== (b.talk || []).length) bad.push('Q: ' + A.length + ' answers for ' + (b.talk || []).length + ' questions (answers: one each)');
  const seen = new Map(); const coverWords = new Set([b.cover, ...(b.pics || [])].filter((p) => p && b.cover && p.theme === b.cover.theme && p.noun === b.cover.noun).flatMap((p) => p.words || []).map(norm));
  for (const [i, a] of A.entries()) {
    const q = 'Q ' + (i + 1); const infer = a.startsWith('~'); const c = content(a.replace(/^~\s*/, '')); const key = [...c].sort().join(' ');
    if (!c.length) { bad.push(q + ': the answer "' + a + '" says nothing'); continue; }
    if (infer) { if (!(b.series === 'first' ? b.stage >= 13 : b.level >= 'D')) bad.push(q + ': an answer to infer (~) only from nível D and etapa 13 on'); } else for (const w of c) if (!text.has(w)) bad.push(q + ': "' + w + '" of the answer stands on no page');
    if (c.every((w) => title.has(w))) bad.push(q + ': the title already answers it ("' + a + '")');
    if (b.series === 'theme' && c.every((w) => coverWords.has(w))) bad.push(q + ': the cover picture already answers it ("' + a + '")');
    const asked = new Set(content((b.talk || [])[i] || '')); if (c.every((w) => asked.has(w))) bad.push(q + ': the question holds its answer ("' + a + '")');
    if (seen.has(key)) bad.push(q + ': the same answer as question ' + seen.get(key)); seen.set(key, i + 1);
    for (const [j, t] of (b.talk || []).entries()) if (j !== i) { const other = new Set(content(t)); if (c.every((w) => other.has(w))) bad.push(q + ': question ' + (j + 1) + ' gives its answer away ("' + a + '")'); }
  }
  for (const [i, t] of (b.talk || []).entries()) { if (!/\?$/.test(t.trim())) bad.push('Q ' + (i + 1) + ': a question ends in ?'); if (/(?<![a-z])capa(?![a-z])|primeira página|desenho|ilustraç|(?<![a-z])figura/i.test(t)) bad.push('Q ' + (i + 1) + ': it asks about a page or a picture, not about the story'); }
  const note = b.note || ''; const words = new Set([b.title || '', ...(b.pages || [])].flatMap((t) => tokens(t).map(norm)));
  let rest = note;
  if (b.series === 'first') {
    const m = /^Novo na etapa (\d+): (.*?)\.(?=\s|$)/.exec(note);
    if (!m) bad.push('N: the note opens "Novo na etapa ' + b.stage + ': ….", words of the book in “ ”'); else {
      rest = note.slice(m[0].length);
      if (Number(m[1]) !== b.stage) bad.push('N: the note speaks of etapa ' + m[1]);
      const named = [...m[2].matchAll(/“([^”]+)”/g)].map((x) => norm(x[1]));
      if (!named.length) bad.push('N: name words of the book in “ ” after "Novo na etapa"');
      for (const w of named) { if (!words.has(w)) bad.push('N: "' + w + '" of the note stands not in the book'); const e = lex[w]; const st = e ? e.stage : null; if (st !== b.stage) bad.push('N: "' + w + '" is not new at etapa ' + b.stage + (st ? ' (etapa ' + st + ')' : '')); }
    }
    const h = /Palavras? frequentes?: (.*?)\.(?=\s|$)/.exec(note); const said = new Set(h ? [...h[1].matchAll(/“([^”]+)”/g)].map((x) => norm(x[1])) : []); const heart = new Set(wordsOf(b, lex).heart.map(norm));
    for (const w of heart) if (!said.has(w)) bad.push('N: the note does not name the word read as a whole "' + w + '" (Palavras frequentes: …)');
    for (const w of said) if (!heart.has(w)) bad.push('N: "' + w + '" is no «palavra frequente» of this book');
  }
  for (const m of rest.replace(/Comparem [^.]*\./g, '').matchAll(/“([^”\s]+)”/g)) { const w = norm(m[1]).replace(/[!?.…,]/g, ''); if (w.length > 3 && !words.has(w) && !(b.warm || []).map(norm).includes(w)) bad.push('N: "' + m[1] + '" of the note stands not in the book'); }
  if ((/\d/.test(rest.replace(/páginas? \d( e \d)?/g, '')) || new RegExp('(?<![a-zà-ü])' + NUMBER_WORD + '\\s+(?:metr|quil|gram|tonelad|cent[ií]metr|anos|mes|horas?|dias?|semana|graus|minut|segundos|vezes (?:ao|por)|ovos|dentes|patas|litr|espéci)').test(rest.toLowerCase())) && !(b.src && b.src.length)) bad.push('N: a figure in the note without a source (src: a key of SOURCES.md)');
  return bad;
}

/** speech with a travessão: the booklets, nível G to I */
const usesRaya = (b) => b.series === 'theme' && b.level >= 'G';
function checkBook(b, lex) {
  if (isLive(b)) lex = { ...lex, ...LIVE_LEX };
  const bad = [];
  const LV = b.series === 'theme' ? LEVELS[b.level] : null; const nPages = (LV && LV.pages) || 3; const big = caps(b);
  if (!b.title || !Array.isArray(b.pages) || b.pages.length !== nPages) bad.push('F4/T: a book has a title and ' + nPages + ' pages');
  for (const [i, text] of (b.pages || []).entries()) bad.push(...lineFit(text, 'page ' + (i + 1), LV ? LV.lines || MAX_LINES : roomOf(b.stage).lines, big ? CAPS_LINE : MAX_LINE));
  if (LV) for (const [i, text] of (b.pages || []).entries()) { const px = pagePic(text, big); if (px < PIC_MIN) bad.push('T4 page ' + (i + 1) + ': the text leaves the picture ' + px + ' px (' + PIC_MIN + ' at least)'); }
  if (!Array.isArray(b.talk) || b.talk.length < 2 || b.talk.length > 3 || !b.note) bad.push('a book has two or three talk questions and a teacher note');
  for (const [i, text] of (b.pages || []).entries()) if (text.includes('|') && tokens(text.split('|').pop()).length < 2) bad.push('F7 page ' + (i + 1) + ': the last line holds one word alone');
  for (const [k, t] of [['title', b.title || ''], ...(b.pages || []).map((t, i) => ['page ' + (i + 1), t]), ...(b.talk || []).map((t, i) => ['question ' + (i + 1), t]), ['note', b.note || '']]) bad.push(...checkSigns(t, k, usesRaya(b) && k.startsWith('page')).filter((m) => !(m.includes('not in “ ”') && (b.allow || []).includes('aspas'))));
  for (const [i, t] of (b.pages || []).entries()) if (!/[.!?…]”?$/.test(plain(t).trim())) bad.push('P page ' + (i + 1) + ': no sign at the end of the sentence');
  if (!TURNS[b.turn]) bad.push('VIRA: the book names the kind of its ending (turn: ' + Object.keys(TURNS).join(', ') + ')');
  if (b.series === 'first') {
    if (!stageOf(b.stage)) { bad.push('no etapa ' + b.stage); return bad; }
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
    if (!tokens([b.title, ...(b.pages || [])].join(' ')).some((t) => { const e = lex[norm(t)]; return e && e.stage === b.stage; })) bad.push('F1: no word of etapa ' + b.stage + ' itself stands in the book');
    if (b.stage >= TWO_FROM && (b.pages || []).filter((t) => sentences(t) < 2).length > 1) bad.push('F4: two pages of one sentence (from etapa ' + TWO_FROM + ' on a page has two; one page may have one)');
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
      const cores = ts.map(norm);
      if (i > 0) {
        if (ts.length > L.words) bad.push('T3 page ' + i + ': ' + ts.length + ' words (nível ' + b.level + ': ' + L.words + ' at most)');
        if (sentences(text) > L.sentences) bad.push('T3 page ' + i + ': ' + sentences(text) + ' sentences');
        if (b.pics && b.pics[i - 1] && !b.pics[i - 1].words.some((w) => cores.includes(w.toLowerCase()))) bad.push('T2 page ' + i + ': the word of its picture (' + b.pics[i - 1].words.join(', ') + ') is not in the text');
      }
      const ok = (w) => { if (sight.has(w) || carried.has(w)) return true; if (nw.has(w)) { usedNew.add(w); return true; } return !refuseFirst(w, L.stage, lex); };
      for (const t of ts) {
        const w = norm(t); if (special(w, b)) bad.push('F5 ' + (i ? 'page ' + i : 'title') + ': "' + t + '" needs care');
        if (ok(w)) continue;
        bad.push('T1 ' + (i ? 'page ' + i : 'title') + ': "' + t + '" is no sight word of nível ' + b.level + ', not readable by etapa ' + L.stage + ', not shown by the picture and no new word (' + refuseFirst(t, L.stage, lex) + ')');
      }
    }
    for (const w of nw) if (!usedNew.has(w)) bad.push('T1: the new word "' + w + '" stands nowhere in the book, or needs no place among the new words (read by rule, a sight word, or the word of its picture)');
  } else { bad.push('series ' + b.series); return bad; }
  bad.push(...checkTalkAndNote(b, lex), ...checkPictures(b));
  return bad;
}
function checkLexicon(lex, warm = WARM) {
  const bad = [];
  for (const [w, e] of Object.entries(lex)) if (e.syl.replace(/-/g, '') !== w.replace(/-/g, '')) bad.push('L1 "' + w + '": its syllables spell "' + e.syl.replace(/-/g, '') + '"');
  for (const [n, list] of Object.entries(warm)) for (const w of list) { const s = lex[w] ? lex[w].stage : null; if (s !== Number(n)) bad.push('L4 warm-up of etapa ' + n + ': "' + w + '" ' + (s ? 'is a word of etapa ' + s + (lex[w] ? ' (' + lex[w].why + ')' : '') : 'is not in the word list')); }
  return bad;
}
const checkLevels = (levels = LEVELS) => { const seen = new Map(); const bad = []; for (const [k, L] of Object.entries(levels)) for (const w of L.sight) { const x = w.toLowerCase(); if (seen.has(x)) bad.push('S1: the sight word "' + w + '" stands at nível ' + seen.get(x) + ' and ' + k); seen.set(x, k); } return bad; };
const POOR_DAD = /(?<![a-zà-ü])papai (?:não )?(?:dorme|ronca|cai|caiu|derruba|derrubou|perde|perdeu|esquece|esqueceu|queima|queimou|cochila|atrasa|se perde|erra|errou)(?![a-zà-ü])|(?:perdeu|esqueceu|derrubou) (?:o |a )?papai/i;
/** HUB: the key words of the overview page are readable at their etapa (hub-text/pt.js keyWords) */
function checkHub(text, lex) {
  const bad = []; for (const [n, word] of text) for (const t of tokens(word)) { const w = norm(t); const e = lex[w] ? lex[w].stage : (() => { const r = parse(w); return r.refuse ? 99 : r.stage; })(); if (e > n) bad.push('HUB etapa ' + n + ': "' + t + '" is read from etapa ' + e); }
  return bad;
}
/** the rules between books: no title twice, no cover twice in one level (K1), the endings (VIRA), the father (PAI) */
function checkTogether(books) {
  const bad = []; const ids = new Set(); const titles = new Map(); const covers = new Map();
  for (const b of books) {
    if (ids.has(b.id)) bad.push(b.id + ' stands twice'); ids.add(b.id);
    const t = norm(b.title).replace(/[^a-zà-ü ]/g, ''); if (titles.has(t)) bad.push(b.id + ': the title "' + b.title + '" is also that of ' + titles.get(t)); titles.set(t, b.id);
    if (b.cover) { const c = b.level + ' ' + b.cover.theme + '/' + b.cover.noun; if (covers.has(c)) bad.push('K1 ' + b.id + ': the cover ' + c + ' is also that of ' + covers.get(c)); covers.set(c, b.id); }
  }
  const flat = (t) => norm(t).replace(/[^a-zà-ü ]/g, '').split(' ').filter((w) => w && !['o', 'a', 'os', 'as', 'um', 'uma', 'de', 'do', 'da', 'dos', 'das', 'no', 'na', 'e'].includes(w)).join(' ').replace(/s(?= |$)/g, '');
  // VIRA: at most two books of one etapa or nível end alike
  const ends = new Map(); for (const b of books.filter((x) => x.pages && TURNS[x.turn])) { const k = (b.stage ? 'etapa ' + b.stage : 'nível ' + b.level) + ', ' + b.turn; ends.set(k, [...(ends.get(k) || []), b.id]); }
  for (const [k, ids] of ends) if (ids.length > 2) bad.push('VIRA ' + k + ': ' + ids.length + ' books end alike (' + ids.join(', ') + '; two at most)');
  // PAI: the father who sleeps, falls or loses things
  const papa = books.filter((b) => b.pages && /papai|(?<![a-zà-ü])pai(?![a-zà-ü])/i.test(plain([b.title, ...b.pages].join(' ')))); const poor = papa.filter((b) => POOR_DAD.test(plain([b.title, ...b.pages].join(' '))));
  if (poor.length > 1 && poor.length * 5 > papa.length) bad.push('PAI: the father sleeps, falls or loses things in ' + poor.length + ' of the ' + papa.length + ' books he stands in (' + poor.map((b) => b.id).join(', ') + '); one in five at most');
  const near = new Map(); for (const b of books) { const f = flat(b.title); if (f && near.has(f) && !(b.allow || []).includes('título')) bad.push('K2 ' + b.id + ': the title "' + b.title + '" is nearly that of ' + near.get(f)); near.set(f, b.id); }
  const named = books.filter((b) => b.pages && !isLive(b)).map((b) => tokens([b.title, ...b.pages].join(' ')).filter((w) => NAMES_ALL.has(w))).filter((x) => x.length);
  if (named.length >= 10 && named.filter((x) => x.some((w) => WIDE.has(w))).length * 5 < named.length) bad.push('E: of ' + named.length + ' later books that name somebody fewer than one in five has a name like ' + [...WIDE].slice(0, 6).join(', '));
  return bad;
}
/** E: names of children in today's classes in Brazil, of every root (never only for the child who loses or lacks something) */
const WIDE = new Set('Kauê Cauã Tainá Raoni Jaci Akin Dandara Zuri Ayana Malik Luanda Naomi Yumi Kenji Akemi Ravi Samira Amina Omar Maitê Wesley Kauã Enzo Yasmin Moacir Iara Potira'.split(' '));
const up1 = (w) => w.charAt(0).toUpperCase() + w.slice(1);
const NAMES_ALL = new Set(LISTS.NAMES.map((n) => up1(divide(n).word)));
function wordsOf(b, lex) {
  if (isLive(b)) lex = LIVE_LEX;
  const seen = new Set(); const out = { decodable: [], heart: [], sight: [], picture: [], new: [] };
  const stage = b.series === 'first' ? b.stage : LEVELS[b.level].stage; const sight = b.series === 'theme' ? sightOf(b.level) : new Set();
  const nw = new Map((b.newWords || []).map((x) => [x.toLowerCase(), x]));
  const small = new Set([b.title, ...b.pages].flatMap((t) => tokens(t)).filter((t) => t === norm(t)));
  const inner = new Map([b.title, ...b.pages].flatMap((t) => [...t.replace(/\|/g, ' ').matchAll(/[a-zà-ü,]\s+([A-ZÀ-Ü][a-zà-ü]+)/g)].map((m) => [norm(m[1]), m[1]])));
  const carriers = b.series === 'theme' ? new Set([...(b.cover.words || []), ...b.pics.flatMap((p) => p.words)].map((x) => x.toLowerCase())) : new Set();
  for (const text of [b.title, ...b.pages]) for (const t of tokens(text)) {
    const w = norm(t); if (seen.has(w)) continue; seen.add(w);
    const shown = inner.has(w) ? inner.get(w) : small.has(w) ? w : (lex[w] && lex[w].name) || nw.get(w) || w;
    if (b.series === 'first') (heartStage.has(w) && !(lex[w] && lex[w].stage <= stage) ? out.heart : out.decodable).push(shown);
    else if (nw.has(w)) out.new.push(shown); else if (carriers.has(w)) out.picture.push(shown); else if (sight.has(w)) out.sight.push(shown); else out.decodable.push(shown);
  }
  return out;
}
/** the warm-up of a decodable book: the six words it names itself (`warm`), else the first six of its etapa's list that it does not print */
function warmUp(b) {
  if (b.series !== 'first') return [];
  if (b.warm) return b.warm;
  const inBook = new Set([b.title, ...b.pages].flatMap((t) => tokens(t).map(norm)));
  return (LIVE.WARM[b.stage] || []).filter((w) => !inBook.has(w)).slice(0, 6);
}
module.exports = { TURNS, pictureClash, checkPictures, checkHub, paragraphs, paragraphsAt, usesRaya, WIDE, NAMES_ALL, PIC_NAME, SAFE, WRONG, PORTUGAL, FEIO, bareKin, namedWithArticle, sightOf, stageLines, SCOPE, LEVELS, FORBIDDEN, buildLexicon, checkBook, checkLexicon, checkTogether, checkSigns, wordsOf, warmUp, stageName, refuseFirst, tokens, plain, heartStage, parse, divide, stageOfParse, pagePic, checkLevels, lineFit, sentences, syllables, sylOf, caps };

if (require.main === module) {
  const arg = (k) => process.argv.includes('--' + k); const val = (k) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : null; };
  if (arg('word')) { const L0 = buildLexicon(); for (const w of (process.argv[process.argv.indexOf('--word') + 1] || '').split(/\s+/).filter(Boolean)) { const r = parse(w); console.log(r.refuse ? w + ': REFUSED, ' + r.refuse : r.syl + '  etapa ' + r.stage + ' (' + r.why + (L0[norm(w)] ? '; in the list)' : '; NOT in the list)')); } process.exit(0); }
  const built = buildLexicon();
  const text = '{\n' + Object.entries(built).map(([k, v]) => ' ' + JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n') + '\n}\n';
  if (arg('missing')) {
    const list = val('books') ? require(path.join(__dirname, 'parts', 'books.pt.' + val('books') + '.js')) : require('./books.pt.js'); const out = new Map();
    for (const b of list) for (const t0 of [b.title, ...b.pages, ...(b.warm || [])].flatMap(tokens)) { const t = t0; if (!built[norm(t)] && !heartStage.has(norm(t)) && !out.has(norm(t))) { const r = parse(t); out.set(norm(t), [r.refuse ? 0 : r.stage, r.refuse ? r.word + '  <- ' + r.refuse : (/^[A-ZÀ-Ü]/.test(t) ? t : norm(t)) + ' (' + r.syl + ')', b.id]); } }
    for (const [, [s, line, id]] of [...out].sort((a, b) => a[1][0] - b[1][0])) console.log((s || '??') + '\t' + line + '\t' + id); process.exit(0);
  }
  if (arg('write')) { fs.writeFileSync(LEX_FILE, text); console.log('lexicon: ' + Object.keys(built).length + ' words → ' + path.relative(process.cwd(), LEX_FILE)); process.exit(0); }
  let fails = 0; const fail = (m) => { fails++; console.log('FAIL  ' + m); };
  if (!fs.existsSync(LEX_FILE) || fs.readFileSync(LEX_FILE, 'utf8').replace(/\r\n/g, '\n') !== text) fail('L1 lexicon.pt.json is not what the word list writes (node scripts/readers/gate.pt.js --write)');
  const lex = fs.existsSync(LEX_FILE) ? JSON.parse(fs.readFileSync(LEX_FILE, 'utf8')) : built;
  for (const m of [...checkLexicon(lex), ...checkLevels()]) fail(m);
  const books = require('./books.pt.js');
  for (const m of checkTogether(books)) fail(m);
  for (const m of checkHub(require('./hub-text/pt.js').keyWords(), lex)) fail(m);
  for (const b of books) for (const m of checkBook(b, lex)) fail(b.id + ': ' + m);
  if (arg('list')) for (const b of books) { const w = wordsOf(b, lex); console.log('\n' + b.id + ' [' + (b.series === 'first' ? 'etapa ' + b.stage + ': ' + stageName(b.stage) : 'nível ' + b.level) + '] ' + b.title + '\n  ' + b.pages.map(plain).join(' / ') + '\n  ' + Object.entries(w).filter(([, v]) => v.length).map(([k, v]) => k + ': ' + v.join(' ')).join(' · ') + (b.series === 'first' ? '\n  warm up: ' + warmUp(b).join(' ') : '')); }
  if (arg('poison')) require('./gate.pt.poison.js')({ lex, fail, books, LIVE, LIVE_LEX, isLive });
  console.log(fails ? fails + ' problem(s)' : 'readers pt: ' + Object.keys(lex).length + ' words, ' + books.length + ' books (' + books.filter((b) => b.series === 'first').length + ' decodable, ' + books.filter((b) => b.series === 'theme').length + ' picture readers); all gates pass');
  process.exit(fails ? 1 : 0);
}
