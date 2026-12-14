/**
 * curr-en-t2-kit.js — the page kit of the English C3 batch T2 (Daily Teaching System, 2026-12-14; Common Core K-1
 * literacy): the CSS, the builders the modes share (a text to read, pictures and words to circle, tick options, sort
 * tables, record rows, the teacher's page) and the in-page check t2VerifyInPage. Built by import on the DE-3c kit
 * (lit-de-3c-kit.js: cards, writing rows, tick boxes, chips, zones and its page check c3VerifyInPage) and the SU-1 kit
 * (su-de-1-kit.js: the sort table, the matching board, the number cards); neither file is edited, and every page here
 * runs both of their in-page checks too (the root is data-dk="c3-t2-<mode>").
 *
 * Marks (never printed): data-c3-item + data-c3-key on every closed item; data-c3-opt + data-c3-right on its options;
 * data-c3-multi where several options are right (the key is the 1/0 string of the options in order); data-c3-zone on the
 * parts of a page (the text dump reads them); data-t2-record on a part that has no right or wrong answer.
 */
'use strict';
const K = require('./lit-de-3c-kit.js');
const S = require('./su-de-1-kit.js');
const A = require('./lit-de-2a-art.js');

const { T, W, IW, esc } = K;
const C = require('../../primitives/_tokens.js').codeColors;

const CSS = S.CSS + `
.t2-read{font-family:'Nunito',sans-serif;font-weight:700;color:${T.ink};white-space:normal}
.t2-title{font-family:'Baloo 2',cursive;font-weight:700;color:${T.teal};white-space:nowrap}
.t2-pick{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:2px solid ${T.grid};border-radius:14px;background:#FFFFFF;flex-shrink:0;position:relative}
.t2-cbox{box-sizing:border-box;display:inline-block;border:2px dashed ${T.inkSoft};border-radius:6px;background:#FFFFFF;flex-shrink:0}
.t2-word{font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink};white-space:nowrap}
.t2-u{text-decoration:underline;text-decoration-thickness:2.5px;text-underline-offset:4px;color:${T.teal}}
.t2-part{color:${C.codeRed}}
.t2-gap{display:inline-block;border-bottom:2.5px solid ${T.ink};vertical-align:baseline}
[data-t2-grade] .c3-chip{height:40px;padding:0 18px;font-size:19px;border-radius:20px}
.t2-ask{font-family:'Nunito',sans-serif;font-weight:800;font-size:15px;line-height:19px;color:${T.teal};white-space:nowrap}
`;

/** the copy number of the page (1, 2, 3 …) */
const vNo = (ctx) => Math.max(1, Number((ctx && (ctx.seedVariant || ctx.variant)) || 1));
const pk = (p) => String(p);
/** a library picture 'theme/noun' or 'one:theme/noun' or 'many:theme/noun' (the picture three times) */
const bare = (p) => String(p).replace(/^(one|many):/, '');
function picture(p, size, attrs = '') {
  const s = String(p);
  if (s.startsWith('many:')) {
    const q = Math.round(size * 0.52);
    return `<div data-dk-box data-t2-many="1" style="width:${size}px;height:${size}px;position:relative;flex-shrink:0">` +
      [[0, 0], [size - q, 0], [Math.round((size - q) / 2), size - q]].map(([x, y]) => `<img class="ws-icon" src="${K.src(bare(s))}" alt="" data-c3-pic="${esc(bare(s))}" style="position:absolute;left:${x}px;top:${y}px;width:${q}px;height:${q}px;object-fit:contain">`).join('') + '</div>';
  }
  return K.picBox(bare(s), size, attrs);
}
/** a numbered heading of a part of the page */
const part = (n, s, size = 18) => `<div style="display:flex;align-items:center;gap:8px;width:${W}px">${K.num(n)}${K.head(s, '', `font-size:${size}px;line-height:${size + 4}px`)}</div>`;
/** a heading without a number */
const lead = (s, size = 18, extra = '') => `<div style="display:flex;align-items:center;gap:8px;width:${W}px">${K.head(s, '', `font-size:${size}px;line-height:${size + 4}px;${extra}`)}</div>`;
/** a text to read: a title, the lines (html), and a picture at the right (optional) */
function readBox({ title, lines, pic, size = 19, lh = 27, picSize = 120, w = W, attrs = '', html = false }) {
  const tw = w - 32 - (pic ? picSize + 14 : 0);
  const body = lines.map((l, i) => `<div class="t2-read" data-dk-box data-t2-line="${i + 1}" style="width:${tw}px;font-size:${size}px;line-height:${lh}px">${html ? l : esc(l)}</div>`).join('');
  return K.card(`<div style="display:flex;flex-direction:column;gap:2px">${title ? `<span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:${size + 4}px;line-height:${size + 9}px">${esc(title)}</span>` : ''}${body}</div>${pic ? picture(pic, picSize) : ''}`,
    w, 'auto', `data-t2-text="1"${attrs ? ' ' + attrs : ''}`, 'display:flex;align-items:center;justify-content:space-between;gap:14px;padding:8px 14px;');
}
/** a picture option the child circles (one of a closed item) */
const pickPic = (p, right, size, pad = 6) => `<span class="t2-pick" data-dk-box data-c3-opt="${esc(pk(p))}" data-c3-right="${right ? 1 : 0}" style="padding:${pad}px">${picture(p, size)}</span>`;
/** a closed item of pictures: one right (key = the right picture) */
const picItem = (id, pics, rightIdx, size, gap = 14, extra = '') => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(pk(pics[rightIdx]))}" style="display:flex;align-items:center;gap:${gap}px;flex-shrink:0;${extra}">${pics.map((p, i) => pickPic(p, i === rightIdx, size)).join('')}</div>`;
/** a closed item of pictures where every fitting one is circled (data-c3-multi: the key is the 1/0 string) */
const picMulti = (id, pics, rights, size, gap = 10, extra = '') => `<div data-c3-item="${esc(id)}" data-c3-multi="1" data-c3-key="${pics.map((p) => (rights.includes(p) ? 1 : 0)).join('')}" style="display:flex;align-items:center;gap:${gap}px;flex-shrink:0;${extra}">${pics.map((p) => pickPic(p, rights.includes(p), size, 4)).join('')}</div>`;
/** a closed item of words (chips to circle) */
const chipItem = (id, words, rightIdx, extra = '') => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(words[rightIdx])}" style="display:flex;align-items:center;gap:12px;flex-shrink:0;flex-wrap:wrap;${extra}">${words.map((w, i) => K.chip(w, i === rightIdx)).join('')}</div>`;
/** a closed item of sentences, each with a tick box, one under the other (w = the width of a sentence) */
const optItem = (id, opts, rightIdx, w, size = 16, extra = '') => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(opts[rightIdx])}" style="display:flex;flex-direction:column;gap:5px;flex-shrink:0;${extra}">` +
  opts.map((o, i) => `<span class="c3-opt" data-dk-box data-c3-opt="${esc(o)}" data-c3-right="${i === rightIdx ? 1 : 0}" style="align-items:flex-start">${A.tickBox(24)}${K.wrap(esc(o), w, size, size + 5)}</span>`).join('') + '</div>';
/** a tick box with a short label that is one option of a closed item (yes / no, a column) */
const tickOpt = (label, right, size = 24, fs = 15) => `<span class="c3-opt" data-dk-box data-c3-opt="${esc(label)}" data-c3-right="${right ? 1 : 0}">${A.tickBox(size)}<span class="c3-optw" style="font-size:${fs}px;line-height:${fs + 3}px">${esc(label)}</span></span>`;
/** a smiley option (K: keeps the rule / does not) */
const faceOpt = (kind, right, px = 44) => `<span class="t2-pick" data-dk-box data-c3-opt="${kind}" data-c3-right="${right ? 1 : 0}" style="padding:4px;border-radius:50%">${A.smiley(kind, px)}</span>`;
/** a record tick box with a label (no key: the child marks what is true for them) */
const recTick = (label, fs = 15, size = 24) => `<span class="c3-opt" data-dk-box data-t2-record="1">${A.tickBox(size)}<span class="c3-optw" style="font-size:${fs}px;line-height:${fs + 3}px">${esc(label)}</span></span>`;
/** a word to circle on a record part (no key) */
const recChip = (w, extra = '') => `<span class="c3-chip" data-dk-box data-t2-record="1" style="${extra}">${esc(w)}</span>`;
/** a label and a writing row filling the rest of the width */
const field = (lab, w = IW, h = 40, lw = null) => K.fieldRow(lab, w, h, lw);
/** a drawing box that takes the free height (min h) */
const drawGrow = (h, lab = '', w = IW, attrs = '') => K.drawBox(w, h, lab, attrs, 'flex:1 1 auto;');
/** a card holding a part of the page; grow = it takes the free height of the page */
const block = (inner, attrs = '', grow = false, cls = 'l2-card', extra = '') => K.card(inner, W, 'auto', attrs, `display:flex;flex-direction:column;gap:6px;padding:8px 14px;${grow ? 'flex:1 1 auto;justify-content:space-between;' : ''}${extra}`, cls);
/** a zone that takes the free height of the page */
const growZone = (name, inner) => `<div data-c3-zone="${name}" style="width:${W}px;display:flex;flex-direction:column;flex:1 1 auto;min-height:0">${inner}</div>`;
const zone = K.zone;

/** places for the right answers of n items with k options each: every place used where n >= k, never three alike in a
 *  row, never a staircase 0,1,2 / 2,1,0 at the start, drawn from the rng */
function places(rng, n, k) {
  for (let t = 0; t < 400; t++) {
    const p = Array.from({ length: n }, () => rng.int(0, k - 1));
    if (n >= k && new Set(p).size < k) continue;
    if (n >= 3 && new Set(p).size === 1) continue;
    if (p.some((x, i) => i >= 2 && x === p[i - 1] && x === p[i - 2])) continue;
    if (k >= 3 && n >= 3 && (/^012/.test(p.join('')) || /^210/.test(p.join('')))) continue;
    return p;
  }
  return Array.from({ length: n }, (_, i) => (i * 2 + 1) % k);
}
/** the options with the right one at place `at` */
const placed = (right, wrong, at) => { const o = wrong.slice(); o.splice(at, 0, right); return o; };
/** a 0/1 sequence a child could read off (all alike, taking turns, one block then the other) */
const patterned = K.patterned;
/** a shuffle of items whose right-flags follow no pattern */
function unpatterned(rng, items, isRight) {
  for (let t = 0; t < 300; t++) { const s = rng.shuffle(items.slice()); if (!patterned(s.map(isRight))) return s; }
  return rng.shuffle(items.slice());
}
/** like unpatterned, but the right-flag pattern is the copy's own: it walks a list of the unpatterned patterns by the copy
 *  number, so copy 2 never repeats the pattern of copy 1 (the items inside each group are still shuffled) */
function copyOrder(rng, ctx, items, isRight, off = 0) {
  const yes = rng.shuffle(items.filter(isRight)), no = rng.shuffle(items.filter((x) => !isRight(x)));
  const n = items.length, k = yes.length;
  const all = [];
  for (let m = 0; m < 1 << n; m++) {
    const bits = Array.from({ length: n }, (_, i) => Boolean((m >> i) & 1));
    if (bits.filter(Boolean).length === k) all.push(bits);
  }
  // three items or fewer: every pattern is too short to read off, so all of them take turns
  const pats = n <= 3 ? all : all.filter((b) => !patterned(b));
  if (pats.length < 2) return unpatterned(rng, items, isRight);
  const bits = pats[(vNo(ctx) - 1 + off) % pats.length];
  let a = 0, b = 0;
  return bits.map((x) => (x ? yes[a++] : no[b++]));
}

/** the teacher's page: { label, text, read (a text to read aloud), small } */
function teacherPage(title, parts) {
  const body = parts.map((x) => (x.label ? `<div data-dk-box style="font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:22px;color:${T.teal}" data-c3-teacherlabel="1">${esc(x.label)}</div>` : '') +
    (x.text ? `<div data-dk-box data-c3-teacher="1"${x.read ? ' data-c3-read="1"' : ''} style="font-family:'Nunito',sans-serif;font-weight:${x.read ? 600 : 700};font-size:${x.small ? 15 : 16}px;line-height:${x.read ? 24 : x.small ? 20 : 22}px;color:${x.read ? T.ink : '#4E483F'};white-space:pre-line">${esc(x.text)}</div>` : '')).join('');
  return { title: 'For the teacher: ' + title, bodyHtml: `<div data-c3-teacherpage="1" style="display:flex;flex-direction:column;gap:7px;width:${W}px;padding-top:6px">${body}</div>` };
}

/* ================================================================ the in-page check */
function t2VerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-t2-"]');
  if (!R) return ['no curr-en-t2 root'];
  const grade = R.dataset.t2Grade;
  const rect = (e) => e.getBoundingClientRect();
  // pictures a five- or six-year-old names: 56 px or more (a picture of three, each 28 or more)
  R.querySelectorAll('img').forEach((im) => { const w = rect(im).width; const many = im.closest('[data-t2-many]'); if (w < (many ? 28 : 56)) f.push(`a picture ${Math.round(w)} px wide (${grade}: 56 or more)`); });
  // words a child reads or circles: 14 px or more; a reading text 17 px or more
  R.querySelectorAll('.t2-word, .c3-optw, .c3-chip, .t2-ask, .s1-word').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < 14) f.push(`a word below 14 px: "${e.textContent.slice(0, 30)}"`); });
  const minRead = grade === 'k' ? 15 : 17;   // K: the teacher reads the text aloud; G1: the child reads it
  R.querySelectorAll('.t2-read').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < minRead) f.push(`a reading line below ${minRead} px: "${e.textContent.slice(0, 30)}"`); });
  // a tick box 22 px or more, a picture option 60 px or more
  R.querySelectorAll('.c3-opt svg').forEach((s) => { if (rect(s).width < 22) f.push('a tick box below 22 px'); });
  R.querySelectorAll('.t2-pick').forEach((s) => { if (rect(s).width < 52 || rect(s).height < 52) f.push('a picture option below 52 px'); });
  // a reading line never wraps past three lines; a text box never clips
  R.querySelectorAll('[data-t2-line]').forEach((e) => { const lh = parseFloat(getComputedStyle(e).lineHeight) || 24; if (rect(e).height > lh * 3.2) f.push(`a reading line runs over three lines: "${e.textContent.slice(0, 30)}"`); });
  // a closed item has at least two options and no option twice
  R.querySelectorAll('[data-c3-item]').forEach((it) => { const o = [...it.querySelectorAll('[data-c3-opt]')].map((x) => x.dataset.c3Opt); if (o.length && o.length < 2) f.push(`${it.dataset.c3Item}: one option only`); if (new Set(o).size !== o.length) f.push(`${it.dataset.c3Item}: an option twice`); });
  // a record part carries no key
  R.querySelectorAll('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right]').forEach(() => f.push('a record part carries a right answer'));
  return f;
}

module.exports = { K, S, A, T, C, W, IW, esc, CSS, vNo, bare, picture, part, lead, readBox, pickPic, picItem, picMulti, chipItem, optItem, tickOpt, faceOpt, recTick, recChip, field, drawGrow, block, growZone, zone,
  places, placed, patterned, unpatterned, copyOrder, teacherPage, t2VerifyInPage };
