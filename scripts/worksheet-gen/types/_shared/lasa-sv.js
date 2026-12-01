/**
 * lasa-sv.js — the Swedish sound, hjärteord and reading pages of Batch SV-A (Daily Teaching System Stage F-3,
 * 2026-11-29). One `mode` per page family; the bank is data/literacy/sv-a.js; the drawing kit sv-a-kit.js; the word
 * zones (match, build, change, dictation boxes) are shared with the letter pages (bokstavsblad-sv.js).
 *
 *   oral       K-729  Ljuda ihop: the teacher says a word sound by sound (k – o), the child blends and rings the picture
 *                     of three: 2 sounds (level 1), 3 sounds with the other pictures beginning with other sounds (2),
 *                     3-4 sounds with every picture in the row beginning with the SAME sound (3); a box to draw in
 *   blend      K-732  Ljuda ihop sol, sal och Ola (stage 1): syllables (1), words in sound boxes with the gliding
 *                     arrow (2), words without boxes (3); the child reads and draws (the library has no picture of
 *                     sal or of someone who solar, so the words are drawn, never matched)
 *   magnet     K-734  letter tiles to cut (s o l a r i m) and sound boxes under pictures: the first letter given (1),
 *                     all empty (2), one letter changed to make the picture's word (3)
 *   heart      G1-712, G1-717, G1-721, G1-728  hjärteord in sound boxes with a heart over the part learned by heart,
 *                     traced and written; per set: colour the word in a grid, read sentences and underline, write the
 *                     right heart word in a gap, read a sentence and draw it, write from memory after dictation
 *   mat        G1-713  a reading mat of twelve words of s o l a r i m with reading ticks, words joined to pictures,
 *                     sentences with heart words to read and draw (3)
 *   cluster    G1-715  two consonants at the start (st, tr, sn, sm, sl): ring the pair (1), write the pair (2), write the
 *                     whole word in sound boxes (3: the pictured words of stage 3 and the teacher's words)
 *   sentence   G1-718  sentences with a capital letter and a full stop: join to the picture (1), ring the capital and
 *                     the full stop and copy one (2), write the sentence right (3)
 *   fluency    G1-722  a short text with läsbågar, three reading ticks, picture questions (3: no arcs, an open question)
 *   dictation  G1-723  ten rows of sound boxes (as many as the sounds of the teacher's word): the first letter given (1),
 *                     3 and 4 sounds (2), words and a sentence with a capital letter and a full stop (3)
 *   bdp        G1-726  b, d (and p): the memory picture, the missing first letter under a picture, words to sort into
 *                     boxes, word pairs to read; level 3 is dictation
 *   length     G1-729  long or short vowel (heard): colour the long or the short arrow; level 3 writes the long words
 *   spaces     G1-730  words run together: draw a line between the words and write the sentence with spaces
 *
 * Every word printed for the child to read or write is stamped data-sv-read / data-sv-write / data-sv-sentence and is
 * readable at the page's scope stage (sv-a-scope.js; the gate qa/verify-f-sv-a.js re-checks every one). Swedish only;
 * themeless; PDF only.
 */
'use strict';
const DK = require('./dk-kinder.js');
const K = require('./sv-a-kit.js');
const S = require('./sv-a-scope.js');
const BB = require('./bokstavsblad-sv.js');
const B = require('../../data/literacy/sv-a.js');

const { W, T, esc, f1, cell, row, col, pic, readWord, textSvg, soundBoxes, teacher, chip, drawBox, svgWrap, tick, head } = K;
const { soundsOf, dotSvg, arrow } = BB;
const GAP = 8;

/* ================================================================ small pieces */
/** a box the child writes one or two letters in */
const writeBox = (px, attrs = '') => `<span class="sv-box" data-dk-box data-sv-writebox="1"${attrs ? ' ' + attrs : ''} style="width:${px}px;height:${px}px"></span>`;
/** a writing line (school lines) of w x h */
const lineRow = (w, h, attrs = '') => `<div data-dk-box data-dk-writerow="1"${attrs ? ' ' + attrs : ''} style="line-height:0;flex-shrink:0">${K.writeLine(w, h, Math.round(h * 0.6))}</div>`;
/** reading ticks: n squares to tick, one for each reading */
const ticks = (n, px = 26) => `<div class="sv-row" data-sv-ticks="${n}" style="gap:8px">${Array.from({ length: n }, () => `<span class="sv-box" data-dk-box style="width:${px}px;height:${px}px"></span>`).join('')}</div>`;
/** the first sound of a picture word, or null when it is a sound a page about first sounds must not use */
function firstSound(w) {
  const lw = w.toLowerCase();
  if (/^(sj|sk[eiyäö]|skj|stj|tj|kj|k[eiyäö]|g[eiyäö]|hj|dj|lj|c|z|x|ch|q|w)/.test(lw)) return null;
  return soundsOf(lw)[0];
}

/* ================================================================ oral: ljuda ihop (K-729) */
function pageOral(level, rng) {
  const all = Object.keys(B.PICS).filter((w) => B.PICS[w] && firstSound(w) && !B.UNSURE.includes(w));
  const groups = new Map();
  for (const w of all) { const f = firstSound(w); groups.set(f, (groups.get(f) || []).concat(w)); }
  const n = level === 1 ? 4 : 5;
  // level 1: the three two-sound words (ko, bi, ägg: the library has no other two-sound picture a child names surely)
  // and one three-sound word
  let cands = level === 1 ? rng.shuffle(B.ORAL.two).concat(rng.shuffle(B.ORAL.three).slice(0, 4)) : level === 2 ? B.ORAL.three : B.ORAL.three.concat(B.ORAL.four);
  cands = (level === 1 ? cands : rng.shuffle(cands)).filter(([w]) => B.PICS[w]);
  const said = (w) => soundsOf(w).map((x) => (x.length === 2 && x[0] === x[1] ? x[0] : x)).join(' ');   // a doubled letter is one sound
  const sameSounds = (a, b) => said(a) === said(b);
  const used = new Set(), rows = [], firsts = new Set();
  // the targets first (a foil is never a later row's word), each with its own first sound
  const targets = [];
  for (const c of cands) {
    const f = firstSound(c[0]);
    if (targets.length >= n || !f || targets.some((t) => firstSound(t[0]) === f)) continue;
    if (level === 3 && (groups.get(f) || []).filter((x) => x !== c[0] && !sameSounds(x, c[0])).length < 2) continue;   // two more pictures with its first sound
    targets.push(c);
  }
  const useW = (x) => { used.add(x); for (const y of BB.LOOK_ALIKE[x] || []) used.add(y); };
  targets.forEach(([w]) => useW(w));
  for (const [w, say] of targets) {
    const f = firstSound(w);
    let foils;
    // level 3: two more pictures with its first sound, never one that sounds the same said sound by sound (glas, glass)
    if (level === 3) { foils = []; for (const x of rng.shuffle((groups.get(f) || []).filter((y) => y !== w && !used.has(y) && !sameSounds(y, w)))) if (foils.length < 2 && !foils.some((y) => sameSounds(x, y))) foils.push(x); }
    else {
      foils = [];
      for (const x of rng.shuffle(all)) { if (foils.length >= 2) break; const fx = firstSound(x); if (x === w || used.has(x) || fx === f || foils.some((y) => firstSound(y) === fx)) continue; foils.push(x); }
    }
    if (foils.length < 2) continue;
    rows.push({ w, say, foils });
    [w, ...foils].forEach((x) => useW(x));
    firsts.add(f);
  }
  if (rows.length < n) throw new Error('lasa-sv oral: only ' + rows.length + ' rows');
  // level 1 takes the two-sound words first: the rows are shown in another order
  const shown = level === 1 ? rng.shuffle(rows) : rows;
  const drawH = level === 1 ? 128 : 112;
  const px = level === 1 ? 108 : 92;
  const html = shown.map((r, k) => {
    const opts = rng.shuffle([{ w: r.w, right: 1 }].concat(r.foils.map((x) => ({ w: x, right: 0 }))));
    const cards = opts.map((o) => cell(pic(o.w, px - 10), px + 26, px, `data-sv-answer="${o.right ? 'right' : 'no'}" data-sv-option="${esc(o.w)}"`)).join('');
    return `<div class="sv-row" data-sv-one="oral ${k + 1}" data-sv-oral="${esc(r.w)}" data-sv-say="${esc(r.say)}" style="gap:18px;width:${W}px;justify-content:center">${head(String(k + 1), 'style="font-size:26px;line-height:30px;width:30px;text-align:center"')}${cards}</div>`;
  }).join('');
  const draw = `<div data-sv-zone="owndraw" style="display:flex;justify-content:center;width:${W}px">${drawBox(W - 120, drawH)}</div>`;
  const tline = { b: 'Säg ljuden ett i taget med en liten paus:', t: shown.map((r, k) => `${k + 1}: ${r.say.split(' ').join(' – ')}`).join(' · ') };
  const tline2 = level === 3 ? { b: 'Nivå 3:', t: 'alla bilder i en rad börjar på samma ljud, så barnen måste lyssna på hela ordet.' } : null;
  return { html: `<div data-sv-zone="oral" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;flex:1 1 auto;">${html}</div>${draw}`, teach: [tline].concat(tline2 || []), meta: { rows: shown.map((r) => r.w), say: shown.map((r) => r.say) } };
}

/* ================================================================ blend: sol, sal och Ola (K-732) */
function keyStrip(letters, pics, h = 70) {
  const items = letters.map((L, i) => `<div class="sv-row" data-sv-key="${L}" style="gap:6px">${cell(readWord(L.toUpperCase() + L, { capH: 26, kind: 'letters' }).html, 74, h, '', 'sv-cell')}${cell(pic(pics[i], h - 10), h, h)}</div>`).join('');
  return `<div data-sv-zone="key" class="sv-band" data-dk-box style="flex-direction:row;justify-content:space-around">${items}</div>`;
}
/** a word a child cannot draw (sal, a big room): rings to fill in, one for every reading, in place of the drawing box */
const ringsBox = (w, h, n = 3) => `<div data-dk-box data-sv-rings="${n}" style="width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;gap:22px;flex-shrink:0">${Array.from({ length: n }, () => tick(44)).join('')}</div>`;
function pageBlend(level, rng) {
  const key = keyStrip(['s', 'o', 'l', 'a'], ['sax', 'ost', 'lampa', 'apa'], 64);
  let html = '', read = [];
  const teach = [];
  if (level === 1) {
    const sylls = rng.shuffle(B.BLEND.syll);
    read = sylls;
    const items = sylls.map((s) => { const snd = [...s]; const sb = soundBoxes(snd, { box: 76, letters: snd, glide: true, word: s, attrs: `data-sv-read="${esc(s)}"` }); return `<div class="sv-row" data-sv-syll="${esc(s)}" style="gap:16px">${sb.html}<div class="sv-row" style="gap:6px">${tick(26)}${tick(26)}${tick(26)}</div></div>`; }).join('');
    html = `<div data-sv-zone="syll" style="display:grid;grid-template-columns:1fr 1fr;row-gap:16px;justify-items:center;align-content:space-between;flex:1 1 auto;width:${W}px">${items}</div>`;
    teach.push({ b: 'Säg ljuden långt:', t: 'sss, ooo, lll, aaa. Barnet pekar på bokstaven, drar ut ljudet och glider över till nästa: sss-ooo blir so.' });
  } else if (level === 2) {
    const words = rng.shuffle(B.BLEND.three);
    read = words;
    const items = words.map((w) => { const snd = soundsOf(w); const sb = soundBoxes(snd, { box: 66, letters: [...w], glide: true, word: w, attrs: `data-sv-read="${esc(w)}"` }); return `<div class="sv-row" data-sv-blendword="${esc(w)}" style="gap:26px;width:${W}px;justify-content:center">${sb.html}${arrow()}${w === 'sal' ? ringsBox(300, 150) : drawBox(300, 150)}</div>`; }).join('');
    html = `<div data-sv-zone="blendwords" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;flex:1 1 auto;">${items}</div>`;
    teach.push({ b: 'Orden:', t: 'sol, sal (ett stort rum: läses, ritas inte), Ola (ett namn). Barnet läser ordet och ritar sol och Ola.' });
  } else {
    const words = rng.shuffle(B.BLEND.four);
    read = words;
    const items = words.map((w) => `<div class="sv-col" data-sv-blendword="${esc(w)}" style="gap:8px">${readWord(w, { capH: 36 }).html}${w === 'sal' ? ringsBox(316, 230) : drawBox(316, 230)}</div>`).join('');
    html = `<div data-sv-zone="readdraw" style="display:grid;grid-template-columns:1fr 1fr;row-gap:12px;justify-items:center;align-content:space-between;flex:1 1 auto;width:${W}px">${items}</div>`;
    teach.push({ b: 'Orden:', t: 'sol, sal (ett stort rum: läses, ritas inte), Ola (ett namn), sola (ligga i solen). Barnet läser orden och ritar sol, Ola och sola.' });
  }
  return { html: key + html, teach, meta: { read } };
}

/* ================================================================ magnet: bygga ord (K-734) */
function tilesStrip(letters) {
  const t = letters.map((L) => `<div class="sv-cell sv-white" data-dk-box data-sv-tile="${L}" style="width:64px;height:64px;border:2.5px dashed ${T.ink};border-radius:6px">${readWord(L, { capH: 30, kind: 'tile' }).html}</div>`).join('');
  return `<div data-sv-zone="tiles" class="sv-band" data-dk-box style="flex-direction:row;justify-content:space-between;align-items:center">${t}</div>`;
}
function pageMagnet(level, rng) {
  const tiles = tilesStrip(B.BUILD2.tiles);
  const teach = [];
  let html, read = [], write = [];
  if (level < 3) {
    // four of the five picture words (the library has no more pictures of words with s o l a r i m): big pictures, big boxes
    const words = rng.shuffle(B.BUILD2.words).slice(0, 4);
    write = words;
    const items = words.map((w) => { const s = soundsOf(w); const sb = soundBoxes(s, { box: 58, letters: s.map((x, i) => (level === 1 && i === 0 ? x : '')), word: w }); return `<div class="sv-band" data-dk-box data-sv-build="${esc(w)}" data-sv-write="${esc(w)}" data-sv-given="${level === 1 ? 1 : 0}" style="flex-direction:column;align-items:center;justify-content:center;gap:14px;width:326px;height:290px">${cell(pic(w, 180), 190, 190)}${sb.html}</div>`; }).join('');
    html = `<div data-sv-zone="build" style="display:grid;grid-template-columns:repeat(2, 1fr);row-gap:14px;column-gap:10px;justify-items:center;align-content:space-between;flex:1 1 auto;width:${W}px">${items}</div>`;
    teach.push({ b: 'Bilderna:', t: words.join(', ') + '. Barnet säger ordet, lägger korten och skriver sedan ordet i rutorna.' });
  } else {
    const pairs = [];
    const all = B.SHEETS['G1-711'].change.concat([['rim', 'lim'], ['rim', 'ram'], ['sil', 'sol']]);
    for (let t = 0; t < 60 && pairs.length < 4; t++) { pairs.length = 0; for (const p of rng.shuffle(all)) if (pairs.length < 4 && !pairs.some((q) => q.includes(p[0]) || q.includes(p[1]))) pairs.push(p); }
    read = pairs.map((p) => p[0]); write = pairs.map((p) => p[1]);
    const z = BB.changeZone(pairs, { used: new Set() }, { box: 64, px: 104, band: true, grow: true });
    html = z.html;
    if (z.lines.length) teach.push({ b: 'Säg orden:', t: z.lines.join('. ') + '.', off: true });
    teach.push({ b: 'Så gör barnet:', t: 'bygger det första ordet med korten, läser det, byter en bokstav och skriver det nya ordet.' });
  }
  return { html: tiles + html, teach, meta: { read, write } };
}

/* ================================================================ heart: hjärteord */
/** a heart word: its sound boxes with the hearts, the word to trace, and a line to write it (o.trace / o.write) */
function heartRow(word, o = {}) {
  const H = B.HEART_WORDS[word];
  if (!H) throw new Error('lasa-sv: no heart word ' + word);
  const box = o.box || 46;
  const sb = soundBoxes(H.boxes, { box, letters: H.boxes, hearts: H.hearts, word, attrs: `data-sv-read="${esc(word)}" data-sv-heartword="${esc(word)}" data-sv-hearts="${H.hearts.join(',')}"` });
  const parts = [sb.html];
  const laneH = o.laneH || 62;
  // the lane and the line share what the boxes leave of the row: the lane 60 %, the line 40 % (they never run over)
  const rowW = o.w || W, gap = 14;
  const parts2 = (o.trace !== false ? 1 : 0) + (o.write !== false ? 1 : 0);
  const free = rowW - sb.w - gap * parts2 - 2;
  const traceW = o.write !== false ? Math.floor(free * 0.6) : free, writeW = o.trace !== false ? free - traceW : free;
  if (o.trace !== false) parts.push(`<div data-dk-box data-sv-trace="${esc(word)}" style="line-height:0">${K.wordLane({ text: word, w: traceW, h: laneH, glyphH: Math.round(laneH * 0.55), reps: o.reps || 2 })}</div>`);
  if (o.write !== false) parts.push(lineRow(writeW, laneH, `data-sv-write="${esc(word)}"`));
  return `<div class="sv-row" data-sv-heartrow="${esc(word)}" style="gap:${gap}px;justify-content:flex-start;width:${rowW}px">${parts.join('')}</div>`;
}
/** the heart word on two lines: its boxes, then the lane and the line at the full width (long words: mycket, någon) */
function heartStack(word, o = {}) {
  const H = B.HEART_WORDS[word];
  const box = o.box || 44, laneH = o.laneH || 56, rowW = o.w || W, gap = 14;
  const sb = soundBoxes(H.boxes, { box, letters: H.boxes, hearts: H.hearts, word, attrs: `data-sv-read="${esc(word)}" data-sv-heartword="${esc(word)}" data-sv-hearts="${H.hearts.join(',')}"` });
  const traceW = Math.floor((rowW - gap) * 0.62), writeW = rowW - gap - traceW;
  const lane = `<div data-dk-box data-sv-trace="${esc(word)}" style="line-height:0">${K.wordLane({ text: word, w: traceW, h: laneH, glyphH: Math.round(laneH * 0.55), reps: 2 })}</div>`;
  return `<div class="sv-col" data-sv-heartrow="${esc(word)}" style="gap:4px;align-items:flex-start;width:${rowW}px">${sb.html}<div class="sv-row" style="gap:${gap}px;justify-content:flex-start">${lane}${lineRow(writeW, laneH, `data-sv-write="${esc(word)}"`)}</div></div>`;
}
function heartNote(words) { return { b: 'Hjärtat:', t: words.map((w) => `${w}: ${B.HEART_WORDS[w].why}`).join(' · ') }; }
function pageHeart(id, level, rng) {
  const H = B.HEART_SETS[id];
  const teach = [];
  let html = '', read = [], write = [], meta = {};
  if (id === 'G1-712') {
    const words = H.words.slice();
    if (level === 1) {
      // one word at a time: its row, then a strip of six boxes with the word two or three times among other words
      const blocks = words.map((w) => {
        const k = rng.int(2, 3);
        // two of the other heart words in the strip: the word is found by knowing it, not as the one word that cannot be sounded out
        const hf = rng.shuffle(words.filter((x) => x !== w)).slice(0, 2);
        const cells = rng.shuffle(Array(k).fill(w).concat(hf, rng.shuffle(H.foils).slice(0, 6 - k - hf.length)));
        read.push(...cells);
        const strip = cells.map((c) => cell(readWord(c, { capH: 22 }).html, 96, 46, `data-sv-gridword="${esc(c)}" data-sv-colour="${c === w ? 1 : 0}"`, 'sv-cell sv-white')).join('');
        return `<div class="sv-band" data-dk-box data-sv-heartblock="${esc(w)}" style="gap:6px">${heartRow(w, { box: 44, laneH: 56, w: W - 16 })}<div class="sv-row" style="gap:8px;justify-content:space-between;width:${W - 16}px">${strip}</div></div>`;
      }).join('');
      html = blocks;
    } else if (level === 2) {
      html = `<div data-sv-zone="hearts" style="display:flex;flex-direction:column;justify-content:space-between;gap:8px;flex:1 1 auto;">${words.map((w) => heartRow(w, { box: 50, laneH: 66 })).join('')}</div>`;
      const nHeart = rng.int(5, 7);
      const hearts = []; for (let i = 0; i < nHeart; i++) hearts.push(words[i % 4]);
      const cells = rng.shuffle(hearts.concat(rng.shuffle(H.foils).slice(0, 12 - nHeart)));
      read.push(...cells);
      html += `<div data-sv-zone="grid" style="display:grid;grid-template-columns:repeat(4, 1fr);gap:10px;width:${W}px;justify-items:center">${cells.map((c) => cell(readWord(c, { capH: 26 }).html, 150, 64, `data-sv-gridword="${esc(c)}" data-sv-colour="${words.includes(c) ? 1 : 0}"`)).join('')}</div>`;
      meta.colour = cells.filter((c) => words.includes(c)).length;
    } else {
      html = `<div data-sv-zone="hearts" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;width:${W}px;justify-items:center">${words.map((w) => heartRow(w, { box: 46, laneH: 62, w: 330, write: false })).join('')}</div>`;
      const sents = rng.shuffle(H.sentences).slice(0, 5);
      read.push(...sents);
      html += `<div data-sv-zone="underline" style="display:flex;flex-direction:column;justify-content:space-between;gap:18px;flex:1 1 auto;width:${W}px;padding-left:30px;box-sizing:border-box">${sents.map((s) => readWord(s, { capH: 32, kind: 'sentence', attrs: `data-sv-underline="${esc(S.wordsOf(s).filter((x) => words.includes(x.toLowerCase())).map((x) => x.toLowerCase()).join(','))}"` }).html).join('')}</div>`;
    }
    teach.push(heartNote(words));
  } else if (id === 'G1-717') {
    const words = H.words.slice();
    if (level === 1) {
      html = rng.shuffle(words).map((w) => { read.push(H.l1[w]); return `<div class="sv-band" data-dk-box data-sv-heartblock="${esc(w)}" style="gap:8px">${heartRow(w, { box: 46, laneH: 60, w: W - 16 })}<div style="padding-left:6px">${readWord(H.l1[w], { capH: 26, kind: 'sentence' }).html}</div></div>`; }).join('');
    } else if (level === 2) {
      html = `<div data-sv-zone="hearts" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;width:${W}px;justify-items:center">${words.map((w) => heartRow(w, { box: 42, laneH: 56, w: 330, write: false })).join('')}</div>`;
      const gaps = pickGaps(H.gaps, 6, words, rng);
      html += gapZone(gaps, read, 64);
      meta.gaps = gaps.map((g) => g.a);
    } else {
      html = foldZone(words, 40);
      const order = rng.shuffle(words);
      write = order;
      html += `<div data-sv-zone="dict" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;flex:1 1 auto;width:${W}px">${order.map((w, k) => `<div class="sv-row" data-sv-dictword="${esc(w)}" data-sv-write="${esc(w)}" style="gap:14px">${head(String(k + 1) + '.')}${lineRow(W - 60, 96)}</div>`).join('')}</div>`;
      teach.push({ b: 'Diktamen:', t: 'vik bakåt vid strecket. Säg orden i den här ordningen: ' + order.map((w, k) => `${k + 1} ${w}`).join(', ') + '. Vik sedan fram orden och låt barnen rätta.', off: true });
    }
    teach.unshift(heartNote(words));
  } else if (id === 'G1-721') {
    const words = H.words.slice();
    if (level === 1) {
      // two words at a time: the pair's rows, then four gap sentences with those two words
      const pair = pickPair(H.gaps, words, rng);
      html = `<div data-sv-zone="hearts" style="display:flex;flex-direction:column;gap:10px">${pair.map((w) => heartRow(w, { box: 54, laneH: 70 })).join('')}</div>`;
      const gaps = pickGaps(H.gaps.filter((g) => pair.includes(g.a.toLowerCase())), 4, pair, rng);
      html += gapZone(gaps, read, 80, pair);
      meta.gaps = gaps.map((g) => g.a);
      teach.push(heartNote(pair));
    } else {
      html = `<div data-sv-zone="hearts" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;width:${W}px;justify-items:center">${rng.shuffle(words).map((w) => heartRow(w, { box: 40, laneH: 54, w: 330, write: false })).join('')}</div>`;
      if (level === 2) {
        const gaps = pickGaps(H.gaps, 6, words, rng);
        html += gapZone(gaps, read, 54);
        meta.gaps = gaps.map((g) => g.a);
      } else {
        html += `<div data-sv-zone="own" class="sv-band" data-dk-box style="gap:10px">${lineRow(W - 20, 70)}${lineRow(W - 20, 70)}${drawBox(W - 20, 260)}</div>`;
      }
      teach.push(heartNote(words));
    }
  } else if (id === 'G1-728') {
    const words = H.words.slice();
    if (level < 3) {
      const set = level === 1 ? rng.shuffle(words).slice(0, 3) : rng.shuffle(words);
      const big = level === 1;
      // the drawing boxes go to three of the short words (a long word keeps the whole row for its lane)
      const drawn = new Set(big ? set : rng.shuffle(set.filter((x) => B.HEART_WORDS[x].boxes.length <= 4)).slice(0, 3));
      html = set.map((w) => {
        const s = rng.pick(H.sentences[w]);
        read.push(s);
        const d = drawn.has(w);
        const left = `<div style="display:flex;flex-direction:column;gap:6px">${(big ? heartStack(w, { box: 46, laneH: 60, w: 450 }) : heartRow(w, { box: 36, laneH: 44, w: d ? 480 : W - 16 }))}${readWord(s, { capH: big ? 26 : 21, kind: 'sentence' }).html}</div>`;
        return `<div class="sv-band" data-dk-box data-sv-heartblock="${esc(w)}" style="flex-direction:row;justify-content:space-between;align-items:center">${left}${d ? drawBox(big ? 170 : 150, big ? 170 : 84) : ''}</div>`;
      }).join('');
      teach.push(heartNote(set));
    } else {
      html = foldZone(words, 38, 3);
      const order = rng.shuffle(words);
      write = order;
      html += `<div data-sv-zone="dict" style="display:grid;grid-template-columns:1fr 1fr;row-gap:10px;column-gap:20px;width:${W}px">${order.map((w, k) => `<div class="sv-row" data-sv-dictword="${esc(w)}" data-sv-write="${esc(w)}" style="gap:10px">${head(String(k + 1) + '.')}${lineRow(280, 58)}</div>`).join('')}</div>`;
      html += `<div data-sv-zone="own" class="sv-band" data-dk-box style="gap:8px">${lineRow(W - 20, 58)}${drawBox(W - 20, 110)}</div>`;
      teach.push(heartNote(words), { b: 'Diktamen:', t: 'vik bakåt vid strecket. Säg orden: ' + order.map((w, k) => `${k + 1} ${w}`).join(', ') + '. Sedan skriver barnen en egen mening med två av orden.', off: true });
    }
  }
  return { html, teach, meta: { read, write, ...meta } };
}
/** the heart words at the top (to look at before), a fold line, then the dictation under it */
function foldZone(words, box, cols = 0) {
  const rows = words.map((w) => { const H = B.HEART_WORDS[w]; return soundBoxes(H.boxes, { box, letters: H.boxes, hearts: H.hearts, word: w, attrs: `data-sv-read="${esc(w)}" data-sv-heartword="${esc(w)}" data-sv-hearts="${H.hearts.join(',')}"` }).html; }).join('');
  const fold = `<div data-dk-box data-sv-fold="1" style="width:${W}px;border-top:2.5px dashed ${T.grid};position:relative;height:22px;flex-shrink:0"><span style="position:absolute;right:0;top:3px;font-family:'Nunito',sans-serif;font-weight:700;font-size:15px;color:${T.inkSoft}">Vik bakåt här.</span></div>`;
  return cols ? `<div data-sv-zone="study" class="sv-band" data-dk-box style="display:grid;grid-template-columns:repeat(${cols}, 1fr);row-gap:8px;justify-items:center;align-items:end">${rows}</div>${fold}` : `<div data-sv-zone="study" class="sv-band" data-dk-box style="flex-direction:row;justify-content:space-around;align-items:flex-end">${rows}</div>${fold}`;
}
/** n gap sentences, each with exactly one of `words` (by the bank); several words, none of them on every line */
function pickGaps(list, n, words, rng) {
  const by = {};
  for (const g of rng.shuffle(list)) (by[g.a.toLowerCase()] = by[g.a.toLowerCase()] || []).push(g);
  const out = [];
  const ws = rng.shuffle(words.filter((w) => by[w]));
  for (let r = 0; out.length < n && r < 4; r++) for (const w of ws) if (out.length < n && by[w][r]) out.push(by[w][r]);
  return rng.shuffle(out);
}
/** two heart words that have at least two gap sentences each */
function pickPair(gaps, words, rng) {
  const ok = words.filter((w) => gaps.filter((g) => g.a.toLowerCase() === w).length >= 2);
  return rng.shuffle(ok).slice(0, 2);
}
/** gap sentences: the sentence with a line where the heart word goes (the options printed above) */
function gapZone(gaps, read, rowH, options) {
  const opts = options || [...new Set(gaps.map((g) => g.a.toLowerCase()))];
  const optRow = `<div class="sv-row" data-sv-options="${esc(opts.join(','))}" style="gap:18px;justify-content:center;width:${W}px">${opts.map((o) => cell(readWord(o, { capH: 24 }).html, 96, 46, '', 'sv-cell')).join('')}</div>`;
  const lines = gaps.map((g) => {
    const [a, b] = g.s.split('__');
    const pa = a.trim(), pb = b.trim();
    read.push(g.s.replace('__', g.a));
    const piece = (t) => (t ? readWord(t, { capH: 24, kind: 'sentence' }).html : '');
    const p = g.pic ? cell(pic(g.pic, 46), 54, 54) : '';
    // a full stop, question mark or comma after the line sits on the line's end (no space before it, as in print)
    const tail = /^[?.!,]/.test(pb) ? `<div style="margin-left:-8px">${piece(pb)}</div>` : piece(pb);
    return `<div class="sv-row" data-sv-gap="${esc(g.a)}" data-sv-gaptext="${esc(g.s)}" style="gap:8px;height:${rowH}px;width:${W}px">${p}${piece(pa)}${lineRow(130, rowH - 6, `data-sv-write="${esc(g.a)}"`)}${tail}</div>`;
  }).join('');
  return `${optRow}<div data-sv-zone="gaps" style="display:flex;flex-direction:column;gap:4px">${lines}</div>`;
}

/* ================================================================ mat: läsmatta (G1-713) */
function pageMat(level, rng) {
  const M = B.MAT;
  // level 2: three- and four-sound words; level 3 also the long words with unstressed vowels (salami, Maria)
  const words = level === 1 ? rng.shuffle(M.three).slice(0, 12) : rng.shuffle(rng.shuffle(M.three).slice(0, 6).concat(rng.shuffle(level === 3 ? M.four.concat(M.long) : M.four).slice(0, 6)));
  const read = words.slice();
  const mat = `<div data-sv-zone="mat" class="sv-band" data-dk-box style="display:grid;grid-template-columns:repeat(4, 1fr);gap:8px;justify-items:center">${words.map((w) => cell(readWord(w, { capH: 26 }).html, 150, 58, `data-sv-matword="${esc(w)}"`)).join('')}</div>`;
  const tk = `<div class="sv-row" data-sv-zone="ticks" style="gap:14px;width:${W}px;justify-content:center">${head('Läst:')}${ticks(5, 30)}</div>`;
  let rest = '';
  const teach = [];
  if (level < 3) {
    const m = level === 1 ? rng.shuffle(M.match3) : rng.shuffle(M.match3.concat(M.match4));
    read.push(...m);
    rest = BB.matchZone(m, rng, { used: new Set() }, { px: 58, capH: 26 });
    teach.push({ b: 'Läsmattan:', t: 'barnen läser alla ord för en kompis och kryssar en ruta för varje gång. Bilderna: ' + m.join(', ') + '.' });
  } else {
    const sents = rng.shuffle(M.sentences).slice(0, 4);
    read.push(...sents);
    rest = `<div data-sv-zone="readdraw" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;justify-items:center;width:${W}px">${sents.map((s) => `<div class="sv-col" style="gap:6px">${readWord(s, { capH: 24, kind: 'sentence' }).html}${drawBox(318, 140)}</div>`).join('')}</div>`;
    teach.push({ b: 'Läsmattan:', t: 'barnen läser alla ord för en kompis och kryssar en ruta för varje gång. Sedan läser de meningarna och ritar.' });
  }
  return { html: mat + tk + rest, teach, meta: { read, write: [] } };
}

/* ================================================================ cluster: två konsonanter (G1-715) */
function pageCluster(level, rng) {
  const C = B.CLUSTER;
  const teach = [];
  let html = '', read = [], write = [];
  if (level < 3) {
    const items = rng.shuffle(C.pics).slice(0, 9);
    const cards = items.map(([w, cl]) => {
      let under;
      if (level === 1) {
        const others = rng.shuffle(C.options.filter((o) => o !== cl)).slice(0, 2);
        under = `<div class="sv-row" style="gap:6px">${rng.shuffle([cl].concat(others)).map((o) => chip(o, 40, `data-sv-answer="${o === cl ? 'right' : 'no'}"`)).join('')}</div>`;
      } else { under = `<div class="sv-row" data-sv-write="${esc(cl)}" style="gap:4px">${writeBox(46)}${writeBox(46)}</div>`; write.push(cl); }
      return `<div class="sv-col" ${level === 1 ? `data-sv-one="cluster ${esc(w)}"` : ''} data-sv-clusterword="${esc(w)}" data-sv-cluster="${cl}" style="gap:8px">${cell(pic(w, 120), 132, 132)}${under}</div>`;
    }).join('');
    html = `<div data-sv-zone="cluster" style="display:grid;grid-template-columns:repeat(3, 1fr);row-gap:16px;justify-items:center;align-content:space-between;flex:1 1 auto;width:${W}px">${cards}</div>`;
    // the spelled names give the two first letters away to a reader (BRIEF-4 item 1): the teacher's page
    teach.push({ b: 'Bilderna:', t: items.map((x) => x[0]).join(', ') + '.', off: true });
  } else {
    // whole words in sound boxes: the pictured words of stage 3 (sten, stol) and the teacher's words
    const pics = rng.shuffle(['sten', 'stol']);
    const said = rng.shuffle(C.dict.filter((w) => !pics.includes(w))).slice(0, 6);
    const rows = pics.map((w) => ({ w, pic: true })).concat(said.map((w) => ({ w, pic: false })));
    write = rows.map((r) => r.w);
    html = `<div data-sv-zone="dict" style="display:grid;grid-template-columns:1fr 1fr;row-gap:12px;column-gap:16px;align-content:space-between;flex:1 1 auto;width:${W}px">${rows.map((r, k) => `<div class="sv-row" data-sv-dict="${esc(r.w)}" data-sv-write="${esc(r.w)}" style="gap:12px">${r.pic ? cell(pic(r.w, 100), 110, 110) : `<div data-dk-box style="width:110px;height:110px;display:flex;align-items:center;justify-content:center;flex-shrink:0">${head(String(k + 1) + '.', 'style="font-size:26px;line-height:30px"')}</div>`}${soundBoxes(soundsOf(r.w), { box: soundsOf(r.w).length > 4 ? 40 : 48, word: r.w }).html}</div>`).join('')}</div>`;
    teach.push({ b: '1 och 2:', t: `barnen säger själva vad bilden heter (${pics.join(', ')}).`, off: true }, { b: 'Säg orden:', t: rows.map((r, k) => (r.pic ? null : `${k + 1} ${r.w}`)).filter(Boolean).join(', ') + '. Barnet skriver ett ljud i varje ruta.', off: true });
  }
  return { html, teach, meta: { read, write } };
}

/* ================================================================ sentence: stor bokstav och punkt (G1-718) */
/** n sentences, each with its own picture (the bank has two sentences for some pictures) */
function pickSentences(pool, n, rng) {
  const out = [];
  for (const x of rng.shuffle(pool)) if (out.length < n && !out.some((y) => y.pic === x.pic)) out.push(x);
  return out;
}
function pageSentence(level, rng) {
  const pool = B.SENT4.filter((x) => !x.skip);
  const teach = [];
  let html, read = [], write = [];
  if (level === 1) {
    const items = pickSentences(pool, 6, rng);
    let order;
    for (let k = 0; k < 40; k++) { order = rng.shuffle(items.slice()); if (order.filter((x, i) => x === items[i]).length <= 1) break; }
    read = items.map((x) => x.s);
    const left = items.map((x, i) => `<div class="sv-row" style="height:96px;justify-content:flex-end;gap:10px">${readWord(x.s, { capH: 24, kind: 'sentence', attrs: `data-sv-match="${esc(x.pic)}" data-sv-row="${i}"` }).html}${dotSvg()}</div>`).join('');
    const right = order.map((x, i) => `<div class="sv-row" style="height:96px;gap:10px">${dotSvg()}${cell(pic(x.pic, 82), 92, 92, `data-sv-target="${esc(x.pic)}" data-sv-row="${i}"`)}</div>`).join('');
    html = `<div data-sv-zone="match" style="display:flex;justify-content:space-between;width:${W}px;padding:0 10px;box-sizing:border-box;flex:1 1 auto;"><div style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;align-items:flex-end">${left}</div><div style="display:flex;flex-direction:column;justify-content:space-between;gap:12px">${right}</div></div>`;
  } else if (level === 2) {
    const items = pickSentences(pool, 5, rng);
    read = items.map((x) => x.s);
    html = `<div data-sv-zone="ringcap" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;flex:1 1 auto;width:${W}px">${items.map((x) => `<div class="sv-row" data-sv-capitem="${esc(x.s)}" style="gap:18px">${cell(pic(x.pic, 76), 86, 86)}${readWord(x.s, { capH: 30, kind: 'sentence' }).html}</div>`).join('')}</div>`;
    html += `<div data-sv-zone="copy" class="sv-band" data-dk-box style="gap:6px">${lineRow(W - 20, 70, 'data-sv-copy="1"')}</div>`;
  } else {
    const items = pickSentences(pool, 4, rng);
    read = items.map((x) => x.s.toLowerCase().replace(/\.$/, ''));
    write = items.map((x) => x.s);
    html = `<div data-sv-zone="fix" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;flex:1 1 auto;width:${W}px">${items.map((x) => `<div class="sv-band" data-dk-box data-sv-fixitem="${esc(x.s)}" style="gap:4px"><div class="sv-row" style="gap:14px">${cell(pic(x.pic, 54), 62, 62)}${readWord(x.s.toLowerCase().replace(/\.$/, ''), { capH: 26, kind: 'sentence' }).html}</div>${lineRow(W - 20, 64, `data-sv-write="${esc(x.s)}"`)}</div>`).join('')}</div>`;
  }
  return { html, teach, meta: { read, write } };
}

/* ================================================================ fluency: läsbågar (G1-722) */
function pageFluency(level, rng) {
  const t = rng.pick(B.TEXTS6);
  const lines = level === 1 ? t.lines.slice(0, 3) : t.lines.slice();
  const arcs = level < 3;
  const capH = Math.min(...lines.map((l) => K.fitText(arcs ? l : l.replace(/\s*\|\s*/g, ' '), W - 64, level === 1 ? 38 : 30, 20, { arcs })));
  const text = lines.map((l, i) => readWord(arcs ? l : l.replace(/\s*\|\s*/g, ' '), { capH, kind: 'sentence', arcs, attrs: `data-sv-textline="${i}"` }).html).join('');
  const textBox = `<div data-sv-zone="text" class="sv-band" data-dk-box style="gap:${arcs ? 12 : 18}px;padding:16px 22px;align-items:flex-start;justify-content:space-between;${level === 1 ? '' : 'flex:1 1 auto;'}">${text}</div>`;
  const tk = `<div class="sv-row" data-sv-zone="ticks" style="gap:14px;width:${W}px;justify-content:center">${head('Jag har läst texten:')}${ticks(3, 32)}</div>`;
  const read = lines.map((l) => l.replace(/\s*\|\s*/g, ' '));
  // level 1 (three sentences): the two questions about them; level 2: one of them and one about the later sentences;
  // level 3: the question about the later sentences and the open question
  const pics = (q) => [q.right].concat(q.wrong);
  const early = t.q.filter((q) => !pics(q).some((w) => pics(t.late).includes(w)));   // never a picture twice on the page
  const qs = level === 1 ? t.q : level === 2 ? [rng.pick(early), t.late] : [t.late];
  const qHtml = qs.map((q, k) => {
    read.push(q.q);
    const opts = rng.shuffle([{ w: q.right, right: 1 }].concat(q.wrong.map((w) => ({ w, right: 0 }))));
    return `<div class="sv-col" data-sv-one="question ${k + 1}" data-sv-question="${esc(q.q)}" style="gap:8px">${readWord(q.q, { capH: 24, kind: 'sentence' }).html}<div class="sv-row" style="gap:12px">${opts.map((o) => `<div class="sv-col" style="gap:4px">${cell(pic(o.w, 82), 92, 92, `data-sv-option="${esc(o.w)}"`)}<span class="sv-box" data-dk-box data-sv-answer="${o.right ? 'right' : 'no'}" style="width:28px;height:28px"></span></div>`).join('')}</div></div>`;
  }).join('');
  let qZone = `<div data-sv-zone="questions" style="display:flex;justify-content:space-around;width:${W}px">${qHtml}</div>`;
  if (level === 3) {
    read.push(t.open.q);
    qZone = `<div data-sv-zone="questions" style="display:flex;justify-content:space-between;align-items:flex-start;width:${W}px">${qHtml}<div class="sv-col" data-sv-open="${esc(t.open.q)}" style="gap:10px;align-items:flex-start">${readWord(t.open.q, { capH: 24, kind: 'sentence' }).html}${lineRow(330, 58)}${lineRow(330, 58)}</div></div>`;
  }
  const teach = [{ b: 'Läsbågarna:', t: arcs ? 'bågen visar ord som läses ihop. Barnet läser texten flera gånger: först ljudande, sedan med flyt.' : 'texten har inga bågar. Barnet läser den flera gånger: först ljudande, sedan med flyt.' }];
  if (level === 3) teach.push({ b: 'Svar på den öppna frågan:', t: t.open.a, off: true });
  // level 1 (three sentences): the child draws the text as well
  const draw = level === 1 ? `<div data-sv-zone="draw" style="display:flex;justify-content:center;width:${W}px">${drawBox(W - 40, 150)}</div>` : '';
  return { html: textBox + tk + qZone + draw, teach, meta: { read, write: [], text: t.id } };
}

/* ================================================================ dictation (G1-723) */
function pageDictation(level, rng) {
  const D = B.DICT6;
  const n = level === 3 ? 8 : 10;
  const words = level === 1 ? rng.shuffle(D.three).slice(0, n) : rng.shuffle(rng.shuffle(D.three).slice(0, 4).concat(rng.shuffle(D.four).slice(0, n - 5), rng.pick([D.five]).slice(0, 1)));
  const rows = words.slice(0, n).map((w, k) => { const s = soundsOf(w); return `<div class="sv-row" data-sv-dict="${esc(w)}" data-sv-write="${esc(w)}" data-sv-given="${level === 1 ? 1 : 0}" style="gap:12px">${head(String(k + 1) + '.', 'style="font-size:22px;line-height:26px;width:34px"')}${soundBoxes(s, { box: level === 3 ? 54 : 62, letters: s.map((x, i) => (level === 1 && i === 0 ? x : '')), word: w }).html}</div>`; }).join('');
  let html = `<div data-sv-zone="dict" style="display:grid;grid-template-columns:1fr 1fr;row-gap:14px;column-gap:20px;align-content:space-between;flex:1 1 auto;width:${W}px">${rows}</div>`;
  const write = words.slice(0, n);
  const teach = [{ b: 'Säg orden:', t: write.map((w, k) => `${k + 1} ${w}`).join(', ') + '.', off: true }];
  if (level === 3) {
    const s = rng.pick(D.sentences);
    write.push(s);
    html += `<div data-sv-zone="sentence" class="sv-band" data-dk-box style="gap:6px">${head('Meningen:')}${lineRow(W - 20, 72, `data-sv-write="${esc(s)}"`)}${lineRow(W - 20, 72)}</div>`;
    teach.push({ b: 'Meningen:', t: s, off: true });
  }
  teach.push({ b: 'Rätta:', t: 'visa orden på tavlan, till exempel med verktyget Diktamensbänken. Barnen jämför ljud för ljud och rättar med grön penna.' });
  return { html, teach, meta: { read: [], write } };
}

/* ================================================================ b, d och p (G1-726) */
function memoryBox(letters) {
  const rhyme = { b: 'b: först pinnen, sedan magen.', d: 'd: först en båge som i a, sedan en lång pinne.', p: 'p: först pinnen ner, sedan magen.' };
  const items = letters.map((L) => `<div class="sv-col" data-sv-memory="${L}" style="gap:4px"><div data-dk-box style="line-height:0">${K.letterLane({ text: L, w: 170, h: 84, glyphH: 50, reps: 2, lowercase: true })}</div><span class="sv-teach" data-dk-box data-sv-rhyme="${L}" style="width:auto;border:0;padding:0;font-size:15px">${esc(rhyme[L])}</span></div>`).join('');
  return `<div data-sv-zone="memory" class="sv-band" data-dk-box style="flex-direction:row;justify-content:space-around">${items}</div>`;
}
function pageBdp(level, rng) {
  const D = B.BDP;
  const letters = level === 1 ? ['b', 'd'] : ['b', 'd', 'p'];
  let html = memoryBox(letters);
  let read = [], write = [];
  const teach = [];
  if (level < 3) {
    // the missing first letter: the picture tells the word
    const gw = [];
    for (const L of letters) gw.push(...rng.shuffle(D.gap[L]).slice(0, level === 1 ? 3 : 2));
    const gaps = rng.shuffle(gw);
    gaps.forEach((w) => read.push(w.slice(1)));
    // three to a row: the picture, then the empty box and the rest of the word (each word clear of its neighbour)
    html += `<div data-sv-zone="firstletter" style="display:grid;grid-template-columns:repeat(3, 1fr);row-gap:10px;column-gap:12px;width:${W}px">${gaps.map((w) => `<div class="sv-row" data-sv-firstword="${esc(w)}" data-sv-first="${w[0]}" style="gap:10px;justify-content:flex-start">${cell(pic(w, 68), 76, 76)}<div class="sv-row" style="gap:3px">${writeBox(40)}${readWord(w.slice(1), { capH: 24, kind: 'fragment' }).html}</div></div>`).join('')}</div>`;
    // sort: read the words, write each in its box
    const sw = [];
    for (const L of letters) sw.push(...rng.shuffle(D.sort[L]).slice(0, level === 1 ? 4 : 3));
    const sortWords = rng.shuffle(sw);
    read.push(...sortWords);
    html += `<div data-sv-zone="sortwords" class="sv-band" data-dk-box style="flex-direction:row;justify-content:space-around;flex-wrap:wrap;row-gap:6px">${sortWords.map((w) => readWord(w, { capH: 24, attrs: `data-sv-sortword="${esc(w)}"` }).html).join('')}</div>`;
    const colW = Math.floor((W - (letters.length - 1) * 12) / letters.length);
    html += `<div data-sv-zone="boxes" style="display:flex;gap:12px;width:${W}px">${letters.map((L) => `<div class="sv-draw" data-dk-box data-sv-bin="${L}" style="width:${colW}px;height:${level === 1 ? 128 : 118}px;border-style:solid;border-color:${T.teal};position:relative">${cell(readWord(L, { capH: 26 }).html, 44, 44, '', 'sv-cell', 'position:absolute;left:6px;top:6px')}</div>`).join('')}</div>`;
    // pairs to read
    const pairs = rng.shuffle(level === 1 ? D.pairs.bd : D.pairs.bdp);
    pairs.forEach((p) => read.push(...p));
    html += `<div data-sv-zone="pairs" style="display:flex;justify-content:space-around;width:${W}px">${pairs.map((p) => `<div class="sv-col" data-sv-pair="${esc(p.join('/'))}" style="gap:6px">${row(readWord(p[0], { capH: 24 }).html + `<span class="sv-head" data-dk-box>–</span>` + readWord(p[1], { capH: 24 }).html, 8)}<div class="sv-row" style="gap:6px">${tick(20)}${tick(20)}${tick(20)}</div></div>`).join('')}</div>`;
    // the spelled names give the missing first letter away (BRIEF-4 item 1): the teacher's page
    teach.push({ b: 'Bilderna:', t: gaps.join(', ') + '.', off: true });
  } else {
    // three b, three d and two p words: every letter as often as the others (d is the one a child turns round)
    const words = rng.shuffle(rng.shuffle(D.dict.b).slice(0, 3).concat(rng.shuffle(D.dict.d).slice(0, 3), rng.shuffle(D.dict.p).slice(0, 2)));
    write = words;
    html += `<div data-sv-zone="dict" style="display:grid;grid-template-columns:1fr 1fr;row-gap:16px;column-gap:24px;align-content:space-between;flex:1 1 auto;width:${W}px">${words.map((w, k) => `<div class="sv-row" data-sv-dictword="${esc(w)}" data-sv-write="${esc(w)}" style="gap:10px">${head(String(k + 1) + '.')}${lineRow(280, 86)}</div>`).join('')}</div>`;
    teach.push({ b: 'Diktamen:', t: 'säg orden: ' + words.map((w, k) => `${k + 1} ${w}`).join(', ') + '. Barnen tittar på minnesbilden och rättar själva.', off: true });
  }
  return { html, teach, meta: { read, write } };
}

/* ================================================================ lång eller kort vokal (G1-729) */
function arrowsPair(answer, w, compact = false) {
  // an arrow drawn to the width of its own box (the head always inside the box)
  const arrow = (len) => `<path d="M 6 14 L ${len - 4} 14" stroke="${T.ink}" stroke-width="3" stroke-linecap="round"/><path d="M ${len - 12} 6 L ${len - 2} 14 L ${len - 12} 22" fill="none" stroke="${T.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  const box = (len, ans) => `<div class="sv-cell sv-white" data-dk-box data-sv-answer="${ans}" style="width:${len + 14}px;height:38px;border:2.5px solid ${T.ink};border-radius:8px">${svgWrap(len, 28, arrow(len))}</div>`;
  const lw = compact ? 84 : 100, sw = compact ? 34 : 38;
  return `<div class="sv-row" style="gap:${compact ? 6 : 8}px">${box(lw, answer === 'long' ? 'right' : 'no')}${box(sw, answer === 'short' ? 'right' : 'no')}</div>`;
}
function pageLength(level, rng) {
  const L = B.LENGTH;
  const n = level === 1 ? 6 : 12;
  const src = level === 1 ? L.clear : L;
  const nLong = level === 1 ? rng.int(2, 4) : rng.int(5, 7);
  const items = rng.shuffle(rng.shuffle(src.long).slice(0, nLong).map((w) => ({ w, a: 'long' })).concat(rng.shuffle(src.short).slice(0, n - nLong).map((w) => ({ w, a: 'short' }))));
  const cols = level === 1 ? 2 : level === 2 ? 3 : 4;
  const px = level === 1 ? 150 : level === 2 ? 104 : 84;
  const write = level === 3 ? items.filter((x) => x.a === 'long').map((x) => x.w) : [];
  const html = items.map((x) => `<div class="sv-col" data-sv-one="length ${esc(x.w)}" data-sv-lengthword="${esc(x.w)}" data-sv-length="${x.a}" style="gap:6px">${cell(pic(x.w, px - 10), px, px)}${arrowsPair(x.a, x.w, level === 3)}${level === 3 ? lineRow(140, 46, x.a === 'long' ? `data-sv-write="${esc(x.w)}"` : 'data-sv-emptyline="1"') : ''}</div>`).join('');
  // the spelled names give the vowel length away (katt, glas) (BRIEF-4 item 1): the teacher's page
  // (live fix round 6, REVIEW-6: «sol» and «katt» are items on most of these pages — the example line on the child's page
  // gave their answers away; it goes to the teacher's page too)
  const teach = [{ b: 'Bilderna:', t: items.map((x) => x.w).join(', ') + '.', off: true }, { b: 'Så gör barnet:', t: 'säger ordet, drar ut en lång vokal (sooool) och klipper av en kort (katt).', off: true }];
  return { html: `<div data-sv-zone="length" style="display:grid;grid-template-columns:repeat(${cols}, 1fr);row-gap:${level === 1 ? 26 : 14}px;justify-items:center;align-content:space-between;flex:1 1 auto;width:${W}px">${html}</div>`, teach, meta: { read: [], write } };
}

/* ================================================================ mellanrum (G1-730) */
function pageSpaces(level, rng) {
  const P = B.SPACES;
  let items, html = '';
  const read = [], write = [];
  if (level < 3) {
    items = rng.shuffle(level === 1 ? P.three : P.five).slice(0, level === 1 ? 4 : 4);
    html = items.map((x) => {
      const run = x.s.replace(/ /g, '');
      read.push(x.s); write.push(x.s);
      return `<div class="sv-band" data-dk-box data-sv-runon="${esc(x.s)}" style="gap:4px"><div class="sv-row" style="gap:16px">${cell(pic(x.pic, 52), 60, 60)}${readWord(run, { capH: K.fitText(run, W - 110, 28, 20) || 20, kind: 'runtext' }).html}</div>${lineRow(W - 20, 56, `data-sv-write="${esc(x.s)}"`)}</div>`;
    }).join('');
  } else {
    const a = rng.shuffle(P.three).slice(0, 4);
    const pairs = [[a[0], a[1]], [a[2], a[3]]];
    html = pairs.map(([x, y]) => {
      const both = x.s + ' ' + y.s;
      const run = both.replace(/[ .]/g, '').toLowerCase();
      read.push(both); write.push(both);
      return `<div class="sv-band" data-dk-box data-sv-runon="${esc(both)}" style="gap:8px"><div class="sv-row" style="gap:12px">${cell(pic(x.pic, 66), 76, 76)}${cell(pic(y.pic, 66), 76, 76)}${readWord(run, { capH: K.fitText(run, W - 210, 26, 18) || 18, kind: 'runtext' }).html}</div>${lineRow(W - 20, 70, `data-sv-write="${esc(both)}"`)}${lineRow(W - 20, 70)}</div>`;
    }).join('');
  }
  html += `<div data-sv-zone="own" class="sv-band" data-dk-box style="gap:6px">${head('Min egen mening:')}${lineRow(W - 20, 60)}</div>`;
  const teach = [{ b: 'Meningarna:', t: write.join(' '), off: true }];
  return { html, teach, meta: { read, write } };
}

/* ================================================================ the type */
const PAGES = { oral: pageOral, blend: pageBlend, magnet: pageMagnet, mat: pageMat, cluster: pageCluster, sentence: pageSentence, fluency: pageFluency, dictation: pageDictation, bdp: pageBdp, length: pageLength, spaces: pageSpaces };
const STAGE = { 'K-729': 0, 'K-732': 1, 'K-734': 2, 'G1-712': 2, 'G1-713': 2, 'G1-715': 3, 'G1-717': 4, 'G1-718': 4, 'G1-721': 6, 'G1-722': 6, 'G1-723': 6, 'G1-726': 8, 'G1-728': 9, 'G1-729': 10, 'G1-730': 9 };
function makeLasaType({ id, slug, mode, i18n, exerciseType }) {
  const F = id.startsWith('K-');
  const stage = STAGE[id];
  if (stage === undefined) throw new Error('lasa-sv: no stage for ' + id);
  return {
    id, slug, gradeBand: F ? 'K' : 'G1', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['sv'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    svStage: stage, svMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'sv') throw new Error(`${id}: printed in Swedish only (no ${locale} page; the type teaches a Swedish reading lesson)`);
      const level = Number(lv) || 2;
      const r = mode === 'heart' ? pageHeart(id, level, ctx.rng) : PAGES[mode](level, ctx.rng);
      // the page's tasks in page order: every picture and every heart word it shows (a level set tells its copies apart by them)
      const tasks = [...r.html.matchAll(/data-sv-(?:pic|heartword)="([^"]*)"/g)].map((m) => m[1]);
      const sp = K.splitTeach(r.teach);   // dictation words and answers: the teacher's page, never the child's
      return {
        bodyHtml: `<style>${DK.CSS}${K.CSS}</style><div class="dk-root" data-ws-content data-dk="sv-a" data-sv-type="${id}" data-sv-mode="${mode}" data-sv-grade="${F ? 'F' : '1'}" data-sv-stage="${stage}" data-sv-level="${level}" style="justify-content:space-between;gap:${GAP}px"><div data-sv-child="1" style="flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:space-between;gap:${GAP}px">${r.html}</div>${sp.strip.length ? teacher(sp.strip) : ''}</div>`,
        ...(sp.off.length ? { extraPages: [K.teacherPage(sp.off)] } : {}),
        meta: { mode, ...r.meta, tasks },
      };
    },
    levelSetWords(meta) { return [].concat(meta.read || [], meta.write || [], meta.rows || [], meta.tasks || []).map(String); },
    async verify(page) { return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(K.svVerifyInPage)); },
  };
}

module.exports = { makeLasaType, PAGES, STAGE, heartRow, firstSound };
