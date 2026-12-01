/**
 * bokstavsblad-sv.js — the Swedish letter pages (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29): one page type
 * per letter lesson of the Swedish svenska year (scripts/units/year/design.sv.literacy.json), in the letter order of the
 * Swedish reading scope (scripts/readers/scope.sv.js): förskoleklass K-730 (S, O), K-731 (L, A), K-733 (R, I, M);
 * årskurs 1 G1-710 (S, O, L, A), G1-711 (R, I, M), G1-714 (N, E, T), G1-716 (U, F, Å), G1-719 (K, Ä, V), G1-720 (H, J, D),
 * G1-724 (G, Y, P), G1-725 (B, Ö), G1-727 (C, X, Z, W, Q). The bank is data/literacy/sv-a.js (SHEETS, HUNT, POSITION).
 *
 * The page: a box for every letter of the lesson — the letter card (capital and small letter), the tracing lanes in
 * school print (a solid model, then dashed letters with the coral start dot and the arrow; in årskurs 1 an empty place
 * to write the letter at the end), and the letter's own task:
 *   ring     the child rings every picture whose word begins with the letter's sound — or, for a vowel the library
 *            has too few pictures beginning with (o, e, u, å, y), every picture where the vowel is heard
 *   place    under each picture three cells (the start, the middle, the end of the word): colour where the sound is
 *   write    under each picture a box: write the letter under the pictures that begin with it (or have it)
 * and, under the boxes, the lesson's word task (reading words and joining them to pictures, building words in sound
 * boxes with the first letter given or not, changing one letter, sorting pictures by their vowel, reading and drawing,
 * writing words the teacher says, the syllables, the rare letters). The teacher's part (picture names, the words to
 * say) is printed at 11 pt at the foot of the page.
 *
 * READABLE BY CONSTRUCTION: every word printed for reading or writing is stamped data-sv-read / data-sv-write /
 * data-sv-sentence and may use only the letters of stages 1..N and the hjärteord of stages 1..N (sv-a-scope.js); a
 * picture word is SAID, never read, so it may hold any letter. ONE RIGHT ANSWER: a ring card is a hit or not by its
 * sound (the bank's hunt lists are re-checked by the gate qa/verify-f-sv-a.js against its own sound cut); a foil never
 * holds the letter or a letter a child mixes up with it (HUNT.near); every position word holds the sound once.
 *
 * Swedish only (onlyLocales: ['sv']); themeless; PDF only. Built on the Batch K CSS and page check (dk-kinder.js), the
 * tracing primitives and the letter card of K-317; none of those files is edited.
 */
'use strict';
const DK = require('./dk-kinder.js');
const K = require('./sv-a-kit.js');
const S = require('./sv-a-scope.js');
const B = require('../../data/literacy/sv-a.js');
const { letterCard } = require('../../templates/components-b3/letter-of-the-week.js');

const { W, T, esc, cell, row, col, pic, readWord, textSvg, soundBoxes, teacher, chip, drawBox, svgWrap, f1 } = K;

/* ================================================================ pictures that look alike */
/** words whose pictures a child cannot tell apart: never both on one page (the toe picture is a foot with an arrow) */
const LOOK_ALIKE = { 'tå': ['fot'], fot: ['tå'] };
/** take a word for the page: it and the pictures that look like it are used */
function take(ctx, w) { ctx.used.add(w); for (const x of LOOK_ALIKE[w] || []) ctx.used.add(x); }
/** live fix round 6 (2026-11-30, REVIEW-6): a picture word whose drawing a page that asks for the name must not show unnamed
 *  in sv (lib/picture-rules-r4.js askPics: the round orange, «apelsin» — a child says mandarin or clementin) */
// (live fix round 8: one set per state of the SHOULD fallback switch, lib/should-fallback.js)
const _askSv = {};
function askRefusedSv(w) {
  let R4 = null; try { R4 = require('../../lib/picture-rules-r4.js'); } catch (e) { /* no picture rules */ }
  const ck = R4 && typeof R4.shouldOff === 'function' && R4.shouldOff() ? 'lifted' : 'strict';
  if (!_askSv[ck]) { try { _askSv[ck] = new Set(Object.keys(R4.askPics('sv')).map((k) => k.toLowerCase())); } catch (e) { _askSv[ck] = new Set(); } }
  const p = B.PICS[w];
  return !!p && _askSv[ck].has(String(p).toLowerCase());
}

/** the hunt words a letter has left for its hunt (the sort and build zones leave the hunt four of them) — counted as before round 8:
 *  the reserve (live fix round 8) is drawn only when the hunt comes up short, so the budgets of the other zones stay as they were */
// A letter with a reserve (round 8: å, b — their pool lost the boat) is counted as it truly stands: its refused words out, its reserve in;
// every other letter as before, so no other sheet's draws move
function huntLeft(L, ctx) {
  const H = B.HUNT[L];
  if (!Array.isArray(H.reserve)) return H.pool.filter((w) => !ctx.used.has(w)).length;
  return [...H.pool, ...H.reserve].filter((w) => !ctx.used.has(w) && !askRefusedSv(w)).length;
}
const huntOwns = (L, w) => (Array.isArray(B.HUNT[L].reserve) ? (B.HUNT[L].pool.includes(w) || B.HUNT[L].reserve.includes(w)) && !askRefusedSv(w) : B.HUNT[L].pool.includes(w));

/* ================================================================ sounds of a word (for positions and boxes) */
/** the sounds of a word, one per box: a doubled consonant, ck, ng is one sound; x is two (k s) */
function soundsOf(word) {
  const out = [];
  for (const s of S.sounds(word)) { if (s === 'x') out.push('k', 's'); else out.push(s); }
  return out;
}
/** where a letter's sound is in a word: 'först' | 'mitten' | 'sist' | null (absent or more than once) */
function placeOf(word, letter) {
  const s = soundsOf(String(word).toLowerCase());
  const idx = s.map((x, i) => (x === letter || x === letter + letter ? i : -1)).filter((i) => i >= 0);
  if (idx.length !== 1) return null;
  return idx[0] === 0 ? 'först' : idx[0] === s.length - 1 ? 'sist' : 'mitten';
}
/** is a picture word a hit of a letter's hunt (by its sound): begins with it (initial) or has it (hear) */
function isHit(word, letter) {
  const H = B.HUNT[letter];
  const s = soundsOf(word);
  if (H.mode === 'initial') return s[0] === letter;
  return s.includes(letter) || s.includes(letter + letter);
}
/** may a word stand as a foil in the hunt of `letter` on a page of `letters`: none of the letter's near letters,
 *  not a hit of any letter of the page */
function foilOk(word, letter, letters) {
  const w = word.toLowerCase();
  if (B.HUNT[letter].near.some((c) => w.includes(c))) return false;
  if (letters.some((L) => isHit(word, L))) return false;
  if (/^(sj|sk[eiyäö]|stj|skj|tj|kj|k[eiyäö]|g[eiyäö]|hj|dj|lj|c|z|x|ch)/.test(w)) return false;   // a first sound its letter does not say
  return true;
}

/* ================================================================ the letter box */
/**
 * The card and the two lanes of one letter in a block h px high and w px wide: the card on the left, the capital lane
 * over the small lane (stacked, each as wide as the block allows, so there are many letters to trace). write: an empty
 * place at the end of each lane (årskurs 1 writes the letter itself).
 */
function letterHead(letter, h, w, o = {}) {
  const U = letter.toUpperCase();
  const cardH = Math.min(h, o.cardMax || 110);
  const card = letterCard({ text: U + letter, w: Math.round(cardH * 0.95), h: cardH, glyphH: Math.round(cardH * 0.4) });
  const laneW = w - card.width - 10;
  const laneH = Math.floor((h - 4) / 2);
  const gH = Math.min(Math.round(laneH * 0.6), 40);
  const lane = (t, lower) => {
    const unitW = K.letterStrokes.textGlyphs(t).width * (gH / 68);
    const reps = Math.max(3, Math.min(8, Math.floor(laneW / (unitW + 28))));
    return `<div data-dk-box data-sv-lane="${esc(t)}" style="line-height:0">${K.letterLane({ text: t, w: laneW, h: laneH, glyphH: gH, reps, emptyLast: !!o.write, lowercase: lower })}</div>`;
  };
  return `<div class="sv-row" data-sv-head="${esc(letter)}" style="gap:10px;width:${w}px;flex-shrink:0"><div data-dk-box data-sv-card="${esc(U + letter)}" style="line-height:0;flex-shrink:0">${card.html}</div><div style="display:flex;flex-direction:column;gap:4px">${lane(U, false)}${lane(letter, true)}</div></div>`;
}
/* ================================================================ the word tasks under the boxes */
/** words to read on the left (each with a dot), pictures on the right in another order (each with a dot): draw lines */
function matchZone(words, rng, ctx, o = {}) {
  const n = words.length;
  const px = o.px || 62, capH = o.capH || 24;
  let order;
  for (let t = 0; t < 30; t++) { order = rng.shuffle(words.slice()); if (order.filter((w, i) => w === words[i]).length <= Math.floor(n / 3)) break; }
  const rowH = Math.max(px + 6, 50);
  const left = words.map((w, i) => `<div class="sv-row" style="height:${rowH}px;justify-content:flex-end;gap:10px">${readWord(w, { capH, attrs: `data-sv-match="${esc(w)}" data-sv-row="${i}"` }).html}${dotSvg()}</div>`).join('');
  const right = order.map((w, i) => `<div class="sv-row" style="height:${rowH}px;gap:10px">${dotSvg()}${cell(pic(w, px - 8), px, px, `data-sv-target="${esc(w)}" data-sv-row="${i}"`)}</div>`).join('');
  order.forEach((w) => take(ctx, w));
  return `<div data-sv-zone="match" style="display:flex;justify-content:center;gap:150px;width:${W}px"><div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">${left}</div><div style="display:flex;flex-direction:column;gap:6px">${right}</div></div>`;
}
const dotSvg = () => `<div data-dk-box style="line-height:0;flex-shrink:0">${svgWrap(14, 14, `<circle cx="7" cy="7" r="6" fill="${T.coral}"/>`)}</div>`;
/** pictures with sound boxes under them: the child writes the word (given: how many letters are printed at the start) */
function buildZone(words, px, given, ctx, o = {}) {
  const box = o.box || 40;
  const html = words.map((w) => {
    const s = soundsOf(w);
    const letters = s.map((x, i) => (i < given ? x : ''));
    const sb = soundBoxes(s, { box, letters, word: w });
    take(ctx, w);
    return `<div class="sv-col" data-sv-build="${esc(w)}" data-sv-write="${esc(w)}" data-sv-given="${given}" style="gap:6px">${cell(pic(w, px - 8), px, px)}${sb.html}</div>`;
  }).join('');
  return `<div data-sv-zone="build" style="display:flex;justify-content:space-around;align-items:flex-end;width:${W}px">${html}</div>`;
}
/** pictures a child names otherwise as the target of a change: the teacher says the word (2026-11-30, BRIEF-4 item 11) */
const SAID_ONLY = new Set(['ram']);
/** change one letter: word A in boxes (printed) → word B (written), with B's picture when the bank has one */
function changeZone(pairs, ctx, o = {}) {
  const box = o.box || 40;
  const lines = [];
  const html = pairs.map(([a, b], k) => {
    const sa = soundsOf(a), sb = soundsOf(b);
    const A = soundBoxes(sa, { box, letters: sa, word: a, attrs: `data-sv-read="${esc(a)}"` });
    const Bx = soundBoxes(sb, { box, word: b });
    const px = o.px || 62;
    // «ram» (an empty gold frame) is read as tavla or tavelram: the teacher says it (BRIEF-4 item 11)
    const shown = B.PICS[b] && !ctx.used.has(b) && !SAID_ONLY.has(b);
    const picB = shown ? cell(pic(b, px - 6), px, px) : `<div data-dk-box data-sv-said="1" style="width:${px}px;height:${px}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;flex-shrink:0">${K.head(String(k + 1), 'style="font-size:24px;line-height:26px"')}${saidBubble(Math.round(px * 0.5))}</div>`;
    if (shown) take(ctx, b); else lines.push(`${k + 1}: ${a} blir ${b}`);
    return `<div class="${o.band ? 'sv-band' : 'sv-row'}"${o.band ? ' data-dk-box' : ''} data-sv-change="${esc(a)}>${esc(b)}" data-sv-write="${esc(b)}" style="${o.band ? 'flex-direction:row;align-items:center;justify-content:center;' : ''}gap:22px">${picB}${A.html}${arrow()}${Bx.html}</div>`;
  }).join('');
  return { html: `<div data-sv-zone="change" style="display:flex;flex-direction:column;gap:8px;align-items:center;${o.grow ? 'flex:1 1 auto;justify-content:space-between;' : ''}width:${W}px">${html}</div>`, lines };
}
/** a speech bubble with three dots: here the teacher says the word */
const saidBubble = (w) => `<div style="line-height:0;flex-shrink:0">${svgWrap(w, Math.round(w * 0.78), `<g transform="scale(${f1(w / 50)})"><path d="M6 4 H44 A4 4 0 0 1 48 8 V26 A4 4 0 0 1 44 30 H20 L11 38 L13 30 H6 A4 4 0 0 1 2 26 V8 A4 4 0 0 1 6 4 Z" fill="#FFFFFF" stroke="${T.teal}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="15" cy="17" r="3" fill="${T.teal}"/><circle cx="25" cy="17" r="3" fill="${T.teal}"/><circle cx="35" cy="17" r="3" fill="${T.teal}"/></g>`)}</div>`;
const arrow = () => `<div data-dk-box style="line-height:0;flex-shrink:0">${svgWrap(40, 20, `<path d="M2 10 L32 10 M24 3 L33 10 L24 17" fill="none" stroke="${T.teal}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`)}</div>`;
/** sort by the vowel: pictures, under each the chips (u o å …); the child rings the one it hears */
function sortZone(sort, n, px, rng, ctx, cols = 0) {
  const opts = sort.opts;
  const per = Math.ceil(n / opts.length);
  let items = [];
  // never a word the letter hunts of the page need (each hunt keeps four of its pool words)
  const keep = {};
  for (const L of ctx.letters || []) keep[L] = huntLeft(L, ctx) - 4;
  for (const v of opts) {
    const got = [];
    for (const w of rng.shuffle(sort[v].filter((x) => !ctx.used.has(x)))) {
      if (got.length >= per) break;
      if ((LOOK_ALIKE[w] || []).some((x) => got.includes(x) || items.some((it) => it.w === x))) continue;
      const owners = (ctx.letters || []).filter((L) => huntOwns(L, w));
      if (owners.some((L) => keep[L] <= 0)) continue;
      owners.forEach((L) => keep[L]--);
      got.push(w);
    }
    items = items.concat(got.map((w) => ({ w, v })));
  }
  items = rng.shuffle(items).slice(0, n);
  if (items.length < n) throw new Error('bokstavsblad-sv: only ' + items.length + ' sort pictures');
  items.forEach((it) => take(ctx, it.w));
  ctx.names.push(['sort', items.map((x) => x.w)]);
  const ch = Math.max(34, Math.round(px * 0.42));
  const html = items.map((it) => `<div class="sv-col" data-sv-one="sort ${esc(it.w)}" data-sv-sortword="${esc(it.w)}" data-sv-vowel="${esc(it.v)}" style="gap:6px">${cell(pic(it.w, px - 8), px, px)}<div class="sv-row" data-dk-box data-sv-chipgroup="1" style="gap:4px;padding:4px 5px;border:2px solid ${T.grid};border-radius:10px;background:#FFFFFF">${opts.map((v) => chip(v, ch, `data-sv-answer="${v === it.v ? 'right' : 'no'}"`)).join('')}</div></div>`).join('');
  return cols ? `<div data-sv-zone="sort" style="display:grid;grid-template-columns:repeat(${cols}, 1fr);row-gap:10px;justify-items:center;width:${W}px">${html}</div>` : `<div data-sv-zone="sort" style="display:flex;justify-content:space-around;width:${W}px">${html}</div>`;
}
/** syllables to read aloud, each with three rings to tick, one for every reading */
function syllZone(sylls) {
  const html = sylls.map((s) => `<div class="sv-col" style="gap:6px">${K.cell(readWord(s, { capH: 30 }).html, 92, 64, '', 'sv-cell')}<div class="sv-row" style="gap:5px">${K.tick(18)}${K.tick(18)}${K.tick(18)}</div></div>`).join('');
  return `<div data-sv-zone="syll" style="display:flex;justify-content:space-around;width:${W}px">${html}</div>`;
}
/** words to read, each with a box to draw what it says */
function readDrawZone(words, h) {
  const n = words.length, w = Math.floor((W - (n - 1) * 12) / n);
  const rings = (ww, hh) => `<div data-dk-box data-sv-rings="3" style="width:${ww}px;height:${hh}px;display:flex;align-items:center;justify-content:center;gap:10px;flex-shrink:0">${K.tick(34)}${K.tick(34)}${K.tick(34)}</div>`;
  const html = words.map((x) => `<div class="sv-col" style="gap:6px;width:${w}px">${readWord(x, { capH: 26 }).html}${x === 'sal' ? rings(w, h - 46) : drawBox(w, h - 46)}</div>`).join('');
  return `<div data-sv-zone="readdraw" style="display:flex;gap:12px;width:${W}px">${html}</div>`;
}
/** words the teacher says: a number and sound boxes (as many as the word's sounds) for each */
function dictZone(words, box) {
  const html = words.map((w, k) => `<div class="sv-row" data-sv-dict="${esc(w)}" data-sv-write="${esc(w)}" style="gap:12px">${K.head(String(k + 1) + '.')}${soundBoxes(soundsOf(w), { box, word: w }).html}</div>`).join('');
  return `<div data-sv-zone="dict" style="display:grid;grid-template-columns:1fr 1fr;row-gap:10px;column-gap:20px;width:${W}px;justify-items:center">${html}</div>`;
}

/* ================================================================ the pages */
const TARGET = 696;                       // the height the page fills (the stack must stay within 620-740 px)
const GAP = 8;                            // between the zones
const PAD = 12;                           // a band's padding (top + bottom) and border

/** the teacher's part height: lines of about 88 characters at 19 px, plus its rule and padding */
const teacherH = (chars) => 10 + 19 * Math.max(1, Math.ceil(chars / 86));

/**
 * The task area of a letter band (the pictures on the right of the head) for a band of height bh:
 *   ring   two rows of three pictures when the band is tall, else one row of four small ones (the lanes keep their length)
 *   write  one row of four pictures, each with a box to write the letter in
 *   place  two rows of two pictures, each with the three cells
 */
function taskShape(task, bh) {
  if (task === 'ring') return bh >= 136 ? { rows: 2, cols: 3, px: Math.min(84, Math.floor((bh - 6) / 2)) } : { rows: 1, cols: 4, px: Math.min(64, bh - 4) };
  if (task === 'write') return { rows: 1, cols: 4, px: Math.min(76, bh - 46), box: 40 };
  return { rows: 2, cols: 2, px: Math.max(56, Math.min(76, Math.floor((bh - 2 * 31 - 6) / 2))), cw: 26 };
}
/** a band: the head (card and lanes) on the left, the letter's task on the right */
function rowBand(letter, task, bh, write, ctx, rng) {
  const sh = taskShape(task, bh);
  const n = sh.rows * sh.cols;
  const gap = 8;
  const itemW = task === 'place' ? Math.max(sh.px, 3 * sh.cw + 3) : sh.px;
  const taskW = sh.cols * itemW + (sh.cols - 1) * gap;
  const headW = W - 16 - 12 - taskW;
  const head = letterHead(letter, bh, headW, { write });
  let items;
  if (task === 'place') items = placeItems(letter, n, sh.px, sh.cw, rng, ctx);
  else items = huntItems(letter, n, hitsFor(n, rng), sh.px, rng, ctx, task === 'write' ? sh.box : 0);
  const grid = `<div style="display:grid;grid-template-columns:repeat(${sh.cols}, ${itemW}px);column-gap:${gap}px;row-gap:6px;justify-items:center;align-items:start;flex-shrink:0">${items}</div>`;
  return `<div class="sv-band" data-dk-box data-sv-letter="${esc(letter)}" data-sv-task="${task}" style="flex-direction:row;align-items:center;justify-content:space-between;gap:12px">${head}${grid}</div>`;
}
/** a half (two letters on a page): the head across the page, the six pictures (or four position items) under it */
function halfBand(letter, task, hh, write, ctx, rng) {
  const inner = hh - PAD - GAP;
  let px, taskH;
  if (task === 'place') { px = Math.min(104, Math.floor((inner - 120 - 5 - 34) )); taskH = px + 5 + 34; }
  else if (task === 'write') { px = Math.min(96, inner - 120 - 4 - 44); taskH = px + 4 + 44; }
  else { px = Math.min(104, inner - 120); taskH = px; }
  px = Math.max(66, px);
  const headH = Math.max(90, Math.min(170, inner - taskH));
  const head = letterHead(letter, headH, W - 16, { write, cardMax: 120 });
  const n = task === 'place' ? 4 : 6;
  const items = task === 'place' ? placeItems(letter, n, px, 32, rng, ctx) : huntItems(letter, n, hitsFor(n, rng, task === 'write'), px, rng, ctx, task === 'write' ? 44 : 0);
  return `<div class="sv-band" data-dk-box data-sv-letter="${esc(letter)}" data-sv-task="${task}" style="gap:${GAP}px"><div>${head}</div><div style="display:flex;justify-content:space-between;width:${W - 16}px">${items}</div></div>`;
}
/** how many of n ring pictures are hits on this copy: never the same count on every copy, never all or none */
function hitsFor(n, rng, write = false) {
  if (n >= 6) return write ? rng.int(2, 3) : rng.int(3, 4);
  return rng.int(2, 3);
}
/** the ring or write items of a letter's hunt (pictures, and a box under each for 'write') */
function huntItems(letter, n, nHits, px, rng, ctx, box) {
  const H = B.HUNT[letter];
  // (live fix round 6, REVIEW-6: never a picture a child names otherwise standing unnamed — the round orange, «apelsin»,
  // which a child calls mandarin or clementin; filtered AFTER the shuffle, so a page that drew none keeps its draw)
  let hits = rng.shuffle(H.pool.filter((w) => !ctx.used.has(w))).filter((w) => !askRefusedSv(w)).slice(0, nHits);
  // (live fix round 8, 2026-12-01: a hunt the refusals left short — REVIEW-10 refused the ship-like boat, «båt», the å and b hunts'
  // word — draws the rest from the letter's RESERVE: words read and passed in the letter role (data/literacy/sv-a.js HUNT.reserve).
  // Drawn only on that path, so a page that drew enough keeps its draw byte for byte)
  if (hits.length < nHits && Array.isArray(H.reserve)) {
    hits = hits.concat(rng.shuffle(H.reserve.filter((w) => !ctx.used.has(w) && !hits.includes(w))).filter((w) => !askRefusedSv(w))).slice(0, nHits);
  }
  hits.forEach((w) => take(ctx, w));
  const foils = rng.shuffle(B.FOILS.filter((w) => !ctx.used.has(w) && foilOk(w, letter, ctx.letters))).slice(0, n - hits.length);
  foils.forEach((w) => take(ctx, w));
  if (hits.length < nHits || foils.length < n - nHits) throw new Error(`bokstavsblad-sv: the ${letter} hunt has ${hits.length} hits and ${foils.length} foils (refuse)`);
  const cards = rng.shuffle(hits.map((w) => ({ w, hit: 1 })).concat(foils.map((w) => ({ w, hit: 0 }))));
  ctx.names.push([letter, cards.map((c) => c.w)]);
  return cards.map((c, i) => {
    const p = cell(pic(c.w, px - 8), px, px);
    const wb = box ? `<span class="sv-box" data-dk-box data-sv-writebox="1" style="width:${box}px;height:${box}px"></span>` : '';
    return `<div class="sv-col" data-sv-hunt="${esc(letter)}" data-sv-mode="${H.mode}" data-sv-word="${esc(c.w)}" data-sv-hit="${c.hit}" data-sv-slot="${i}" style="gap:4px">${p}${wb}</div>`;
  }).join('');
}
/** the position items of a letter: picture and the strip of three cells (the start, the middle, the end) */
function placeItems(letter, n, px, cw, rng, ctx) {
  const pool = rng.shuffle(B.POSITION[letter].filter((w) => !ctx.used.has(w) && B.PICS[w] && placeOf(w, letter))).filter((w) => !askRefusedSv(w));
  const out = [];
  // one of each place first (when the bank has it), then the rest: never every word with its sound in one place
  for (const where of rng.shuffle(['först', 'mitten', 'sist'])) { const w = pool.find((x) => placeOf(x, letter) === where && !out.includes(x)); if (w && out.length < n) out.push(w); }
  for (const w of pool) { if (out.length >= n) break; if (!out.includes(w)) out.push(w); }
  if (out.length < n) throw new Error(`bokstavsblad-sv: only ${out.length} position words for ${letter}`);
  const items = rng.shuffle(out);
  items.forEach((w) => take(ctx, w));
  ctx.names.push([letter, items]);
  return items.map((w) => {
    const where = placeOf(w, letter);
    const cells = ['först', 'mitten', 'sist'].map((p, j) => `<rect data-sv-answer="${p === where ? 'right' : 'no'}" data-sv-place="${p}" x="${f1(1.25 + j * cw)}" y="1.25" width="${cw}" height="${cw}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.5"/>`).join('');
    const strip = `<div data-dk-box data-sv-strip="1" style="line-height:0">${svgWrap(3 * cw + 2.5, cw + 2.5, cells)}</div>`;
    return `<div class="sv-col" data-sv-one="place ${esc(letter)} ${esc(w)}" data-sv-placeword="${esc(w)}" data-sv-where="${where}" style="gap:5px">${cell(pic(w, px - 8), px, px)}${strip}</div>`;
  }).join('');
}

/** the word task under the letter bands, per type and level (built FIRST, so its words are kept from the hunts) */
function bottomTask(id, level) {
  return ({
    'K-730': [null, null, null],
    'K-731': [null, null, 'syll'],
    'K-733': [null, null, 'read3'],
    'G1-710': [null, 'readdraw', 'dict'],
    'G1-711': ['build1', 'build0', 'change'],
    'G1-714': [null, 'match', 'build0'],
    'G1-716': [null, 'sort', 'build0'],
    'G1-719': [null, 'match', 'build0+sort'],
    'G1-720': ['build1', 'build0', 'change'],
    'G1-724': [null, 'sort', 'build0'],
    'G1-725': ['build1', 'build0', 'sort'],
  })[id][level - 1];
}
/**
 * The words of a build row: at most n, their sound boxes side by side within the page, and never a word the letter
 * hunts of the page need (a hunt keeps as many of its pool words as its hits can ask for).
 */
function pickBuild(list, n, box, ctx, rng, must = []) {
  let best = [];
  // a few draws: the first that seats at least four words (long words take the room of two short ones)
  for (let t = 0; t < 30 && best.length < Math.min(4, n); t++) {
    const keep = {};
    for (const L of ctx.letters) keep[L] = huntLeft(L, ctx) - 4;
    const out = [];
    let width = 0;
    const firsts = must.filter((x) => B.PICS[x] && !ctx.used.has(x));
    for (const w of firsts.concat(rng.shuffle(list.filter((x) => B.PICS[x] && !ctx.used.has(x) && !firsts.includes(x))))) {
      if (out.length >= n) break;
      if ((LOOK_ALIKE[w] || []).some((x) => out.includes(x))) continue;
      const owners = ctx.letters.filter((L) => huntOwns(L, w));
      if (owners.some((L) => keep[L] <= 0)) continue;
      const ww = Math.max(76, soundsOf(w).length * box) + (out.length ? 18 : 0);
      if (width + ww > W - 10) continue;
      owners.forEach((L) => keep[L]--);
      out.push(w); width += ww;
    }
    if (out.length > best.length && must.every((x) => out.includes(x))) best = out;
  }
  if (best.length < Math.min(4, n)) throw new Error('bokstavsblad-sv: only ' + best.length + ' build words');
  best.forEach((w) => take(ctx, w));
  return rng.shuffle(best);
}
/** the bottom zone: { html, h, teach, read, write } */
function bottomZone(id, kind, ctx, rng) {
  const cfg = B.SHEETS[id];
  const out = { html: '', h: 0, teach: [], read: [], write: [] };
  if (!kind) return out;
  if (kind === 'syll') {
    const sylls = rng.shuffle(cfg.syll).slice(0, 5);
    out.html = syllZone(sylls); out.h = 64 + 6 + 18; out.read = sylls;
  } else if (kind === 'read3' || kind === 'match') {
    const n = kind === 'read3' ? 3 : 4;
    const words = rng.shuffle((cfg.read3 || cfg.read).filter((w) => B.PICS[w])).slice(0, n);
    words.forEach((w) => take(ctx, w));
    out.html = matchZone(words, rng, ctx, { px: 60, capH: 26 }); out.h = n * 66 + (n - 1) * 6; out.read = words;
  } else if (kind === 'build1' || kind === 'build0') {
    // buildPick: one word of each group on every copy (G1-720: an h word and a d word), the rest drawn from the list
    const must = (cfg.buildMust || []).concat((cfg.buildPick || []).map((g) => rng.pick(g)));
    const words = pickBuild(cfg.build || cfg.read, 5, 38, ctx, rng, must);
    out.html = buildZone(words, 76, kind === 'build1' ? 1 : 0, ctx, { box: 38 }); out.h = 76 + 6 + 38; out.write = words;
    // (live fix round 6, REVIEW-6: the write-row pictures, named for the teacher — the empty frame «ram», the llama «lama»)
    out.teach.push({ b: 'Skriv-raden:', t: words.join(', ') + '.', off: true });
  } else if (kind === 'change') {
    const pairs = [];
    for (const p of rng.shuffle(cfg.change)) if (pairs.length < 3 && !pairs.some((q) => q.includes(p[0]) || q.includes(p[1]))) pairs.push(p);
    for (const [a, b] of pairs) { take(ctx, a); take(ctx, b); }
    const z = changeZone(pairs, { used: new Set() }, { box: 40 });
    out.html = z.html; out.h = 3 * 62 + 2 * 8; out.read = pairs.map((p) => p[0]); out.write = pairs.map((p) => p[1]);
    if (z.lines.length) out.teach.push({ b: 'Säg orden:', t: z.lines.join('. ') + '.', off: true });
  } else if (kind === 'sort') {
    // a sort of three vowels (u, o, å): six pictures, two per vowel, in two rows of three (the framed chips keep their size)
    const three = cfg.sort.opts.length === 3;
    const html = sortZone(cfg.sort, 6, three ? 72 : 80, rng, ctx, three ? 3 : 0);
    out.html = html; out.h = three ? 2 * (72 + 6 + 46) + 10 : 80 + 6 + 46;
  } else if (kind === 'build0+sort') {
    const words = pickBuild(cfg.read, 4, 36, ctx, rng);
    out.html = buildZone(words, 66, 0, ctx, { box: 36 }) + sortZone(cfg.sort, 4, 66, rng, ctx);
    out.h = (66 + 6 + 36) + GAP + (66 + 6 + 46); out.write = words;
    out.teach.push({ b: 'Skriv-raden:', t: words.join(', ') + '.', off: true });   // (round 6, REVIEW-6)
  } else if (kind === 'readdraw') {
    out.html = readDrawZone(cfg.drawRead, 150); out.h = 150; out.read = cfg.drawRead.slice();
  } else if (kind === 'dict') {
    const words = rng.shuffle(cfg.dict).slice(0, 4);
    out.html = dictZone(words, 44); out.h = 2 * 44 + 10; out.write = words;
    out.teach.push({ b: 'Säg orden ett i taget:', t: words.map((w, k) => `${k + 1} ${w}`).join(', ') + '. Barnen skriver ett ljud i varje ruta.' + (words.includes('Ola') ? ' Ola är ett namn: säg att det börjar med stor bokstav.' : ''), off: true });
  }
  return out;
}

/**
 * One page: the bottom zone first (its words are kept from the hunts), then the letter bands sized so the page fills
 * its body, then the teacher's part (the pictures' names, the words the teacher says).
 */
function buildSheet(id, level, rng) {
  const cfg = B.SHEETS[id];
  const letters = cfg.letters;
  if (letters.length === 5) return buildRare(id, level, rng);
  const F = cfg.grade === 'F';
  const write = !F;
  const ctx = { used: new Set(), letters, names: [] };
  const bottom = bottomZone(id, bottomTask(id, level), ctx, rng);
  const task = F ? (level === 1 ? 'ring' : level === 2 ? 'place' : 'write') : 'ring';
  const nPics = letters.length * (task === 'place' ? 4 : 6) + (bottom.html.includes('data-sv-zone="sort"') ? 6 : 0);
  // åk 1 (2026-11-30, BRIEF-4 item 1): the picture names, listed under their letter, go to the teacher's page — a child who
  // reads would see which pictures start with the letter without listening; the strip keeps its other lines and the
  // pointer to the teacher's page (sv-a-kit splitTeach), and the bands take the room the names left
  const stripLines = F ? null : bottom.teach.filter((l) => !l.off);
  const tH = F ? teacherH(14 + nPics * 10 + bottom.teach.reduce((a, l) => a + l.b.length + l.t.length + 2, 0)) + (bottom.teach.length ? 19 : 0)
    : teacherH(72 + stripLines.reduce((a, l) => a + l.b.length + l.t.length + 2, 0)) + 19 * stripLines.length;
  const zonesN = letters.length + (bottom.html ? 1 : 0) + 1;
  const room = TARGET - bottom.h - tH - GAP * (zonesN - 1);
  const bands = [];
  if (letters.length === 2) {
    const hh = Math.floor(room / 2);
    for (const L of letters) bands.push(halfBand(L, task, hh, write, ctx, rng));
  } else {
    const bh = Math.max(96, Math.min(190, Math.floor(room / letters.length) - PAD));
    for (const L of letters) bands.push(rowBand(L, task, bh, write, ctx, rng));
  }
  const parts = ctx.names.filter(([L]) => L !== 'sort').map(([L, ws]) => `${L.toUpperCase()}: ${ws.join(', ')}`);
  const sortPart = ctx.names.filter(([L]) => L === 'sort').map(([, ws]) => `sortera: ${ws.join(', ')}`);
  // (live fix round 6, REVIEW-6: on the teacher's page the names say how to use them — named together before the child starts)
  const picsHead = F ? 'Bilderna:' : task === 'ring' ? 'Bilderna (gå igenom namnen tillsammans innan barnen ringar in):' : 'Bilderna (gå igenom namnen tillsammans innan barnen börjar):';
  const teach = [{ b: picsHead, t: parts.concat(sortPart).join(' · '), ...(F ? {} : { off: true }) }].concat(bottom.teach);
  const sp = K.splitTeach(teach);
  const html = bands.join('') + bottom.html + teacher(sp.strip);
  return { html, off: sp.off, meta: { letters, task, bottom: bottomTask(id, level), read: bottom.read, write: bottom.write, words: [...ctx.used] } };
}

/* ================================================================ G1-727 the rare letters */
function buildRare(id, level, rng) {
  const L = ['c', 'x', 'z', 'w', 'q'];
  const ctx = { used: new Set(), letters: L, names: [] };
  const meta = { letters: L, task: 'rare', read: [], write: [], words: [] };
  // the thing of each letter: a picture (c, x, z) or a name sign (w, q: no Swedish thing word to picture)
  const things = L.map((c) => { const r = B.RARE[c]; if (r.pics) { const w = rng.pick(r.pics); take(ctx, w); return { c, w, pic: true }; } return { c, w: rng.pick(r.sign), pic: false }; });
  // a name sign: as big as its row allows, never wider than its column (a long name such as Sandqvist gets smaller letters)
  const sign = (t, h, maxW = 156) => { let capH = Math.max(20, Math.round(h * 0.36)); let r = readWord(t.w, { capH, kind: 'sign' }); if (r.w + 24 > maxW) { capH = Math.floor(capH * (maxW - 24) / r.w); r = readWord(t.w, { capH, kind: 'sign' }); } return cell(r.html, Math.ceil(r.w + 24), h, `data-sv-thing="${esc(t.w)}" data-sv-signbox="1"`, 'sv-cell sv-white', `border:3px solid ${T.teal};border-radius:6px`); };
  const thingHtml = (t, px) => (t.pic ? cell(pic(t.w, px - 8), px, px, `data-sv-thing="${esc(t.w)}"`) : sign(t, Math.round(px * 0.7)));
  const zones = [];
  let bodyH;
  if (level === 1) {
    // trace; then a line from each letter to its picture or sign (the things in another order, beside the letters)
    let order;
    for (let k = 0; k < 40; k++) { order = rng.shuffle(things.slice()); if (order.filter((t, i) => t === things[i]).length <= 1) break; }
    const bh = 112;
    const left = things.map((t) => `<div class="sv-band" data-dk-box data-sv-letter="${t.c}" data-sv-rareletter="${t.c}" style="flex-direction:row;align-items:center;gap:8px;height:${bh + 12}px;width:420px">${letterHead(t.c, bh, 372, { write: true })}${dotSvg()}</div>`).join('');
    const right = order.map((t) => `<div class="sv-row" data-sv-rarething="${t.c}" style="gap:10px;height:${bh + 12}px;width:190px;justify-content:flex-start">${dotSvg()}${thingHtml(t, 84)}</div>`).join('');
    zones.push(`<div data-sv-zone="rare" style="display:flex;justify-content:space-between;width:${W}px"><div style="display:flex;flex-direction:column;gap:6px">${left}</div><div style="display:flex;flex-direction:column;gap:6px">${right}</div></div>`);
  } else {
    const bh = level === 2 ? 72 : 58;
    const boxes = things.map((t) => `<div class="sv-band" data-dk-box data-sv-letter="${t.c}" style="flex-direction:row;align-items:center;justify-content:space-between;gap:12px">${letterHead(t.c, bh, 470, { write: true })}<div style="display:flex;justify-content:center;width:160px">${thingHtml(t, bh)}</div></div>`);
    zones.push(`<div data-sv-zone="rare" style="display:flex;flex-direction:column;gap:6px;width:${W}px">${boxes.join('')}</div>`);
    if (level === 2) {
      // which sound does the underlined rare letter say: s or ks (three of each)
      const sWords = rng.shuffle(B.RARE.ring.filter((x) => x[2] === 's')).slice(0, 3), ksWords = rng.shuffle(B.RARE.ring.filter((x) => x[2] === 'ks')).slice(0, 3);
      const items = rng.shuffle(sWords.concat(ksWords));
      const html = items.map(([w, c, snd]) => {
        const at = w.toLowerCase().indexOf(c);
        const r = readWord(w, { capH: 26, underlineAt: at });
        return `<div class="sv-col" data-sv-one="sound ${esc(w)}" data-sv-ringword="${esc(w)}" data-sv-ringletter="${c}" data-sv-ringsound="${snd}" style="gap:6px">${r.html}<div class="sv-row" style="gap:6px">${['s', 'ks'].map((o) => chip(o, 34, `data-sv-answer="${o === snd ? 'right' : 'no'}"`)).join('')}</div></div>`;
      }).join('');
      zones.push(`<div data-sv-zone="ringletter" class="sv-band" data-dk-box style="display:grid;grid-template-columns:repeat(3, 1fr);row-gap:12px;justify-items:center">${html}</div>`);
      meta.read.push(...items.map((x) => x[0]));
    } else {
      // collect: the rare letters in the class's names and on signs; write the words found
      const rowsHtml = L.map((c) => `<div class="sv-row" data-sv-collect="${c}" style="gap:10px">${cell(readWord(c.toUpperCase() + c, { capH: 22, kind: 'letters' }).html, 74, 44, '', 'sv-cell')}<div data-dk-box data-dk-writerow="1" style="line-height:0">${K.writeLine(W - 100, 44, 27)}</div></div>`).join('');
      zones.push(`<div data-sv-zone="collect" style="display:flex;flex-direction:column;gap:6px;width:${W}px">${rowsHtml}</div>`);
    }
  }
  meta.signs = things.filter((t) => !t.pic).map((t) => t.w);
  // level 1 joins each letter to its thing: the names under their letters are the answers (BRIEF-4 item 1) — the teacher's page
  const teach = [{ b: 'Bilderna:', t: things.map((t) => `${t.c.toUpperCase()}: ${t.w}${t.pic ? '' : ' (en namnskylt)'}`).join(' · '), ...(level === 1 ? { off: true } : {}) }];
  if (level === 2) teach.push({ b: 'Ljuden:', t: 'c låter s före e, i och y (cykla), x låter ks (sax), z låter s (zebra).' });
  if (level === 3) teach.push({ b: 'Klassen letar', t: 'i barnens namn, på skyltar och i böcker. Barnen skriver av orden de hittar, ett ord på varje rad.' });
  const sp = K.splitTeach(teach);
  zones.push(teacher(sp.strip));
  meta.words = [...ctx.used].concat(things.map((t) => t.w));
  return { html: zones.join(''), meta, off: sp.off };
}

/* ================================================================ the type */
function makeBokstavType({ id, slug, i18n, exerciseType = 'letter-of-the-week' }) {
  const cfg = B.SHEETS[id];
  if (!cfg) throw new Error('bokstavsblad-sv: no sheet ' + id);
  const F = cfg.grade === 'F';
  return {
    id, slug, gradeBand: F ? 'K' : 'G1', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['sv'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    svStage: cfg.stage,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'sv') throw new Error(`${id}: printed in Swedish only (no ${locale} page; the type teaches a Swedish letter lesson)`);
      const level = Number(lv) || 2;
      const { html, meta, off } = buildSheet(id, level, ctx.rng);
      // the page's tasks in page order: every picture and name sign it shows (a level set tells its copies apart by them)
      const tasks = [...html.matchAll(/data-sv-(?:pic|thing)="([^"]*)"/g)].map((m) => m[1]);
      return {
        bodyHtml: `<style>${DK.CSS}${K.CSS}</style><div class="dk-root" data-ws-content data-dk="sv-a" data-sv-type="${id}" data-sv-grade="${F ? 'F' : '1'}" data-sv-stage="${cfg.stage}" data-sv-level="${level}" style="justify-content:space-between;gap:8px">${html}</div>`,
        ...(off && off.length ? { extraPages: [K.teacherPage(off)] } : {}),   // dictation words: the teacher's page
        meta: { mode: 'bokstavsblad', ...meta, tasks },
      };
    },
    levelSetWords(meta) { return [].concat(meta.read || [], meta.write || [], meta.words || [], meta.tasks || []).map(String); },
    async verify(page) { return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(K.svVerifyInPage)); },
  };
}

module.exports = { LOOK_ALIKE, take, makeBokstavType, buildSheet, soundsOf, placeOf, isHit, foilOk, letterHead, matchZone, buildZone, changeZone, sortZone, dictZone, dotSvg, arrow };
