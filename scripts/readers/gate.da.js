#!/usr/bin/env node
/**
 * The decodability gate of the DANISH readers, minibøgerne (Daily Teaching System, Part 8). Same interface as gate.js (English) and
 * the gates of de, sv, no, nl, fr, fi, so the book engine (types/_shared/reader-book.js) takes the gate of the book's language.
 *
 *   node scripts/readers/gate.da.js             checks the word list, its parses and every book
 *   node scripts/readers/gate.da.js --write     writes scripts/readers/lexicon.da.json from words.da.js (then read it)
 *   node scripts/readers/gate.da.js --poison    proves each rule in both directions: a book or word made wrong on purpose
 *                                               must fail, and a word read right must pass
 *   node scripts/readers/gate.da.js --list      prints every book with its words by kind (for the reviewer)
 *   node scripts/readers/gate.da.js --missing [--books=<batch>]   the words of the books (of a part) that the list lacks, with their
 *                                               trin by the rule, or the reason why only a person can say how they are read
 *   node scripts/readers/gate.da.js --word <word> …   how a word is read, and its trin
 *
 * Danish spelling is not transparent, so a word is read BY RULE where the rule is safe, and REFUSED where only a person knows
 * (scope.da.js names the codes). A word is parsed into spellings and sounds; its trin is the latest trin its parse needs, never a number
 * somebody wrote down.
 *
 * The rules of the parse:
 *   Vowels. In the STRESSED syllable (the first, unless words.da.js STRESS says otherwise) a vowel before ONE consonant and another
 *     vowel, before a vowel, or at the end has its first sound (ko, pose, bi, uge). In a closed syllable (one consonant at the end, a
 *     dobbelt konsonant, or a cluster): a, å, æ and ø keep it (kat, hånd, æble, øl); e before a double or a cluster says æ (hest: trin 9), o
 *     says å (hoppe, post: trin 9); i, u, y there, and e and o before ONE final consonant, can say either (is, fisk; hus, tung; ben, men; sol,
 *     kop), so words.da.js LYD must name the sound, or the word is refused.
 *   An e after the stressed syllable is the weak e (-e, -er, -en, -el: trin 8); the t of -et after it is a blødt d (trin 12). Another vowel
 *     outside the stress has its first sound (ba-nan, so-fa).
 *   Two consonant sounds side by side: trin 7. Double consonants: trin 10; dd is a blødt d.
 *   d after a vowel: blødt d, trin 12 (mad, bade). d after n, l, r at the end, before an ending with weak e or before s: not heard, trin 14
 *     (mand, kolde, jord); heard before another vowel or r (panda, andre). ds and dt after a vowel or n, l, r say s and t (spids, lidt).
 *   g after a vowel: not heard after a, i, u, y before a weak ending or at the end (kage, pige, uge, syg: trin 14; dag); og says åw (tog), øg
 *     says åj (løg), eg says aj (leg): trin 15; æg before a weak ending is æ + j (læge: 15); hard in æg, before t (frugt), and doubled (kigge).
 *     Where Danish does otherwise (søge, bøg, bog, lag) PARSES says so.
 *   v after a vowel: at the end or before a consonant it says u (liv, brev, ræv: v:w; hav av:aw; skov ov:åw): trin 15, also in o + v + weak e
 *     (sove, over). In -eve, -ive, -yve, -æve, -øve it is heard as v (løve). lv at the end: only the l (halv, tolv: 14).
 *   ej, aj, øj, oj: trin 15. hv, hj at the start: trin 14. -ig after the stress: trin 14. sj, ch, c, x, z, w, q, -tion: trin 16.
 *     skj is s, k, j (skjorte), stj is s, t, j: every letter is heard.
 *   Refused outright: th, sh, ph, ck, sch, qu, eu, a doubled vowel, g after l or r (sælge, borg), any letter outside a-z, æ, ø, å: PARSES may
 *     hold such a word when a reader wants it.
 *   A compound carries its seam in words.da.js (sne|mand): each part is read as a word of its own, and the word waits for trin 17, as a
 *     word of four syllables or more does. farmor, morfar and their like are read as one word.
 * Ordbilleder (scope.da.js `heart`) are read whole from their trin. One that can later be read as spelled is in the word list with its parse,
 * and from that trin it counts as readable.
 *
 * Rules, lydrette minibøger (decodable, a book of trin N):
 *   F1  every word is in the list with its trin at most N, or an ordbillede of a trin at most N; the title too
 *   F4  a title and three pages; a page has one or two sentences and 2 to 14 words; from trin 7 on two sentences
 *       (trin 15 to 17: up to 18 words, three sentences and five lines; F8 the frame to draw in keeps 110 px)
 *   F5  a word that needs care (words.da.js CARE) stands only where the book allows it
 *   F6  six warm-up words: those the book names (`warm`: read by its trin, three of them of the trin itself, none in the book)
 *       or those of the trin's list
 * Rules, minibøger med billeder (picture readers, niveau A to I in LEVELS):
 *   T1  every word is a sight word of the level, readable by the level's trin, shown by its page's picture, or a new word
 *       (three at most, each used)
 *   T2  one picture a page, its word in the text; the cover shows a picture of the book
 *   T3  words and sentences a page after the level
 *   T4  a page of five lines, and every booklet page (G to I), keeps its picture at 140 px or more on paper
 *   S1  a sight word stands in one level only
 * Every book: F7 at most four printed lines (five where the level says so) of at most 22 characters; the last line never
 * holds one word alone; two or three questions and a note.
 * Word list: L1 lexicon.da.json is what the list writes; L2 every code is in the scope and the parse spells the word; L3 every
 * word has a vowel sound; L4 the warm-up words of a trin belong to exactly that trin; L5 a word stands once in LYD.
 * In a page's text " | " marks the line break on the printed page. Speech stands in » «.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const SCOPE = require('./scope.da.js');
const LISTS = require('./words.da.js');
const { CARE, WARM } = LISTS;
const LEX_FILE = path.join(__dirname, 'lexicon.da.json');

const codeStage = new Map();
for (const s of SCOPE.stages) for (const g of s.gpc) if (!codeStage.has(g)) codeStage.set(g, s.n);
const BLEND_STAGE = (SCOPE.stages.find((s) => s.blends) || { n: 1 }).n;
const heartStage = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) heartStage.set(h.toLowerCase(), s.n);
const VOWEL_LETTERS = 'aeiouyæøå';
const isV = (c) => !!c && VOWEL_LETTERS.includes(c);
const STRESS_MARK = 'ˈ'; const SEAM = '+';
const bare = (g) => g.replace(STRESS_MARK, '');
const hasVowel = (g) => SCOPE.vowels.includes(g.split(':')[1]) && isV(g.split(':')[0].replace(/^ti/, 'i')[0]);
const DOUBLE_OK = new Set(SCOPE.stages.flatMap((s) => s.gpc).map((g) => g.split(':')[0]).filter((sp) => sp.length === 2 && sp[0] === sp[1]));

/** the letters of a stage as an ABC book shows them, capital and small: «E e, R r, M m»; a named stage (7 on) by its name */
const stageName = (n) => {
  const st = SCOPE.stages.find((s) => s.n === n); if (!st) return '';
  const parts = st.name.split(/\s+/).filter(Boolean);
  if (!parts.every((t) => [...t].length === 1)) return st.name;
  return parts.map((t) => t.toUpperCase() + ' ' + t.toLowerCase()).join(', ');
};
/** the letters of a stage, two pairs a line (the companion page stacks them); a spelling pattern by the lines of the scope */
const stageLines = (n) => {
  const st = SCOPE.stages.find((s) => s.n === n);
  if (st && st.lines) return st.lines;
  if (!st || !st.name.split(/\s+/).every((t) => [...t].length === 1)) return [stageName(n)];
  const pairs = stageName(n).split(', ').filter(Boolean);
  const out = []; for (let i = 0; i < pairs.length; i += 2) out.push(pairs.slice(i, i + 2).join(', '));
  return out;
};

/** LYD (words.da.js: [ 'i:e fisk vind …', 'i:i is bil …' ]) as a table word → sound; a word named with two sounds is an error (L5) */
function soundTable(LYD) {
  const t = new Map(); const twice = [];
  for (const line of LYD || []) { const [code, ...ws] = line.split(/\s+/).filter(Boolean); for (const w of ws) { if (t.has(w) && t.get(w) !== code) twice.push(w); t.set(w, code); } }
  if (twice.length) throw new Error('L5: words.da.js LYD names two sounds for ' + twice.join(', '));
  return t;
}
const SOUNDS = soundTable(LISTS.LYD);

/** one part of a word (a whole word, or one side of a compound's seam): { codes } or { refuse } with the reason */
function parsePart(w, stressAt, sounds, soundKey) {
  if (/[^a-zæøå]/.test(w)) return { refuse: 'a letter outside the Danish alphabet' };
  const no = /th|sh|ph|ck|sch|qu|eu/.exec(w); if (no) return { refuse: no[0] + ' (not in the scope: PARSES)' };
  if (/(aa|ee|ii|oo|uu|yy|ææ|øø|åå)/.test(w)) return { refuse: 'a doubled vowel (not Danish spelling)' };
  const out = []; let seen = 0;
  const push = (...g) => out.push(...g);
  for (let i = 0; i < w.length;) {
    const c = w[i]; const rest = w.slice(i); const start = i === 0; const prev = w[i - 1]; const prevV = i > 0 && isV(prev);
    if (/^tion/.test(rest)) { seen++; push((seen === stressAt && stressAt > 1 ? STRESS_MARK : '') + 'tion:sjon'); i += 4; continue; }
    if (isV(c)) {
      seen++; const stressed = seen === stressAt; const mark = stressed && stressAt > 1 ? STRESS_MARK : ''; const after = seen > stressAt;
      if (after && c === 'e') { push('e:ə'); i++; if (w[i] === 't' && i === w.length - 1) { push('t:ð'); i++; } continue; }
      if (after && /^ig(e|t)?$/.test(rest)) { push('ig:i'); i += 2; continue; }
      const two = rest.slice(0, 2); const third = rest[2];
      if (/^(ej|aj|øj|oj)$/.test(two) && !(third && isV(third) && third !== 'e')) { push(mark + { ej: 'ej:aj', aj: 'aj:aj', øj: 'øj:åj', oj: 'oj:åj' }[two]); i += 2; continue; }
      const weakNext = third === 'e' && !/^e(b|k|p|st)/.test(rest.slice(2));      // the g, v or d stands before a weak ending
      if (two[1] === 'g' && third !== 'g' && third !== 't') {
        const end = rest.length === 2; const s = rest.length > 2 && !isV(third) && third !== 'n';
        if (s) return { refuse: '"' + two + '" before "' + third + '": how is the g said? (PARSES)' };
        if (end || weakNext || third === 'n') {
          if (c === 'o') { push(mark + 'og:åw'); i += 2; continue; }
          if (c === 'e') { push(mark + 'eg:aj'); i += 2; continue; }
          if (c === 'ø') { push(mark + 'øg:åj'); i += 2; continue; }
          if (c === 'æ' && !end) { push(mark + 'æ:æ', 'g:j'); i += 2; continue; }
          if (c !== 'æ' && third !== 'n') { push(mark + c + ':' + c, 'g:-'); i += 2; continue; }
          if (third === 'n') return { refuse: '"' + two + 'n": how is the g said? (PARSES)' };
        }
      }
      if (two[1] === 'v' && (rest.length === 2 || !isV(third) || (c === 'o' && weakNext))) {
        if (c === 'a') push(mark + 'av:aw'); else if (c === 'o') push(mark + 'ov:åw'); else push(mark + c + ':' + c, 'v:w');
        i += 2; continue;
      }
      let j = i + 1; while (j < w.length && !isV(w[j])) j++;
      const run = w.slice(i + 1, j); const closed = run.length > 1 || (run.length === 1 && j === w.length);
      let snd = c;
      if (stressed) {
        const told = sounds.get(soundKey);
        if (told && told.split(':')[0] === c) snd = told.split(':')[1];
        else if (told) return { refuse: 'LYD names ' + told + ', but the stressed vowel is ' + c };
        else if (closed) {
          if ('iuy'.includes(c) || ('eo'.includes(c) && run.length === 1)) return { refuse: 'the ' + c + ' of a closed syllable: which sound? (words.da.js LYD: "' + c + ':' + c + '" or "' + c + ':' + { i: 'e', u: 'å', y: 'ø', e: 'æ', o: 'å' }[c] + '")' };
          if (c === 'e') snd = 'æ'; else if (c === 'o') snd = 'å';
        }
      }
      push(mark + c + ':' + snd); i++; continue;
    }
    if (start && rest.startsWith('hv')) { push('hv:v'); i += 2; continue; }
    if (start && rest.startsWith('hj')) { push('hj:j'); i += 2; continue; }
    if (rest.startsWith('sj')) { push('sj:sj'); i += 2; continue; }
    if (rest.startsWith('ch')) { push('ch:sj'); i += 2; continue; }
    if (rest.startsWith('ng')) { push('ng:ng'); i += 2; continue; }
    if (rest.startsWith('nk')) { push('nk:ngk'); i += 2; continue; }
    // d: not heard after n, l, r; blødt after a vowel
    if (/^(nd|ld|rd)/.test(rest) && prevV) {
      const t = rest.slice(2);
      if (t === '' || /^e(n|r|t|s|ns|ts|rs|ne|rne|nes|rnes|de)?$/.test(t) || /^s/.test(t)) { push(rest.slice(0, 2) + ':' + c); i += 2; continue; }
    }
    if (rest.startsWith('dt')) { push('dt:t'); i += 2; continue; }
    if (rest.startsWith('ds') && !start) { push('ds:s'); i += 2; continue; }
    if (rest.startsWith('dd')) { push('dd:ð'); i += 2; continue; }
    if (c === 'd' && prevV) {
      const t = rest.slice(1);
      if (t === '' || t[0] === 'e' || !isV(t[0])) { push('d:ð'); i++; continue; }
      return { refuse: 'd between two full vowels: hard or soft? (PARSES)' };
    }
    if (c === 'g' && /[lr]/.test(prev || '') && !start) return { refuse: 'g after ' + prev + ': how is it said? (PARSES)' };
    if (rest === 'lv' || rest === 'lvt') { push('lv:l'); i += 2; continue; }
    if (w[i + 1] === c) {
      if (!DOUBLE_OK.has(c + c)) return { refuse: 'the double "' + c + c + '" is not in the scope' };
      push(c + c + ':' + c); i += 2; continue;
    }
    let code = null;
    if (c === 'c') code = 'eiyæø'.includes(w[i + 1] || '-') ? 'c:s' : 'c:k';
    else if (c === 'x') code = start ? 'x:s' : 'x:ks'; else if (c === 'z') code = 'z:s'; else if (c === 'w') code = 'w:v'; else if (c === 'q') code = 'q:k';
    else if (c === 'h' && !start) return { refuse: 'h inside a word: is it heard? (a seam, or PARSES)' };
    else code = c + ':' + c;
    push(code); i++;
  }
  return { codes: out };
}
/** the parse by rule of a word as words.da.js writes it (`sne|mand` with its seam): { parse } or { refuse } with the reason */
function parse(word, lists = LISTS, sounds = SOUNDS) {
  const w = word.toLowerCase(); const plainW = w.replace(/\|/g, '');
  if ((lists.PARSES || {})[plainW]) return { parse: lists.PARSES[plainW] };
  const parts = w.split('|'); const out = [];
  for (const [k, p] of parts.entries()) {
    const r = (lists.PARSES || {})[p] && parts.length > 1 ? { codes: lists.PARSES[p].split(' ') } : parsePart(p, parts.length > 1 ? (lists.STRESS || {})[p] || 1 : (lists.STRESS || {})[w] || 1, sounds, p);
    if (r.refuse) return { refuse: (parts.length > 1 ? '"' + p + '": ' : '') + r.refuse };
    if (k) out.push(SEAM); out.push(...r.codes);
  }
  return { parse: out.join(' ') };
}

/** the trin of a parse: the latest trin among its codes; two consonant sounds side by side wait for the blend trin, a word of four
 *  syllables and a compound for the last one */
function stageOfParse(p) {
  const all = p.split(' ').map(bare); let stage = all.includes(SEAM) ? SCOPE.long : 1; let vowels = 0;
  for (let k = 0; k < all.length; k++) {
    const g = all[k]; if (g === SEAM) continue;
    stage = Math.max(stage, codeStage.has(g) ? codeStage.get(g) : 99);
    if (hasVowel(g)) vowels++;
    else if (k > 0 && all[k - 1] !== SEAM && !hasVowel(all[k - 1]) && !/:-$/.test(g) && !/:-$/.test(all[k - 1])) stage = Math.max(stage, BLEND_STAGE);
    if (g === 'x:ks') stage = Math.max(stage, BLEND_STAGE);
  }
  if (vowels >= 4) stage = Math.max(stage, SCOPE.long);
  return stage;
}
function buildLexicon(lists = LISTS) {
  const lex = {}; const refused = []; const sounds = lists.LYD === LISTS.LYD ? SOUNDS : soundTable(lists.LYD);
  for (const word of [...lists.WORDS, ...lists.NAMES]) {
    const key = word.toLowerCase().replace(/\|/g, '');
    const r = parse(word, lists, sounds);
    if (r.refuse) { refused.push('"' + word + '": ' + r.refuse); continue; }
    if (lex[key] && lex[key].parse !== r.parse) { refused.push('"' + word + '" stands twice with two readings'); continue; }
    lex[key] = Object.assign({ parse: r.parse, stage: stageOfParse(r.parse) }, lists.NAMES.includes(word) ? { name: word } : {});
  }
  if (refused.length) throw new Error('words.da.js holds words the scope cannot read:\n  ' + refused.join('\n  '));
  return lex;
}
const tokens = (text) => text.replace(/[«»”“"’'!?.,:;–—…|()]/g, ' ').split(/\s+/).filter(Boolean);
const norm = (t) => t.toLowerCase();
const plain = (text) => text.replace(/\s*\|\s*/g, ' ');
// speech in » « counts as part of the sentence that names the speaker (»Hej!« siger Ida.), and as a sentence of its own when
// it ends one and a new sentence or the end of the page follows
const sentences = (text) => plain(text).replace(/»[^«]*([.!?])«(?=\s*(?:$|[A-ZÆØÅ»]))/g, 'Q. ').replace(/»[^«]*«/g, 'Q').split(/[.!?]+/).map((x) => x.trim()).filter(Boolean).length;

function refuseFirst(tok, stage, lex) {
  const w = norm(tok); const hs = heartStage.get(w); const e = lex[w];
  if (e && e.stage <= stage) return null;
  if (hs !== undefined && hs <= stage) return null;
  if (e) return '"' + tok + '" is read from stage ' + e.stage;
  if (hs !== undefined) return '"' + tok + '" is an ordbillede of stage ' + hs;
  return '"' + tok + '" is not in the word list';
}
/** The picture readers. `stage`: what the child can sound out by then; `sight`: the words of the level read whole (hyppige ord; a level
 *  reads those of every level before it). A: the spring of børnehaveklassen; B: the start of 1. klasse; C to E: 1. klasse; F: around the
 *  summer; G, H: 2. klasse; I: 2. to 3. klasse.
 *  G to I are a booklet (two sheets, a cover and seven pages), A to F one sheet (three pages); `lines`: F to I five.
 *  Text sizes measured on the printed page (2026-12-28, stage-p/da/rdr1/measure.js: pages of natural Danish, lines of 22 characters). */
const LEVELS = {
  A: { stage: 5, words: 6, sentences: 1, grades: [0, 1], sight: ['jeg', 'en', 'et', 'er', 'her', 'ser', 'se', 'det', 'og', 'min', 'mit', 'mine', 'har', 'på', 'stor', 'stort', 'lille'] },
  B: { stage: 7, words: 8, sentences: 1, grades: [0, 1], sight: ['du', 'han', 'hun', 'vi', 'de', 'kan', 'vil', 'ikke', 'også', 'ja', 'nej', 'med', 'til', 'den', 'hvem', 'hvad', 'hvor', 'der', 'bor', 'når', 'alle', 'leger', 'som', 'skal', 'sig', 'sin', 'sit', 'lide'] },
  C: { stage: 9, words: 9, sentences: 2, grades: [1, 1], sight: ['nu', 'så', 'men', 'spiser', 'drikker', 'sover', 'går', 'mig', 'dig', 'siger', 'får', 'mange', 'under', 'hjem', 'ud', 'ude', 'meget', 'glad', 'nogen', 'nogle', 'kommer', 'god', 'godt', 'bliver', 'at', 'af', 'noget'] },
  D: { stage: 11, words: 10, sentences: 2, grades: [1, 1], sight: ['gør', 'igen', 'hjælper', 'hjælpe', 'kører', 'hund', 'hunden', 'ned', 'ved', 'rød', 'rødt', 'hvid', 'hvidt', 'huset', 'vandet', 'træet', 'andre', 'have', 'giver', 'give', 'hej', 'dag', 'dagen', 'blive', 'over', 'bog', 'bogen'] },
  E: { stage: 12, words: 12, sentences: 2, grades: [1, 1], sight: ['hver', 'aften', 'hånd', 'hænder', 'barnet', 'sker', 'tid', 'sted', 'købe', 'køber', 'gik', 'vigtig', 'vigtigt', 'gammel', 'sammen', 'kold', 'koldt', 'syv', 'havde', 'sagde', 'hende', 'været'] },
  F: { stage: 13, words: 15, sentences: 3, lines: 5, grades: [1, 2], sight: ['hvorfor', 'hvordan', 'hvilken', 'gennem', 'fordi', 'mellem', 'land', 'vind', 'jord', 'bord', 'fugl', 'fuglen', 'fugle', 'regn', 'regner', 'gård', 'gården', 'dyret', 'kender', 'hjælp', 'selv'] },
  G: { stage: 14, words: 17, sentences: 3, lines: 5, pages: 7, grades: [2, 2], sight: ['dejlig', 'dejligt', 'færdig', 'forsigtig', 'pludselig', 'halv', 'tolv', 'blad', 'brød', 'verden', 'vejret', 'skov', 'skoven', 'havet', 'skolegården', 'tegner', 'holder', 'findes', 'hovedet', 'bordet', 'landet', 'stranden', 'rundt', 'tidligt', 'ondt', 'måske'] },
  H: { stage: 16, words: 19, sentences: 4, lines: 5, pages: 7, grades: [2, 2], sight: ['guitar', 'giraf', 'maskine', 'maskiner', 'museum', 'museet', 'energi', 'egentlig', 'normalt', 'begynder', 'begynde', 'begyndte'] },
  I: { stage: 17, words: 20, sentences: 4, lines: 5, pages: 7, grades: [2, 3], sight: ['camping', 'juice', 'restaurant', 'ingeniør', 'pizza', 'show', 'quiz', 'cola', 'europa', 'café', 'magi', 'musik'] },
};
const MAX_LINE = 22; const MAX_LINES = 4; const PAGE_H = 353; const PIC_MIN = 140;
const linesOfPage = (text) => text.split('|').map((x) => x.trim());
const lineFit = (text, where, maxLines = MAX_LINES) => {
  const ls = linesOfPage(text); const bad = [];
  if (ls.length > maxLines) bad.push('F7 ' + where + ': ' + ls.length + ' lines (' + maxLines + ' at most)');
  for (const l of ls) if ([...l].length > MAX_LINE) bad.push('F7 ' + where + ': the line "' + l + '" holds ' + [...l].length + ' characters (' + MAX_LINE + ' at most)');
  return bad;
};
/** the picture a page of text leaves, as reader-book.js sizes it */
const pagePic = (text) => { const ls = linesOfPage(text); const longest = Math.max(...ls.map((l) => [...l].length)); const size = Math.max(22, Math.min(30, Math.floor(296 / (longest * 0.6)))); return Math.min(PAGE_H - 62 - Math.ceil(ls.length * size * 1.3), 290); };
const sightOf = (level) => { const out = new Set(); for (const k of Object.keys(LEVELS)) { for (const w of LEVELS[k].sight) out.add(w.toLowerCase()); if (k === level) break; } return out; };
const TWO_FROM = 7;
/** what a page of a decodable book holds at most: the books of trin 15 to 17 (2. klasse) more than those before */
const LONG_FROM = 15; const FRAME_MIN = 110;
const roomOf = (stage) => (stage >= LONG_FROM ? { words: 18, sentences: 3, lines: 5 } : { words: 14, sentences: 2, lines: MAX_LINES });
/** THE FIRST 60 BOOKS ARE FIXED: what their pages print (warm-up, "Læs selv, lyd for lyd", "Ordbilleder", a word with or without a
 *  capital) is read from words.da.js alone (OWN), never from what a part adds: a part with the name Liv would otherwise take the
 *  word »liv« from a published page. For the same reason a sight word is never added to the levels A to C. */
const LIVE = LISTS.OWN; const LIVE_LEX = buildLexicon(LIVE);
const LIVE_IDS = new Set(require('./books.da.js').OWN_IDS);
const isLive = (b) => LIVE_IDS.has(b.id);
/** F5: a CARE word (words.da.js) stands only where the book allows it */
const special = (w, b) => (isLive(b) ? LIVE.CARE : CARE).includes(w) && !(b.allow || []).includes(w);
/** F6: the six warm-up words a later book may name itself (`warm`); without them it takes those of its stage's list */
function checkWarm(b, lex) {
  if (!b.warm) return warmUp(b).length < 6 ? ['F6: fewer than six warm-up words left at stage ' + b.stage + ' (name six in the book: warm)'] : [];
  const bad = []; const inBook = new Set([b.title, ...(b.pages || [])].flatMap((t) => tokens(t).map(norm)));
  if (b.warm.length !== 6 || new Set(b.warm.map(norm)).size !== 6) bad.push('F6: ' + b.warm.length + ' warm-up words (six different ones)');
  for (const w of b.warm) {
    const e = lex[norm(w)];
    if (!e) bad.push('F6: the warm-up word "' + w + '" is not in the word list'); else if (e.stage > b.stage) bad.push('F6: the warm-up word "' + w + '" is read from stage ' + e.stage);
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
  if (!b.title || !Array.isArray(b.pages) || b.pages.length !== nPages) bad.push('F4/T: a book has a title and ' + nPages + ' pages');
  for (const [i, text] of (b.pages || []).entries()) bad.push(...lineFit(text, 'page ' + (i + 1), LV ? LV.lines || MAX_LINES : roomOf(b.stage).lines));
  if (LV) for (const [i, text] of (b.pages || []).entries()) if (LV.pages || linesOfPage(text).length > MAX_LINES) { const px = pagePic(text); if (px < PIC_MIN) bad.push('T4 page ' + (i + 1) + ': the text leaves the picture ' + px + ' px (' + PIC_MIN + ' at least)'); }
  if (!Array.isArray(b.talk) || b.talk.length < 2 || b.talk.length > 3 || !b.note) bad.push('a book has two or three talk questions and a teacher note');
  for (const [i, text] of (b.pages || []).entries()) if (text.includes('|') && tokens(text.split('|').pop()).length < 2) bad.push('page ' + (i + 1) + ': the last line holds one word alone');
  if (b.series === 'first') {
    if (!SCOPE.stages.some((s) => s.n === b.stage)) bad.push('no stage ' + b.stage);
    const room = roomOf(b.stage);
    if (b.stage >= LONG_FROM) for (const [i, text] of (b.pages || []).entries()) { const px = pagePic(text); if (px < FRAME_MIN) bad.push('F8 page ' + (i + 1) + ': the text leaves the frame to draw in ' + px + ' px (' + FRAME_MIN + ' at least)'); }
    bad.push(...checkWarm(b, lex));
    for (const [i, text] of [b.title, ...(b.pages || [])].entries()) {
      const ts = tokens(text);
      if (i > 0 && (ts.length < 2 || ts.length > room.words)) bad.push('F4 page ' + i + ': ' + ts.length + ' words');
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
function checkLexicon(lex, warm = WARM) {
  const bad = [];
  for (const [w, e] of Object.entries(lex)) {
    const gs = e.parse.split(' ').filter((g) => g !== SEAM).map(bare);
    for (const g of gs) if (!codeStage.has(g)) bad.push('L2 "' + w + '": ' + g + ' is no correspondence of the scope');
    if (gs.map((g) => g.split(':')[0]).join('') !== w) bad.push('L2 "' + w + '": the parse spells "' + gs.map((g) => g.split(':')[0]).join('') + '"');
    if (!gs.some(hasVowel)) bad.push('L3 "' + w + '": no vowel sound');
  }
  for (const [n, list] of Object.entries(warm)) for (const w of list) if (!lex[w] || lex[w].stage !== Number(n)) bad.push('L4 warm-up of stage ' + n + ': "' + w + '" ' + (lex[w] ? 'is a word of stage ' + lex[w].stage : 'is not in the word list'));
  return bad;
}
const checkLevels = (levels = LEVELS) => { const seen = new Map(); const bad = []; for (const [k, L] of Object.entries(levels)) for (const w of L.sight) { const x = w.toLowerCase(); if (seen.has(x)) bad.push('S1: the sight word "' + w + '" stands at level ' + seen.get(x) + ' and ' + k); seen.set(x, k); } return bad; };
function wordsOf(b, lex) {
  if (isLive(b)) lex = LIVE_LEX;
  const seen = new Set(); const out = { decodable: [], heart: [], sight: [], picture: [], new: [] };
  const stage = b.series === 'first' ? b.stage : LEVELS[b.level].stage; const sight = b.series === 'theme' ? sightOf(b.level) : new Set();
  const nw = new Map((b.newWords || []).map((x) => [x.toLowerCase(), x]));
  // a new word is printed as the book spells it (Island); a word the book itself writes small is no name; a capital inside a sentence always is one
  const small = new Set([b.title, ...b.pages].flatMap((t) => tokens(t)).filter((t) => t === norm(t)));
  const inner = new Map([b.title, ...b.pages].flatMap((t) => [...t.replace(/\|/g, ' ').matchAll(/[a-zæøå,]\s+([A-ZÆØÅ][a-zæøå]+)/g)].map((m) => [norm(m[1]), m[1]])));
  for (const [i, text] of [b.title, ...b.pages].entries()) for (const t of tokens(text)) {
    const w = norm(t); if (seen.has(w)) continue; seen.add(w);
    const shown = inner.has(w) ? inner.get(w) : small.has(w) ? w : (lex[w] && lex[w].name) || nw.get(w) || w;
    const carried = b.series === 'theme' && [...(b.cover.words || []), ...b.pics.flatMap((p) => p.words)].map((x) => x.toLowerCase()).includes(w);
    if (b.series === 'first') (heartStage.has(w) && !(lex[w] && lex[w].stage <= stage) ? out.heart : out.decodable).push(shown);
    else if (nw.has(w)) out.new.push(shown); else if (carried) out.picture.push(shown); else if (sight.has(w)) out.sight.push(shown); else out.decodable.push(shown);
  }
  return out;
}
/** the warm-up of a decodable book: the six words a later book names itself (`warm`), else the first six words of its stage's own
 *  list (words.da.js WARM) that the book does not print. The list is fixed, so a published page never changes. */
function warmUp(b) {
  if (b.series !== 'first') return [];
  if (b.warm) return b.warm;
  const inBook = new Set([b.title, ...b.pages].flatMap((t) => tokens(t).map(norm)));
  return (LIVE.WARM[b.stage] || []).filter((w) => !inBook.has(w)).slice(0, 6);
}
module.exports = { stageLines, SCOPE, LEVELS, buildLexicon, checkBook, checkLexicon, wordsOf, warmUp, stageName, refuseFirst, tokens, plain, heartStage, parse, stageOfParse, pagePic, checkLevels, lineFit, sentences };


if (require.main === module) {
  const arg = (k) => process.argv.includes('--' + k);
  const val = (k) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : null; };
  if (arg('word')) {
    for (const w of process.argv.slice(process.argv.indexOf('--word') + 1)) { const r = parse(w); console.log(w + ': ' + (r.refuse ? 'refused: ' + r.refuse : 'trin ' + stageOfParse(r.parse) + '  ' + r.parse) + (heartStage.has(norm(w)) ? '  (ordbillede from trin ' + heartStage.get(norm(w)) + ')' : '')); }
    process.exit(0);
  }
  if (arg('missing')) {
    const which = val('books'); const list = which ? require(path.join(__dirname, 'parts', 'books.da.' + which + '.js')) : require('./books.da.js').filter(isLive);
    const have = new Set([...LISTS.WORDS, ...LISTS.NAMES].map((w) => norm(w).replace(/\|/g, ''))); const seen = new Map();
    for (const b of list) for (const t of [b.title, ...b.pages, ...(b.warm || [])].flatMap(tokens)) {
      const w = norm(t); if (have.has(w)) continue;
      if (b.series === 'theme' && ([...(b.newWords || []), ...(b.cover.words || []), ...b.pics.flatMap((p) => p.words)].map(norm).includes(w) || sightOf(b.level).has(w))) continue;
      if (b.series === 'first' && heartStage.has(w) && heartStage.get(w) <= b.stage) continue;
      if (!seen.has(w)) seen.set(w, []); seen.get(w).push(b.id + (b.stage ? '@' + b.stage : '@' + b.level));
    }
    for (const [w, ids] of [...seen].sort((a, b) => a[0].localeCompare(b[0], 'da'))) { const r = parse(w); console.log(w + '\t' + (r.refuse ? 'REFUSED: ' + r.refuse : 'trin ' + stageOfParse(r.parse) + '  ' + r.parse) + '\t' + ids.join(', ')); }
    console.log(seen.size + ' word(s) missing in words.da.js'); process.exit(0);
  }
  const built = buildLexicon();
  const text = JSON.stringify(built, null, 1) + '\n';
  if (arg('write')) { fs.writeFileSync(LEX_FILE, text); console.log('lexicon: ' + Object.keys(built).length + ' words → ' + path.relative(process.cwd(), LEX_FILE)); process.exit(0); }
  let fails = 0; const fail = (m) => { fails++; console.log('FAIL  ' + m); };
  if (!fs.existsSync(LEX_FILE) || fs.readFileSync(LEX_FILE, 'utf8').replace(/\r\n/g, '\n') !== text) fail('L1 lexicon.da.json is not what the word list writes (node scripts/readers/gate.da.js --write)');
  const lex = fs.existsSync(LEX_FILE) ? JSON.parse(fs.readFileSync(LEX_FILE, 'utf8')) : built;
  for (const m of [...checkLexicon(lex), ...checkLevels()]) fail(m);
  const books = require('./books.da.js');
  const ids = new Set();
  for (const b of books) {
    if (ids.has(b.id)) fail(b.id + ' stands twice'); ids.add(b.id);
    for (const m of checkBook(b, lex)) fail(b.id + ': ' + m);
  }
  if (arg('list')) for (const b of books) { const w = wordsOf(b, lex); console.log('\n' + b.id + ' [' + (b.series === 'first' ? 'trin ' + b.stage + ': ' + stageName(b.stage) : 'niveau ' + b.level) + '] ' + b.title + '\n  ' + b.pages.map(plain).join(' / ') + '\n  ' + Object.entries(w).filter(([, v]) => v.length).map(([k, v]) => k + ': ' + v.join(' ')).join(' · ') + (b.series === 'first' ? '\n  warm up: ' + warmUp(b).join(' ') : '')); }
  if (arg('poison')) {
    const clone = (x) => JSON.parse(JSON.stringify(x));
    const early = () => clone(books.find((b) => b.series === 'first' && b.stage === 3));
    const late = () => clone(books.find((b) => b.series === 'first' && b.stage >= TWO_FROM));
    const later = () => { const b = early(); b.id = 'zz-ny'; b.title = 'En is'; b.pages = ['Mia ler.', 'Mia ser en is.', 'Mor ler.']; return b; };
    const theme = () => clone(books.find((b) => b.series === 'theme' && b.level === 'A'));
    const at = (level, page) => { const b = theme(); b.level = level; const w = b.pics[0].words[0]; b.pages[0] = page.replace(/@/g, w); if (LEVELS[level].pages) { b.pages = Array(7).fill(b.pages[0]); b.pics = Array(7).fill(b.pics[0]); } return checkBook(b, lex); };
    // a word read by the rule alone, with the sound of its vowel given where the rule asks for it (never from words.da.js)
    const NONE = { PARSES: {}, STRESS: {} };
    const read = (word, snd, stress) => parse(word, { PARSES: {}, STRESS: stress ? { [word]: stress } : {} }, new Map(snd ? [[word, snd]] : []));
    const st = (word, snd, stress) => { const r = read(word, snd, stress); return r.parse ? stageOfParse(r.parse) : 'refused: ' + r.refuse; };
    const P = [
      ['a word of a later trin (fisk at trin 3)', 'F1', () => { const b = early(); b.pages[0] = 'Mia ser en fisk.'; return checkBook(b, lex); }],
      ['an ordbillede of a later trin (hvor at trin 3)', 'F1', () => { const b = early(); b.pages[1] = 'Hvor er Mia?'; return checkBook(b, lex); }],
      ['a word outside the list', 'F1', () => { const b = early(); b.pages[2] = 'Mia ser marmelade.'; return checkBook(b, lex); }],
      ['a title with an untaught word', 'F1 title', () => { const b = early(); b.title = 'Mia og katten'; return checkBook(b, lex); }],
      ['a page of fifteen words', 'F4', () => { const b = early(); b.pages[0] = 'Mia ser en sol og | Mia ser en sol og | Mia ser en sol og | mor ler.'; return checkBook(b, lex); }],
      ['three sentences on a page', 'F4', () => { const b = early(); b.pages[0] = 'Mia ler. Mor ler. | Ali ler.'; return checkBook(b, lex); }],
      ['speech counts as a sentence (»Se!« Mia ler. Mor ler.)', 'F4', () => { const b = early(); b.pages[0] = '»Se!« Mia ler. Mor ler.'; return checkBook(b, lex); }],
      ['one sentence on a page from trin 7 on', 'F4', () => { const b = late(); b.pages[0] = 'Mor ser en sol.'; return checkBook(b, lex); }],
      ['one word alone on the last line', 'alone', () => { const b = early(); b.pages[0] = 'Mia ser | mor.'; return checkBook(b, lex); }],
      ['one word alone on the last line, in quotes', 'alone', () => { const b = early(); b.pages[0] = 'Mia ser | »mor«.'; return checkBook(b, lex); }],
      ['a line of 23 characters', 'F7', () => { const b = early(); b.pages[0] = 'Mia og mor ser en ret sol.'; return checkBook(b, lex); }],
      ['five lines at trin 3', 'F7', () => { const b = early(); b.pages[0] = 'Mia | ser | en | sol | og ler.'; return checkBook(b, lex); }],
      ['a picture in a decodable book', 'no picture', () => { const b = early(); b.cover = { theme: 'animals', noun: 'cat', words: [] }; return checkBook(b, lex); }],
      ['a word that needs care where the book does not allow it', 'F5', () => { const b = early(); b.id = 'zz-ny'; b.pages[0] = 'Mia ser en ' + CARE[0] + '.'; return checkBook(b, lex); }],
      ['a book after the first 60 with a warm-up word of a later trin', 'F6', () => { const b = later(); b.warm = ['nal', 'ben', 'bil', 'tit', 'to', 'kat']; return checkBook(b, lex); }],
      ['a warm-up word that stands in the book', 'stands in the book', () => { const b = later(); b.warm = ['Mia', 'ben', 'bil', 'tal', 'to', 'ni']; return checkBook(b, lex); }],
      ['a warm-up of five words', 'F6', () => { const b = later(); b.warm = ['ben', 'bil', 'tal', 'to', 'ni']; return checkBook(b, lex); }],
      ['a warm-up with two words of the trin', 'F6', () => { const b = later(); b.warm = ['sol', 'ro', 'sal', 'lim', 'to', 'ni']; return checkBook(b, lex); }],
      ['four sentences at trin 15', 'F4', () => { const b = late(); b.id = 'zz-ny'; b.stage = 15; b.pages[0] = 'Mor ler. Far ler. | Mia ler. Ali ler.'; return checkBook(b, lex); }],
      ['five lines at trin 14', 'F7', () => { const b = late(); b.id = 'zz-ny'; b.stage = 14; b.pages[0] = 'Mor ler. | Far ser | en sol | og en | stor bil.'; return checkBook(b, lex); }],
      ['six short lines at trin 15 (the frame under 110 px)', 'F8', () => { const b = late(); b.id = 'zz-ny'; b.stage = 15; b.pages[0] = 'Mor ler. | Far ser | en sol | og en | bil | til mor.'; return checkBook(b, lex); }],
      ['a cover picture the book does not show', 'cover picture is not', () => { const b = theme(); b.cover = { theme: 'animals', noun: 'whale' }; return checkBook(b, lex); }],
      ['picture reader: a word nobody carries', 'T1', () => { const b = theme(); b.pages[0] = 'Se, en krokodille!'; return checkBook(b, lex); }],
      ['picture reader: the picture word is not in the text', 'T2', () => { const b = theme(); b.pages[1] = 'Se her, se her!'; return checkBook(b, lex); }],
      ['picture reader: four new words', 'T1', () => { const b = theme(); b.newWords = ['fire', 'fem', 'seks', 'syv']; return checkBook(b, lex); }],
      ['picture reader: a new word the book never uses', 'nowhere', () => { const b = theme(); b.newWords = ['marmelade']; return checkBook(b, lex); }],
      ['picture reader: seven words at level A', 'T3', () => at('A', 'Se her, her, her, | her er en @!')],
      ['picture reader: two sentences at level A', 'T3', () => at('A', 'Se! | En stor @!')],
      ['picture reader: eleven words at level D', 'T3', () => at('D', 'Se her, se her, se. | Se her, se her, | se @.')],
      ['picture reader: thirteen words at level E', 'T3', () => at('E', 'Se her, se her, se, | se her, se her, se, | se nu @.')],
      ['picture reader: sixteen words at level F', 'T3', () => at('F', 'Se her, se her, se nu, | se her, se her, se nu, | se her, se @.')],
      ['picture reader: a level G book of three pages', '7 pages', () => { const b = theme(); b.level = 'G'; return checkBook(b, lex); }],
      ['picture reader: five short lines at level G (large type, the picture under 140 px)', 'T4', () => at('G', 'Se her. | Se her. | Se her | og her | en @.')],
      ['picture reader: six lines at level I', 'F7', () => at('I', 'Se | her | er | en | stor | fin @.')],
      ['a sight word at two levels', 'S1', () => checkLevels({ A: { sight: ['jeg', 'en'] }, B: { sight: ['Jeg'] } })],
      ['lexicon: a correspondence the scope lacks', 'L2', () => checkLexicon({ sol: { parse: 's:s o:u l:l', stage: 1 } }, {})],
      ['lexicon: a parse that spells another word', 'L2', () => checkLexicon({ sol: { parse: 's:s a:a l:l', stage: 1 } }, {})],
      ['lexicon: a word without a vowel', 'L3', () => checkLexicon({ mm: { parse: 'mm:m', stage: 10 } }, {})],
      ['warm-up: a word of another trin', 'L4', () => checkLexicon(lex, { 3: ['sol'] })],
      ['LYD: one word with two sounds', 'L5', () => { try { soundTable(['i:i fisk', 'i:e fisk']); return []; } catch (e) { return [e.message]; } }],
      ['an ordbillede before its trin (jeg at trin 1)', 'ordbillede', () => [refuseFirst('jeg', 1, lex) || '']],
      ['og is never read as spelled (trin 1)', 'ordbillede', () => [refuseFirst('og', 1, lex) || '']],
      ...[['sko', 7, 'a blend'], ['gris', 7, 'a blend at the start', 'i:i'], ['hals', 7, 'a blend at the end'], ['rose', 8, 'weak -e'], ['maler', 8, 'weak -er'], ['solen', 8, 'weak -en'],
        ['hest', 9, 'e says æ before a cluster'], ['men', 9, 'e says æ', 'e:æ'], ['post', 9, 'o says å before a cluster'], ['hop', 9, 'o says å', 'o:å'],
        ['katte', 10, 'a double consonant'], ['hoppe', 10, 'a double consonant with o'], ['kasse', 10, 'ss'], ['fisk', 11, 'i says e', 'i:e'], ['smuk', 11, 'u says å', 'u:å'], ['kys', 11, 'y says ø', 'y:ø'],
        ['mad', 12, 'blødt d at the end'], ['bade', 12, 'blødt d before a weak ending'], ['sidde', 12, 'dd', 'i:e'], ['huset', 12, 'the t of -et'], ['lang', 13, 'ng'], ['bænk', 13, 'nk'], ['penge', 13, 'ng after e'],
        ['hvile', 14, 'hv'], ['hjul', 14, 'hj', 'u:u'], ['mand', 14, 'nd at the end'], ['kolde', 14, 'ld before a weak ending'], ['jord', 14, 'rd', 'o:o'], ['plads', 14, 'ds'], ['lidt', 14, 'dt', 'i:e'], ['kage', 14, 'g not heard after a'], ['pige', 14, 'g not heard after i'], ['syg', 14, 'g not heard after y'], ['halv', 14, 'lv'], ['farlig', 14, '-ig'], ['farlige', 14, '-ige'],
        ['nej', 15, 'ej'], ['høj', 15, 'øj'], ['øje', 15, 'øj before e'], ['maj', 15, 'aj'], ['hav', 15, 'av'], ['skov', 15, 'ov'], ['sove', 15, 'ov before a weak e'], ['liv', 15, 'v at the end', 'i:i'], ['brev', 15, 'v at the end after e'], ['tog', 15, 'og'], ['løg', 15, 'øg'], ['leg', 15, 'eg'], ['regn', 15, 'eg before n'], ['læge', 15, 'æg before a weak e'],
        ['sjal', 16, 'sj'], ['chef', 16, 'ch', 'e:æ'], ['cykel', 16, 'c before y'], ['taxa', 16, 'x'], ['zebra', 16, 'z'], ['station', 16, '-tion', null, 2], ['wok', 16, 'w', 'o:å'], ['cola', 16, 'c before o'], ['sne|mand', 17, 'a compound'], ['chokolade', 17, 'four syllables', null, 3],
      ].map(([w, n, why, snd, stress]) => ['parse: ' + w + ' waits for trin ' + n + ' (' + why + ')', 'trin', () => (st(w, snd, stress) === n ? ['trin'] : ['got ' + st(w, snd, stress)])]),
      ...[['is', 'i in a closed syllable'], ['fisk', 'i before a cluster'], ['hus', 'u in a closed syllable'], ['tyk', 'y in a closed syllable'], ['ven', 'e before one final consonant'], ['sol', 'o before one final consonant'], ['bukke', 'u before a double'],
        ['ida', 'd between two full vowels'], ['bjerg', 'g after r'], ['sælge', 'g after l'], ['fugl', 'g before l'], ['johan', 'h inside a word'], ['show', 'sh'], ['quiz', 'qu'], ['bucke', 'ck'], ['zoo', 'a doubled vowel'], ['kafé', 'é'], ['neutral', 'eu'], ['vagn', 'agn'],
      ].map(([w, why]) => ['parse: ' + w + ' is refused (' + why + ')', 'refuse', () => (read(w).refuse ? ['refuse'] : ['read as ' + read(w).parse])]),
      ['LYD that names another vowel than the stressed one', 'refuse', () => (read('fisk', 'u:u').refuse ? ['refuse'] : [])],
    ];
    let caught = 0;
    for (const [name, rule, run] of P) { const got = run(); if (got.some((m) => m.includes(rule))) caught++; else fail('POISON not caught: ' + name + ' (wanted ' + rule + '; got ' + (got.join(' | ') || 'nothing') + ')'); }
    const want = (word, p, s, snd, stress) => [word + ' is read ' + p + ', trin ' + s, () => { const r = read(word, snd, stress); return r.parse === p && stageOfParse(r.parse) === s ? [] : [JSON.stringify(r) + ' trin ' + (r.parse ? stageOfParse(r.parse) : '-')]; }];
    const readAt = (word, s) => [word + ' (words.da.js) is read from trin ' + s, () => (lex[word] && lex[word].stage === s && !refuseFirst(word, s, lex) && (s === 1 || heartStage.has(word) || refuseFirst(word, s - 1, lex)) ? [] : [word + ' ' + JSON.stringify(lex[word])])];
    const OK = [
      want('so', 's:s o:o', 1), want('sol', 's:s o:o l:l', 1, 'o:o'), want('is', 'i:i s:s', 1, 'i:i'), want('mor', 'm:m o:o r:r', 2, 'o:o'), want('lam', 'l:l a:a m:m', 2), want('ben', 'b:b e:e n:n', 3, 'e:e'), want('så', 's:s å:å', 3),
      want('mus', 'm:m u:u s:s', 4, 'u:u'), want('hår', 'h:h å:å r:r', 4), want('sofa', 's:s o:o f:f a:a', 4), want('ko', 'k:k o:o', 5), want('kat', 'k:k a:a t:t', 5), want('panda', 'p:p a:a n:n d:d a:a', 7), want('øl', 'ø:ø l:l', 6), want('by', 'b:b y:y', 6), want('æsel', 'æ:æ s:s e:ə l:l', 8),
      want('banan', 'b:b a:a n:n ˈa:a n:n', 3, null, 2), want('træ', 't:t r:r æ:æ', 7), want('stol', 's:s t:t o:o l:l', 7, 'o:o'), want('uge', 'u:u g:- e:ə', 14), want('have', 'h:h a:a v:v e:ə', 8), want('løve', 'l:l ø:ø v:v e:ə', 8), want('andre', 'a:a n:n d:d r:r e:ə', 8),
      want('hånd', 'h:h å:å nd:n', 14), want('hunden', 'h:h u:u nd:n e:ə n:n', 14, 'u:u'), want('hundens', 'h:h u:u nd:n e:ə n:n s:s', 14, 'u:u'), want('frugt', 'f:f r:r u:å g:g t:t', 11, 'u:å'), want('kigge', 'k:k i:i gg:g e:ə', 10, 'i:i'), want('skjorte', 's:s k:k j:j o:o r:r t:t e:ə', 8, 'o:o'), want('stjerne', 's:s t:t j:j e:æ r:r n:n e:ə', 9),
      want('farmor', 'f:f a:a r:r m:m o:o r:r', 7), want('æg', 'æ:æ g:g', 6), want('synge', 's:s y:ø ng:ng e:ə', 13, 'y:ø'), want('dagen', 'd:d a:a g:- e:ə n:n', 14), want('sne|mand', 's:s n:n e:e + m:m a:a nd:n', 17),
      ...LISTS.PROVE.map(([w, s]) => readAt(w, s)),
      ['jeg, og, det are read whole', () => (refuseFirst('jeg', 2, lex) || refuseFirst('og', 2, lex) || refuseFirst('det', 3, lex) ? ['refused'] : [])],
      ['a page with speech and its speaker is one sentence', () => (sentences('»Jeg ror, mor!« siger Mia.') === 1 && sentences('»Hej«, siger Ida.') === 1 && sentences('Mor ler. »Se her!«') === 2 ? [] : ['sentences()'])],
      ['ten words at level D and twelve at level E', () => [...at('D', 'Se her, se her, | se her, se her, | se @.'), ...at('E', 'Se her, se her, | se her, se her, | og her, og @.')]],
      ['a book after the first 60 with six warm-up words of its own', () => { const b = later(); b.warm = ['tal', 'ben', 'bil', 'to', 'ni', 'sol']; return checkBook(b, lex); }],
      ['a page of three sentences and five lines at trin 15', () => { const b = late(); b.id = 'zz-ny'; b.stage = 15; b.warm = undefined; b.pages = ['Far ler. | Nina ser en ny bil. | Den er så stor, | og den kommer | på den lille sti.', 'Mor ler. Far ler.', 'Mor ler. Far ler.']; return checkBook(b, lex); }],
      ['names, words, ordbilleder and care words added by a part leave the first 60 books as they are', () => { const L2 = { ...lex, sol: { ...lex.sol, name: 'Sol' }, bil: { ...lex.bil, name: 'Bil' }, og: { parse: 'o:å g:g', stage: 1 }, jeg: { parse: 'j:j e:e g:g', stage: 1 }, ser: { parse: 'x', stage: 17 } }; return books.filter(isLive).filter((b) => JSON.stringify([warmUp(b, L2), wordsOf(b, L2), checkBook(b, L2)]) !== JSON.stringify([warmUp(b), wordsOf(b, LIVE_LEX), []])).map((b) => b.id); }],
      ['every real book passes', () => books.flatMap((b) => checkBook(b, lex))],
    ];
    for (const [name, run] of OK) { const got = run(); if (got.length) fail('POISON (must pass) refused: ' + name + ' (' + got.join(' | ') + ')'); else caught++; }
    console.log(caught + ' of ' + (P.length + OK.length) + ' poisons caught (' + OK.length + ' of them must pass)');
  }
  console.log(fails ? fails + ' problem(s)' : 'readers da: ' + Object.keys(lex).length + ' words, ' + books.length + ' books (' + books.filter((b) => b.series === 'first').length + ' decodable, ' + books.filter((b) => b.series === 'theme').length + ' picture readers); all gates pass');
  process.exit(fails ? 1 : 0);
}
