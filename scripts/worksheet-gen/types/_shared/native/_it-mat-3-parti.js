/**
 * _it-mat-3-parti.js: parts that the page modules of batch it-mat-3 share: lettered cards, problems with operazione and risposta, sentences with
 * boxes, operations in colonna on quadretti (+ − ×, prices with the comma), the division in the Italian layout, tables with gaps.
 */
'use strict';
const K = require('./_it-mat-3-kit.js');
const { T, W, NB, esc, tie, page, card, cols, row, text, fact, box, eq, choice, lab, note, nf } = K;
const INK = T.ink;
/** which of the five contents this copy prints */
const V = () => (page().v - 1) % 5 + 1, th = (L) => { if (L.length !== 5) throw new Error('it-mat-3: five contents, not ' + L.length + ' in ' + page().mode); return L[V() - 1]; };
const mid = (html, st = '') => `<div style="display:flex;align-items:center;justify-content:center;line-height:0;${st}">${html}</div>`;
/** a lettered card; f is called after the letter, so that its key stands under the letter */
const voce = (i, f, o = {}) => { const l = lab(i); return card(l + f(), { h: o.h || 54, w: o.w, st: `${o.top ? 'align-items:flex-start;' : ''}${o.st || ''}` }); };
const griglia = (L, f, n = 2, o = {}) => cols(L.map((x, i) => voce(i + (o.from || 0), () => f(x, i), o)), n, o.gap || 9);
/** calculations with boxes, one in each lettered card */
const conti = (L, n = 2, o = {}) => { const ks = L.flatMap((s) => [...s.matchAll(/\[([^\]]*)\]/g)].map((m) => m[1])), w = Math.max(46, 24 + Math.max(...ks.map((k) => k.length)) * 13); return griglia(L, (s) => eq(s, { fs: o.fs || 21, w, ...o.eq }), n, { h: 52, ...o }); };
/** a sentence with boxes in it: «3 u + 8 u = [11] u»; it may run over more lines; the numbers stay with the next word */
function fra(s, o = {}) {
  const fs = o.fs || 18; page().printed.push(s.replace(/\[[^\]]*\]/g, '…')); if (!o.nokey) note(o.key || s.replace(/[[\]]/g, '').replace(/ \?(?= |$)/g, ' …'));
  s = K.tie(s); const P = s.split(/(\[[^\]]*\])/); return `<div class="im-t" data-im-box data-im-fra="${esc(s.replace(/[[\]]/g, ''))}"${fact(o.fact)} style="font-size:${fs}px;line-height:${o.lh || 40}px;${o.w ? `width:${o.w}px;` : ''}${o.st || ''}">${P.map((b) => { const m = /^\[(.*)\]$/.exec(b); return m ? `<span style="white-space:nowrap">${box(m[1] === '?' ? null : m[1], { w: o.bw || (m[1] === '?' ? 60 : undefined), h: o.bh || 34, dato: o.dato })}</span>` : esc(tie(b)); }).join('')}</div>`;
}
const nome = (s, w = 100) => `<div data-im-box style="width:${w}px;flex-shrink:0;font-weight:800;font-size:15px;line-height:19px;letter-spacing:.3px;color:${T.teal}">${esc(s)}</div>`;
const segna = (w = 200, h = 34) => `<div data-im-write="1" style="width:${w}px;flex-shrink:0;border-bottom:2px solid ${T.inkSoft};height:${h}px"></div>`;
/** one line of a problem: Operazione [3.090 + 1.340]  Risposta [4.430] kg; the operation is checked by the gate (value = answer) */
const opera = (op, ris, unit, o = {}) => { if (!o.nokey) note(o.key || `${op} = ${ris}${unit ? '; ' + ris + ' ' + unit : ''}`); return row([nome(o.n1 || 'Operazione'), `<span class="im-b" data-im-box data-im-key="${esc(op)}" data-im-op="${esc(ris)}" style="width:${o.w || 176}px;height:36px"></span>`, nome(o.n2 || 'Risposta', o.w2 || 68), box(String(ris), { w: o.bw || Math.max(64, 26 + String(ris).length * 12) }), unit ? text(unit) : ''], 8, 'min-height:38px'); };
/** a problem: the text, then its lines */
const prob = (i, testo, righe, o = {}) => { const l = i === null ? '' : lab(i), w = (o.w || W) - 28 - (i === null ? 0 : 34) - (o.pw || 0); const r = righe(); return card(`<div style="display:flex;flex-direction:column;gap:${o.gap || 8}px;width:100%">${row([l, text(testo, { w, fs: o.fs }), o.pic || ''], 8, 'align-items:flex-start')}${r.filter(Boolean).map((x) => `<div style="padding-left:${i === null ? 0 : 32}px">${x}</div>`).join('')}</div>`, { h: o.h, w: o.w, st: o.st }); };
/** a number with its word: [12] figurine */
const quanto = (key, w, o = {}) => { note(o.key || `${o.pre ? o.pre + ' ' : ''}${key}${w ? ' ' + w : ''}`); return row([o.pre ? text(o.pre) : '', box(String(key), { w: o.w || Math.max(58, 26 + String(key).length * 12), h: 36, fact: o.fact, dato: o.dato }), w ? text(w) : ''], 8); };
const siNo = (yes, o = {}) => choice(['sì', 'no'], yes ? 'sì' : 'no', { minW: 52, gap: 9, nw: 1, ...o });
const vf = (yes, o = {}) => choice(['V', 'F'], yes ? 'V' : 'F', { minW: 44, gap: 9, nw: 1, ...o });
/** the options in a place that moves with the copy; k = place of the right one in copies 1 to 5 */
const giro = (right, wrong, i = 0) => { const n = wrong.length + 1, p = n === 4 ? [[0, 3, 2, 1, 3], [2, 0, 3, 1, 0], [1, 2, 0, 3, 2], [3, 1, 2, 0, 1]][i % 4][V() - 1] : [[0, 1, 2, 1, 0], [2, 0, 1, 0, 2], [1, 2, 0, 2, 1], [0, 2, 1, 1, 2]][i % 4][V() - 1] % n; const a = wrong.slice(); a.splice(p, 0, right); return a; };
const scelta = (right, wrong, i = 0, o = {}) => choice(giro(right, wrong, i), right, { nw: 1, ...o });

/* ------------------------------------------------------------------ in colonna: one digit in one quadretto */
const Q = 33, QC = '#A9CBD6';
const cella = (inner = '', st = '', at = '', w = Q) => `<div${at} style="box-sizing:border-box;width:${w}px;height:${Q}px;flex-shrink:0;border:1px solid ${QC};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:22px;line-height:27px;${st}">${inner}</div>`;
const chiave = (k, at = '', w = Q) => cella('', `background:#FFFFFF;border:2.2px solid ${INK};border-radius:6px;`, ` data-im-box data-im-key="${k}"${at}`, w);
const NOMI = ['u', 'da', 'h', 'k'];
/**
 * op + − ×; A = the numbers from top to bottom (for × the factor last); o.dec: the numbers are cents and get a comma; o.rip: empty rings for the riporto;
 * o.sum: a printed result (perhaps wrong); o.vuoti: ['1:0'] row:power of a digit that the child writes (then the result is printed); o.nomi: h da u on top
 */
function colonna(op, A, o = {}) {
  const val = op === '+' ? A.reduce((a, b) => a + b, 0) : op === '−' ? A[0] - A[1] : A[0] * A[1], R = o.sum === undefined ? val : o.sum, n = Math.max(...A.map((x) => String(x).length), String(R).length, o.dec ? 3 : 1), dg = (x) => String(x).padStart(o.dec ? 3 : 1, '0').padStart(n, ' ').split(''), shown = o.sum !== undefined || o.vuoti;
  const comma = (key) => (key ? chiave(',', ' data-im-virgola="1"', 18) : cella(',', 'align-items:flex-end;', '', 18)), blank = (w = Q) => cella('', '', '', w);
  const rip = []; { let c = 0; for (let p = 0; p < n - 1; p++) { const s = op === '×' ? +(dg(A[0])[n - 1 - p] || 0) * A[1] + c : A.reduce((a, x) => a + (+dg(x)[n - 1 - p] || 0), 0) + c; c = Math.floor(s / 10); rip[p + 1] = c; } }
  const put = (cells, lead) => { const c = cells.slice(); if (o.dec) c.splice(n - 2, 0, lead.comma); return `<div style="display:flex">${lead.html}${c.join('')}</div>`; }, L = [];
  if (o.nomi) L.push(put(Array.from({ length: n }, (_, i) => cella(`<span style="font-weight:800;font-size:14px;line-height:17px;color:${T.teal}">${NOMI[n - 1 - i]}</span>`, 'border-color:transparent;height:20px')), { html: cella('', 'border-color:transparent;height:20px') }));
  if (o.rip) L.push(put(Array.from({ length: n }, (_, i) => { const p = n - 1 - i, k = p === 0 || (op === '×' ? p >= String(A[0]).length : p >= Math.max(...A.map((x) => String(x).length))) ? null : rip[p] || ''; return k === null ? cella('', 'height:30px') : `<div data-im-box data-im-key="${k}" data-im-rip="1" style="box-sizing:border-box;width:${Q}px;height:30px;border:1px solid ${QC};display:flex;align-items:center;justify-content:center"><span style="display:block;box-sizing:border-box;width:25px;height:25px;border-radius:50%;border:2px dashed ${T.coral};background:#FFFFFF"></span></div>`; }), { html: cella('', 'height:30px'), comma: cella('', 'height:30px', '', 18) }));
  A.forEach((x, r) => { const last = r === A.length - 1, bb = last ? `border-bottom:3px solid ${INK};` : '', d = last && o.storto ? [...dg(x).slice(1), ' '] : dg(x), cc = d.map((c, i) => ((o.vuoti || []).includes(`${r}:${n - 1 - i}`) ? chiave(c) : cella(c === ' ' ? '' : c, bb))); const put2 = put(cc, { html: cella(last ? op : '', bb), comma: cella(',', 'align-items:flex-end;' + bb, '', 18) }); L.push(put2); });
  L.push(put(dg(R).map((c) => (c === ' ' ? blank() : shown ? cella(c) : chiave(c))), { html: cella(''), comma: comma(!shown) }));
  const f = (x) => (o.dec ? K.eur(x).replace(/\u00a0€|\u00a0cent/, '') : nf(x)), F = (x) => (o.dec ? (x / 100).toFixed(2).replace('.', ',') : nf(x)); void f;
  if (!o.nokey) note(o.key || `${A.map(F).join(` ${op} `)} = ${F(val)}`);
  return `<div data-im-col="${esc(JSON.stringify({ op, A, dec: o.dec ? 1 : 0, sum: o.sum, vuoti: o.vuoti, rip: o.rip ? 1 : 0, ...(o.storto ? { storto: 1 } : {}) }))}" style="display:inline-flex;flex-direction:column;flex-shrink:0">${L.join('')}</div>`;
}
/** an empty piece of squared paper to calculate on */
const quadretti = (c, r, q = 24) => `<div data-im-write="1" data-im-box style="width:${c * q + 1}px;height:${r * q + 1}px;flex-shrink:0;background-image:linear-gradient(${QC} 1px,transparent 1px),linear-gradient(90deg,${QC} 1px,transparent 1px);background-size:${q}px ${q}px;border-right:1px solid ${QC};border-bottom:1px solid ${QC};box-sizing:border-box"></div>`;

/* ------------------------------------------------------------------ the division in colonna, Italian layout */
/** the steps of a : b: [{ p, cur, q, m, r }]; p = the place of the last digit used */
function passiDiv(a, b) { const d = String(a).split('').map(Number), L = []; let cur = 0, on = false; d.forEach((x, p) => { cur = cur * 10 + x; if (!on && cur < b && p < d.length - 1) return; on = true; const q = Math.floor(cur / b), m = q * b; L.push({ p, cur, q, m, r: cur - m }); cur -= m; }); return L; }
/** o.guida: boxes for every number written under the dividendo; else quadretti to write on; the quoziente (and the resto) always has boxes */
function divisione(a, b, o = {}) {
  const S = passiDiv(a, b), n = String(a).length, qs = S.map((s) => s.q).join(''), rest = S[S.length - 1].r, m = Math.max(String(b).length, qs.length) + 0, rows = 1 + 2 * S.length, BL = `border-left:3px solid ${INK};`, grid = Array.from({ length: rows }, () => Array.from({ length: n + 1 }, () => null));
  String(a).split('').forEach((c, i) => { grid[0][i + 1] = [c, 0]; });
  S.forEach((s, j) => { const mm = String(s.m), r = 1 + 2 * j; mm.split('').forEach((c, i) => { grid[r][s.p + 1 - mm.length + 1 + i] = [c, 1, 1]; }); grid[r][s.p + 1 - mm.length] = ['−', 0]; const nx = S[j + 1], low = nx ? String(s.r) + String(a)[nx.p] : String(s.r), end = nx ? nx.p : s.p; low.split('').forEach((c, i) => { grid[r + 1][end + 1 - low.length + 1 + i] = [c, 1]; }); });
  const G = grid.map((R, r) => { const right = Array.from({ length: m }, (_, i) => { const L0 = i === 0 ? BL : ''; if (r === 0) return cella(String(b)[i] || '', L0 + `border-bottom:3px solid ${INK};`); if (r === 1) return qs[i] === undefined ? cella('', L0) : `<div style="${L0}box-sizing:border-box;width:${Q}px;height:${Q}px"><div data-im-box data-im-key="${qs[i]}" data-im-quo="1" style="box-sizing:border-box;width:${Q - (i ? 0 : 3)}px;height:${Q}px;background:#FFFFFF;border:2.2px solid ${INK};border-radius:6px"></div></div>`; return cella('', L0); });
    return `<div style="display:flex">${R.map((c) => (!c ? cella() : c[1] === 0 ? (c[0] === '−' && !o.guida ? cella() : cella(c[0])) : o.guida ? chiave(c[0], '') : cella())).join('')}${right.join('')}</div>`; });
  if (!o.nokey) note(o.key || `${nf(a)} : ${b} = ${qs}${rest || o.resto ? `, resto ${rest}` : ''}${o.passi === false ? '' : ` (${S.map((s) => `il ${b} nel ${s.cur} sta ${s.q} ${s.q === 1 ? 'volta' : 'volte'}, ${s.q} × ${b} = ${s.m}, ${s.cur} − ${s.m} = ${s.r}`).join('; ')})`}`);
  return `<div data-im-div="${a}:${b}" style="display:inline-flex;flex-direction:column;flex-shrink:0">${G.join('')}</div>`;
}

/* ------------------------------------------------------------------ a table: heads and cells; a cell [x] is a box with the key x */
function tavola(rows, o = {}) {
  const w = o.w || [], h = o.h || 34, fs = o.fs || 18;
  const cell = (x, i, j) => { const dt = typeof x === 'string' && x.slice(0, 2) === '[!', m = typeof x === 'string' && /^\[!?(.*)\]$/.exec(x), head = (i === 0 && !o.nohead1) || (j === 0 && !o.nohead), bg = head ? T.cream : '#FFFFFF', st = `box-sizing:border-box;width:${w[j] || w[w.length - 1] || 60}px;height:${i === 0 && o.h0 ? o.h0 : h}px;border:1.6px solid ${T.inkSoft};margin:0 -1.6px -1.6px 0;display:flex;align-items:center;justify-content:${j === 0 && o.left ? 'flex-start;padding-left:9px' : 'center'};background:${bg};font-weight:${head ? 800 : 700};font-size:${head && o.hfs ? o.hfs : fs}px;line-height:${(head && o.hfs ? o.hfs : fs) + 4}px;text-align:center`; if (m) return `<div style="${st}" data-im-box ${m[1] === '?' ? 'data-im-free="1"' : `data-im-key="${esc(m[1])}"`}${dt ? ' data-im-dato="1"' : ''}></div>`; if (typeof x !== 'object') page().printed.push(String(x)); return `<div style="${st}" data-im-box>${x && x.html ? x.html : esc(tie(String(x)))}</div>`; };
  return `<div data-im-tab="1"${fact(o.fact)} style="display:inline-flex;flex-direction:column;padding:0 1.6px 1.6px 0;flex-shrink:0">${rows.map((r, i) => `<div style="display:flex">${r.map((x, j) => cell(x, i, j)).join('')}</div>`).join('')}</div>`;
}
/** a bubble beside the portrait of the child who speaks */
const dice = (i, inner, o = {}) => row([`<div style="flex-shrink:0;line-height:0">${K.colm([K.kid(i, o.px || 58), text(K.KIDS[i], { fs: 15 })], 2)}</div>`, `<div class="im-r" data-im-box style="flex:1 1 auto;display:flex;align-items:center;min-height:${o.h || 56}px;padding:7px 14px;gap:14px;${o.st || ''}">${inner}</div>`], 10, 'width:100%');
/** a printed calculation that stands only to be read (it may be wrong) */
const letta = (s, fs = 21, o = {}) => eq(s, { nokey: 1, plain: 1, fs, ...o });
/** compare: two sides and a box for < > = */
const confronta = (a, b, s, o = {}) => { note(`${a} ${s} ${b}`); page().printed.push(a, b); return `<span data-im-line="${esc(`${a} ${s} ${b}`)}" data-im-box style="display:inline-flex;align-items:center;gap:8px;white-space:pre;font-weight:700;font-size:${o.fs || 21}px;line-height:27px;flex:1 1 auto;justify-content:center">${[a, null, b].map((x) => (x === null ? box(s, { w: 42, h: 36 }) : `<span>${esc(tie(x))}</span>`)).join('')}</span>`; };
/** numbers of the task to put in order: the keys are taken from the task */
const ordine = (L, sorted, o = {}) => { note(sorted.join(o.sep || ' < ')); const big = o.bw || 28 + Math.max(...sorted.map((x) => x.length)) * 11; return `<div${fact({ t: 'ordine', L, giu: o.giu ? 1 : 0 })} style="display:flex;flex-direction:column;gap:9px;width:100%"><div style="display:flex;gap:14px;justify-content:center">${K.row(L.map((x) => { page().printed.push(x); return `<span class="im-p" data-im-box style="font-size:20px;line-height:26px;border-radius:8px;background:${T.cream}">${esc(tie(x))}</span>`; }), 14)}</div><div style="display:flex;align-items:center;justify-content:center;gap:8px">${sorted.map((x, i) => (i ? `<span class="im-t">${o.giu ? '&gt;' : '&lt;'}</span>` : '') + box(x, { w: big, h: 38, dato: 1 })).join('')}</div></div>`; };
module.exports = { K, INK, V, th, mid, voce, griglia, conti, fra, nome, segna, opera, prob, quanto, siNo, vf, giro, scelta, colonna, quadretti, passiDiv, divisione, tavola, dice, letta, confronta, ordine, Q, QC };
void NB; void row;
