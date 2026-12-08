/**
 * lit-de-3c-kit.js — the page kit of Batch DE-3c (German Klasse 3, Daily Teaching System Stage F-3, 2026-12-07): the
 * CSS, the small builders (cards, heads, write rows, tick boxes, chips, option groups, zones), the teacher's page and the
 * child's extra pages, and the in-page check c3VerifyInPage. Used by lit-de-3c-1.js and lit-de-3c-2.js (the modes) and
 * lit-de-3c.js (the factory). Built on the DE-2a kit CSS (lit-de-2a.js) and the writing rows of trace-path.js; neither
 * file is edited. A copy of the DE-3b kit (lit-de-3b-kit.js) under its own prefix (c3), so that work on DE-3b never
 * changes a DE-3c page.
 *
 * Marks on the page (never printed): data-c3-item + data-c3-key on every closed item; data-c3-opt + data-c3-right="1|0"
 * on its options; data-c3-multi where several options are right (the key is then the 1/0 string of the options in
 * order); data-c3-zone on the parts of a page (the text dump reads them in order).
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const L2 = require('./lit-de-2a.js');
const L2A = require('./lit-de-2a-art.js');
const { writingRow } = require('../../primitives/trace-path.js');

const T = TOK.color, C = TOK.codeColors;
const W = 675;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const src = (p) => { const i = p.indexOf('/'); return require('../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };

const CSS = L2.CSS + `
.c3-wrap{font-family:'Nunito',sans-serif;font-weight:700;color:${T.ink};white-space:normal;overflow:hidden}
.c3-text{font-family:'Nunito',sans-serif;font-weight:600;color:${T.ink};white-space:normal}
.c3-label{font-family:'Nunito',sans-serif;font-weight:800;font-size:15px;line-height:19px;color:${T.ink};white-space:nowrap}
.c3-num{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:${T.teal};color:#FFFFFF;font-family:'Baloo 2',cursive;font-weight:800;font-size:17px;line-height:20px;flex-shrink:0}
.c3-box{box-sizing:border-box;border:2px solid ${T.ink};border-radius:6px;background:#FFFFFF;flex-shrink:0}
.c3-draw{box-sizing:border-box;border:2px dashed ${T.inkSoft};border-radius:10px;background:#FFFFFF;position:relative}
.c3-chip{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;height:32px;padding:0 12px;border:2px solid ${T.teal};border-radius:999px;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;font-size:15px;line-height:18px;color:${T.ink};white-space:nowrap;flex-shrink:0}
.c3-opt{box-sizing:border-box;display:inline-flex;align-items:center;gap:6px;flex-shrink:0}
.c3-optw{font-family:'Nunito',sans-serif;font-weight:800;font-size:14px;line-height:17px;color:${T.ink};white-space:nowrap}
.c3-cut{box-sizing:border-box;border:2px dashed ${T.ink};border-radius:6px;background:#FFFFFF;flex-shrink:0;position:relative}
.c3-glue{box-sizing:border-box;border:2px dashed ${T.grid};border-radius:6px;background:${T.cream};flex-shrink:0;display:flex;align-items:center;justify-content:center}
/* a word of a word box (a help, not an option: nothing to circle) */
.c3-tile{box-sizing:border-box;display:inline-flex;align-items:center;height:28px;padding:0 9px;border:2px solid ${T.grid};border-radius:8px;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;font-size:14px;line-height:17px;color:${T.ink};white-space:nowrap;flex-shrink:0}
.c3-letter{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:8px;border:2px solid ${T.teal};background:${T.tealSoft};font-family:'Baloo 2',cursive;font-weight:800;font-size:18px;line-height:20px;color:${T.teal};flex-shrink:0}
`;
const px = (v) => (typeof v === 'number' ? v + 'px' : v);
const card = (inner, w, h, attrs = '', style = '', cls = 'l2-card') => `<div class="${cls}" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${px(w)};height:${px(h)};${style}">${inner}</div>`;
const row = (inner, gap = 8, extra = '') => `<div class="l2-row" style="gap:${gap}px;${extra}">${inner}</div>`;
const col = (inner, gap = 6, extra = '') => `<div style="display:flex;flex-direction:column;gap:${gap}px;${extra}">${inner}</div>`;
/** a heading line of a card: it may wrap (a long instruction never runs out of its card) */
const head = (s, attrs = '', style = '') => `<span class="l2-head" data-dk-box${attrs ? ' ' + attrs : ''} style="white-space:normal;${style}">${esc(s)}</span>`;
const small = (s, attrs = '', style = '') => `<span class="l2-small" data-dk-box${attrs ? ' ' + attrs : ''}${style ? ` style="${style}"` : ''}>${esc(s)}</span>`;
const label = (s, attrs = '', style = '') => `<span class="c3-label" data-dk-box${attrs ? ' ' + attrs : ''}${style ? ` style="${style}"` : ''}>${esc(s)}</span>`;
/** a text that may wrap, in a box of a fixed width (checked: it never overflows); html is passed as is */
const wrap = (html, w, size, lh, attrs = '', style = '') => `<div class="c3-wrap" data-dk-box data-c3-fit="1"${attrs ? ' ' + attrs : ''} style="width:${w}px;font-size:${size}px;line-height:${lh}px;${style}">${html}</div>`;
/** a reading text (a paragraph to read), wraps, never clipped: its box grows with it */
const text = (html, w, size, lh, attrs = '', style = '') => `<div class="c3-text" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${w}px;font-size:${size}px;line-height:${lh}px;${style}">${html}</div>`;
const art = (s, attrs = '') => `<div data-dk-box${attrs ? ' ' + attrs : ''} style="line-height:0;flex-shrink:0">${s}</div>`;
const pic = (p, size, attrs = '', style = '') => `<img class="ws-icon" src="${src(p)}" alt="" data-c3-pic="${esc(p)}" style="width:${size}px;height:${size}px;display:block;object-fit:contain;flex-shrink:0;${style}"${attrs ? ' ' + attrs : ''}>`;
const picBox = (p, size, attrs = '', style = '') => `<div data-dk-box style="line-height:0;flex-shrink:0">${pic(p, size, attrs, style)}</div>`;
const box = (w, h, attrs = '', style = '') => `<div class="c3-box" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${w}px;height:${h}px;${style}"></div>`;
const drawBox = (w, h, lab = '', attrs = '', style = '') => `<div class="c3-draw" data-dk-box data-c3-draw="1"${attrs ? ' ' + attrs : ''} style="width:${px(w)};${/flex:1/.test(style) ? 'min-' : ''}height:${px(h)};${style}">${lab ? `<span class="l2-small" style="position:absolute;left:8px;top:5px;color:#8A8276">${esc(lab)}</span>` : ''}</div>`;
const num = (n, attrs = '') => `<span class="c3-num" data-dk-box${attrs ? ' ' + attrs : ''}>${esc(n)}</span>`;
const letter = (s, attrs = '') => `<span class="c3-letter" data-dk-box${attrs ? ' ' + attrs : ''}>${esc(s)}</span>`;
/** a writing row (the school ruling) of w x h */
const writeRow = (w, h = 42, attrs = '') => `<div data-dk-box data-dk-writerow="1"${attrs ? ' ' + attrs : ''} style="line-height:0;flex-shrink:0">${writingRow({ w: Math.round(w), h, glyphH: Math.round(h * 0.6), xHeight: true }).svg}</div>`;
const writeRows = (n, w, h = 42, gap = 2) => col(Array.from({ length: n }, () => writeRow(w, h)).join(''), gap);
/** a label, then a writing row filling the rest of the width */
const fieldRow = (lab, w, h = 42, lw = null) => { const l = lw || Math.min(Math.round(lab.length * 8.6 + 12), w - 120); return `<div style="display:flex;align-items:flex-end;gap:8px;width:${w}px">${`<span class="c3-label" data-dk-box style="width:${l}px;padding-bottom:7px">${esc(lab)}</span>`}${writeRow(w - l - 8, h)}</div>`; };
/** a word of a word box */
const tile = (w) => `<span class="c3-tile" data-dk-box data-c3-tile="1">${esc(w)}</span>`;
const tick = (size = 22, attrs = '') => art(L2A.tickBox(size), attrs);
/** an option: a tick box and its word (one option of a closed item) */
const opt = (word, right, extra = '', size = 22) => `<span class="c3-opt" data-dk-box data-c3-opt="${esc(word)}" data-c3-right="${right ? 1 : 0}">${L2A.tickBox(size)}<span class="c3-optw">${esc(word)}</span>${extra}</span>`;
/** a chip to circle (an option of a closed item) */
const chip = (word, right) => `<span class="c3-chip" data-dk-box data-c3-opt="${esc(word)}" data-c3-right="${right ? 1 : 0}">${esc(word)}</span>`;
/** a zone of the page (the text dump reads the zones in page order) */
const zone = (name, inner, style = '') => `<div data-c3-zone="${name}" style="width:${W}px;${style}">${inner}</div>`;
/** the teacher's page (a page of its own after the child's pages). parts: { label, text, read, small, pre } */
function teacherPage(title, parts) {
  const body = parts.map((x) => (x.label ? `<div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:22px;color:${T.teal}" data-c3-teacherlabel="1">${esc(x.label)}</div>` : '') +
    `<div data-c3-teacher="1"${x.read ? ' data-c3-read="1"' : ''} style="font-family:'Nunito',sans-serif;font-weight:${x.read ? 600 : 700};font-size:${x.small ? 15 : 16}px;line-height:${x.read ? 24 : x.small ? 20 : 22}px;color:${x.read ? T.ink : '#4E483F'}${x.pre ? ';white-space:pre-line' : ''}">${esc(x.text)}</div>`).join('');
  return { title: 'Für die Lehrkraft: ' + title, bodyHtml: `<div data-c3-teacherpage="1" style="display:flex;flex-direction:column;gap:8px;width:${W}px;padding-top:6px">${body}</div>` };
}
/** a page of its own for the child (a text to read, a writing page, cards) */
const childPage = (title, html, kind) => ({ title, bodyHtml: `<div data-c3-childpage="${kind}" style="display:flex;flex-direction:column;gap:10px;width:${W}px;padding-top:4px">${html}</div>` });
const take = (rng, pool, n) => rng.shuffle(pool.slice()).slice(0, n);
/** true when a 0/1 sequence follows a pattern a child could use (all alike, alternating, one block then the other) */
function patterned(bits) {
  const s = bits.map((b) => (b ? 1 : 0)).join('');
  if (s.length < 3) return false;
  return /^(1+|0+)$/.test(s) || /^(10)+1?$/.test(s) || /^(01)+0?$/.test(s) || /^1+0+$/.test(s) || /^0+1+$/.test(s);
}
/** a shuffle of items whose right-flags do not follow a pattern */
function shuffleUnpatterned(rng, items, isRight) {
  for (let t = 0; t < 200; t++) { const s = rng.shuffle(items.slice()); if (!patterned(s.map(isRight))) return s; }
  return rng.shuffle(items.slice());
}

/* ================================================================ the page check */
function c3VerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-"]');
  if (!R) return ['no lit-de-3c root'];
  const rect = (e) => e.getBoundingClientRect();
  const all = (sel) => [...document.querySelectorAll(sel)];
  all('[data-ws-content] img, [data-lcs-extra-page] img').forEach((im) => { if (rect(im).width < 30) f.push(`a picture ${Math.round(rect(im).width)} px wide`); if (!im.complete || !im.naturalWidth) f.push('a picture did not load'); });
  // one-line texts stay inside their box
  all('.l2-sent, .l2-big, .l2-head, .c3-label, .c3-chip, .c3-optw, .c3-tile').forEach((s) => { if (getComputedStyle(s).whiteSpace !== 'nowrap') return; const b = s.parentElement.closest('[data-dk-box]') || s.closest('[data-c3-teacherpage], [data-c3-childpage]') || R; if (rect(s).right > rect(b).right + 1 || s.scrollWidth > s.clientWidth + 1) f.push(`a text runs out of its box: "${s.textContent.slice(0, 40)}"`); });
  // a verse of a poem stays on one line (a wrapped verse hides where the rhyme word is)
  all('[data-c3-verse]').forEach((e) => { const lh = parseFloat(getComputedStyle(e).lineHeight) || 20; if (rect(e).height > lh * 1.5) f.push(`a verse wraps onto two lines: "${e.textContent.slice(0, 40)}"`); });
  // a wrapping text never overflows its fixed box
  all('[data-c3-fit]').forEach((e) => { if (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1) f.push(`a text does not fit its box: "${e.textContent.slice(0, 40)}"`); });
  // drawings stay inside their own svg
  all('svg[data-c3-icon], svg[data-c3-figure], svg[data-c3-map]').forEach((s) => { let b; try { b = s.getBBox(); } catch (e) { return; } const w = +s.getAttribute('width'), h = +s.getAttribute('height'); if (b.width && (b.x < -2 || b.y < -2 || b.x + b.width > w + 2 || b.y + b.height > h + 2)) f.push(`a drawing runs out of its frame (${s.getAttribute('data-c3-icon') || 'svg'})`); });
  // closed items: a key; one right option (or, where several are right, a key that names every option)
  all('[data-c3-item]').forEach((it) => {
    if (!it.dataset.c3Key) f.push(`${it.dataset.c3Item}: no key`);
    const o = [...it.querySelectorAll('[data-c3-opt]')];
    if (!o.length) return;
    if (it.hasAttribute('data-c3-multi')) { if (o.map((x) => x.dataset.c3Right).join('') !== it.dataset.c3Key) f.push(`${it.dataset.c3Item}: the key does not match the options`); }
    else if (o.filter((x) => x.dataset.c3Right === '1').length !== 1) f.push(`${it.dataset.c3Item}: not one right option`);
  });
  // a space before a punctuation mark after a highlight or a gap
  all('[data-ws-content] *, [data-lcs-extra-page] *').forEach((e) => { for (const n of e.childNodes) if (n.nodeType === 3 && /^\s+[.,!?;:]/.test(n.nodeValue) && n.previousSibling && n.previousSibling.nodeType === 1) f.push(`a space before a punctuation mark: "${n.nodeValue.slice(0, 20)}"`); });
  // the extra pages: the teacher's text 15 px or more, nothing under the footer, cut cards apart
  all('[data-lcs-extra-page]').forEach((pg) => {
    const foot = pg.querySelector('.ws-foot');
    const c = pg.querySelector('[data-c3-teacherpage], [data-c3-childpage]');
    if (!c) return;
    const low = Math.max(...[...c.querySelectorAll('*')].map((e) => rect(e).bottom).concat(rect(c).bottom));
    if (foot && low > rect(foot).top - 2) f.push(`an extra page runs into its footer (${c.dataset.c3Childpage || 'teacher'})`);
    c.querySelectorAll('[data-c3-teacher]').forEach((t) => { if (parseFloat(getComputedStyle(t).fontSize) < 15) f.push('teacher text below 15 px'); });
    const boxes = [...c.querySelectorAll('[data-dk-box]')].map((e) => ({ e, r: rect(e) })).filter((b) => b.r.width > 1 && b.r.height > 1);
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) { const a = boxes[i], b = boxes[j]; if (a.e.contains(b.e) || b.e.contains(a.e)) continue; if (Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 1 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) > 1) { f.push(`two boxes collide on an extra page (${c.dataset.c3Childpage || 'teacher'})`); break; } }
  });
  // every option and chip of the main page: 30 px tall or more (a child ticks and circles it with a pencil)
  R.querySelectorAll('.c3-chip').forEach((e) => { if (rect(e).height < 30) f.push('a chip below 30 px'); });
  return f;
}

/** the inner width of a full-width card (W, padding 14 a side, border 2 a side) */
const IW = W - 32;
module.exports = { T, C, W, IW, esc, src, CSS, card, row, col, head, small, label, wrap, text, art, pic, picBox, box, drawBox, num, letter, writeRow, writeRows, fieldRow, tile, tick, opt, chip, zone, teacherPage, childPage, take, patterned, shuffleUnpatterned, c3VerifyInPage, L2A };
