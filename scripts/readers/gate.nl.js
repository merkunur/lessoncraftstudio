#!/usr/bin/env node
/**
 * The decodability gate of the DUTCH readers, leesboekjes (Daily Teaching System, Part 8.4). Same interface as gate.js
 * (English), gate.de.js and gate.sv.js, so the book engine (types/_shared/reader-book.js) takes the gate of the book's language.
 *
 *   node scripts/readers/gate.nl.js            checks the word list, its parses and every book
 *   node scripts/readers/gate.nl.js --write    writes scripts/readers/lexicon.nl.json from words.nl.js (then read it)
 *   node scripts/readers/gate.nl.js --poison   proves each rule in both directions: a book or word made wrong on purpose must
 *                                              fail, and a word read right must pass
 *   node scripts/readers/gate.nl.js --list     prints every book with its words by kind (for the reviewer)
 *
 * Dutch is read BY RULE (scope.nl.js). A word is cut into the scope's spellings, the longest first (aai before aa, sch
 * before s, ieuw before ie), and its stage is the latest stage its parse needs. The word list (words.nl.js) says which words
 * may stand in a book (a reviewer reads each once, with its parse); no word gets its stage from the list. Two things a
 * spelling does not show stand in words.nl.js: where a compound is joined (JOIN: zak|doek) and which words are not
 * stressed on the first lettergreep (STRESS: be-gin, ko-nijn). PARSES holds the few words no rule reads.
 *
 * The rules of the parse:
 *   Vowels. aa, ee, oo, uu, ie, oe, eu, ui, ou, au, ij, ei are one letter each. A single vowel letter is SHORT before a
 *     consonant that closes the lettergreep (kat, bak-ker, win-ter, and before ch, ng, nk: la-chen, zin-gen) and LONG at the
 *     end of an open lettergreep (wa-ter, bo-men, zo, ja): stage 16. An open i says ie (ki-lo): a leenwoord, stage 18.
 *     A single e in an unstressed lettergreep, or at the end of a word, is the doffe e (moe-der, klei-ne, de): stage 15.
 *   ee, oo, eu before r are read with it: eer, oor, eur, stage 13. aai, ooi, oei: 13; eeuw, ieuw, uw, auw, ouw: 14.
 *   Consonants. d at the end of a word (also before s, t or je) says t, dt too; b at the end (also before s, t) says p: stage
 *     12. A doubled consonant closes the first lettergreep: 15. sch at the start: 11; ng, nk: 11; ch: 12.
 *   Side by side: two consonant sounds in one lettergreep from stage 10, three from 11 (ng, nk, sch, ch count as one).
 *   Two lettergrepen: never before stage 15. be-, ge-, ver- (when unstressed), -je, -ig, -lijk: stage 17.
 *   Stage 18: c, x, y, q, th, -tie, ch at the start (chips), ’s after a long vowel (auto’s).
 *   Refused: -isch, ch before s, a trema or accent, two vowels that do not form a lettercombinatie (cacao), v or z at the
 *     end, a letter outside a-z. Such a word may still be a sight word of a picture reader.
 *
 * Rules, leesboekjes (decodable, a book of stage N):
 *   F1  every word is in the list with its stage at most N, or a globaalwoord (scope `heart`) of a stage at most N
 *   F2  a word outside the list is refused
 *   F4  a title and three pages; a page has one or two sentences and 2 to 14 words; from stage 8 on every page has two
 *       sentences; the title obeys F1 too
 *   F5  a rare word or a word that needs care (words.nl.js RARE, CARE) stands only where the book allows it
 *   F7  at most four printed lines a page (five from niveau F) of at most 22 characters
 *   F8  before stage 10, and at niveau A, a page prints no capital, and the book says how its cover prints the title without
 *       one (`coverLines`); from stage 10, and at niveau B, every sentence starts with a capital and a name keeps its own
 *   F9  every sentence starts on a new line (leesboekjes, and picture readers to niveau E)
 *   F10 a word with schr- only when the note says that the ch is hardly heard; W1 `warm`: the six warm-up words a book names itself
 * Rules, leesboekjes met plaatjes (picture readers, niveau A to I in LEVELS): T1 to T4 as in gate.de.js; S1 a sight word stands in
 *   one level only.
 * Rules of the word list: L1 lexicon.nl.json is what the list writes; L2 every code is in the scope and the parse spells the
 *   word; L3 every word has a vowel sound; L4 no word twice, and JOIN, STRESS, PARSES name only words of the list.
 * In a page's text " | " marks the line break on the printed page.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const SCOPE = require('./scope.nl.js');
const { WORDS, NAMES, JOIN, STRESS, PARSES, RARE, CARE, WARM, FIRST } = require('./words.nl.js');
const LEX_FILE = path.join(__dirname, 'lexicon.nl.json');

const codeStage = new Map();
for (const s of SCOPE.stages) for (const g of s.gpc) if (!codeStage.has(g)) codeStage.set(g, s.n);
codeStage.set('’s:s', 18);
const stageWith = (k) => SCOPE.stages.find((s) => s[k]).n;
const BLEND = stageWith('blends'), THREE = stageWith('threes'), CAPITALS = stageWith('capitals'), SYLL = stageWith('syllables');
const heartStage = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) heartStage.set(h.toLowerCase(), s.n);
const NEVER_BY_RULE = ['een', 'het'];   // a doffe e the spelling hides: globaalwoorden for good
const isVowel = (snd) => SCOPE.vowels.includes(snd);

/** the letters of a stage as groep 3 sees them (small letters only); a stage of a kind of word by its name */
const stageOfN = (n) => SCOPE.stages.find((s) => s.n === n) || { name: '', n };
const stageName = (n) => { const s = stageOfN(n); return s.phrase ? s.name : s.name.split(' ').join(', '); };
/** the same on the companion page: two letters a line (three lettercombinaties of stages 13, 14 and 17, 18) */
const stageLines = (n) => {
  const s = stageOfN(n); if (s.phrase) return ['woorden als', s.name];
  const xs = s.name.split(' '); const per = xs.length > 4 ? 3 : 2; const out = [];
  for (let i = 0; i < xs.length; i += per) out.push(xs.slice(i, i + per).join(', '));
  return out;
};

// the spellings of more than one letter, longest first
const VOWELS_MULTI = ['eeuw', 'ieuw', 'aai', 'ooi', 'oei', 'auw', 'ouw', 'aa', 'ee', 'oo', 'uu', 'ie', 'oe', 'eu', 'ui', 'ou', 'au', 'ij', 'ei'];
const VSOUND = { auw: 'ou', ouw: 'ou', au: 'ou', ij: 'ei' };
const V1 = 'aeiou';

/** one part of a word (a whole word, or one side of a compound's seam) in its spellings: [{ sp, snd, v }] or { refuse } */
function cut(p, stressAt) {
  const out = []; const put = (sp, snd, v) => out.push({ sp, snd, v: !!v });
  const vowelsSoFar = () => out.filter((x) => x.v).length;
  let i = 0;
  // an unstressed be-, ge-, ver-
  if (stressAt === 2) { const m = /^(ver|be|ge)(?=.)/.exec(p); if (m) { put(m[1], { ver: 'vqr', be: 'bq', ge: 'gq' }[m[1]], true); i = m[1].length; } }
  while (i < p.length) {
    const r = p.slice(i); const c = p[i]; const next = p[i + 1];
    if (/^je(s)?$/.test(r) && out.length && !out[out.length - 1].v) { put('je', 'jq', true); i += 2; continue; }
    if (/^ig(e|er|en|s)?$/.test(r) && vowelsSoFar()) { put('ig', 'qg', true); i += 2; continue; }
    if (/^lijk(e|er|en|s)?$/.test(r) && vowelsSoFar()) { put('lijk', 'lqk', true); i += 4; continue; }
    if (/^tie(s)?$/.test(r) && vowelsSoFar()) { put('tie', 'tsie', true); i += 3; continue; }
    if (r.startsWith('uw')) { put('uw', 'uuw', true); i += 2; continue; }
    const m = VOWELS_MULTI.find((x) => r.startsWith(x));
    if (m) {
      if ((m === 'ee' || m === 'oo' || m === 'eu') && r[2] === 'r') { put(m + 'r', { ee: 'eer', oo: 'oor', eu: 'eur' }[m], true); i += 3; continue; }
      put(m, VSOUND[m] || m, true); i += m.length; continue;
    }
    if (r.startsWith('sch')) { if (i !== 0) return { refuse: '-sch- inside a word (logisch; a compound needs its seam in JOIN)' }; put('sch', 'sch'); i += 3; continue; }
    if (r.startsWith('ch')) { if (r[2] === 's') return { refuse: 'chs' }; put('ch', i === 0 ? 'sj' : 'g'); i += 2; continue; }
    if (r.startsWith('ng')) { put('ng', 'ng'); i += 2; continue; }
    if (r.startsWith('nk')) { put('nk', 'nk'); i += 2; continue; }
    if (r.startsWith('th')) { put('th', 't'); i += 2; continue; }
    if (r.startsWith('qu')) { put('qu', 'kw'); i += 2; continue; }
    if (r === 'dt') { put('dt', 't'); i += 2; continue; }
    if (V1.includes(c)) {
      if (next && V1.includes(next)) return { refuse: 'two vowels that form no lettercombinatie (' + c + next + ')' };
      put(c, null, true); i++; continue;
    }
    if (c === 'c') { put('c', next && 'eiy'.includes(next) ? 's' : 'k'); i++; continue; }
    if (c === 'x') { put('x', 'ks'); i++; continue; }
    if (c === 'y') { const front = i === 0 && next && V1.includes(next); if (front) put('y', 'j'); else put('y', !next || (V1 + 'y').includes(p[i + 2] || '-') ? 'ie' : 'i', true); i++; continue; }
    if (!'bdfghjklmnprstvwz'.includes(c)) return { refuse: 'the letter "' + c + '" is not in the scope' };
    if (next === c) { if (!codeStage.has(c + c + ':' + c)) return { refuse: 'the double "' + c + c + '" is not in the scope' }; put(c + c, c); i += 2; continue; }
    if ('vz'.includes(c) && !next) return { refuse: 'no Dutch word ends in ' + c };
    if (c === 'd' && /^d(s|t|jes?)?$/.test(r)) { put('d', 't'); i++; continue; }
    if (c === 'b' && /^b(s|t)?$/.test(r)) { put('b', 'p'); i++; continue; }
    put(c, c); i++;
  }
  // the single vowel letters: short, long or doffe e
  let k = 0;
  for (let n = 0; n < out.length; n++) {
    const x = out[n]; if (!x.v) continue; k++;
    if (x.snd !== null) continue;
    let j = n + 1; while (j < out.length && !out[j].v) j++;
    const cons = out.slice(n + 1, j); const atEnd = j === out.length;
    const closed = cons.length >= 2 || (cons.length === 1 && (atEnd || cons[0].sp.length > 1 || cons[0].sp === 'x'));
    if (x.sp === 'e' && ((atEnd && !cons.length) || k !== stressAt)) x.snd = 'q';
    else if (closed) x.snd = x.sp;
    else x.snd = { a: 'aa', e: 'ee', i: 'ie', o: 'oo', u: 'uu' }[x.sp];
  }
  return out;
}
/** the parse by rule: { parse } or { refuse }; the parts of a compound are joined with " + " */
function parse(word) {
  const w = word.toLowerCase(); const seams = (JOIN[w] || w).split('|'); const parts = [];
  if (seams.join('') !== w) return { refuse: 'JOIN spells another word: ' + JOIN[w] };
  for (const [k, p0] of seams.entries()) {
    const s = /’s$/.test(p0); const p = s ? p0.slice(0, -2) : p0;
    const got = cut(p, k === 0 ? STRESS[w] || 1 : 1);
    if (got.refuse) return got;
    if (s) got.push({ sp: '’s', snd: 's' });
    parts.push(got.map((x) => x.sp + ':' + x.snd).join(' '));
  }
  return { parse: parts.join(' + ') };
}
const codesOf = (p) => p.split(' ').filter((g) => g !== '+');
/** the stage of a parse: the latest stage among its codes, and the rules for consonants side by side and lettergrepen */
function stageOfParse(p) {
  const gs = codesOf(p); let stage = 1;
  for (const g of gs) stage = Math.max(stage, codeStage.get(g) || 99);
  const syllables = gs.filter((g) => isVowel(g.split(':')[1])).length;
  if (syllables > 1) return Math.max(stage, SYLL);
  let run = 0; let most = 0;
  for (const g of gs) { if (isVowel(g.split(':')[1])) { run = /^(eer|oor|eur):/.test(g) ? 1 : 0; } else run++; most = Math.max(most, run); }
  return Math.max(stage, most >= 3 ? THREE : most === 2 ? BLEND : 1);
}
function buildLexicon(own = { WORDS, NAMES, PARSES }) {
  const lex = {}; const refused = [];
  for (const word of [...own.WORDS, ...own.NAMES]) {
    const key = word.toLowerCase();
    const r = own.PARSES[key] ? { parse: own.PARSES[key] } : parse(word);
    if (r.refuse) { refused.push('"' + word + '": ' + r.refuse); continue; }
    lex[key] = Object.assign({ parse: r.parse, stage: stageOfParse(r.parse) }, own.NAMES.includes(word) ? { name: word } : {});
  }
  if (refused.length) throw new Error('words.nl.js holds words the scope cannot read: ' + refused.join('; '));
  return lex;
}
/** THE FIRST 60 BOOKS ARE LIVE: their pages (warm-up, words to read, globaalwoorden, a word with or without a capital) and their rules
 *  come from the lists of words.nl.js alone. A word, a name or a rare word of a part (parts/words.nl.<batch>.js) never reaches them. */
const FIRST_LEX = buildLexicon(FIRST);
const FIRST_IDS = new Set(require('./books.nl.js').FIRST_IDS);
const isFirst = (b) => FIRST_IDS.has(b.id);
const tokens = (text) => text.replace(/[“”"!?.,:;–—…|()]/g, ' ').split(/\s+/).filter(Boolean);
const norm = (t) => t.toLowerCase();
const plain = (text) => text.replace(/\s*\|\s*/g, ' ');
// direct speech counts as one word Q; where it ends with . ! or ? and the sentence does not go on in lower case after it, it ends the sentence
const sentenceList = (text) => plain(text).replace(/“([^”]*)”(\s+\p{Ll})?/gu, (m, inner, on) => (on ? 'Q' + on : /[.!?]\s*$/.test(inner) ? 'Q.' : 'Q')).split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter(Boolean);
const sentences = (text) => sentenceList(text).length;

function refuseFirst(tok, stage, lex) {
  const w = norm(tok); const hs = heartStage.get(w); const e = lex[w];
  if (e && e.stage <= stage) return null;
  if (hs !== undefined && hs <= stage) return null;
  if (e) return '"' + tok + '" is read from stage ' + e.stage;
  if (hs !== undefined) return '"' + tok + '" is a globaalwoord of stage ' + hs;
  return '"' + tok + '" is not in the word list';
}
/** The picture readers (leesboekjes met plaatjes), by niveau. `stage`: the stap the level rests on; `words`, `sentences`: what a
 *  page holds at most; `sight`: the words a child of the level reads at a glance (it reads those of every level before it
 *  too); `grades`; `pages`: G to I are a booklet of two sheets (cover and seven pages); `lines`: F to I five.
 *  A: groep 3 before Sinterklaas; B: January, all letters known; C: spring; D, E: the end of groep 3; F: groep 3-4; G, H: groep 4;
 *  I: groep 4-5. MEASURED (measure.js, 2026-12-21): Dutch carries about 4 words on a line of 22 characters. With every sentence on
 *  a new line four lines hold the 10 words of D and the 12 of E; from F on a sentence may start inside a line, and five lines
 *  hold 14 to 18 words with a picture of 140 px or more (19 words often need six lines: too many). */
const LEVELS = {
  A: { stage: 5, words: 6, sentences: 1, grades: [1, 1], sight: ['ik', 'zie', 'een', 'de', 'het', 'is', 'in', 'op', 'dit', 'dat', 'hier', 'daar', 'mijn', 'en', 'ook', 'kijk', 'heb', 'groot', 'klein'] },
  B: { stage: 10, words: 8, sentences: 1, grades: [1, 1], sight: ['je', 'jij', 'hij', 'zij', 'ze', 'wij', 'we', 'zijn', 'heeft', 'niet', 'ja', 'nee', 'met', 'naar', 'wie', 'waar', 'kan', 'wil', 'gaat', 'mag', 'zo', 'nu', 'voor'] },
  C: { stage: 11, words: 10, sentences: 2, grades: [1, 1], sight: ['wat', 'eet', 'drinkt', 'slaapt', 'woont', 'speelt', 'vliegt', 'zwemt', 'graag', 'veel', 'altijd', 'vandaag', 'buiten', 'samen', 'onder', 'boven', 'over', 'goed', 'komt', 'zegt', 'staat', 'door', 'heel'] },
  D: { stage: 13, words: 10, sentences: 2, grades: [1, 1], sight: ['maken', 'lopen', 'spelen', 'kijken', 'eten', 'slapen', 'kleine', 'grote', 'lekker', 'mooie', 'onze', 'alle', 'allemaal', 'nieuwe', 'thuis', 'water', 'moeder', 'vader', 'mama', 'papa', 'weet'] },
  E: { stage: 15, words: 12, sentences: 2, grades: [1, 1], sight: ['vogel', 'vogels', 'kinderen', 'morgen', 'avond', 'beter', 'eerste', 'even', 'later', 'jaar', 'leven', 'vroeg', 'terug', 'straks', 'bijna', 'genoeg'] },
  F: { stage: 16, words: 14, sentences: 3, lines: 5, grades: [1, 2], sight: ['begin', 'gebruikt', 'verhaal', 'verjaardag', 'meisje', 'beetje', 'eigenlijk', 'moeilijk', 'makkelijk', 'nodig', 'jarig', 'iedereen', 'natuurlijk', 'thee', 'auto'] },
  G: { stage: 17, words: 16, sentences: 3, lines: 5, pages: 7, grades: [2, 2], sight: ['baby', 'pony', 'taxi', 'circus', 'computer', 'cadeau', 'bureau', 'school', 'politie', 'station', 'giraf', 'garage', 'machine', 'chocolade'] },
  H: { stage: 18, words: 17, sentences: 4, lines: 5, pages: 7, grades: [2, 2], sight: ['museum', 'theater', 'dinosaurus', 'krokodil', 'restaurant', 'chauffeur', 'horloge', 'etage', 'crèche', 'niveau', 'plateau', 'journaal'] },
  I: { stage: 18, words: 18, sentences: 4, lines: 5, pages: 7, grades: [2, 3], sight: ['ingenieur', 'orkest', 'ritme', 'planeet', 'atmosfeer', 'experiment', 'archeoloog', 'medaille', 'enthousiast', 'historisch', 'fossiel', 'energie'] },
};
const MAX_LINE = 22; const MAX_LINES = 4; const PAGE_H = 353; const PIC_MIN = 140;
const linesOfPage = (text) => text.split('|').map((x) => x.trim());
const lineFit = (text, where, maxLines) => { const ls = linesOfPage(text); const bad = []; if (ls.length > maxLines) bad.push('F7 ' + where + ': ' + ls.length + ' lines (' + maxLines + ' at most)'); for (const l of ls) if ([...l].length > MAX_LINE) bad.push('F7 ' + where + ': the line "' + l + '" holds ' + [...l].length + ' characters (' + MAX_LINE + ' at most)'); return bad; };
const pagePic = (text) => { const ls = linesOfPage(text); const longest = Math.max(...ls.map((l) => [...l].length)); const size = Math.max(22, Math.min(30, Math.floor(296 / (longest * 0.6)))); return Math.min(PAGE_H - 62 - Math.ceil(ls.length * size * 1.3), 290); };
const sightOf = (level) => { const out = new Set(); for (const k of Object.keys(LEVELS)) { for (const w of LEVELS[k].sight) out.add(w.toLowerCase()); if (k === level) break; } return out; };
const special = (w, b) => { const L = isFirst(b) ? FIRST : { RARE, CARE }; return (L.RARE.includes(w) || L.CARE.includes(w)) && !(b.allow || []).includes(w) ? (L.RARE.includes(w) ? 'a rare word' : 'a word that needs care') : null; };
const TWO_FROM = 8;
/** does a book print hoofdletters? */
const withCapitals = (b) => (b.series === 'first' ? b.stage >= CAPITALS : b.level !== 'A');

function checkPrint(b, lex) {
  const bad = []; const caps = withCapitals(b);
  if (!caps && (!b.coverLines || /\p{Lu}/u.test(b.coverLines) || norm(plain(b.coverLines)) !== norm(b.title))) bad.push('F8 title: the cover prints it without a capital (coverLines: "' + norm(b.title) + '")');
  for (const [i, text] of (b.pages || []).entries()) {
    const where = 'page ' + (i + 1);
    if (!caps && /\p{Lu}/u.test(text)) bad.push('F8 ' + where + ': a capital (hoofdletters come with stage ' + CAPITALS + ' and niveau B)');
    if (caps) {
      for (const s of plain(text).split(/(?<=[.!?])\s+(?!\p{Ll})|(?<=[.!?]”)\s+(?!\p{Ll})/u)) if (!/^“?\p{Lu}/u.test(s.trim())) bad.push('F8 ' + where + ': the sentence "' + s.trim() + '" starts without a capital');
      for (const t of tokens(text)) if (lex[norm(t)] && lex[norm(t)].name && !/^\p{Lu}/u.test(t)) bad.push('F8 ' + where + ': the name "' + t + '" without its capital');
    }
    if (b.series === 'first' || 'ABCDE'.includes(b.level)) for (const l of linesOfPage(text)) if (/[.!?]”?\s+(?!\p{Ll})\S/u.test(l) || (!caps && /[.!?]\s+\S/.test(l))) bad.push('F9 ' + where + ': a sentence starts inside the line "' + l + '"');
  }
  return bad;
}
function checkBook(b, lex) {
  const bad = [];
  if (isFirst(b)) lex = FIRST_LEX;
  const LV = b.series === 'theme' ? LEVELS[b.level] : null; const nPages = (LV && LV.pages) || 3;
  if (!b.title || !Array.isArray(b.pages) || b.pages.length !== nPages) bad.push('F4/T: a book has a title and ' + nPages + ' pages');
  if (!Array.isArray(b.talk) || b.talk.length < 2 || b.talk.length > 3 || !b.note) bad.push('a book has two or three talk questions and a teacher note');
  for (const [i, text] of (b.pages || []).entries()) {
    bad.push(...lineFit(text, 'page ' + (i + 1), (LV && LV.lines) || MAX_LINES));
    if (/\|\s*\S+\s*$/.test(text) && tokens(text.split('|').pop()).length < 2) bad.push('page ' + (i + 1) + ': the last line holds one word alone');
    if (LV && (LV.pages || linesOfPage(text).length > MAX_LINES)) { const px = pagePic(text); if (px < PIC_MIN) bad.push('T4 page ' + (i + 1) + ': the text leaves the picture ' + px + ' px (' + PIC_MIN + ' at least)'); }
  }
  bad.push(...checkPrint(b, lex));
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
    if ([b.title, ...(b.pages || [])].flatMap(tokens).some((t) => /^schr/i.test(t)) && !/schr/.test(b.note || '')) bad.push('F10: a word with schr- and a note that does not say how it sounds (“schr” … je hoort de ch bijna niet)');
    if (b.warm) {
      const inBook = new Set([b.title, ...(b.pages || [])].flatMap(tokens).map(norm));
      if (b.warm.length !== 6 || new Set(b.warm).size !== 6) bad.push('W1 warm: six different words');
      for (const w of b.warm) if (!lex[w] || lex[w].stage !== b.stage || lex[w].name || inBook.has(w) || heartStage.has(w) || /^schr/.test(w) || special(w, {})) bad.push('W1 warm: "' + w + '" (a word of the list, read from stage ' + b.stage + ', not in the book, no name, no globaalwoord, no schr-)');
    }
  } else if (b.series === 'theme') {
    const L = LEVELS[b.level];
    if (!L) { bad.push('no level ' + b.level); return bad; }
    const sight = sightOf(b.level); const nw = new Set((b.newWords || []).map((x) => x.toLowerCase()));
    if (nw.size > 3) bad.push('T1: ' + nw.size + ' new words (three at most)');
    if (!b.cover || !Array.isArray(b.pics) || b.pics.length !== nPages) bad.push('T2: a picture reader has a cover picture and one picture a page');
    // the cover shows a picture of the book, or the one the title names and the book looks for (a new word of the book)
    else if (!b.pics.some((p) => p.theme === b.cover.theme && p.noun === b.cover.noun) &&
      !(b.cover.words || []).some((w) => (b.newWords || []).map(norm).includes(norm(w)) && tokens(b.title).map(norm).includes(norm(w)))) bad.push('T2: the cover picture is not one of the pictures of the book, nor a new word of its title');
    const usedNew = new Set();
    for (const [i, text] of [b.title, ...(b.pages || [])].entries()) {
      const ts = tokens(text);
      const carried = new Set((i > 0 && b.pics && b.pics[i - 1] ? b.pics[i - 1].words : (b.cover && b.cover.words) || []).map((x) => x.toLowerCase()));
      if (i > 0) {
        if (ts.length > L.words) bad.push('T3 page ' + i + ': ' + ts.length + ' words (niveau ' + b.level + ': ' + L.words + ' at most)');
        if (sentences(text) > L.sentences) bad.push('T3 page ' + i + ': ' + sentences(text) + ' sentences');
        if (b.pics && b.pics[i - 1] && !b.pics[i - 1].words.some((w) => ts.map(norm).includes(w.toLowerCase()))) bad.push('T2 page ' + i + ': the word of its picture (' + b.pics[i - 1].words.join(', ') + ') is not in the text');
      }
      for (const t of ts) {
        const w = norm(t);
        if (sight.has(w) || carried.has(w)) continue;
        if (nw.has(w)) { usedNew.add(w); continue; }
        if (!refuseFirst(t, L.stage, lex)) continue;
        bad.push('T1 ' + (i ? 'page ' + i : 'title') + ': "' + t + '" is no sight word of niveau ' + b.level + ', not readable by stage ' + L.stage + ', not shown by the picture and no new word');
      }
    }
    for (const w of nw) if (!usedNew.has(w)) bad.push('T1: the new word "' + w + '" stands nowhere in the book');
  } else bad.push('series ' + b.series);
  return bad;
}
function checkLexicon(lex) {
  const bad = [];
  for (const [w, e] of Object.entries(lex)) {
    const gs = codesOf(e.parse);
    for (const g of gs) if (!codeStage.has(g)) bad.push('L2 "' + w + '": ' + g + ' is no correspondence of the scope');
    if (gs.map((g) => g.split(':')[0]).join('') !== w) bad.push('L2 "' + w + '": the parse spells "' + gs.map((g) => g.split(':')[0]).join('') + '"');
    if (!gs.some((g) => isVowel(g.split(':')[1]))) bad.push('L3 "' + w + '": no vowel sound');
  }
  return bad;
}
function checkLists() {
  const bad = []; const all = [...WORDS, ...NAMES].map(norm); const set = new Set();
  for (const w of all) { if (set.has(w)) bad.push('L4 "' + w + '" stands twice'); set.add(w); }
  for (const [k, o] of Object.entries({ JOIN, STRESS, PARSES })) for (const w of Object.keys(o)) if (!set.has(w)) bad.push('L4 ' + k + ' names "' + w + '", which is not in the list');
  const seen = new Map(); for (const [k, L] of Object.entries(LEVELS)) for (const w of L.sight) { if (seen.has(w)) bad.push('S1 "' + w + '" is a sight word of niveau ' + seen.get(w) + ' and ' + k); seen.set(w, k); }
  return bad;
}
/** a globaalwoord the child can read by rule at the book's stage counts as a word to read ("de" from 15, "ziet" from 5) */
const readableByRule = (w, stage) => { if (NEVER_BY_RULE.includes(w)) return false; const r = parse(w); return !!r.parse && stageOfParse(r.parse) <= stage; };
const isHeartIn = (w, stage, lex) => heartStage.has(w) && !(lex[w] && lex[w].stage <= stage) && !readableByRule(w, stage);
function wordsOf(b, lex) {
  if (isFirst(b)) lex = FIRST_LEX;
  const seen = new Set(); const out = { decodable: [], heart: [], sight: [], picture: [], new: [] };
  const stage = b.series === 'first' ? b.stage : LEVELS[b.level].stage; const sight = b.series === 'theme' ? sightOf(b.level) : new Set();
  const nw = new Set((b.newWords || []).map((x) => x.toLowerCase())); const caps = withCapitals(b);
  for (const [i, text] of [b.title, ...b.pages].entries()) for (const t of tokens(text)) {
    const w = norm(t); if (seen.has(w)) continue; seen.add(w);
    const shown = (caps && lex[w] && lex[w].name) || w;
    const carried = b.series === 'theme' && (i > 0 ? b.pics[i - 1].words : (b.cover.words || [])).map((x) => x.toLowerCase()).includes(w);
    if (b.series === 'first') (isHeartIn(w, stage, lex) ? out.heart : out.decodable).push(shown);
    else if (nw.has(w)) out.new.push(shown); else if (carried || b.pics.some((p) => p.words.map(norm).includes(w))) out.picture.push(shown); else if (sight.has(w)) out.sight.push(shown); else out.decodable.push(shown);
  }
  return out;
}
/** six words of the book's stage that are not in the book; the letters of the stage take turns, so that each is practised */
function warmUp(b) {
  if (b.series !== 'first') return [];
  if (b.warm) return b.warm;   // a later book may name its own six (rule W1)
  const lex = FIRST_LEX;
  const inBook = new Set([b.title, ...b.pages].flatMap((t) => tokens(t).map(norm)));
  const pool = WARM.filter((w) => lex[w].stage === b.stage && !inBook.has(w) && !/^schr/.test(w) && !FIRST.RARE.includes(w) && !FIRST.CARE.includes(w) && !heartStage.has(w));   // never a word of a later batch: a published page keeps its warm-up
  const own = (stageOfN(b.stage).gpc || []); const groups = own.length ? own.map((g) => pool.filter((w) => codesOf(lex[w].parse).includes(g))) : [pool];
  // where the book stands among the books of its stage moves the choice, so that two books of a stage warm up with other words
  let h = 0; for (const c of b.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const out = []; for (let turn = 0; out.length < 6 && turn < 60; turn++) {
    const g = groups[turn % groups.length].filter((w) => !out.includes(w)); const from = g.length ? g : turn >= groups.length ? pool.filter((w) => !out.includes(w)) : [];
    if (from.length) out.push(from[(h + turn * 7) % from.length]);
  }
  return out;
}
module.exports = { stageLines, SCOPE, LEVELS, buildLexicon, checkBook, checkLexicon, wordsOf, warmUp, stageName, refuseFirst, tokens, plain, heartStage, parse, stageOfParse, isHeartIn, withCapitals };

if (require.main === module) {
  const arg = (k) => process.argv.includes('--' + k);
  const built = buildLexicon();
  const text = JSON.stringify(built, null, 1) + '\n';
  if (arg('write')) { fs.writeFileSync(LEX_FILE, text); console.log('lexicon: ' + Object.keys(built).length + ' words → ' + path.relative(process.cwd(), LEX_FILE)); process.exit(0); }
  let fails = 0; const fail = (m) => { fails++; console.log('FAIL  ' + m); };
  if (!fs.existsSync(LEX_FILE) || fs.readFileSync(LEX_FILE, 'utf8').replace(/\r\n/g, '\n') !== text) fail('L1 lexicon.nl.json is not what the word list writes (node scripts/readers/gate.nl.js --write)');
  const lex = fs.existsSync(LEX_FILE) ? JSON.parse(fs.readFileSync(LEX_FILE, 'utf8')) : built;
  for (const m of [...checkLexicon(lex), ...checkLists()]) fail(m);
  const books = require('./books.nl.js');
  const ids = new Set();
  for (const b of books) {
    if (ids.has(b.id)) fail(b.id + ' stands twice'); ids.add(b.id);
    for (const m of checkBook(b, lex)) fail(b.id + ': ' + m);
    if (b.series === 'first' && warmUp(b, lex).length < 4) fail(b.id + ': only ' + warmUp(b, lex).length + ' warm-up words');
  }
  if (arg('list')) for (const b of books) { const w = wordsOf(b, lex); console.log('\n' + b.id + ' [' + (b.series === 'first' ? 'stap ' + b.stage + ': ' + stageName(b.stage) : 'niveau ' + b.level) + '] ' + b.title + '\n  ' + b.pages.map(plain).join(' / ') + '\n  ' + Object.entries(w).filter(([, v]) => v.length).map(([k, v]) => k + ': ' + v.join(' ')).join(' · ') + (b.series === 'first' ? '\n  warm up: ' + warmUp(b, lex).join(' ') : '')); }
  if (arg('poison')) {
    const clone = (x) => JSON.parse(JSON.stringify(x));
    const early = () => clone(books.find((b) => b.series === 'first' && b.stage === 4));
    const late = () => clone(books.find((b) => b.series === 'first' && b.stage >= CAPITALS));
    const theme = () => clone(books.find((b) => b.series === 'theme' && b.level === 'A'));
    const themeB = () => clone(books.find((b) => b.series === 'theme' && b.level === 'B'));
    const laterOf = () => { const b = clone(books.find((x) => x.series === 'first' && x.stage === 11)); b.id = 'later'; return b; };
    const st = (word) => { const r = parse(word); return r.parse ? stageOfParse(r.parse) : 'refused'; };
    const waits = (word, n) => ['parse: ' + word + ' waits for stage ' + n, 'stage', () => (st(word) === n ? ['stage'] : ['got ' + st(word)])];
    const refused = (word, why) => ['parse: ' + word + ' is refused (' + why + ')', 'refuse', () => (parse(word).refuse ? ['refuse'] : ['got ' + JSON.stringify(parse(word))])];
    const P = [
      ['a word of a later stage (huis at stage 4)', 'F1', () => { const b = early(); b.pages[0] = 'bas is in het huis.'; return checkBook(b, lex); }],
      ['a globaalwoord of a later stage (zegt at stage 3)', 'globaalwoord', () => [refuseFirst('zegt', 3, lex) || '']],
      ['a word outside the list', 'not in the word list', () => { const b = early(); b.pages[1] = 'bas ziet een marsepein.'; return checkBook(b, lex); }],
      ['a title with an untaught word', 'F1 title', () => { const b = early(); b.title = 'De giraf'; b.coverLines = 'de giraf'; return checkBook(b, lex); }],
      ['a page of fifteen words', 'F4', () => { const b = late(); b.pages[0] = 'Bas is in de bus en de poes is | in de bus en de kip ook.'; return checkBook(b, lex); }],
      ['three sentences on a page', 'F4', () => { const b = late(); b.pages[0] = 'Bas kijkt. | Roos kijkt. | Sem kijkt.'; return checkBook(b, lex); }],
      ['one sentence on a page from stage 8 on', 'F4', () => { const b = late(); b.pages[0] = 'Bas kijkt | naar de bus.'; return checkBook(b, lex); }],
      ['one word alone on the last line', 'alone', () => { const b = early(); b.pages[0] = 'de poes is | nat.'; return checkBook(b, lex); }],
      ['a line of 23 characters', 'F7', () => { const b = late(); b.pages[0] = 'Bas kijkt naar de boten. | Hij kijkt en kijkt.'; return checkBook(b, lex); }],
      ['five lines on a leesboekje page', 'F7', () => { const b = late(); b.pages[0] = 'Bas is | in de bus. | Roos is | in | de bus.'; return checkBook(b, lex); }],
      ['a capital before stage 10', 'F8', () => { const b = early(); b.pages[0] = 'De poes is nat.'; return checkBook(b, lex); }],
      ['a capital on the cover before stage 10', 'F8 title', () => { const b = early(); b.coverLines = b.title; return checkBook(b, lex); }],
      ['a capital at niveau A', 'F8', () => { const b = theme(); b.pages[0] = b.pages[0][0].toUpperCase() + b.pages[0].slice(1); return checkBook(b, lex); }],
      ['a sentence without a capital from stage 10 on', 'F8', () => { const b = late(); b.pages[0] = b.pages[0][0].toLowerCase() + b.pages[0].slice(1); return checkBook(b, lex); }],
      ['a name without a capital from stage 10 on', 'the name', () => { const b = late(); b.pages[0] = 'Dit is bas. | Hij is blij.'; return checkBook(b, lex); }],
      ['a sentence that starts inside a line', 'F9', () => { const b = late(); b.pages[0] = 'Bas is er. Roos ook. | Dat is fijn.'; return checkBook(b, lex); }],
      ['a sentence that starts inside a line, without capitals', 'F9', () => { const b = early(); b.pages[0] = 'bas is er. roos ook.'; return checkBook(b, lex); }],
      ['a picture in a decodable book', 'no picture', () => { const b = early(); b.cover = { theme: 'animals', noun: 'cat', words: [] }; return checkBook(b, lex); }],
      ['a cover picture the book does not show', 'cover picture is not', () => { const b = theme(); b.cover = { theme: 'animals', noun: 'camel' }; return checkBook(b, lex); }],
      ['picture reader: a word nobody carries', 'T1', () => { const b = theme(); b.pages[0] = 'dit is een olifant.'; return checkBook(b, lex); }],
      ['picture reader: a cover with a picture from outside the book', 'T2', () => { const b = theme(); b.cover = { theme: 'toys', noun: 'teddy_bear', words: ['beer'] }; return checkBook(b, lex); }],
      ['picture reader: a cover with a new word the title does not name', 'T2', () => { const b = clone(books.find((x) => x.id === 'waar-is-beer')); b.title = 'In de kast'; return checkBook(b, lex); }],
      ['picture reader: the picture word is not in the text', 'T2', () => { const b = theme(); b.pages[1] = 'kijk, kijk!'; return checkBook(b, lex); }],
      ['picture reader: seven words at niveau A', 'T3', () => { const b = theme(); b.pages[2] = 'kijk, een een een een een | ' + b.pics[2].words[0] + '!'; return checkBook(b, lex); }],
      ['picture reader: two sentences at niveau B', 'T3', () => { const b = themeB(); b.pages[0] = 'Kijk. | ' + b.pages[0]; return checkBook(b, lex); }],
      ['picture reader: four new words', 'T1', () => { const b = theme(); b.newWords = ['zebra', 'tijger', 'leeuw', 'panda']; return checkBook(b, lex); }],
      ['warm: a word with schr- among the six', 'W1', () => { const b = laterOf(); b.warm = ['schrift', 'lang', 'links', 'schuim', 'tong', 'drink']; return checkBook(b, lex); }],
      ['warm: a word of an earlier stage', 'W1', () => { const b = laterOf(); b.warm = ['kast', 'lang', 'links', 'schuim', 'tong', 'drink']; return checkBook(b, lex); }],
      ['a word with schr- and a note that says nothing about it', 'F10', () => { const b = laterOf(); b.pages[0] = 'Bas schrijft. | Hij schrijft “kat”.'; return checkBook(b, lex); }],
      ['a rare word where the book does not allow it', 'F5', () => { const b = late(); b.stage = 16; b.pages[0] = 'Bas is ' + RARE[0] + '. | Hij is er.'; b.allow = []; return checkBook(b, Object.assign({}, lex, { [RARE[0]]: { parse: 'x', stage: 1 } })); }],
      ['lexicon: a parse with a correspondence the scope lacks', 'L2', () => checkLexicon(Object.assign(clone(lex), { vis: { parse: 'v:f i:i s:s', stage: 2 } }))],
      ['lexicon: a parse that spells another word', 'L2', () => checkLexicon(Object.assign(clone(lex), { vis: { parse: 'v:v e:e s:s', stage: 2 } }))],
      ['lexicon: a word without a vowel', 'L3', () => checkLexicon(Object.assign(clone(lex), { mm: { parse: 'm:m m:m', stage: 1 } }))],
      waits('stop', 10), waits('kast', 10), waits('plant', 10), waits('strik', 11), waits('helpt', 11), waits('schip', 11), waits('ring', 11), waits('bank', 11),
      waits('hond', 12), waits('wordt', 12), waits('heb', 12), waits('webs', 12), waits('licht', 12), waits('beer', 13), waits('voor', 13), waits('deur', 13), waits('haai', 13), waits('groeit', 13),
      waits('leeuw', 14), waits('nieuw', 14), waits('duw', 14), waits('blauw', 14), waits('vrouw', 14), waits('bakker', 15), waits('moeder', 15), waits('kleine', 15), waits('lachen', 15), waits('winkel', 15), waits('zakdoek', 15),
      waits('water', 16), waits('bomen', 16), waits('zo', 16), waits('konijn', 16), waits('huisje', 17), waits('begin', 17), waits('verhaal', 17), waits('jarig', 17), waits('vrolijk', 17),
      waits('kilo', 18), waits('pony', 18), waits('taxi', 18), waits('thee', 18), waits('chips', 18), waits('politie', 18), waits('auto’s', 18),
      ['STRESS: without it "begin" would read be- as an open lettergreep', 'ee', () => { const s = cut('begin', 1); return [s.map((x) => x.snd).join()]; }],
      ['JOIN: without its seam "zakdoek" keeps its d, with it too; "handdoek" without a seam has a dubbele d', 'dd', () => [cut('handdoek', 1).map((x) => x.sp).join()]],
      refused('logisch', '-isch'), refused('cacao', 'two vowels'), refused('café', 'an accent'), refused('ruïne', 'a trema'), refused('quiz', 'z at the end'),
    ];
    let caught = 0;
    for (const [name, rule, run] of P) { const got = run(); if (got.some((m) => m.includes(rule))) caught++; else fail('POISON not caught: ' + name + ' (wanted ' + rule + '; got ' + (got.join(' | ') || 'nothing') + ')'); }
    const want = (word, p, s) => [word + ' = ' + p + ', stage ' + s, () => { const r = parse(word); return r.parse === p && stageOfParse(r.parse) === s ? [] : [JSON.stringify(r) + ' stage ' + (r.parse ? stageOfParse(r.parse) : '-')]; }];
    const OK = [
      want('maak', 'm:m aa:aa k:k', 1), want('vis', 'v:v i:i s:s', 2), want('maan', 'm:m aa:aa n:n', 3), want('boek', 'b:b oe:oe k:k', 4), want('dier', 'd:d ie:ie r:r', 5),
      want('haar', 'h:h aa:aa r:r', 5), want('wijs', 'w:w ij:ei s:s', 6), want('muur', 'm:m uu:uu r:r', 8), want('neus', 'n:n eu:eu s:s', 9), want('bank', 'b:b a:a nk:nk', 11),
      want('schrift', 'sch:sch r:r i:i f:f t:t', 11), want('beer', 'b:b eer:eer', 13), want('paard', 'p:p aa:aa r:r d:t', 12), want('bouwt', 'b:b ouw:ou t:t', 14),
      want('kleuren', 'k:k l:l eur:eur e:q n:n', 15), want('emmer', 'e:e mm:m e:q r:r', 15), want('sneeuwen', 's:s n:n eeuw:eeuw e:q n:n', 15), want('water', 'w:w a:aa t:t e:q r:r', 16), want('ringen', 'r:r i:i ng:ng e:q n:n', 15),
      want('nu', 'n:n u:uu', 16), want('mooie', 'm:m ooi:ooi e:q', 15), want('hondje', 'h:h o:o n:n d:t je:jq', 17), want('gezien', 'ge:gq z:z ie:ie n:n', 17), want('voetbal', 'v:v oe:oe t:t + b:b a:a l:l', 15),
      ['een: a globaalwoord is read whole from its stage', () => { const r = refuseFirst('een', 2, lex); return r ? [r] : []; }],
      ['ziet: a globaalwoord at stage 3, a word to read from stage 5', () => (isHeartIn('ziet', 4, lex) && !isHeartIn('ziet', 5, lex) ? [] : ['not so'])],
      ['een and het stay globaalwoorden for good', () => (isHeartIn('een', 18, lex) && isHeartIn('het', 18, lex) ? [] : ['not so'])],
      // whatever a part adds (a word that becomes a name, a rare word, a word of a stage), the pages of the first 60 books stay as they are
      ['a part changes nothing in the first 60 books', () => {
        const more = clone(lex); for (const w of ['poes', 'boom', 'kip', 'bakker', 'muis', 'oma']) more[w] = { parse: 'x:x', stage: 18, name: w[0].toUpperCase() + w.slice(1) }; for (const w of ['zegt', 'heeft', 'komt']) more[w] = { parse: 'x:x', stage: 1 };
        return books.filter(isFirst).flatMap((b) => [checkBook(b, more).length ? b.id + ' refused' : '', JSON.stringify([wordsOf(b, lex), warmUp(b, lex)]) !== JSON.stringify([wordsOf(b, more), warmUp(b, more)]) ? b.id + ' changes' : '']).filter(Boolean); }],
      ['a later book is read with the words of the parts', () => { const b = early(); b.id = 'later'; const more = clone(lex); more.poes = { parse: 'x:x', stage: 1, name: 'Poes' }; b.stage = 10; b.title = 'Poes'; return wordsOf(b, more).decodable.includes('Poes') ? [] : ['not so']; }],
      ['a later book may name its own six warm-up words', () => { const b = laterOf(); b.warm = ['schep', 'lang', 'links', 'schuim', 'tong', 'drink']; const inB = b.pages.join(' '); return checkBook(b, lex).filter((m) => m.startsWith('W1') && !b.warm.some((w) => inB.includes(w) && m.includes(w))); }],
      ['every real book passes', () => books.flatMap((b) => checkBook(b, lex))],
    ];
    for (const [name, run] of OK) { const got = run(); if (got.length) fail('POISON (must pass) refused: ' + name + ' (' + got.slice(0, 3).join(' | ') + ')'); else caught++; }
    console.log(caught + ' of ' + (P.length + OK.length) + ' poisons caught (' + OK.length + ' of them must pass)');
  }
  console.log(fails ? fails + ' problem(s)' : 'readers nl: ' + Object.keys(lex).length + ' words, ' + books.length + ' books (' + books.filter((b) => b.series === 'first').length + ' decodable, ' + books.filter((b) => b.series === 'theme').length + ' picture readers); all gates pass');
  process.exit(fails ? 1 : 0);
}
