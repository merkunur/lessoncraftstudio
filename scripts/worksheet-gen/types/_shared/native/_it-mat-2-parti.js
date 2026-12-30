/**
 * _it-mat-2-parti.js: parts that several page modules of batch it-mat-2 share: lettered cards, lines of a problem, additions in colonna on
 * quadretti, tables with gaps, sì / no and V / F.
 */
'use strict';
const K = require('./_it-mat-2-kit.js');
const { T, W, NB, esc, tie, page, card, cols, col, row, text, fact, box, eq, choice, lab, note, lines, svg, tx } = K;
const INK = T.ink;
/** which of the five contents this copy prints */
const V = () => (page().v - 1) % 5 + 1, th = (L) => L[V() - 1];
const mid = (html, st = '') => `<div style="display:flex;align-items:center;justify-content:center;line-height:0;${st}">${html}</div>`;
/** a lettered card; f is called after the letter, so that its key stands under the letter */
const voce = (i, f, o = {}) => { const l = lab(i); return card(l + f(), { h: o.h || 54, w: o.w, st: `${o.top ? 'align-items:flex-start;' : ''}${o.st || ''}` }); };
const griglia = (L, f, n = 2, o = {}) => cols(L.map((x, i) => voce(i + (o.from || 0), () => f(x, i), o)), n, o.gap || 9);
/** a word in small teal letters in front of its place */
const nome = (s, w = 150) => `<div data-im-box style="width:${w}px;flex-shrink:0;font-weight:800;font-size:14px;line-height:18px;letter-spacing:.3px;color:${T.teal}">${esc(s)}</div>`;
const riga = (s, html, w = 168) => row([nome(s, w), html], 8, 'min-height:40px');
/** a problem: the text, then its lines */
const prob = (i, testo, righe, o = {}) => { const l = i === null ? '' : lab(i), w = (o.w || W) - 28 - (i === null ? 0 : 34); return card(`<div style="display:flex;flex-direction:column;gap:${o.gap || 8}px;width:100%">${row([l, text(testo, { w, fs: o.fs })], 8, 'align-items:flex-start')}${righe().map((r) => `<div style="padding-left:${i === null ? 0 : 32}px">${r}</div>`).join('')}</div>`, { h: o.h, w: o.w }); };
/** a number with its word: [12] figurine */
const quanto = (key, w, o = {}) => row([o.pre ? text(o.pre) : '', box(String(key), { w: o.w || 58, h: 38, fact: o.fact }), w ? text(w) : ''], 8);
const conta = (key, w, o = {}) => { note(o.key || `${key}${w ? ' ' + w : ''}`); return quanto(key, w, o); };
const siNo = (yes, o = {}) => choice(['sì', 'no'], yes ? 'sì' : 'no', { minW: 52, gap: 9, nw: 1, ...o });
const vf = (yes, o = {}) => choice(['V', 'F'], yes ? 'V' : 'F', { minW: 44, gap: 9, nw: 1, ...o });

/* ------------------------------------------------------------------ in colonna: one digit in one quadretto */
const Q = 36, QC = '#A9CBD6';
const cella = (inner, st = '', at = '') => `<div${at} style="box-sizing:border-box;width:${Q}px;height:${Q}px;border:1px solid ${QC};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:23px;line-height:28px;${st}">${inner}</div>`;
/** n = the addends; o.rip = place for the riporto; o.ris false = the sum is printed (o.sum, may be wrong) */
function colonna(n, o = {}) {
  const s = n.reduce((a, b) => a + b, 0), u = n.reduce((a, b) => a + b % 10, 0), r = Math.floor(u / 10), dg = (x) => [x > 9 ? String(Math.floor(x / 10)) : '', String(x % 10)], shown = o.sum === undefined ? null : dg(o.sum), A = dg(s);
  const line = (a, st = '') => `<div style="display:flex">${a.join('')}</div>`, key = (k) => cella('', `background:#FFFFFF;border:2.2px solid ${INK};border-radius:6px;`, ` data-im-box data-im-key="${k}"`);
  void line; const L = [];
  L.push([cella('', 'border-color:transparent;height:22px'), ...['da', 'u'].map((x) => cella(`<span style="font-weight:800;font-size:15px;line-height:18px;color:${T.teal}">${x}</span>`, 'border-color:transparent;height:22px'))]);
  if (o.rip) L.push([cella('', 'height:32px'), `<div data-im-box data-im-key="${r || ''}" data-im-rip="1" style="box-sizing:border-box;width:${Q}px;height:32px;border:1px solid ${QC};display:flex;align-items:center;justify-content:center"><span style="display:block;box-sizing:border-box;width:27px;height:27px;border-radius:50%;border:2px dashed ${T.coral};background:#FFFFFF"></span></div>`, cella('', 'height:32px')]);
  n.forEach((x, i) => { const [d, c] = dg(x), last = i === n.length - 1, bb = last ? `border-bottom:3px solid ${INK};` : ''; L.push([cella(last ? '+' : '', bb), cella(d, bb), cella(c, bb)]); });
  L.push([cella(''), ...(shown ? shown.map((x) => cella(x)) : A.map(key))]);
  if (!o.nokey) note(`${n.join(' + ')} = ${s}${o.rip ? (r ? ', con il riporto' : ', senza riporto') : ''}`);
  return `<div data-im-col="${n.join(',')}"${fact({ t: 'colonna', n, ...(shown ? { sum: o.sum } : {}), ...(o.rip ? { rip: 1 } : {}) })} style="display:inline-flex;flex-direction:column;flex-shrink:0">${L.map((x) => `<div style="display:flex">${x.join('')}</div>`).join('')}</div>`;
}

/* ------------------------------------------------------------------ a table: heads and cells; a cell [x] is a box with the key x */
function tavola(rows, o = {}) {
  const w = o.w || [], h = o.h || 34, fs = o.fs || 18;
  const cell = (x, i, j) => { const m = typeof x === 'string' && /^\[(.*)\]$/.exec(x), head = i === 0 || (j === 0 && !o.nohead), bg = head ? T.cream : '#FFFFFF', st = `box-sizing:border-box;width:${w[j] || w[w.length - 1] || 60}px;height:${i === 0 && o.h0 ? o.h0 : h}px;border:1.6px solid ${T.inkSoft};margin:0 -1.6px -1.6px 0;display:flex;align-items:center;justify-content:${j === 0 && o.left ? 'flex-start;padding-left:9px' : 'center'};background:${bg};font-weight:${head ? 800 : 700};font-size:${head && o.hfs ? o.hfs : fs}px;line-height:${fs + 5}px;text-align:center`; if (m) return `<div style="${st}" data-im-box ${m[1] === '?' ? 'data-im-free="1"' : `data-im-key="${esc(m[1])}"`}></div>`; if (typeof x !== 'object') page().printed.push(String(x)); return `<div style="${st}" data-im-box>${x && x.html ? x.html : esc(tie(String(x)))}</div>`; };
  return `<div data-im-tab="1"${fact(o.fact)} style="display:inline-flex;flex-direction:column;padding:0 1.6px 1.6px 0;flex-shrink:0">${rows.map((r, i) => `<div style="display:flex">${r.map((x, j) => cell(x, i, j)).join('')}</div>`).join('')}</div>`;
}
/** a bubble beside the portrait of the child who speaks */
const dice = (i, inner, o = {}) => row([`<div style="flex-shrink:0;line-height:0">${K.colm([K.kid(i, o.px || 62), text(K.KIDS[i], { fs: 15 })], 2)}</div>`, `<div class="im-r" data-im-box style="flex:1 1 auto;display:flex;align-items:center;min-height:${o.h || 60}px;padding:7px 14px;gap:14px;${o.st || ''}">${inner}</div>`], 10, 'width:100%');
const op = (s, o = {}) => eq(s, { nokey: 1, ...o });
/** a printed calculation that stands only to be read (it may be wrong) */
const letta = (s, fs = 21, o = {}) => eq(s, { nokey: 1, plain: 1, fs, ...o });
module.exports = { K, INK, V, th, mid, voce, griglia, nome, riga, prob, quanto, conta, siNo, vf, colonna, tavola, dice, op, letta, Q, QC };
void svg; void tx; void lines; void NB; void col;
