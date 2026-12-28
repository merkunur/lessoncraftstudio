#!/usr/bin/env node
/**
 * The decodability gate of the MEXICAN SPANISH readers, minilibros (Daily Teaching System, Part 8). Same interface as gate.js (English) and the gates of
 * de, sv, no, nl, fr, fi, da and it, so the book engine (types/_shared/reader-book.js) takes the gate of the book's language.
 *
 *   node scripts/readers/gate.es.js            checks the word list, the syllables and every book
 *   node scripts/readers/gate.es.js --write    writes scripts/readers/lexicon.es.json from words.es.js (then read it)
 *   node scripts/readers/gate.es.js --poison   proves each rule in both directions
 *   node scripts/readers/gate.es.js --list     prints every book with its words by kind (for the reviewer)
 *   node scripts/readers/gate.es.js --word "pingüino tlacuache"          syllables, etapa and reason of any word (nothing is written)
 *   node scripts/readers/gate.es.js --missing [--books=1b]               the words the books use and the list lacks, by etapa, ready to paste
 *
 * Spanish is read BY RULE (scope.es.js). The gate divides a word into syllables, finds what the child must know to read it, and the word's etapa is the
 * latest among these. The list (words.es.js) says which words may stand in a book (and so is the spelling check); no word gets its etapa from the list.
 * Spanish writes its stress (mamá, lápiz) and its hiatus (tía, baúl), so the list holds plain words; only a foreign word carries its syllables ('*piz-za').
 *
 * SYLLABLES (the division taught in the primaria)
 *   R1  One consonant between two vowels opens the next syllable: ma-no. ch, ll, rr, qu, gu (gue, gui) are one sound: le-che, pe-rro, ju-gue-te.
 *   R2  p b t d c g f k with l or r stay together (not dl); tl stays together, as Mexico says it: li-bro, a-tle-ta, tla-cua-che.
 *   R3  Of two other consonants the first closes the syllable before: al-to, is-la; of three the last two stay when R2 holds (com-pra), else the last.
 *   R4  a, e, o (and any vowel with an accent on í, ú) side by side are two syllables: le-ón, tí-a, ba-úl; i or u beside another vowel stays: pie, a-gua.
 *   R5  y at the end of a word is a vowel (soy, muy); before a vowel it is a consonant (yo, a-yu-da). h has no sound and opens its syllable: a-ho-ra.
 * WHAT A WORD NEEDS: the codes of scope.es.js.
 *
 * Rules, minilibros etapa por etapa (decodable, a book of etapa N):
 *   F1  every word is in the list with its etapa at most N, or a word read at sight ("de un vistazo") of an etapa at most N; the title too
 *   F4  a title and three pages; one to four short sentences a page (from etapa 8 on one page at most has only one); words a page: etapa 2 and 3 at most
 *       8, 4 to 7 at most 11, 8 to 14 at most 13, 15 to 17 at most 16 (four sentences, five lines)
 *   F5  a word that needs care (words.es.js CARE) stands only where the book allows it (`allow`)
 *   F6  six warm-up words: the book's own (`warm`) or those of its etapa's list
 *   F8  the frame to draw in keeps 110 px
 * Rules, minilibros con ilustraciones (nivel A to I in LEVELS): T1 every word is a sight word, readable, shown by the page's picture or new (three at
 *   most); T2 one picture a page with its word in the text, the cover is a picture of the book; T3 words and sentences; T4 the picture keeps 140 px;
 *   T6 no picture of the FORBIDDEN list; T7 a picture has its right name
 * Every book:
 *   F7  at most four printed lines (five where said) of at most 22 characters; no word alone on the last line
 *   Q   `answers`: the answer to each question (for the reviewer; never printed). It stands in the pages, not in the title, not in its own question,
 *       it is not simply the picture of the cover, and two questions never have one answer. An answer the child must infer begins with '~' (from nivel D
 *       and etapa 13 on).
 *   N   the teacher's note: opens "Nuevo en la etapa N: …." with words of the book that are new at N in “ ”; "Palabras de un vistazo: …." names exactly the
 *       words read at sight; a single word in “ ” stands in the book; a figure (3 metros, diez kilos) needs a source (`src`, a key of SOURCES.md)
 *   Q-A no question in the first person · Q-B "primero" only when the cover is the picture of page 2 · Q-C no question with two readings (¿Qué animal busca
 *       el gato?) · Q-D no "cómo es", "de qué color", "dónde está" in a picture reader · D la abuela, el tío (bare only when called) · YO no needless "yo" ·
 *       WRONG and SAFE what a child might learn wrongly or copy · FAM no question of the note about the child's own mother, father, brothers · E names of today's classes in Mexico · MX words of Spain · QUE "Él lo tiene": lo, la
 *       without a noun before it on the page (warned by --list only)
 *   PAG no «segunda página» (the pages carry the numbers 2, 3, 4) · POSA only birds and insects «se posan»
 *   P   punctuation: “ ” for speech up to nivel F and in decodable books, the raya from nivel G on (RAYA: —¡Ven! —dice Lía.), comma after them before the verb (“¡Ven!”, dice Lía.), full stop after them at the end (“¡Ven!”.); ¿ ? and ¡ ! in
 *       pairs; question words with their accent; al, del; a title capitalizes its first word and names only
 *   S1  a sight word stands in one level only · K1 a cover stands once in a level · K2 no title twice or nearly twice (one letter, one small word)
 * In a page's text " | " marks the line break on the printed page.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const SCOPE = require('./scope.es.js');
const LISTS = require('./words.es.js');
const { CARE, WARM } = LISTS;
const LEX_FILE = path.join(__dirname, 'lexicon.es.json');

// ── the scope as look-ups ──
const codeStage = new Map(); const lengthStage = [];
for (const s of SCOPE.stages) { for (const c of s.codes) codeStage.set(c, s.n); if (s.length) lengthStage.push([s.length, s.n]); }
const heartStage = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) heartStage.set(h.toLowerCase(), s.n);
const stageOf = (n) => SCOPE.stages.find((s) => s.n === n);

// ── syllables ──
const V = 'aeiouáéíóúü'; const isV = (c) => !!c && V.includes(c);
const bare = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u' };
const isWeak = (c) => 'iuüy'.includes(c);                      // í and ú count as strong (R4)
/** the sounds of a word: [{ v } | { c, codes }]; c is written as the word writes it */
function units(w) {
  const out = []; let i = 0;
  const one = (len, codes) => { out.push({ c: w.slice(i, i + len), codes }); i += len; };
  while (i < w.length) {
    const c = w[i]; const n = w[i + 1]; const soft = n && 'eiéí'.includes(n);
    if (isV(c)) { out.push({ v: c }); i++; continue; }
    if (c === 'y' && !isV(n)) { out.push({ v: c }); i++; continue; }                      // soy, y
    if (c === 'c' && n === 'h') { one(2, ['ch']); continue; }
    if (c === 'l' && n === 'l') { one(2, ['ll']); continue; }
    if (c === 'r' && n === 'r') { one(2, ['rr']); continue; }
    if (c === 'q') { if (n !== 'u' || !'eiéí'.includes(w[i + 2] || '-')) return null; one(2, ['qu']); continue; }
    if (c === 'g' && n === 'u' && 'eiéí'.includes(w[i + 2] || '-')) { one(2, ['gue']); continue; }
    if (c === 'g' && n === 'ü') { if (!'eiéí'.includes(w[i + 2] || '-')) return null; one(1, ['güe']); continue; }
    if (c === 'g') { one(1, [soft ? 'ge' : 'ga']); continue; }
    if (c === 'c') { one(1, [soft ? 'ce' : 'ca']); continue; }
    if (c === 'ü') return null;
    one(1, [c]);
  }
  return out;
}
/** two consonants that stay together before the vowel (R2) */
const together = (a, b) => (a && b && ((a.c.length === 1 && 'pbtdcgfk'.includes(a.c) && (b.c === 'l' || b.c === 'r') && !(a.c === 'd' && b.c === 'l')))) || false;
/** a run of vowels → its syllables (R4) */
function splitRun(run) {
  const out = []; let cur = '';
  for (const [k, c] of run.entries()) { const p = run[k - 1]; if (k && ((!isWeak(c) && !isWeak(p)) || c === p)) { out.push(cur); cur = ''; } cur += c; }
  out.push(cur); return out;
}
/** 'tlacuache', '*piz-za' → { word, syl: [..], codes } or { word, refuse } */
function divide(entry) {
  let raw = entry.toLowerCase(); const foreign = raw.startsWith('*'); if (foreign) raw = raw.slice(1);
  if (foreign) { const syl = raw.split('-'); const word = syl.join(''); if (/[^a-záéíóúüñ]/.test(word)) return { word, refuse: 'a letter outside the alphabet' }; return { word, syl, codes: new Set(['w']), foreign: true }; }
  const word = raw;
  if (/[^a-záéíóúüñ]/.test(word)) return { word, refuse: 'a letter outside the alphabet' };
  if (/(.)\1\1/.test(word)) return { word, refuse: 'three equal letters in a row' };
  if (/([bdfgjkmpqstvwxzñ])\1/.test(word)) return { word, refuse: 'a double consonant Spanish does not write (a foreign word: "*piz-za")' };
  if ((word.match(/[áéíóú]/g) || []).length > 1) return { word, refuse: 'two accents' };
  const us = units(word); if (!us) return { word, refuse: 'a q, gu or gü the rules cannot read' };
  if (!us.some((u) => u.v)) return { word, refuse: 'no vowel' };
  const codes = new Set(); for (const u of us) { if (u.v) codes.add(bare[u.v] || (u.v === 'y' ? 'i' : u.v)); else for (const c of u.codes) codes.add(c); }
  const runs = []; for (const [k, u] of us.entries()) if (u.v) { if (k && us[k - 1].v) runs[runs.length - 1].s.push(u.v); else runs.push({ s: [u.v], k }); }
  const txt = (xs) => xs.map((x) => x.c).join(''); const syl = [];
  let onset = us.slice(0, runs[0].k);
  for (const [r, run] of runs.entries()) {
    if (onset.length > 1) codes.add(onset.length === 2 && (together(onset[0], onset[1]) || (onset[0].c === 't' && onset[1].c === 'l')) ? 'trabada' : 'w');
    const nuc = splitRun(run.s); if (nuc.some((n) => n.length > 1)) codes.add('diptongo');
    const from = run.k + run.s.length; const last = r + 1 === runs.length; const mid = us.slice(from, last ? us.length : runs[r + 1].k);
    let coda = []; let next = mid;
    if (last) { coda = mid; next = []; } else if (mid.length > 1) { const keep = together(mid[mid.length - 2], mid[mid.length - 1]) || (mid[mid.length - 2].c === 't' && mid[mid.length - 1].c === 'l') ? 2 : 1; coda = mid.slice(0, mid.length - keep); next = mid.slice(mid.length - keep); }
    if (coda.length) codes.add('cerrada');
    if (coda.length > 1 || (coda.length && !'nslrmdzjx'.includes(coda[0].c))) codes.add(last && coda.length > 1 ? 'w' : 'grupo');
    for (const [k, v] of nuc.entries()) syl.push((k ? '' : txt(onset)) + v + (k === nuc.length - 1 ? txt(coda) : ''));
    onset = next;
  }
  return { word, syl, codes };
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
  // the accent is spelling: two forms of one word stand in the list only when both exist
  for (const w of Object.keys(lex)) { const b = w.replace(/[áéíóú]/g, (c) => bare[c]); if (b !== w && lex[b] && !PAIRS.has(b) && !(/ó$/.test(w) && b.endsWith('o'))) bad.push('L3 "' + b + '" and "' + w + '" both stand in the list: one is misspelt (or add the pair to PAIRS)'); }
  if (bad.length) throw new Error('words.es.js holds words the rules cannot read:\n  ' + bad.join('\n  '));
  return lex;
}
/** words that exist with and without the accent */
const PAIRS = new Set('el tu mi si te se de mas que como cuando donde quien quienes cual cuales cuanto cuanta cuantos cuantas esta estas papa papas mama mamas aun bebe bebes tomas'.split(' '));
const caps = () => false;                                       // both cases from the first book on (scope.es.js)
const sylOf = (w, lex) => { const x = w.toLowerCase(); if (lex[x]) return lex[x].syl; const r = parse(x); return r.refuse ? null : r.syl; };
const withHyphens = (written, syl) => { let i = 0; return syl.split('-').map((s) => written.slice(i, (i += s.length))).join('-'); };
/** what the engine prints: the pages as written; the chips of a decodable book's companion page in syllables (me-sa), a word read at sight undivided */
function syllables(b, lex) {
  if (isLive(b)) lex = LIVE_LEX;
  const whole = (w) => heartStage.has(w.toLowerCase()) && !(lex[w.toLowerCase()] && lex[w.toLowerCase()].stage <= b.stage);
  return { text: (t) => t, chip: (w) => { if (b.series !== 'first' || whole(w)) return w; const s = sylOf(w, lex); return s ? withHyphens(w, s) : w; } };
}
/** the letters of an etapa («m, l»); a named etapa by its name */
const stageName = (n) => { const st = stageOf(n); if (!st) return ''; const parts = st.name.split(/\s+/); return parts.every((t) => [...t].length === 1 || t === 'rr') ? parts.join(', ') : st.name; };
const stageLines = (n) => { const st = stageOf(n); return st ? st.lines : [stageName(n)]; };

const tokens = (text) => text.replace(/[“”"!?¡¿.,:;–—…|()]/g, ' ').split(/\s+/).filter(Boolean);
const norm = (t) => t.toLowerCase();
const plain = (text) => text.replace(/\s*\|\s*/g, ' ');
// speech belongs to the sentence that names the speaker (“¡Ven!”, dice Lía.), and is a sentence (or more) of its own when it stands alone (“¡Ven!”.)
const sentences = (text) => plain(text).replace(/([.!?…])\s+—(?=[a-zá-úñ])/g, ' ').replace(/…(?=\s+[a-zá-úñ])/g, ' ').replace(/(^|[.!?…”]\s+|:\s+)“([^”]*)”\.(?=\s|$)/g, (m, a, q) => (/^:/.test(a) ? ' Q. ' : a + q + '. ')).replace(/“[^”]*”/g, 'Q').replace(/[¿¡]/g, ' ').split(/[.!?…]+/).map((x) => x.trim()).filter((x) => /[\p{L}]/u.test(x)).length;

function refuseFirst(tok, stage, lex) {
  const w = norm(tok); const hs = heartStage.get(w); const e = lex[w];
  if (e && e.stage <= stage) return null;
  if (hs !== undefined && hs <= stage) return null;
  if (hs !== undefined && !e) return '"' + tok + '" is a word read at sight from etapa ' + hs;
  if (e) return '"' + tok + '" (' + e.syl + ') is read from etapa ' + e.stage + ': ' + e.why;
  return '"' + tok + '" is not in the word list';
}

/** The picture readers. `stage`: what the child can sound out by then; `sight`: common words of the level the class already knows (each at one level; a
 *  level reads those of every level before it). A: primer grado from October; B: December; C: January, February; D: March; E: April, May; F: end of primer
 *  grado and the summer; G, H: segundo grado; I: end of segundo grado and tercer grado. G to I are a booklet (two sheets, a cover and seven pages). */
const LEVELS = {
  A: { stage: 5, words: 6, sentences: 1, grades: [1, 1], sight: ['el', 'la', 'un', 'una', 'es', 'hay', 'está', 'con', 'de', 'en', 'y', 'no', 'sí', 'aquí', 'mi', 'veo', 've', 'tiene', 'tengo', 'mamá', 'papá', 'grande', 'me', 'gusta', 'quiero', 'al', 'del', 'su', 'va', 'yo', 'muy', 'mira', 'abuela', 'abuelo', 'los', 'las', 'soy', 'come', 'dónde', 'para'] },
  B: { stage: 7, words: 8, sentences: 2, grades: [1, 1], sight: ['qué', 'que', 'quién', 'este', 'esta', 'juega', 'lo', 'le', 'se', 'por', 'más', 'todo', 'todos', 'dice', 'hoy', 'ahora', 'también', 'chico', 'chica', 'dos', 'tres', 'bebé', 'agua', 'ya', 'voy'] },
  C: { stage: 9, words: 10, sentences: 3, grades: [1, 1], sight: ['pero', 'porque', 'hace', 'después', 'niño', 'niña', 'noche', 'día', 'otro', 'otra', 'ahí', 'allá', 'afuera', 'abajo', 'arriba', 'juegan', 'quiere', 'cuando', 'leche', 'mucho', 'mucha', 'siempre', 'juntos', 'ella', 'luego', 'amigo', 'amiga', 'nos'] },
  D: { stage: 11, words: 12, sentences: 3, grades: [1, 1], sight: ['hermano', 'hermana', 'escuela', 'maestra', 'así', 'hasta', 'entre', 'hacen', 'abre', 'dentro', 'sobre', 'debajo', 'llega', 'lleva', 'ellos', 'hoja', 'hijo', 'hija', 'juego', 'gente', 'cuatro', 'cinco'] },
  E: { stage: 13, words: 13, sentences: 3, grades: [1, 1], sight: ['hacer', 'vez', 'veces', 'luz', 'feliz', 'contra', 'nombre', 'había', 'mientras', 'cielo', 'cerca', 'doce', 'once', 'diez', 'atrás', 'detrás', 'entonces', 'hizo', 'hora'] },
  F: { stage: 15, words: 15, sentences: 3, lines: 5, grades: [1, 2], sight: ['méxico', 'animales'] },
  G: { stage: 16, words: 16, sentences: 3, lines: 5, pages: 7, grades: [2, 2], sight: ['rápidamente', 'lentamente', 'inmediatamente'] },
  H: { stage: 17, words: 17, sentences: 4, lines: 5, pages: 7, grades: [2, 2], sight: [] },
  I: { stage: 17, words: 18, sentences: 4, lines: 5, pages: 7, grades: [2, 3], sight: [] },
};
/** pictures that show something that is not so, or that a child of today reads wrongly (seen on the contact sheets, 2026-12-28) */
const FORBIDDEN = {
  'sachunterricht/igel': 'shows a leech, no hedgehog: forest creatures/hedgehog',
  'sachunterricht/terrier': 'shows a rabbit burrow, no dog',
  'sachunterricht/linsen': 'shows lentils, no lenses',
  'sachunterricht/handzeichen': 'shows a child on a pogo-like scooter, no sign with the hand to a child',
  'sachunterricht/ecole': 'has French flags',
  'sachunterricht/rathaus': 'has a flag that is not Mexican',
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
  'occupations/police_officer': 'wears an American uniform',
  'desserts and sweets/candy_cane': 'is an American sweet of Christmas',
  'activities/biking': 'rides without a helmet: sachunterricht/casque-velo or vehicles/bicycle',
  'forest creatures/firefly': 'looks like a wasp or a fly, no child sees a luciérnaga', 'camping/firefly': 'looks like a fly, no child sees a luciérnaga',
  'forest creatures/toad': 'is a green frog with red eyes, no sapo', 'birds 2/heron': 'has the red bill and legs of a stork, no garza', 'tree/walnut': 'carries orange fruit, no nogal',
  'sachunterricht/vanha-purjelaiva': 'is a ship of later centuries with a flag',
  // Mexico
  'accessories/badge': 'is the star of an American sheriff',
  'post office/mailbox': 'is an American letter box',
  '4th of July/flag': 'is the flag of the United States',
  'food/taco': 'is a Tex-Mex taco with a hard shell',
};
/** T7: pictures with one right name; the word of the page must be this one (or the picture is another one) */
const PIC_NAME = {
  'sachunterricht/kastanie': ['castaña'], 'zoo animals/camel': ['dromedario'], 'sachunterricht/flyttekasse': ['caja'], 'sachunterricht/ogre': ['ogro'],
  'toys/car': ['carrito'], 'toys/swing': ['columpio'], 'toys/slide': ['resbaladilla'], 'space/telescope': ['telescopio'], 'vegetables/green_beans': ['ejotes', 'ejote'], 'forest creatures/deer': ['venado', 'venadito', 'cervatillo'],
  'sachunterricht/smasten': ['piedritas', 'piedras', 'piedra'], 'camping/rope': ['cuerda', 'reata'], 'sachunterricht/recht-schutz': ['alto', 'basta', 'mano'], 'sachunterricht/spaghetti': ['espagueti'], 'sachunterricht/sorciere': ['bruja'],
  'accessories/medal': ['medalla'], 'At the Supermarket/can': ['lata'], 'beach/net': ['red'], 'occupations/veterinarian': ['veterinaria', 'doctora'], 'occupations/tailor': ['sastre', 'costurera'], 'sachunterricht/hochrad': ['biciclo'],
  'vegetables/corn': ['elote', 'elotes'], 'At the Supermarket/corn': ['elote', 'elotes'], 'fruits/peach': ['durazno', 'duraznos'], 'fruits/watermelon': ['sandía', 'sandías'], 'toys/kite': ['papalote', 'papalotes'], 'clothing/t-shirt': ['playera', 'playeras'],
  'farm animals/turkey': ['guajolote'], 'birds 2/turkey': ['guajolote'], 'forest creatures/turkey': ['guajolote'], 'insects and bugs/ladybug': ['catarina', 'catarinas'], 'forest creatures/ladybug': ['catarina', 'catarinas'], 'birds 2/hummingbird': ['colibrí', 'colibríes'],
};
/** SAFE: what a child might copy is made safe in the note ("adulto"), or the book says why not (allow: ['seguro']) */
const SAFE = [[/\b(?:tejado|techos?|azoteas?|escalera de mano)(?![a-zá-úñ])/, 'someone on a roof or a ladder'], [/\b(?:nadar|nadan|nadando|nado|nadamos|albercas?)\b|\b(?:el|la|un|una) [a-zá-úñ]+ nada\b/, 'a child in the water'], [/\b(?:fuego|fogata|velas?|velita|estufa|comal|cerillos?)(?![a-zá-úñ])/, 'fire'], [/\bhongos?(?![a-zá-úñ])/, 'mushrooms'], [/\b(?:martillo|serrucho|cuchillos?)(?![a-zá-úñ])/, 'a tool that hurts']];
/** WRONG: what is said wrongly, or teaches a danger */
const WRONG = [[/por la ventan(?:a|illa) (?:pasa|pasan|sale|salen)(?![a-zá-ú])/i, '«por la ventana pasa»: it comes in or goes out through the window: frente a la ventana, desde la ventana veo'],
  [/(?:lluev|lluvi|tormenta|relámpago|rayo)[^]*?(?:bajo|debajo de|abajo de) (?:un |una |el |la |l)?(?:árbol|pino|encino|ahuehuete)|(?:bajo|debajo de|abajo de) (?:un |el )?(?:árbol|pino|encino|ahuehuete)[^]*?(?:lluev|lluvi|tormenta|relámpago)/i, 'nobody shelters under a tree in the rain'],
  [/(?:\bpan\b|migaj|tortilla)[^]{0,40}\b(?:patos?|gansos?|cisnes?)\b|\b(?:patos?|gansos?|cisnes?)\b[^]{0,40}\b(?:pan|migaj[ao]s?|tortillas?)\b/i, 'no bread for ducks and geese'],
  [/(?:invierno|navidad|diciembre)[^]{0,60}(?:muñeco de nieve|nieva)/i, 'no snow outside the window in a Mexican winter (a high mountain excepted: say so)']];
/** MX: what Mexico says otherwise */
const SPAIN = [[/\bvosotr[oa]s\b|\bos\b|\b[a-zá-ú]+(?:áis|éis)\b/i, 'ustedes'], [/\bvale(?=[,.!”])/i, 'está bien, sale'], [/\bcog(?:e|er|es|en|emos|ió|í)\b|\bcojo\b/i, 'toma, agarra'], [/\bzumos?\b/i, 'jugo'], [/\bpatatas?\b/i, 'papa'], [/\bordenador(?:es)?\b/i, 'computadora'], [/\bcoches?\b/i, 'carro'], [/\bcamisetas?\b/i, 'playera'], [/\bzapatillas\b/i, 'tenis'], [/\bgafas\b/i, 'lentes'], [/\btartas?\b/i, 'pastel'], [/\bpizarra\b/i, 'pizarrón'], [/\brotulador(?:es)?\b/i, 'plumón'], [/\bpajitas?\b/i, 'popote'], [/\bmazorcas?\b|\bchoclos?\b/i, 'elote'], [/\bjudías?\b|\balubias?\b/i, 'frijoles'], [/\bmelocot(?:ón|ones)\b/i, 'durazno'], [/\bcometas?\b(?! de)/i, 'papalote (a comet in the sky: allow)'], [/\btobog(?:án|anes)\b/i, 'resbaladilla'], [/\baceras?\b/i, 'banqueta'], [/\bmantas?\b/i, 'cobija'], [/\bpiscinas?\b/i, 'alberca'], [/\bmariquitas?\b/i, 'catarina'], [/\bsaltamontes\b/i, 'chapulín'], [/\bautob[uú]s(?:es)?\b/i, 'camión'], [/\benfadad[oa]s?\b/i, 'enojado'], [/\bbocadillos?\b/i, 'torta'], [/\bm[óo]vil(?:es)?\b/i, 'celular'], [/\bcole\b/i, 'escuela'], [/\bguays?\b|\bchulo\b/i, 'padre, bonito'], [/\bpav[oa]s?\b(?! real)/i, 'guajolote'], [/\bplastilina de\b/i, 'plastilina'], [/\bconduc(?:e|ir|en)\b/i, 'maneja'], [/\bcharla[nr]?\b/i, 'platica'], [/\baparcar?\b/i, 'estaciona'], [/\bfontaner[oa]s?\b/i, 'plomero'], [/\bcarteros? comerciales\b/i, 'cartero'], [/\bnevera\b/i, 'refrigerador'], [/\bgrifos?\b/i, 'llave'], [/\bbañador(?:es)?\b/i, 'traje de baño'], [/\bjerséis?\b|\bjersey\b/i, 'suéter'], [/\btebeos?\b/i, 'historieta'], [/\bmochuelo\b/i, 'tecolote'], [/\bcerillas?\b/i, 'cerillos'], [/\bgamberro\b|\btío (?:bueno|listo)\b/i, '']];
/** \b does not know á or ñ: the edge of a word, for the two lists */
const EDGE = '(?:(?<![a-zá-úüñ])(?=[a-zá-úüñ])|(?<=[a-zá-úüñ])(?![a-zá-úüñ]))';
for (const list of [SAFE, WRONG, SPAIN]) for (const x of list) x[0] = new RegExp(x[0].source.replace(/\\b/g, EDGE), x[0].flags);
const MAX_LINE = 22; const MAX_LINES = 4; const PAGE_H = 353; const PIC_MIN = 140; const FRAME_MIN = 110;
const linesOfPage = (text) => text.split('|').map((x) => x.trim());
const lineFit = (text, where, maxLines = MAX_LINES, max = MAX_LINE) => {
  const ls = linesOfPage(text); const bad = [];
  if (ls.length > maxLines) bad.push('F7 ' + where + ': ' + ls.length + ' lines (' + maxLines + ' at most)');
  for (const l of ls) if ([...l].length > max) bad.push('F7 ' + where + ': the line "' + l + '" holds ' + [...l].length + ' characters (' + max + ' at most)');
  return bad;
};
/** the picture (or frame) a page leaves, as reader-book.js sizes it */
const pagePic = (text) => { const ls = linesOfPage(text); const longest = Math.max(...ls.map((l) => [...l].length)); const size = Math.max(22, Math.min(30, Math.floor(296 / (longest * 0.6)))); return Math.min(PAGE_H - 62 - Math.ceil(ls.length * size * 1.3), 290); };
const sightOf = (level) => { const out = new Set(); for (const k of Object.keys(LEVELS)) { for (const w of LEVELS[k].sight) out.add(w.toLowerCase()); if (k === level) break; } return out; };
const TWO_FROM = 8; const LONG_FROM = 15;
const roomOf = (stage) => (stage >= LONG_FROM ? { words: 16, sentences: 4, lines: 5 } : { words: stage <= 3 ? 8 : stage < TWO_FROM ? 11 : 13, sentences: 4, lines: MAX_LINES });
/** THE FIRST 60 BOOKS ARE FIXED: what their pages print is read from words.es.js alone (OWN), never from what a part adds */
const LIVE = LISTS.OWN; const LIVE_LEX = buildLexicon(LIVE);
let LIVE_IDS = null;
const isLive = (b) => { if (!LIVE_IDS) LIVE_IDS = new Set(require('./books.es.js').OWN_IDS); return LIVE_IDS.has(b.id); };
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
const SAY = '(?:dice|dicen|digo|decimos|pregunta|preguntan|pregunto|grita|gritan|grito|responde|responden|contesta|contestan|ríe|canta|cantan|piensa|lee|leen|susurra|exclama|repite|explica|cuenta|avisa|llama|pide|piden|suspira|añade|dijo|preguntó|gritó|respondió|contestó|platica)';
const L_ = '(?<![a-zá-úüñ])'; const _R = '(?![a-zá-úüñ])';
/** words nobody writes without their accent (the ones that also exist without it are left out) */
const NEEDS_ACCENT = 'arbol|arboles|tambien|asi|aqui|ahi|alli|alla|despues|dia|dias|avion|camion|raton|leon|corazon|cancion|leccion|lapiz|facil|dificil|rapido|rapida|pajaro|pajaros|pagina|musica|numero|numeros|ultimo|ultima|quizas|quiza|adios|sabado|miercoles|jamas|detras|ademas|sofia|maria|tio|tia|rio|frio|frios|oido|raiz|maiz|baul|cafe|sofa|jamon|jabon|boton|balon|melon|limon|mexico|util|debil|azucar|telefono|platano|platanos|pinguino|murcielago|jardin|delfin|calcetin|algun|ningun|segun|dieciseis|veintidos|todavia|habia|tenia|queria|decia|podia|estan|estas? aqui|sera|sere|esta (?:en|aqui|muy|con|llen[oa]|vac[ií][oa]|list[oa])';
function checkSigns(text, where, raya = false) {
  const bad = raya ? checkRaya(text, where) : []; const t = plain(text); const say = (m) => bad.push('P ' + where + ': ' + m + ' in "' + t.slice(0, 70) + '"');
  if (/["«»„]/.test(t)) say('quotation marks other than “ ”');
  if (/['’‘]/.test(t)) say('an apostrophe');
  if (!raya && /—/.test(t.replace(/guion largo \(—\)/g, ''))) say('no long dash (up to nivel F and in decodable books speech stands in “ ”; a break is – with spaces)');
  if ((t.match(/“/g) || []).length !== (t.match(/”/g) || []).length || /“[^”]*“/.test(t)) say('“ without its ”');
  if (/,”/.test(t)) say('the comma stands after ” (“Ven”, dice Lía.)');
  if (/\.”/.test(t)) say('the full stop stands after ” (“Ven”.)');
  if (new RegExp('”\\s+(?:me |le |les |nos )?' + SAY + _R).test(t)) say('a comma is missing after ” (“¡Ven!”, dice Lía.)');
  const story = /^(?:page|x)/.test(where);
  if (story && /[!?…]”(?=\s+[A-ZÁ-ÚÑ¿¡“]|\s*$)/.test(t)) say('a full stop is missing after ” (“¡Ven!”.)');
  if (story && new RegExp(L_ + SAY + _R + '\\s+“').test(t) || (story && new RegExp(L_ + SAY + _R + ',\\s+“').test(t))) say('a colon is missing before “ (Lía dice: “Ven”.)');
  const seq = [...t].filter((c) => '¿?¡!'.includes(c)).join(''); if (/^(?:¿¡!\?|¡¿\?!|¿\?|¡!)*$/.test(seq) === false) say('¿ ? and ¡ ! stand in pairs');
  if (/[¿¡]\s|\s[?!]/.test(t)) say('a space beside ¿ ? ¡ !');
  if (new RegExp('¿(?:[^?]*,\\s*)?(?:y |a |de |con |en |para |por |desde |hasta )?(?:que|quien|quienes|como|donde|cuando|cuanto|cuanta|cuantos|cuantas|cual|cuales)' + _R, 'i').test(t) && !/¿(?:que|como) si/i.test(t)) say('a question word carries its accent (qué, quién, cómo, dónde …)');
  if (/¡(?:que|como|cuanto|cuanta|cuantos|cuantas) (?!se|te|nos|les|le)[a-zá-ú]+/i.test(t)) say('¡qué …!, ¡cómo …!, ¡cuánto …! carry the accent');
  if (new RegExp(L_ + '(?:sólo|éste|ésta|éstos|éstas|ése|ésa|ésos|ésas|aquél|aquélla|guión|truhán|tí|fé|fué|dió|vió|ví|fuí|pié)' + _R, 'i').test(t)) say('an accent too many');
  const na = new RegExp(L_ + '(?:' + NEEDS_ACCENT + ')' + _R, 'i').exec(t); if (na) say('"' + na[0] + '" lacks its accent');
  if (new RegExp(L_ + '(?:a|de) el' + _R).test(t)) say('al, del');
  if (new RegExp(L_ + '(?:la|una) (?:agua|águila|hacha|hambre|ala|alma|arma|aula|área|ave|haba)' + _R, 'i').test(t)) say('el agua, un águila (feminine, but el and un)');
  if (new RegExp(L_ + 'y (?:i|hi(?!e))[a-zá-úñ]', 'i').test(t)) say('e before the sound i (padre e hijo)');
  if (new RegExp(L_ + 'o (?:o|ho)[a-zá-úñ]', 'i').test(t)) say('u before the sound o (siete u ocho)');
  if (/\s[,.;:”]|“\s|  /.test(t.replace(/“ ”/g, 'Q'))) say('a space too many');
  if (/\.\.\./.test(t)) say('… is one sign');
  if (/\bgratis\b|\bgratuit/i.test(t)) say('never "gratis"');
  return bad;
}
/** RAYA: the pages of niveles G to I write speech as Mexican children's books do (decided 2026-12-28): —¿Me ayudas? —dice Regina. | —Sí —contesta Iker—. ¡Vamos!
 *  paragraphs() = the voices of a page: a raya before a capital, ¿ or ¡ opens a voice, a raya before a small letter the words of the narrator inside it;
 *  after "—dice Regina." the narrator (or the next voice) begins anew. Each of them begins a printed line; Lee y platica prints them the same way. */
const OPENS = /^—[¿¡“A-ZÁ-ÚÑ0-9]/;
function paragraphsAt(text) {
  const ws = plain(text).split(/\s+/).filter(Boolean); const starts = [0]; let turn = false; let inside = false; let closed = false;
  for (const [i, w] of ws.entries()) {
    if (OPENS.test(w)) { if (i) starts.push(i); turn = true; inside = false; closed = false; } else if (turn && closed) { starts.push(i); turn = false; closed = false; }
    if (turn) { if (/^—[a-zá-úñ]/.test(w)) inside = true; if (/[^—]—[.,:;]?$/.test(w)) inside = false; else if (inside && /[.!?…]$/.test(w)) closed = true; }
  }
  return { ws, starts: [...new Set(starts)] };
}
const paragraphs = (text) => { const { ws, starts } = paragraphsAt(text); return starts.map((a, k) => ws.slice(a, starts[k + 1]).join(' ')); };
function checkRaya(text, where) {
  const bad = []; const t = plain(text); const say = (m) => bad.push('P ' + where + ': RAYA ' + m + ' in "' + t.slice(0, 70) + '"');
  if (new RegExp('”[,.]?\\s+(?:me |le |les |nos )?' + SAY + _R + '|:\\s+“|(?:^|[.!?…]\\s+)“').test(t)) say('speech stands after a raya from nivel G on, not in “ ” (—¡Ven! —dice Lía.); “ ” only for a word or a title inside a sentence (allow: [\'comillas\'] for what is read from a letter or a sign)');
  if (/(?:^|\s)—(?:\s|$)/.test(t)) say('the raya stands right before its word (—Ven, never — Ven)');
  if (/[^\s—]—[^\s.,;:!?…—]/.test(t)) say('a space before the raya that opens (—Ven —dice Lía.)');
  if (/[,.;:]\s+—[a-zá-úñ]/.test(t)) say('no comma, full stop or colon before the words of the narrator (—Ven —dice Lía.)');
  if (new RegExp('—[^—]*[!?…]\\s+(?:me |le |les |nos )?' + SAY + _R).test(t)) say('a raya is missing before the verb (—¡Ven! —dice Lía.)');
  for (const p of paragraphs(text)) { if (/—[.,]?$/.test(p)) say('no raya at the end of a voice (—Ven —dice Lía.)'); if (/^—/.test(p) && (p.match(/—/g) || []).length > 3) say('one voice, one remark of the narrator'); }
  const lineStarts = new Set(); let n = 0; for (const l of text.split('|')) { lineStarts.add(n); n += l.trim().split(/\s+/).filter(Boolean).length; }
  const { ws, starts } = paragraphsAt(text); for (const i of starts) if (!lineStarts.has(i)) say('a new voice, and the narrator after it, begin a new line (" | " before "' + ws[i] + '")');
  return bad;
}
const SMALL = new Set('el la los las lo un una unos unas a al de del en con por para sin y e o u es son soy está están hay ha han que se me te le les nos su sus mi mis tu tus no sí ya muy más ahí aquí allá'.split(' '));
const NUMBER_WORD = '(?:dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|quince|veinte|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa|cien|ciento|doscientos|trescientos|mil)';
const content = (t) => tokens(t).map(norm).filter((w) => !SMALL.has(w));
/** D: la abuela, el tío (never «para abuela»); without the article only when somebody is called («Abuela, ¡ven!») */
const ARTICLE = /^(?:el|la|un|una|al|del|mi|tu|su|nuestro|nuestra|otro|otra|cada|este|esta|ese|esa|querido|querida)$/i;
const bareKin = (t) => { const out = []; const ws = plain(t).split(/\s+/); for (const [i, w] of ws.entries()) { const m = /^([“(¡¿—]*)(abuelo|abuela|abuelito|abuelita|tío|tía)([,!?…”]?)/i.exec(w); if (!m || /^[a-zá-úñ]/i.test(w.slice(m[0].length))) continue; const before = (ws[i - 1] || '').replace(/^[“(¡¿—]+/, ''); if (ARTICLE.test(before)) continue; const called = (m[3] && (m[1] || i === 0 || /[.,!?:…”]$/.test(before) || /^(?:hola|sí|no|y|gracias|adiós)$/i.test(before))) || /^¡/.test(m[1]); if (!called) out.push(m[2]); } return out; };
const ME = /(?<![a-zá-úüñ])(?:yo|veo|tengo|pongo|digo|hago|voy|soy|quiero|puedo|me|mi|mis|mío|mía|conmigo|nosotros|nos)(?![a-zá-úüñ])/i;
/** the questions the reviews found wrong: Q-A first person, Q-B «primero» against the cover, Q-C two readings, Q-D the picture answers too */
function checkQuestions(b, lex) {
  const bad = []; const may = (x) => (b.allow || []).includes(x); const same = b.cover && b.pics && b.pics[0] && b.cover.theme === b.pics[0].theme && b.cover.noun === b.pics[0].noun;
  for (const [i, t] of (b.talk || []).entries()) {
    const q = 'Q ' + (i + 1); const said = t.replace(/“[^”]*”/g, '');
    if (ME.test(said)) bad.push(q + ': Q-A the question speaks in the first person ("' + t + '"): el niño, la niña, a name, or no person');
    if (b.series === 'theme' && !same && /(?<![a-zá-ú])primer[oa]?(?![a-zá-ú])|antes que nada/i.test(t)) bad.push(q + ': Q-B «primero» while the cover shows another picture than page 2: «antes de …», «además de …»');
    const m = /^¿(?:Qué|Cuál) (?:animal|niño|niña|amigo|amiga|persona) ([a-zá-ú]+) ((?:el |la )[a-zá-úñ]+|[A-ZÁ-Ú][a-zá-úñ]+)\?$/.exec(t.trim()); if (m && !/^(?:es|está|hay|va|vive|tiene)$/.test(m[1]) && !may('dos lecturas')) bad.push(q + ': Q-C two readings, "' + m[2] + '" may do it or have it done: «¿A quién …?», «¿A qué animal …?», «¿Quién … a …?» (allow: [\'dos lecturas\'] when both give the same answer)');
    if (b.series === 'theme' && /^¿(?:Cómo (?:es|son|está|están)|Dónde (?:está|están)|De qué color)(?![a-zá-ú])/i.test(t.trim()) && !may('figura')) bad.push(q + ': Q-D the picture gives other right answers to "' + t + '"');
  }
  return bad;
}
const WALKS = /(?<![a-zá-úñ])(?:gat[oa]|perr[oa]|sapo|rana|ratón|puma|león|tigre|jaguar|mono|chango|conejo|oso|burro|caballo|vaca|chivo|borrego|cochinito|zorro|coyote|venado|ardilla|tlacuache|lagartija|tortuga|elefante|jirafa|hipopótamo|murciélago|niñ[oa]|bebé)s?(?![a-zá-úñ])/i;
const FLIES = /(?<![a-zá-úñ])(?:pájar[oa]|pajarit[oa]|paloma|colibrí|loro|perico|tucán|búho|tecolote|gorrión|cuervo|gaviota|pelícano|flamenco|águila|halcón|garza|golondrina|pato|gallo|gallina|pollito|guajolote|pavorreal|mariposa|abeja|avispa|mosca|mosquito|libélula|catarina|luciérnaga|grillo|chapulín|escarabajo|ave|insecto)(?:e?s)?(?![a-zá-úñ])/i;
/** how the text itself speaks: D, YO, MX, WRONG, SAFE, and a title in capitals */
function checkSpeech(b) {
  const bad = []; const may = (x) => (b.allow || []).includes(x); const all = plain([b.title, ...(b.pages || [])].join(' ')); const note = b.note || '';
  for (const [k, t] of [['title', b.title || ''], ...(b.pages || []).map((t, i) => ['page ' + (i + 1), t]), ...(b.talk || []).map((t, i) => ['question ' + (i + 1), t]), ...(b.answers || []).map((t, i) => ['answer ' + (i + 1), t])]) for (const w of bareKin(t)) bad.push('D ' + k + ': "' + w + '" without its article (la abuela, el tío; bare only when someone is called)');
  if (!may('yo')) for (const [i, t] of (b.pages || []).entries()) if (/(?:^|[.!?”:“¡¿—]\s*|\s)Yo (?!soy|también|sí|no\b)[a-zá-úñ]*(?:o|oy|eo)(?=[\s:,.!?])/.test(plain(t))) bad.push('YO page ' + (i + 1) + ': the verb says who speaks (Veo la vaca.); «yo» only against another person (allow: [\'yo\'])');
  for (const [k, t] of [['title', b.title || ''], ...(b.pages || []).map((t, i) => ['page ' + (i + 1), t]), ...(b.talk || []).map((t, i) => ['question ' + (i + 1), t]), ['note', note]]) for (const [re, mx] of SPAIN) { const m = re.exec(plain(t)); if (m && !may(m[0].toLowerCase())) bad.push('MX ' + k + ': "' + m[0] + '" is not what Mexico says: ' + mx); }
  for (const [k, t] of [...(b.pages || []).map((t, i) => ['page ' + (i + 1), t]), ...(b.talk || []).map((t, i) => ['question ' + (i + 1), t]), ['note', note]]) if (/(?:primer[oa]?|segund[oa]|tercer[oa]?|cuart[oa]) páginas?|páginas? (?:uno|dos|tres|cuatro)(?![a-zá-ú])/i.test(plain(t))) bad.push('PAG ' + k + ': the pages carry the numbers 2, 3, 4, so nobody counts them: «al principio», «al final», «en la última página», or say what happens');
  if (!may('posarse')) { const book = [b.title, ...(b.pages || [])].join(' '); for (const [k, t] of [...(b.pages || []).map((t, i) => ['page ' + (i + 1), t]), ...(b.talk || []).map((t, i) => ['question ' + (i + 1), t]), ['note', note]]) { const m = /([^.!?]*)(?<![a-zá-ú])se (?:posan?|posó|posaron|posaba)(?![a-zá-ú])/i.exec(plain(t)); if (m && (WALKS.test(m[1].split(/\s+/).slice(-4).join(' ')) || !FLIES.test(book))) bad.push('POSA ' + k + ': only birds and insects «se posan»; a cat or a frog se sube, pisa, salta, se sienta'); } }
  for (const [i, t] of (b.pages || []).entries()) for (const [re, why] of WRONG) if (re.test(plain(t))) bad.push('WRONG page ' + (i + 1) + ': ' + why);
  if (!may('seguro')) for (const [re, why, also] of SAFE) if (re.test(all.toLowerCase()) && (!also || new RegExp(also).test(all.toLowerCase())) && !/adult|bombero|maestr|protección civil/i.test(note)) bad.push('SAFE: ' + why + ': the note says what an adult does (or allow: [\'seguro\'])');
  for (const [k, t] of [...(b.talk || []).map((t, i) => ['question ' + (i + 1), t]), ['note', note]]) if (/(?<![a-zá-ú])(?:tus?|sus?) (?:mamá|papá|papás|padres|hermanos|hermanas?|hermano|abuel[oa]s?|familia)(?![a-zá-ú])[^.?]*\?/i.test(t.replace(/“[^”]*”/g, '')) && k === 'note') bad.push('FAM note: a question about the child’s own family (nobody knows who lives at home): «en tu casa», «alguien»');
  const ts = (b.title || '').split(/\s+/); for (const [i, w] of ts.entries()) if (i > 0 && !/[.!?:]$/.test(ts[i - 1])) { const x = w.replace(/[“”¿?¡!.,:;]/g, ''); if (/^[A-ZÁ-ÚÑ]/.test(x) && !/^[¿¡“]/.test(w) && !NAMES_ALL.has(x) && !PLACES.has(x) && !may(x)) bad.push('P title: "' + x + '" with a capital (only the first word and names)'); }
  return bad;
}
const PLACES = new Set('México Tierra Luna Sol Marte Júpiter Saturno Venus Navidad Reyes Oaxaca Puebla Yucatán Veracruz Popocatépetl Pacífico Año Nuevo Muertos'.split(' '));
/** Q and N */
function checkTalkAndNote(b, lex) {
  const bad = [...checkQuestions(b, lex), ...checkSpeech(b)]; const text = new Set((b.pages || []).flatMap(content)); const title = new Set(content(b.title || '')); const A = b.answers || [];
  if (A.length !== (b.talk || []).length) bad.push('Q: ' + A.length + ' answers for ' + (b.talk || []).length + ' questions (answers: one each)');
  const seen = new Map(); const coverWords = new Set([b.cover, ...(b.pics || [])].filter((p) => p && b.cover && p.theme === b.cover.theme && p.noun === b.cover.noun).flatMap((p) => p.words || []).map(norm));
  for (const [i, a] of A.entries()) {
    const q = 'Q ' + (i + 1); const infer = a.startsWith('~'); const c = content(a.replace(/^~\s*/, '')); const key = [...c].sort().join(' ');
    if (!c.length) { bad.push(q + ': the answer "' + a + '" says nothing'); continue; }
    if (infer) { if (!(b.series === 'first' ? b.stage >= 13 : b.level >= 'D')) bad.push(q + ': an answer to infer (~) only from nivel D and etapa 13 on'); } else for (const w of c) if (!text.has(w)) bad.push(q + ': "' + w + '" of the answer stands on no page');
    if (c.every((w) => title.has(w))) bad.push(q + ': the title already answers it ("' + a + '")');
    if (b.series === 'theme' && c.every((w) => coverWords.has(w))) bad.push(q + ': the cover picture already answers it ("' + a + '")');
    const asked = new Set(content((b.talk || [])[i] || '')); if (c.every((w) => asked.has(w))) bad.push(q + ': the question holds its answer ("' + a + '")');
    if (seen.has(key)) bad.push(q + ': the same answer as question ' + seen.get(key)); seen.set(key, i + 1);
    for (const [j, t] of (b.talk || []).entries()) if (j !== i) { const other = new Set(content(t)); if (c.every((w) => other.has(w))) bad.push(q + ': question ' + (j + 1) + ' gives its answer away ("' + a + '")'); }
  }
  for (const [i, t] of (b.talk || []).entries()) { if (!/^¿.*\?$/.test(t.trim()) && !/\?$/.test(t.trim())) bad.push('Q ' + (i + 1) + ': a question ends in ?'); if (/portada|primera página|dibujo|ilustración|(?<![a-z])figura/i.test(t)) bad.push('Q ' + (i + 1) + ': it asks about a page or a picture, not about the story'); }
  const note = b.note || ''; const words = new Set([b.title || '', ...(b.pages || [])].flatMap((t) => tokens(t).map(norm)));
  let rest = note;
  if (b.series === 'first') {
    const m = /^Nuevo en la etapa (\d+): (.*?)\.(?=\s|$)/.exec(note);
    if (!m) bad.push('N: the note opens "Nuevo en la etapa ' + b.stage + ': ….", words of the book in “ ”'); else {
      rest = note.slice(m[0].length);
      if (Number(m[1]) !== b.stage) bad.push('N: the note speaks of etapa ' + m[1]);
      const named = [...m[2].matchAll(/“([^”]+)”/g)].map((x) => norm(x[1]));
      if (!named.length) bad.push('N: name words of the book in “ ” after "Nuevo en la etapa"');
      for (const w of named) { if (!words.has(w)) bad.push('N: "' + w + '" of the note stands not in the book'); const e = lex[w]; const st = e ? e.stage : null; if (st !== b.stage) bad.push('N: "' + w + '" is not new at etapa ' + b.stage + (st ? ' (etapa ' + st + ')' : '')); }
    }
    const h = /Palabras? de un vistazo: (.*?)\.(?=\s|$)/.exec(note); const said = new Set(h ? [...h[1].matchAll(/“([^”]+)”/g)].map((x) => norm(x[1])) : []); const heart = new Set(wordsOf(b, lex).heart.map(norm));
    for (const w of heart) if (!said.has(w)) bad.push('N: the note does not name the word read at sight "' + w + '" (Palabras de un vistazo: …)');
    for (const w of said) if (!heart.has(w)) bad.push('N: "' + w + '" is no word read at sight of this book');
  }
  for (const m of rest.replace(/Comparen [^.]*\./g, '').matchAll(/“([^”\s]+)”/g)) { const w = norm(m[1]).replace(/[¡¿!?.…,]/g, ''); if (w.length > 3 && !words.has(w) && !(b.warm || []).map(norm).includes(w)) bad.push('N: "' + m[1] + '" of the note stands not in the book'); }
  if ((/\d/.test(rest.replace(/páginas? \d( [ye] \d)?/g, '')) || new RegExp('(?<![a-zá-ú])' + NUMBER_WORD + '\\s+(?:metr|kil|gram|tonelad|cent[ií]metr|años|mes|horas?|d[ií]as?|semana|grados|minut|segundo|veces (?:al|por)|huev|dient|patas|litr|especi)').test(rest.toLowerCase())) && !(b.src && b.src.length)) bad.push('N: a figure in the note without a source (src: a key of SOURCES.md)');
  return bad;
}

/** speech with a raya: the booklets, nivel G to I */
const usesRaya = (b) => b.series === 'theme' && b.level >= 'G';
function checkBook(b, lex) {
  if (isLive(b)) lex = { ...lex, ...LIVE_LEX };
  const bad = [];
  const LV = b.series === 'theme' ? LEVELS[b.level] : null; const nPages = (LV && LV.pages) || 3;
  if (!b.title || !Array.isArray(b.pages) || b.pages.length !== nPages) bad.push('F4/T: a book has a title and ' + nPages + ' pages');
  for (const [i, text] of (b.pages || []).entries()) bad.push(...lineFit(text, 'page ' + (i + 1), LV ? LV.lines || MAX_LINES : roomOf(b.stage).lines));
  if (LV) for (const [i, text] of (b.pages || []).entries()) { const px = pagePic(text); if (px < PIC_MIN) bad.push('T4 page ' + (i + 1) + ': the text leaves the picture ' + px + ' px (' + PIC_MIN + ' at least)'); }
  if (!Array.isArray(b.talk) || b.talk.length < 2 || b.talk.length > 3 || !b.note) bad.push('a book has two or three talk questions and a teacher note');
  for (const [i, text] of (b.pages || []).entries()) if (text.includes('|') && tokens(text.split('|').pop()).length < 2) bad.push('F7 page ' + (i + 1) + ': the last line holds one word alone');
  for (const [k, t] of [['title', b.title || ''], ...(b.pages || []).map((t, i) => ['page ' + (i + 1), t]), ...(b.talk || []).map((t, i) => ['question ' + (i + 1), t]), ['note', b.note || '']]) bad.push(...checkSigns(t, k, usesRaya(b) && k.startsWith('page')).filter((m) => !(m.includes('not in “ ”') && (b.allow || []).includes('comillas'))));
  for (const [i, t] of (b.pages || []).entries()) if (!/(?:[.!?…]|”\.)$/.test(plain(t).trim())) bad.push('P page ' + (i + 1) + ': no sign at the end of the sentence');
  if (b.series === 'first') {
    if (!stageOf(b.stage)) { bad.push('no etapa ' + b.stage); return bad; }
    const room = roomOf(b.stage);
    for (const [i, text] of (b.pages || []).entries()) { const px = pagePic(text); if (px < FRAME_MIN) bad.push('F8 page ' + (i + 1) + ': the text leaves the frame to draw in ' + px + ' px (' + FRAME_MIN + ' at least)'); }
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
        if (ts.length > L.words) bad.push('T3 page ' + i + ': ' + ts.length + ' words (nivel ' + b.level + ': ' + L.words + ' at most)');
        if (sentences(text) > L.sentences) bad.push('T3 page ' + i + ': ' + sentences(text) + ' sentences');
        if (b.pics && b.pics[i - 1] && !b.pics[i - 1].words.some((w) => cores.includes(w.toLowerCase()))) bad.push('T2 page ' + i + ': the word of its picture (' + b.pics[i - 1].words.join(', ') + ') is not in the text');
      }
      const ok = (w) => { if (sight.has(w) || carried.has(w)) return true; if (nw.has(w)) { usedNew.add(w); return true; } return !refuseFirst(w, L.stage, lex); };
      for (const t of ts) {
        const w = norm(t); if (special(w, b)) bad.push('F5 ' + (i ? 'page ' + i : 'title') + ': "' + t + '" needs care');
        if (ok(w)) continue;
        bad.push('T1 ' + (i ? 'page ' + i : 'title') + ': "' + t + '" is no sight word of nivel ' + b.level + ', not readable by etapa ' + L.stage + ', not shown by the picture and no new word (' + refuseFirst(t, L.stage, lex) + ')');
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
  for (const [n, list] of Object.entries(warm)) for (const w of list) { const s = lex[w] ? lex[w].stage : null; if (s !== Number(n)) bad.push('L4 warm-up of etapa ' + n + ': "' + w + '" ' + (s ? 'is a word of etapa ' + s + (lex[w] ? ' (' + lex[w].why + ')' : '') : 'is not in the word list')); }
  return bad;
}
const checkLevels = (levels = LEVELS) => { const seen = new Map(); const bad = []; for (const [k, L] of Object.entries(levels)) for (const w of L.sight) { const x = w.toLowerCase(); if (seen.has(x)) bad.push('S1: the sight word "' + w + '" stands at nivel ' + seen.get(x) + ' and ' + k); seen.set(x, k); } return bad; };
/** the rules between books: no title twice, no cover twice in one level (K1) */
function checkTogether(books) {
  const bad = []; const ids = new Set(); const titles = new Map(); const covers = new Map();
  for (const b of books) {
    if (ids.has(b.id)) bad.push(b.id + ' stands twice'); ids.add(b.id);
    const t = norm(b.title).replace(/[^a-zá-úüñ ]/g, ''); if (titles.has(t)) bad.push(b.id + ': the title "' + b.title + '" is also that of ' + titles.get(t)); titles.set(t, b.id);
    if (b.cover) { const c = b.level + ' ' + b.cover.theme + '/' + b.cover.noun; if (covers.has(c)) bad.push('K1 ' + b.id + ': the cover ' + c + ' is also that of ' + covers.get(c)); covers.set(c, b.id); }
  }
  const flat = (t) => norm(t).replace(/[^a-zá-úüñ ]/g, '').split(' ').filter((w) => w && !['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'de', 'del', 'y'].includes(w)).join(' ').replace(/s(?= |$)/g, '');
  const near = new Map(); for (const b of books) { const f = flat(b.title); if (f && near.has(f) && !(b.allow || []).includes('título')) bad.push('K2 ' + b.id + ': the title "' + b.title + '" is nearly that of ' + near.get(f)); near.set(f, b.id); }
  const named = books.filter((b) => b.pages && !isLive(b)).map((b) => tokens([b.title, ...b.pages].join(' ')).filter((w) => NAMES_ALL.has(w))).filter((x) => x.length);
  if (named.length >= 10 && named.filter((x) => x.some((w) => WIDE.has(w))).length * 5 < named.length) bad.push('E: of ' + named.length + ' later books that name somebody fewer than one in five has a name like ' + [...WIDE].slice(0, 6).join(', '));
  return bad;
}
/** E: names of children in today's classes in Mexico (never only for the child who loses or lacks something) */
const WIDE = new Set('Itzel Citlali Yaretzi Tadeo Ximena Regina Emiliano Leonardo Valentina Santiago Mateo Renata Camila Ángel Jimena Natalia Romina Dulce Elián Iker Axel Kenia Amina Naomi'.split(' '));
const NAMES_ALL = new Set(LISTS.NAMES.map((n) => { const d = divide(n); return d.word.charAt(0).toUpperCase() + d.word.slice(1); }));
function wordsOf(b, lex) {
  if (isLive(b)) lex = LIVE_LEX;
  const seen = new Set(); const out = { decodable: [], heart: [], sight: [], picture: [], new: [] };
  const stage = b.series === 'first' ? b.stage : LEVELS[b.level].stage; const sight = b.series === 'theme' ? sightOf(b.level) : new Set();
  const nw = new Map((b.newWords || []).map((x) => [x.toLowerCase(), x]));
  const small = new Set([b.title, ...b.pages].flatMap((t) => tokens(t)).filter((t) => t === norm(t)));
  const inner = new Map([b.title, ...b.pages].flatMap((t) => [...t.replace(/\|/g, ' ').matchAll(/[a-zá-úñ,]\s+([A-ZÁ-ÚÑ][a-zá-úüñ]+)/g)].map((m) => [norm(m[1]), m[1]])));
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
module.exports = { paragraphs, paragraphsAt, usesRaya, WIDE, NAMES_ALL, PIC_NAME, SAFE, WRONG, SPAIN, bareKin, sightOf, stageLines, SCOPE, LEVELS, FORBIDDEN, buildLexicon, checkBook, checkLexicon, checkTogether, checkSigns, wordsOf, warmUp, stageName, refuseFirst, tokens, plain, heartStage, parse, divide, stageOfParse, pagePic, checkLevels, lineFit, sentences, syllables, sylOf, caps };

if (require.main === module) {
  const arg = (k) => process.argv.includes('--' + k); const val = (k) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : null; };
  if (arg('word')) { const L0 = buildLexicon(); for (const w of (process.argv[process.argv.indexOf('--word') + 1] || '').split(/\s+/).filter(Boolean)) { const r = parse(w); console.log(r.refuse ? w + ': REFUSED, ' + r.refuse : r.syl + '  etapa ' + r.stage + ' (' + r.why + (L0[norm(w)] ? '; in the list)' : '; NOT in the list)')); } process.exit(0); }
  const built = buildLexicon();
  const text = '{\n' + Object.entries(built).map(([k, v]) => ' ' + JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n') + '\n}\n';
  if (arg('missing')) {
    const list = val('books') ? require(path.join(__dirname, 'parts', 'books.es.' + val('books') + '.js')) : require('./books.es.js'); const out = new Map();
    for (const b of list) for (const t0 of [b.title, ...b.pages, ...(b.warm || [])].flatMap(tokens)) { const t = t0; if (!built[norm(t)] && !heartStage.has(norm(t)) && !out.has(norm(t))) { const r = parse(t); out.set(norm(t), [r.refuse ? 0 : r.stage, r.refuse ? r.word + '  <- ' + r.refuse : (/^[A-ZÁ-ÚÑ]/.test(t) ? t : norm(t)) + ' (' + r.syl + ')', b.id]); } }
    for (const [, [s, line, id]] of [...out].sort((a, b) => a[1][0] - b[1][0])) console.log((s || '??') + '\t' + line + '\t' + id); process.exit(0);
  }
  if (arg('write')) { fs.writeFileSync(LEX_FILE, text); console.log('lexicon: ' + Object.keys(built).length + ' words → ' + path.relative(process.cwd(), LEX_FILE)); process.exit(0); }
  let fails = 0; const fail = (m) => { fails++; console.log('FAIL  ' + m); };
  if (!fs.existsSync(LEX_FILE) || fs.readFileSync(LEX_FILE, 'utf8').replace(/\r\n/g, '\n') !== text) fail('L1 lexicon.es.json is not what the word list writes (node scripts/readers/gate.es.js --write)');
  const lex = fs.existsSync(LEX_FILE) ? JSON.parse(fs.readFileSync(LEX_FILE, 'utf8')) : built;
  for (const m of [...checkLexicon(lex), ...checkLevels()]) fail(m);
  const books = require('./books.es.js');
  for (const m of checkTogether(books)) fail(m);
  for (const b of books) for (const m of checkBook(b, lex)) fail(b.id + ': ' + m);
  if (arg('list')) for (const b of books) { const w = wordsOf(b, lex); console.log('\n' + b.id + ' [' + (b.series === 'first' ? 'etapa ' + b.stage + ': ' + stageName(b.stage) : 'nivel ' + b.level) + '] ' + b.title + '\n  ' + b.pages.map(plain).join(' / ') + '\n  ' + Object.entries(w).filter(([, v]) => v.length).map(([k, v]) => k + ': ' + v.join(' ')).join(' · ') + (b.series === 'first' ? '\n  warm up: ' + warmUp(b).join(' ') : '')); }
  if (arg('poison')) require('./gate.es.poison.js')({ lex, fail, books, LIVE, LIVE_LEX, isLive });
  console.log(fails ? fails + ' problem(s)' : 'readers es: ' + Object.keys(lex).length + ' words, ' + books.length + ' books (' + books.filter((b) => b.series === 'first').length + ' decodable, ' + books.filter((b) => b.series === 'theme').length + ' picture readers); all gates pass');
  process.exit(fails ? 1 : 0);
}
