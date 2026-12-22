#!/usr/bin/env node
/**
 * The decodability gate of the FRENCH readers, « Petits livres » (Daily Teaching System). Same interface as gate.js (the
 * English gate), gate.de.js and gate.sv.js, so the book engine (types/_shared/reader-book.js) takes the gate of the
 * book's language.
 *
 *   node scripts/readers/gate.fr.js            checks the word list, its parses and every book
 *   node scripts/readers/gate.fr.js --write    writes scripts/readers/lexicon.fr.json from words.fr.js (then read it)
 *   node scripts/readers/gate.fr.js --poison   proves each rule: a book or word made wrong on purpose must fail, and a
 *                                              word read right must pass
 *   node scripts/readers/gate.fr.js --read mars outil  prints how a word is read: BEFORE it goes into a part's word list
 *   node scripts/readers/gate.fr.js --list     prints every book with its words by kind (for the reviewer)
 *
 * French is read BY RULE (scope.fr.js: correspondances graphèmes-phonèmes in stages). From spelling to sound French is
 * regular, once three things are known: the digraphs, the letters that change with their neighbour (c, g, s, e, the
 * nasals), and the final letters that are not heard. A word is parsed into the scope's codes; its stage is the latest
 * stage its parse needs. No word gets a stage from a list.
 *
 * The rules of the parse, in their order:
 *   The end of the word. Final s, x, t, d, p, z are not heard (chat, nous, grand, loup, riz), nor c, g, b after a nasal
 *     (blanc, long, plomb): each prints grey and waits for stage 5. A final e is not heard when the word has another
 *     vowel (lune, amie, petites); in le, je, de it is. -er of a longer word, -ez say é, -et says è: stage 15 (mer, ver,
 *     cher keep their r). -ent is not heard in the plural verbs of ENT (words.fr.js).
 *   Digraphs, the longest first: eau, au, ou, oi, ai, ei, eu, œu, ain, ein, oin, ien, (vowel +) ill and il, ch, ph, th, gn, qu,
 *     gu before e and i, ge before a and o, tion.
 *   Nasals. a, e, i, o, u, y + n (or m before m, b, p and at the end of the word) are one sound only when no vowel and no
 *     n, m follows: bon but bonne, lapin but lapine.
 *   e says è before two consonants that do not begin a syllable together, before a doubled consonant and before a heard
 *     final consonant (merci, belle, sel): stage 8; else it is the e of le (petit, regarde).
 *   c, g before e, i, y say s, j (stage 14), else k, g (stage 7). s between two vowels says z (stage 10), ss never.
 *   Words the rules read wrongly carry their parse in words.fr.js (PARSES).
 *   A word whose sound the rules cannot know is REFUSED, never guessed (`unsure`, words.fr.js REFUSED): album, science, clown, a
 *     word in -ent that is listed neither as a verb nor as said.
 * Mots-outils (scope.fr.js `heart`) are read as whole words from their stage; one that becomes readable as spelled (une, dans,
 * avec, deux) is in the word list and counts as readable from that stage. An elided word (l’, d’, j’, qu’) is read with the word
 * after it, from the stage of its letter; c’ is a mot-outil.
 *
 * Rules, textes déchiffrables (series `first`, a book of stage N):
 *   F1  every word is in the list with its stage at most N, or a mot-outil of a stage at most N
 *   F2  a word outside the list is refused
 *   F4  a cover title and three pages; a page has one to three sentences and 2 to 14 words; from stage 7 on two or more;
 *       the title obeys F1 too
 *   F5  a rare word or a word that needs care (words.fr.js RARE, CARE) stands only where the book allows it
 *   F6  a compulsory liaison (les amis, un ours, nous avons) stands only where the book names it (`liaison`) and its note
 *       speaks of the liaison
 *   F7  a line holds at most 22 characters, a page at most the lines of its level (four; five from level F on)
 *   F8  six warm-up words, at least three of the stage; a later book may name its own six (`warm`)
 * Rules, livres illustrés (picture readers, niveau A to I): T1 to T3 as in the English gate (gate.js); T4 the text of a
 * booklet page or of a page of five lines leaves its picture 140 px or more.
 * Rules of the word list: L1 lexicon.fr.json is what the list writes; L2 every code is a correspondence of the scope and
 * the parse spells the word; L3 every word has a vowel sound.
 * Typography T5: a no-break space before ? ! : ; and inside « », the curly apostrophe.
 * In a page's text " | " marks the line break on the printed page.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const SCOPE = require('./scope.fr.js');
const LISTS = require('./words.fr.js');   // with the batches of parts/words.fr.*.js; LISTS.OWN = the file alone
const { REFUSED } = LISTS;
const LEX_FILE = path.join(__dirname, 'lexicon.fr.json');

const codeStage = new Map();
for (const s of SCOPE.stages) for (const g of s.gpc) if (!codeStage.has(g)) codeStage.set(g, s.n);
const BLEND_STAGE = (SCOPE.stages.find((s) => s.blends) || { n: 1 }).n;
const heartStage = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) heartStage.set(h.toLowerCase(), s.n);
const isVowelSound = (ph) => SCOPE.vowels.includes(ph);
const V = 'aàâeéèêëiîïoôuùûyœ';
const isV = (c) => !!c && V.includes(c);
const SOFT = SCOPE.softVowels;
const refusedWhy = new Map(Object.entries(REFUSED).flatMap(([why, ws]) => ws.map((w) => [w, why])));
/** the tables of a word list: its own parses, its verbs in -ent, its words whose -ent is said */
const tablesOf = (L) => ({ parses: new Map(Object.entries(L.PARSES).map(([k, v]) => [k.toLowerCase(), v])), ents: new Set(L.ENT.map(norm)), said: new Set(L.ENT_SAID.map(norm)) });
function norm(t) { return t.toLowerCase(); }
const ALL = tablesOf(LISTS);
const spellingOf = (p) => p.split(' ').map((g) => g.split(':')[0]).join('');

/** what is new at a stage, one line an item (the companion page stacks them) */
const stageName = (n) => { const s = SCOPE.stages.find((x) => x.n === n); return s ? s.name : ''; };
const stageLines = (n) => { const s = SCOPE.stages.find((x) => x.n === n); return s ? (s.show || [s.name.split(' ').join('  ')]) : []; };

/** spellings whose sound the rules cannot know: refused, so a letter never prints grey, or a sound is never shown, by mistake.
 *  The word may come back with its own parse (PARSES). */
function unsure(w, T) {
  const one = w.replace(/s$/, '');
  const why = refusedWhy.get(w) || refusedWhy.get(one); if (why) return why;
  if (/sh|oo|ee|ow|ing$|eys?$/.test(w) || /(^|[^g])ea(?!u)/.test(w)) return 'the spelling of a borrowed word';
  if (/[^i]ens?$/.test(w) && w.length > 3) return 'a final -en after a consonant says in or en (examen, pollen): needs its own parse';
  if (/emment$/.test(w)) return '-emment says amment';
  if (/ien[tc]/.test(w) && !/[vt]ients?$/.test(w) && !/[ao]ient$/.test(w) && !T.ents.has(w)) return 'ient, ienc say i-an (science): needs its own parse';
  if (/([aeiy]m|[^fr]um|[^a]rum)s?$/.test(w) && !/(faim|essaim|daim|nom)s?$/.test(w)) return 'a final -am, -em, -im, -um is no nasal (album, tram): needs its own parse';
  if (/[^eé]ments?$|[^m]ents?$/.test(w) && !T.ents.has(w) && !T.said.has(w) && !T.said.has(one) && !/i?(en|v|t)ient$/.test(w)) return 'a word in -ent: a verb goes into ENT, a word said as vent into ENT_SAID (words.fr.js, or the part)';
  return null;
}
/** the parse of a word: its own (PARSES; the plural of one: outils from outil), else the parse by rule; { parse } or { refuse } */
function read(word, T = ALL) {
  const w = norm(word).normalize('NFC');
  if (T.parses.has(w)) return { parse: T.parses.get(w) };
  if (/[^s]s$/.test(w) && T.parses.has(w.slice(0, -1)) && !refusedWhy.has(w)) return { parse: T.parses.get(w.slice(0, -1)) + ' s:_' };
  const no = unsure(w, T); return no ? { refuse: no } : parse(w, T);
}
/** the parse by rule: { parse } or { refuse } with the reason */
function parse(word, T = ALL) {
  const w = word.toLowerCase().normalize('NFC').replace(/’$/, '');
  if (/[^a-zàâéèêëîïôùûçœ]/.test(w)) return { refuse: 'a letter outside the French alphabet' };
  if (/(aa|ii|uu)/.test(w)) return { refuse: 'a doubled vowel (not French spelling)' };
  const tail = []; let end = w.length;
  const cut = (k, code) => { tail.unshift(code); end -= k; };
  const vowelsBefore = (k) => /[aàâeéèêëiîïoôuùûyœ]/.test(w.slice(0, k));
  const last = () => w[end - 1];
  if (T.ents.has(w)) { if (!w.endsWith('ent')) return { refuse: 'ENT holds a word without -ent' }; cut(3, 'ent:_'); } else {
    // a plural s first; then the ending under it
    if (end > 2 && last() === 's' && w[end - 2] !== 's') cut(1, 's:_');
    const core = () => w.slice(0, end);
    if (/ez$/.test(core()) && end > 2) cut(2, 'ez:é');
    else if (/er$/.test(core()) && vowelsBefore(end - 2) && !(/^qu/.test(w) && end === 4)) cut(2, 'er:é');
    else if (/et$/.test(core()) && end > 2) cut(2, 'et:è');
    else {
      while (end > 2 && 'xtdpz'.includes(last()) && !(w[end - 2] === last())) cut(1, last() + ':_');
      if (end > 2 && 'cg'.includes(last()) && w[end - 2] === 'n') cut(1, last() + ':_');
      if (end > 2 && last() === 'b' && w[end - 2] === 'm') cut(1, 'b:_');
      if (last() === 'e' && vowelsBefore(end - 1) && !/^(qu|gu)$/.test(w.slice(0, end - 1))) cut(1, 'e:_');
    }
  }
  const out = [];
  const isEnd = (k) => k >= end;
  // a nasal: the letter after n or m is no vowel, no n, no m, no h; m only before m's own p and b, or at the word's end
  const nasalAt = (k) => { const c = w[k]; const nx = k + 1 < w.length ? w[k + 1] : ''; if (k >= end) return false; if (c === 'n') return !(isV(nx) || nx === 'n' || nx === 'h'); if (c === 'm') return nx === 'p' || nx === 'b' || isEnd(k + 1) && !isV(nx); return false; };
  for (let i = 0; i < end;) {
    const rest = w.slice(i, end); const c = w[i]; const nx = w[i + 1]; const full = w.slice(i); const start = i === 0;
    // vowel + ill / final vowel + il (the glide)
    let m = full.match(/^(œ|eu|ou|ue|a|e|u)ill/);
    if (m && !(m[1] === 'u' && w[i - 1] !== 'q')) { const v = { œ: 'œ:eu', eu: 'eu:eu', ou: 'ou:ou', ue: 'ue:eu', a: 'a:a', e: 'e:è', u: 'u:u' }[m[1]]; out.push(v, 'ill:y'); i += m[1].length + 3; continue; }
    m = tail.every((x) => x === 's:_') && rest.match(/^(œ|eu|ou|ue|a|e)il$/);   // travail, not aile
    if (m) { const v = { œ: 'œ:eu', eu: 'eu:eu', ou: 'ou:ou', ue: 'ue:eu', a: 'a:a', e: 'e:è' }[m[1]]; out.push(v, 'il:y'); i = end; continue; }
    if (rest.startsWith('ill') && !start && (!isV(w[i - 1]) || /^[qg]u:/.test(out[out.length - 1])) && i + 3 <= w.length) { out.push('ill:iy'); i += 3; continue; }
    if (rest.startsWith('tion') && w[i - 1] !== 's') { out.push('tion:sion'); i += 4; continue; }
    if (isV(c)) {
      if (rest.startsWith('eau')) { out.push('eau:o'); i += 3; continue; }
      if (rest.startsWith('œu')) { out.push('œu:eu'); i += 2; continue; }
      if (/^[ae]i[nm]/.test(rest) && nasalAt(i + 2)) { out.push(rest.slice(0, 3) + ':in'); i += 3; continue; }
      if (rest.startsWith('oin') && nasalAt(i + 2)) { out.push('oin:oin'); i += 3; continue; }
      if (rest.startsWith('ien') && nasalAt(i + 2)) { out.push('ien:ien'); i += 3; continue; }
      if (/^[oau]y/.test(rest) && isV(w[i + 2])) { out.push({ o: 'oy:oiy', a: 'ay:èy', u: 'uy:uiy' }[c]); i += 2; continue; }
      if (/^(au)/.test(rest)) { out.push('au:o'); i += 2; continue; }
      if (/^(ou|où)/.test(rest)) { out.push(rest.slice(0, 2) + ':ou'); i += 2; continue; }
      if (/^(oi|oî)/.test(rest)) { out.push(rest.slice(0, 2) + ':oi'); i += 2; continue; }
      if (/^(ai|aî|ei)/.test(rest)) { out.push(rest.slice(0, 2) + ':è'); i += 2; continue; }
      if (rest.startsWith('eu')) { out.push('eu:eu'); i += 2; continue; }
      if ('aeiouy'.includes(c) && (nx === 'n' || nx === 'm') && i + 1 < end && nasalAt(i + 1)) { out.push(c + nx + ':' + { a: 'an', e: 'an', i: 'in', y: 'in', o: 'on', u: 'un' }[c]); i += 2; continue; }
      if (c === 'y') { out.push((start && isV(nx)) || (isV(w[i - 1]) && isV(nx)) ? 'y:y' : 'y:i'); i++; continue; }
      if (c === 'e') {
        const c1 = w[i + 1]; const c2 = w[i + 2] || '';
        const together = /^(ch|ph|th|gn|qu)/.test((c1 || '') + c2) || (c2 && 'lr'.includes(c2) && 'bcdfgptv'.includes(c1));
        let open = true;
        if (c1 && !isV(c1)) { if (c1 === 'x' || !c2 || !(isV(c2) || together)) open = false; }
        out.push(open ? 'e:e' : 'e:è'); i++; continue;
      }
      const single = { a: 'a:a', à: 'à:a', â: 'â:a', é: 'é:é', è: 'è:è', ê: 'ê:è', ë: 'ë:è', i: 'i:i', î: 'î:i', ï: 'ï:i', o: 'o:o', ô: 'ô:o', u: 'u:u', û: 'û:u', ù: 'ù:u' }[c];
      if (!single) return { refuse: 'the vowel "' + c + '" alone' };
      out.push(single); i++; continue;
    }
    if (rest.startsWith('ch')) { if (/^ch[lrn]/.test(rest)) return { refuse: 'ch says k before a consonant (chrono, Chloé): needs its own parse' }; out.push('ch:ch'); i += 2; continue; }
    if (rest.startsWith('ph')) { out.push('ph:f'); i += 2; continue; }
    if (rest.startsWith('th')) { out.push('th:t'); i += 2; continue; }
    if (rest.startsWith('gn')) { out.push('gn:gn'); i += 2; continue; }
    if (rest.startsWith('qu')) { out.push('qu:k'); i += 2; continue; }
    if (rest.startsWith('ck')) { out.push('ck:k'); i += 2; continue; }
    if (c === 's' && nx === 'c' && SOFT.includes(w[i + 2])) return { refuse: 'sc before e, i (scie, piscine): needs its own parse' };
    if (c === 'c' && nx === 'c' && !SOFT.includes(w[i + 2])) { out.push('cc:k'); i += 2; continue; }
    if (c === 'c' && nx === 'c') return { refuse: 'cc before e, i (accident)' };
    if (nx === c && !isEnd(i + 1)) { if (!codeStage.has(c + c + ':' + c)) return { refuse: 'the double "' + c + c + '" is not in the scope' }; out.push(c + c + ':' + c); i += 2; continue; }
    if (c === 'g') {
      if (nx === 'u' && SOFT.includes(w[i + 2])) { out.push('gu:g'); i += 2; continue; }
      if (nx === 'e' && /[aàoôuû]/.test(w[i + 2] || '') && !w.slice(i + 1).startsWith('eu')) { out.push('ge:j'); i += 2; continue; }
      out.push(SOFT.includes(nx) ? 'g:j' : 'g:g'); i++; continue;
    }
    if (c === 'c') { out.push(SOFT.includes(nx) ? 'c:s' : 'c:k'); i++; continue; }
    if (c === 's') { out.push(isV(w[i - 1]) && isV(nx) ? 's:z' : 's:s'); i++; continue; }
    if (c === 'h') { out.push('h:_'); i++; continue; }
    if (c === 'x') { out.push(/^ex[aeéiou]/.test(w) && i === 1 ? 'x:gz' : 'x:ks'); i++; continue; }
    if (c === 'ç') { out.push('ç:s'); i++; continue; }
    if (c === 'q') { out.push('q:k'); i++; continue; }
    if (c === 'w') { out.push('w:ou'); i++; continue; }
    if ('bdfjklmnprtvz'.includes(c)) { out.push(c + ':' + c); i++; continue; }
    return { refuse: 'the letter "' + c + '" is not in the scope' };
  }
  return { parse: [...out, ...tail].join(' ') };
}

/** the stage of a parse: the latest stage among its codes; two consonant sounds side by side wait for the blend stage */
function stageOfParse(p) {
  let stage = 1; let prevCons = false;
  for (const g of p.split(' ')) {
    const snd = g.split(':')[1];
    stage = Math.max(stage, codeStage.has(g) ? codeStage.get(g) : 99);
    if (snd === '_') continue;
    const cons = !isVowelSound(snd) && snd !== 'y';
    if (cons && prevCons) stage = Math.max(stage, BLEND_STAGE);
    prevCons = cons;
  }
  return stage;
}
/** the letters of a word that are not heard, as positions (they print grey) */
function muteOf(p) { const out = []; let k = 0; for (const g of p.split(' ')) { const [sp, snd] = g.split(':'); if (snd === '_') for (let j = 0; j < sp.length; j++) out.push(k + j); k += sp.length; } return out; }

function buildLexicon(L = LISTS) {
  const lex = {}; const refused = []; const T = tablesOf(L);
  for (const word of [...L.WORDS, ...L.NAMES]) {
    if (word.includes('-')) { refused.push('"' + word + '": list the parts of a hyphened word one by one'); continue; }
    const key = word.toLowerCase();
    const r = read(word, T);
    if (r.refuse) { refused.push('"' + word + '": ' + r.refuse); continue; }
    lex[key] = Object.assign({ parse: r.parse, stage: stageOfParse(r.parse) }, L.NAMES.includes(word) ? { name: word } : {});
  }
  if (refused.length) throw new Error('words.fr.js holds words the scope cannot read: ' + refused.join('; '));
  return lex;
}
/** The words of a text. An apostrophe ends its word and stays with it (l’école = l’ + école); a hyphen parts two words
 *  (est-il, arc-en-ciel); the t of va-t-elle is no word; aujourd’hui is one word. */
const tokens = (text) => text.replace(/-t-(?=(?:ils?|elles?|on)(?!\p{L}))/giu, ' ').replace(/[«»“”"!?.,:;–—…|()-]/g, ' ').replace(/'/g, '’').replace(/aujourd’hui/gi, (x) => x.replace('’', '\u0001')).replace(/’/g, '’ ').replace(/\u0001/g, '’').split(/\s+/).filter(Boolean);
const plain = (text) => text.replace(/ *\| */g, ' ');
/** direct speech counts with its sentence: « On danse ? » dit le lion. is one sentence */
const sentences = (text) => plain(text).replace(/«([^»]*)»(\s*\p{Lu})?/gu, (m, inner, cap) => (cap ? 'Q. ' + cap : 'Q')).split(/[.!?…]+/).map((x) => x.trim()).filter((x) => /[\p{L}]/u.test(x)).length;

const ELIDED = { 'l’': 'l:l', 'd’': 'd:d', 'j’': 'j:j', 'm’': 'm:m', 't’': 't:t', 's’': 's:s', 'n’': 'n:n', 'qu’': 'qu:k' };
function refuseFirst(tok, stage, lex) {
  const w = norm(tok); const hs = heartStage.get(w); const e = lex[w];
  if (ELIDED[w]) { const s = codeStage.get(ELIDED[w]); return s <= stage ? null : '"' + tok + '" is read from stage ' + s; }
  if (e && e.stage <= stage) return null;
  if (hs !== undefined && hs <= stage) return null;
  if (e) return '"' + tok + '" is read from stage ' + e.stage;
  if (hs !== undefined) return '"' + tok + '" is a mot-outil of stage ' + hs;
  return '"' + tok + '" is not in the word list';
}
/** F6: the compulsory liaisons of a text: a determiner, a pronoun or a short preposition before a vowel or a silent h.
 *  The h of hibou, haricot, hérisson is an "h aspiré": no liaison. */
const LIAISON_FIRST = new Set(['un', 'les', 'des', 'mes', 'tes', 'ses', 'ces', 'mon', 'ton', 'son', 'nous', 'vous', 'ils', 'elles', 'on', 'deux', 'trois', 'six', 'dix', 'vingt', 'huit', 'aux', 'nos', 'vos', 'leurs', 'petit', 'petits', 'petites', 'grand', 'grands', 'gros', 'deux', 'dans', 'en', 'chez', 'sans', 'sous', 'très', 'plus', 'bien', 'tout', 'quand', 'quels', 'quelles', 'c’est']);
const H_ASPIRE = /^(hibou|haricot|hérisson|haut|hamster|homard|huit|hop|haie|hutte|hockey|hasard|héros|hérisse|hache|hareng|onze|oui|ouistiti|yaourt)/;
function liaisonsOf(text) {
  const out = [];
  // a sentence or a comma parts the two words
  for (const part of text.replace(/\|/g, ' ').split(/[.!?,:;«»…]+/)) { const ts = tokens(part).map(norm); for (let i = 0; i + 1 < ts.length; i++) if (LIAISON_FIRST.has(ts[i]) && /^[aàâeéèêëiîoôuùûœh]/.test(ts[i + 1]) && !H_ASPIRE.test(ts[i + 1]) && !(ts[i] === 'un' && /^un/.test(ts[i + 1]))) out.push(ts[i] + ' ' + ts[i + 1]); }
  return out;
}
const typography = (text, where) => {
  const bad = [];
  if (/'/.test(text)) bad.push('T5 ' + where + ': a straight apostrophe');
  if (/ [!?:;»]|« /.test(text) || /[^\s!?…\u00a0\u202f][!?:;»]/.test(text) || /«[^\u00a0\u202f]/.test(text)) bad.push('T5 ' + where + ': ? ! : ; and « » take a no-break space (' + text.slice(0, 40) + ')');
  return bad;
};

/** The picture readers (livres illustrés), by niveau, in order. `stage`: the stage the level rests on; `words`, `sentences`:
 *  what a page holds at most (l’eau counts as two words, as a French class counts them); `sight`: the mots-outils the level
 *  adds (a level reads those of every level before it too); `grades`: 1 = CP, 2 = CE1, 3 = CE2; `pages`: G to I are a
 *  booklet (two sheets, a cover and seven pages), A to F one sheet; `lines`: F to I five lines.
 *  A: CP before Christmas; B: January, February; C: March, April; D and E: the end of CP; F: CP-CE1; G and H: CE1; I: CE1-CE2.
 *  MEASURED FIT (measure.js, 2026-12-21, natural CP-CE2 pages): French carries 5.3 characters a word with its space, so a
 *  line of 22 characters holds 4 words, 3.6 with phrase breaks: three lines hold the 12 words of C, four the 13 of D and
 *  the 15 of E, five the 17 to 20 of F to I, with a picture of 148 px (140 at least). A page of 20 words in long words
 *  needs six lines and is refused: write shorter words, not a longer page. */
const LEVELS = {
  A: { stage: 5, words: 8, sentences: 1, grades: [1, 1], sight: ['je', 'j’', 'ai', 'un', 'une', 'le', 'la', 'les', 'l’', 'c’', 'est', 'et', 'mon', 'ma', 'mes', 'voici', 'vois', 'il', 'elle', 'petit', 'petite', 'grand', 'grande', 'de', 'du', 'au', 'sur', 'dans', 'joue', 'trop', 'voit'] },
  B: { stage: 9, words: 10, sentences: 1, grades: [1, 1], sight: ['tu', 'nous', 'on', 'suis', 'a', 'sont', 'en', 'à', 'y', 'avec', 'pour', 'des', 'ce', 'mais', 'aussi', 'pas', 'ne', 'n’', 'oui', 'non', 'où', 'qui', 'va', 'vais', 'fait', 'très', 'plus', 'tout', 'toute', 'nage', 'vole', 'maîtresse', 'arbre'] },
  C: { stage: 12, words: 12, sentences: 2, grades: [1, 1], sight: ['que', 'qu’', 'mange', 'aime', 'dort', 'saute', 'mets', 'son', 'sa', 'ses', 'notre', 'leur', 'aujourd’hui', 'quand', 'comme', 'beaucoup', 'eau', 'long', 'chez', 'voir', 'cherche', 'autour', 'vers', 'mer', 'jamais', 'jour', 'nuit', 'gens', 'yeux', 'merci'] },
  D: { stage: 14, words: 13, sentences: 2, grades: [1, 1], sight: ['chercher', 'manger', 'jouer', 'aller', 'parler', 'regarder', 'premier', 'dernier', 'nez', 'assez', 'bien', 'chien', 'rien', 'loin', 'besoin', 'fille', 'famille', 'soleil', 'oreille', 'maintenant', 'toujours', 'souvent', 'parce', 'peuvent', 'viennent'] },
  E: { stage: 16, words: 15, sentences: 3, grades: [1, 1], sight: ['travail', 'feuille', 'œil', 'vieux', 'vieille', 'champ', 'monde', 'temps', 'longtemps', 'quelque', 'quelques', 'plusieurs', 'presque', 'ensuite', 'enfin', 'alors', 'pendant', 'combien', 'moins', 'coin', 'téléphone', 'photo', 'automne'] },
  F: { stage: 18, words: 17, sentences: 3, lines: 5, grades: [1, 2], sight: ['ville', 'mille', 'tranquille', 'piscine', 'scie', 'descend', 'descendre', 'sept', 'août', 'second', 'seconde', 'gentil', 'outil', 'sourcil', 'compte', 'compter', 'doigt', 'corps', 'poids'] },
  G: { stage: 18, words: 18, sentences: 3, lines: 5, pages: 7, grades: [2, 2], sight: ['hier', 'cher', 'fier', 'hôpital', 'pharmacie', 'écureuil', 'chorale', 'orchestre', 'chœur', 'examen', 'agenda', 'solennel', 'ceux', 'celui', 'celle', 'lorsque', 'puisque', 'ailleurs', 'autrefois'] },
  H: { stage: 18, words: 19, sentences: 4, lines: 5, pages: 7, grades: [2, 2], sight: ['album', 'aquarium', 'maximum', 'accident', 'accepte', 'succès', 'science', 'ascenseur', 'scène', 'muscle', 'expérience', 'température', 'mètre', 'kilomètre', 'gramme', 'litre', 'moyenne'] },
  I: { stage: 18, words: 20, sentences: 4, lines: 5, pages: 7, grades: [2, 3], sight: ['bibliothèque', 'archéologue', 'chronomètre', 'technique', 'rythme', 'architecte', 'environnement', 'équateur', 'aquatique', 'parapluie', 'électricité', 'pyramide', 'siècle', 'Moyen', 'Âge'] },
};
const MAX_LINE = 22; const MAX_LINES = 4; const PAGE_H = 353; const PIC_MIN = 140;
const linesOfPage = (text) => text.split('|').map((x) => x.trim());
const pagePic = (text) => { const ls = linesOfPage(text); const longest = Math.max(...ls.map((l) => [...l].length)); const size = Math.max(22, Math.min(30, Math.floor(296 / (longest * 0.6)))); return Math.min(PAGE_H - 62 - Math.ceil(ls.length * size * 1.3), 290); };
const sightOf = (level) => { const out = new Set(); for (const k of Object.keys(LEVELS)) { for (const w of LEVELS[k].sight) out.add(w.toLowerCase()); if (k === level) break; } return out; };
/** THE FIRST 60 BOOKS ARE FIXED: what their pages print (warm-up, grey letters, « Mots à lire », a word with or without a capital) is
 *  read from words.fr.js alone (OWN), never from what a part adds: a part with a name Rose would otherwise take « rose » from a
 *  published page. For the same reason a mot-outil is never added to the levels A to C, nor a word to words.fr.js. */
const LIVE = LISTS.OWN; const LIVE_LEX = buildLexicon(LIVE);
const LIVE_IDS = new Set(require('./books.fr.js').OWN_IDS);
const isLive = (b) => LIVE_IDS.has(b.id);
const special = (w, b) => { const L = isLive(b) ? LIVE : LISTS; return (L.RARE.includes(w) || L.CARE.includes(w)) && !(b.allow || []).includes(w) ? (L.RARE.includes(w) ? 'a rare word' : 'a word that needs care') : null; };
/** F8: the six warm-up words a later book may name itself (`warm`); without them it takes six of its stage */
function checkWarm(b, lex) {
  const six = warmUp(b, lex); const bad = [];
  if (!b.warm) return six.length < 6 ? ['F8: fewer than six warm-up words left at stage ' + b.stage + ' (name six in the book: warm)'] : [];
  const inBook = new Set([b.title, ...(b.pages || [])].flatMap((t) => tokens(t).map(norm)));
  if (six.length !== 6 || new Set(six.map(norm)).size !== 6) bad.push('F8: ' + six.length + ' warm-up words (six different ones)');
  for (const w of six) { const r = refuseFirst(w, b.stage, lex); if (r) bad.push('F8: the warm-up word ' + r); if (inBook.has(norm(w))) bad.push('F8: the warm-up word "' + w + '" stands in the book'); const sp = special(norm(w), {}); if (sp) bad.push('F8: the warm-up word "' + w + '" is ' + sp); }
  if (six.filter((w) => lex[norm(w)] && lex[norm(w)].stage === b.stage).length < 3) bad.push('F8: fewer than three warm-up words of stage ' + b.stage);
  return bad;
}
const TWO_FROM = 7;
const carriedOf = (words) => new Set((words || []).flatMap((x) => tokens(x)).map(norm));

function checkBook(b, lex) {
  if (isLive(b)) lex = { ...lex, ...LIVE_LEX };
  const bad = [];
  const LV = b.series === 'theme' ? LEVELS[b.level] : null; const nPages = (LV && LV.pages) || 3;
  if (!b.title || !Array.isArray(b.pages) || b.pages.length !== nPages) bad.push('F4/T: a book has a title and ' + nPages + ' pages');
  if (!Array.isArray(b.talk) || b.talk.length < 2 || b.talk.length > 3 || !b.note) bad.push('a book has two or three talk questions and a teacher note');
  for (const [i, t] of [b.title, ...(b.pages || []), ...(b.talk || []), b.note || ''].entries()) bad.push(...typography(t, i ? 'text ' + i : 'title'));
  for (const [i, text] of (b.pages || []).entries()) {
    const ls = linesOfPage(text); const maxL = (LV && LV.lines) || MAX_LINES;
    if (ls.length > maxL) bad.push('F7 page ' + (i + 1) + ': ' + ls.length + ' lines (' + maxL + ' at most)');
    for (const l of ls) if ([...l].length > MAX_LINE) bad.push('F7 page ' + (i + 1) + ': the line "' + l + '" holds ' + [...l].length + ' characters (' + MAX_LINE + ' at most)');
    if (ls.length > 1 && ls[ls.length - 1].split(' ').length < 2) bad.push('page ' + (i + 1) + ': the last line holds one word alone');
    if (LV && (LV.pages || ls.length > MAX_LINES)) { const px = pagePic(text); if (px < PIC_MIN) bad.push('T4 page ' + (i + 1) + ': the text leaves the picture ' + px + ' px (' + PIC_MIN + ' at least)'); }
  }
  if (b.series === 'first') {
    if (!SCOPE.stages.some((s) => s.n === b.stage)) bad.push('no stage ' + b.stage);
    for (const [i, text] of [b.title, ...(b.pages || [])].entries()) {
      const ts = tokens(text); const where = i ? 'page ' + i : 'title';
      if (i > 0 && (ts.length < 2 || ts.length > 14)) bad.push('F4 page ' + i + ': ' + ts.length + ' words');
      if (i > 0 && sentences(text) > 3) bad.push('F4 page ' + i + ': ' + sentences(text) + ' sentences');
      if (i > 0 && b.stage >= TWO_FROM && sentences(text) < 2) bad.push('F4 page ' + i + ': one sentence (from stage ' + TWO_FROM + ' on a page has two)');
      for (const t of ts) {
        const r = refuseFirst(t, b.stage, lex); if (r) bad.push('F1 ' + where + ': ' + r);
        const sp = special(norm(t), b); if (sp) bad.push('F5 ' + where + ': "' + t + '" is ' + sp);
      }
      for (const l of liaisonsOf(text)) if (!(b.liaison || []).includes(l) || !/liaison/.test(b.note || '')) bad.push('F6 ' + where + ': the liaison "' + l + '" is not explained (name it in `liaison` and in the note, or write another sentence)');
    }
    bad.push(...checkWarm(b, lex));
    if (b.pics || b.cover) bad.push('a decodable book carries no picture (the child draws)');
  } else if (b.series === 'theme') {
    const L = LV; if (!L) { bad.push('no level ' + b.level); return bad; }
    const sight = sightOf(b.level); const nw = new Set((b.newWords || []).map((x) => x.toLowerCase()));
    if (nw.size > 3) bad.push('T1: ' + nw.size + ' new words (three at most)');
    if (!b.cover || !Array.isArray(b.pics) || b.pics.length !== nPages) bad.push('T2: a picture reader has a cover picture and one picture a page');
    // the cover shows a picture that is IN the book (the early-reading reviewer, 2026-11-13)
    else if (!b.pics.some((p) => p.theme === b.cover.theme && p.noun === b.cover.noun)) bad.push('T2: the cover picture is not one of the pictures of the book');
    const usedNew = new Set();
    for (const [i, text] of [b.title, ...(b.pages || [])].entries()) {
      const ts = tokens(text); const pic = i > 0 ? b.pics && b.pics[i - 1] : b.cover;
      // the title may use the word of any picture: the pictures are named together before the book is read
      const carried = i > 0 ? carriedOf(pic && pic.words) : carriedOf([...(b.pics || []), b.cover || {}].flatMap((p) => p.words || []));
      if (i > 0) {
        if (ts.length > L.words) bad.push('T3 page ' + i + ': ' + ts.length + ' words (level ' + b.level + ': ' + L.words + ' at most)');
        if (sentences(text) > L.sentences) bad.push('T3 page ' + i + ': ' + sentences(text) + ' sentences');
        if (pic) { const flat = ' ' + ts.map(norm).join(' ') + ' '; if (!pic.words.some((w) => flat.includes(' ' + tokens(w).map(norm).join(' ') + ' '))) bad.push('T2 page ' + i + ': the word of its picture (' + pic.words.join(', ') + ') is not in the text'); }
      }
      for (const t of ts) {
        const w = norm(t);
        if (sight.has(w) || carried.has(w)) continue;
        if (nw.has(w)) { usedNew.add(w); continue; }
        if (!refuseFirst(t, L.stage, lex)) continue;
        bad.push('T1 ' + (i ? 'page ' + i : 'title') + ': "' + t + '" is no mot-outil of level ' + b.level + ', not readable by stage ' + L.stage + ', not shown by the picture and no new word');
      }
    }
    const flatBook = [b.title, ...(b.pages || [])].map((t) => ' ' + tokens(t).map(norm).join(' ') + ' ').join('|');
    for (const w of nw) if (!usedNew.has(w) && !(tokens(w).length > 1 && flatBook.includes(' ' + tokens(w).map(norm).join(' ') + ' '))) bad.push('T1: the new word "' + w + '" stands nowhere in the book');
  } else bad.push('series ' + b.series);
  return bad;
}
function checkLexicon(lex, L = LISTS) {
  const bad = [];
  for (const [w, p] of Object.entries(L.PARSES)) { for (const g of p.split(' ')) if (!codeStage.has(g)) bad.push('L2 PARSES "' + w + '": ' + g + ' is no correspondence of the scope'); if (spellingOf(p) !== norm(w)) bad.push('L2 PARSES "' + w + '": the parse spells "' + spellingOf(p) + '"'); }
  for (const [w, e] of Object.entries(lex)) {
    const gs = e.parse.split(' ');
    for (const g of gs) if (!codeStage.has(g)) bad.push('L2 "' + w + '": ' + g + ' is no correspondence of the scope');
    if (spellingOf(e.parse) !== w.replace(/’$/, '')) bad.push('L2 "' + w + '": the parse spells "' + spellingOf(e.parse) + '"');
    if (!gs.some((g) => isVowelSound(g.split(':')[1]))) bad.push('L3 "' + w + '": no vowel sound');
  }
  return bad;
}
/** names of the book that no name list holds (le Soleil, le Tour): a word the book prints with a capital inside a sentence and never
 *  small keeps it. Not for the first 60 books: what their pages print is fixed. */
function capitalNames(b) {
  const out = new Map(); const small = new Set();
  for (const text of [b.title, ...b.pages]) {
    const flat = plain(text).replace(/\s+/g, ' ').trim();
    for (const m of flat.matchAll(/\p{L}[\p{L}\p{M}]*/gu)) {
      const w = m[0]; if (w === w.toLowerCase()) { small.add(w); continue; }
      const before = flat.slice(0, m.index).trimEnd();
      if (before && !/[.!?:…«»–]$/u.test(before)) out.set(w.toLowerCase(), w);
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
  // a word of several words that a picture carries stands once, whole (pomme de terre, arc-en-ciel)
  const whole = new Map(); if (b.series === 'theme') for (const p of [...b.pics, b.cover]) for (const x of p.words || []) if (tokens(x).length > 1) whole.set(x, tokens(x).map(norm));
  for (const x of whole.keys()) if (b.pages.some((t) => (' ' + tokens(t).map(norm).join(' ') + ' ').includes(' ' + whole.get(x).join(' ') + ' '))) { out.picture.push(x); }
  // a new word of several words (Nouvel An) stands once, whole, as the book types it
  if (!isLive(b)) for (const x of b.newWords || []) if (tokens(x).length > 1 && !whole.has(x)) { whole.set(x, tokens(x).map(norm)); out.new.push(x); }
  // a compound the book names itself (whole: ['peut-être', 'là-bas']) stands once, whole, among the words to read; a book without the field is unchanged
  if (!isLive(b)) for (const x of b.whole || []) if (!whole.has(x)) { whole.set(x, tokens(x).map(norm)); out.decodable.push(x); }
  // the words of a page without the whole picture words: "le ver de terre creuse la terre" keeps le, creuse, la, terre
  const rest = (text) => { const ts = tokens(text).map(norm); for (const seq of whole.values()) for (let k = 0; k + seq.length <= ts.length; k++) if (seq.every((x, n) => ts[k + n] === x)) ts.splice(k, seq.length); return ts; };
  const small = new Set([b.title, ...b.pages].flatMap(tokens).filter((t) => t === norm(t)));
  for (const [i, text] of [b.title, ...b.pages].entries()) {
    for (const w of rest(text)) {
      if (seen.has(w)) continue;
      seen.add(w);
      // an elided word (l’, d’) belongs to the word after it: no chip of its own
      if (ELIDED[w]) continue;
      // a name that is a word too (Rose, rose) prints as the book prints it
      const shown = (!small.has(w) && lex[w] && lex[w].name) || proper.get(w) || w;
      const carried = b.series === 'theme' && carriedOf((i > 0 ? b.pics[i - 1].words : b.pics.flatMap((p) => p.words)).filter((x) => !whole.has(x))).has(w);
      if (b.series === 'first') (heartStage.has(w) && !(lex[w] && lex[w].stage <= stage) ? out.heart : out.decodable).push(w === 'c’' ? 'c’est' : shown);
      else if (nw.has(w)) out.new.push(shown); else if (carried) out.picture.push(b.pics.flatMap((p) => p.words).find((x) => norm(x) === w) || shown); else if (sight.has(w)) out.sight.push(w === 'c’' ? 'c’est' : shown); else out.decodable.push(shown);
    }
  }
  // "c’est" stands whole; its "est" is not listed a second time when it is read nowhere else
  for (const k of ['heart', 'sight']) if (out[k].includes('c’est') && !b.pages.concat(b.title).some((t) => tokens(t).some((x, j, a) => norm(x) === 'est' && norm(a[j - 1] || '') !== 'c’'))) out[k] = out[k].filter((x) => x !== 'est');
  return out;
}
/** the warm-up: the six words a later book names itself (`warm`), else six words of the stage that are not in the book; words with a
 *  different new spelling first, so the warm-up shows them all */
function warmUp(b, lex) {
  if (b.series !== 'first') return [];
  if (b.warm) return b.warm;
  if (isLive(b)) lex = LIVE_LEX;
  const { RARE, CARE } = isLive(b) ? LIVE : LISTS;
  const inBook = new Set([b.title, ...b.pages].flatMap((t) => tokens(t).map(norm)));
  const pool = Object.keys(lex).filter((w) => lex[w].stage === b.stage && !lex[w].name && !inBook.has(w) && w.length > 2 && !w.endsWith('’') && !RARE.includes(w) && !CARE.includes(w) && !heartStage.has(w));
  const fresh = (w) => lex[w].parse.split(' ').filter((g) => codeStage.get(g) === b.stage);
  const step = Math.max(1, Math.floor(pool.length / 6)); const start = b.id.length % step;
  const order = [...pool.filter((_, i) => i % step === start), ...pool];
  const out = []; const met = new Set();
  for (const w of order) if (out.length < 6 && !out.includes(w) && fresh(w).some((g) => !met.has(g))) { out.push(w); fresh(w).forEach((g) => met.add(g)); }
  for (const w of order) if (out.length < 6 && !out.includes(w)) out.push(w);
  return out;
}
/** the letters of a book's words that print grey: { word: [positions] }. A mot-outil is read whole and stays black; the
 *  final consonant that a liaison of the book sounds stays black too. */
function mute(b, lex) {
  if (b.series !== 'first') return null;
  if (isLive(b)) lex = LIVE_LEX;
  const out = {}; const linked = new Set((b.liaison || []).map((x) => x.split(' ')[0]));
  // fait-elle, dit-il: the t before the pronoun is heard
  for (const text of [b.title, ...b.pages]) for (const m of plain(text).matchAll(/(\p{L}+)-(?:ils?|elles?|on)(?!\p{L})/gu)) linked.add(m[1].toLowerCase());
  for (const text of [b.title, ...b.pages, warmUp(b, lex).join(' ')]) for (const t of tokens(text)) {
    const w = norm(t); const e = lex[w];
    if (!e || e.stage > b.stage) continue;
    const m = muteOf(e.parse).filter((k) => !(linked.has(w) && k === w.length - 1));
    if (m.length) out[w] = m;
  }
  return out;
}
module.exports = { stageLines, SCOPE, LEVELS, buildLexicon, checkBook, checkLexicon, read, wordsOf, warmUp, stageName, refuseFirst, tokens, plain, heartStage, parse, stageOfParse, mute, muteOf, liaisonsOf };

if (require.main === module) {
  const arg = (k) => process.argv.includes('--' + k);
  if (arg('read')) { for (const w of process.argv.slice(process.argv.indexOf('--read') + 1)) { const r = read(w); console.log(w + '  ' + (r.refuse ? 'REFUSED: ' + r.refuse : 'étape ' + stageOfParse(r.parse) + '  ' + r.parse + (muteOf(r.parse).length ? '  grey: ' + muteOf(r.parse).map((k) => w[k]).join(' ') : ''))); } process.exit(0); }
  const built = buildLexicon();
  const text = JSON.stringify(built, null, 1) + '\n';
  if (arg('write')) { fs.writeFileSync(LEX_FILE, text); console.log('lexicon: ' + Object.keys(built).length + ' words → ' + path.relative(process.cwd(), LEX_FILE)); process.exit(0); }
  let fails = 0; const fail = (m) => { fails++; console.log('FAIL  ' + m); };
  if (!fs.existsSync(LEX_FILE) || fs.readFileSync(LEX_FILE, 'utf8').replace(/\r\n/g, '\n') !== text) fail('L1 lexicon.fr.json is not what the word list writes (node scripts/readers/gate.fr.js --write)');
  const lex = fs.existsSync(LEX_FILE) ? JSON.parse(fs.readFileSync(LEX_FILE, 'utf8')) : built;
  for (const m of checkLexicon(lex)) fail(m);
  const books = require('./books.fr.js');
  const ids = new Set(); const titles = new Set();
  for (const b of books) { if (ids.has(b.id)) fail(b.id + ' stands twice'); ids.add(b.id); if (titles.has(b.title)) fail('the title "' + b.title + '" stands twice'); titles.add(b.title); for (const m of checkBook(b, lex)) fail(b.id + ': ' + m); }
  if (arg('list')) for (const b of books) { const w = wordsOf(b, lex); console.log('\n' + b.id + ' [' + (b.series === 'first' ? 'étape ' + b.stage + ': ' + stageName(b.stage) : 'niveau ' + b.level) + '] ' + b.title + '\n  ' + b.pages.map(plain).join(' / ') + '\n  ' + Object.entries(w).filter(([, v]) => v.length).map(([k, v]) => k + ': ' + v.join(' ')).join(' · ') + (b.series === 'first' ? '\n  warm up: ' + warmUp(b, lex).join(' ') : '')); }
  if (arg('poison')) {
    const clone = (x) => JSON.parse(JSON.stringify(x));
    const early = () => clone(books.find((b) => b.series === 'first' && b.stage <= 4));
    const late = () => clone(books.find((b) => b.series === 'first' && b.stage >= TWO_FROM));
    const theme = () => clone(books.find((b) => b.series === 'theme' && b.level === 'A'));
    const st = (word) => { const r = read(word); return r.parse ? stageOfParse(r.parse) : 'refused'; };
    const wait = (word, n, why) => ['parse: ' + word + ' waits for stage ' + n + ' (' + why + ')', 'stage', () => (st(word) === n ? ['stage'] : ['got ' + st(word)])];
    const refused = (word, why) => ['parse: ' + word + ' is refused (' + why + ')', 'refuse', () => (read(word).refuse ? ['refuse'] : [])];
    const P = [
      ['a word of a later stage (maison early)', 'F1', () => { const b = early(); b.pages[0] = 'Lola a une maison.'; return checkBook(b, lex); }],
      ['a mot-outil of a later stage (avec early)', 'F1', () => { const b = early(); b.pages[1] = 'Ali rame avec Lola.'; return checkBook(b, lex); }],
      ['a word outside the list', 'not in the word list', () => { const b = early(); b.pages[2] = 'Lola a une locomotive.'; return checkBook(b, lex); }],
      ['a page of fifteen words', 'F4', () => { const b = early(); b.pages[0] = 'Ali a ri et Lola a ri et Rémi a ri et Mamie a ri.'; return checkBook(b, lex); }],
      ['four sentences on a page', 'F4', () => { const b = early(); b.pages[0] = 'Ali rame. Ali a ri. Ali lira. Ali rame.'; return checkBook(b, lex); }],
      ['one sentence on a page from stage 7 on', 'F4', () => { const b = late(); b.pages[0] = 'Le chat dort sur le lit.'; return checkBook(b, lex); }],
      ['one word alone on the last line', 'alone', () => { const b = early(); b.pages[0] = 'Ali rame sur la | mare.'; return checkBook(b, lex); }],
      ['a line of 23 characters', 'F7', () => { const b = early(); b.pages[0] = 'Mamie rame sur la mare.'; return checkBook(b, lex); }],
      ['five lines at level A', 'F7', () => { const b = theme(); b.pages[0] = 'a b | a b | a b | a b | a b'; return checkBook(b, lex); }],
      ['a liaison the note does not explain', 'F6', () => { const b = late(); b.pages[0] = 'Voilà les amis. | Il dort.'; return checkBook(b, lex); }],
      ['a straight apostrophe', 'T5', () => { const b = late(); b.pages[0] = "L'école est là. | Il dort."; return checkBook(b, lex); }],
      ['an ordinary space before a question mark', 'T5', () => { const b = early(); b.talk[0] = 'Qui rame ?'; return checkBook(b, lex); }],
      ['a cover picture the book does not show', 'cover picture is not', () => { const b = theme(); b.cover = { theme: 'animals', noun: 'whale' }; return checkBook(b, lex); }],
      ['a picture in a decodable book', 'no picture', () => { const b = early(); b.cover = { theme: 'animals', noun: 'cat', words: [] }; return checkBook(b, lex); }],
      ['a title with an untaught word', 'F1 title', () => { const b = early(); b.title = 'La maison'; return checkBook(b, lex); }],
      ['picture reader: a word nobody carries', 'T1', () => { const b = theme(); b.pages[0] = 'Voici un hippopotame.'; return checkBook(b, lex); }],
      ['picture reader: the picture word is not in the text', 'T2', () => { const b = theme(); b.pages[1] = 'Voici le petit.'; return checkBook(b, lex); }],
      ['picture reader: too many words at level A', 'T3', () => { const b = theme(); b.pages[2] = 'Et je vois le la les un une petit.'; return checkBook(b, lex); }],
      ['picture reader: four new words', 'T1', () => { const b = theme(); b.newWords = ['six', 'sept', 'huit', 'neuf']; return checkBook(b, lex); }],
      ['picture reader: long lines leave a booklet no picture', 'T4', () => { const b = theme(); b.level = 'G'; b.pages = Array(7).fill('je vois | je vois | je vois | je vois | je vois'); return checkBook(b, lex); }],
      ['picture reader: a new word of two words that stands nowhere', 'stands nowhere', () => { const b = theme(); b.newWords = ['Nouvel An']; return checkBook(b, lex); }],
      ['a word that needs care where the book does not allow it', 'F5', () => { const b = early(); b.pages[0] = 'Lola a une lame.'; return checkBook(b, lex); }],
      ['lexicon: a correspondence the scope lacks', 'L2', () => checkLexicon(Object.assign(clone(lex), { lune: { parse: 'l:l u:ou n:n e:_', stage: 1 } }))],
      ['lexicon: a parse that spells another word', 'L2', () => checkLexicon(Object.assign(clone(lex), { lune: { parse: 'l:l a:a n:n e:_', stage: 1 } }))],
      ['lexicon: a word without a vowel', 'L3', () => checkLexicon(Object.assign(clone(lex), { mm: { parse: 'mm:m', stage: 2 } }))],
      wait('chat', 5, 'a silent final t'), wait('livre', 5, 'two consonants side by side'), wait('ballon', 6, 'on'), wait('jambe', 6, 'am before b'), wait('sac', 7, 'a heard final c'), wait('guitare', 7, 'gu'), wait('merci', 14, 'soft c'),
      wait('belle', 8, 'e before a doubled consonant'), wait('mer', 8, 'the r of a short word is heard'), wait('étoile', 9, 'oi'), wait('sœur', 9, 'œu'), wait('rose', 10, 's between vowels'), wait('lapin', 11, 'in'), wait('faim', 11, 'aim at the end'), wait('chapeau', 12, 'eau'), wait('dent', 12, 'en'),
      wait('neige', 14, 'soft g'), wait('garçon', 14, 'ç'), wait('pigeon', 14, 'ge before o'), wait('hibou', 13, 'h'), wait('jouer', 15, '-er says é'), wait('nez', 15, '-ez'), wait('bonnet', 15, '-et'), wait('montagne', 15, 'gn'), wait('piquet', 15, '-et after qu'), wait('fille', 16, 'ille'), wait('soleil', 16, 'eil'), wait('grenouille', 16, 'ouill'),
      wait('chien', 17, 'ien'), wait('loin', 17, 'oin'), wait('photo', 17, 'ph'), wait('voyage', 18, 'y between vowels'), wait('taxi', 18, 'x says ks'), wait('addition', 18, 'tion'),
      refused('scène', 'sc before è'), wait('scie', 18, 'sc, with its own parse'), refused('chrono', 'ch says k'), refused('accident', 'cc before i'),
      wait('dormir', 5, 'd'), wait('bol', 6, 'b, after d'), wait('table', 6, 'b'), wait('coquille', 16, 'ill after qu'), wait('pays', 18, 'ay'),
      ...['œufs', 'bœufs', 'aiguille', 'album', 'aquarium', 'maximum', 'femme', 'monsieur', 'chorale', 'écho', 'science', 'patience', 'expérience', 'examen', 'agenda', 'tes', 'clown', 'football', 'camping', 'faon', 'second', 'faisait', 'tram'].map((w) => refused(w, 'no rule reads it')),
      refused('campent', 'a verb in -ent outside ENT'),
      ['a warm-up of a part with a word of a later stage', 'F8', () => { const b = late(); b.id = 'x'; b.warm = ['sac', 'lac', 'cube', 'clé', 'maison', 'cou']; return checkBook(b, lex); }],
      ['PARSES: a parse with a code the scope lacks', 'L2 PARSES', () => checkLexicon(lex, { PARSES: { femme: 'f:f e:a mm:m e:_' } })],
      ['a mot-outil is refused before its stage (deux at stage 7)', 'stage', () => [refuseFirst('deux', 7, lex) || '']],
      ['an elided word waits for its letter (d’ at stage 4)', 'stage', () => [refuseFirst('d’', 4, lex) || '']],
    ];
    let caught = 0;
    for (const [name, rule, run] of P) { const got = run(); if (got.some((m) => m.includes(rule))) caught++; else fail('POISON not caught: ' + name + ' (wanted ' + rule + '; got ' + (got.join(' | ') || 'nothing') + ')'); }
    const want = (word, p, s) => [word + ' = ' + p + ', stage ' + s, () => { const r = read(word); return r.parse === p && stageOfParse(r.parse) === s ? [] : [JSON.stringify(r) + ' stage ' + (r.parse ? stageOfParse(r.parse) : '-')]; }];
    const OK = [
      want('lune', 'l:l u:u n:n e:_', 4), want('le', 'l:l e:e', 2), want('que', 'qu:k e:e', 7), want('amies', 'a:a m:m i:i e:_ s:_', 5), want('bonne', 'b:b o:o nn:n e:_', 6), want('bon', 'b:b on:on', 6), want('tomate', 't:t o:o m:m a:a t:t e:_', 4),
      want('petit', 'p:p e:e t:t i:i t:_', 5), want('regarde', 'r:r e:e g:g a:a r:r d:d e:_', 7), want('secret', 's:s e:e c:k r:r et:è', 15), want('escargot', 'e:è s:s c:k a:a r:r g:g o:o t:_', 8), want('danse', 'd:d an:an s:s e:_', 6), want('tasse', 't:t a:a ss:s e:_', 4),
      want('pain', 'p:p ain:in', 11), want('laine', 'l:l ai:è n:n e:_', 13), want('grands', 'g:g r:r an:an d:_ s:_', 7), want('blanc', 'b:b l:l an:an c:_', 6), want('parc', 'p:p a:a r:r c:k', 7), want('temps', 't:t em:an p:_ s:_', 12), want('queue', 'qu:k eu:eu e:_', 9), want('vache', 'v:v a:a ch:ch e:_', 3),
      want('nuage', 'n:n u:u a:a g:j e:_', 14), want('bague', 'b:b a:a gu:g e:_', 7), want('paille', 'p:p a:a ill:y e:_', 16), want('vent', 'v:v en:an t:_', 12), want('animal', 'a:a n:n i:i m:m a:a l:l', 4), want('aile', 'ai:è l:l e:_', 13), want('théâtre', 'th:t é:é â:a t:t r:r e:_', 13), want('chaton', 'ch:ch a:a t:t on:on', 6),
      want('étaient', 'é:é t:t ai:è ent:_', 16), want('rient', 'r:r i:i ent:_', 16), want('voient', 'v:v oi:oi ent:_', 16), want('outils', 'ou:ou t:t i:i l:_ s:_', 5), want('villes', 'v:v i:i ll:l e:_ s:_', 5), want('client', 'c:k l:l i:i en:an t:_', 12), want('vient', 'v:v ien:ien t:_', 17), want('mangent', 'm:m an:an g:j ent:_', 16), want('content', 'c:k on:on t:t en:an t:_', 12), want('dessous', 'd:d e:e ss:s ou:ou s:_', 5), want('sept', 's:s e:è p:_ t:t', 8), want('mars', 'm:m a:a r:r s:s', 5),
      ['words, names, rare words, verbs and parses of a part leave the first 60 books as they are', () => {
        const L2 = { ...LISTS, WORDS: [...LISTS.WORDS, 'dorade'], NAMES: [...LISTS.NAMES, 'Rose', 'Prune', 'Fleur', 'Mai'], RARE: [...LISTS.RARE, 'chat', 'lune'], ENT: [...LISTS.ENT, 'vent'], PARSES: { ...LISTS.PARSES, chat: 'ch:ch a:a t:t' } };
        const lex2 = buildLexicon(L2); lex2.chat = { parse: 'ch:ch a:a t:t', stage: 1, name: 'Chat' };
        const own = books.filter(isLive); return own.length === 60 ? own.filter((b) => JSON.stringify([wordsOf(b, lex2), warmUp(b, lex2), mute(b, lex2), checkBook(b, lex2)]) !== JSON.stringify([wordsOf(b, lex), warmUp(b, lex), mute(b, lex), []])).map((b) => b.id) : [own.length + ' first books']; }],
      ['a later book is read with the words of the parts', () => { const b = early(); b.id = 'x'; const l2 = clone(lex); l2.lama = { ...l2.lama, name: 'Lama' }; b.title = 'Lama a ri'; b.stage = 4; return wordsOf(b, l2).decodable.includes('Lama') ? [] : ['not read']; }],
      ['et: a mot-outil is read whole from its stage', () => (refuseFirst('et', 1, lex) ? ['refused'] : [])],
      ['une: a mot-outil that becomes readable stays readable', () => (lex.une && lex.une.stage === 4 && !refuseFirst('une', 2, lex) ? [] : ['une ' + JSON.stringify(lex.une)])],
      ['les hiboux, un haricot: an h aspiré makes no liaison', () => liaisonsOf('Voilà les hiboux et un haricot.')],
      ['oui, un ami: a comma parts the words', () => liaisonsOf('Voilà les petits, Ali.')],
      ['« Sa valise est rose » prints the word rose, « Rose a un pot » the name', () => { const a = (id) => wordsOf(books.find((b) => b.id === id), lex).decodable; return a('la-valise-de-zoe').includes('rose') && a('le-haricot').includes('Rose') ? [] : ['the capital is wrong']; }],
      ['va-t-elle is two words', () => (tokens('Où va-t-elle ?').join() === 'Où,va,elle' ? [] : [tokens('Où va-t-elle ?').join()])],
      ['the t of fait-elle is heard and stays black', () => { const m = mute({ id: 'x', series: 'first', stage: 13, title: 'La pluie', pages: ['Que fait-elle ?', 'Un chat dort.', 'Il fait froid.'] }, lex); const n = mute({ id: 'x', series: 'first', stage: 13, title: 'La pluie', pages: ['Il fait froid.', 'Un chat dort.', 'Il dort.'] }, lex); return !m.fait && n.fait && n.fait.join() === '3' && m.chat ? [] : [JSON.stringify([m, n]).slice(0, 80)]; }],
      ['a picture word of several words stands whole, its parts are not listed as pictures', () => { const p = (words) => ({ theme: 'x', noun: 'y', words }); const w = wordsOf({ id: 'x', series: 'theme', level: 'C', title: 'La terre', cover: p(['ver de terre']), pics: [p(['ver de terre']), p(['ver de terre']), p(['ver de terre'])], pages: ['Le ver de terre | aime la terre.', 'Il est petit.', 'Il est l\u00e0.'] }, lex); return w.picture.join() === 'ver de terre' && w.decodable.includes('terre') && !w.sight.includes('de') ? [] : [JSON.stringify(w)]; }],
      ['a name no list holds keeps its capital (le Soleil), a word that also stands small loses it (la Lune, une lune)', () => { const p = (words) => ({ theme: 'x', noun: 'y', words }); const w = wordsOf({ id: 'x', series: 'theme', level: 'C', title: 'La nuit', cover: p(['nuit']), pics: [p(['nuit']), p(['nuit']), p(['nuit'])], pages: ['Voil\u00e0 le Soleil.', 'Je vois la Lune.', 'Une lune. Un chat.'] }, lex); const all = Object.values(w).flat(); return all.includes('Soleil') && all.includes('lune') && !all.includes('Lune') && all.includes('chat') && !all.includes('Chat') ? [] : [JSON.stringify(w)]; }],
      ['a new word of two words stands whole (Nouvel An)', () => { const p = (words) => ({ theme: 'x', noun: 'y', words }); const w = wordsOf({ id: 'x', series: 'theme', level: 'F', title: 'La nuit', newWords: ['Nouvel An'], cover: p(['nuit']), pics: [p(['nuit']), p(['nuit']), p(['nuit'])], pages: ['Voil\u00e0 le Nouvel An.', 'Il est l\u00e0.', 'Il dort.'] }, lex); return w.new.join() === 'Nouvel An' && !w.decodable.concat(w.sight).some((x) => /^(nouvel|an)$/i.test(x)) ? [] : [JSON.stringify(w)]; }],
      ['a compound the book names stands whole (peut-être), without the field its parts stand', () => { const p = (words) => ({ theme: 'x', noun: 'y', words }); const b = { id: 'x', series: 'theme', level: 'F', title: 'La nuit', cover: p(['nuit']), pics: [p(['nuit']), p(['nuit']), p(['nuit'])], pages: ['Il dort peut-être.', 'Il est là.', 'Il dort.'] }; const w = wordsOf({ ...b, whole: ['peut-être'] }, lex).decodable; const v = wordsOf(b, lex).decodable; return w.includes('peut-être') && !w.includes('peut') && v.includes('peut') && !v.includes('peut-être') ? [] : [w.join() + ' / ' + v.join()]; }],
      ['the silent letters of petites are its last two', () => (muteOf(parse('petites').parse).join() === '5,6' ? [] : [muteOf(parse('petites').parse).join()])],
      ['« On danse ? » dit le lion. is one sentence; Ouf ! Il dort. two', () => (sentences('« On danse ? » dit le lion.') === 1 && sentences('Ouf ! Il dort.') === 2 && sentences('« Coucou ! » Il dort.') === 2 ? [] : ['counted wrong'])],
      ['every real book passes', () => books.flatMap((b) => checkBook(b, lex))],
    ];
    for (const [name, run] of OK) { const got = run(); if (got.length) fail('POISON (must pass) refused: ' + name + ' (' + got.join(' | ') + ')'); else caught++; }
    console.log(caught + ' of ' + (P.length + OK.length) + ' poisons caught (' + OK.length + ' of them must pass)');
  }
  console.log(fails ? fails + ' problem(s)' : 'readers fr: ' + Object.keys(lex).length + ' words, ' + books.length + ' books (' + books.filter((b) => b.series === 'first').length + ' decodable, ' + books.filter((b) => b.series === 'theme').length + ' picture readers); all gates pass');
  process.exit(fails ? 1 : 0);
}
