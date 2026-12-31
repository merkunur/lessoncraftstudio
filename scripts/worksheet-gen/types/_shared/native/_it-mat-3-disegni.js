/**
 * _it-mat-3-disegni.js: the drawings of batch it-mat-3: base ten blocks, number lines, bar models, thermometer, strips of ten, points in rows, net of
 * the cube, angles and lines, figures at real size (1 cm = 37.8 px, print at 100 %), bags with marbles, tree, column chart, weights, purse, square seen
 * from above, robot grid with its commands, time line. Every drawing carries what it shows in data-im-fact, so that the gate counts it again.
 */
'use strict';
const K = require('./_it-mat-3-kit.js');
const { T, D, svg, tx, esc, tie, fact, text, row, col, page, nf, src, soldo } = K;
const INK = T.ink, CM = 96 / 2.54, f1 = (x) => Math.round(x * 10) / 10;
const RED = '#D9483B', BLU = '#3F78C8', GIA = '#F2C14E', VER = '#5FA35A', C4 = { rosso: RED, blu: BLU, giallo: GIA, verde: VER };
const L = (x1, y1, x2, y2, w = 2, c = INK, ex = '') => `<path d="M${f1(x1)} ${f1(y1)} L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"${ex}/>`;
const R = (x, y, w, h, f = '#FFFFFF', c = INK, s = 1.6, ex = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${f}" stroke="${c}" stroke-width="${s}"${ex}/>`;
const wrap = (inner, f) => `<div${fact(f)} style="line-height:0;flex-shrink:0">${inner}</div>`;

/* ---- blocks */
const blocchi = (n, u = 4, o = {}) => wrap(D.blocks(n, { u, ...(o.parts ? { parts: o.parts } : {}) }), { t: 'blocchi', n: o.parts ? o.parts.m * 1000 + o.parts.c * 100 + o.parts.d * 10 + o.parts.u : n });
/* ---- a number line lo … hi, a tick every step, a number at every lab; frecce [[value, letter]] */
function retta(lo, hi, step, lab, frecce, o = {}) {
  const w = o.w || 640, n = Math.round((hi - lo) / step), sx = 30, X = (v) => sx + (v - lo) / (hi - lo) * (w - 2 * sx), y = o.y || 48, F = o.f || ((v) => nf(+v.toFixed(1))); let b = L(8, y, w - 8, y, 2.4) + `<path d="M${w - 14} ${y - 5} L${w - 6} ${y} L${w - 14} ${y + 5}" fill="none" stroke="${INK}" stroke-width="2.2"/>`;
  for (let i = 0; i <= n; i++) { const v = lo + i * step, big = Math.abs(v / lab - Math.round(v / lab)) < 1e-6 && (o.labs ? o.labs.some((q) => Math.abs(q - v) < 1e-6) : true); b += L(X(v), y - (big ? 9 : 5), X(v), y + (big ? 9 : 5), big ? 2.2 : 1.4); if (big) { b += tx(f1(X(v)), y + 26, F(v), 15); page().printed.push(F(v)); } }
  for (const [v, l] of frecce) b += `<path d="M${f1(X(v))} ${y - 9} V${y - 26} M${f1(X(v) - 4.5)} ${y - 16} L${f1(X(v))} ${y - 9} L${f1(X(v) + 4.5)} ${y - 16}" fill="none" stroke="${RED}" stroke-width="2.4"/>` + tx(f1(X(v)), y - 31, l, 16, { c: RED });
  return svg(w, y + 34, b, { fact: { t: 'retta', lo, hi, step, frecce } });
}
/* ---- bar model: rows [[name, value, shown text]]; to scale; o.diff [text]: the piece between the two bars; o.tot: a brace over all */
function barre(rows, o = {}) {
  const w = o.w || 610, nx = o.nx || 100, bh = 30, gap = 12, max = Math.max(...rows.map((r) => r[1])), U = (w - nx - 40) / max, H = rows.length * (bh + gap) + (o.tot ? 6 : 0); let b = '';
  rows.forEach(([n, v, s, q], i) => { const y = i * (bh + gap) + 2; b += tx(nx - 8, y + 20, n, 15, { a: 'end' }); page().printed.push(n); if (q) for (let j = 0; j < q; j++) b += R(nx + j * v * U / q, y, v * U / q, bh, i ? '#BFD9EE' : '#F6D9A0') + (o.pezzi && o.pezzi[i] ? tx(nx + (j + 0.5) * v * U / q, y + 21, o.pezzi[i], 16) : ''); else b += R(nx, y, v * U, bh, i ? '#BFD9EE' : '#F6D9A0'); if (s) { b += tx(nx + v * U / 2, y + 21, s, 17); if (s !== '?') page().printed.push(s); } });
  if (o.diff) { const [i, j] = rows[0][1] < rows[1][1] ? [0, 1] : [1, 0], y = i * (bh + gap) + 2, x1 = nx + rows[i][1] * U, x2 = nx + rows[j][1] * U; b += R(x1, y, x2 - x1, bh, 'none', RED, 1.8, ' stroke-dasharray="5 4"') + (x2 - x1 > 46 ? tx((x1 + x2) / 2, y + 21, o.diff, 16, { c: RED }) : tx(x2 + 6, y + 21, o.diff, 16, { c: RED, a: 'start' })); page().printed.push(o.diff); }
  if (o.tot) { const y1 = 4, y2 = H - 14, x = w - 26; b += `<path d="M${x - 10} ${y1} q9 0 9 9 V${(y1 + y2) / 2 - 8} q0 8 8 8 q-8 0 -8 8 V${y2 - 9} q0 9 -9 9" fill="none" stroke="${INK}" stroke-width="2"/>` + tx(x + 9, (y1 + y2) / 2 + 6, o.tot, 17, { a: 'start' }); }
  return svg(w, H, b, { fact: { t: 'barre', v: rows.map((r) => r[1]), s: rows.map((r) => r[2] || ''), q: rows.map((r) => r[3] || 0), diff: o.diff || '', tot: o.tot || '' } });
}
/* ---- thermometer from lo to hi °C, liquid at v (null = empty, to colour) */
function termometro(v, o = {}) {
  const lo = o.lo === undefined ? -20 : o.lo, hi = o.hi || 20, h = o.h || 230, w = 74, y0 = 14, y1 = h - 34, Y = (t) => y1 - (t - lo) / (hi - lo) * (y1 - y0), x = 48; let b = `<rect x="${x - 8}" y="4" width="16" height="${y1 + 6}" rx="8" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>`;
  if (v !== null) b += R(x - 4.5, Y(v), 9, y1 + 12 - Y(v), RED, RED, 0); b += `<circle cx="${x}" cy="${h - 17}" r="14" fill="${RED}" stroke="${INK}" stroke-width="2"/>`;
  for (let t = lo; t <= hi; t++) { const big = t % 5 === 0; b += L(x - 9, Y(t), x - (big ? 17 : 13), Y(t), big ? 2 : 1.1); if (big) b += tx(x - 20, f1(Y(t) + 4.5), t < 0 ? '−' + -t : t, 13, { a: 'end', b: t === 0 ? 900 : 700, c: t === 0 ? BLU : INK }); } b += L(x - 9, Y(0), x + 14, Y(0), 1.6, BLU, ' stroke-dasharray="4 3"');
  return svg(w, h, b, { fact: { t: 'termometro', v, lo, hi } });
}
/* ---- a strip of n parts, k coloured */
const striscia = (n, k, w = 320, h = 40, o = {}) => svg(w + 4, h + 4, Array.from({ length: n }, (_, i) => R(2 + i * w / n, 2, w / n, h, i < k ? '#F6C98A' : i < k + (o.k2 || 0) ? '#A9CDE8' : '#FFFFFF')).join('') + `<rect x="2" y="2" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="2.6"/>`, { fact: { t: 'striscia', n, k, k2: o.k2 || 0 }, attr: o.vuota ? ' data-im-write="1"' : '' });
/* ---- r rows of c points */
const punti = (r, c, s = 22, o = {}) => svg(c * s + 6, r * s + 6, Array.from({ length: r * c }, (_, i) => `<circle cx="${f1(3 + (i % c + 0.5) * s)}" cy="${f1(3 + (Math.floor(i / c) + 0.5) * s)}" r="${f1(s * 0.32)}" fill="${o.taglio !== undefined && i % c >= o.taglio ? '#A9CDE8' : '#F2A25C'}" stroke="${INK}" stroke-width="1.3"/>`).join('') + (o.taglio !== undefined ? L(3 + o.taglio * s, 1, 3 + o.taglio * s, r * s + 5, 2.4, RED, ' stroke-dasharray="6 4"') : ''), { fact: { t: 'punti', r, c, taglio: o.taglio } });
/* ---- n groups of k things, each in its ring */
const gruppi = (n, k, o = {}) => { const s = o.s || 24, per = k > 6 ? 4 : k > 4 ? 3 : k === 4 ? 2 : k, rw = Math.ceil(k / per), w = per * s + 14, h = rw * s + 14, pr = o.per || n; return `<div${fact({ t: 'gruppi', n, k })} style="display:grid;grid-template-columns:repeat(${pr},${w}px);gap:8px;flex-shrink:0">${Array.from({ length: n }, () => svg(w, h, `<rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="${f1(Math.min(w, h) / 2.4)}" fill="#FFFFFF" stroke="${T.teal}" stroke-width="2.2"/>` + Array.from({ length: k }, (_, i) => { const r = Math.floor(i / per), m = Math.min(per, k - r * per); return `<circle cx="${f1(w / 2 + (i % per - (m - 1) / 2) * s)}" cy="${f1(h / 2 + (r - (rw - 1) / 2) * s)}" r="${f1(s * 0.33)}" fill="#F2A25C" stroke="${INK}" stroke-width="1.3"/>`; }).join(''))).join('')}</div>`; };
/* ---- squares of a net: [[c, r]]; o.lab { i: text }, o.col { i: colour }; on an empty grid o.g [C, R] */
function rete(Q, u = 24, o = {}) {
  const [GC, GR] = o.g || [Math.max(...Q.map((q) => q[0])) + 1, Math.max(...Q.map((q) => q[1])) + 1]; let b = ''; if (o.g) for (let r = 0; r < GR; r++) for (let c = 0; c < GC; c++) b += R(2 + c * u, 2 + r * u, u, u, '#FFFFFF', '#A9CBD6', 1);
  Q.forEach(([c, r], i) => { b += R(2 + c * u, 2 + r * u, u, u, (o.col || {})[i] || '#FBF3E4', INK, 2.2) + ((o.lab || {})[i] !== undefined ? tx(2 + (c + 0.5) * u, f1(2 + (r + 0.5) * u + u * 0.17), o.lab[i], Math.round(u * 0.5)) : ''); });
  return svg(GC * u + 4, GR * u + 4, b, { fact: { t: 'rete', Q, lab: o.lab, col: o.col }, attr: o.g ? ' data-im-write="1"' : '' });
}
/* ---- an angle: opening g degrees, sides of len px, turned by rot */
function angolo(g, len = 80, rot = 0, o = {}) {
  const a = (x) => x * Math.PI / 180, P = [[0, 0], [len * Math.cos(a(rot)), -len * Math.sin(a(rot))], [len * Math.cos(a(rot + g)), -len * Math.sin(a(rot + g))]], xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), m = 12, dx = m - Math.min(...xs), dy = m - Math.min(...ys), w = Math.max(...xs) + dx + m, h = Math.max(...ys) + dy + m, r = Math.min(24, len * 0.4), S = (t) => [f1(dx + r * Math.cos(a(t))), f1(dy - r * Math.sin(a(t)))];
  return svg(Math.ceil(w), Math.ceil(h), (o.arc === false ? '' : `<path d="M${S(rot).join(' ')} A${r} ${r} 0 ${g > 180 ? 1 : 0} 0 ${S(rot + g).join(' ')}" fill="none" stroke="${BLU}" stroke-width="2.6"/>`) + L(dx, dy, P[1][0] + dx, P[1][1] + dy, 2.8) + L(dx, dy, P[2][0] + dx, P[2][1] + dy, 2.8), { fact: { t: 'angolo', g, len } });
}
/* ---- two lines: angle between them (0 = parallel at distance d), first line turned by rot */
function rette(g, rot = 0, o = {}) {
  const w = o.w || 130, h = o.h || 96, a = (x) => x * Math.PI / 180, cx = w / 2, cy = h / 2, s = Math.min(w, h) / 2 - 6, ln = (x, y, t, k) => { const c = Math.cos(a(t)), q = Math.sin(a(t)), z = Math.min(Math.abs(c) > 0.02 ? (w / 2 - 6) / Math.abs(c) : 999, Math.abs(q) > 0.02 ? (h / 2 - 6) / Math.abs(q) : 999) * (g === 0 ? 0.7 : 1); return L(x - z * c, y + z * q, x + z * c, y - z * q, 3, k); };
  void s; const d = (o.d || 34) / 2, b = g === 0 ? ln(cx + d * Math.sin(a(rot)), cy + d * Math.cos(a(rot)), rot, BLU) + ln(cx - d * Math.sin(a(rot)), cy - d * Math.cos(a(rot)), rot, BLU) : ln(cx, cy, rot, BLU) + ln(cx, cy, rot + g, BLU);
  return svg(w, h, b, { fact: { t: 'rette', g } });
}
/* ---- a figure at real size: points in cm */
const figura = (F, o = {}) => wrap(D.figure(F, o.s || CM, o), { t: 'figura', ...F, s: o.s || CM });
const righello = (n, o = {}) => D.ruler(n, o);
/** a segment of mm millimetres at real size with its two letters */
const segmento = (mm, a, b, o = {}) => { const len = mm * CM / 10, y = 22, x = 14; let s = L(x, y, x + len, y, 2.6, INK, ' data-im-mm="' + mm + '" stroke-linecap="butt"').replace('stroke-linecap="round"', '') + L(x, y - 7, x, y + 7, 2) + L(x + len, y - 7, x + len, y + 7, 2) + (a ? tx(x, y - 10, a, 15) + tx(x + len, y - 10, b, 15) : ''); if (o.m) s += L(x + len / 2, y - 7, x + len / 2, y + 7, 2, RED) + tx(x + len / 2, y - 10, o.m, 15, { c: RED }); return svg(Math.ceil(len) + 28, 34, s, { fact: { t: 'segmento', mm, m: o.m ? 1 : 0 } }); };
const carta = (c, r, o = {}) => D.paper(c, r, o.s || CM, { m: 2, ...o }).replace('<svg ', `<svg data-im-carta="${c}x${r}" data-im-write="1" `);

/* ---- a bag with marbles { rosso: 3, blu: 1 }; empty = white marbles to colour */
function sacchetto(B, o = {}) {
  const L0 = Object.entries(B).flatMap(([k, n]) => Array.from({ length: n }, () => k)), order = page().rng.shuffle(L0), n = order.length, per = n > 4 ? 3 : 2, rows = Math.ceil(n / per), s = rows > 3 ? 23.5 : 27, w = 124, h = 132; let b = `<path d="M34 22 Q12 58 14 96 Q16 126 62 126 Q108 126 110 96 Q112 58 90 22 Z" fill="#F6E3C8" stroke="#A8763E" stroke-width="2.6"/><path d="M30 10 Q62 24 94 10 L90 24 Q62 34 34 24 Z" fill="#E8C795" stroke="#A8763E" stroke-width="2.2"/>` + (o.n ? tx(62, 8, '', 12) : '');
  order.forEach((k, i) => { const r = Math.floor(i / per), m = Math.min(per, n - r * per); b += `<circle cx="${f1(62 + (i % per - (m - 1) / 2) * s)}" cy="${f1(80 + (r - (rows - 1) / 2) * s)}" r="${rows > 3 ? 10.2 : 11.5}" fill="${k === 'vuota' ? '#FFFFFF' : C4[k]}" stroke="${INK}" stroke-width="1.6"/>`; });
  return svg(w, h, b, { fact: { t: 'sacchetto', B }, px: o.px, attr: o.attr });
}
/* ---- a tree: first [names], then [names]; keys = names to write are printed as empty lines */
function albero(A, B, o = {}) {
  const w = o.w || 300, h = o.h || 210, n = A.length * B.length, y0 = 14, st = (h - 8) / n, Yb = (i) => f1(y0 + i * st), Ya = (i) => f1((Yb(i * B.length) + +Yb((i + 1) * B.length - 1)) / 2), xa = 18, xb = 158; let b = '';
  A.forEach((a, i) => { b += tx(xa + 8, +Ya(i) + 5, a, 16, { a: 'start' }); page().printed.push(a); B.forEach((x, j) => { const y = +Yb(i * B.length + j); b += L(xa + 14 + a.length * 9.2, +Ya(i), xb - 6, y, 1.8, '#8A8276') + (o.vuoto && i > 0 ? L(xb, y + 7, w - 6, y + 7, 1.8) : tx(xb, y + 5, x, 16, { a: 'start' })); }); });
  return svg(w, h, b, { fact: { t: 'albero', A, B }, attr: o.vuoto ? ' data-im-write="1"' : '' });
}
/* ---- a column chart: axis with a number at every step; o.vuote [i]: columns the child draws */
function grafico(values, names, o = {}) {
  const step = o.step, top = o.top, u = o.u || 17, cw = o.cw || 76, x0 = 42, n = top / step, H = n * u, w = x0 + names.length * cw + 8, y0 = H + 10; let b = '';
  for (let i = 0; i <= n; i++) b += L(x0, y0 - i * u, w - 4, y0 - i * u, i ? 0.9 : 2.4, i ? '#B9B2A5' : INK) + (o.noasse && i ? '' : tx(x0 - 7, y0 - i * u + 5, nf(i * step), 14, { a: 'end' }));
  names.forEach((nm, i) => { const v = values[i], x = x0 + i * cw + 14; if (!(o.vuote || []).includes(i)) b += R(x, y0 - v / step * u, cw - 28, v / step * u, ['#8FB7DE', '#F2A25C', '#A7CE9B', '#F2D27A', '#C9B3DD'][i % 5], INK, 1.8); b += tx(x0 + (i + 0.5) * cw, y0 + 19, nm, 15); page().printed.push(nm); });
  return svg(w, y0 + 26, b, { fact: { t: 'grafico', values, names, step, top, vuote: o.vuote || [] }, attr: (o.vuote || []).length ? ' data-im-write="1"' : '' });
}
/* ---- weights in grams */
const peso = (g, px = 0) => { const kg = g >= 1000, t = kg ? g / 1000 : g, u = kg ? 'kg' : 'g', w0 = px || { 2000: 58, 1000: 52, 500: 45, 200: 39, 100: 35, 50: 31 }[g] || 34; page().printed.push(`${t} ${u}`); return svg(56, 60, `<path d="M20 12 a8 8 0 1 1 16 0 L36 18 H20 Z" fill="#E7C262" stroke="#8A6A1E" stroke-width="2"/><path d="M12 18 H44 L50 57 H6 Z" fill="#E7C262" stroke="#8A6A1E" stroke-width="2.2" stroke-linejoin="round"/>` + tx(28, 43, t, 17) + tx(28, 54, u, 12), { px: w0, attr: ` data-im-peso="${g}"` }); };
/* ---- a purse with coins and notes (cents) */
const borsa = (list, w, h, s = 0.8) => `<div data-im-box data-im-borsa="${list.join(',')}"${fact({ t: 'borsa', L: list })} style="box-sizing:border-box;width:${w}px;height:${h}px;background:#F6E3C8;border:2.4px solid #A8763E;border-radius:10px 10px 30px 30px;display:flex;flex-wrap:wrap;align-items:center;align-content:center;justify-content:center;gap:5px;padding:5px 10px;line-height:0;flex-shrink:0">${list.map((c) => soldo(c, s)).join('')}</div>`;

/* ---- the robot */
const DV = { N: [0, -1], E: [1, 0], S: [0, 1], O: [-1, 0] }, O4 = 'NESO';
function corri(start, prog) { let [c, r, d] = start; const via = [[c, r]]; for (const p of prog) { if (p === 'D' || p === 'G') d = O4[(O4.indexOf(d) + (p === 'D' ? 1 : 3)) % 4]; else for (let i = 0; i < p; i++) { c += DV[d][0]; r += DV[d][1]; via.push([c, r]); } } return { c, r, d, via }; }
const dentro = (via, C, R0) => via.every(([c, r]) => c >= 0 && r >= 0 && c < C && r < R0);
const comando = (p) => (p === 'D' ? 'gira a destra' : p === 'G' ? 'gira a sinistra' : `avanti ${p}`);
/** the grid with the numbers of columns (above) and rows (left), counted from 0 */
function robot(C, R0, s, o) { const g = 20; const top = `<div style="display:flex;padding-left:${g + 2}px">${Array.from({ length: C }, (_, i) => `<span style="width:${s}px;text-align:center;font-weight:800;font-size:14px;line-height:18px;color:${T.teal}">${i}</span>`).join('')}</div>`, left = `<div style="width:${g}px;padding-top:2px">${Array.from({ length: R0 }, (_, i) => `<div style="height:${s}px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;line-height:18px;color:${T.teal}">${i}</div>`).join('')}</div>`; return `<div${fact({ t: 'robot', C, R: R0, ...o.dato })} style="flex-shrink:0">${top}<div style="display:flex">${left}<div style="line-height:0">${D.robotGrid(C, R0, s, o, src)}</div></div></div>`; }
const mattone = (p, w = 160, h = 30) => `<div data-im-box style="box-sizing:border-box;width:${w}px;height:${h}px;border-radius:8px;display:flex;align-items:center;padding-left:12px;font-weight:700;font-size:17px;line-height:22px;${p === null ? `background:#FFFFFF;border:2.4px dashed ${T.coral}` : `background:${typeof p === 'number' ? '#DCE8F5' : '#FBE7C2'};border:2px solid ${typeof p === 'number' ? '#6C9BD2' : '#D9A441'}`}">${p === null ? '?' : (page().printed.push(comando(p)), comando(p))}</div>`;
const programma = (P, w = 160, o = {}) => col(P.map((p, i) => row([o.numeri === false ? '' : text(`${i + 1}`, { w: 16, fs: 16 }), mattone(p, w)], 6)), 4);
/** the block «ripeti n volte» around other blocks; n = number or a key '[4]' */
const ripeti = (n, P, w = 170) => `<div data-im-box${fact({ t: 'ripeti', n, P })} style="flex-shrink:0;border:2px solid #A9862C;border-left-width:12px;border-radius:10px;background:#FFF4D6;padding:5px 8px 8px 8px;display:flex;flex-direction:column;gap:4px;width:${w + 24}px;box-sizing:border-box">${row([text('ripeti', { fs: 17 }), String(n)[0] === '[' ? K.box(String(n).slice(1, -1), { w: 40, h: 30 }) : text(String(n), { fs: 17 }), text('volte', { fs: 17 })], 6)}${P.map((p) => mattone(p, w)).join('')}</div>`;

module.exports = { RED, BLU, GIA, VER, C4, CM, blocchi, retta, barre, termometro, striscia, punti, gruppi, rete, angolo, rette, figura, righello, segmento, carta, sacchetto, albero, grafico, peso, borsa, corri, dentro, comando, robot, mattone, programma, ripeti, wrap, line: L, rect: R };
void esc; void tie;
