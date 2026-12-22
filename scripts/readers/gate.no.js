#!/usr/bin/env node
/**
 * The decodability gate of the NORWEGIAN (bokmål) readers, småbøkene (Daily Teaching System, Part 8). Same interface as
 * gate.js (English), gate.de.js and gate.sv.js, so the book engine (types/_shared/reader-book.js) takes the gate of the
 * book's language.
 *
 *   node scripts/readers/gate.no.js            checks the word list, its parses and every book
 *   node scripts/readers/gate.no.js --write    writes scripts/readers/lexicon.no.json from words.no.js (then read it)
 *   node scripts/readers/gate.no.js --poison   proves each rule in both directions: a book or word made wrong on purpose
 *                                              must fail, and a word read right must pass
 *   node scripts/readers/gate.no.js --list     prints every book with its words by kind (for the reviewer)
 *
 * Norwegian is read BY RULE (scope.no.js). A word is parsed into spellings and sounds; its stage is the latest stage its
 * parse needs. The word list (words.no.js) says which words may stand in a book; no word gets its stage from the list.
 *
 * The rules of the parse:
 *   Vowels. In the STRESSED syllable (the first, unless words.no.js STRESS says otherwise) a vowel before ONE consonant, before
 *     another vowel or at the end is long (sol, due, ku) and counts at the letter's stage. Before a DOUBLED consonant it is
 *     short (katt: stage 11). Before two DIFFERENT consonants it is short too, but the child sounds out every letter, so it
 *     counts as the vowel already taught (fisk: the i of stage 1); x says ks and counts the same way. Before a final m,
 *     which is never doubled (rom, fem, dam), it is short: stage 10. A vowel of an unstressed syllable has no length contrast and
 *     counts at the letter's stage (so-len, spi-ser).
 *   o before two consonants says å (post, frosk, kopp): stage 10; the words where it stays an o (ost, stort, mormor) stand
 *     in PARSES. e before r and another consonant (or rr) says æ (sterk): stage 10.
 *   A short stressed vowel before one consonant (en, til, han, men), a long o read as å (tog, sove), er/her/der/være-words
 *     with e read as æ cannot be told from the spelling: their parse stands in PARSES, which puts them at stage 10.
 *   Blends: two consonant sounds side by side only from stage 3.
 *   Diphthongs ei, øy, au, ai, oi: stage 12. ng, nk, and gn after a, o, i, u (vogn): stage 13. sj, skj, and sk at the start
 *     before i, y, øy, ei: 14 (stj is s-t-j: stjele). kj, tj, and k at the start before i, y: 15. gj, hj, lj, dj, g at the start before i, y, ei, and hv: 16.
 *     Before e and ø they are hard at every stage (kake, leke, gøy, elske).
 *   Letters not heard, stage 17: nd, ld and rd before a vowel or at the end (hund, kveld, bord; heard before r: andre), d
 *     at the end after a vowel (rød), -ig(e) (viktig), the t of an unstressed ending -et (huset), dt (rundt), eg and øg before n
 *     (regn, løgn). Where the letter IS heard (panda, bad, kastet) or another is silent (fugl, halv), PARSES says so.
 *   Refused outright: ch, sh, ph, -tion, qu, c before a, o, u or a consonant, ck, zz, a doubled vowel other than ee (treet),
 *     eu, any letter outside a-z, æ, ø, å; and ski, sky, ki, ky, gi, gy INSIDE a word (hard or soft: only a person knows, so the word
 *     needs a PARSES entry: maskin).
 * Ordbilder (scope.no.js `heart`) are read whole from their stage. One that can later be read as spelled is in the word list
 * with its parse, and from that stage it counts as readable; og, jeg, det, de, meg, deg and seg stay ordbilder for good.
 *
 * Rules, lydrette småbøker (decodable, a book of stage N):
 *   F1  every word is in the list with its stage at most N, or an ordbilde of a stage at most N; the title too
 *   F4  a title and three pages; a page has one or two sentences and 2 to 14 words; from stage 7 on two sentences
 *       (steg 15 to 17: up to 18 words, three sentences and five lines; F8 the frame to draw in keeps 110 px)
 *   F5  a word that needs care (words.no.js CARE, and before stage 14 any word with rs) stands only where the book allows it
 *   F6  six warm-up words: those the book names (`warm`: read by its stage, three of them of the stage itself, none in the book)
 *       or those of the stage's list
 * Rules, småbøker med bilder (picture readers, nivå A to I in LEVELS):
 *   T1  every word is a sight word of the level, readable by the level's stage, shown by its page's picture, or a new word
 *       (three at most, each used)
 *   T2  one picture a page, its word in the text; the cover shows a picture of the book
 *   T3  words and sentences a page after the level
 *   T4  a page of five lines, and every booklet page (G to I), keeps its picture at 140 px or more on paper
 *   S1  a sight word stands in one level only
 * Every book: F7 at most four printed lines (five where the level says so) of at most 22 characters; the last line never
 * holds one word alone; two or three questions and a note.
 * Word list: L1 lexicon.no.json is what the list writes; L2 every code is in the scope and the parse spells the word; L3 every
 * word has a vowel sound; L4 the warm-up words of a stage belong to exactly that stage.
 * In a page's text " | " marks the line break on the printed page. Speech stands in « ».
 */
'use strict';
const fs = require('fs');
const path = require('path');
const SCOPE = require('./scope.no.js');
const LISTS = require('./words.no.js');
const { PARSES, STRESS, CARE, WARM } = LISTS;
const LEX_FILE = path.join(__dirname, 'lexicon.no.json');

const codeStage = new Map();
for (const s of SCOPE.stages) for (const g of s.gpc) if (!codeStage.has(g)) codeStage.set(g, s.n);
const BLEND_STAGE = (SCOPE.stages.find((s) => s.blends) || { n: 1 }).n;
const heartStage = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) heartStage.set(h.toLowerCase(), s.n);
const isVowelCode = (g) => SCOPE.vowels.includes(g.split(':')[1]) && !/^(eg|øg|ig):/.test(g);
const hasVowel = (g) => isVowelCode(g) || /^(eg|øg|ig):/.test(g);
const VOWEL_LETTERS = 'aeiouyæøå';
const isV = (c) => !!c && VOWEL_LETTERS.includes(c);
const DIPH = ['ei', 'øy', 'au', 'ai', 'oi'];
const DOUBLE_OK = new Set(SCOPE.stages.flatMap((s) => s.gpc).map((g) => g.split(':')[0]).filter((sp) => sp.length === 2 && sp[0] === sp[1]));
const LONG = { a: 'aa', e: 'ee', i: 'ii', o: 'oo', u: 'uu', y: 'yy', æ: 'ææ', ø: 'øø', å: 'åå' };
const STRESS_MARK = 'ˈ';
const bare = (g) => g.replace(STRESS_MARK, '');

/** the letters of a stage as an ABC book shows them, capital and small: «E e, R r, M m»; a named stage (10 on) by its name */
const stageName = (n) => {
  const st = SCOPE.stages.find((s) => s.n === n); if (!st) return '';
  const parts = st.name.split(/\s+/).filter(Boolean);
  if (!parts.every((t) => [...t].length === 1)) return st.name;
  return parts.map((t) => t.toUpperCase() + ' ' + t.toLowerCase()).join(', ');
};
/** the letters of a stage, one pair a line (the companion page stacks them); more than three letters: three pairs a line; a
 *  spelling pattern stays one line */
const stageLines = (n) => {
  const st = SCOPE.stages.find((s) => s.n === n);
  if (st && st.lines) return st.lines;
  if (!st || !st.name.split(/\s+/).every((t) => [...t].length === 1)) return [stageName(n)];
  const pairs = stageName(n).split(', ').filter(Boolean);
  if (pairs.length <= 3) return pairs;
  const out = []; for (let i = 0; i < pairs.length; i += 3) out.push(pairs.slice(i, i + 3).join(', '));
  return out;
};

/** the parse by rule: { parse } or { refuse } with the reason */
function parse(word, stress = STRESS) {
  const w = word.toLowerCase(); const stressAt = stress[w] || 1;
  if (/[^a-zæøå]/.test(w)) return { refuse: 'a letter outside the Norwegian alphabet' };
  if (/ch|sh|ph|ck/.test(w)) return { refuse: 'ch, sh, ph or ck (a loanword: not in the scope)' };
  if (/tion/.test(w)) return { refuse: '-tion (not in the scope)' };
  if (/qu/.test(w)) return { refuse: 'qu says kv (not in the scope)' };
  if (/eu/.test(w)) return { refuse: 'eu (not in the scope)' };
  if (/(aa|ii|oo|uu|yy|ææ|øø|åå)/.test(w)) return { refuse: 'a doubled vowel (not Norwegian spelling)' };
  const out = [];
  let vowelsSeen = 0;
  for (let i = 0; i < w.length;) {
    const c = w[i]; const rest = w.slice(i); const start = i === 0; const prevV = i > 0 && isV(w[i - 1]);
    // silent letters that begin at a vowel: regn, løgn (stage 17); -ig, -ige in an unstressed ending (viktig)
    if (/^(eg|øg)n/.test(rest)) { vowelsSeen++; out.push(rest.slice(0, 2) + ':' + (c === 'e' ? 'ei' : 'øy')); i += 2; continue; }
    if (vowelsSeen >= stressAt && /^ige?$/.test(rest)) { vowelsSeen++; out.push('ig:i'); i += 2; continue; }
    if (isV(c)) {
      vowelsSeen++; const stressed = vowelsSeen === stressAt;
      const mark = stressed && stressAt > 1 ? STRESS_MARK : '';
      const di = rest.slice(0, 2);
      if (DIPH.includes(di)) { out.push(mark + di + ':' + di); i += 2; continue; }
      let j = i + 1; while (j < w.length && !isV(w[j])) j++;
      const run = w.slice(i + 1, j); const atEnd = j === w.length;
      let short;
      if (!stressed) short = true;                                          // unstressed: no length contrast
      else if (run.length === 0) short = false;                             // ku, du-e
      else if (run.length === 1) short = run === 'x' || (atEnd && run === 'm');
      else short = true;                                                    // double, ng/nk or a cluster
      if (stressed && short && c === 'o' && run.length > 1) { out.push(mark + 'o:å'); i++; continue; }
      if (stressed && short && c === 'e' && run.length > 1 && run[0] === 'r') { out.push(mark + 'e:æ'); i++; continue; }
      out.push(mark + c + ':' + (short ? c : LONG[c])); i++; continue;
    }
    // sj-lyden (14), kj-lyden (15), j spelled gj, hj, lj, dj, g and v spelled hv (16)
    if (rest.startsWith('skj')) { out.push('skj:sj'); i += 3; continue; }
    if (rest.startsWith('stj')) { out.push('s:s', 't:t', 'j:j'); i += 3; continue; }   // stjerne, stjele: every letter is heard
    if (rest.startsWith('sj')) { out.push('sj:sj'); i += 2; continue; }
    if (/^sk(i|y|øy|ei)/.test(rest)) { if (!start) return { refuse: 'sk before i or y inside a word: hard or soft?' }; out.push('sk:sj'); i += 2; continue; }
    if (rest.startsWith('kj')) { out.push('kj:kj'); i += 2; continue; }
    if (rest.startsWith('tj')) { out.push('tj:kj'); i += 2; continue; }
    if (/^k[iy]/.test(rest)) { if (!start) return { refuse: 'k before i or y inside a word: hard or soft?' }; out.push('k:kj'); i += 1; continue; }
    if (rest.startsWith('gj')) { out.push('gj:j'); i += 2; continue; }
    if (rest.startsWith('hj')) { out.push('hj:j'); i += 2; continue; }
    if (rest.startsWith('hv')) { out.push('hv:v'); i += 2; continue; }
    if (start && /^(lj|dj)/.test(rest)) { out.push(rest.slice(0, 2) + ':j'); i += 2; continue; }
    if (/^g(i|y|ei)/.test(rest) && w[i - 1] !== 'n') { if (!start) return { refuse: 'g before i or y inside a word: hard or soft?' }; out.push('g:j'); i += 1; continue; }
    // letters not heard (17)
    if (rest.startsWith('dt')) { out.push('dt:t'); i += 2; continue; }
    if (/^(nd|ld|rd)/.test(rest) && prevV && (rest.length === 2 || isV(rest[2]))) { out.push(rest.slice(0, 2) + ':' + c); i += 2; continue; }
    if (rest === 'd' && prevV) { out.push('d:-'); i++; continue; }
    if (rest === 't' && w[i - 1] === 'e' && vowelsSeen >= 2 && vowelsSeen !== stressAt) { out.push('t:-'); i++; continue; }
    // ng-lyden (13)
    if (rest.startsWith('ng')) { out.push('ng:ng'); i += 2; continue; }
    if (rest.startsWith('nk')) { out.push('nk:ngk'); i += 2; continue; }
    if (prevV && rest.startsWith('gn')) { out.push('gn:ngn'); i += 2; continue; }
    if (w[i + 1] === c) {
      if (!DOUBLE_OK.has(c + c)) return { refuse: 'the double "' + c + c + '" is not in the scope' };
      out.push(c + c + ':' + c); i += 2; continue;
    }
    let code = null;
    if (c === 'c') { if (!'eiy'.includes(w[i + 1] || '-')) return { refuse: 'c that says k (not in the scope)' }; code = 'c:s'; }
    else if (c === 'x') code = start ? 'x:s' : 'x:ks'; else if (c === 'z') code = 'z:s'; else if (c === 'w') code = 'w:v'; else if (c === 'q') code = 'q:k';
    else if ('bdfghjklmnprstv'.includes(c)) code = c + ':' + c;
    if (!code) return { refuse: 'the letter "' + c + '" is not in the scope' };
    out.push(code); i++;
  }
  return { parse: out.join(' ') };
}

/** the stage of a parse: the latest stage among its codes; a short vowel before a cluster or in an unstressed syllable counts
 *  as the vowel already taught; two consonant sounds side by side wait for the blend stage */
function stageOfParse(p) {
  const marked = p.split(' '); const stressAt = Math.max(1, marked.filter((g) => hasVowel(bare(g))).findIndex((g) => g.startsWith(STRESS_MARK)) + 1);
  const gs = marked.map(bare);
  let stage = 1; let vi = 0; let blend = false;
  for (let k = 0; k < gs.length; k++) {
    const g = gs[k]; const [sp, snd] = g.split(':');
    let st = codeStage.has(g) ? codeStage.get(g) : 99;
    if (hasVowel(g)) {
      vi++;
      if (snd === sp && LONG[sp]) {
        let n = 0; let x = false; for (let m = k + 1; m < gs.length && !hasVowel(gs[m]); m++) { n++; if (gs[m] === 'x:ks') x = true; }
        const next = gs[k + 1] ? gs[k + 1].split(':')[0] : '';
        const dbl = next.length === 2 && next[0] === next[1];
        if (vi !== stressAt || (!dbl && (n >= 2 || x)) || /^(ng|nk|gn|nd|ld|rd|dt|gl|lv)$/.test(next)) st = codeStage.get(sp + ':' + LONG[sp]);
      }
    } else if (k > 0 && !hasVowel(gs[k - 1])) blend = true;
    if (g === 'x:ks') blend = true;
    stage = Math.max(stage, st);
  }
  if (blend) stage = Math.max(stage, BLEND_STAGE);
  return stage;
}
function buildLexicon(lists = LISTS) {
  const lex = {}; const refused = [];
  for (const word of [...lists.WORDS, ...lists.NAMES]) {
    const key = word.toLowerCase();
    const r = lists.PARSES[key] ? { parse: lists.PARSES[key] } : parse(word, lists.STRESS);
    if (r.refuse) { refused.push('"' + word + '": ' + r.refuse); continue; }
    lex[key] = Object.assign({ parse: r.parse, stage: stageOfParse(r.parse) }, lists.NAMES.includes(word) ? { name: word } : {});
  }
  if (refused.length) throw new Error('words.no.js holds words the scope cannot read: ' + refused.join('; '));
  return lex;
}
const tokens = (text) => text.replace(/[«»”“"’'!?.,:;–—…|()]/g, ' ').split(/\s+/).filter(Boolean);
const norm = (t) => t.toLowerCase();
const plain = (text) => text.replace(/\s*\|\s*/g, ' ');
// speech in « » counts as part of the sentence that names the speaker («Hei!» sier Ida.), and as a sentence of its own when
// it ends one and a new sentence or the end of the page follows
const sentences = (text) => plain(text).replace(/«[^»]*([.!?])»(?=\s*(?:$|[A-ZÆØÅ«]))/g, 'Q. ').replace(/«[^»]*»/g, 'Q').split(/[.!?]+/).map((x) => x.trim()).filter(Boolean).length;

function refuseFirst(tok, stage, lex) {
  const w = norm(tok); const hs = heartStage.get(w); const e = lex[w];
  if (e && e.stage <= stage) return null;
  if (hs !== undefined && hs <= stage) return null;
  if (e) return '"' + tok + '" is read from stage ' + e.stage;
  if (hs !== undefined) return '"' + tok + '" is an ordbilde of stage ' + hs;
  return '"' + tok + '" is not in the word list';
}
/** The picture readers. `stage`: what the child can sound out by then; `sight`: the words of the level read whole (høyfrekvente
 *  ord; a level reads those of every level before it). A: 1. trinn in October; B: about Christmas; C: March; D, E: the end of
 *  1. trinn; F: around the summer; G, H: 2. trinn; I: 2. to 3. trinn.
 *  G to I are a booklet (two sheets, a cover and seven pages), A to F one sheet (three pages); `lines`: F to I five.
 *  Text sizes measured on the printed page (2026-12-21, 27 sample pages of natural bokmål, lines of 22 characters): bokmål
 *  words are shorter than German ones. The sizes stand in PLAN-300.md of the Norwegian series with the measurement. */
const LEVELS = {
  A: { stage: 5, words: 6, sentences: 1, grades: [1, 1], sight: ['jeg', 'en', 'ei', 'et', 'er', 'her', 'ser', 'se', 'det', 'og', 'min', 'mi', 'mitt', 'mine', 'har', 'på', 'stor', 'stort', 'liten', 'lite'] },
  B: { stage: 8, words: 8, sentences: 1, grades: [1, 1], sight: ['du', 'han', 'hun', 'vi', 'de', 'kan', 'vil', 'ikke', 'også', 'ja', 'nei', 'med', 'til', 'den', 'hvem', 'hva', 'hvor', 'der', 'bor', 'bli', 'blir', 'når', 'alle', 'spiller', 'som', 'liker', 'skal', 'seg', 'sin', 'si', 'sitt'] },
  C: { stage: 11, words: 9, sentences: 2, grades: [1, 1], sight: ['nå', 'så', 'men', 'spiser', 'drikker', 'sover', 'går', 'meg', 'deg', 'sier', 'får', 'mange', 'under', 'hjem', 'ut', 'ute', 'veldig', 'glad', 'noen', 'kommer', 'god'] },
  D: { stage: 12, words: 10, sentences: 2, grades: [1, 1], sight: ['gjør', 'gjøre', 'igjen', 'hjelper', 'hjelpe', 'kjører', 'hund', 'hunden', 'ned', 'ved', 'rød', 'rødt', 'hvit', 'hvitt', 'huset', 'vannet', 'treet', 'andre'] },
  E: { stage: 13, words: 12, sentences: 2, grades: [1, 1], sight: ['hver', 'godt', 'kveld', 'hånd', 'hender', 'barnet', 'skjer', 'tid', 'sted', 'kjøpe', 'kjøper', 'gikk', 'viktig', 'gammel', 'sammen', 'kald', 'kaldt', 'sju'] },
  F: { stage: 14, words: 15, sentences: 3, lines: 5, grades: [1, 2], sight: ['hvorfor', 'hvordan', 'hvilken', 'gjennom', 'fordi', 'mellom', 'land', 'vind', 'jord', 'bord', 'fugl', 'fuglen', 'fugler', 'regn', 'regner', 'gård', 'gården', 'dyret', 'kjenner', 'hjelp'] },
  G: { stage: 16, words: 17, sentences: 3, lines: 5, pages: 7, grades: [2, 2], sight: ['deilig', 'ferdig', 'forsiktig', 'plutselig', 'halv', 'selv', 'tolv', 'blad', 'brød', 'verden', 'været', 'fjellet', 'havet', 'skolegården', 'tegner', 'holder', 'finnes', 'hodet', 'bordet', 'landet', 'stranda', 'rundt', 'tidlig', 'vondt', 'mulig'] },
  H: { stage: 17, words: 19, sentences: 4, lines: 5, pages: 7, grades: [2, 2], sight: ['gitar', 'giraff', 'maskin', 'maskiner', 'museum', 'museet', 'energi', 'egentlig', 'vanligvis', 'begynner', 'begynne', 'begynte'] },
  I: { stage: 17, words: 20, sentences: 4, lines: 5, pages: 7, grades: [2, 3], sight: ['camping', 'juice', 'restaurant', 'ingeniør', 'pizza', 'show', 'quiz', 'cola', 'europa', 'kafé', 'magi', 'musikk'] },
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
/** what a page of a decodable book holds at most: the books of steg 15 to 17 (2. trinn) more than those before */
const LONG_FROM = 15; const FRAME_MIN = 110;
const roomOf = (stage) => (stage >= LONG_FROM ? { words: 18, sentences: 3, lines: 5 } : { words: 14, sentences: 2, lines: MAX_LINES });
/** THE FIRST 60 BOOKS ARE FIXED: what their pages print (warm-up, "Les selv, lyd for lyd", "Ordbilder", a word with or without a
 *  capital) is read from words.no.js alone (OWN), never from what a part adds: a part with the name Sol would otherwise take the
 *  word «sol» from a published page. For the same reason a sight word is never added to the levels A to C. */
const LIVE = LISTS.OWN; const LIVE_LEX = buildLexicon(LIVE);
const LIVE_IDS = new Set(require('./books.no.js').OWN_IDS);
const isLive = (b) => LIVE_IDS.has(b.id);
/** F5: a CARE word, or a word with rs before stage 14 (rs is said as sj in most of the country), stands only where the book allows it */
const RS_UNTIL = 14;
const special = (w, b) => ((isLive(b) ? LIVE.CARE : CARE).includes(w) || (b.stage < RS_UNTIL && /rs/.test(w))) && !(b.allow || []).includes(w);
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
    const gs = e.parse.split(' ').map(bare);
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
  // (2026-12-22) a new word is printed as the book spells it (Island); a word the book itself writes small is no name (bo, not Bo);
  // a capital inside a sentence always is one (Sjørøver Skjegg)
  const small = new Set([b.title, ...b.pages].flatMap((t) => tokens(t)).filter((t) => t === norm(t)));
  const inner = new Map([b.title, ...b.pages].flatMap((t) => [...t.replace(/\|/g, ' ').matchAll(/[a-zæøå,]\s+([A-ZÆØÅ][a-zæøå]+)/g)].map((m) => [norm(m[1]), m[1]])));
  for (const [i, text] of [b.title, ...b.pages].entries()) for (const t of tokens(text)) {
    const w = norm(t); if (seen.has(w)) continue; seen.add(w);
    const shown = inner.has(w) ? inner.get(w) : small.has(w) ? w : (lex[w] && lex[w].name) || nw.get(w) || w;
    const carried = b.series === 'theme' && (i > 0 ? b.pics[i - 1].words : (b.cover.words || [])).map((x) => x.toLowerCase()).includes(w);
    if (b.series === 'first') (heartStage.has(w) && !(lex[w] && lex[w].stage <= stage) ? out.heart : out.decodable).push(shown);
    else if (nw.has(w)) out.new.push(shown); else if (carried) out.picture.push(shown); else if (sight.has(w)) out.sight.push(shown); else out.decodable.push(shown);
  }
  return out;
}
/** the warm-up of a decodable book: the six words a later book names itself (`warm`), else the first six words of its stage's own
 *  list (words.no.js WARM) that the book does not print. The list is fixed, so a published page never changes. */
function warmUp(b) {
  if (b.series !== 'first') return [];
  if (b.warm) return b.warm;
  const inBook = new Set([b.title, ...b.pages].flatMap((t) => tokens(t).map(norm)));
  return (LIVE.WARM[b.stage] || []).filter((w) => !inBook.has(w)).slice(0, 6);
}
module.exports = { stageLines, SCOPE, LEVELS, buildLexicon, checkBook, checkLexicon, wordsOf, warmUp, stageName, refuseFirst, tokens, plain, heartStage, parse, stageOfParse, pagePic, checkLevels, lineFit, sentences };

if (require.main === module) {
  const arg = (k) => process.argv.includes('--' + k);
  const built = buildLexicon();
  const text = JSON.stringify(built, null, 1) + '\n';
  if (arg('write')) { fs.writeFileSync(LEX_FILE, text); console.log('lexicon: ' + Object.keys(built).length + ' words → ' + path.relative(process.cwd(), LEX_FILE)); process.exit(0); }
  let fails = 0; const fail = (m) => { fails++; console.log('FAIL  ' + m); };
  if (!fs.existsSync(LEX_FILE) || fs.readFileSync(LEX_FILE, 'utf8').replace(/\r\n/g, '\n') !== text) fail('L1 lexicon.no.json is not what the word list writes (node scripts/readers/gate.no.js --write)');
  const lex = fs.existsSync(LEX_FILE) ? JSON.parse(fs.readFileSync(LEX_FILE, 'utf8')) : built;
  for (const m of [...checkLexicon(lex), ...checkLevels()]) fail(m);
  const books = require('./books.no.js');
  const ids = new Set();
  for (const b of books) {
    if (ids.has(b.id)) fail(b.id + ' stands twice'); ids.add(b.id);
    for (const m of checkBook(b, lex)) fail(b.id + ': ' + m);
  }
  if (arg('list')) for (const b of books) { const w = wordsOf(b, lex); console.log('\n' + b.id + ' [' + (b.series === 'first' ? 'steg ' + b.stage + ': ' + stageName(b.stage) : 'nivå ' + b.level) + '] ' + b.title + '\n  ' + b.pages.map(plain).join(' / ') + '\n  ' + Object.entries(w).filter(([, v]) => v.length).map(([k, v]) => k + ': ' + v.join(' ')).join(' · ') + (b.series === 'first' ? '\n  warm up: ' + warmUp(b).join(' ') : '')); }
  if (arg('poison')) {
    const clone = (x) => JSON.parse(JSON.stringify(x));
    const early = () => clone(books.find((b) => b.series === 'first' && b.stage === 3));
    const late = () => clone(books.find((b) => b.series === 'first' && b.stage >= TWO_FROM));
    const later = () => { const b = early(); b.id = 'zz-ny'; b.title = 'En is'; b.pages = ['Mia ler.', 'Mia ser en is.', 'Mor ler.']; return b; };
    const theme = () => clone(books.find((b) => b.series === 'theme' && b.level === 'A'));
    const at = (level, page) => { const b = theme(); b.level = level; const w = b.pics[0].words[0]; b.pages[0] = page.replace(/@/g, w); if (LEVELS[level].pages) { b.pages = Array(7).fill(b.pages[0]); b.pics = Array(7).fill(b.pics[0]); } return checkBook(b, lex); };
    const st = (word) => { const r = parse(word); return r.parse ? stageOfParse(r.parse) : 'refused'; };
    const P = [
      ['a word of a later stage (fisk at stage 3)', 'F1', () => { const b = early(); b.pages[0] = 'Nora ser en fisk.'; return checkBook(b, lex); }],
      ['an ordbilde of a later stage (hvor at stage 3)', 'F1', () => { const b = early(); b.pages[1] = 'Hvor er Nora?'; return checkBook(b, lex); }],
      ['a word outside the list', 'F1', () => { const b = early(); b.pages[2] = 'Nora ser marmelade.'; return checkBook(b, lex); }],
      ['a title with an untaught word', 'F1 title', () => { const b = early(); b.title = 'Nora og katten'; return checkBook(b, lex); }],
      ['a page of fifteen words', 'F4', () => { const b = early(); b.pages[0] = 'Nora ser en sol og | Nora ser en sol og | Nora ser en sol og | mor ler.'; return checkBook(b, lex); }],
      ['three sentences on a page', 'F4', () => { const b = early(); b.pages[0] = 'Nora ler. Mor ler. | Ali ler nå.'; return checkBook(b, lex); }],
      ['speech counts as a sentence («Se!» Nora ler. Mor ler.)', 'F4', () => { const b = early(); b.pages[0] = '«Se!» Nora ler. Mor ler.'; return checkBook(b, lex); }],
      ['one sentence on a page from stage 7 on', 'F4', () => { const b = late(); b.pages[0] = 'Mor ser en sol.'; return checkBook(b, lex); }],
      ['one word alone on the last line', 'alone', () => { const b = early(); b.pages[0] = 'Nora maler | mor.'; return checkBook(b, lex); }],
      ['one word alone on the last line, in quotes', 'alone', () => { const b = early(); b.pages[0] = 'Nora ser | «mor».'; return checkBook(b, lex); }],
      ['a line of 23 characters', 'F7', () => { const b = early(); b.pages[0] = 'Nora og mor ser en stor sol.'; return checkBook(b, lex); }],
      ['five lines at stage 3', 'F7', () => { const b = early(); b.pages[0] = 'Nora | ser | en | sol | og ler.'; return checkBook(b, lex); }],
      ['a picture in a decodable book', 'no picture', () => { const b = early(); b.cover = { theme: 'animals', noun: 'cat', words: [] }; return checkBook(b, lex); }],
      ['a word that needs care where the book does not allow it', 'F5', () => { const b = clone(books.find((x) => (x.allow || []).length)); b.allow = []; return checkBook(b, lex); }],
      ['a word with rs before stage 14 (først at stage 7)', 'F5', () => { const b = late(); b.stage = 7; b.pages[0] = 'Mor ler først. | Så ler far.'; return checkBook(b, lex); }],
      ['a book after the first 60 with a warm-up word of a later stage', 'F6', () => { const b = later(); b.warm = ['sol', 'mat', 'tre', 'salt', 'ost', 'katt']; return checkBook(b, lex); }],
      ['a warm-up word that stands in the book', 'stands in the book', () => { const b = later(); b.warm = ['Nora', 'mat', 'tre', 'salt', 'ost', 'nese']; return checkBook({ ...b, pages: ['Nora ler.', ...b.pages.slice(1)] }, lex); }],
      ['a warm-up of five words', 'F6', () => { const b = later(); b.warm = ['mat', 'tre', 'salt', 'ost', 'nese']; return checkBook(b, lex); }],
      ['a warm-up with two words of the stage', 'F6', () => { const b = later(); b.warm = ['sol', 'is', 'sil', 'los', 'tre', 'ost']; return checkBook(b, lex); }],
      ['four sentences at stage 15', 'F4', () => { const b = late(); b.id = 'zz-ny'; b.stage = 15; b.pages[0] = 'Mor ler. Far ler. | Nina ler. Ali ler.'; return checkBook(b, lex); }],
      ['five lines at stage 14', 'F7', () => { const b = late(); b.id = 'zz-ny'; b.stage = 14; b.pages[0] = 'Mor ler. | Far ser | en sol | og en | stor bil.'; return checkBook(b, lex); }],
      ['five short lines at stage 15 (the frame under 110 px)', 'F8', () => { const b = late(); b.id = 'zz-ny'; b.stage = 15; b.pages[0] = 'Mor ler. | Far ser | en sol | og en | bil | til mor.'; return checkBook(b, lex); }],
      ['a cover picture the book does not show', 'cover picture is not', () => { const b = theme(); b.cover = { theme: 'animals', noun: 'whale' }; return checkBook(b, lex); }],
      ['picture reader: a word nobody carries', 'T1', () => { const b = theme(); b.pages[0] = 'Se, en krokodille!'; return checkBook(b, lex); }],
      ['picture reader: the picture word is not in the text', 'T2', () => { const b = theme(); b.pages[1] = 'Se her, se her!'; return checkBook(b, lex); }],
      ['picture reader: four new words', 'T1', () => { const b = theme(); b.newWords = ['fire', 'fem', 'seks', 'sju']; return checkBook(b, lex); }],
      ['picture reader: a new word the book never uses', 'nowhere', () => { const b = theme(); b.newWords = ['marmelade']; return checkBook(b, lex); }],
      ['picture reader: seven words at level A', 'T3', () => at('A', 'Se her, her, her, | her er en @!')],
      ['picture reader: two sentences at level A', 'T3', () => at('A', 'Se! | En stor @!')],
      ['picture reader: eleven words at level D', 'T3', () => at('D', 'Se her, se her, se. | Se her, se her, | se @.')],
      ['picture reader: thirteen words at level E', 'T3', () => at('E', 'Se her, se her, se, | se her, se her, se, | se nå @.')],
      ['picture reader: sixteen words at level F', 'T3', () => at('F', 'Se her, se her, se her, | se her, se her, se her, | se her, se @.'.replace(/her, \|/g, 'nå, |'))],
      ['picture reader: a level G book of three pages', '7 pages', () => { const b = theme(); b.level = 'G'; return checkBook(b, lex); }],
      ['picture reader: five short lines at level G (large type, the picture under 140 px)', 'T4', () => at('G', 'Se her. | Se her. | Se her | og her | en @.')],
      ['picture reader: six lines at level I', 'F7', () => at('I', 'Se | her | er | en | stor | fin @.')],
      ['a sight word at two levels', 'S1', () => checkLevels({ A: { sight: ['jeg', 'en'] }, B: { sight: ['Jeg'] } })],
      ['lexicon: a correspondence the scope lacks', 'L2', () => checkLexicon({ sol: { parse: 's:s o:uu l:l', stage: 1 } }, {})],
      ['lexicon: a parse that spells another word', 'L2', () => checkLexicon({ sol: { parse: 's:s a:aa l:l', stage: 1 } }, {})],
      ['lexicon: a word without a vowel', 'L3', () => checkLexicon({ mm: { parse: 'mm:m', stage: 11 } }, {})],
      ['warm-up: a word of another stage', 'L4', () => checkLexicon(lex, { 3: ['sol'] })],
      ['an ordbilde before its stage (hva at stage 6)', 'ordbilde', () => [refuseFirst('jeg', 1, lex) || '']],
      ...[['katt', 11, 'a double consonant'], ['takk', 11, 'kk'], ['rom', 10, 'a short vowel before a final m'], ['post', 10, 'o read as å before two consonants'], ['sterk', 10, 'e read as æ before rk'],
        ['tre', BLEND_STAGE, 'a blend, not stage 2'], ['stein', 12, 'ei'], ['høy', 12, 'øy'], ['sau', 12, 'au'], ['mai', 12, 'ai'], ['seng', 13, 'ng'], ['bank', 13, 'nk'], ['vogn', 13, 'gn after o'],
        ['ski', 14, 'sk before i'], ['skøyter', 14, 'sk before øy'], ['skje', 14, 'skj'], ['sjø', 14, 'sj'], ['kino', 15, 'k before i'], ['kylling', 15, 'k before y'], ['kjole', 15, 'kj'], ['tjue', 15, 'tj'],
        ['gikk', 16, 'g before i'], ['geit', 16, 'g before ei'], ['gjemme', 16, 'gj'], ['igjen', 16, 'gj inside a word'], ['hjul', 16, 'hj'], ['hval', 16, 'hv'],
        ['hund', 17, 'nd at the end'], ['hunden', 17, 'nd before a vowel'], ['kveld', 17, 'ld'], ['bord', 17, 'rd'], ['rød', 17, 'a final d'], ['viktig', 17, '-ig'], ['farlige', 17, '-ige'], ['huset', 17, 'the t of -et'], ['treet', 17, 'the t of -et after a vowel'], ['rundt', 17, 'dt'], ['regn', 17, 'eg before n'],
      ].map(([w, n, why]) => ['parse: ' + w + ' waits for stage ' + n + ' (' + why + ')', 'stage', () => (st(w) === n ? ['stage'] : ['got ' + st(w)])]),
      ...['tog', 'over', 'er', 'her', 'en', 'til', 'han', 'men'].map((w) => ['PARSES: ' + w + ' waits for stage 10', 'stage', () => (PARSES[w] && stageOfParse(PARSES[w]) === 10 ? ['stage'] : ['got ' + (PARSES[w] ? stageOfParse(PARSES[w]) : 'no entry')])]),
      ...[['chips', 'ch'], ['show', 'sh'], ['quiz', 'qu'], ['cola', 'c says k'], ['pizza', 'zz'], ['zoo', 'a doubled vowel'], ['europa', 'eu'], ['maskin', 'sk before i inside a word'], ['magi', 'g before i inside a word'], ['kakis', 'k before i inside a word'], ['kafé', 'é']].map(([w, why]) => ['parse: ' + w + ' is refused (' + why + ')', 'refuse', () => (parse(w).refuse ? ['refuse'] : [])]),
    ];
    let caught = 0;
    for (const [name, rule, run] of P) { const got = run(); if (got.some((m) => m.includes(rule))) caught++; else fail('POISON not caught: ' + name + ' (wanted ' + rule + '; got ' + (got.join(' | ') || 'nothing') + ')'); }
    const want = (word, p, s) => [word + ' is read ' + p + ', stage ' + s, () => { const r = parse(word); return r.parse === p && stageOfParse(r.parse) === s ? [] : [JSON.stringify(r) + ' stage ' + (r.parse ? stageOfParse(r.parse) : '-')]; }];
    const readAt = (word, s) => [word + ' (PARSES) is read from stage ' + s, () => (PARSES[word] && stageOfParse(PARSES[word]) === s && !refuseFirst(word, s, lex) ? [] : [word + ' ' + JSON.stringify(lex[word])])];
    const OK = [
      want('sol', 's:s o:oo l:l', 1), want('lese', 'l:l e:ee s:s e:e', 2), want('salt', 's:s a:a l:l t:t', 3), want('stor', 's:s t:t o:oo r:r', 3), want('fisk', 'f:f i:i s:s k:k', 5),
      want('kake', 'k:k a:aa k:k e:e', 5), want('skole', 's:s k:k o:oo l:l e:e', 5), want('due', 'd:d u:uu e:e', 6), want('føre', 'f:f ø:øø r:r e:e', 6), want('gate', 'g:g a:aa t:t e:e', 6),
      want('banan', 'b:b a:a n:n ˈa:aa n:n', 4), want('potet', 'p:p o:o t:t ˈe:ee t:t', 7), want('hest', 'h:h e:e s:s t:t', 7), want('børste', 'b:b ø:ø r:r s:s t:t e:e', 6), want('stjele', 's:s t:t j:j e:ee l:l e:e', 7), want('bær', 'b:b æ:ææ r:r', 8), want('taxi', 't:t a:a x:ks i:i', 9),
      want('xylofon', 'x:s y:y l:l o:o f:f ˈo:oo n:n', 9), want('ikke', 'i:i kk:k e:e', 11), want('huske', 'h:h u:u s:s k:k e:e', 7), want('hundre', 'h:h u:u n:n d:d r:r e:e', 7), want('røde', 'r:r ø:øø d:d e:e', 6), want('fet', 'f:f e:ee t:t', 5),
      want('krig', 'k:k r:r i:ii g:g', 6), want('berg', 'b:b e:æ r:r g:g', 10), want('synge', 's:s y:y ng:ng e:e', 13),
      readAt('ost', 3), readAt('robot', 10), readAt('forbi', 10), readAt('helt', 7), readAt('bord', 17), readAt('vindu', 6), readAt('vinduet', 17), readAt('kiwien', 9), readAt('mormor', 3), readAt('stort', 3), readAt('panda', 7), readAt('bad', 6),
      ['og is read whole from stage 1', () => (refuseFirst('og', 1, lex) ? ['refused'] : [])],
      ['har is an ordbilde at stage 5 and readable from stage 7', () => (lex.har && lex.har.stage === 7 && !refuseFirst('har', 5, lex) ? [] : ['har ' + JSON.stringify(lex.har)])],
      ['a page with speech and its speaker is one sentence', () => (sentences('«Jeg rir, mor!» sier Siri.') === 1 && sentences('«Hei», sier Ida.') === 1 && sentences('Mor ler. «Se her!»') === 2 ? [] : ['sentences()'])],
      ['ten words at level D and twelve at level E', () => [...at('D', 'Se her, se her, se | her, se her, se @.'), ...at('E', 'Se her, se her, se | her, se her, se her, | og @.')]],
      ['a book after the first 60 with six warm-up words of its own', () => { const b = later(); b.warm = ['mat', 'tre', 'salt', 'ost', 'nese', 'sol']; return checkBook(b, lex); }],
      ['a page of three sentences and five lines at stage 15', () => { const b = late(); b.id = 'zz-ny'; b.stage = 15; b.pages = ['Far sover. | Nina ser en rosa bil. | Den er helt ny, | og den venter | i den store gata.', 'Mor ler. Far ler.', 'Mor ler. Far ler.']; return checkBook(b, lex); }],
      ['names, words, ordbilder and care words added by a part leave the first 60 books as they are', () => { const L2 = { ...lex, sol: { ...lex.sol, name: 'Sol' }, bil: { ...lex.bil, name: 'Bil' }, og: { parse: PARSES.om, stage: 1 }, jeg: { parse: PARSES.om, stage: 1 }, kart: { parse: 'x', stage: 17 } }; return books.filter(isLive).filter((b) => JSON.stringify([warmUp(b, L2), wordsOf(b, L2), checkBook(b, L2)]) !== JSON.stringify([warmUp(b), wordsOf(b, LIVE_LEX), []])).map((b) => b.id); }],
      ['every real book passes', () => books.flatMap((b) => checkBook(b, lex))],
    ];
    for (const [name, run] of OK) { const got = run(); if (got.length) fail('POISON (must pass) refused: ' + name + ' (' + got.join(' | ') + ')'); else caught++; }
    console.log(caught + ' of ' + (P.length + OK.length) + ' poisons caught (' + OK.length + ' of them must pass)');
  }
  console.log(fails ? fails + ' problem(s)' : 'readers no: ' + Object.keys(lex).length + ' words, ' + books.length + ' books (' + books.filter((b) => b.series === 'first').length + ' decodable, ' + books.filter((b) => b.series === 'theme').length + ' picture readers); all gates pass');
  process.exit(fails ? 1 : 0);
}
