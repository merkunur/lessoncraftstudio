/**
 * lit-de-c2-parts.js — the recurring parts of the pages of Batch DE-LIT-C2 (2026-12-17), built with lit-de-c2-kit.js:
 *   mcCards    closed items in cards: a sentence (and a picture) with options to circle or tick; the right option's
 *              place is balanced over the page (kit positions)
 *   sortTable  rows to sort under column heads (words or pictures as heads), one tick box per column
 *   orderCards cards in a mixed order (the copy decides the order), a number box on each card
 *   textCard   a text with numbered sentences (data-lc-sent), to read and to cite
 * Every closed item gets the kit's label (1a, 1b …) and its key goes on the teacher's page.
 */
'use strict';
const KIT = require('./lit-de-c2-kit.js');

const { K, W, esc } = KIT;
const nextLab = () => { const P = KIT.page(), i = P.letter++; return `${P.sec || 1}${'abcdefghijklmnopqrstuvwxyz'[i % 26]}`; };
const pushKey = (L, k) => KIT.page().keys.push([L, String(k)]);
const textOf = (o) => (typeof o === 'string' ? o.replace(/\|/g, '') : o.text);
const chipW = (o) => Math.round(textOf(o).length * 8.8 + 30);
const tickW = (o) => Math.round(textOf(o).length * 8.2 + 40);
const optsW = (opts, kind) => opts.reduce((a, o) => a + (typeof o !== 'string' ? 70 : kind === 'tick' ? tickW(o) : chipW(o)), 0) + 10 * (opts.length - 1);

/**
 * closed items in cards. items: [{ q, r, w: [wrong …], fig?, calc?, pre? }] (q may be '' for a picture-only item);
 * all items of one call have the same number of options. layout row (options right of the sentence) | stack (below) |
 * auto (row when the options are short).
 */
function mcCards(rng, items, { kind = 'chip', layout = 'auto', figSize = 52, qSize = null, gap = 6, vertical = false, pad = '6px 14px' } = {}) {
  const m = items[0].w.length + 1;
  const pos = KIT.positions(rng, items.length, m);
  return `<div style="display:flex;flex-direction:column;gap:${gap}px">` + items.map((it, i) => {
    const { opts, right } = KIT.place(rng, it.r, it.w, pos[i]);
    const f = it.fig ? KIT.fig(it.fig, figSize) : '';
    const fw = it.fig ? figSize + 12 : 0;
    const ow = optsW(opts, kind);
    const row = !vertical && (layout === 'row' || (layout === 'auto' && ow < 330 && ow < W - 32 - fw - 180));
    const p = KIT.pick(opts, right, { kind, calc: it.calc === undefined ? null : it.calc, gap: kind === 'tick' ? 14 : 8, vertical });
    const pre = it.pre || '';
    if (row) { const qw = W - 32 - ow - fw - 16; return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:12px">${pre}${f}${it.q ? KIT.sent(it.q, qw, '', qSize) : ''}<div style="margin-left:auto">${p}</div></div>`, `padding:${pad}`); }
    return KIT.cardAuto(`${f || it.q || pre ? `<div style="display:flex;align-items:center;gap:12px">${pre}${f}${it.q ? KIT.sent(it.q, W - 32 - fw - (pre ? 40 : 0), '', qSize) : ''}</div>` : ''}${p}`, `padding:${pad}`);
  }).join('') + '</div>';
}

/**
 * a sort table: the heads, then one card per row with one tick box per column. cols: strings or { html, text };
 * rows: [{ q, c, fig?, calc? }] (c = the right column). The key of a row is its column's name.
 */
function sortTable(rows, cols, { colW = 96, rowH = null, figSize = 50, gap = 6, headH = 40, qSize = null } = {}) {
  const leftW = W - 28 - cols.length * colW;
  const head = K.card(`<div style="width:${leftW}px"></div>` + cols.map((c) => `<div style="width:${colW}px;display:flex;flex-direction:column;align-items:center;gap:2px">${typeof c === 'string' ? `<div class="s1-colhead" data-dk-box style="width:${colW - 4}px">${esc(c).replace(/\|/g, '&shy;')}</div>` : c.html}</div>`).join(''),
    W, headH, '', 'display:flex;align-items:center;padding:0 12px;', 'l2-card l2-cream');
  const body = rows.map((r) => {
    const L = nextLab(); pushKey(L, textOf(cols[r.c]));
    const left = `<div style="display:flex;align-items:center;gap:10px;width:${leftW}px">${r.fig ? KIT.fig(r.fig, figSize) : ''}${r.html ? r.html : r.q ? KIT.sent(r.q, leftW - (r.fig ? figSize + 14 : 6), '', qSize) : ''}</div>`;
    const ticks = cols.map((c, j) => `<div style="width:${colW}px;display:flex;justify-content:center">${KIT.S.tickOpt(textOf(c), j === r.c, KIT.big() ? 26 : 24)}</div>`).join('');
    return KIT.cardAuto(`<div data-c3-item="${L}" data-c3-key="${esc(textOf(cols[r.c]))}"${r.calc ? ` data-lc-calc="${esc(r.calc)}"` : ''} style="display:flex;align-items:center">${left}${ticks}</div>`, `padding:${rowH ? 0 : 5}px 12px;${rowH ? `height:${rowH}px;justify-content:center;` : ''}`);
  }).join('');
  return `<div data-s1-cols="${cols.length}" style="display:flex;flex-direction:column;gap:${gap}px">${head}${body}</div>`;
}

/** cards in a mixed order with a number box each; steps in the right order; the key of a card is its place */
function orderCards(rng, steps, { perRow = 1, cardH = null, qSize = null, gap = 6, calcPrefix = 'order' } = {}) {
  const perm = KIT.mix(rng, steps.length);
  const w = perRow === 1 ? W : Math.floor((W - (perRow - 1) * 10) / perRow);
  const cards = perm.map((k) => {
    const L = nextLab(); pushKey(L, k + 1);
    const box = `<div data-c3-item="${L}" data-c3-key="${k + 1}" data-lc-calc="${calcPrefix}:${k}" style="display:inline-flex;flex-shrink:0"><div class="lc-ans" data-dk-box data-lc-box="1" style="width:40px;height:36px"></div></div>`;
    return `<div class="l2-card" data-dk-box style="width:${w}px;box-sizing:border-box;padding:6px 12px;display:flex;align-items:center;gap:12px;${cardH ? `height:${cardH}px;` : ''}">${box}${KIT.sent(steps[k], w - 90, '', qSize)}</div>`;
  });
  return `<div style="display:flex;flex-wrap:wrap;gap:${gap}px 10px;width:${W}px">${cards.join('')}</div>`;
}

/** a text whose sentences are numbered (small grey numbers), each stamped data-lc-sent="n" */
function textCard(title, sentences, { size = 16, lh = 24, numbered = true } = {}) {
  const body = sentences.map((s, i) => `<span data-lc-sent="${i + 1}">${numbered ? `<sup style="font-size:11px;color:#8A8276;font-weight:800">${i + 1}</sup>&#8288;` : ''}${esc(s)}</span>`).join(' ');
  return KIT.cardAuto(`${title ? `<div class="l2-head" data-dk-box style="font-size:17px;line-height:21px">${esc(title)}</div>` : ''}${K.text(body, W - 32, size, lh)}`, 'padding:8px 14px');
}

/** rows in a random order: never all one answer, from five rows on never strictly alternating (four rows may take any
 *  mix, so a page of two and two shows every arrangement, not only the one an unpatterned shuffle leaves) */
/** n rows of a two-way sort with both answers on the page: k of the A rows (1 … n-1, as far as the list allows), the rest B */
function twoWay(rng, list, n, isA) {
  const A = list.filter(isA), B = list.filter((x) => !isA(x));
  const k = rng.int(Math.max(1, n - B.length), Math.min(n - 1, A.length));
  return rng.shuffle(A.slice()).slice(0, k).concat(rng.shuffle(B.slice()).slice(0, n - k));
}
function mixRows(rng, items, isRight) {
  for (let t = 0; t < 200; t++) {
    const s = rng.shuffle(items.slice()), b = s.map((x) => (isRight(x) ? 1 : 0)).join('');
    if (b.length >= 3 && /^(1+|0+)$/.test(b)) continue;
    if (b.length >= 5 && (/^(10)+1?$/.test(b) || /^(01)+0?$/.test(b))) continue;
    return s;
  }
  return rng.shuffle(items.slice());
}
module.exports = { mcCards, sortTable, orderCards, textCard, nextLab, pushKey, optsW, mixRows, twoWay };
