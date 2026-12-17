#!/usr/bin/env node
/**
 * The decodability gate of the GERMAN readers (Daily Teaching System, Part 8.4). Same interface as gate.js (the
 * English gate), so the book engine (types/_shared/reader-book.js) takes the gate of the book's language.
 *
 *   node scripts/readers/gate.de.js            checks the word list, its parses and every book
 *   node scripts/readers/gate.de.js --write    writes scripts/readers/lexicon.de.json from words.de.js (then read it)
 *   node scripts/readers/gate.de.js --poison   proves each rule: a book or word made wrong on purpose must fail
 *   node scripts/readers/gate.de.js --list     prints every book with its words by kind (for the reviewer)
 *
 * German is read by RULE (scope.de.js: Silbenmethode with an Anlauttabelle): a word is parsed into the scope's
 * spellings, the longest first (sch before s, ei before e, ie before i), so "Biene" can never pass as B-i-e-n-e before
 * ie is taught. A word's stage is the latest stage among its spellings. The word list (words.de.js) is still the
 * authority for what may stand in a book (a reviewer reads every word once, with its parse, in lexicon.de.json).
 *
 * Rules of the word list:
 *   L1  lexicon.de.json is exactly what the word list writes
 *   L2  every spelling of a parse is in the scope and the parse spells the word
 *   L3  every word has a Silbenkönig (a vowel sound)
 *   L4  Klasse 1 reading avoids what the scope leaves to Klasse 2: an h that is not at the start of a word (Dehnungs-h
 *       and silent h: Kuh, Uhr, sehen), doubled vowels (Tee, Boot, Haar), and chs (Fuchs, sechs). Such a word is
 *       refused from the list; a sight word of the picture readers may still be one (it is read on sight).
 *   st and sp say scht and schp at the START of a word only (Stern, Spinne); inside a word they are s + t (Fenster).
 * Rules, Erstlesebücher (decodable, a book of stage N):
 *   F1  every word is in the list with its stage at most N, or a Merkwort of a stage at most N
 *   F2  a word outside the list is refused
 *   F4  a cover title and three pages; a page has one or two sentences and 2 to 14 words; from stage 8 on every page
 *       has two sentences; the title obeys F1 too
 *   F5  a rare word or a word that needs care (words.de.js RARE, CARE) stands only where the book allows it
 * Rules, Bilderlesebücher (picture readers, Lesestufe A to I in LEVELS): T1 to T3 as in the English gate (gate.js);
 *       a book has its level's number of pages (three; G to I seven: the booklet of two sheets, reader-book.js)
 * Rules of every book (G2a, 2026-12-14):
 *   F7  a page has at most four printed lines of at most 22 characters each (reader-book.js refuses a longer line at
 *       build; the gate now says it first); a level may name five lines (LEVELS `lines`: F to I)
 *   T4  a picture-reader page of five lines, and every booklet page, keeps its picture at 140 px or more on the printed
 *       page (the size reader-book.js gives it: page 353 px high, less 62, less lines x type x 1.3, the type 22 to 30 px
 *       after the longest line): a five-line page passes only when its longest line holds 21 or 22 characters
 *   S1  a Merkwort (sight word) stands in one level only (a level reads those of every level before it)
 * In a page's text " | " marks the line break on the printed page.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const SCOPE = require('./scope.de.js');
const { WORDS, NAMES, PARSES, RARE, CARE, LATER = [] } = require('./words.de.js');
const LEX_FILE = path.join(__dirname, 'lexicon.de.json');

const stageOf = new Map();
for (const s of SCOPE.stages) for (const g of s.gpc) if (!stageOf.has(g)) stageOf.set(g, s.n);
const spellStage = new Map();
for (const [g, n] of stageOf) { const sp = g.split(':')[0]; if (!spellStage.has(sp) || spellStage.get(sp) > n) spellStage.set(sp, n); }
const heartStage = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) heartStage.set(h.toLowerCase(), s.n);
const isVowel = (ph) => SCOPE.vowels.includes(ph);
const VOWEL_LETTERS = 'aeiouäöüy';
// the letters of a stage as a Fibel shows them, capital and small (the reviewer 2026-12-09: «T t, Ei ei», never «T Ei»)
const stageName = (n) => ((SCOPE.stages.find((s) => s.n === n) || {}).name || '').split(/\s+/).filter(Boolean).map((t) => { const up = t[0].toUpperCase() + t.slice(1).toLowerCase(), lo = t.toLowerCase(); return up === lo || t === lo ? t : up + ' ' + lo; }).join(', ');
// (2026-12-09 review) a spelling the scope writes in lower case never starts a word (ch, äu, ie, ck, ng): the Fibel
// shows it in lower case only — „Stufe 12: ch, Z z", not „Ch ch, Z z"
// the spellings of more than one letter, longest first; st/sp only at the start of a word (handled in parse)
const MULTI = ['sch', 'äu', 'ch', 'ck', 'ei', 'eu', 'au', 'ie', 'pf', 'ng', 'nk', 'qu'];

/** the parse by rule, or { refuse } with the reason (L4) */
function parse(word) {
  const w = word.toLowerCase(); const out = [];
  if (/chs/.test(w)) return { refuse: 'chs says ks (Klasse 2)' };
  if (/(aa|ee|oo)/.test(w)) return { refuse: 'a doubled vowel (Klasse 2)' };
  if (/ai/.test(w)) return { refuse: 'ai says ei (Mais, Hai: a Merkwort, Klasse 2)' };
  for (let i = 0; i < w.length;) {
    if (i === 0 && (w.startsWith('st', 0) || w.startsWith('sp', 0)) && !w.startsWith('sch', 0)) { out.push(w[1] === 't' ? 'st:scht' : 'sp:schp'); i += 2; continue; }
    const m = MULTI.find((x) => w.startsWith(x, i));
    if (m) {
      let code;
      if (m === 'ch') code = /[aou]$/.test(w.slice(0, i)) || /au$/.test(w.slice(0, i)) ? 'ch:ach' : 'ch:ich';
      else code = { sch: 'sch:sch', äu: 'äu:oi', ck: 'ck:k', ei: 'ei:ai', eu: 'eu:oi', au: 'au:au', ie: 'ie:ii', pf: 'pf:pf', ng: 'ng:ng', nk: 'nk:ngk', qu: 'qu:kv' }[m];
      out.push(code); i += m.length; continue;
    }
    const c = w[i]; const next = w[i + 1]; const end = i === w.length - 1; const beforeCons = next && !VOWEL_LETTERS.includes(next);
    if (c === 'h') { if (i !== 0) return { refuse: 'an h inside the word (Dehnungs-h or silent h: Klasse 2)' }; out.push('h:h'); i++; continue; }
    if (c === 'q') return { refuse: 'q without u' };
    let code = null;
    if ('aiou'.includes(c)) code = c + ':' + c;
    else if (c === 'e') code = 'e:' + (/[aeiouäöü]/.test(w.slice(0, i)) && !/[aeiouäöüy]/.test(w.slice(i + 1)) ? 'schwa' : 'e');
    else if (c === 'ä') code = 'ä:ae'; else if (c === 'ö') code = 'ö:oe'; else if (c === 'ü') code = 'ü:ue';
    else if (c === 's') code = next && VOWEL_LETTERS.includes(next) ? 's:z' : 's:s';
    else if (c === 'd' || c === 'b' || c === 'g') code = c + ':' + ((end || beforeCons) && i > 0 ? { d: 't', b: 'p', g: 'k' }[c] : c);
    else if (c === 'w') code = 'w:v'; else if (c === 'z') code = 'z:ts'; else if (c === 'v') code = 'v:f'; else if (c === 'x') code = 'x:ks';
    else if (c === 'ß') code = 'ß:s'; else if (c === 'j') code = 'j:j';
    else if (c === 'y') code = 'y:ue'; else if (c === 'c') code = 'c:' + (next && 'aou'.includes(next) ? 'k' : 'ts');
    else if ('mlrntfpk'.includes(c)) code = c + ':' + c;
    if (!code) return { refuse: 'the letter "' + c + '" is not in the scope' };
    out.push(code); i++;
  }
  return { parse: out.join(' ') };
}
function entryOf(word, p) {
  const gs = p.split(' ');
  const stage = Math.max(...gs.map((g) => spellStage.get(g.split(':')[0]) || 99));
  return { parse: p, stage };
}
function buildLexicon() {
  const lex = {}; const refused = [];
  for (const word of [...WORDS, ...NAMES]) {
    const key = word.toLowerCase();
    const r = PARSES[key] ? { parse: PARSES[key] } : parse(word);
    if (r.refuse) { refused.push('"' + word + '": ' + r.refuse); continue; }
    // a noun is written with a capital in words.de.js: the companion page and the warm-up keep it
    lex[key] = Object.assign(entryOf(word, r.parse), NAMES.includes(word) ? { name: word } : /^\p{Lu}/u.test(word) ? { noun: true } : {});
  }
  if (refused.length) throw new Error('words.de.js holds words Klasse 1 does not read: ' + refused.join('; '));
  return lex;
}
const tokens = (text) => text.replace(/[„“”"‚‘’»«!?.,:;–—…|()]/g, ' ').split(/\s+/).filter(Boolean);
const norm = (t) => t.toLowerCase();
const plain = (text) => text.replace(/\s*\|\s*/g, ' ');
// direct speech („Danke, Lena!“) counts as one word Q; where the speech ends with . ! or ? and no comma follows, its end
// ends the sentence too (G2a review: „Tim ruft: „Danke, Lena!“ Er liest gleich los.“ is two sentences, not one)
const sentences = (text) => plain(text).replace(/[„“"]([^“”"]*)[“”"](\s*,)?/g, (m, inner, comma) => (comma ? 'Q,' : /[.!?]\s*$/.test(inner) ? 'Q.' : 'Q')).split(/[.!?]+/).map((x) => x.trim()).filter(Boolean).length;

function refuseFirst(tok, stage, lex) {
  const w = norm(tok); const hs = heartStage.get(w); const e = lex[w];
  if (e && e.stage <= stage) return null;
  if (hs !== undefined && hs <= stage) return null;
  if (e) return '"' + tok + '" is read from stage ' + e.stage;
  if (hs !== undefined) return '"' + tok + '" is a Merkwort of stage ' + hs;
  return '"' + tok + '" is not in the word list';
}
/** The picture readers (Bilderlesehefte), by Lesestufe, in order. `stage`: the Buchstabenstufe the level rests on;
 *  `words`, `sentences`: what a page holds at most; `sight`: the Merkwörter the level adds (a level reads the Merkwörter
 *  of every level before it too); `grades`: the Klassen it serves (for the hubs and the grade of each book); `pages`:
 *  G to I are a booklet (two sheets, a cover and seven pages), A to F one sheet (three pages); `lines`: F to I five.
 *  A to C: 2026-12-09. D to I (G2a, 2026-12-14, PLAN-300): D, E Klasse 1 (second half), F Klasse 1-2, G, H Klasse 2,
 *  I Klasse 2-3. Their Merkwörter are frequent German words a child of the level reads on sight before (or without)
 *  reading them by rule: the Dehnungs-h (sehen, fahren, Uhr), doubled vowels (Schnee, Meer, Boot), chs (sechs,
 *  Fuchs), ai (Mai), and words with a Buchstabengruppe the level's stage has not yet taught (lang, danke, zurück);
 *  then the Fremdwörter of Klasse 2-3 (Vulkan, Klavier, Clown). MEASURED FIT (G2a, measure.js): German words are
 *  longer than English ones; a printed line holds 22 characters, and 22-character lines of Klasse 1-2 German carry
 *  about 3.5 words. Four lines hold the 10 words of D and the 12 of E (longest E page: 12 words, 4 lines); F's 14 words
 *  and three sentences need five lines (the picture then prints 141-148 px); G's 16 words fit five lines. English H and
 *  I (21, 22 words) do NOT fit: 18 words of German take 6 lines (picture 111 px) and 22 words 7; five lines hold 17
 *  words, rarely 18. So H holds 17 words and I 18 (the largest that fits five lines; T4 and F7 refuse a page that does
 *  not), each four sentences; I is set apart from H by its Merkwörter and its Klasse, not by more words. */
const LEVELS = {
  A: { stage: 6, words: 6, sentences: 1, sight: ['ich', 'sehe', 'ein', 'eine', 'einen', 'der', 'die', 'das', 'ist', 'hier', 'mein', 'meine', 'und', 'mag', 'groß', 'klein'] },
  B: { stage: 11, words: 8, sentences: 1, sight: ['du', 'er', 'sie', 'es', 'wir', 'hat', 'auch', 'nicht', 'ja', 'nein', 'auf', 'im', 'in', 'mit', 'zu', 'wo', 'viele', 'sind', 'kann'] },
  C: { stage: 14, words: 9, sentences: 2, sight: ['was', 'wer', 'gern', 'isst', 'frisst', 'alle', 'kommt', 'dann', 'jetzt', 'heute', 'oben', 'unten', 'sehr', 'fährt', 'fliegt', 'wohnt', 'schläft'] },
  D: { stage: 16, words: 10, sentences: 2, grades: [1, 1], sight: ['sehen', 'sieht', 'gehen', 'geht', 'ihr', 'ihn', 'ihm', 'ohne', 'mehr', 'sechs', 'zehn', 'lang', 'lange', 'langen', 'danke', 'zurück', 'backen'] },
  E: { stage: 18, words: 12, sentences: 2, grades: [1, 1], sight: ['fahren', 'stehen', 'steht', 'nehmen', 'ziehen', 'zieht', 'wohnen', 'früh', 'Jahr', 'Uhr', 'Schnee', 'Tee', 'leer', 'zählen', 'zählt'] },
  F: { stage: 19, words: 14, sentences: 3, lines: 5, grades: [1, 2], sight: ['ihnen', 'ihre', 'ihren', 'wohin', 'woher', 'fehlt', 'führt', 'dreht', 'Ohr', 'Ohren', 'Zahn', 'Kuh', 'Huhn', 'Bahn', 'Stuhl', 'Schuhe', 'Mai', 'Fuchs', 'wächst', 'Boot', 'Meer', 'See'] },
  G: { stage: 19, words: 16, sentences: 3, lines: 5, pages: 7, grades: [2, 2], sight: ['Lehrerin', 'Lehrer', 'erzählt', 'erzählen', 'gehört', 'fühlt', 'kühl', 'fröhlich', 'Fahrrad', 'Frühstück', 'Mehl', 'Sahne', 'Sohn', 'Höhle', 'ruhig', 'Paar', 'Haare', 'Moos', 'Idee', 'Hai', 'Mais', 'Kaiser', 'wachsen'] },
  H: { stage: 19, words: 17, sentences: 4, lines: 5, pages: 7, grades: [2, 2], sight: ['Fehler', 'fehlen', 'Zahl', 'Wohnung', 'Gefahr', 'gefährlich', 'ungefähr', 'Reihe', 'Höhe', 'Mühle', 'Bohne', 'Möhre', 'Ruhe', 'Waage', 'Beere', 'Fee', 'Saal', 'Ochse', 'Dachs', 'Eidechse', 'Lachs'] },
  I: { stage: 19, words: 18, sentences: 4, lines: 5, pages: 7, grades: [2, 3], sight: ['Vulkan', 'Klavier', 'Pullover', 'Vase', 'Video', 'Clown', 'Computer', 'Baby', 'Party', 'Theater', 'Chor', 'Orchester', 'Rhythmus', 'Ingenieur', 'Jeans', 'Pizza'] },
};
/** F7 and T4: the printed lines of a page and the picture they leave (reader-book.js: sizeOf, textH, room) */
const MAX_LINE = 22; const MAX_LINES = 4; const PAGE_H = 353; const PIC_MIN = 140;
const linesOfPage = (text) => text.split('|').map((x) => x.trim());
const lineFit = (text, where, maxLines = MAX_LINES) => { const ls = linesOfPage(text); const bad = []; if (ls.length > maxLines) bad.push('F7 ' + where + ': ' + ls.length + ' lines (' + maxLines + ' at most)'); for (const l of ls) if ([...l].length > MAX_LINE) bad.push('F7 ' + where + ': the line "' + l + '" holds ' + [...l].length + ' characters (' + MAX_LINE + ' at most)'); return bad; };
const pagePic = (text) => { const ls = linesOfPage(text); const longest = Math.max(...ls.map((l) => [...l].length)); const size = Math.max(22, Math.min(30, Math.floor(296 / (longest * 0.6)))); return Math.min(PAGE_H - 62 - Math.ceil(ls.length * size * 1.3), 290); };
const sightOf = (level) => { const out = new Set(); for (const k of Object.keys(LEVELS)) { for (const w of LEVELS[k].sight) out.add(w.toLowerCase()); if (k === level) break; } return out; };
const special = (w, b) => ((RARE.includes(w) || CARE.includes(w)) && !(b.allow || []).includes(w) ? (RARE.includes(w) ? 'a rare word' : 'a word that needs care') : null);
const TWO_FROM = 8;

function checkBook(b, lex) {
  const bad = [];
  // a book has three pages; a picture reader of a booklet level (G to I) has its level's number (G2a)
  const LV = b.series === 'theme' ? LEVELS[b.level] : null;
  const nPages = (LV && LV.pages) || 3;
  if (!b.title || !Array.isArray(b.pages) || b.pages.length !== nPages) bad.push('F4/T: a book has a title and ' + nPages + ' pages');
  for (const [i, text] of (b.pages || []).entries()) bad.push(...lineFit(text, 'page ' + (i + 1), (LV && LV.lines) || MAX_LINES));
  // T4: a five-line page and every booklet page keep the picture at 140 px or more
  if (LV) for (const [i, text] of (b.pages || []).entries()) if (LV.pages || linesOfPage(text).length > MAX_LINES) { const px = pagePic(text); if (px < PIC_MIN) bad.push('T4 page ' + (i + 1) + ': the text leaves the picture ' + px + ' px (' + PIC_MIN + ' at least: fewer lines, or a longest line of 21 or 22 characters)'); }
  if (!Array.isArray(b.talk) || b.talk.length < 2 || b.talk.length > 3 || !b.note) bad.push('a book has two or three talk questions and a teacher note');
  for (const [i, text] of (b.pages || []).entries()) if (/\|\s*\S+[.!?"“”]*\s*$/.test(text) && tokens(text.split('|').pop()).length < 2) bad.push('page ' + (i + 1) + ': the last line holds one word alone');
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
    if (!b.cover || !Array.isArray(b.pics) || b.pics.length !== nPages) bad.push('T2: a picture reader has a cover picture and one picture a page');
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
        bad.push('T1 ' + (i ? 'page ' + i : 'title') + ': "' + t + '" is no sight word of level ' + b.level + ', not decodable by stage ' + L.stage + ', not shown by the picture and no new word');
      }
    }
    for (const w of nw) if (!usedNew.has(w)) bad.push('T1: the new word "' + w + '" stands nowhere in the book');
  } else bad.push('series ' + b.series);
  return bad;
}
function checkLexicon(lex) {
  const bad = [];
  for (const [w, e] of Object.entries(lex)) {
    const gs = e.parse.split(' ');
    for (const g of gs) if (!stageOf.has(g)) bad.push('L2 "' + w + '": ' + g + ' is no correspondence of the scope');
    if (gs.map((g) => g.split(':')[0]).join('') !== w) bad.push('L2 "' + w + '": the parse spells "' + gs.map((g) => g.split(':')[0]).join('') + '"');
    if (!gs.some((g) => isVowel(g.split(':')[1]))) bad.push('L3 "' + w + '": no vowel sound');
  }
  return bad;
}
const cap = (x) => x[0].toUpperCase() + x.slice(1);
/** (G2a review, 2026-12-14) from stage 15 on, a Merkwort the child can sound out by the book's stage (its parse by rule:
 *  die, sie, wie, von with ie and v at 15; ich, nicht, auch, zu with ch and z at 12; ja with j at 14) is listed on the
 *  Read and Talk page as a word to read („Selbst lesen – Silbe für Silbe“), never under „Merkwörter“: only a word the
 *  child cannot yet sound out is a Merkwort. The 60 books below stage 15 keep their pages as reviewed and published. */
const HEART_BY_RULE_FROM = 15;
const readableByRule = (w, stage) => { const r = parse(w); return !!r.parse && entryOf(w, r.parse).stage <= stage; };
const isHeartIn = (w, stage, lex) => heartStage.has(w) && !(lex[w] && lex[w].stage <= stage) && !(stage >= HEART_BY_RULE_FROM && readableByRule(w, stage));
function wordsOf(b, lex) {
  const seen = new Set(); const out = { decodable: [], heart: [], sight: [], picture: [], new: [] };
  const stage = b.series === 'first' ? b.stage : LEVELS[b.level].stage; const sight = b.series === 'theme' ? sightOf(b.level) : new Set();
  const nw = new Set((b.newWords || []).map((x) => x.toLowerCase()));
  // a German noun keeps its capital on the companion page, as the book prints it
  const cased = new Map([...(b.newWords || []), ...(b.pics || []).flatMap((p) => p.words), ...((b.cover && b.cover.words) || [])].map((x) => [x.toLowerCase(), x]));
  // (2026-12-17) the form the book itself prints in the middle of a sentence comes first: a noun the lexicon does not mark
  // ("Bahn", "Weg", "Schnee") printed in lower case on the companion page was a spelling fault
  const mid = new Map();
  for (const text of [b.title, ...b.pages]) for (const s of plain(text).split(/[.!?:]+(?=\s|$)|[„“]/)) {
    s.replace(/[‚‘’»«,;–—…()"”]/g, ' ').split(/\s+/).filter(Boolean).forEach((t, k) => { if (k > 0 && !mid.has(norm(t))) mid.set(norm(t), t); });
  }
  for (const [i, text] of [b.title, ...b.pages].entries()) for (const t of tokens(text)) {
    const w = norm(t); if (seen.has(w)) continue; seen.add(w);
    const shown = (lex[w] && lex[w].name) || mid.get(w) || (lex[w] && lex[w].noun ? cap(w) : null) || cased.get(w) || w;
    const carried = b.series === 'theme' && (i > 0 ? b.pics[i - 1].words : (b.cover.words || [])).map((x) => x.toLowerCase()).includes(w);
    if (b.series === 'first') (isHeartIn(w, stage, lex) ? out.heart : out.decodable).push(shown);
    else if (nw.has(w)) out.new.push(shown); else if (carried) out.picture.push(shown); else if (sight.has(w)) out.sight.push(shown); else out.decodable.push(shown);
  }
  return out;
}
function warmUp(b, lex) {
  if (b.series !== 'first') return [];
  const inBook = new Set([b.title, ...b.pages].flatMap((t) => tokens(t).map(norm)));
  const pool = Object.keys(lex).filter((w) => lex[w].stage === b.stage && !lex[w].name && !inBook.has(w) && !RARE.includes(w) && !CARE.includes(w) && !LATER.some((x) => x.toLowerCase() === w));
  const step = Math.max(1, Math.floor(pool.length / 6));
  return pool.filter((_, i) => i % step === 0).slice(0, 6).map((w) => (lex[w].noun ? cap(w) : w));
}
/** the letters of a stage, one pair a line (the companion page stacks them) */
const stageLines = (n) => stageName(n).split(', ').filter(Boolean);
/** S1: a Merkwort stands in one level only */
function checkLevels() { const bad = []; const seen = new Map(); for (const [k, L] of Object.entries(LEVELS)) for (const w of L.sight) { const x = w.toLowerCase(); if (seen.has(x)) bad.push('S1 Merkwort "' + w + '" stands in level ' + seen.get(x) + ' and level ' + k); else seen.set(x, k); } return bad; }
module.exports = { stageLines, SCOPE, LEVELS, checkLevels, lineFit, pagePic, buildLexicon, checkBook, checkLexicon, wordsOf, warmUp, stageName, refuseFirst, tokens, plain, heartStage, parse, isHeartIn };

if (require.main === module) {
  const arg = (k) => process.argv.includes('--' + k);
  const built = buildLexicon();
  const text = JSON.stringify(built, null, 1) + '\n';
  if (arg('write')) { fs.writeFileSync(LEX_FILE, text); console.log('lexicon: ' + Object.keys(built).length + ' words → ' + path.relative(process.cwd(), LEX_FILE)); process.exit(0); }
  let fails = 0; const fail = (m) => { fails++; console.log('FAIL  ' + m); };
  if (!fs.existsSync(LEX_FILE) || fs.readFileSync(LEX_FILE, 'utf8').replace(/\r\n/g, '\n') !== text) fail('L1 lexicon.de.json is not what the word list writes (node scripts/readers/gate.de.js --write)');
  const lex = fs.existsSync(LEX_FILE) ? JSON.parse(fs.readFileSync(LEX_FILE, 'utf8')) : built;
  for (const m of checkLexicon(lex)) fail(m);
  for (const m of checkLevels()) fail(m);
  const books = require('./books.de.js');
  const ids = new Set();
  for (const b of books) { if (ids.has(b.id)) fail(b.id + ' stands twice'); ids.add(b.id); for (const m of checkBook(b, lex)) fail(b.id + ': ' + m); }
  if (arg('list')) for (const b of books) { const w = wordsOf(b, lex); console.log('\n' + b.id + ' [' + (b.series === 'first' ? 'Stufe ' + b.stage + ': ' + stageName(b.stage) : 'Lesestufe ' + b.level) + '] ' + b.title + '\n  ' + b.pages.map(plain).join(' / ') + '\n  ' + Object.entries(w).filter(([, v]) => v.length).map(([k, v]) => k + ': ' + v.join(' ')).join(' · ') + (b.series === 'first' ? '\n  warm up: ' + warmUp(b, lex).join(' ') : '')); }
  if (arg('poison')) {
    const clone = (x) => JSON.parse(JSON.stringify(x));
    const early = () => clone(books.find((b) => b.series === 'first' && b.stage <= 5));
    const late = () => clone(books.find((b) => b.series === 'first' && b.stage >= TWO_FROM));
    const theme = () => clone(books.find((b) => b.series === 'theme' && b.level === 'A'));
    const ofLevel = (lv) => clone(books.find((b) => b.series === 'theme' && b.level === lv) || books.find((b) => b.series === 'theme' && b.level === 'D'));
    // a booklet of the given level, made from a level D book (seven pages: its three pages and four more of its own text)
    const booklet = (lv) => { const b = ofLevel('D'); b.level = lv; b.pages = [...b.pages, ...b.pages, b.pages[0]]; b.pics = [...b.pics, ...b.pics, b.pics[0]]; return b; };
    const P = [
      ['a word of a later stage (Tisch at an early stage)', 'F1', () => { const b = early(); b.pages[0] = 'Mama malt einen Tisch.'; return checkBook(b, lex); }],
      ['a Merkwort of a later stage (auch early)', 'F1', () => { const b = early(); b.pages[1] = 'Lisa malt auch.'; return checkBook(b, lex); }],
      ['a word outside the list', 'F1', () => { const b = early(); b.pages[2] = 'Mila mag Marmelade.'; return checkBook(b, lex); }],
      ['a page of fifteen words', 'F4', () => { const b = early(); b.pages[0] = 'Das Lama ist lila und das Lama ist rosa und der Esel ist so lila.'; return checkBook(b, lex); }],
      ['three sentences on a page', 'F4', () => { const b = early(); b.pages[0] = 'Das ist Lea. Das ist Leo. Das ist Oma.'; return checkBook(b, lex); }],
      ['one sentence on a page from stage 8 on', 'F4', () => { const b = late(); b.pages[0] = tokens(b.pages[0].split(/[.!?]/)[0]).join(' ') + '.'; return checkBook(b, lex); }],
      ['one word alone on the last line', 'alone', () => { const b = early(); b.pages[0] = 'Mama malt | Rosen.'; return checkBook(b, lex); }],
      ['a cover picture the book does not show', 'cover picture is not', () => { const b = JSON.parse(JSON.stringify(require('./books.de.js').find((x) => x.series === 'theme'))); b.cover = { theme: 'animals', noun: 'cat' }; return checkBook(b, lex); }],
      ['a picture in a decodable book', 'no picture', () => { const b = early(); b.cover = { theme: 'animals', noun: 'cat', words: [] }; return checkBook(b, lex); }],
      ['a title with an untaught word', 'F1 title', () => { const b = early(); b.title = 'Mila und der Fisch'; return checkBook(b, lex); }],
      ['picture reader: a word nobody carries', 'T1', () => { const b = theme(); b.pages[0] = 'Ich sehe einen Elefanten.'; return checkBook(b, lex); }],
      ['picture reader: the picture word is not in the text', 'T2', () => { const b = theme(); b.pages[1] = 'Ich sehe es.'; return checkBook(b, lex); }],
      ['picture reader: seven words at level A', 'T3', () => { const b = theme(); b.pages[2] = 'Ich sehe hier ein ein ein Tier.'; return checkBook(b, lex); }],
      ['picture reader: four new words', 'T1', () => { const b = theme(); b.newWords = ['eins', 'zwei', 'drei', 'vier']; return checkBook(b, lex); }],
      ['lexicon: a parse with a correspondence the scope lacks', 'L2', () => checkLexicon(Object.assign(clone(lex), { mama: { parse: 'm:m a:o m:m a:a', stage: 1 } }))],
      ['lexicon: a parse that spells another word', 'L2', () => checkLexicon(Object.assign(clone(lex), { mama: { parse: 'm:m a:a l:l a:a', stage: 2 } }))],
      ['lexicon: a word without a vowel', 'L3', () => checkLexicon(Object.assign(clone(lex), { mm: { parse: 'm:m m:m', stage: 1 } }))],
      // G2a: the line fit, the page counts and the new levels
      ['a line of 23 characters', 'F7', () => { const b = early(); b.pages[0] = 'Das Lama ist rosa, Lea! | Das ist Leo.'; return checkBook(b, lex); }],
      ['five printed lines at level D', 'F7', () => { const b = ofLevel('D'); b.pages[0] = 'Da | ist | der | Hund. | Er ist da.'; return checkBook(b, lex); }],
      ['six printed lines at level F', 'F7', () => { const b = ofLevel('D'); b.level = 'F'; b.pages[0] = 'Da | ist | der | Hund. | Er ist | da.'; return checkBook(b, lex); }],
      ['picture reader: eleven words at level D', 'T3', () => { const b = ofLevel('D'); b.pages[0] = 'Da ist der Hund. | Da ist der Hund | und der Hund.'; return checkBook(b, lex); }],
      ['picture reader: thirteen words at level E', 'T3', () => { const b = ofLevel('D'); b.level = 'E'; b.pages[0] = 'Da ist der Hund. | Da ist der Hund | und der Hund ist da.'; return checkBook(b, lex); }],
      ['picture reader: three sentences at level E', 'T3', () => { const b = ofLevel('D'); b.level = 'E'; b.pages[0] = 'Da ist er. | Da ist er. | Da ist er.'; return checkBook(b, lex); }],
      ['picture reader: eighteen words at level H', 'T3', () => { const b = booklet('H'); b.pages[0] = 'Der Hund ist da und | der Hund ist da und | der Hund ist da und | der Hund ist da. | Er ist da.'; return checkBook(b, lex); }],
      ['picture reader: a level G book of three pages (G is a booklet of seven)', '7 pages', () => { const b = ofLevel('D'); b.level = 'G'; return checkBook(b, lex); }],
      ['picture reader: a level D book of seven pages', '3 pages', () => { const b = booklet('D'); return checkBook(b, lex); }],
      ['picture reader: five short lines at level H (larger type: the picture under 140 px)', 'T4', () => { const b = booklet('H'); b.pages[0] = 'Da ist er. | Da ist er. | Da ist er. | Da ist er. | Er ist da.'; return checkBook(b, lex); }],
      ['picture reader: five short lines at level F (one sheet, the picture under 140 px)', 'T4', () => { const b = ofLevel('D'); b.level = 'F'; b.pages[0] = 'Da ist er. | Da ist er. | Da ist er. | Da ist er. | Er ist da.'; return checkBook(b, lex); }],
      ['picture reader: a Merkwort of level E at level D', 'T1', () => { const b = ofLevel('D'); b.pages[0] = 'Wir fahren | nach Hause.'; return checkBook(b, lex); }],
      ['a Merkwort in two levels', 'S1', () => { const keep = LEVELS.E.sight; LEVELS.E.sight = [...keep, 'sehen']; const r = checkLevels(); LEVELS.E.sight = keep; return r; }],
      ['parse: Biene is never B-i-e-n-e (ie before stage 15)', 'stage', () => { const r = parse('Biene'); return r.parse && entryOf('Biene', r.parse).stage === 15 ? [] : ['stage ' + JSON.stringify(r)]; }, true],
      ['parse: Kuh is refused (Dehnungs-h)', 'refuse', () => (parse('Kuh').refuse ? ['refuse'] : [])],
      ['parse: Tee is refused (doubled vowel)', 'refuse', () => (parse('Tee').refuse ? ['refuse'] : [])],
      ['parse: Fuchs is refused (chs)', 'refuse', () => (parse('Fuchs').refuse ? ['refuse'] : [])],
      // the G2a review: direct speech in quotes, and the Merkwörter of stage 15 on
      ['three sentences on a page, one of them direct speech', 'F4', () => { const b = late(); b.pages[0] = 'Tim ruft: | „Danke, Lena!“ | Er liest. Er lacht.'; return checkBook(b, lex); }],
      ['a stage-15 book lists nicht, die, sie, wie as words to read, never as Merkwörter', 'heart', () => (wordsOf({ series: 'first', stage: 15, title: 'Nicht', pages: ['Nicht die.', 'Nicht sie.', 'Nicht wie.'] }, lex).heart.length ? ['heart'] : []), true],
    ];
    let caught = 0;
    for (const [name, rule, run, mustPass] of P) { const got = run(); if (mustPass ? !got.length : got.some((m) => m.includes(rule))) caught++; else fail('POISON not caught: ' + name + ' (wanted ' + rule + '; got ' + (got.join(' | ') || 'nothing') + ')'); }
    const OK = [
      ['Stern: st says scht at the start', () => (parse('Stern').parse === 'st:scht e:e r:r n:n' ? [] : [JSON.stringify(parse('Stern'))])],
      ['Fenster: st inside the word is s + t', () => (/s:s t:t/.test(parse('Fenster').parse || '') ? [] : [JSON.stringify(parse('Fenster'))])],
      ['Hund: h at the start, d at the end says t', () => (parse('Hund').parse === 'h:h u:u n:n d:t' ? [] : [JSON.stringify(parse('Hund'))])],
      ['Schule: sch is one spelling', () => (parse('Schule').parse === 'sch:sch u:u l:l e:schwa' ? [] : [JSON.stringify(parse('Schule'))])],
      ['Buch: ch after u is the ach-Laut', () => (parse('Buch').parse === 'b:b u:u ch:ach' ? [] : [JSON.stringify(parse('Buch'))])],
      ['direct speech that ends a sentence: two sentences', () => { const b = late(); b.stage = 18; b.pages[0] = 'Tim ruft: | „Danke, Lena!“ | Er liest gleich los.'; return checkBook(b, lex).filter((m) => /^F4 page 1:/.test(m)); }],
      ['a stage-14 book keeps nicht and auch as Merkwörter (the 60 books as published)', () => { const h = wordsOf({ series: 'first', stage: 14, title: 'Nicht', pages: ['Nicht auch.', 'Nicht.', 'Auch.'] }, lex).heart; return h.length === 2 ? [] : ['heart: ' + h.join(' ')]; }],
      ['four printed lines of 22 characters', () => lineFit('Das Lama ist rosa, Lea | und das Lama ist lila. | Das Lama ist rosa | und lila.', 'page 1')],
      ['picture reader: a level H page of 17 words, four sentences, five lines, the longest of 21 characters', () => { const b = booklet('H'); b.pages[0] = 'Der Hund ist hier. Da | ist der Hund. | Der Hund ist da. | Er ist hier | und da.'; return checkBook(b, lex).filter((m) => /^(T3|T4|F7) page 1[: ]/.test(m)); }],
    ];
    for (const [name, run] of OK) { const got = run(); if (got.length) fail('POISON (must pass) refused: ' + name + ' (' + got.join(' | ') + ')'); else caught++; }
    console.log(caught + ' of ' + (P.length + OK.length) + ' poisons caught (' + OK.length + ' of them must pass)');
  }
  console.log(fails ? fails + ' problem(s)' : 'readers de: ' + Object.keys(lex).length + ' words, ' + books.length + ' books (' + books.filter((b) => b.series === 'first').length + ' decodable, ' + books.filter((b) => b.series === 'theme').length + ' picture readers); all gates pass');
  process.exit(fails ? 1 : 0);
}
