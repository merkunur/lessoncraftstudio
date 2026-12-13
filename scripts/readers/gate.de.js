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
 * Rules, Bilderlesebücher (picture readers, Lesestufe A, B or C): T1 to T3 as in the English gate (gate.js).
 * In a page's text " | " marks the line break on the printed page.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const SCOPE = require('./scope.de.js');
const { WORDS, NAMES, PARSES, RARE, CARE } = require('./words.de.js');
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
const sentences = (text) => plain(text).replace(/[„“"][^“”"]*[“”"]/g, 'Q').split(/[.!?]+/).map((x) => x.trim()).filter(Boolean).length;

function refuseFirst(tok, stage, lex) {
  const w = norm(tok); const hs = heartStage.get(w); const e = lex[w];
  if (e && e.stage <= stage) return null;
  if (hs !== undefined && hs <= stage) return null;
  if (e) return '"' + tok + '" is read from stage ' + e.stage;
  if (hs !== undefined) return '"' + tok + '" is a Merkwort of stage ' + hs;
  return '"' + tok + '" is not in the word list';
}
// the picture readers: what a child of the level reads on sight; the level's stage for everything else
const LEVELS = {
  A: { stage: 6, words: 6, sentences: 1, sight: ['ich', 'sehe', 'ein', 'eine', 'einen', 'der', 'die', 'das', 'ist', 'hier', 'mein', 'meine', 'und', 'mag', 'groß', 'klein'] },
  B: { stage: 11, words: 8, sentences: 1, sight: ['du', 'er', 'sie', 'es', 'wir', 'hat', 'auch', 'nicht', 'ja', 'nein', 'auf', 'im', 'in', 'mit', 'zu', 'wo', 'viele', 'sind', 'kann'] },
  C: { stage: 14, words: 9, sentences: 2, sight: ['was', 'wer', 'gern', 'isst', 'frisst', 'alle', 'kommt', 'dann', 'jetzt', 'heute', 'oben', 'unten', 'sehr', 'fährt', 'fliegt', 'wohnt', 'schläft'] },
};
const sightOf = (level) => { const out = new Set(); for (const k of Object.keys(LEVELS)) { for (const w of LEVELS[k].sight) out.add(w.toLowerCase()); if (k === level) break; } return out; };
const special = (w, b) => ((RARE.includes(w) || CARE.includes(w)) && !(b.allow || []).includes(w) ? (RARE.includes(w) ? 'a rare word' : 'a word that needs care') : null);
const TWO_FROM = 8;

function checkBook(b, lex) {
  const bad = [];
  if (!b.title || !Array.isArray(b.pages) || b.pages.length !== 3) bad.push('F4/T: a book has a title and three pages');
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
function wordsOf(b, lex) {
  const seen = new Set(); const out = { decodable: [], heart: [], sight: [], picture: [], new: [] };
  const stage = b.series === 'first' ? b.stage : LEVELS[b.level].stage; const sight = b.series === 'theme' ? sightOf(b.level) : new Set();
  const nw = new Set((b.newWords || []).map((x) => x.toLowerCase()));
  // a German noun keeps its capital on the companion page, as the book prints it
  const cased = new Map([...(b.newWords || []), ...(b.pics || []).flatMap((p) => p.words), ...((b.cover && b.cover.words) || [])].map((x) => [x.toLowerCase(), x]));
  for (const [i, text] of [b.title, ...b.pages].entries()) for (const t of tokens(text)) {
    const w = norm(t); if (seen.has(w)) continue; seen.add(w);
    const shown = (lex[w] && lex[w].name) || (lex[w] && lex[w].noun ? cap(w) : null) || cased.get(w) || w;
    const carried = b.series === 'theme' && (i > 0 ? b.pics[i - 1].words : (b.cover.words || [])).map((x) => x.toLowerCase()).includes(w);
    if (b.series === 'first') (heartStage.has(w) && !(lex[w] && lex[w].stage <= stage) ? out.heart : out.decodable).push(shown);
    else if (nw.has(w)) out.new.push(shown); else if (carried) out.picture.push(shown); else if (sight.has(w)) out.sight.push(shown); else out.decodable.push(shown);
  }
  return out;
}
function warmUp(b, lex) {
  if (b.series !== 'first') return [];
  const inBook = new Set([b.title, ...b.pages].flatMap((t) => tokens(t).map(norm)));
  const pool = Object.keys(lex).filter((w) => lex[w].stage === b.stage && !lex[w].name && !inBook.has(w) && !RARE.includes(w) && !CARE.includes(w));
  const step = Math.max(1, Math.floor(pool.length / 6));
  return pool.filter((_, i) => i % step === 0).slice(0, 6).map((w) => (lex[w].noun ? cap(w) : w));
}
/** the letters of a stage, one pair a line (the companion page stacks them) */
const stageLines = (n) => stageName(n).split(', ').filter(Boolean);
module.exports = { stageLines, SCOPE, LEVELS, buildLexicon, checkBook, checkLexicon, wordsOf, warmUp, stageName, refuseFirst, tokens, plain, heartStage, parse };

if (require.main === module) {
  const arg = (k) => process.argv.includes('--' + k);
  const built = buildLexicon();
  const text = JSON.stringify(built, null, 1) + '\n';
  if (arg('write')) { fs.writeFileSync(LEX_FILE, text); console.log('lexicon: ' + Object.keys(built).length + ' words → ' + path.relative(process.cwd(), LEX_FILE)); process.exit(0); }
  let fails = 0; const fail = (m) => { fails++; console.log('FAIL  ' + m); };
  if (!fs.existsSync(LEX_FILE) || fs.readFileSync(LEX_FILE, 'utf8').replace(/\r\n/g, '\n') !== text) fail('L1 lexicon.de.json is not what the word list writes (node scripts/readers/gate.de.js --write)');
  const lex = fs.existsSync(LEX_FILE) ? JSON.parse(fs.readFileSync(LEX_FILE, 'utf8')) : built;
  for (const m of checkLexicon(lex)) fail(m);
  const books = require('./books.de.js');
  const ids = new Set();
  for (const b of books) { if (ids.has(b.id)) fail(b.id + ' stands twice'); ids.add(b.id); for (const m of checkBook(b, lex)) fail(b.id + ': ' + m); }
  if (arg('list')) for (const b of books) { const w = wordsOf(b, lex); console.log('\n' + b.id + ' [' + (b.series === 'first' ? 'Stufe ' + b.stage + ': ' + stageName(b.stage) : 'Lesestufe ' + b.level) + '] ' + b.title + '\n  ' + b.pages.map(plain).join(' / ') + '\n  ' + Object.entries(w).filter(([, v]) => v.length).map(([k, v]) => k + ': ' + v.join(' ')).join(' · ') + (b.series === 'first' ? '\n  warm up: ' + warmUp(b, lex).join(' ') : '')); }
  if (arg('poison')) {
    const clone = (x) => JSON.parse(JSON.stringify(x));
    const early = () => clone(books.find((b) => b.series === 'first' && b.stage <= 5));
    const late = () => clone(books.find((b) => b.series === 'first' && b.stage >= TWO_FROM));
    const theme = () => clone(books.find((b) => b.series === 'theme' && b.level === 'A'));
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
      ['parse: Biene is never B-i-e-n-e (ie before stage 15)', 'stage', () => { const r = parse('Biene'); return r.parse && entryOf('Biene', r.parse).stage === 15 ? [] : ['stage ' + JSON.stringify(r)]; }, true],
      ['parse: Kuh is refused (Dehnungs-h)', 'refuse', () => (parse('Kuh').refuse ? ['refuse'] : [])],
      ['parse: Tee is refused (doubled vowel)', 'refuse', () => (parse('Tee').refuse ? ['refuse'] : [])],
      ['parse: Fuchs is refused (chs)', 'refuse', () => (parse('Fuchs').refuse ? ['refuse'] : [])],
    ];
    let caught = 0;
    for (const [name, rule, run, mustPass] of P) { const got = run(); if (mustPass ? !got.length : got.some((m) => m.includes(rule))) caught++; else fail('POISON not caught: ' + name + ' (wanted ' + rule + '; got ' + (got.join(' | ') || 'nothing') + ')'); }
    const OK = [
      ['Stern: st says scht at the start', () => (parse('Stern').parse === 'st:scht e:e r:r n:n' ? [] : [JSON.stringify(parse('Stern'))])],
      ['Fenster: st inside the word is s + t', () => (/s:s t:t/.test(parse('Fenster').parse || '') ? [] : [JSON.stringify(parse('Fenster'))])],
      ['Hund: h at the start, d at the end says t', () => (parse('Hund').parse === 'h:h u:u n:n d:t' ? [] : [JSON.stringify(parse('Hund'))])],
      ['Schule: sch is one spelling', () => (parse('Schule').parse === 'sch:sch u:u l:l e:schwa' ? [] : [JSON.stringify(parse('Schule'))])],
      ['Buch: ch after u is the ach-Laut', () => (parse('Buch').parse === 'b:b u:u ch:ach' ? [] : [JSON.stringify(parse('Buch'))])],
    ];
    for (const [name, run] of OK) { const got = run(); if (got.length) fail('POISON (must pass) refused: ' + name + ' (' + got.join(' | ') + ')'); else caught++; }
    console.log(caught + ' of ' + (P.length + OK.length) + ' poisons caught (' + OK.length + ' of them must pass)');
  }
  console.log(fails ? fails + ' problem(s)' : 'readers de: ' + Object.keys(lex).length + ' words, ' + books.length + ' books (' + books.filter((b) => b.series === 'first').length + ' decodable, ' + books.filter((b) => b.series === 'theme').length + ' picture readers); all gates pass');
  process.exit(fails ? 1 : 0);
}
