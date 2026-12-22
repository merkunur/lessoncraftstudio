/**
 * sv-check-items.js — the items of the Swedish check cards (engine: sv-checks.js; Stage F-6, 2026-12-09). One entry per
 * worksheet type: { stage, items, write? }. `stage` is the stage of the Swedish reading scope (scripts/readers/scope.sv.js)
 * the unit of the type has reached at its END (the check is given then): every word a child reads on a card is held to it
 * (förskoleklass 0 and 2, årskurs 1: 2, 4, 6, 9; årskurs 2 and the maths cards: 15, every stage). `write`: the two tasks of
 * the unit check's writing or observation part (scripts/assessments/rubrics/sv.json names them).
 *
 * Every item is drawn from the type's OWN bank (data/literacy/sv-a.js, sv-b.js, sv-2a.js, sv-2b.js) or written to what its
 * lesson teaches; the rules of every list:
 *   - one right answer: a wrong letter never stands in the word (nor a letter a child takes for its sound, HUNT.near); a
 *     wrong spelling never spells another real word; a wrong sentence breaks the rule the lesson teaches and nothing else;
 *   - no answer told by position (the options are shuffled), by length (the options of a card are alike in length), or by
 *     the first word (a gap at the start of a sentence has every option with a capital letter);
 *   - a picture a child must NAME is never one of the pictures a Swedish child names otherwise (lib/picture-rules-r4.js
 *     askPics('sv'), the bank's UNSURE list, and the ones this file lists in AMBIGUOUS).
 */
'use strict';
const lazy = (f) => { let v; return () => (v === undefined ? (v = f()) : v); };
const A = lazy(() => require('../../data/literacy/sv-a.js'));
const SB = lazy(() => require('./sv-b-kit.js').B);
const C2A = lazy(() => require('../../data/literacy/sv-2a.js'));
const C2B = lazy(() => require('../../data/literacy/sv-2b.js'));
const SC = lazy(() => require('./sv-a-scope.js'));
const P = (w) => require('./sv-checks.js').picPath(w);

/* ================================================================ pictures a child names */
// pictures a child may call by another name (a wave or a scale; a leg or a bone; a crane or a tap …)
const AMBIGUOUS = new Set(['våg', 'våg-väga', 'mask', 'mask-ansikte', 'ben', 'gran', 'skog', 'strand', 'hav', 'kran', 'kran-lyft', 'paket', 'å', 'ö', 'träd', 'låda', 'dator', 'telefon', 'manet', 'astronaut', 'stege', 'kuvert', 'frimärke', 'kamera', 'läsa', 'måla', 'dansa', 'cykla', 'baka', 'brev', 'tröja', 'ubåt', 'jordglob', 'isbjörn', 'brunbjörn', 'fönster', 'bord', 'citron', 'smör', 'bröd', 'mjölk', 'tandkräm', 'tandborste', 'gräs', 'svamp', 'spik', 'slips', 'skål', 'gurka', 'rädisa', 'larv', 'skata', 'hare', 'mås', 'ödla', 'tulpan', 'apelsin', 'ambulans', 'robot', 'traktor', 'staket', 'väst', 'vante', 'druvor', 'ärtor', 'delfin', 'fjäril', 'igloo']);
const askSv = lazy(() => { try { return new Set(Object.keys(require('../../lib/picture-rules-r4.js').askPics('sv'))); } catch (e) { return new Set(); } });
/** a picture a child can name for sure */
function named(w) {
  if (AMBIGUOUS.has(w) || A().UNSURE.includes(w)) return false;
  let p; try { p = P(w); } catch (e) { return false; }
  return !askSv().has(p);
}
/** the bank words that have a picture, at a stage at most N (a word a child reads: readable at N); said: the teacher says
 *  the word (the picture need not be one every child names alike, but never one that shows something else) */
function picWords(N, said) {
  const out = new Set();
  for (const B of [A(), SB(), C2A(), C2B()]) for (const [w, p] of Object.entries(B.PICS || {})) if (typeof p === 'string' && SC().readable(w, N) && (said ? !AMBIGUOUS.has(w) : named(w))) out.add(w);
  return [...out].sort();
}

/* ================================================================ förskoleklass: the first letter sounds */
// the letters of the unit Första bokstavsljuden (K-730 s o, K-731 l a, K-733 r i m): every one taught when the check is given
const F_LETTERS = ['s', 'o', 'l', 'a', 'r', 'i', 'm'];
const soundsOf = (w) => { const out = []; for (const s of SC().sounds(w)) { if (s === 'x') out.push('k', 's'); else out.push(s); } return out; };
/** cards of a letter sheet: the picture, three letters; the right letter begins the word (or, for a vowel the library has
 *  few pictures beginning with, is heard in it); a wrong letter is nowhere in the word and is no letter a child mixes up */
function letterChoice(sheet, unitLetters) {
  const H = A().HUNT, out = [];
  for (const L of A().SHEETS[sheet].letters) {
    const h = H[L];
    for (const w of h.pool.concat(h.reserve || [])) {
      if (!named(w)) continue;
      const s = soundsOf(w);
      const initial = s[0] === L;
      if (h.mode === 'initial' && !initial) continue;
      if (h.mode === 'hear' && !s.includes(L)) continue;
      const lw = w.toLowerCase();
      const wrong = unitLetters.filter((x) => x !== L && !lw.includes(x) && !h.near.includes(x) && !(H[x] && H[x].near.includes(L)));
      if (wrong.length < 2) continue;
      out.push({ L, w, initial, wrong });
    }
  }
  return out;
}
function letterItems(sheet) {
  return letterChoice(sheet, F_LETTERS).map((c, k) => ({
    q: c.initial ? 'Säg vad bilden heter. Vilket ljud börjar ordet med?' : 'Säg vad bilden heter. Vilket av ljuden hör du i ordet?',
    say: true, big: true, f: c.w, read: c.w, right: c.L, wrong: [c.wrong[k % c.wrong.length], c.wrong[(k + 1) % c.wrong.length]],
  }));
}
// K-734 (bygga ord med magnetbokstäver): read three words, ring the one the picture shows (the words of stage 2)
const K734 = [['ros', ['ris', 'mos']], ['sol', ['sal', 'sil']], ['lim', ['rim', 'sil']], ['ram', ['rim', 'mor']]];

/* ================================================================ årskurs 1: a letter missing in a word */
/** the picture and its word with one letter missing (a letter of the sheet; it stands once in the word); every letter
 *  printed is taught at the unit's stage and the whole word is readable then */
function gapItems(letters, N, words) {
  const out = [];
  for (const w of words || picWords(N, true)) {
    if (!SC().readable(w, N)) continue;
    const lw = w.toLowerCase();
    for (const L of letters) {
      const at = [...lw].map((c, i) => (c === L ? i : -1)).filter((i) => i >= 0);
      if (at.length !== 1) continue;
      // (never a doubled letter or ck: the sound is one letter there)
      const i = at[0];
      if (lw[i - 1] === L || lw[i + 1] === L || (L === 'c' && lw[i + 1] === 'k')) continue;
      out.push({ q: 'Lyssna på ordet. Skriv bokstaven som fattas.', say: true, f: w, read: w, gap: { before: lw.slice(0, i), answer: L, after: lw.slice(i + 1), w: 46 } });
    }
  }
  return out;
}

/* ================================================================ hjärtord in a sentence */
/** a sentence with a box where a hjärtord goes; the options are hjärtord of the lesson that do not fit there */
function heartGap(s, answer, wrong) {
  const cap = /^__/.test(s);
  const up = (x) => (cap ? x.charAt(0).toUpperCase() + x.slice(1) : x);
  return { q: 'Vilket ord passar i meningen?', say: true, s: s.replace('__', '___'), right: up(answer.toLowerCase()), wrong: wrong.map(up) };
}

/* ================================================================ the items */
const ITEMS = {
  /* ---------------- förskoleklass: Första bokstavsljuden (stage 2 at the end of the unit) */
  'K-730': { stage: 2, items: () => letterItems('K-730') },
  'K-731': { stage: 2, items: () => letterItems('K-731') },
  'K-733': { stage: 2, items: () => letterItems('K-733') },
  'K-734': { stage: 2, items: () => K734.map(([w, wr]) => ({ q: 'Lyssna på ordet. Läs orden och ringa in det.', say: true, f: w, read: w, right: w, wrong: wr })) },

  /* ---------------- förskoleklass: Samtala och berätta (nothing is read: pictures and boxes) */
  // K-738 ord i en mening: the teacher reads the sentence; the child rings the row with as many boxes as words
  // (the page's sentences and twelve more of the same kind, so that the unit check and the three checks of the year each find their own)
  'K-738': { stage: 0, items: () => SB().WORD_SENTENCES.concat([
    { s: 'Hästen springer.', pic: 'häst' }, { s: 'Grisen är rosa.', pic: 'gris' }, { s: 'Musen äter ost.', pic: 'mus' }, { s: 'Björnen sover i idet.', pic: 'björn' },
    { s: 'Kaninen äter en morot.', pic: 'kanin' }, { s: 'Tåget kör.', pic: 'tåg' }, { s: 'Bussen är gul.', pic: 'buss' }, { s: 'Räven springer i skogen.', pic: 'räv' },
    { s: 'Apan klättrar.', pic: 'apa' }, { s: 'Lejonet ryter högt.', pic: 'lejon' }, { s: 'Månen lyser på natten.', pic: 'måne' }, { s: 'Blomman är röd.', pic: 'blomma' },
  ]).filter((x) => named(x.pic)).map((x) => {
    const n = x.s.replace(/[.!?]/g, '').split(/\s+/).length;
    const boxes = (k) => `<svg width="${k * 20 + 4}" height="24" viewBox="0 0 ${k * 20 + 4} 24" aria-hidden="true">${Array.from({ length: k }, (_, i) => `<rect x="${2 + i * 20}" y="3" width="16" height="16" rx="3" fill="#FFFFFF" stroke="#3A3530" stroke-width="2.2"/>`).join("")}</svg>`;
    const ns = [n].concat([2, 3, 4, 5].filter((m) => m !== n).sort((a, b) => Math.abs(a - n) - Math.abs(b - n)).slice(0, 2));
    return { q: 'Hur många ord är det i meningen? Ringa in rätt antal rutor.', say: true, read: x.s, f: x.pic, html: ns.map(boxes), choices: ns.map(String) };
  }) },
  // K-737 berättarhanden: the observation part (the child tells; the teacher listens)
  'K-737': { stage: 0, items: [], write: [
    { id: 'helg', prompt: 'Berätta i ringen om något du gjorde i helgen. Vem var med? Var var du? Vad hände?' },
    { id: 'lek', prompt: 'Berätta i ringen om en lek du tycker om. Vem leker du med? Var leker ni? Hur går leken till?' },
  ] },

  // K-735 samtalsregler: the teacher reads a rule; the child circles the scene that shows it (the page's own matching)
  'K-735': { stage: 0, items: () => {
    const A = require('./sv-b-art.js'), R = SB().RULES_F, out = [];
    const scene = (r, v) => `<div style="border:2px solid #C9BFAE;border-radius:8px;background:#fff;padding:2px">${A.talkScene(r.scene, 80, 64, v)}</div>`;
    R.forEach((r, i) => {
      for (let v = 0; v < 2; v++) {
        const others = R.filter((x) => x.id !== r.id), o2 = [others[(i + v) % 3], others[(i + v + 1) % 3]];
        const set = [r].concat(o2);
        out.push({ read: r.text, q: 'Lyssna på regeln. Ringa in bilden som visar regeln.', say: true, html: set.map((x, k) => scene(x, v * 4 + k)), choices: set.map((x) => x.id) });
      }
    });
    return out;
  } },

  /* ---------------- förskoleklass: Högläsning och boksamtal (the teacher reads; the options are pictures) */
  'K-742': { stage: 0, items: [
    { read: 'Kaninen tappade sin mössa i skogen.', q: 'Vem tappade sin mössa?', say: true, pics: ['kanin', 'räv', 'uggla'] },
    { read: 'Vinden tog ballongen, och den fastnade i ett högt träd.', q: 'Vad fastnade i trädet?', say: true, pics: ['ballong', 'mössa', 'paraply'] },
    { read: 'Ekorren klättrade upp i granen och åt en kotte.', q: 'Vem klättrade upp i granen?', say: true, pics: ['ekorre', 'igelkott', 'mus'] },
    { read: 'Grisen byggde ett sandslott på stranden.', q: 'Var var grisen?', say: true, pics: ['strand', 'skog', 'berg'] },
    { read: 'Måsen tog grisens tårta och flög iväg.', q: 'Vad tog måsen?', say: true, pics: ['tårta', 'mössa', 'ballong'] },
    { read: 'Katten sov på soffan hela dagen.', q: 'Vem sov på soffan?', say: true, pics: ['katt', 'hund', 'häst'] },
    { read: 'Grodan hoppade ner i sjön och simmade.', q: 'Var simmade grodan?', say: true, pics: ['sjö', 'skog', 'berg'] },
    { read: 'Musen hittade en stor bit ost under bordet.', q: 'Vad hittade musen?', say: true, pics: ['ost', 'morot', 'tårta'] },
  ] },
  // K-743 sagor med tre: the biggest and the smallest (Bockarna Bruse, Guldlock)
  'K-743': { stage: 0, items: () => {
    const out = [];
    const things = [['get', 'bocken'], ['björn', 'björnen'], ['skål', 'skålen'], ['stol', 'stolen'], ['säng', 'sängen']];
    const size = (w, px, k) => `<div style="width:96px;height:96px;display:flex;align-items:flex-end;justify-content:center">${require('./de-check-kit.js').picImg(P(w), px, 'data-sv-size="' + k + '"')}</div>`;
    for (const [w, def] of things) {
      out.push({ q: 'Ringa in den största ' + def + '.', say: true, html: [size(w, 92, 'stor'), size(w, 60, 'mellan'), size(w, 36, 'liten')], choices: ['stor', 'mellan', 'liten'] });
      out.push({ q: 'Ringa in den minsta ' + def + '.', say: true, html: [size(w, 36, 'liten'), size(w, 60, 'mellan'), size(w, 92, 'stor')], choices: ['liten', 'mellan', 'stor'] });
    }
    return out;
  } },
  // K-744 faktabok eller sagobok: the real bear (the fact book) or the bear of the saga (the story book)
  // (the two books as the lesson draws them: the fact book a bear in its forest, the story book a bear with a crown)
  'K-744': { stage: 0, items: () => {
    // the two books of the lesson, drawn (the same two in every box: lists shapesOk): the fact book with a magnifying glass
    // and a leaf, the story book with a crown and stars; the teacher names them, the child does not need to read the label
    const book = (kind) => {
      const label = kind === 'fakta' ? 'Faktabok' : 'Sagobok', ink = kind === 'fakta' ? '#146B5E' : '#F2784B';
      const sign = kind === 'fakta'
        ? '<circle cx="44" cy="40" r="15" fill="#FFFFFF" stroke="#3A3530" stroke-width="4"/><line x1="55" y1="51" x2="68" y2="64" stroke="#3A3530" stroke-width="6" stroke-linecap="round"/><path d="M38 46 Q38 32 51 31 Q50 45 38 46 Z" fill="#6BA368"/>'
        : '<path d="M28 52 L30 30 L40 41 L48 26 L56 41 L66 30 L68 52 Z" fill="#F4C542" stroke="#3A3530" stroke-width="2.5" stroke-linejoin="round"/><circle cx="22" cy="20" r="3.5" fill="#F4C542"/><circle cx="74" cy="18" r="3" fill="#F4C542"/><circle cx="78" cy="62" r="3" fill="#F4C542"/>';
      const svg = `<svg width="92" height="84" viewBox="0 0 96 84" aria-hidden="true"><rect x="10" y="4" width="76" height="76" rx="6" fill="${ink}" opacity="0.18" stroke="${ink}" stroke-width="3"/><rect x="10" y="4" width="10" height="76" rx="3" fill="${ink}"/>${sign}</svg>`;
      return `<div style="display:flex;flex-direction:column;align-items:center;gap:2px;border:3px solid ${ink};border-radius:8px;padding:4px 6px;background:#fff"><span style="font:800 13px/1.1 Nunito,sans-serif;color:${ink}">${label}</span>${svg}</div>`;
    };
    return SB().BEAR.filter((x) => { try { P(x.pic); return true; } catch (e) { return false; } }).map((x) => ({
      read: x.s, q: 'Hör meningen till faktaboken eller till sagoboken? Ringa in boken.', say: true, f: x.pic,
      html: x.book === 'fakta' ? [book('fakta'), book('saga')] : [book('saga'), book('fakta')], choices: x.book === 'fakta' ? ['fakta', 'saga'] : ['saga', 'fakta'],
    }));
  } },

  /* ---------------- årskurs 1: Bokstäver och ljud 1 (stage 2) */
  'G1-710': { stage: 2, items: () => gapItems(['s', 'o', 'l', 'a'], 2) },
  'G1-711': { stage: 2, items: () => gapItems(['r', 'i', 'm'], 2) },
  'G1-712': { stage: 2, items: [
    heartGap('Det __ ris.', 'är', ['och', 'jag']),
    heartGap('Jag __ Mia ror.', 'och', ['är', 'det']),
    heartGap('Mia __ Ola ror.', 'och', ['är', 'jag']),
    heartGap('Mor __ jag ror.', 'och', ['är', 'det']),
    heartGap('Det __ rosor.', 'är', ['och', 'jag']),
    heartGap('Det är Mia __ mor.', 'och', ['är', 'jag']),
    heartGap('Jag __ Lisa.', 'är', ['och', 'det']),
    heartGap('Det __ sol.', 'är', ['och', 'jag']),
  ] },
  'G1-713': { stage: 2, items: () => [['ros', ['sol', 'lim']], ['sol', ['ram', 'ros']], ['lim', ['ros', 'ram']], ['ram', ['lim', 'sol']]].map(([w, wr]) => ({ q: 'Läs ordet. Ringa in bilden som ordet säger.', say: true, s: w, pics: [w].concat(wr) })) },

  /* ---------------- årskurs 1: Bokstäver och ljud 2 (stage 4) */
  'G1-714': { stage: 4, items: () => gapItems(['n', 'e', 't'], 4) },
  'G1-715': { stage: 4, items: () => A().CLUSTER.pics.filter(([w]) => named(w)).map(([w, cl], k) => {
    const opts = A().CLUSTER.options.filter((o) => o !== cl && !w.startsWith(o));
    return { q: 'Lyssna på ordet. Vilka två bokstäver börjar ordet med?', say: true, big: true, f: w, read: w, right: cl, wrong: [opts[k % opts.length], opts[(k + 1) % opts.length]] };
  }) },
  'G1-716': { stage: 4, items: () => gapItems(['u', 'f', 'å'], 4) },
  'G1-717': { stage: 4, items: [
    heartGap('__ är ute.', 'de', ['på', 'till']),
    heartGap('Ola står __ stenen.', 'på', ['som', 'de']),
    heartGap('Rosen är __ mor.', 'till', ['som', 'de']),
    heartGap('Det är Ola __ ror.', 'som', ['på', 'till']),
    heartGap('Mia står __ stolen.', 'på', ['som', 'de']),
    heartGap('__ ror ut.', 'de', ['till', 'på']),
    heartGap('Det är mor __ står.', 'som', ['till', 'de']),
  ] },
  'G1-718': { stage: 4, items: () => {
    const pool = A().SENT4.filter((x) => !x.skip && named(x.pic));
    const pics = [...new Set(pool.map((x) => x.pic))];
    return pool.map((x, k) => { const o = pics.filter((p) => p !== x.pic); return { q: 'Läs meningen. Ringa in bilden som passar.', say: true, s: x.s, pics: [x.pic, o[k % o.length], o[(k + 2) % o.length]] }; });
  } },

  /* ---------------- årskurs 1: Bokstäver och ljud 3 (stage 6) */
  'G1-719': { stage: 6, items: () => gapItems(['k', 'ä', 'v'], 6) },
  'G1-720': { stage: 6, items: () => gapItems(['h', 'j', 'd'], 6) },
  'G1-721': { stage: 6, items: [
    heartGap('__ heter du?', 'vad', ['med', 'dig']),
    heartGap('Nils är __.', 'med', ['vad', 'hon']),
    heartGap('Ser du __? Här är jag!', 'mig', ['med', 'vad']),
    heartGap('Vilar du __ på stolen?', 'dig', ['med', 'vad']),
    heartGap('__ har hästar.', 'hon', ['med', 'dig']),
    heartGap('Ola tar __ ost.', 'med', ['vad', 'hon']),
    heartGap('__ är det?', 'vad', ['med', 'mig']),
    heartGap('__ heter Lisa.', 'hon', ['med', 'mig']),
    heartGap('Jag ser __, Ola!', 'dig', ['med', 'vad']),
  ] },
  // G1-722 läsa en kort text flytande: a short text and a question with three pictures
  'G1-722': { stage: 6, items: () => {
    const out = [];
    const lines = (t, i, j) => t.lines.slice(i, j).map((l) => l.replace(/\s*\|\s*/g, ' ')).join(' ');
    const T = A().TEXTS6;
    const v = T.find((t) => t.id === 'vera'), d = T.find((t) => t.id === 'doris');
    out.push({ q: 'Läs. Vad är Raja?', s: lines(v, 0, 2), pics: ['häst', 'hund', 'ko'] });
    out.push({ q: 'Läs. Var står Raja?', s: lines(v, 1, 2), pics: ['hus', 'tält', 'bil'] });
    out.push({ q: 'Läs. Vad ser de vid ån?', s: lines(v, 3, 5), pics: ['fisk', 'katt', 'mus'] });
    out.push({ q: 'Läs. Vad är Doris?', s: lines(d, 0, 2), pics: ['hund', 'katt', 'häst'] });
    out.push({ q: 'Läs. Vad är de ute med?', s: lines(d, 1, 3), pics: ['drake', 'båt', 'cykel'] });
    out.push({ q: 'Läs. Vad tar Doris?', s: lines(d, 4, 6), pics: ['drake', 'ballong', 'cykel'] });
    return out;
  } },
  // G1-723 diktamen: the teacher says the word, the child writes it
  'G1-723': { stage: 6, items: () => A().DICT6.three.filter((w) => named(w) && SC().readable(w, 6)).map((w) => ({ q: 'Lyssna på ordet. Skriv ordet.', read: w, say: true, f: w, gap: { before: '', answer: w, after: '', w: 150 } })) },

  /* ---------------- årskurs 1: Bokstäver och ljud 4 (stage 9) */
  'G1-724': { stage: 9, items: () => gapItems(['g', 'y', 'p'], 9) },
  'G1-725': { stage: 9, items: () => gapItems(['b', 'ö'], 9) },
  'G1-726': { stage: 9, items: () => {
    const G = A().BDP.gap, out = [];
    for (const L of ['b', 'd', 'p']) for (const w of G[L]) if (named(w) && SC().readable(w, 9)) out.push({ q: 'Lyssna på ordet. Vilken bokstav fattas: b, d eller p?', say: true, big: true, f: w, read: w, s: '_' + w.slice(1), right: L, wrong: ['b', 'd', 'p'].filter((x) => x !== L) });
    return out;
  } },
  'G1-728': { stage: 9, items: [
    heartGap('Jag ser __.', 'dem', ['hade', 'kom']),
    heartGap('Vi __ kul.', 'hade', ['dem', 'någon']),
    heartGap('Det är __ snö.', 'mycket', ['dem', 'kom']),
    heartGap('Är det __ där?', 'någon', ['dem', 'hade']),
    heartGap('Jag är __ här.', 'också', ['dem', 'kom']),
    heartGap('__ och se!', 'kom', ['dem', 'hade']),
    heartGap('Mia __ röda byxor.', 'hade', ['dem', 'någon']),
    heartGap('Pia läser __.', 'också', ['någon', 'hade']),
  ] },

  /* ---------------- årskurs 1: Högläsning och berättande (stage 4; the teacher reads) */
  'G1-735': { stage: 4, items: [
    { read: 'Ella vaknar och äter en smörgås. Sedan cyklar hon till skolan. Till sist läser hon en bok.', q: 'Vad gjorde Ella först?', say: true, pics: ['bröd', 'cykel', 'bok'] },
    { read: 'Ali och morfar flyger drake. Sedan fastnar draken i ett träd. Till sist lyser månen, och de går hem.', q: 'Vad hände sist?', say: true, pics: ['måne', 'drake', 'träd'] },
    { read: 'Omar bygger en snögubbe. Sedan åker han kälke. Till sist dricker han varm mjölk.', q: 'Vad gjorde Omar i mitten?', say: true, pics: ['kälke', 'snögubbe', 'mjölk'] },
    { read: 'Mia åker buss till stan. Sedan köper hon en glass. Till sist åker hon tåg hem.', q: 'Vad gjorde Mia först?', say: true, pics: ['buss', 'glass', 'tåg'] },
    { read: 'Leo åker båt ut på sjön. Sedan fångar han en fisk. Till sist åker han bil hem.', q: 'Vad hände i mitten?', say: true, pics: ['fisk', 'båt', 'bil'] },
    { read: 'Sara plockar ett äpple. Sedan äter hon en banan. Till sist dricker hon ett glas mjölk.', q: 'Vad gjorde Sara sist?', say: true, pics: ['mjölk', 'äpple', 'banan'] },
  ] },
  // G1-736 rim: the picture and three pictures; one rhymes with it
  'G1-736': { stage: 4, items: () => {
    const pairs = [['katt', 'hatt'], ['hus', 'mus'], ['sol', 'stol'], ['ko', 'sko'], ['tand', 'hand'], ['lök', 'kök']];
    const out = [];
    pairs.forEach(([a, b], k) => {
      const others = pairs.filter((_, j) => j !== k).flat();
      for (const [x, y] of [[a, b], [b, a]]) { const ps = [y, others[(k * 3) % others.length], others[(k * 3 + 5) % others.length]]; out.push({ q: 'Lyssna på orden. Vilken bild rimmar på bilden till vänster?', say: true, read: [x].concat(ps.slice().sort()).join(', '), f: x, pics: ps }); }
    });
    return out;
  } },
  // G1-737 visa och berätta: the observation part
  'G1-737': { stage: 4, items: [], write: [
    { id: 'sak', prompt: 'Visa en sak du har med dig och berätta om den: vad den är, var den kommer ifrån och varför du tycker om den. Svara på en fråga från en kompis.' },
    { id: 'bok', prompt: 'Visa en bok du tycker om och berätta om den: vad den heter, vad den handlar om och varför du tycker om den. Svara på en fråga från en kompis.' },
  ] },

  /* ---------------- årskurs 1: Skriva egna texter (stage 9) */
  'G1-730': { stage: 9, items: () => A().SPACES.three.concat(A().DICT6.sentences).filter((x) => SC().textReadable(typeof x === 'string' ? x : x.s, 9)).map((x) => {
    const s = typeof x === 'string' ? x : x.s, w = s.split(' ');
    const glue1 = w[0] + w[1] + (w.length > 2 ? ' ' + w.slice(2).join(' ') : '');
    const glue2 = w.slice(0, -1).join(' ') + w[w.length - 1].replace(/^/, '');
    const two = w.length > 2 ? w.slice(0, w.length - 2).join(' ') + ' ' + w[w.length - 2] + w[w.length - 1] : s.replace(' ', '');
    // (the child reads the three sentences: a sentence read aloud would stand on the card the child reads)
    return { q: 'Vilken mening har mellanrum mellan alla ord?', say: true, rightOnly: true, right: s, wrong: [glue1, two === glue1 ? glue2 : two].filter((v, i, arr) => v !== s && arr.indexOf(v) === i) };
  }).filter((it) => it.wrong.length === 2) },
  'G1-742': { stage: 9, items: () => SB().KEY_SENTENCES.concat(['Vi såg grisar.', 'Vi låg i solen.', 'Bus är vit.', 'Bus äter hö.']).filter((s) => SC().textReadable(s, 9)).map((s) => ({
    q: 'Vilken mening är rätt skriven, med stor bokstav och punkt?', say: true, right: s, wrong: [s.charAt(0).toLowerCase() + s.slice(1), s.replace(/\.$/, '')],
  })) },
  'G1-750': { stage: 9, items: [], write: [
    { id: 'parken', prompt: 'Skriv om en dag i parken. Skriv vad som hände först, sedan och sist.', picture: { theme: 'pets', file: 'dog' } },
    { id: 'snon', prompt: 'Skriv om en dag i snön. Skriv vad som hände först, sedan och sist.', picture: { theme: 'winter', file: 'snowman' } },
  ] },

  /* ---------------- årskurs 1: Faktatexter och läsfixare (stage 9) */
  'G1-744': { stage: 9, items: () => SB().HARE_SAGA.concat(SB().HARE_FACT).filter((x) => SC().textReadable(x.s, 9)).map((x) => ({
    q: 'Är meningen från sagan om Hugo eller från faktatexten om harar?', say: true, s: x.s,
    right: SB().HARE_SAGA.includes(x) ? 'saga' : 'fakta', wrong: [SB().HARE_SAGA.includes(x) ? 'fakta' : 'saga'],
  })) },
  'G1-745': { stage: 9, items: [
    { q: 'Var bor räven?', s: 'Räven bor ofta i skogen.', right: 'i skogen', wrong: ['i havet', 'i bilen'] },
    { q: 'Hur ser räven ut?', s: 'Räven har rödbrun päls.', right: 'rödbrun päls', wrong: ['vit päls', 'gröna fjädrar'] },
    { q: 'Vad äter räven?', s: 'Räven äter sorkar och fåglar.', right: 'sorkar och fåglar', wrong: ['gräs och blad', 'ost och kakor'] },
    { q: 'När jagar räven?', s: 'Räven jagar oftast när det är mörkt.', right: 'när det är mörkt', wrong: ['när det är varmt', 'när det är sol'] },
    { q: 'Vad är räven släkt med?', s: 'Räven är släkt med hunden.', right: 'hunden', wrong: ['grisen', 'kon'] },
  ] },
  'G1-746': { stage: 9, items: () => { const C = SB().FARM.captions.filter((x) => SC().textReadable(x.s, 9)); return C.map((x, k) => ({ q: 'Vilken bildtext passar bilden?', say: true, f: x.pic, right: x.s, wrong: [C[(k + 1) % C.length].s, C[(k + 2) % C.length].s] })); } },

  /* ---------------- årskurs 2: Långa och korta vokaler */
  'G2-704': { stage: 15, items: () => C2A().TWO_SENT.map(([b, r, w, a]) => ({ q: 'Vilket ord är rätt stavat?', s: b + ' ___ ' + a, right: r, wrong: [w] })) },
  'G2-706': { stage: 15, items: () => C2A().PAIR_SENT.map(([b, a, pair, r]) => ({ q: 'Vilket ord passar i meningen?', s: (b + ' ___ ' + a).replace(' .', '.').trim(), right: r, wrong: pair.filter((x) => x !== r) })) },
  'G2-707': { stage: 15, items: () => C2A().KCK.filter(([w]) => named(w)).map(([w, a, r, b]) => ({ q: 'Säg vad bilden heter. Ska det stå k eller ck?', f: w, read: w, big: true, s: a + ' _ ' + b, right: r, wrong: [r === 'k' ? 'ck' : 'k'] })) },
  'G2-708': { stage: 15, items: () => C2A().MM_SENT.map(([b, stem, r, end, a]) => ({ q: 'Ska det stå m eller mm?', big: true, s: ((b ? b + ' ' : '') + stem + '_' + end + (a ? (/^[.?!]/.test(a) ? a : ' ' + a) : '')).trim(), right: r, wrong: [r === 'm' ? 'mm' : 'm'] })) },

  /* ---------------- årskurs 2: Läsfixarna */
  'G2-712': { stage: 15, items: () => {
    const out = [];
    for (const t of C2A().DETECT) for (const x of t.words) {
      const s = t.text.find((l) => new RegExp('(?<!\\p{L})' + x.w + '(?!\\p{L})', 'iu').test(l));
      if (!s || !x.right || !x.wrong || x.wrong.length < 2) continue;
      out.push({ q: 'Vad betyder ”' + x.w + '” i meningen?', s, right: x.right, wrong: x.wrong.slice(0, 2) });
    }
    return out;
  } },
  'G2-713': { stage: 15, items: [
    { q: 'Vilken färg har soffan?', s: 'I rummet står en stor, blå soffa.', right: 'blå', wrong: ['röd', 'grön'] },
    { q: 'Vilken färg har mattan?', s: 'Framför soffan ligger en rund, röd matta.', right: 'röd', wrong: ['blå', 'gul'] },
    { q: 'Var sitter katten?', s: 'På mattan sitter en liten, svart katt.', right: 'på mattan', wrong: ['på soffan', 'i fönstret'] },
    { q: 'Vilken färg har ugglans ögon?', s: 'Hon har stora, gula ögon och en liten, brun näbb.', right: 'gula', wrong: ['bruna', 'gröna'] },
    { q: 'Var ligger stenen?', s: 'Under trädet ligger en stor, grå sten.', right: 'under trädet', wrong: ['i trädet', 'bredvid huset'] },
    { q: 'Vad ligger framför huset?', s: 'Framför huset ligger en stor, grå båt.', right: 'en båt', wrong: ['en bil', 'en hund'] },
    { q: 'Var sitter måsen?', s: 'Uppe på taket sitter en vit mås.', right: 'på taket', wrong: ['på båten', 'på stenen'] },
    { q: 'Vilken färg har cykeln?', s: 'Under trädet står en liten, gul cykel.', right: 'gul', wrong: ['röd', 'blå'] },
    { q: 'Var sitter haren?', s: 'På gräset sitter en stor, brun hare.', right: 'på gräset', wrong: ['i trädet', 'på cykeln'] },
  ] },
  'G2-716': { stage: 15, items: () => {
    const CR = C2A().CREATORS, out = [];
    for (const c of CR) for (const b of c.books) {
      const q = c.role === 'illustratör' ? 'Vem ritade bilderna i boken?' : c.role === 'både' ? 'Vem skrev och ritade boken?' : 'Vem skrev boken?';
      // (Astrid Lindgren and Ilon Wikland made books together: neither is a wrong option of the other's books)
      const pair = ['Astrid Lindgren', 'Ilon Wikland'];
      const wrong = CR.filter((x) => x !== c && !(pair.includes(c.name) && pair.includes(x.name))).map((x) => x.name);
      out.push({ q, s: '”' + b + '”', right: c.name, wrong: wrong.slice(0, 2) });
    }
    return out;
  } },

  /* ---------------- årskurs 2: ng-, sj-, tj- och j-ljud */
  'G2-720': { stage: 15, items: () => C2A().SJ.filter(([, , , p]) => !String(p).startsWith('#') && named(p)).map(([w, sp, rest, p], k) => {
    const opts = ['sj', 'sk', 'skj', 'stj'].filter((o) => o !== sp);
    return { q: 'Säg vad bilden heter. Hur börjar ordet?', f: p, read: w, big: true, s: '_ ' + rest, right: sp, wrong: [opts[k % 3], opts[(k + 1) % 3]] };
  }) },
  'G2-721': { stage: 15, items: () => {
    const REAL = new Set(['kur', 'kol', 'kök', 'tjök']);
    return C2A().TJ.filter(([, , , p]) => !String(p).startsWith('#') && named(p)).map(([w, sp, rest, p]) => {
      const wrong = ['tj', 'k', 'kj', 'sj'].filter((o) => o !== sp && !REAL.has(o + rest));
      return { q: 'Säg vad bilden heter. Hur börjar ordet?', f: p, read: w, big: true, s: '_ ' + rest, right: sp, wrong: wrong.slice(0, 2) };
    });
  } },
  'G2-722': { stage: 15, items: () => C2A().JL.filter((x) => x[4] && named(x[4])).map(([w, sp, , rest, p]) => {
    const REAL = new Set(['jet', 'gul', 'jus']);
    const wrong = ['j', 'g', 'hj', 'lj', 'dj', 'gj'].filter((o) => o !== sp && !REAL.has(o + rest));
    return { q: 'Säg vad bilden heter. Hur börjar ordet?', f: p, read: w, big: true, s: '_ ' + rest, right: sp, wrong: wrong.slice(0, 2) };
  }) },
  'G2-723': { stage: 15, items: () => C2A().SJTJ_PICS.filter(([, , p]) => !String(p).startsWith('#') && named(p)).map(([w, snd, p]) => ({
    q: 'Säg vad bilden heter. Börjar ordet med sj-ljud eller tj-ljud?', f: p, read: w, right: snd + '-ljud', wrong: [snd === 'sj' ? 'tj-ljud' : 'sj-ljud'],
  })) },

  /* ---------------- årskurs 2: Samtala och presentera */
  'G2-727': { stage: 15, items: [
    { q: 'Du tycker samma sak som din kompis. Vad säger du?', right: 'Jag håller med, för att …', wrong: ['Jag tänker annorlunda, för att …', 'Kan du berätta mer?'] },
    { q: 'Du vill höra mer om det din kompis sa. Vad säger du?', right: 'Kan du berätta mer?', wrong: ['Jag håller med, för att …', 'Jag tänker annorlunda, för att …'] },
    { q: 'Du tycker inte samma sak som din kompis. Vad säger du?', right: 'Jag tänker annorlunda, för att …', wrong: ['Jag håller med, för att …', 'Vad tycker du?'] },
    { q: 'En kompis i gruppen har inte sagt något än. Vad säger du?', right: 'Vad tycker du?', wrong: ['Jag håller med, för att …', 'Jag tänker annorlunda, för att …'] },
  ] },
  'G2-729': { stage: 15, items: () => C2B().SPOKEN1.concat(C2B().SPOKEN2).map(([sp, wr]) => ({ q: 'Så säger man ofta. Hur skriver man meningen?', s: sp, right: wr, wrong: [sp] })).filter((it, i, arr) => arr.findIndex((x) => x.s === it.s) === i) },
  // G2-732 rita det jag säger: where a shape stands (ovanför, under, till vänster om, till höger om, inuti)
  'G2-732': { stage: 15, items: () => {
    const shape = (k, cx, cy, r, fill) => k === 'cirkel' ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#3A3530" stroke-width="2.2"/>`
      : k === 'kvadrat' ? `<rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" fill="${fill}" stroke="#3A3530" stroke-width="2.2"/>`
      : `<path d="M${cx} ${cy - r} L${cx + r} ${cy + r * 0.85} L${cx - r} ${cy + r * 0.85} Z" fill="${fill}" stroke="#3A3530" stroke-width="2.2"/>`;
    const POS = { 'ovanför': [0, -1], 'under': [0, 1], 'till vänster om': [-1, 0], 'till höger om': [1, 0], 'inuti': [0, 0] };
    const fig = (a, b, rel) => { const [dx, dy] = POS[rel]; const big = rel === 'inuti'; const bx = 46, by = 46;
      const inner = big ? shape(b, bx, by, 30, '#FFFFFF') + shape(a, bx, by, 11, '#F2784B') : shape(b, bx, by, 15, '#FFFFFF') + shape(a, bx + dx * 32, by + dy * 32, 11, '#F2784B');
      return `<svg width="92" height="92" viewBox="0 0 92 92" aria-hidden="true">${inner}</svg>`; };
    const DEF = { cirkel: 'cirkeln', kvadrat: 'kvadraten', triangel: 'triangeln' }, IND = { cirkel: 'En cirkel', kvadrat: 'En kvadrat', triangel: 'En triangel' };
    const out = [], rels = Object.keys(POS);
    const combos = [['cirkel', 'kvadrat'], ['triangel', 'kvadrat'], ['kvadrat', 'cirkel'], ['cirkel', 'triangel']];
    combos.forEach(([a, b], k) => rels.forEach((rel, j) => {
      if (rel === 'inuti' && b === 'triangel') return;
      const wrong = rels.filter((r) => r !== rel && !(r === 'inuti' && b === 'triangel'));
      const w2 = [wrong[(k + j) % wrong.length], wrong[(k + j + 1) % wrong.length]];
      out.push({ q: 'Vilken bild passar?', s: IND[a] + ' ' + rel + ' ' + DEF[b] + '.', html: [fig(a, b, rel)].concat(w2.map((r) => fig(a, b, r))), choices: [rel].concat(w2) });
    }));
    return out;
  } },
  'G2-730': { stage: 15, items: [], write: [
    { id: 'djur', prompt: 'Berätta för klassen om ditt favoritdjur: var det bor, vad det äter och hur det ser ut. Svara på en fråga från en kompis.' },
    { id: 'sak', prompt: 'Berätta för klassen om en sak du tycker om: vad det är, var den kommer ifrån och varför du tycker om den. Svara på en fråga från en kompis.' },
  ] },

  /* ---------------- årskurs 2: Berättande text */
  'G2-733': { stage: 15, items: () => {
    const S = {
      inledning: ['Det var en gång en liten räv som bodde i en grotta.', 'En morgon vaknade Ella tidigt i sitt rum.', 'Långt inne i skogen låg en liten röd stuga.', 'Det var en kall dag i januari, och gården var vit av snö.'],
      händelse: ['Plötsligt hörde de ett konstigt ljud bakom stenen.', 'Men en dag kom katten Misse inte hem.', 'Då tog vinden draken och den fastnade i en björk.', 'Mitt i leken försvann bollen ner i ett hål.'],
      avslutning: ['Till slut kom alla hem och åt middag tillsammans.', 'Sedan dess var räven och ugglan de bästa vänner.', 'När kvällen kom somnade Leo trött och glad.', 'Nu sitter draken på väggen i Ottos rum.'],
    };
    const out = [];
    for (const [part, list] of Object.entries(S)) for (const s of list) out.push({ q: 'Var i berättelsen passar meningen bäst?', s, right: part, wrong: Object.keys(S).filter((p) => p !== part) });
    return out;
  } },
  'G2-734': { stage: 15, items: () => {
    const out = [];
    for (const p of C2B().PERSONS_DESC) for (const t of p.traitsTrue) {
      const line = p.text.find((l) => l.includes(p.show[t].split(' ')[0]) && l.includes(p.show[t].split(' ').slice(-1)[0]));
      if (!line) continue;
      out.push({ q: 'Vilket ord beskriver ' + p.name + '?', s: line.replace(/^(Hon|Han) /, p.name + ' '), right: t, wrong: p.traitsFalse.slice(0, 2) });
    }
    return out;
  } },
  'G2-736': { stage: 15, items: [], write: [
    { id: 'skogen', prompt: 'Skriv en berättelse om ett djur som går vilse i skogen. Skriv en inledning, en händelse och en avslutning.', picture: { theme: 'forest creatures', file: 'hedgehog' } },
    { id: 'stranden', prompt: 'Skriv en berättelse om en dag vid havet när något oväntat händer. Skriv en inledning, en händelse och en avslutning.', picture: { theme: 'beach', file: 'seagull' } },
  ] },

  /* ---------------- årskurs 2: Faktatexter och instruktioner */
  'G2-738': { stage: 15, items: () => {
    const pages = C2B().BOOK.pages;
    // the contents of a small fact book: four entries in page order (the asked one, the two wrong options and one more), so
    // that two boxes do not print the same list
    const toc = (list) => { const L = pages.filter((p) => list.includes(p)); return `<svg width="150" height="${L.length * 22 + 30}" viewBox="0 0 150 ${L.length * 22 + 30}" aria-hidden="true"><rect x="1" y="1" width="148" height="${L.length * 22 + 28}" rx="8" fill="#FFFDF8" stroke="#C8BFAE" stroke-width="2"/><text x="12" y="20" font-family="Nunito, sans-serif" font-weight="800" font-size="13" fill="#146B5E">Innehåll</text>${L.map((p, i) => `<text x="12" y="${42 + i * 22}" font-family="Nunito, sans-serif" font-weight="700" font-size="13" fill="#3A3530">${p.animal}</text><text x="138" y="${42 + i * 22}" text-anchor="end" font-family="Nunito, sans-serif" font-weight="700" font-size="13" fill="#3A3530">${p.page}</text>`).join('')}</svg>`; };
    const out = [];
    pages.forEach((p, k) => {
      const others = pages.filter((x) => x !== p);
      const w2 = [others[k % others.length], others[(k + 2) % others.length]];
      const rest = others.filter((x) => !w2.includes(x));
      out.push({ q: 'Titta i innehållet. På vilken sida läser du om ' + p.animal.toLowerCase() + '?', svg: toc([p, ...w2, rest[k % rest.length]]), right: String(p.page), wrong: w2.map((x) => String(x.page)) });
      out.push({ q: 'Titta i innehållet. Vilket djur läser du om på sidan ' + p.page + '?', svg: toc([p, ...w2, rest[(k + 1) % rest.length]]), right: p.animal, wrong: w2.map((x) => x.animal) });
    });
    return out;
  } },
  'G2-739': { stage: 15, items: () => {
    const S = [
      ['Räven har röd päls och en lång, yvig svans.', 'Utseende'], ['Igelkotten har vassa taggar på ryggen.', 'Utseende'], ['Ugglan har stora ögon.', 'Utseende'], ['Ekorren har tofsar på öronen på vintern.', 'Utseende'],
      ['Räven äter möss, fåglar och bär.', 'Mat'], ['Älgen äter blad, kvistar och unga tallskott.', 'Mat'], ['Igelkotten äter maskar och sniglar.', 'Mat'], ['Ekorren äter nötter och frön från kottar.', 'Mat'],
      ['Myrorna bor i en stack av barr och pinnar.', 'Var den lever'], ['Ekorren bor i ett runt bo högt uppe i ett träd.', 'Var den lever'], ['Räven bor i ett gryt under marken.', 'Var den lever'], ['Sälen lever i havet och vilar på klipporna.', 'Var den lever'],
    ];
    return S.map(([s, h]) => ({ q: 'Under vilken rubrik passar meningen?', s, right: h, wrong: C2B().FACT_HEADS.filter((x) => x !== h) }));
  } },
  'G2-740': { stage: 15, items: () => {
    const out = [];
    for (const f of C2B().FOLD) {
      const st = f.steps.map((x) => x[0]);
      for (let i = 0; i < st.length - 1; i++) {
        // (native read) one right answer: after the triangle of the dog one may turn it or fold an ear first, and the two
        // ears may be folded in either order, so those two steps are not asked
        if (/hund/i.test(f.title) && i < 2) continue;
        const wrong = st.filter((_, j) => j !== i && j !== i + 1);
        out.push({ q: '”' + f.title + '”. Vilket steg kommer direkt efter det här steget?', s: st[i], right: st[i + 1], wrong: [wrong[i % wrong.length], wrong[(i + 1) % wrong.length]] });
      }
    }
    return out;
  } },

  /* ---------------- maths: Utblick mot 100 (åk 1) */
  // G1-123 räkna med tiotal: a row of five tens with one missing
  'G1-123': { stage: 15, items: () => {
    const out = [];
    for (let s = 10; s <= 60; s += 10) for (const gap of [1, 2, 3]) {
      const row = [0, 1, 2, 3, 4].map((i) => s + 10 * i);
      out.push({ q: 'Hoppräkna med 10. Skriv talet som fattas.', gap: { before: row.slice(0, gap).join('  ') + '  ', answer: String(row[gap]), after: '  ' + row.slice(gap + 1).join('  '), w: 64 } });
    }
    return out;
  } },
  // G2-472 betala jämnt: which coins make the price exactly (Swedish coins 1, 2, 5 and 10 kronor)
  'G2-472': { stage: 15, items: () => {
    const fmt = (cs) => cs.map((c) => c + ' kr').join(' + ');
    const L = [[7, [5, 2], [[5, 1], [2, 2, 2]]], [8, [5, 2, 1], [[5, 2, 2], [2, 2, 2]]], [12, [10, 2], [[10, 1], [5, 5, 1]]], [9, [5, 2, 2], [[5, 2, 1], [2, 2, 2, 2]]], [15, [10, 5], [[10, 2, 2], [5, 5]]], [16, [10, 5, 1], [[10, 5, 2], [10, 2, 2]]], [13, [10, 2, 1], [[10, 2, 2], [5, 5, 2]]], [11, [10, 1], [[5, 5], [10, 2]]], [14, [10, 2, 2], [[10, 2, 1], [5, 5, 2]]], [17, [10, 5, 2], [[10, 5, 1], [10, 2, 2, 2]]]];
    for (const [p, r, w] of L) { const sum = (a) => a.reduce((x, y) => x + y, 0); if (sum(r) !== p || w.some((x) => sum(x) === p)) throw new Error('sv-check-items G2-472: a wrong sum at ' + p); }
    return L.map(([p, r, w]) => ({ q: 'Det kostar ' + p + ' kr. Vilka mynt blir exakt ' + p + ' kr?', right: fmt(r), wrong: w.map(fmt) }));
  } },

  /* ---------------- maths: Rutnät och programmering (åk 2) */
  // G1-528 skattjakt: start at the flag, follow the arrows, ring the picture where you land
  'G1-528': { stage: 15, items: () => {
    const N = 4, CELL = 34;
    const pics = ['katt', 'sol', 'fisk', 'bil', 'ko', 'hus'];
    const arrow = (d) => { const r = { '→': 0, '↓': 90, '←': 180, '↑': 270 }[d]; return `<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><g transform="rotate(${r} 13 13)"><path d="M4 13 H19 M14 7 L20 13 L14 19" fill="none" stroke="#3A3530" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`; };
    const routes = [
      [[0, 0], ['→', '→', '↓'], [[2, 1], [1, 2], [3, 0]]], [[0, 3], ['↑', '↑', '→'], [[1, 1], [0, 0], [2, 2]]], [[3, 0], ['↓', '↓', '←'], [[2, 2], [3, 3], [1, 1]]],
      [[1, 3], ['→', '↑', '↑'], [[2, 1], [3, 2], [1, 0]]], [[0, 1], ['→', '→', '→', '↓'], [[3, 2], [2, 2], [3, 0]]], [[2, 3], ['←', '←', '↑'], [[0, 2], [1, 1], [2, 0]]],
      [[3, 3], ['↑', '←', '↑'], [[2, 1], [3, 0], [0, 3]]], [[1, 0], ['↓', '↓', '→', '→'], [[3, 2], [1, 3], [2, 0]]],
    ];
    const D = { '→': [1, 0], '←': [-1, 0], '↓': [0, 1], '↑': [0, -1] };
    return routes.map(([start, steps, cells], k) => {
      let [x, y] = start; for (const s of steps) { x += D[s][0]; y += D[s][1]; }
      if (x < 0 || y < 0 || x >= N || y >= N || x !== cells[0][0] || y !== cells[0][1]) throw new Error('sv-check-items G1-528: route ' + k + ' does not end on its first picture');
      const at = cells.map((c, i) => ({ c, w: pics[(k + i * 2) % pics.length] }));
      if (new Set(at.map((a) => a.w)).size !== 3) throw new Error('sv-check-items G1-528: a picture twice');
      const KIT = require('./de-check-kit.js');
      let g = `<svg width="${N * CELL + 4}" height="${N * CELL + 4}" viewBox="0 0 ${N * CELL + 4} ${N * CELL + 4}" aria-hidden="true">`;
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) g += `<rect x="${2 + i * CELL}" y="${2 + j * CELL}" width="${CELL}" height="${CELL}" fill="#FFFFFF" stroke="#C8BFAE" stroke-width="1.5"/>`;
      g += `<g transform="translate(${2 + start[0] * CELL + 9} ${2 + start[1] * CELL + 6})"><path d="M2 0 V22" stroke="#3A3530" stroke-width="2.4"/><path d="M3 1 L16 5.5 L3 10 Z" fill="#F2784B" stroke="#3A3530" stroke-width="1.4"/></g>`;
      g += '</svg>';
      const imgs = at.map((a) => `<div style="position:absolute;left:${2 + a.c[0] * CELL + 3}px;top:${2 + a.c[1] * CELL + 3}px">${KIT.picImg(P(a.w), CELL - 6)}</div>`).join('');
      const grid = `<div style="position:relative;width:${N * CELL + 4}px;height:${N * CELL + 4}px">${g}${imgs}</div>`;
      return { q: 'Börja vid flaggan. Följ pilarna: varje pil är ett steg. Ringa in bilden där du hamnar.', svg: grid + `<div style="display:flex;gap:2px;margin-top:6px">${steps.map(arrow).join('')}</div>`, pics: at.map((a) => a.w) };
    });
  } },

  /* ---------------- maths: Samband, slump och statistik (åk 3) */
  // G3-651 dubbelt så många, dubbelt så mycket: everything costs the same
  'G3-651': { stage: 15, items: () => {
    const L = [['påse', 'påsar', 4, 3], ['burk', 'burkar', 6, 2], ['boll', 'bollar', 5, 4], ['bok', 'böcker', 8, 3], ['penna', 'pennor', 3, 5], ['kaka', 'kakor', 2, 6], ['tröja', 'tröjor', 9, 2], ['glass', 'glassar', 7, 3]];
    return L.map(([one, many, p, n]) => ({ q: 'Alla ' + many + ' kostar lika mycket. 1 ' + one + ' kostar ' + p + ' kr.', gap: { before: n + ' ' + many + ' kostar ', answer: String(p * n), after: ' kr.', w: 64 } }));
  } },
  // G3-632 från fråga till diagram: read a bar chart whose scale goes in steps of 2
  'G3-632': { stage: 15, items: () => {
    const sets = [
      [['äpple', 7], ['banan', 4], ['päron', 10]], [['hund', 5], ['katt', 9], ['häst', 4]], [['glass', 8], ['saft', 3], ['mjölk', 6]], [['fotboll', 9], ['simning', 7], ['dans', 4]],
      [['tåg', 6], ['buss', 9], ['cykel', 4]], [['sol', 10], ['regn', 5], ['snö', 7]], [['blåbär', 3], ['jordgubbar', 8], ['hallon', 5]], [['kanin', 9], ['hamster', 6], ['fisk', 8]],
    ];
    // one scale (0 to 10, a step of 2) for every chart; each chart says how many children were asked, so that no two
    // charts print the same numbers
    const chart = (bars) => {
      const max = 10, H = 120, top = 30, X0 = 28, bw = 34, gap = 18, y = (v) => top + H - (v / max) * H, n = bars.reduce((s, b) => s + b[1], 0);
      let g = `<svg width="${X0 + bars.length * (bw + gap) + 8}" height="${top + H + 26}" viewBox="0 0 ${X0 + bars.length * (bw + gap) + 8} ${top + H + 26}" aria-hidden="true"><text x="${X0}" y="14" font-family="Nunito, sans-serif" font-weight="800" font-size="12" fill="#146B5E">Vi frågade ${n} barn.</text>`;
      for (let v = 0; v <= max; v += 2) g += `<line x1="${X0}" y1="${y(v)}" x2="${X0 + bars.length * (bw + gap)}" y2="${y(v)}" stroke="#E3DACB" stroke-width="1.2"/><text x="${X0 - 6}" y="${y(v) + 4}" text-anchor="end" font-family="Nunito, sans-serif" font-weight="700" font-size="11" fill="#3A3530">${v}</text>`;
      bars.forEach(([lab, v], i) => { const x = X0 + gap / 2 + i * (bw + gap); g += `<rect x="${x}" y="${y(v)}" width="${bw}" height="${H + top - y(v)}" fill="#146B5E" opacity="0.85"/><text x="${x + bw / 2}" y="${top + H + 16}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="700" font-size="11" fill="#3A3530">${lab}</text>`; });
      g += `<line x1="${X0}" y1="${top}" x2="${X0}" y2="${top + H}" stroke="#3A3530" stroke-width="2"/><line x1="${X0}" y1="${top + H}" x2="${X0 + bars.length * (bw + gap)}" y2="${top + H}" stroke="#3A3530" stroke-width="2"/></svg>`;
      return g;
    };
    const out = [];
    sets.forEach((bars) => {
      const odd = bars.filter(([, v]) => v % 2);
      for (const [lab, v] of odd) out.push({ q: 'Ett steg på skalan är 2. Hur många valde ' + lab + '?', svg: chart(bars), gap: { before: '', answer: String(v), after: '', w: 64 } });
      const [a, b] = [bars[0], bars[1]];
      out.push({ q: 'Hur många fler valde ' + (a[1] > b[1] ? a[0] : b[0]) + ' än ' + (a[1] > b[1] ? b[0] : a[0]) + '?', svg: chart(bars), gap: { before: '', answer: String(Math.abs(a[1] - b[1])), after: '', w: 64 } });
    });
    return out;
  } },
};

// svenska årskurs 3 (Batch SV-3a and SV-3b, Stage F-5 2026-12-10): their items stand in a file of their own
for (const [id, def] of Object.entries(require('./sv-check-items-3.js'))) { if (ITEMS[id]) throw new Error('sv-check-items: ' + id + ' twice'); ITEMS[id] = def; }

module.exports = { ITEMS, named, picWords, gapItems, letterChoice };
