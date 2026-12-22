/**
 * _sv-p-themes-kit.js: the kit of the Swedish förskola theme year (batch sv-p-pages, 2026-12-22; children of 3 to 5). It
 * stands on the kits of sv-world-k and sv-lit-k and adds the layouts of a page with ONE action: ring in one of two big
 * pictures, colour a ring, cut out and glue in order, draw a line, go on with a pattern, draw. The child reads and writes
 * nothing; the adult reads the instruction aloud, everything else stands on the page for the adult.
 * What the gate reads (qa/verify-sv-p-pages.js): data-vk-row / -need / -right (ring in), data-svp-count (colour as many),
 * data-svp-slot / -n (glue), data-svp-from / -to (lines), data-svp-want (the colour or thing of a blank place).
 */
'use strict';
const K = require('./_sv-world-k-kit.js');
const A = require('./_sv-p-themes-art.js');
const { T, W, esc, cell, optCell, gridBox } = K;

/* ---------------------------------------------------------------- pictures */
/** "p:<thing>" and "s:<scene>" are drawings of this batch, everything else is a picture of the kit below */
const isScene = (p) => /^(s|sc):/.test(p);
/** "c:<who>" = the people who stand ready at the water, on plain ground (portrait) */
const fit = (p, w, h, v = 0) => {
  if (isScene(p)) { const ww = Math.min(w, Math.floor((h * 4) / 3)), hh = Math.floor((ww * 3) / 4); return A.scene(p.replace(/^sc?:/, ''), ww, hh, v); }
  if (/^c:/.test(p)) return A.cand(p.slice(2), w, h, v);
  const px = Math.floor(Math.min(w, h));
  return /^p:/.test(p) ? A.obj(p.slice(2), px) : K.pic(p, px, true);
};
const name = (x) => (typeof x === 'string' ? x : x.w || x.p);

/* ---------------------------------------------------------------- small parts */
const ring = (px = 46, attrs = '') => `<span class="vk-dot" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${px}px;height:${px}px"></span>`;
const ringRow = (n, px = 46, gap = 12, attrs = '') => `<div${attrs ? ' ' + attrs : ''} style="display:flex;flex-wrap:wrap;gap:${gap}px;justify-content:center;align-items:center">${Array.from({ length: n }, () => ring(px)).join('')}</div>`;
const heart = (px) => A.raw('<path d="M50,88 C-6,52 12,8 50,34 C88,8 106,52 50,88 Z" fill="#FFFFFF" stroke="#3A3530" stroke-width="5" stroke-linejoin="round"/>', px, px, '0 0 100 100', 'data-svp-heart="1"');
const arrow = (w, h = 34, down = false) => A.raw(down ? `<path d="M17,2 L17,26 M7,17 L17,28 L27,17" fill="none" stroke="${T.coral}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M3,17 L43,17 M31,5 L44,17 L31,29" fill="none" stroke="${T.coral}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, w, h, down ? '0 0 34 32' : '0 0 48 34');
const scissors = (px) => A.raw('<g fill="none" stroke="#3A3530" stroke-width="5" stroke-linecap="round"><path d="M34,66 L84,10 M66,66 L16,10"/><ellipse cx="24" cy="80" rx="14" ry="13" stroke="#F2784B"/><ellipse cx="76" cy="80" rx="14" ry="13" stroke="#F2784B"/></g>', px, px, '0 0 100 100');
/** 1 to 5 as dots, for a child who does not read numbers */
const pips = (n, px = 11) => `<span style="display:flex;gap:4px;justify-content:center">${Array.from({ length: n }, () => `<span style="display:block;width:${px}px;height:${px}px;border-radius:50%;background:${T.teal}"></span>`).join('')}</span>`;
const plank = 'border-bottom:12px solid #C99763;border-radius:12px 12px 4px 4px';

/** more than one row on a page: a frame round each row, so that a child sees which pictures belong together */
const ROW = `border:3px solid ${T.tealSoft};border-radius:16px;background:#F4FAF9;padding:8px;box-sizing:border-box;gap:12px`;

/* ---------------------------------------------------------------- layouts */
/** one row = one choice between big pictures. list: [{ opts: [{ p, w, right }] }]. One row: the two pictures under each other. */
function pairs(list, { avail = 740, v = 0 } = {}) {
  const n = list.length, gap = 14;
  if (n === 1) { const h = Math.floor((avail - gap) / 2); return `<div data-vk-row="0" data-vk-need="1" style="display:flex;flex-direction:column;gap:${gap}px;width:${W}px">${list[0].opts.map((o, j) => optCell(fit(o.p, W - 24, h - 20, v), j, o, `height:${h}px;padding:8px`)).join('')}</div>`; }
  const h = Math.floor((avail - (n - 1) * gap) / n);
  return `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${W}px">${list.map((r, i) => `<div class="vk-row" data-vk-row="${i}" data-vk-need="1" style="height:${h}px;${ROW}">${r.opts.map((o, j) => optCell(fit(o.p, Math.floor((W - 34) / r.opts.length) - 24, h - 42, v + i), j, o, 'flex:1 1 0;padding:8px')).join('')}</div>`).join('')}</div>`;
}
/** a grid of pictures. need = how many the child rings in (none: open); under: 'ring' | 'heart' | markup by (px) */
function grid(list, { cols, avail = 740, need = null, under = null, words = false, v = 0, row = 0, picMax = 300 }) {
  const gap = 14, r = Math.ceil(list.length / cols), cw = Math.floor((W - (cols - 1) * gap) / cols), ch = Math.floor((avail - (r - 1) * gap) / r), ux = Math.min(56, Math.round(ch * 0.2)), uh = (under ? ux + 10 : 0) + (words ? 26 : 0);
  const cells = list.map((x, j) => { const inner = fit(x.p, cw - 22, Math.min(picMax, ch - 22 - uh), v + j) + (words ? K.headWord(x.w, 19) : '') + (under === 'ring' ? ring(ux) : under === 'heart' ? heart(ux) : ''), st = `height:${ch}px;padding:8px;flex-direction:column;gap:8px`; return need === null ? cell(inner, st, `data-svp-thing="${esc(name(x))}"`) : optCell(inner, j, x, st); }).join('');
  return gridBox(cells, cols, gap, need === null ? 'data-vk-open="1"' : `data-vk-row="${row}" data-vk-need="${need}"`);
}
/**
 * cut out and glue in: the places at the left (1, 2, 3 from the top), the pictures at the right behind one straight cut.
 * mix: another child on every card (cards that tell no story). cards: [{ p, w, n }] in the order they are printed; n = the place it belongs to (0: it does not belong). slots = how many places.
 */
function glue(cards, slots, { avail = 740, v = 0, open = false, last = '', mix = false } = {}) {
  const gap = 12, cwid = 306, mid = 40, h = Math.floor((avail - (Math.max(cards.length, slots) - 1) * gap) / Math.max(cards.length, slots));
  const col = (inner) => `<div style="display:flex;flex-direction:column;justify-content:space-between;width:${cwid}px;height:${avail}px;flex-shrink:0">${inner}</div>`;
  const slot = (i) => `<div class="vk-draw" data-dk-box data-svp-slot="${i + 1}" style="width:${cwid}px;height:${h}px;flex-shrink:0;border-color:${T.teal}">${`<div style="position:absolute;left:8px;top:8px;display:flex;flex-direction:column;align-items:center;gap:5px"><span class="vk-num" data-dk-box>${i + 1}</span>${pips(i + 1, 9)}</div>`}${last && i === slots - 1 ? `<div style="position:absolute;right:10px;top:10px">${last}</div>` : ''}</div>`;
  const card = (c, j) => `<div class="vk-cell vk-white" data-dk-box data-svp-card="${esc(c.w)}"${open ? '' : ` data-svp-n="${c.n}"`} style="width:${cwid}px;height:${h}px;flex-shrink:0;border:2.5px dashed ${T.inkSoft};border-radius:4px;padding:6px">${fit(c.p, cwid - 20, h - 18, mix ? v + j : v)}</div>`;
  return `<div data-svp-glue="${slots}"${open ? ' data-svp-open="1"' : ''} style="display:flex;width:${W}px;justify-content:space-between">${col(Array.from({ length: slots }, (_, i) => slot(i)).join(''))}<div style="width:${mid}px;height:${avail}px;display:flex;flex-direction:column;align-items:center;flex-shrink:0">${scissors(32)}<div style="flex:1 1 auto;border-left:3px dashed ${T.inkSoft}"></div></div>${col(cards.map(card).join(''))}</div>`;
}
/** cards in a new order: order = the places as printed from the top */
const shuffled = (steps, order) => order.map((i) => ({ ...steps[i], n: i + 1 }));
/** never 1, 2, 3 …; copy after copy another order */
/* four cards and more: the first step moves from place to place, copy after copy, so that its place tells nothing */
const orderOf = (n, ctx, step = 1, add = 0) => {
  if (n < 4) return K.nth(K.orders(n), ctx, step, add);
  const v = K.noOf(ctx) - 1, at = [2, 0, 3, 1, 4, 5].filter((p) => p < n)[(v + add) % n], L = K.orders(n).filter((a) => a.indexOf(0) === at && a.filter((x, i) => x !== i).length >= n - 1);
  return L[(Math.floor(v / n) + (v % n) * step + add * 3) % L.length];
};
/** lines from the left to the right. left, right: [{ id, html(w, h) }] */
function lines(left, right, { avail = 740, leftW = 236, rightW = 236 } = {}) {
  const n = Math.max(left.length, right.length), gap = 12, h = Math.floor((avail - (n - 1) * gap) / n), knob = (s) => `<span data-dk-box data-dk-overhang="1" style="position:absolute;${s}:-22px;top:50%;margin-top:-9px;width:18px;height:18px;border-radius:50%;background:${T.coral};border:2.5px solid ${T.ink};box-sizing:border-box"></span>`;
  const side = (list, w, k) => `<div style="display:flex;flex-direction:column;justify-content:space-between;width:${w}px;height:${avail}px">${list.map((x) => `<div style="position:relative">${cell(x.html(w - 26, h - 18), `height:${h}px;padding:7px`, `data-svp-${k}="${esc(x.id)}"`)}${knob(k === 'from' ? 'right' : 'left')}</div>`).join('')}</div>`;
  return `<div data-svp-lines="1" style="display:flex;justify-content:space-between;width:${W}px">${side(left, leftW, 'from')}${side(right, rightW, 'to')}</div>`;
}
/** the order of the right side: nothing lies opposite its partner (two pairs: always reversed), copy after copy another one */
const across = (list, ctx, step = 1) => { const n = list.length, o = n === 2 ? [[1, 0]] : K.deranged(n); return K.nth(o, ctx, step).map((i) => list[i]); };
/** things in a cell and rings to colour under them, as many as there are things */
function countRows(list, { avail = 740, of = 5, plankOn = false } = {}) {
  const n = list.length, gap = 14, h = Math.floor((avail - (n - 1) * gap) / n), rp = Math.min(48, Math.round(h * 0.24));
  return `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${W}px">${list.map((r) => cell(`<div style="display:flex;align-items:flex-end;justify-content:center;gap:10px;width:100%;height:${h - rp - 36}px;box-sizing:border-box;${plankOn ? plank : ''}">${r.html(W - 40, h - rp - 36 - (plankOn ? 14 : 0))}</div>${ringRow(of, rp, 16)}`, `height:${h}px;flex-direction:column;gap:10px;padding:8px`, `data-svp-count="${r.n}" data-svp-of="${of}" data-svp-thing="${esc(r.w)}"`)).join('')}</div>`;
}
/** many of one picture in a line that fits */
const many = (p, n, max) => (w, h) => { const px = Math.min(max, h, Math.floor((w - (n - 1) * 10) / n)); return Array.from({ length: n }, () => fit(p, px, px)).join(''); };
/** a dashed box to draw in, with a name on it if wanted; height in px */
const frame = (h, { lab = '', w = W, inner = '' } = {}) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="width:${w}px;height:${h}px;flex-shrink:0;overflow:hidden">${inner}${lab ? `<span class="vk-label" data-dk-box style="position:absolute;left:12px;top:8px;font-size:19px;line-height:23px">${esc(lab)}</span>` : ''}</div>`;
/** ideas to look at: small pictures in a row; no task */
const ideas = (ps, h = 118, v = 0) => `<div data-svp-ideas="1" style="display:flex;gap:10px;width:${W}px">${ps.map((p, i) => cell(fit(p, Math.floor((W - (ps.length - 1) * 10) / ps.length) - 14, h - 14, v + i), `flex:1 1 0;height:${h}px;padding:5px;background:${T.cream}`, '', 'vk-cell')).join('')}</div>`;

/* ---------------------------------------------------------------- the adult's page */
/** L = the words of the language: { adult, how, read, key, talk, think } (bank.lbl) */
function page(L, title, html, meta, parts) {
  const P = [['how', false], ['read', true], ['key', false], ['talk', true], ['think', false]].filter(([k]) => parts[k]).map(([k, aloud]) => ({ label: L[k], text: Array.isArray(parts[k]) ? K.list(k === 'read' ? parts[k].map((x) => x.charAt(0).toUpperCase() + x.slice(1)) : parts[k]) : parts[k], aloud }));
  const t = K.teacher(title, P);
  return { html, meta: { ...meta, ...(parts.key ? { facit: Array.isArray(parts.key) ? parts.key.join(' / ') : parts.key } : {}) }, extraPages: [{ ...t, title: t.title.replace(/^[^:]*:/, L.adult + ':') }] };
}

/* ---------------------------------------------------------------- the render check */
function svpVerifyInPage() {
  const f = [], R = document.querySelector('[data-dk^="svk-"]'); if (!R) return ['no root'];
  const rect = (e) => e.getBoundingClientRect();
  R.querySelectorAll('[data-svp-card]').forEach((c) => { const b = rect(c); R.querySelectorAll('[data-svp-slot]').forEach((s) => { const q = rect(s); if (q.width < b.width - 1 || q.height < b.height - 1) f.push(`a place ${Math.round(q.width)} x ${Math.round(q.height)} is smaller than its picture ${Math.round(b.width)} x ${Math.round(b.height)}`); }); });
  R.querySelectorAll('[data-svp-count]').forEach((c) => { const n = c.querySelectorAll('.vk-dot').length; if (n < Number(c.dataset.svpCount)) f.push(`${n} rings for ${c.dataset.svpCount} things`); if (n !== Number(c.dataset.svpOf)) f.push('the number of rings is not the one given'); });
  R.querySelectorAll('.vk-dot').forEach((d) => { const b = rect(d); if (b.width < 30 || Math.abs(b.width - b.height) > 1) f.push(`a ring ${Math.round(b.width)} x ${Math.round(b.height)}`); });
  R.querySelectorAll('[data-vk-opt]').forEach((o) => { const b = rect(o); if (b.width < 90 || b.height < 90) f.push(`a choice ${Math.round(b.width)} x ${Math.round(b.height)}: too small for a crayon`); });
  const words = [...R.querySelectorAll('.vk-label, .vk-small, .vk-word')].map((e) => e.textContent); if (words.length > 12) f.push(words.length + ' words on a page for children who do not read');
  return [...new Set(f)];
}
const verify = async (p) => [].concat(await K.verify(p), await p.evaluate(svpVerifyInPage));

module.exports = { ...K, K0: K, A, ROW, fit, isScene, ring, ringRow, heart, arrow, scissors, pips, plank, pairs, grid, glue, shuffled, orderOf, lines, across, countRows, many, frame, ideas, page, verify };
