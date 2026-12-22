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
 *   Words the spelling does not tell (review 2026-12-21; the frozen list of the 60 live books keeps its old readings):
 *     HARD: a hard k, g or sk before a soft vowel (kö, kille, kex, Gittan, skiss) is in no stage: such a word is never read by
 *     rule, only as a hjärtord, ordbild or picture word. SHORT_ONE: a short vowel before one consonant (vän, hos, tröja) or a
 *     long one before a last m (kram) needs its parse in PARSES. o reads å before a doubled consonant (boll, hoppar) and in the
 *     last syllable -on (ögon, lingon); any other stressed o is an o only in a word O_AS_O knows (sol, orm), else PARSES says it.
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
 *       (steg 10 to 15, 2026-12-21: books of årskurs 2, so a page may have three sentences, 18 words and five lines)
 *   F5  a rare word or a word that needs care (words.sv.js RARE, CARE) stands only where the book allows it
 *   F6  the warm-up of the Read and Talk page is six words. The 60 first books take them from the word list of the 60
 *       (LIVE: a word a later batch adds never changes a page that is live); every later book names its own six
 *       (`warm`), each readable at its stage, at least three of the stage itself, none of them printed in the book
 *   F8  the frame the child draws in keeps 110 px or more on the printed page
 * Rules, småböcker med bilder (picture readers, nivå A to I in LEVELS): T1 to T3 as in the English gate (gate.js); a
 *       book has its level's number of pages (three; G to I seven: the booklet of two sheets, reader-book.js)
 * Rules of every book (2026-12-21, as the German gate):
 *   F7  a page has at most four printed lines of at most 22 characters each; F to I and steg 10 to 15 five
 *   T4  a picture-reader page of five lines, and every booklet page, keeps its picture at 140 px or more on the printed
 *       page: a five-line page passes only when its longest line holds 21 or 22 characters
 *   S1  an ordbild stands in one level only (a level reads those of every level before it)
 *   Direct speech stands in ”…”: a mark inside it ends the sentence only when the next word has a capital
 *       (”Kom!” ropar Leo. = one sentence; Leo ropar: ”Kom!” Alla kommer. = two)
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

/** a hard k, g or sk before a soft vowel (and a hard g after l or r): exceptions no stage of the scope teaches */
const HARD = new Set(('kö kön köer köerna köa köar kille killen killar killarna kex kexet kexen kiosk kiosken kilo kilon keps kepsen kepsar kennel kebab kiwi kivi keso kick kicka kickar ' +
  'kiss kisset kisse kissen kissa kissar ketchup kit kim kevin kian kenny kelly gem gemet gittan gecko gecon olga helga algot birgitta margareta algebra skiss skissa skissar skissen skelett skelettet sketch skippa skippar').split(' '));
/** the length of the stressed vowel is not what the rule says: short before one consonant, or long before a last m */
const SHORT_ONE = new Set(('vän hos han man men den en in min din sin än kan mun hon hen igen april son sån nån hade cykel cykeln titel kapitel tröja tröjan tröjor höjer höja böjer böja ' +
  'lim kram kräm dam lam tam stim problem system bekväm').split(' '));
/** a sound no rule of the scope gives (sk or g inside the word, a silent letter) */
const OTHERWISE = new Set('kanske människa människan människor maskin maskinen garage energi någon något några aldrig morgon morgonen'.split(' '));
/** the stressed o that is an o (sol, orm), word by word heard; every other one needs its parse (storm, koja, korg are read å) */
const O_AS_O = /^(sol|mor$|mormor|morfar|morot|moster|mos$|ros$|rose|roso|ost|stor$|stora|store|stort|stol$|stole|stolar|nos|mot|emot|fot|kos?$|kor$|korna$|kon$|skol|jo$|jord|ropa|skog|god|sopa|bok|bo$|bor$|bord|boet|bodde|bonde|citron|ror$|orm|torn|ont|tom$|tomt$|tomma|fort|skor$|skorna|skon$|krok|modig|nog$|blomm|skjort|kjol|gjort|horn|ihop|oro|bror|storebror|sota$|omar$|ton(en)?$|toan?$|sko$|skotjuv|koka|flod|stod$|ord(en|et)?$|domar|odla|tog$|ropet|prova|grod|blod|moas?$|noras?$|noel$|noas?$)/;
/** the parse by rule: { parse } or { refuse } with the reason; `old`: as the 60 live books were read */
function parse(word, stress = STRESS, old = false) {
  const w = word.toLowerCase(); const stressAt = stress[w] || 1;
  if (!old && HARD.has(w)) return { refuse: 'a hard k or g before a soft vowel (kö, Gittan): in no stage; hjärtord, ordbild or picture word only' };
  if (!old && SHORT_ONE.has(w)) return { refuse: 'the length of the vowel does not show (vän short, kram long): give its parse in PARSES' };
  if (!old && OTHERWISE.has(w)) return { refuse: 'sounds otherwise than it is spelled (kanske): a hjärtord or ordbild, or give its parse in PARSES' };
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
      let snd = short ? c : c + c;
      if (!old && c === 'o') {
        if (vowelsSeen === stressAt && /^(ck|bb|ff|gg|ll|pp|rr|ss|tt)/.test(run)) snd = 'å';                     // boll, hoppar
        else if (vowelsSeen === stressAt && !O_AS_O.test(w)) return { refuse: 'an o that is read o (orm) or å (storm): add the word to O_AS_O or give its parse in PARSES' };
        else if (vowelsSeen > stressAt && run === 'n' && atEnd) snd = 'å';                                      // ögon, lingon
      }
      out.push((vowelsSeen === stressAt && stressAt > 1 ? STRESS_MARK : '') + c + ':' + snd); i++; continue;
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
function buildLexicon(L = { WORDS, NAMES, PARSES, STRESS }) {
  const lex = {}; const refused = [];
  for (const word of [...L.WORDS, ...L.NAMES]) {
    const key = word.toLowerCase();
    const r = L.PARSES[key] && (L.old || !HARD.has(key)) ? { parse: L.PARSES[key] } : parse(word, L.STRESS, L.old);
    if (r.refuse) { refused.push('"' + word + '": ' + r.refuse); continue; }
    lex[key] = Object.assign({ parse: r.parse, stage: stageOfParse(r.parse) }, L.NAMES.includes(word) ? { name: word } : {});
  }
  if (refused.length) throw new Error('words.sv.js holds words the scope cannot read: ' + refused.join('; '));
  return lex;
}
const tokens = (text) => text.replace(/[”“"’'!?.,:;–—…|()]/g, ' ').split(/\s+/).filter(Boolean);
const norm = (t) => t.toLowerCase();
const plain = (text) => text.replace(/\s*\|\s*/g, ' ');
// a speech in ”…” counts as one word; its last mark ends the sentence only where a new one follows (a capital, or a new speech)
const sentences = (text) => plain(text).replace(/[”“"]([^”“"]*)[”“"](?=(\s*.)?)/gu, (m, inner, next) => (/[.!?…]\s*$/.test(inner) && next && /[\p{Lu}”“"]/u.test(next) ? 'Q.' : 'Q')).split(/[.!?]+/).map((x) => x.trim()).filter(Boolean).length;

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
// D to I (2026-12-21): D and E åk 1 (the spring), F åk 1-2, G and H åk 2, I åk 2-3 (`grades`, for the hubs and the grade
// of each book). D to F are one sheet (three pages), G to I a booklet (`pages`: a cover and seven); `lines`: F to I five.
// Their ordbilder are frequent Swedish words the child meets in every book before, or without ever, reading them by rule:
// the tj-, sj- and j-ljud (köper, själv, gör, igen), the ng-ljud (många), the silent letters (roligt, morgon, aldrig,
// världen) and, from G on, loan words (choklad, station, museum). MEASURED FIT (stage-p/sv/rdr1/measure.js): a printed line
// holds 22 characters, and Swedish of åk 1-3 has 5 to 6 characters a word with its space, so a line holds about four words.
// Four lines hold D's 10 and E's 12 words (picture 150 px and more), five lines F's 14, G's 16 and H's 18 (141 px and
// more); I's 20 fit only where the words are short. 22 words need six lines (111 px): F7 and T4 refuse that page.
const LEVELS = {
  A: { stage: 4, words: 6, sentences: 1, sight: ['jag', 'en', 'ett', 'titta', 'här', 'är', 'det', 'och', 'min', 'mitt', 'mina', 'har', 'stor', 'stort', 'liten', 'litet'] },
  B: { stage: 7, words: 8, sentences: 1, sight: ['du', 'han', 'hon', 'vi', 'kan', 'vill', 'inte', 'också', 'ja', 'nej', 'på', 'i', 'med', 'till', 'dig', 'mig', 'vem', 'var', 'den', 'de', 'bor', 'kommer', 'alla', 'där', 'som'] },
  C: { stage: 9, words: 9, sentences: 2, sight: ['vad', 'idag', 'sedan', 'nu', 'men', 'uppe', 'nere', 'mycket', 'äter', 'dricker', 'sover', 'simmar', 'springer', 'hoppar', 'flyger', 'åker', 'gärna', 'när', 'säger', 'får', 'åt', 'sitter', 'tittar', 'finns'] },
  D: { stage: 11, words: 10, sentences: 2, grades: [1, 1], sight: ['många', 'länge', 'gång', 'ger', 'gör', 'göra', 'kör', 'köper', 'sjunger', 'själv', 'sju', 'gillar', 'igen', 'något', 'några', 'morgon', 'roligt', 'djur', 'djuret'] },
  E: { stage: 13, words: 12, sentences: 2, grades: [1, 1], sight: ['köpa', 'känner', 'känns', 'tjugo', 'ge', 'gick', 'genom', 'gjort', 'hjälp', 'hjälpa', 'hjälper', 'tjock', 'djuren', 'kanske', 'aldrig', 'tidigt', 'morgonen', 'färdigt', 'berg', 'färg', 'färger'] },
  F: { stage: 15, words: 14, sentences: 3, lines: 5, grades: [1, 2], sight: ['viktigt', 'riktigt', 'försiktigt', 'plötsligt', 'människa', 'människor', 'värld', 'världen', 'trädgård', 'trädgården', 'godis', 'choklad', 'någonting', 'någonstans', 'ingenting'] },
  G: { stage: 15, words: 16, sentences: 3, lines: 5, pages: 7, grades: [2, 2], sight: ['station', 'stationen', 'lektion', 'lektionen', 'maskin', 'maskinen', 'dusch', 'duschar', 'match', 'matchen', 'chef', 'chaufför', 'skridskor', 'farligt', 'vanligt', 'ledigt', 'härligt'] },
  H: { stage: 15, words: 18, sentences: 4, lines: 5, pages: 7, grades: [2, 2], sight: ['bageri', 'bageriet', 'giraff', 'giraffen', 'schema', 'schemat', 'restaurang', 'garage', 'garaget', 'dessert', 'portion', 'kilo', 'kilometer', 'ordentligt', 'egentligen'] },
  I: { stage: 15, words: 20, sentences: 4, lines: 5, pages: 7, grades: [2, 3], sight: ['museum', 'museet', 'energi', 'expedition', 'tradition', 'journalist', 'ingenjör', 'generation', 'religion', 'information', 'dinosaurie', 'dinosaurier', 'astronaut', 'astronauten', 'Europa', 'passagerare', 'clown'] },
};
const sightOf = (level) => { const out = new Set(); for (const k of Object.keys(LEVELS)) { for (const w of LEVELS[k].sight) out.add(w.toLowerCase()); if (k === level) break; } return out; };
const special = (w, b) => { const L = isLive(b) ? LIVE : { RARE, CARE }; return (L.RARE.includes(w) || L.CARE.includes(w)) && !(b.allow || []).includes(w) ? (L.RARE.includes(w) ? 'a rare word' : 'a word that needs care') : null; };
const TWO_FROM = 7;
/** what a page of a decodable book holds at most: the books of årskurs 2 (steg 10 to 15) more than those of årskurs 1 */
const LONG_FROM = 10;
const roomOf = (stage) => (stage >= LONG_FROM ? { words: 18, sentences: 3, lines: 5 } : { words: 14, sentences: 2, lines: 4 });
/** F7, F8 and T4: the printed lines of a page and the picture (or the frame to draw in) they leave (reader-book.js: sizeOf, textH) */
const MAX_LINE = 22; const MAX_LINES = 4; const PAGE_H = 353; const PIC_MIN = 140; const FRAME_MIN = 110;
const linesOfPage = (text) => text.split('|').map((x) => x.trim());
const lineFit = (text, where, maxLines = MAX_LINES) => { const ls = linesOfPage(text); const bad = []; if (ls.length > maxLines) bad.push('F7 ' + where + ': ' + ls.length + ' lines (' + maxLines + ' at most)'); for (const l of ls) if ([...l].length > MAX_LINE) bad.push('F7 ' + where + ': the line "' + l + '" holds ' + [...l].length + ' characters (' + MAX_LINE + ' at most)'); return bad; };
const pagePic = (text) => { const ls = linesOfPage(text); const longest = Math.max(...ls.map((l) => [...l].length)); const size = Math.max(22, Math.min(30, Math.floor(296 / (longest * 0.6)))); return Math.min(PAGE_H - 62 - Math.ceil(ls.length * size * 1.3), 290); };
/** S1: an ordbild stands in one level only */
function checkLevels() { const bad = []; const seen = new Map(); for (const [k, L] of Object.entries(LEVELS)) for (const w of L.sight) { const x = w.toLowerCase(); if (seen.has(x)) bad.push('S1 ordbild "' + w + '" stands in level ' + seen.get(x) + ' and level ' + k); else seen.set(x, k); } return bad; }
/** THE 60 FIRST BOOKS ARE LIVE: what their pages print (warm-up, "Ljuda själv", "Hjärteord", a word with or without a capital) is
 *  read from their own word list, never from what a part adds (a part with the name Bo once took «bo» from four live warm-ups).
 *  A part's lists stand after the first ones (parts.js), so the first list ends at its last entry. */
const upTo = (list, last) => { const k = list.indexOf(last); if (k < 0) throw new Error('words.sv.js: «' + last + '», the last entry of the first 60 books, is gone'); return list.slice(0, k + 1); };
const firstOf = (map, last) => Object.fromEntries(upTo(Object.keys(map), last).map((k) => [k, map[k]]));
const LIVE = { old: true, WORDS: upTo(WORDS, 'tunga'), NAMES: upTo(NAMES, 'Misse'), PARSES: firstOf(PARSES, 'cykeln'), STRESS: firstOf(STRESS, 'ändå'), RARE: upTo(RARE, 'sal'), CARE: upTo(CARE, 'pias') };
const LIVE_LEX = buildLexicon(LIVE);
const LIVE_IDS = new Set(upTo(require('./books.sv.js').map((b) => b.id), 'kalas'));
const isLive = (b) => LIVE_IDS.has(b.id);

/** F6: the six warm-up words a later book names itself */
function checkWarm(b, lex) {
  if (!b.warm) return warmUp(b, lex).length < 6 ? ['F6: no six warm-up words (a book after the first 60 names its own: warm)'] : [];
  const bad = []; const inBook = new Set([b.title, ...(b.pages || [])].flatMap((t) => tokens(t).map(norm)));
  if (b.warm.length !== 6 || new Set(b.warm.map(norm)).size !== 6) bad.push('F6: ' + b.warm.length + ' warm-up words (six different ones)');
  for (const w of b.warm) { const e = lex[norm(w)]; if (!e) bad.push('F6: the warm-up word "' + w + '" is not in the word list'); else if (e.stage > b.stage) bad.push('F6: the warm-up word "' + w + '" is read from stage ' + e.stage); if (inBook.has(norm(w))) bad.push('F6: the warm-up word "' + w + '" stands in the book'); }
  if (b.warm.filter((w) => lex[norm(w)] && lex[norm(w)].stage === b.stage).length < 3) bad.push('F6: fewer than three warm-up words of stage ' + b.stage);
  return bad;
}
function checkBook(b, lex) {
  if (isLive(b)) lex = { ...lex, ...LIVE_LEX };
  const bad = [];
  const LV = b.series === 'theme' ? LEVELS[b.level] : null; const nPages = (LV && LV.pages) || 3;
  const maxLines = LV ? LV.lines || MAX_LINES : roomOf(b.stage).lines;
  if (!b.title || !Array.isArray(b.pages) || b.pages.length !== nPages) bad.push('F4/T: a book has a title and ' + nPages + ' pages');
  for (const [i, text] of (b.pages || []).entries()) {
    bad.push(...lineFit(text, 'page ' + (i + 1), maxLines));
    const px = pagePic(text);
    if (LV && (LV.pages || linesOfPage(text).length > MAX_LINES) && px < PIC_MIN) bad.push('T4 page ' + (i + 1) + ': the text leaves the picture ' + px + ' px (' + PIC_MIN + ' at least: fewer lines, or a longest line of 21 or 22 characters)');
    if (b.series === 'first' && px < FRAME_MIN) bad.push('F8 page ' + (i + 1) + ': the text leaves the frame ' + px + ' px (' + FRAME_MIN + ' at least: fewer or longer lines)');
  }
  if (!Array.isArray(b.talk) || b.talk.length < 2 || b.talk.length > 3 || !b.note) bad.push('a book has two or three talk questions and a teacher note');
  for (const [i, text] of (b.pages || []).entries()) if (/\|\s*\S+[.!?"”]*\s*$/.test(text) && tokens(text.split('|').pop()).length < 2) bad.push('page ' + (i + 1) + ': the last line holds one word alone');
  if (b.series === 'first') {
    if (!SCOPE.stages.some((s) => s.n === b.stage)) bad.push('no stage ' + b.stage);
    const room = roomOf(b.stage);
    bad.push(...checkWarm(b, lex));
    for (const [i, text] of [b.title, ...(b.pages || [])].entries()) {
      const ts = tokens(text);
      if (i > 0 && (ts.length < 2 || ts.length > room.words)) bad.push('F4 page ' + i + ': ' + ts.length + ' words');
      if (i > 0 && sentences(text) > room.sentences) bad.push('F4 page ' + i + ': ' + sentences(text) + ' sentences');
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
/** names of the book that no name list holds (Kiruna, Nobelpriset, Alströmer): a word the book prints with a capital inside a sentence and
 *  never small. The word list prints them as the book does (2026-12-22: "oslo", "stockholm" stood on the page). */
function capitalNames(b) {
  const out = new Map(); const small = new Set();
  for (const text of [b.title, ...b.pages]) {
    const flat = plain(text).replace(/\s+/g, ' ').trim();
    for (const m of flat.matchAll(/\p{L}[\p{L}\p{M}-]*/gu)) {
      const w = m[0]; if (w === w.toLowerCase()) { small.add(w); continue; }
      const before = flat.slice(0, m.index).trimEnd();
      if (before && !/[.!?:…”"–]$/u.test(before)) out.set(w.toLowerCase(), w);
    }
  }
  for (const w of small) out.delete(w);
  return out;
}
function wordsOf(b, lex) {
  const proper = isLive(b) ? new Map() : capitalNames(b);
  if (isLive(b)) lex = LIVE_LEX;
  const seen = new Set(); const out = { decodable: [], heart: [], sight: [], picture: [], new: [] };
  const stage = b.series === 'first' ? b.stage : LEVELS[b.level].stage; const sight = b.series === 'theme' ? sightOf(b.level) : new Set();
  const nw = new Set((b.newWords || []).map((x) => x.toLowerCase()));
  for (const [i, text] of [b.title, ...b.pages].entries()) for (const t of tokens(text)) {
    const w = norm(t); if (seen.has(w)) continue; seen.add(w);
    const shown = (lex[w] && lex[w].name) || proper.get(w) || w;
    const carried = b.series === 'theme' && (i > 0 ? b.pics[i - 1].words : (b.cover.words || [])).map((x) => x.toLowerCase()).includes(w);
    if (b.series === 'first') (heartStage.has(w) && !(lex[w] && lex[w].stage <= stage) ? out.heart : out.decodable).push(shown);
    else if (nw.has(w)) out.new.push(shown); else if (carried) out.picture.push(shown); else if (sight.has(w)) out.sight.push(shown); else out.decodable.push(shown);
  }
  return out;
}
function warmUp(b, lex) {
  if (b.series !== 'first') return [];
  if (b.warm) return b.warm;
  const inBook = new Set([b.title, ...b.pages].flatMap((t) => tokens(t).map(norm)));
  const pool = Object.keys(LIVE_LEX).filter((w) => LIVE_LEX[w].stage === b.stage && !LIVE_LEX[w].name && !inBook.has(w) && !LIVE.RARE.includes(w) && !LIVE.CARE.includes(w) && !heartStage.has(w));
  const step = Math.max(1, Math.floor(pool.length / 6));
  return pool.filter((_, i) => i % step === 0).slice(0, 6);
}
module.exports = { stageLines, SCOPE, LEVELS, checkLevels, lineFit, pagePic, sentences, buildLexicon, checkBook, checkLexicon, wordsOf, warmUp, stageName, refuseFirst, tokens, plain, heartStage, parse, stageOfParse };

if (require.main === module) {
  const arg = (k) => process.argv.includes('--' + k);
  const built = buildLexicon();
  const text = JSON.stringify(built, null, 1) + '\n';
  if (arg('write')) { fs.writeFileSync(LEX_FILE, text); console.log('lexicon: ' + Object.keys(built).length + ' words → ' + path.relative(process.cwd(), LEX_FILE)); process.exit(0); }
  let fails = 0; const fail = (m) => { fails++; console.log('FAIL  ' + m); };
  if (!fs.existsSync(LEX_FILE) || fs.readFileSync(LEX_FILE, 'utf8').replace(/\r\n/g, '\n') !== text) fail('L1 lexicon.sv.json is not what the word list writes (node scripts/readers/gate.sv.js --write)');
  const lex = fs.existsSync(LEX_FILE) ? JSON.parse(fs.readFileSync(LEX_FILE, 'utf8')) : built;
  for (const m of checkLexicon(lex)) fail(m);
  for (const m of checkLevels()) fail(m);
  const books = require('./books.sv.js');
  const ids = new Set();
  for (const b of books) { if (ids.has(b.id)) fail(b.id + ' stands twice'); ids.add(b.id); for (const m of checkBook(b, lex)) fail(b.id + ': ' + m); }
  if (arg('list')) for (const b of books) { const w = wordsOf(b, lex); console.log('\n' + b.id + ' [' + (b.series === 'first' ? 'steg ' + b.stage + ': ' + stageName(b.stage) : 'nivå ' + b.level) + '] ' + b.title + '\n  ' + b.pages.map(plain).join(' / ') + '\n  ' + Object.entries(w).filter(([, v]) => v.length).map(([k, v]) => k + ': ' + v.join(' ')).join(' · ') + (b.series === 'first' ? '\n  warm up: ' + warmUp(b, lex).join(' ') : '')); }
  if (arg('poison')) {
    const clone = (x) => JSON.parse(JSON.stringify(x));
    const early = () => clone(books.find((b) => b.series === 'first' && b.stage <= 4));
    const late = () => clone(books.find((b) => b.series === 'first' && b.stage >= TWO_FROM));
    const theme = () => clone(books.find((b) => b.series === 'theme' && b.level === 'A'));
    // a picture reader of a later level made from a level A book: its pages of plain words, a booklet with seven of them
    const ofLevel = (lv, page) => { const b = theme(); const n = LEVELS[lv].pages || 3; b.level = lv; b.newWords = []; b.title = 'Här är den'; b.pics = Array.from({ length: n }, () => ({ ...b.cover, words: ['räv'] })); b.pages = Array.from({ length: n }, () => 'Här är en räv.'); if (page) b.pages[0] = page; return b; };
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
      // (2026-12-21) the line fit, the page counts, the levels D to I, the room and the warm-up of the later decodable books
      ['a line of 23 characters', 'F7', () => { const b = early(); b.pages[0] = 'Solen är stor och röd nu. | Solen är stor.'; return checkBook(b, lex); }],
      ['five printed lines at stage 9', 'F7', () => { const b = late(); b.stage = 9; b.pages[0] = 'Pia går | ut nu. | Pia går | ut nu | med Sota.'; return checkBook(b, lex); }],
      ['six printed lines at stage 12', 'F7', () => { const b = late(); b.stage = 12; b.pages[0] = 'Pia går | ut nu. | Pia går | ut nu | med Sota | i parken.'; return checkBook(b, lex); }],
      ['nineteen words on a page of stage 12', 'page 1: 19 words', () => { const b = late(); b.stage = 12; b.pages[0] = 'Pia går ut nu och Pia | går ut nu och Pia går | ut nu. Pia ler nu | och ler.'; return checkBook(b, lex); }],
      ['four sentences on a page of stage 12', 'F4', () => { const b = late(); b.stage = 12; b.pages[0] = 'Pia går. Pia ler. | Pia går. Pia ler.'; return checkBook(b, lex); }],
      ['three sentences at stage 9, one of them direct speech', 'F4', () => { const b = late(); b.stage = 9; b.pages[0] = 'Pia ropar: | ”Sota!” | Sota ser Pia. | Pia ler nu.'; return checkBook(b, lex); }],
      ['five short lines at stage 12 (larger type: the frame under 110 px)', 'F8', () => { const b = late(); b.stage = 12; b.pages[0] = 'Pia går. | Pia ler. | Pia går | och går | med Sota.'; return checkBook(b, lex); }],
      ['a book of stage 14 without its own warm-up words', 'F6', () => { const b = late(); b.stage = 14; delete b.warm; return checkBook(b, lex); }],
      ['a warm-up word of a later stage', 'F6: the warm-up word "glass"', () => { const b = late(); b.stage = 7; b.warm = ['by', 'gul', 'park', 'dyka', 'tyg', 'glass']; return checkBook(b, lex); }],
      ['a warm-up word that stands in the book', 'stands in the book', () => { const b = late(); b.stage = 7; b.warm = ['by', 'gul', 'park', 'dyka', 'tyg', 'mus']; b.pages[0] = 'Pia ser en mus. | Musen är gul.'; return checkBook(b, lex); }],
      ['a warm-up with two words of the stage', 'fewer than three', () => { const b = late(); b.stage = 7; b.warm = ['by', 'gul', 'sol', 'mus', 'ris', 'hus']; return checkBook(b, lex); }],
      ['picture reader: five printed lines at level D', 'F7', () => checkBook(ofLevel('D', 'Här | är en | räv nu. | Räven | är här.'), lex)],
      ['picture reader: six printed lines at level F', 'F7', () => checkBook(ofLevel('F', 'Här | är en | räv nu. | Räven | är här | och där.'), lex)],
      ['picture reader: eleven words at level D', 'page 1: 11 words', () => checkBook(ofLevel('D', 'Här är en räv och här | är en räv här nu.'), lex)],
      ['picture reader: thirteen words at level E', 'page 1: 13 words', () => checkBook(ofLevel('E', 'Här är en räv och här | är en räv här | nu och där.'), lex)],
      ['picture reader: fifteen words at level F', 'page 1: 15 words', () => checkBook(ofLevel('F', 'Här är en räv och här | är en räv här och | där är den nu.'), lex)],
      ['picture reader: seventeen words at level G', 'page 1: 17 words', () => checkBook(ofLevel('G', 'Här är en räv och här | är en räv här och | där är den nu | och nu.'), lex)],
      ['picture reader: nineteen words at level H', 'page 1: 19 words', () => checkBook(ofLevel('H', 'Här är en räv och här | är en räv här och | där är den nu här | och är där.'), lex)],
      ['picture reader: twenty-one words at level I', 'page 1: 21 words', () => checkBook(ofLevel('I', 'Här är en räv och här | är en räv här och | där är den nu här | och är där och nu.'), lex)],
      ['picture reader: three sentences at level E', 'T3', () => checkBook(ofLevel('E', 'Här är en räv. | Den är här. | Den är stor.'), lex)],
      ['picture reader: four sentences at level G', 'T3', () => checkBook(ofLevel('G', 'Här är en räv. | Den är här. Den är där. | Den är stor.'), lex)],
      ['picture reader: five sentences at level I', 'T3', () => checkBook(ofLevel('I', 'Här är en räv. | Den är här. | Den är där. Den är här. | Den är stor.'), lex)],
      ['picture reader: a level G book of three pages', '7 pages', () => { const b = ofLevel('G'); b.pages = b.pages.slice(0, 3); b.pics = b.pics.slice(0, 3); return checkBook(b, lex); }],
      ['picture reader: a level F book of seven pages', '3 pages', () => { const b = ofLevel('G'); b.level = 'F'; return checkBook(b, lex); }],
      ['picture reader: five short lines at level F (the picture under 140 px)', 'T4', () => checkBook(ofLevel('F', 'Här är | en räv. | Den är | här nu | och där.'), lex)],
      ['picture reader: five short lines at level H (the picture under 140 px)', 'T4', () => checkBook(ofLevel('H', 'Här är | en räv. | Den är | här nu | och där.'), lex)],
      ['picture reader: an ordbild of level E at level D', 'T1', () => checkBook(ofLevel('D', 'Kanske är det en räv.'), lex)],
      ['picture reader: an ordbild of level I at level H', 'T1', () => checkBook(ofLevel('H', 'Räven är på museum.'), lex)],
      ['an ordbild in two levels', 'S1', () => { const keep = LEVELS.E.sight; LEVELS.E.sight = [...keep, 'många']; const r = checkLevels(); LEVELS.E.sight = keep; return r; }],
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
      ['a heart word is refused before its stage (någon at stage 8)', 'heart word', () => [refuseFirst('någon', 8, lex) || '']],
      ['parse: choklad is refused (ch)', 'refuse', () => (parse('choklad').refuse ? ['refuse'] : [])],
      ['parse: zoo is refused (a doubled vowel)', 'refuse', () => (parse('zoo').refuse ? ['refuse'] : [])],
      ['parse: pizza is refused (zz)', 'refuse', () => (parse('pizza').refuse ? ['refuse'] : [])],
      ['parse: cola is refused (c says k)', 'refuse', () => (parse('cola').refuse ? ['refuse'] : [])],
      ['parse: roligt is refused (silent g)', 'refuse', () => (parse('roligt').refuse ? ['refuse'] : [])],
    ];
    let caught = 0;
    const refusal = (w) => { const r = parse(w); return r.refuse ? [r.refuse] : ['read ' + r.parse]; };
    P.push(
      ...['kö', 'kille', 'kex', 'Gittan', 'skiss'].map((w) => ['a hard k or g before a soft vowel is never read by rule: ' + w, 'a hard k or g', () => refusal(w)]),
      ['a hard k stays out even with a parse of its own', 'a hard k or g', () => { try { buildLexicon({ WORDS: ['kö'], NAMES: [], PARSES: { kö: 'k:k ö:öö' }, STRESS: {} }); return []; } catch (e) { return [e.message]; } }],
      ...['vän', 'hos', 'tröja', 'igen', 'kram'].map((w) => ['the length of the vowel does not show: ' + w, 'the length of the vowel', () => refusal(w)]),
      ...['storm', 'korg', 'lova', 'kol'].map((w) => ['an o nobody has heard yet: ' + w, 'read o (orm) or å', () => refusal(w)]),
      ['kanske by rule', 'sounds otherwise', () => refusal('kanske')],
      ['an o read å (päron) waits for stage 10', 'stage 10', () => ['stage ' + stageOfParse(parse('päron').parse)]],
      ['a short vowel before one consonant (vän, hos) waits for stage 10', 'stages 10 10', () => ['stages ' + lex['vän'].stage + ' ' + lex.hos.stage]]);
    for (const [name, rule, run] of P) { const got = run(); if (got.some((m) => m.includes(rule))) caught++; else fail('POISON not caught: ' + name + ' (wanted ' + rule + '; got ' + (got.join(' | ') || 'nothing') + ')'); }
    const want = (word, p, s) => () => { const r = parse(word); return r.parse === p && stageOfParse(r.parse) === s ? [] : [JSON.stringify(r) + ' stage ' + (r.parse ? stageOfParse(r.parse) : '-')]; };
    const OK = [
      ['orm: an o heard as o', want('orm', 'o:o r:r m:m', 3)],
      ['boll: o before a doubled consonant is read å', want('boll', 'b:b o:å ll:l', 11)],
      ['ögon: the last syllable -on is read å', want('ögon', 'ö:öö g:g o:å n:n', 10)],
      ['citron: a stressed -on stays a long o', want('citron', 'c:s i:i t:t r:r ˈo:oo n:n', 9)],
      ['a name, a hjärtord and rare words added by a part leave the 60 live books as they are', () => { const L2 = { ...lex, bo: { ...lex.bo, name: 'Bo' }, sol: { ...lex.sol, name: 'Sol' }, kom: { parse: PARSES.som, stage: 1 } }; return books.filter(isLive).filter((b) => JSON.stringify([warmUp(b, L2), wordsOf(b, L2), checkBook(b, L2)]) !== JSON.stringify([warmUp(b, LIVE_LEX), wordsOf(b, LIVE_LEX), []])).map((b) => b.id); }],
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
      ['direct speech that goes on with its verb is one sentence', () => (sentences('”Kom!” ropar Pia.') === 1 ? [] : [String(sentences('”Kom!” ropar Pia.'))])],
      ['direct speech that ends its sentence: two sentences', () => (sentences('Pia ropar: | ”Kom nu!” | Alla kommer.') === 2 ? [] : [String(sentences('Pia ropar: | ”Kom nu!” | Alla kommer.'))])],
      ['a page of 18 words, three sentences and five lines at stage 12', () => { const b = late(); b.stage = 12; b.pages[0] = 'Pia går ut med Sota. | De går till parken nu | och Sota gräver | i sanden. | Pia ler nu.'; return checkBook(b, lex).filter((m) => /^(F4|F7|F8) page 1:/.test(m)); }],
      ['a level H page of 18 words, four sentences and five lines', () => checkBook(ofLevel('H', 'Här är en stor räv nu. | Den är här nu. | Den är stor. | Den är där | och här.'), lex)],
      ['a level I page of 20 words and four lines', () => checkBook(ofLevel('I', 'Här är en räv och här | är en räv. Den är nu | här och där. Den är | här nu.'), lex)],
      ['an ordbild of level D at level E', () => checkBook(ofLevel('E', 'En räv sjunger själv.'), lex)],
      ['every real book passes (the books that pass F1-F5 and T1-T3)', () => books.flatMap((b) => checkBook(b, lex))],
    ];
    for (const [name, run] of OK) { const got = run(); if (got.length) fail('POISON (must pass) refused: ' + name + ' (' + got.join(' | ') + ')'); else caught++; }
    console.log(caught + ' of ' + (P.length + OK.length) + ' poisons caught (' + OK.length + ' of them must pass)');
  }
  console.log(fails ? fails + ' problem(s)' : 'readers sv: ' + Object.keys(lex).length + ' words, ' + books.length + ' books (' + books.filter((b) => b.series === 'first').length + ' decodable, ' + books.filter((b) => b.series === 'theme').length + ' picture readers); all gates pass');
  process.exit(fails ? 1 : 0);
}
