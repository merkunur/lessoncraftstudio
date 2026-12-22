/**
 * _no-lit-1-deler.js: small page parts shared by the Norwegian 1. trinn pages of Batch no-lit-1 that are no letter lessons.
 */
'use strict';
const X = require('../no-lit-1-kit.js');
const P = require('../../../data/literacy/no-lit-1-bilder.js');
const { W, T, esc } = X, H2 = (W - 10) / 2;

const pc = (w, sz = 56) => (P[w] ? X.fig(P[w].p, sz) : X.fig(w, sz));
const rowCard = (i, inner, h, w = W, style = '') => X.card(X.row((i === null ? '' : X.rowNum(i)) + inner, 12, 'width:100%;' + style), w, h, 'padding:0 12px;');
const svgBox = (svg, w, h, attrs = '') => `<div data-dk-box${attrs} style="line-height:0;flex-shrink:0;width:${w}px;height:${h}px;overflow:hidden">${svg}</div>`;
const wpick = (rng, right, wrongs, pos, o = {}) => { const q = X.place(rng, right, wrongs, pos); return X.pick(q.opts, q.right, { fs: 20, h: 36, minW: 60, pad: 9, gap: 8, ...o }); };
/** pictures as options: circle the picture; words are bank words, art:x or theme/noun with a name in o.name */
const ppick = (rng, right, wrongs, pos, o = {}) => { const q = X.place(rng, right, wrongs, pos), sz = o.sz || 52, nm = (w) => (o.name && o.name[w]) || w; return X.pick(q.opts.map((w) => ({ html: pc(w, sz), text: nm(w) })), q.right, { h: sz + 10, minW: sz + 22, pad: 2, gap: 10, cls: 'no-pos', ...o }); };
/** a text to read: one line per sentence, a picture beside it; numbers = the lines carry their number */
function textCard(lines, o = {}) {
  const fs = o.fs || 20, lh = o.lh || Math.round(fs * 1.45), sz = o.sz === undefined ? 96 : o.sz, hT = (o.t ? 34 : 0), h = lines.length * lh + hT + 20, inW = W - 36 - (o.p ? sz + 14 : 0);
  const body = X.col((o.t ? `<span class="no-t" data-dk-box${o.read === false ? '' : ' data-no-read="1"'} data-no-title="1" style="font-size:21px;line-height:30px;color:${T.teal}">${esc(o.t)}</span>` : '') + lines.map((s, i) => X.row((o.numbers ? `<span class="no-t" data-dk-box style="font-size:15px;line-height:${lh}px;color:${T.teal};width:18px">${i + 1}</span>` : '') + X.t(s, fs, { read: o.read, style: `line-height:${lh}px` }), 8)).join(''), 0, `width:${inW}px`);
  return X.cream(X.row(body + (o.p ? pc(o.p, sz) : ''), 14), W, h, 'padding:0 18px;', ' data-no-text="1"');
}
/** questions with options under them; items = [question, right, wrong…] */
function quiz(rng, items, o = {}) {
  const pos = X.positions(rng, items.length, Math.min(o.n || 3, items[0].length - 1));
  return X.col(items.map((q, i) => X.card(X.col(X.row(X.num(i) + X.t(q[0], o.qs || 19), 10) + `<div style="padding-left:28px">${wpick(rng, q[1], q.slice(2, o.n ? 1 + o.n : 4), Math.min(pos[i], (o.n || 3) - 1), { fs: o.fs || 18, h: o.oh || 34, calc: (o.calc || 'tekst') + ':' + (q.src || i) })}</div>`, 5), W, o.h || 82, 'padding:0 12px;')).join(''), o.gap || 6);
}
const ring = (s = 30) => `<span data-dk-box data-lc-open="1" style="display:block;flex-shrink:0;width:${s}px;height:${s}px;border:2.5px solid ${T.teal};border-radius:50%;box-sizing:border-box;background:#FFFFFF"></span>`;
/** circles to colour after practising */
const again = (n, label) => X.row(X.small(label) + Array.from({ length: n }, () => ring()).join(''), 12);
const tick = `<svg width="22" height="22" viewBox="0 0 22 22" style="display:block"><path d="M4 12 L9 17 L18 5" fill="none" stroke="${T.teal}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const cross = `<svg width="22" height="22" viewBox="0 0 22 22" style="display:block"><path d="M5 5 L17 17 M17 5 L5 17" fill="none" stroke="${T.coral}" stroke-width="3.4" stroke-linecap="round"/></svg>`;
/** yes or no, as a tick and a cross (names for the key: ja / nei) */
const jaNei = (ok, o = {}) => X.pick([{ html: tick, text: o.ja || 'ja' }, { html: cross, text: o.nei || 'nei' }], ok ? 0 : 1, { h: 36, minW: 48, pad: 4, gap: 10, ...o });
const jaNeiOrd = (ok, o = {}) => X.pick(['ja', 'nei'], ok ? 0 : 1, { h: 34, minW: 56, fs: 18, gap: 10, ...o });
const face = (m, s = 40) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40" data-lc-open="1"><circle cx="20" cy="20" r="17" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/><circle cx="14" cy="16" r="2.2" fill="${T.ink}"/><circle cx="26" cy="16" r="2.2" fill="${T.ink}"/><path d="${['M12 24 Q20 33 28 24', 'M12 26 H28', 'M12 29 Q20 21 28 29'][m]}" fill="none" stroke="${T.ink}" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const mix = (rng, list) => rng.shuffle(list.slice());
const arrow = `<span class="no-t" data-dk-box style="font-size:26px;line-height:30px;color:${T.teal}">→</span>`;
/** a numbered list of small circles with a label to colour: «Slik gjør jeg» */
const sjekk = (labels, h = 50) => X.cream(X.row(labels.map((s) => X.row(ring(26) + X.small(s), 6)).join(''), 14, 'width:100%;justify-content:space-between'), W, h, 'padding:0 14px;');
/** a sentence start and an empty line after it, on the same school line */
const start = (s, o = {}) => X.word1(s, { h: o.h || 52, w: o.w });
/** n picture cards with a box under them for the number of the order; order = the right numbers */
function ordne(rng, cards, o = {}) {
  const n = cards.length, w = Math.floor((W - (n - 1) * 8) / n), sz = o.sz || Math.min(w - 20, 120); let idx; const all = cards.map((_, i) => i);
  for (let k = 0; k < 60; k++) { idx = rng.shuffle(all.slice()); if (idx.some((x, i) => x !== i) && idx[0] !== (n === 3 ? -1 : 0) && idx.some((x, i) => x !== n - 1 - i)) break; }
  return X.row(idx.map((k) => X.card(X.col((o.html ? o.html(cards[k], sz, k) : pc(cards[k], sz)) + X.ans(k + 1, { w: 42, h: 38, calc: `${o.calc || 'rekke'}:${k + 1}` }), 6, 'align-items:center'), w, sz + (o.extra || 0) + 62, 'justify-content:center;')).join(''), 8);
}
/** a boilerplate-free way to make a page module: PAGES[id] = { fn, short, stage, aim, hint, sign } */
const builder = (PAGES, mode) => (id, args, ctx) => { const M = PAGES[id]; if (!M) throw new Error('no page ' + id); return X.buildPage(M.mode || mode, { sign: true, ...M, root: { minH: 690, ...(M.root || {}) } }, args, ctx, {}); };

module.exports = { X, P, W, T, esc, H2, pc, rowCard, svgBox, wpick, ppick, textCard, quiz, ring, again, tick, cross, jaNei, jaNeiOrd, face, mix, arrow, sjekk, start, ordne, builder };
