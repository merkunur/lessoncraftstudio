/**
 * sv-a-kit.js — the drawing kit of Batch SV-A (Daily Teaching System Stage F-3, 2026-11-29), shared by the two
 * factories bokstavsblad-sv.js (the letter pages) and lasa-sv.js (the sound, hjärteord and reading pages).
 *
 *   textSvg / readWord   a word or a sentence drawn as SOLID school-print strokes (data/tracing/letter-strokes.js: the
 *                        single-storey a and g the child writes), never in a font; optional läsbågar (an arc under
 *                        each group of words read together, the groups given with "|")
 *   soundBoxes           ljudrutor: one box per sound, empty or with its letter, with a heart over the part of a
 *                        hjärteord that is learned by heart, and the gliding arrow under the boxes (ljuda ihop)
 *   pic                  a library colour picture of a word of the bank (data/literacy/sv-a.js PICS)
 *   teacher              the teacher's part: text at 15 px (11 pt) in a strip at the foot of the page
 *   svVerifyInPage       the page check (run in the rendered page): pictures loaded and big enough, no picture twice,
 *                        sound boxes as many as the stamped sounds and big enough for a hand, every closed group with
 *                        one right answer, the teacher's text at 11-12 pt and under the child's part, every arc under
 *                        its words
 * Every word printed for the child is stamped data-sv-read / data-sv-write / data-sv-sentence (the word as data
 * holds it), so the gate re-checks the printed words against the scope and against the bank.
 *
 * Nothing here reads a picture or the cache while the module loads (pictures resolve at build time).
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const letterStrokes = require('../../data/tracing/letter-strokes.js');
const { strokeLetterLane, strokeWordLane, writingRow } = require('../../primitives/trace-path.js');
const B = require('../../data/literacy/sv-a.js');

const T = TOK.color;
const W = 675;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const src = (p) => { const i = p.indexOf('/'); return require('../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };

/* ================================================================ CSS */
const CSS = `
.sv-cell{box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:${T.cream};border:2px solid #F0E4CB;border-radius:12px;position:relative;flex-shrink:0}
.sv-white{background:#FFFFFF}
.sv-row{display:flex;align-items:center;gap:8px}
.sv-col{display:flex;flex-direction:column;align-items:center;gap:6px}
.sv-chip{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;background:#FFFFFF;border:2px solid ${T.grid};border-radius:10px;line-height:0;flex-shrink:0}
.sv-tick{box-sizing:border-box;display:block;border:2.5px solid ${T.ink};border-radius:50%;background:#FFFFFF;flex-shrink:0}
.sv-box{box-sizing:border-box;display:block;border:2.5px solid ${T.ink};border-radius:6px;background:#FFFFFF;flex-shrink:0}
.sv-teach{box-sizing:border-box;width:${W}px;border-top:2px dashed ${T.grid};padding-top:6px;font-family:'Nunito',sans-serif;font-weight:600;font-size:15px;line-height:19px;color:${T.ink};flex-shrink:0}
.sv-teach b{font-weight:800;color:${T.teal}}
.sv-head{display:block;font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:21px;color:${T.teal};white-space:nowrap}
.sv-draw{box-sizing:border-box;display:block;background:#FFFFFF;border:2.5px dashed ${T.coral};border-radius:12px;flex-shrink:0}
.sv-band{box-sizing:border-box;width:${W}px;background:${T.cream};border:2px solid #F0E4CB;border-radius:14px;padding:6px 8px;display:flex;flex-direction:column;gap:6px;flex-shrink:0}
`;

/* ================================================================ words in school print, with läsbågar */
const UNIT = { asc: 14, cap: 16, x: 44, base: 84, desc: 96 };
/** the space between two words: the gap between their ink, in glyph units (an x-height and a little more) */
const WORD_GAP = 46;
const _ink = new Map();
function inkX(it) {
  if (_ink.has(it.ch)) return _ink.get(it.ch);
  let x0 = Infinity, x1 = -Infinity;
  for (const s of it.strokes) { const nums = s.d.match(/-?[\d.]+/g).map(Number); for (let i = 0; i + 1 < nums.length; i += 2) { x0 = Math.min(x0, nums[i]); x1 = Math.max(x1, nums[i]); } }
  if (!isFinite(x0)) { x0 = 0; x1 = 0; }
  _ink.set(it.ch, [x0, x1]);
  return [x0, x1];
}
/**
 * A word or a sentence drawn as solid strokes. `text` may carry "|" between the groups of words read together
 * (läsbågar: o.arcs draws an arc under each group). o.capH: the cap height in px; o.color (or o.colorAt(i, ch));
 * o.underline: indexes of words to underline (a key, never printed: only stamped). Returns { svg, w, h, groups }.
 */
function textSvg(text, o = {}) {
  const capH = o.capH || 24, color = o.color || T.ink;
  const s = capH / (UNIT.base - UNIT.cap);
  const groups = String(text).split('|').map((g) => g.trim()).filter(Boolean);
  const line = groups.join(' ');
  const groupOf = [];
  groups.forEach((g, gi) => { if (gi) groupOf.push(null); for (const ch of g) groupOf.push(ch === ' ' ? null : gi); });
  // the words are laid out one by one, with a clear space between them (a first reader's word space: the gap between
  // the ink of two words is WORD_GAP units, whatever their letters; a letter's hook never tucks under a space)
  const g = { items: [] };
  let pen = 0, prevRight = null;
  for (const word of line.split(' ')) {
    if (g.items.length) g.items.push({ ch: ' ', strokes: [], x: pen });
    const wg = letterStrokes.textGlyphs(word);
    let left = Infinity, right = -Infinity;
    wg.items.forEach((it) => { const [a, b] = inkX(it); left = Math.min(left, it.x + a); right = Math.max(right, it.x + b); });
    const shift = prevRight === null ? 0 : prevRight + WORD_GAP - left;
    wg.items.forEach((it) => g.items.push({ ch: it.ch, strokes: it.strokes, x: it.x + shift }));
    prevRight = right + shift; pen = prevRight;
  }
  const top = UNIT.asc - 4, bottom = o.arcs ? 118 : UNIT.desc + 4;
  const H = (bottom - top) * s;
  let x0all = Infinity, x1all = -Infinity;
  g.items.forEach((it) => { if (it.ch === ' ') return; const [a, b] = inkX(it); x0all = Math.min(x0all, it.x + a); x1all = Math.max(x1all, it.x + b); });
  const pad = 4 / s, ox = -x0all + pad;
  const Wd = (x1all - x0all + 2 * pad) * s;
  const sw = (o.strokeW || 3.2) / s;
  let body = '';
  g.items.forEach((it, i) => {
    if (it.ch === ' ') return;
    const c = o.colorAt ? (o.colorAt(i, it.ch) || color) : color;
    body += `<g transform="translate(${f1(it.x + ox)} 0)">` + it.strokes.map((st) => `<path d="${st.d}" fill="none" stroke="${c}" stroke-width="${f1(sw)}" stroke-linecap="round" stroke-linejoin="round"/>`).join('') + '</g>';
  });
  let arcs = '';
  if (o.arcs) {
    const span = new Map();
    g.items.forEach((it, i) => { const gi = groupOf[i]; if (gi === null || gi === undefined || /[.,!?]/.test(it.ch)) return; const [a, b] = inkX(it); const r = span.get(gi) || [Infinity, -Infinity]; span.set(gi, [Math.min(r[0], it.x + a), Math.max(r[1], it.x + b)]); });
    for (const [gi, [a, b]] of span) {
      const xa = a + ox + 2, xb = b + ox - 2, mid = (xa + xb) / 2;
      arcs += `<path data-sv-arc="${gi}" d="M ${f1(xa)} 103 Q ${f1(mid)} 122 ${f1(xb)} 103" fill="none" stroke="${T.coral}" stroke-width="${f1(2.6 / s)}" stroke-linecap="round"/>`;
    }
  }
  // a line under one letter (o.underlineAt: its index in the text): the letter a question asks about
  let under = '';
  if (o.underlineAt !== undefined && o.underlineAt >= 0) {
    const it = g.items[o.underlineAt];
    if (it) { const [a, b] = inkX(it); under = `<path data-sv-under="${o.underlineAt}" d="M ${f1(it.x + a + ox - 2)} 96 L ${f1(it.x + b + ox + 2)} 96" fill="none" stroke="${T.ink}" stroke-width="${f1(3 / s)}" stroke-linecap="round"/>`; }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(Wd)}" height="${f1(H)}" viewBox="0 ${f1(top)} ${f1(Wd / s)} ${f1(H / s)}" style="display:block;overflow:visible">${body}${arcs}${under}</svg>`;
  return { svg, w: Wd, h: H, groups };
}
/** a printed word or sentence to READ (kind 'read' | 'sentence' | 'write'), in a marked box */
function readWord(text, o = {}) {
  const t = textSvg(text, o);
  const plainText = String(text).replace(/\s*\|\s*/g, ' ');
  const kind = o.kind || 'read';
  return { html: `<div data-dk-box data-sv-${kind}="${esc(plainText)}"${o.arcs ? ` data-sv-groups="${t.groups.length}"` : ''}${o.attrs ? ' ' + o.attrs : ''} style="line-height:0;flex-shrink:0">${t.svg}</div>`, w: t.w, h: t.h };
}
/** the largest capH (from hi down to lo) at which a text fits a width; null when none does */
function fitText(text, width, hi, lo, o = {}) {
  for (let c = hi; c >= lo; c--) { const t = textSvg(text, { ...o, capH: c }); if (t.w <= width) return c; }
  return null;
}

/* ================================================================ pictures */
function picPath(word) {
  const p = B.PICS[word];
  if (!p) throw new Error(`sv-a: no picture for "${word}"`);
  return p;
}
/** a library picture of a bank word in a px box */
function pic(word, px, attrs = '') {
  return `<img class="ws-icon" data-sv-pic="${esc(word)}"${attrs ? ' ' + attrs : ''} src="${src(picPath(word))}" alt="" style="width:${px}px;height:${px}px;display:block;object-fit:contain">`;
}
const cell = (inner, w, h, attrs = '', cls = 'sv-cell sv-white', style = '') => `<div class="${cls}" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${typeof w === 'number' ? w + 'px' : w};height:${typeof h === 'number' ? h + 'px' : h};${style}">${inner}</div>`;
const row = (inner, gap = 8, extra = '') => `<div class="sv-row" style="gap:${gap}px;${extra}">${inner}</div>`;
const col = (inner, gap = 6, extra = '') => `<div class="sv-col" style="gap:${gap}px;${extra}">${inner}</div>`;
/** a ring to tick (a reading tick, a choice) */
const tick = (px = 24, attrs = '') => `<span class="sv-tick" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${px}px;height:${px}px"></span>`;
/** a chip with a letter or a letter group drawn in strokes; the child rings the right one */
function chip(t, h, attrs = '') {
  const capH = Math.round(h * 0.42);
  const ts = textSvg(t, { capH, color: T.teal });
  const w = Math.max(h, Math.ceil(ts.w + 14));
  return `<span class="sv-chip" data-dk-box data-sv-chip="${esc(t)}"${attrs ? ' ' + attrs : ''} style="width:${w}px;height:${h}px">${ts.svg}</span>`;
}
const head = (t, attrs = '') => `<span class="sv-head" data-dk-box${attrs ? ' ' + attrs : ''}>${esc(t)}</span>`;
const drawBox = (w, h, attrs = '') => `<div class="sv-draw" data-dk-box data-sv-draw="1"${attrs ? ' ' + attrs : ''} style="width:${w}px;height:${h}px"></div>`;
const svgWrap = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" style="display:block;overflow:visible"${attrs ? ' ' + attrs : ''}>${body}</svg>`;

/* ================================================================ the teacher's part */
/** lines: [{ b: 'Bold lead', t: 'text' }] or strings. Printed at 15 px (11 pt) under the child's part. */
function teacher(lines, attrs = '') {
  const html = lines.map((l) => (typeof l === 'string' ? esc(l) : `<b>${esc(l.b)}</b> ${esc(l.t)}`)).join('<br>');
  return `<div class="sv-teach" data-dk-box data-sv-teacher="1"${attrs ? ' ' + attrs : ''}>${html}</div>`;
}

/**
 * The strip lines that stay on the child's page, and the ones for the teacher's page (`off: true`: dictation words, answers,
 * a read-aloud text the child of a reader's page must listen to — 2026-11-30 native review, livefix BRIEF-3 item 8).
 */
function splitTeach(lines) {
  const L = lines || [];
  const strip = L.filter((l) => !(l && l.off)), off = L.filter((l) => l && l.off);
  // the strip says the teacher's page is there (and keeps the child's page as full as it was)
  // (2026-11-30, BRIEF-4 item 2: the page is headed «Till läraren»; a teacher prints the whole PDF and hands out the child's page)
  if (off.length) strip.push({ b: 'Nästa sida, Till läraren,', t: 'är bara för dig. Dela inte ut den till barnen.' });
  return { strip, off };
}
/** the teacher's page: a page of its own after the child's (the same PDF, printed separately), the lines at 12 pt */
function teacherPage(lines) {
  const body = lines.map((l) => `<div data-sv-tpage-line="1" style="font-family:'Nunito',sans-serif;font-weight:700;font-size:16px;line-height:24px;color:#4E483F">` +
    (typeof l === 'string' ? esc(l) : `<b style="color:#146B5E">${esc(l.b)}</b> ${esc(l.t)}`) + '</div>').join('');
  return { title: 'Till läraren', bodyHtml: `<div data-sv-tpage="1" style="display:flex;flex-direction:column;gap:12px;width:${W}px;padding-top:6px">${body}</div>` };
}

/* ================================================================ sound boxes (ljudrutor) */
/**
 * One box per sound. o.letters: the letters to print in the boxes (an array as long as the sounds; '' = empty);
 * o.hearts: indexes of boxes with a heart over them (the part of a hjärteord learned by heart);
 * o.glide: the arrow under the boxes, from the first box to the last (ljuda ihop: the finger glides);
 * o.box: the box size (px). Stamped data-sv-sounds (the count) and data-sv-word (the word, a key, never printed).
 */
function soundBoxes(sounds, o = {}) {
  const box = o.box || 44, gap = o.gap == null ? 0 : o.gap, n = sounds.length;
  const heartH = o.hearts && o.hearts.length ? Math.round(box * 0.5) : 0, glideH = o.glide ? 22 : 0;
  const Wd = n * box + (n - 1) * gap, H = heartH + box + glideH;
  let body = '';
  sounds.forEach((snd, i) => {
    const x = i * (box + gap), y = heartH;
    const wide = [...String(snd)].length > 1;
    body += `<rect data-sv-soundbox="${i}" x="${f1(x + 1.2)}" y="${f1(y + 1.2)}" width="${f1(box - 2.4)}" height="${f1(box - 2.4)}" rx="5" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.4"/>`;
    const L = o.letters && o.letters[i];
    if (L) {
      const capH = Math.round(box * (wide ? 0.34 : 0.42));
      const g = letterStrokes.textGlyphs(L);
      const s = capH / (UNIT.base - UNIT.cap);
      let a = Infinity, b = -Infinity; g.items.forEach((it) => { const [p, q] = inkX(it); a = Math.min(a, it.x + p); b = Math.max(b, it.x + q); });
      const inkW = (b - a) * s, tx = x + (box - inkW) / 2 - a * s, ty = y + box * 0.5 - ((UNIT.base + UNIT.x) / 2) * s + (L === L.toUpperCase() && L !== L.toLowerCase() ? (UNIT.x - UNIT.cap) * s * 0.35 : 0);
      body += `<g data-sv-boxletter="${esc(L)}" transform="translate(${f1(tx)} ${f1(ty)}) scale(${f1(s * 1000) / 1000})">` + g.items.map((it) => `<g transform="translate(${f1(it.x)} 0)">` + it.strokes.map((st) => `<path d="${st.d}" fill="none" stroke="${o.color || T.ink}" stroke-width="${f1(3.4 / s)}" stroke-linecap="round" stroke-linejoin="round"/>`).join('') + '</g>').join('') + '</g>';
    }
  });
  if (o.hearts) for (const i of o.hearts) body += heartPath(i * (box + gap) + box / 2, heartH * 0.55, heartH * 0.9, `data-sv-heart="${i}"`);
  if (o.glide) {
    const y = heartH + box + 11, xa = box * 0.3, xb = Wd - box * 0.3;
    body += `<path data-sv-glide="1" d="M ${f1(xa)} ${y} L ${f1(xb - 2)} ${y}" fill="none" stroke="${T.coral}" stroke-width="3" stroke-linecap="round"/><path d="M ${f1(xb - 9)} ${y - 6} L ${f1(xb)} ${y} L ${f1(xb - 9)} ${y + 6}" fill="none" stroke="${T.coral}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    sounds.forEach((snd, i) => { body += `<circle cx="${f1(i * (box + gap) + box / 2)}" cy="${y}" r="3.2" fill="${T.coral}"/>`; });
  }
  return { html: `<div data-dk-box data-sv-sounds="${n}"${o.word ? ` data-sv-word="${esc(o.word)}"` : ''}${o.attrs ? ' ' + o.attrs : ''} style="line-height:0;flex-shrink:0">${svgWrap(Wd, H, body)}</div>`, w: Wd, h: H };
}
/** a small heart centred at (cx, cy) of size sz */
function heartPath(cx, cy, sz, attrs = '') {
  const s = sz / 20;
  const d = `M ${f1(cx)} ${f1(cy + 8 * s)} C ${f1(cx - 12 * s)} ${f1(cy - 1 * s)} ${f1(cx - 8 * s)} ${f1(cy - 10 * s)} ${f1(cx)} ${f1(cy - 4 * s)} C ${f1(cx + 8 * s)} ${f1(cy - 10 * s)} ${f1(cx + 12 * s)} ${f1(cy - 1 * s)} ${f1(cx)} ${f1(cy + 8 * s)} Z`;
  return `<path ${attrs} d="${d}" fill="${T.coral}" stroke="${T.coral}" stroke-width="1"/>`;
}
/** a small heart as its own svg (a key line or a heart over a part of a printed word) */
const heartSvg = (px) => svgWrap(px, px, heartPath(px / 2, px * 0.52, px * 0.9));

/* ================================================================ tracing and writing */
const letterLane = (o) => strokeLetterLane(o).svg;
const wordLane = (o) => strokeWordLane(o).svg;
const writeLine = (w, h, glyphH, xHeight = true) => writingRow({ w, h, glyphH, xHeight }).svg;

/* ================================================================ the page check */
function svVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk]');
  if (!R) return ['no sv-a root'];
  const K = R.dataset.svGrade === 'F';
  // pictures: loaded, at least the size a child names (a picture shrunk on level 3 must still read)
  const minPic = Number(R.dataset.svMinpic || (K ? 52 : 46));
  const seen = new Map();
  R.querySelectorAll('[data-sv-pic]').forEach((im) => {
    const w = im.getAttribute('data-sv-pic');
    const r = im.getBoundingClientRect();
    if (!im.complete || !im.naturalWidth) f.push('a picture did not load: ' + w);
    if (Math.min(r.width, r.height) < minPic - 0.5) f.push(`a picture ${Math.round(Math.min(r.width, r.height))} px (${w}; at least ${minPic})`);
    seen.set(w, (seen.get(w) || 0) + 1);
  });
  for (const [w, n] of seen) if (n > 1) f.push(`a picture twice on the page (${w})`);
  // sound boxes: as many boxes as the stamped sounds, each big enough for a hand
  const minBox = Number(R.dataset.svMinbox || (K ? 40 : 34));
  R.querySelectorAll('[data-sv-sounds]').forEach((b) => {
    const n = Number(b.dataset.svSounds), boxes = b.querySelectorAll('[data-sv-soundbox]');
    if (boxes.length !== n) f.push(`${boxes.length} sound boxes for ${n} sounds (${b.dataset.svWord || ''})`);
    boxes.forEach((x) => { const r = x.getBoundingClientRect(); if (Math.min(r.width, r.height) < minBox - 0.5) f.push(`a sound box ${Math.round(r.width)} px (at least ${minBox})`); });
  });
  // write boxes under pictures
  R.querySelectorAll('[data-sv-writebox]').forEach((x) => { const r = x.getBoundingClientRect(); if (Math.min(r.width, r.height) < minBox - 0.5) f.push(`a write box ${Math.round(r.width)}x${Math.round(r.height)} px (at least ${minBox})`); });
  // closed groups: exactly one right answer
  R.querySelectorAll('[data-sv-one]').forEach((g) => { const a = [...g.querySelectorAll('[data-sv-answer]')].map((e) => e.dataset.svAnswer); const n = a.filter((x) => x === 'right').length; if (n !== 1) f.push(`${g.dataset.svOne}: ${n} right answers (one)`); if (a.length < 2) f.push(`${g.dataset.svOne}: fewer than two choices`); });
  // the teacher's part: 11-12 pt (14.6-16 px), under everything the child does
  const tch = R.querySelectorAll('[data-sv-teacher]');
  tch.forEach((t) => {
    const fs = parseFloat(getComputedStyle(t).fontSize);
    if (fs < 14.6 || fs > 16.1) f.push(`the teacher's text is ${fs} px (11-12 pt)`);
    const tr = t.getBoundingClientRect();
    R.querySelectorAll('[data-sv-pic], [data-sv-read], [data-sv-sentence], [data-sv-sounds], [data-sv-draw], [data-sv-chip]').forEach((e) => { if (t.contains(e)) return; const r = e.getBoundingClientRect(); if (r.bottom > tr.top + 1) f.push('the teacher\'s part is not under the child\'s part'); });
  });
  // läsbågar: one arc per group, under the words it groups
  R.querySelectorAll('[data-sv-groups]').forEach((e) => { const n = Number(e.dataset.svGroups), a = e.querySelectorAll('[data-sv-arc]').length; if (a !== n) f.push(`${a} arcs for ${n} groups`); });
  // a draw box big enough to draw in
  R.querySelectorAll('[data-sv-draw]').forEach((d) => { const r = d.getBoundingClientRect(); if (r.width < 90 || r.height < 70) f.push(`a draw box ${Math.round(r.width)}x${Math.round(r.height)} px (at least 90 x 70)`); });
  // printed words: never smaller than a first reader's print (cap height in the svg: the box height)
  R.querySelectorAll('[data-sv-read], [data-sv-sentence]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.height < 20) f.push(`a printed word only ${Math.round(r.height)} px high: ${e.dataset.svRead || e.dataset.svSentence}`); });
  return f;
}

module.exports = { CSS, W, T, esc, f1, src, textSvg, readWord, fitText, pic, picPath, cell, row, col, tick, chip, head, drawBox, svgWrap, teacher, splitTeach, teacherPage, soundBoxes, heartPath, heartSvg, letterLane, wordLane, writeLine, svVerifyInPage, letterStrokes, UNIT };
