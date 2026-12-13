#!/usr/bin/env node
/**
 * The decodability gate of the SWEDISH readers, småböckerna (Daily Teaching System, Part 8.4). Same interface as gate.js
 * (the English gate) and gate.de.js, so the book engine (types/_shared/reader-book.js) takes the gate of the book's
 * language.
 *
 *   node scripts/readers/gate.sv.js            checks the word list, its parses and every book
 *   node scripts/readers/gate.sv.js --write    writes scripts/readers/lexicon.sv.json from words.sv.js (then read it)
 *   node scripts/readers/gate.sv.js --poison   proves each rule: a book or word made wrong on purpose must fail, and a
 *                                              word read right must pass
 *   node scripts/readers/gate.sv.js --list     prints every book with its words by kind (for the reviewer)
 *
 * Swedish is read BY RULE (scope.sv.js: ljudningsordningen in stages). A word is parsed into the scope's spellings and
 * sounds; its stage is the latest stage its parse needs. The word list (words.sv.js) is still the authority for what may
 * stand in a book (a reviewer reads every word once, with its parse, in lexicon.sv.json), but no word gets its stage
 * from the list: the parse gives it.
 *
 * The rules of the parse (each one the scope's own):
 *   Vowels. In the STRESSED syllable (the first vowel of the word) a vowel before ONE consonant or at the end of the
 *     word is long (the doubled code: sol = s:s o:oo l:l), taught at the letter's stage. A vowel before a DOUBLED
 *     consonant or ck is short (katt): the short vowel waits for stage 10 and the double consonant for stage 11. A
 *     vowel before two DIFFERENT consonants is short too, but the child sounds out every letter, so there it counts as
 *     the vowel already taught (häst: the ä of stage 5). x says ks, so a vowel before x counts the same way (sax).
 *     Before a final m (m is never doubled at the end: rum, hem, dum) and before a final j (hej, aj) the vowel is
 *     short and waits for stage 10. Swedish marks vowel length only in the stressed syllable, so a vowel of a later
 *     syllable (so-len, ma-tar) is coded short and counts at the letter's own stage.
 *   A word whose stressed vowel is short before one consonant (han, kan, den, hade) or whose o says å (som, kom, sova)
 *     cannot be told from its spelling: such a word carries its parse in words.sv.js (PARSES), and the parse puts it
 *     at stage 10, where the scope teaches it.
 *   Blends: two consonant sounds side by side (sten, Nils, salt) only from stage 3.
 *   Soft sk, k and g: at the START of a word before e, i, y, ä, ö they say sj, tj and j (sked, kyrka, get) and wait
 *     for stages 13, 14 and 15; before a, o, u, å they keep their hard sound (skola, katt, gata). g after l or r says j
 *     (berg, älg): stage 15. sj, skj, stj (stage 13), tj, kj (14) and, at the start of a word, gj, hj, dj, lj (15).
 *     ng, nk and gn inside a word (ring, bank, regn): stage 12. A word that has one of them waits for its stage.
 *   Refused outright (not in the scope at all): ch (choklad), -tion/-sion, c before a, o, u (it says k), a doubled
 *     vowel (zoo), a doubled consonant the scope has no code for (pizza, kk, vv), the silent g of -igt (roligt), any
 *     letter outside a-z, å, ä, ö.
 * Hjärteord (scope.sv.js `heart`) are read as whole words from their stage: och, jag, det, de … A heart word that
 * becomes readable as spelled (är from stage 5, på from 7, som/kom/hon/hade from 10, till from 11) is in the word list
 * with its parse, and from that stage it counts as readable; the others (och, jag, det, med, vad …) are never in the
 * list and stay heart words for good.
 *
 * Rules, ljudenliga småböcker (decodable, a book of stage N):
 *   F1  every word is in the list with its stage at most N, or a heart word of a stage at most N
 *   F2  a word outside the list is refused
 *   F4  a cover title and three pages; a page has one or two sentences and 2 to 14 words; from stage 7 on every page
 *       has two sentences; the title obeys F1 too
 *   F5  a rare word or a word that needs care (words.sv.js RARE, CARE) stands only where the book allows it
 * Rules, småböcker med bilder (picture readers, nivå A, B or C): T1 to T3 as in the English gate (gate.js).
 * Rules of the word list: L1 lexicon.sv.json is what the list writes; L2 every code is a correspondence of the scope
 * and the parse spells the word; L3 every word has a vowel sound.
 * In a page's text " | " marks the line break on the printed page.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const SCOPE = require('./scope.sv.js');
const { WORDS, NAMES, PARSES, STRESS, RARE, CARE } = require('./words.sv.js');
const LEX_FILE = path.join(__dirname, 'lexicon.sv.json');

const codeStage = new Map();
for (const s of SCOPE.stages) for (const g of s.gpc) if (!codeStage.has(g)) codeStage.set(g, s.n);
const BLEND_STAGE = (SCOPE.stages.find((s) => s.blends) || { n: 1 }).n;
const heartStage = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) heartStage.set(h.toLowerCase(), s.n);
const isVowelSound = (ph) => SCOPE.vowels.includes(ph);
const VOWEL_LETTERS = 'aeiouyåäö';
const isV = (c) => !!c && VOWEL_LETTERS.includes(c);
const SOFT = SCOPE.softVowels;
// a word stressed after its first syllable (ka-LAS, ci-TRON: words.sv.js STRESS) marks its stressed vowel in the parse
const STRESS_MARK = 'ˈ';
const bare = (g) => g.replace(STRESS_MARK, '');
const isVowelCode = (g) => isVowelSound(g.split(':')[1]) || /^o:åå?$/.test(g);
const DOUBLE_OK = new Set(SCOPE.stages.flatMap((s) => s.gpc).map((g) => g.split(':')[0]).filter((sp) => sp.length === 2 && sp[0] === sp[1]));

/** the letters of a stage as an ABC book shows them, capital and small: «S s, O o, L l, A a»; a named stage (10 on) by
 *  its name */
const stageName = (n) => {
  const st = SCOPE.stages.find((s) => s.n === n); if (!st) return '';
  const parts = st.name.split(/\s+/).filter(Boolean);
  if (!parts.every((t) => [...t].length === 1)) return st.name;
  return parts.map((t) => t.toUpperCase() + ' ' + t.toLowerCase()).join(', ');
};
/** the letters of a stage, one pair a line (the companion page stacks them); a stage of more than three letters (stage 9:
 *  c x z w q) three pairs a line, so the column stays as short as the others */
const stageLines = (n) => {
  const pairs = stageName(n).split(', ').filter(Boolean);
  if (pairs.length <= 3) return pairs;
  const out = []; for (let i = 0; i < pairs.length; i += 3) out.push(pairs.slice(i, i + 3).join(', '));
  return out;
};

/** the parse by rule: { parse } or { refuse } with the reason */
function parse(word) {
  const w = word.toLowerCase(); const stressAt = STRESS[w] || 1;
  if (/[^a-zåäö]/.test(w)) return { refuse: 'a letter outside the Swedish alphabet' };
  if (/ch/.test(w)) return { refuse: 'ch says sj (a loanword: not in the scope)' };
  if (/[ts]ion/.test(w)) return { refuse: '-tion and -sion say sj (not in the scope)' };
  if (/(aa|ee|ii|oo|uu|yy|åå|ää|öö)/.test(w)) return { refuse: 'a doubled vowel (not Swedish spelling)' };
  if (/igt$/.test(w)) return { refuse: 'the g of -igt is silent (roligt)' };
  const out = [];
  let vowelsSeen = 0;
  for (let i = 0; i < w.length;) {
    const c = w[i]; const rest = w.slice(i); const start = i === 0;
    // the sj-ljud, the tj-ljud and the j-ljud (stages 13 to 15)
    if (rest.startsWith('skj')) { out.push('skj:sj'); i += 3; continue; }
    if (rest.startsWith('stj')) { out.push('stj:sj'); i += 3; continue; }
    if (rest.startsWith('sj')) { out.push('sj:sj'); i += 2; continue; }
    if (start && rest.startsWith('sk') && SOFT.includes(w[2])) { out.push('sk:sj'); i += 2; continue; }
    if (rest.startsWith('tj')) { out.push('tj:tj'); i += 2; continue; }
    if (rest.startsWith('kj')) { out.push('kj:tj'); i += 2; continue; }
    if (start && c === 'k' && SOFT.includes(w[1])) { out.push('k:tj'); i += 1; continue; }
    if (start && /^(gj|hj|dj|lj)/.test(rest)) { out.push(rest.slice(0, 2) + ':j'); i += 2; continue; }
    if (start && c === 'g' && SOFT.includes(w[1])) { out.push('g:j'); i += 1; continue; }
    if (c === 'g' && i > 0 && 'lr'.includes(w[i - 1])) { out.push('g:j'); i += 1; continue; }
    // the ng-ljud (stage 12)
    if (rest.startsWith('ng')) { out.push('ng:ng'); i += 2; continue; }
    if (rest.startsWith('nk')) { out.push('nk:ngk'); i += 2; continue; }
    if (!start && rest.startsWith('gn')) { out.push('gn:ngn'); i += 2; continue; }
    if (rest.startsWith('ck')) { out.push('ck:k'); i += 2; continue; }
    if (!isV(c) && w[i + 1] === c) {
      if (!DOUBLE_OK.has(c + c)) return { refuse: 'the double "' + c + c + '" is not in the scope' };
      out.push(c + c + ':' + c); i += 2; continue;
    }
    if (isV(c)) {
      vowelsSeen++;
      let j = i + 1; while (j < w.length && !isV(w[j])) j++;
      const run = w.slice(i + 1, j); const atEnd = j === w.length;
      let short;
      if (vowelsSeen !== stressAt) short = true;                           // unstressed: no length contrast
      else if (run.length === 0) short = false;                            // sol-a, ko
      else if (run.length === 1) short = run === 'x' || (atEnd && (run === 'm' || run === 'j'));
      else short = true;                                                   // double, ck, ng/nk or a cluster
      out.push((vowelsSeen === stressAt && stressAt > 1 ? STRESS_MARK : '') + c + ':' + (short ? c : c + c)); i++; continue;
    }
    let code = null;
    if (c === 'c') { if (!SOFT.includes(w[i + 1])) return { refuse: 'c before a, o, u says k (not in the scope)' }; code = 'c:s'; }
    else if (c === 'x') code = 'x:ks'; else if (c === 'z') code = 'z:s'; else if (c === 'w') code = 'w:v'; else if (c === 'q') code = 'q:k';
    else if ('bdfghjklmnprstv'.includes(c)) code = c + ':' + c;
    if (!code) return { refuse: 'the letter "' + c + '" is not in the scope' };
    out.push(code); i++;
  }
  return { parse: out.join(' ') };
}

/** the stage of a parse: the latest stage among its codes, with the scope's three rules on top (a short vowel before a
 *  cluster or in an unstressed syllable counts as the vowel already taught; two consonant sounds side by side wait for
 *  the blend stage) */
function stageOfParse(p) {
  const marked = p.split(' '); const stressAt = Math.max(1, marked.filter((g) => isVowelCode(bare(g))).findIndex((g) => g.startsWith(STRESS_MARK)) + 1);
  const gs = marked.map(bare);
  let stage = 1; let vi = 0; let blend = false;
  for (let k = 0; k < gs.length; k++) {
    const g = gs[k]; const [sp, snd] = g.split(':');
    let st = codeStage.has(g) ? codeStage.get(g) : 99;
    if (isVowelCode(g)) {
      vi++;
      const twin = sp + ':' + sp + sp;
      if (snd === sp && codeStage.has(twin)) {
        let n = 0; let x = false; for (let m = k + 1; m < gs.length && !isVowelCode(gs[m]); m++) { n++; if (gs[m] === 'x:ks') x = true; }
        const dbl = k + 1 < gs.length && /^(bb|dd|ff|gg|ll|mm|nn|pp|rr|ss|tt|ck):/.test(gs[k + 1]);
        if (vi !== stressAt || (!dbl && (n >= 2 || x))) st = codeStage.get(twin);
      }
    } else if (k > 0 && !isVowelCode(gs[k - 1])) blend = true;
    if (g === 'x:ks') blend = true;
    stage = Math.max(stage, st);
  }
  if (blend) stage = Math.max(stage, BLEND_STAGE);
  return stage;
}
function buildLexicon() {
  const lex = {}; const refused = [];
  for (const word of [...WORDS, ...NAMES]) {
    const key = word.toLowerCase();
    const r = PARSES[key] ? { parse: PARSES[key] } : parse(word);
    if (r.refuse) { refused.push('"' + word + '": ' + r.refuse); continue; }
    lex[key] = Object.assign({ parse: r.parse, stage: stageOfParse(r.parse) }, NAMES.includes(word) ? { name: word } : {});
  }
  if (refused.length) throw new Error('words.sv.js holds words the scope cannot read: ' + refused.join('; '));
  return lex;
}
const tokens = (text) => text.replace(/[”“"’'!?.,:;–—…|()]/g, ' ').split(/\s+/).filter(Boolean);
const norm = (t) => t.toLowerCase();
const plain = (text) => text.replace(/\s*\|\s*/g, ' ');
const sentences = (text) => plain(text).replace(/[”“"][^”“"]*[”“"]/g, 'Q').split(/[.!?]+/).map((x) => x.trim()).filter(Boolean).length;

function refuseFirst(tok, stage, lex) {
  const w = norm(tok); const hs = heartStage.get(w); const e = lex[w];
  if (e && e.stage <= stage) return null;
  if (hs !== undefined && hs <= stage) return null;
  if (e) return '"' + tok + '" is read from stage ' + e.stage;
  if (hs !== undefined) return '"' + tok + '" is a heart word of stage ' + hs;
  return '"' + tok + '" is not in the word list';
}
// the picture readers: what a child of the level reads on sight (ordbilder); the level's stage for everything else.
// A: åk 1 before the jullov (stage 4); B: after it (stage 7); C: the spring (stage 9).
const LEVELS = {
  A: { stage: 4, words: 6, sentences: 1, sight: ['jag', 'en', 'ett', 'titta', 'här', 'är', 'det', 'och', 'min', 'mitt', 'mina', 'har', 'stor', 'stort', 'liten', 'litet'] },
  B: { stage: 7, words: 8, sentences: 1, sight: ['du', 'han', 'hon', 'vi', 'kan', 'vill', 'inte', 'också', 'ja', 'nej', 'på', 'i', 'med', 'till', 'dig', 'mig', 'vem', 'var', 'den', 'de', 'bor', 'kommer', 'alla', 'där', 'som'] },
  C: { stage: 9, words: 9, sentences: 2, sight: ['vad', 'idag', 'sedan', 'nu', 'men', 'uppe', 'nere', 'mycket', 'äter', 'dricker', 'sover', 'simmar', 'springer', 'hoppar', 'flyger', 'åker', 'gärna', 'när', 'säger', 'får', 'åt', 'sitter', 'tittar', 'finns'] },
};
const sightOf = (level) => { const out = new Set(); for (const k of Object.keys(LEVELS)) { for (const w of LEVELS[k].sight) out.add(w.toLowerCase()); if (k === level) break; } return out; };
const special = (w, b) => ((RARE.includes(w) || CARE.includes(w)) && !(b.allow || []).includes(w) ? (RARE.includes(w) ? 'a rare word' : 'a word that needs care') : null);
const TWO_FROM = 7;

function checkBook(b, lex) {
  const bad = [];
  if (!b.title || !Array.isArray(b.pages) || b.pages.length !== 3) bad.push('F4/T: a book has a title and three pages');
  if (!Array.isArray(b.talk) || b.talk.length < 2 || b.talk.length > 3 || !b.note) bad.push('a book has two or three talk questions and a teacher note');
  for (const [i, text] of (b.pages || []).entries()) if (/\|\s*\S+[.!?"”]*\s*$/.test(text) && tokens(text.split('|').pop()).length < 2) bad.push('page ' + (i + 1) + ': the last line holds one word alone');
  if (b.series === 'first') {
    if (!SCOPE.stages.some((s) => s.n === b.stage)) bad.push('no stage ' + b.stage);
    for (const [i, text] of [b.title, ...(b.pages || [])].entries()) {
      const ts = tokens(text);
      if (i > 0 && (ts.length < 2 || ts.length > 14)) bad.push('F4 page ' + i + ': ' + ts.length + ' words');
      if (i > 0 && sentences(text) > 2) bad.push('F4 page ' + i + ': ' + sentences(text) + ' sentences');
      if (i > 0 && b.stage >= TWO_FROM && sentences(text) < 2) bad.push('F4 page ' + i + ': one sentence (from stage ' + TWO_FROM + ' on a page has two)');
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
    if (!b.cover || !Array.isArray(b.pics) || b.pics.length !== 3) bad.push('T2: a picture reader has a cover picture and one picture a page');
    // the cover shows a picture that is IN the book (the early-reading reviewer, 2026-11-13)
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
function checkLexicon(lex) {
  const bad = [];
  for (const [w, e] of Object.entries(lex)) {
    const gs = e.parse.split(' ').map(bare);
    for (const g of gs) if (!codeStage.has(g)) bad.push('L2 "' + w + '": ' + g + ' is no correspondence of the scope');
    if (gs.map((g) => g.split(':')[0]).join('') !== w) bad.push('L2 "' + w + '": the parse spells "' + gs.map((g) => g.split(':')[0]).join('') + '"');
    if (!gs.some((g) => isVowelSound(g.split(':')[1]) || /^o:åå?$/.test(g))) bad.push('L3 "' + w + '": no vowel sound');
  }
  return bad;
}
function wordsOf(b, lex) {
  const seen = new Set(); const out = { decodable: [], heart: [], sight: [], picture: [], new: [] };
  const stage = b.series === 'first' ? b.stage : LEVELS[b.level].stage; const sight = b.series === 'theme' ? sightOf(b.level) : new Set();
  const nw = new Set((b.newWords || []).map((x) => x.toLowerCase()));
  for (const [i, text] of [b.title, ...b.pages].entries()) for (const t of tokens(text)) {
    const w = norm(t); if (seen.has(w)) continue; seen.add(w);
    const shown = (lex[w] && lex[w].name) || w;
    const carried = b.series === 'theme' && (i > 0 ? b.pics[i - 1].words : (b.cover.words || [])).map((x) => x.toLowerCase()).includes(w);
    if (b.series === 'first') (heartStage.has(w) && !(lex[w] && lex[w].stage <= stage) ? out.heart : out.decodable).push(shown);
    else if (nw.has(w)) out.new.push(shown); else if (carried) out.picture.push(shown); else if (sight.has(w)) out.sight.push(shown); else out.decodable.push(shown);
  }
  return out;
}
function warmUp(b, lex) {
  if (b.series !== 'first') return [];
  const inBook = new Set([b.title, ...b.pages].flatMap((t) => tokens(t).map(norm)));
  const pool = Object.keys(lex).filter((w) => lex[w].stage === b.stage && !lex[w].name && !inBook.has(w) && !RARE.includes(w) && !CARE.includes(w) && !heartStage.has(w));
  const step = Math.max(1, Math.floor(pool.length / 6));
  return pool.filter((_, i) => i % step === 0).slice(0, 6);
}
module.exports = { stageLines, SCOPE, LEVELS, buildLexicon, checkBook, checkLexicon, wordsOf, warmUp, stageName, refuseFirst, tokens, plain, heartStage, parse, stageOfParse };

if (require.main === module) {
  const arg = (k) => process.argv.includes('--' + k);
  const built = buildLexicon();
  const text = JSON.stringify(built, null, 1) + '\n';
  if (arg('write')) { fs.writeFileSync(LEX_FILE, text); console.log('lexicon: ' + Object.keys(built).length + ' words → ' + path.relative(process.cwd(), LEX_FILE)); process.exit(0); }
  let fails = 0; const fail = (m) => { fails++; console.log('FAIL  ' + m); };
  if (!fs.existsSync(LEX_FILE) || fs.readFileSync(LEX_FILE, 'utf8').replace(/\r\n/g, '\n') !== text) fail('L1 lexicon.sv.json is not what the word list writes (node scripts/readers/gate.sv.js --write)');
  const lex = fs.existsSync(LEX_FILE) ? JSON.parse(fs.readFileSync(LEX_FILE, 'utf8')) : built;
  for (const m of checkLexicon(lex)) fail(m);
  const books = require('./books.sv.js');
  const ids = new Set();
  for (const b of books) { if (ids.has(b.id)) fail(b.id + ' stands twice'); ids.add(b.id); for (const m of checkBook(b, lex)) fail(b.id + ': ' + m); }
  if (arg('list')) for (const b of books) { const w = wordsOf(b, lex); console.log('\n' + b.id + ' [' + (b.series === 'first' ? 'steg ' + b.stage + ': ' + stageName(b.stage) : 'nivå ' + b.level) + '] ' + b.title + '\n  ' + b.pages.map(plain).join(' / ') + '\n  ' + Object.entries(w).filter(([, v]) => v.length).map(([k, v]) => k + ': ' + v.join(' ')).join(' · ') + (b.series === 'first' ? '\n  warm up: ' + warmUp(b, lex).join(' ') : '')); }
  if (arg('poison')) {
    const clone = (x) => JSON.parse(JSON.stringify(x));
    const early = () => clone(books.find((b) => b.series === 'first' && b.stage <= 4));
    const late = () => clone(books.find((b) => b.series === 'first' && b.stage >= TWO_FROM));
    const theme = () => clone(books.find((b) => b.series === 'theme' && b.level === 'A'));
    const st = (word) => { const r = parse(word); return r.parse ? stageOfParse(r.parse) : 'refused'; };
    const P = [
      ['a word of a later stage (bil at an early stage)', 'F1', () => { const b = early(); b.pages[0] = 'Lisa ser bilen.'; return checkBook(b, lex); }],
      ['a heart word of a later stage (med early)', 'F1', () => { const b = early(); b.pages[1] = 'Nils ritar med Lisa.'; return checkBook(b, lex); }],
      ['a word outside the list', 'F1', () => { const b = early(); b.pages[2] = 'Lisa ser marmelad.'; return checkBook(b, lex); }],
      ['a page of fifteen words', 'F4', () => { const b = early(); b.pages[0] = 'Lisa ser solen och Nils ser solen och mormor ser solen och Sotis ser solen.'; return checkBook(b, lex); }],
      ['three sentences on a page', 'F4', () => { const b = early(); b.pages[0] = 'Lisa ler. Nils ler. Mormor ler.'; return checkBook(b, lex); }],
      ['one sentence on a page from stage 7 on', 'F4', () => { const b = late(); b.pages[0] = tokens(b.pages[0].split(/[.!?]/)[0]).join(' ') + '.'; return checkBook(b, lex); }],
      ['one word alone on the last line', 'alone', () => { const b = early(); b.pages[0] = 'Lisa matar | Sotis.'; return checkBook(b, lex); }],
      ['a cover picture the book does not show', 'cover picture is not', () => { const b = clone(books.find((x) => x.series === 'theme')); b.cover = { theme: 'animals', noun: 'whale' }; return checkBook(b, lex); }],
      ['a picture in a decodable book', 'no picture', () => { const b = early(); b.cover = { theme: 'animals', noun: 'cat', words: [] }; return checkBook(b, lex); }],
      ['a title with an untaught word', 'F1 title', () => { const b = early(); b.title = 'Sotis och katten'; return checkBook(b, lex); }],
      ['picture reader: a word nobody carries', 'T1', () => { const b = theme(); b.pages[0] = 'Titta, en elefant!'; return checkBook(b, lex); }],
      ['picture reader: the picture word is not in the text', 'T2', () => { const b = theme(); b.pages[1] = 'Titta, titta!'; return checkBook(b, lex); }],
      ['picture reader: seven words at level A', 'T3', () => { const b = theme(); b.pages[2] = 'Titta, en en en en en ' + b.pics[2].words[0] + '!'; return checkBook(b, lex); }],
      ['picture reader: four new words', 'T1', () => { const b = theme(); b.newWords = ['ett', 'två', 'tre', 'fyra']; return checkBook(b, lex); }],
      ['lexicon: a parse with a correspondence the scope lacks', 'L2', () => checkLexicon(Object.assign(clone(lex), { sol: { parse: 's:s o:uu l:l', stage: 1 } }))],
      ['lexicon: a parse that spells another word', 'L2', () => checkLexicon(Object.assign(clone(lex), { sol: { parse: 's:s a:aa l:l', stage: 1 } }))],
      ['lexicon: a word without a vowel', 'L3', () => checkLexicon(Object.assign(clone(lex), { mm: { parse: 'mm:m', stage: 11 } }))],
      // the parse refuses, or waits, by rule (each a word the scope does NOT let an early book use)
      ['parse: katt waits for stage 11 (a double consonant)', 'stage', () => (st('katt') === 11 ? ['stage'] : ['got ' + st('katt')])],
      ['parse: säck waits for stage 11 (ck)', 'stage', () => (st('säck') === 11 ? ['stage'] : ['got ' + st('säck')])],
      ['parse: rum waits for stage 10 (the short vowel before a final m)', 'stage', () => (st('rum') === 10 ? ['stage'] : ['got ' + st('rum')])],
      ['parse: Lars waits for the blend stage (stage 3, not 2)', 'stage', () => (st('Lars') === BLEND_STAGE ? ['stage'] : ['got ' + st('Lars')])],
      ['parse: sked is soft sk, stage 13', 'stage', () => (st('sked') === 13 ? ['stage'] : ['got ' + st('sked')])],
      ['parse: kyrka is soft k, stage 14', 'stage', () => (st('kyrka') === 14 ? ['stage'] : ['got ' + st('kyrka')])],
      ['parse: get is soft g, stage 15', 'stage', () => (st('get') === 15 ? ['stage'] : ['got ' + st('get')])],
      ['parse: djur is the j-ljud, stage 15', 'stage', () => (st('djur') === 15 ? ['stage'] : ['got ' + st('djur')])],
      ['parse: berg is g after r, stage 15', 'stage', () => (st('berg') === 15 ? ['stage'] : ['got ' + st('berg')])],
      ['parse: regn is the ng-ljud, stage 12', 'stage', () => (st('regn') === 12 ? ['stage'] : ['got ' + st('regn')])],
      ['parse: sjö is the sj-ljud, stage 13', 'stage', () => (st('sjö') === 13 ? ['stage'] : ['got ' + st('sjö')])],
      ['parse: hej waits for stage 10 (short e before a final j)', 'stage', () => (st('hej') === 10 ? ['stage'] : ['got ' + st('hej')])],
      ['a word that needs care where the book does not allow it', 'F5', () => { const b = clone(books.find((x) => (x.allow || []).length)); b.allow = []; return checkBook(b, lex); }],
      ['o read as å (som) waits for stage 10', 'stage', () => (stageOfParse(PARSES.som) === 10 ? ['stage'] : ['got ' + stageOfParse(PARSES.som)])],
      ['o read as å before two consonants (post) waits for stage 10', 'stage', () => (stageOfParse(PARSES.post) === 10 ? ['stage'] : ['got ' + stageOfParse(PARSES.post)])],
      ['a heart word is refused before its stage (också at stage 8)', 'heart word', () => [refuseFirst('också', 8, lex) || '']],
      ['parse: choklad is refused (ch)', 'refuse', () => (parse('choklad').refuse ? ['refuse'] : [])],
      ['parse: zoo is refused (a doubled vowel)', 'refuse', () => (parse('zoo').refuse ? ['refuse'] : [])],
      ['parse: pizza is refused (zz)', 'refuse', () => (parse('pizza').refuse ? ['refuse'] : [])],
      ['parse: cola is refused (c says k)', 'refuse', () => (parse('cola').refuse ? ['refuse'] : [])],
      ['parse: roligt is refused (silent g)', 'refuse', () => (parse('roligt').refuse ? ['refuse'] : [])],
    ];
    let caught = 0;
    for (const [name, rule, run] of P) { const got = run(); if (got.some((m) => m.includes(rule))) caught++; else fail('POISON not caught: ' + name + ' (wanted ' + rule + '; got ' + (got.join(' | ') || 'nothing') + ')'); }
    const want = (word, p, s) => () => { const r = parse(word); return r.parse === p && stageOfParse(r.parse) === s ? [] : [JSON.stringify(r) + ' stage ' + (r.parse ? stageOfParse(r.parse) : '-')]; };
    const OK = [
      ['sol: a long o before one consonant, stage 1', want('sol', 's:s o:oo l:l', 1)],
      ['häst: the short ä before st counts as the ä of stage 5; h makes it stage 6', want('häst', 'h:h ä:ä s:s t:t', 6)],
      ['skola: sk before o keeps its hard sound, stage 5', want('skola', 's:s k:k o:oo l:l a:a', 5)],
      ['kaka: k before a is hard, stage 5', want('kaka', 'k:k a:aa k:k a:a', 5)],
      ['gata: g before a is hard, stage 7', want('gata', 'g:g a:aa t:t a:a', 7)],
      ['solen: the unstressed e counts at stage 3', want('solen', 's:s o:oo l:l e:e n:n', 3)],
      ['stol: a blend at the blend stage', want('stol', 's:s t:t o:oo l:l', 3)],
      ['sax: a before x counts as the a of stage 1; x makes it stage 9', want('sax', 's:s a:a x:ks', 9)],
      ['katt: the parse spells the double', want('katt', 'k:k a:a tt:t', 11)],
      ['gräver: g before r is hard (stage 7)', want('gräver', 'g:g r:r ä:ää v:v e:e r:r', 7)],
      ['kanin: stressed on its second vowel, the first a unstressed (stage 5)', want('kanin', 'k:k a:a n:n ˈi:ii n:n', 5)],
      ['och: a heart word is read whole from its stage (stage 1)', () => (refuseFirst('och', 1, lex) ? ['refused'] : [])],
      ['är: a heart word that becomes readable counts as read from stage 5', () => (lex['är'] && lex['är'].stage === 5 && !refuseFirst('är', 2, lex) ? [] : ['är ' + JSON.stringify(lex['är'])])],
      ['every real book passes (the books that pass F1-F5 and T1-T3)', () => books.flatMap((b) => checkBook(b, lex))],
    ];
    for (const [name, run] of OK) { const got = run(); if (got.length) fail('POISON (must pass) refused: ' + name + ' (' + got.join(' | ') + ')'); else caught++; }
    console.log(caught + ' of ' + (P.length + OK.length) + ' poisons caught (' + OK.length + ' of them must pass)');
  }
  console.log(fails ? fails + ' problem(s)' : 'readers sv: ' + Object.keys(lex).length + ' words, ' + books.length + ' books (' + books.filter((b) => b.series === 'first').length + ' decodable, ' + books.filter((b) => b.series === 'theme').length + ' picture readers); all gates pass');
  process.exit(fails ? 1 : 0);
}
