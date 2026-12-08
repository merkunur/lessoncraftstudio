/**
 * su-de-1-kit.js — the page kit of Batch SU-1 (German Sachunterricht Klasse 1, 2026-12-08): the Klasse-1 builders on top
 * of the DE-3c kit (lit-de-3c-kit.js, only imported): a picture / a drawing in code / a drawing slot (fig), a sort table
 * with one tick box per column, a matching board (draw a line), number cards (put in order), true-or-not rows, and the
 * in-page check s1VerifyInPage (Klasse-1 floors). The root is data-dk="c3-s1-<mode>", so the DE-3c check
 * (c3VerifyInPage: keys, one right option, text fit, extra pages) runs on these pages unchanged.
 *
 * Klasse 1: words 18 px, sentences 17 px, tick boxes 26 px, pictures 52 px or more; a drawing that does not exist yet is a
 * red dashed frame "Zeichnung folgt: <Wort>" stamped data-s1-slot (the gate lists every slot; a page with a slot is never
 * published). A PAGE DRAWING ({ art: '<noun>' }, art batch A 2026-12-08) is an accepted, locked drawing of the overlay
 * (data/art/colour-art.json "sachunterricht/<noun>", page: true; tools/colour-art.js source --page / install): the page
 * shows its 512 overlay render as a library picture is shown (lib/colour-art.js pageArtUri), stamped data-s1-art.
 */
'use strict';
const K = require('./lit-de-3c-kit.js');
const A = require('./su-de-1-art.js');
const CA = require('../../lib/colour-art.js');
/** the overlay theme of the page drawings of this batch (art batch A) */
const ART_THEME = 'sachunterricht';

const { T, W, esc } = K;
const CSS = K.CSS + `
.s1-word{font-family:'Nunito',sans-serif;font-weight:800;font-size:18px;line-height:22px;color:${T.ink};white-space:nowrap}
.s1-sent{font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;line-height:22px;color:${T.ink};white-space:normal}
.s1-colhead{font-family:'Baloo 2',cursive;font-weight:700;font-size:16px;line-height:19px;color:${T.teal};text-align:center;white-space:normal}
.s1-slot{box-sizing:border-box;border:2px dashed #C0392B;border-radius:10px;background:#FFF4EF;display:flex;align-items:center;justify-content:center;text-align:center;font-family:'Nunito',sans-serif;font-weight:800;font-size:11px;line-height:13px;color:#A0442C;padding:3px;flex-shrink:0;overflow:hidden}
.s1-numbox{box-sizing:border-box;border:2px solid ${T.ink};border-radius:8px;background:#FFFFFF;flex-shrink:0}
.s1-dot{box-sizing:border-box;width:16px;height:16px;border-radius:50%;background:${T.ink};flex-shrink:0}
`;

/** the drawings in code a bank may name ({ svg: name }) */
const SVG = {
  'schritt-walk-across': (s) => A.step('walk-across', s),
  'schritt-stop-kerb': (s) => A.step('stop-kerb', s),
  'schritt-look-left': (s) => A.step('look-left', s),
  'schritt-look-right': (s) => A.step('look-right', s),
  'schritt-look-left-again': (s) => A.step('look-left-again', s),
  ampel: (s) => A.ampel(Math.round(s * 0.3)),
};
/** a page drawing: the installed overlay render, shown like a library picture (K.pic) */
const artImg = (noun, size) => `<div data-dk-box style="line-height:0;flex-shrink:0"><img class="ws-icon" src="${CA.pageArtUri(ART_THEME, noun)}" alt="" data-s1-art="${esc(noun)}" style="width:${size}px;height:${size}px;display:block;object-fit:contain;flex-shrink:0"></div>`;
/** a figure of a bank: a library picture, a page drawing, a drawing in code or a slot for a drawing that does not exist yet */
function fig(f, size, attrs = '') {
  if (f.pic) return K.picBox(f.pic, size);
  if (f.art) return artImg(f.art, size);
  if (f.slot) return `<div class="s1-slot" data-dk-box data-s1-slot="${esc(f.slot)}"${attrs ? ' ' + attrs : ''} lang="de" style="width:${size}px;height:${size}px;font-size:${size < 80 ? 9 : size < 110 ? 10 : 11}px;line-height:1.15;overflow-wrap:anywhere;hyphens:auto">Zeichnung folgt: ${esc(f.de)}</div>`;
  if (f.svg) return `<div data-dk-box style="line-height:0;flex-shrink:0;width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center">${SVG[f.svg](size)}</div>`;
  throw new Error('su-de-1: a figure without pic, slot or svg');
}
const slotsOf = (list) => list.filter((f) => f && f.slot).map((f) => f.slot);
const artsOf = (list) => list.filter((f) => f && f.art).map((f) => f.art);
const word = (s, style = '') => `<span class="s1-word" data-dk-box${style ? ` style="${style}"` : ''}>${esc(s)}</span>`;
const sent = (s, w, attrs = '') => K.wrap(esc(s), w, 17, 22, attrs);
/** a bare tick box that is one option of a closed item */
const tickOpt = (lab, right, size = 26) => `<span class="c3-opt" data-dk-box data-c3-opt="${esc(lab)}" data-c3-right="${right ? 1 : 0}">${K.L2A.tickBox(size)}</span>`;
const numBox = (size = 36) => `<div class="s1-numbox" data-dk-box data-s1-num="1" style="width:${size}px;height:${size}px"></div>`;

/**
 * a sort table: the column heads, then one card per row (figure and word or a sentence on the left, one tick box under
 * each column). rows: [{ f?, text, key }] (key = the right column's index). Returns html.
 */
function sortTable({ cols, rows, colW = 92, rowH = 72, figSize = 56, gap = 7, headH = 46, headFig = 44, id = 'r' }) {
  const lab = (c) => (typeof c === 'string' ? c : c.text);
  const leftW = W - 28 - cols.length * colW;
  const head = K.card(`<div style="width:${leftW}px"></div>` + cols.map((c) => `<div style="width:${colW}px;display:flex;flex-direction:column;align-items:center;gap:2px">${typeof c === 'string' ? '' : fig(c.f, headFig)}<div class="s1-colhead" data-dk-box style="width:${colW - 4}px">${esc(lab(c))}</div></div>`).join(''),
    W, headH, '', 'display:flex;align-items:center;padding:0 12px;', 'l2-card l2-cream');
  const body = rows.map((r, i) => {
    const left = r.f ? `<div style="display:flex;align-items:center;gap:12px;width:${leftW}px">${fig(r.f, figSize)}${r.long ? sent(r.text, leftW - figSize - 16) : word(r.text)}</div>`
      : `<div style="display:flex;align-items:center;width:${leftW}px">${sent(r.text, leftW - 10)}</div>`;
    const ticks = cols.map((c, j) => `<div style="width:${colW}px;display:flex;justify-content:center">${tickOpt(lab(c), j === r.key)}</div>`).join('');
    return K.card(left + ticks, W, rowH, `data-c3-item="${id}${i + 1}" data-c3-key="${esc(lab(cols[r.key]))}"`, 'display:flex;align-items:center;padding:0 12px;');
  }).join('');
  return `<div data-s1-cols="${cols.length}" style="display:flex;flex-direction:column;gap:${gap}px">${head}${body}</div>`;
}

/** a matching board: left cards (figure + word) with a dot on the right, right cards with a dot on the left; the child
 *  draws a line. lefts/rights: [{ f?, text, long? }]; key[i] = the index in rights of left i. */
function matchBoard({ lefts, rights, key, cardW = 250, rightW = null, cardH = 84, figSize = 64, gap = 10, id = 'v' }) {
  const rW = rightW || cardW, mid = W - cardW - rW;
  const card = (x, side, w) => K.card((side === 'r' ? `<span class="s1-dot" data-dk-box></span>` : '') +
    `<div style="display:flex;align-items:center;gap:10px;flex:1">${x.f ? fig(x.f, figSize) : ''}${x.text ? (x.long ? sent(x.text, w - (x.f ? figSize + 56 : 50)) : word(x.text)) : ''}</div>` +
    (side === 'l' ? `<span class="s1-dot" data-dk-box></span>` : ''), w, cardH, '', 'display:flex;align-items:center;gap:8px;padding:0 10px;');
  const n = Math.max(lefts.length, rights.length);
  let html = '';
  for (let i = 0; i < n; i++) {
    const kr = lefts[i] ? rights[key[i]] : null;
    const l = lefts[i] ? `<div data-c3-item="${id}${i + 1}" data-c3-key="${esc(kr.key || kr.text || kr.f.de)}">${card(lefts[i], 'l', cardW)}</div>` : `<div style="width:${cardW}px"></div>`;
    const r = rights[i] ? card(rights[i], 'r', rW) : `<div style="width:${rW}px"></div>`;
    html += `<div style="display:flex;align-items:center;gap:${mid}px">${l}${r}</div>`;
  }
  return `<div style="display:flex;flex-direction:column;gap:${gap}px">${html}</div>`;
}

/** number cards: each card a figure, a caption and a box for its number; key[i] = the number card i must get */
function orderCards({ cards, key, cardW, cardH, figSize, id = 'n', cap = 'word' }) {
  const html = cards.map((c, i) => K.card(`<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${fig(c.f, figSize)}${cap === 'word' ? word(c.text) : sent(c.text, cardW - 24, 'style="text-align:center"')}</div>` +
    `<div data-c3-item="${id}${i + 1}" data-c3-key="${key[i]}" style="display:flex;justify-content:center">${numBox()}</div>`,
  cardW, cardH, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 8px 10px;')).join('');
  return `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;row-gap:12px;width:${W}px">${html}</div>`;
}

/** rows of sentences, each with two ticked options (richtig / falsch or the pair given) */
function tfRows({ rows, labels = ['richtig', 'falsch'], rowH = 54, gap = 6, id = 's', figs = null, figSize = 50 }) {
  const ow = 120;
  // figs (optional, one per row or null): a picture left of the sentence of that row
  return `<div style="display:flex;flex-direction:column;gap:${gap}px">` + rows.map(([s, right], i) => K.card(
    (figs && figs[i] ? fig(figs[i], figSize) : '') +
    `<div style="flex:1;display:flex;align-items:center">${sent(s, W - 32 - 2 * ow - 20 - (figs && figs[i] ? figSize + 10 : 0))}</div>` +
    `<div data-c3-item="${id}${i + 1}" data-c3-key="${esc(right ? labels[0] : labels[1])}" style="display:flex;gap:10px">${labels.map((l, j) => `<div style="width:${ow}px">${K.opt(l, j === 0 ? right : !right, '', 24)}</div>`).join('')}</div>`,
    W, rowH, '', 'display:flex;align-items:center;gap:10px;padding:0 12px;')).join('') + '</div>';
}

/** a section heading inside the page (what to do in this part) */
const part = (n, s) => `<div style="display:flex;align-items:center;gap:8px;width:${W}px">${K.num(n)}${K.head(s, '', 'font-size:18px;line-height:22px')}</div>`;

/** a permutation of 0..n-1 that is not the identity and keeps no two neighbours in order (n >= 4), from the rng */
// The copy decides the order, not the seed: copies 1, 2, 3 … of a level walk through every allowed order with a stride
// coprime to their number, so two copies never print the same order (startPage is called by the factory per page; the
// k-th mix of a page takes its own offset). The rng is not used, so a mix draws nothing from it.
let PAGE = { v: 1, k: 0 };
const startPage = (variant) => { PAGE = { v: Math.max(1, Number(variant) || 1), k: 0 }; };
const VALID = {};
function validPerms(n) {
  if (VALID[n]) return VALID[n];
  const out = [];
  const rec = (pre, rest) => { if (!rest.length) { out.push(pre); return; } rest.forEach((x, i) => rec(pre.concat([x]), rest.slice(0, i).concat(rest.slice(i + 1)))); };
  rec([], Array.from({ length: n }, (_, i) => i));
  VALID[n] = out.filter((p) => !p.every((x, i) => x === i) && (n < 4 || (p.filter((x, i) => x === i).length <= 1 && !p.some((x, i) => i && x === p[i - 1] + 1))) && (n !== 3 || p.every((x, i) => x !== i)));
  return VALID[n];
}
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function mix(rng, n) {
  const L = validPerms(n), k = PAGE.k++;
  let st = Math.max(1, Math.round(L.length * 0.618)); while (L.length > 1 && gcd(st, L.length) !== 1) st++;
  return L[((n * 7 + k * 13) + PAGE.v * st) % L.length].slice();
}

/* ================================================================ the in-page check (Klasse 1) */
function s1VerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-s1-"]');
  if (!R) return ['no su-de-1 root'];
  const rect = (e) => e.getBoundingClientRect();
  R.querySelectorAll('img').forEach((im) => { if (rect(im).width < 48) f.push(`a picture ${Math.round(rect(im).width)} px wide (Klasse 1: 48 or more)`); });
  R.querySelectorAll('.s1-word, .s1-sent, .c3-optw').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < 14) f.push('a word below 14 px'); });
  R.querySelectorAll('.c3-opt svg').forEach((s) => { if (rect(s).width < 22) f.push('a tick box below 22 px'); });
  R.querySelectorAll('[data-s1-num]').forEach((s) => { if (rect(s).width < 30) f.push('a number box below 30 px'); });
  // a page drawing: loaded and Klasse-1 size (the 48 px floor above holds for it too); a slot left on a page is a drawing missing
  R.querySelectorAll('img[data-s1-art]').forEach((im) => { if (!im.complete || !im.naturalWidth) f.push(`a drawing did not load (${im.dataset.s1Art})`); });
  R.querySelectorAll('[data-s1-slot]').forEach((s) => f.push(`a drawing slot is still a placeholder (${s.dataset.s1Slot || '?'})`));
  R.querySelectorAll('[data-s1-slot]').forEach((s) => { if (!s.dataset.s1Slot || !/Zeichnung folgt/.test(s.textContent)) f.push('a drawing slot without its name'); if (s.scrollHeight > s.clientHeight + 1 || s.scrollWidth > s.clientWidth + 1) f.push(`a slot text does not fit (${s.dataset.s1Slot})`); });
  R.querySelectorAll('svg[data-s1-icon]').forEach((s) => { let b; try { b = s.getBBox(); } catch (e) { return; } const vb = (s.getAttribute('viewBox') || '').split(/\s+/).map(Number); const [x0, y0, w, h] = vb.length === 4 ? vb : [0, 0, +s.getAttribute('width'), +s.getAttribute('height')]; if (b.width && (b.x < x0 - 2 || b.y < y0 - 2 || b.x + b.width > x0 + w + 2 || b.y + b.height > y0 + h + 2)) f.push(`a drawing runs out of its frame (${s.getAttribute('data-s1-icon')})`); });
  // every row of a sort table has exactly one tick box per column
  R.querySelectorAll('[data-s1-cols]').forEach((t) => { const n = +t.dataset.s1Cols; t.querySelectorAll('[data-c3-item]').forEach((it) => { if (it.querySelectorAll('[data-c3-opt]').length !== n) f.push(it.dataset.c3Item + ': not one box per column'); }); });
  return f;
}

module.exports = { startPage, validPerms, K, A, CSS, SVG, ART_THEME, fig, slotsOf, artsOf, word, sent, tickOpt, numBox, sortTable, matchBoard, orderCards, tfRows, part, mix, s1VerifyInPage, W, T, esc };
SVG.z350 = (s) => A.sign('z350', Math.round(s * 0.7));
SVG.z136 = (s) => A.sign('z136', Math.round(s * 0.7));
SVG.z239 = (s) => A.sign('z239', Math.round(s * 0.7));
