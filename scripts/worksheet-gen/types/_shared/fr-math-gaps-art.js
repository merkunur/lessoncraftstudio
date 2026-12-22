/**
 * fr-math-gaps-art.js — the drawings of Batch fr-math-gaps (French maths, GS to CE2; Daily Teaching System, 2026-12-22), on top
 * of math-de-c2-art.js (only imported: base ten, solids, nets, cube buildings). Every number a drawing shows stands in a data
 * attribute, so the gate reads the drawing and not the source. Real lengths: 1 cm = CM px (96 px to the inch, printed at 100 %).
 */
'use strict';
const A = require('./math-de-c2-art.js');
const clockSvg = require('../../primitives/clock.js');
const { svg, txt, f1, T, esc } = A;
const CM = 96 / 2.54, MM = CM / 10;
const INK = T.ink, NN = '\u202f';
const C = { blue: '#3F78C8', blueD: '#2C5A99', red: '#D9483B', redD: '#A8342A', yel: '#F2C14E', yelD: '#C99A2E', grn: '#5FA35A', grnD: '#43803F', wood: '#C98F55', woodD: '#8E5F31', soft: '#E6F1EE', paper: '#CFE3EA' };
const nf = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NN);
const line = (x1, y1, x2, y2, o = {}) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linecap="${o.cap || 'round'}"/>`;
const rect = (x, y, w, h, o = {}) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${o.r || 0}" fill="${o.f || '#FFFFFF'}" stroke="${o.c || INK}" stroke-width="${o.w === undefined ? 2 : o.w}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const circ = (x, y, r, o = {}) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${o.f || 'none'}" stroke="${o.c || INK}" stroke-width="${o.w === undefined ? 2 : o.w}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const poly = (pts, o = {}) => `<polygon points="${pts.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ')}" fill="${o.f || 'none'}" stroke="${o.c || INK}" stroke-width="${o.w || 2}" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const label = (x, y, s, size, o) => txt(x, y, s, size, o);

/* ------------------------------------------------------------------ money in French (« c » like the live French pages) */
function coin(v, d0 = 44) {
  const d = Math.round(d0 * A.COIN_MM[v] / 25.75), c = d / 2, lab = v >= 100 ? `${v / 100}\u00a0€` : `${v}\u00a0c`;
  const [ring, mid, edge] = v <= 5 ? ['#C8743E', '#D99A6C', '#8E4E25'] : v <= 50 ? ['#E3C25A', '#EBD27F', '#A9862C'] : v === 100 ? ['#E3C25A', '#E4E4DF', '#A9862C'] : ['#D9D9D4', '#E9CD72', '#77736C'];
  return svg(d, d, circ(c, c, c - 1.5, { f: ring, c: edge, w: 2 }) + circ(c, c, c - 5, { f: mid, c: edge, w: 1 }) + txt(c, c + 0.5, lab, Math.max(11, Math.round(d * 0.31)), { fill: '#2E2A25' }), `data-fm-money="${v}" role="img" aria-label="${lab}"`);
}
const NOTE = { 5: ['#C9C6BE', '#6F6B63'], 10: ['#E9ABA5', '#A8463C'], 20: ['#A5C3EA', '#3B67A3'], 50: ['#F3C48F', '#B4752A'], 100: ['#A9D3A4', '#43803F'] };
function note(e, h = 36) { const w = Math.round(h * (1.9 + [5, 10, 20, 50, 100].indexOf(e) * 0.06)), [f, c] = NOTE[e]; return svg(w, h, rect(1, 1, w - 2, h - 2, { f, c, r: 3 }) + rect(4.5, 4.5, w - 9, h - 9, { f: 'none', c, w: 1, r: 2 }) + txt(w / 2, h / 2 + 0.5, `${e}\u00a0€`, Math.round(h * 0.42), { fill: '#2E2A25' }), `data-fm-money="${e * 100}" role="img" aria-label="${e} euros"`); }
const money = (c, o = {}) => (c >= 500 ? note(c / 100, o.nh || 34) : coin(c, o.d || 44));

/* ------------------------------------------------------------------ base ten, small, a number = one drawing */
/** the blocks of n: thousands cubes, plates, bars, units; u = px of a unit; order = 'mcdu' mixed at will; stamp = the value */
function blocks(n, o = {}) {
  const u = o.u || 5, S = 10 * u, d = o.parts || { m: Math.floor(n / 1000), c: Math.floor(n / 100) % 10, d: Math.floor(n / 10) % 10, u: n % 10 }; let x = 2, b = ''; const H = o.h || S + S * 0.42 + 6, base = H - 3, F = '#F6E2A8', E = C.woodD, thin = Math.max(0.5, u / 9);
  const cells = (X, Y, cols, rows) => { let q = rect(X, Y, cols * u, rows * u, { f: F, c: E, w: 1.4 }); for (let i = 1; i < cols; i++) q += line(X + i * u, Y, X + i * u, Y + rows * u, { c: E, w: thin, cap: 'butt' }); for (let i = 1; i < rows; i++) q += line(X, Y + i * u, X + cols * u, Y + i * u, { c: E, w: thin, cap: 'butt' }); return q; };
  const one = { m: () => { const k = S * 0.34, X = x, Y = base - S; b += poly([[X, Y], [X + k, Y - k], [X + S + k, Y - k], [X + S, Y]], { f: '#FBEFCB', c: E, w: 1.4 }) + poly([[X + S, Y], [X + S + k, Y - k], [X + S + k, base - k], [X + S, base]], { f: '#E3C67E', c: E, w: 1.4 }) + cells(X, Y, 10, 10); x += S + k + 7; }, c: () => { b += cells(x, base - S, 10, 10); x += S + 6; }, d: () => { b += cells(x, base - S, 1, 10); x += u + 4; } };
  for (const k of (o.order || 'mcd')) { for (let i = 0; i < (d[k] || 0); i++) one[k](); if (d[k]) x += 5; }
  const U = d.u || 0, per = Math.max(1, Math.floor(S / (u + 3))); for (let i = 0; i < U; i++) { b += rect(x + Math.floor(i / per) * (u + 4), base - u - (i % per) * (u + 3), u, u, { f: F, c: E, w: 1.4 }); } if (U) x += Math.ceil(U / per) * (u + 4);
  const val = (d.m || 0) * 1000 + (d.c || 0) * 100 + (d.d || 0) * 10 + U;
  return svg(x + 2, H, b, `data-fm-blocks="${val}"`);
}

/* ------------------------------------------------------------------ rulers, segments (REAL SIZE) */
/** a ruler of n cm at real size; from = the first number printed; mm: small ticks */
function ruler(n, o = {}) {
  const w = n * CM + 16, h = o.h || 34, x0 = 8; let b = rect(1, 1, w - 2, h - 2, { f: '#FBF3DD', c: C.woodD, w: 1.6, r: 3 });
  for (let i = 0; i <= n; i++) { const x = x0 + i * CM; b += line(x, 1, x, 13, { w: 1.6, cap: 'butt' }); if (i < n && o.mm !== false) for (let k = 1; k < 10; k++) b += line(x + k * MM, 1, x + k * MM, k === 5 ? 9 : 6, { w: 0.8, cap: 'butt' }); b += txt(x, h - 10, String(i), 13); }
  return svg(w, h, b, `data-fm-ruler="${n}"`);
}
/** a segment of mm millimetres with end marks, at real size, letters at will; ang in degrees */
function segment(mm, o = {}) {
  const L = mm * MM, a = (o.ang || 0) * Math.PI / 180, dx = L * Math.cos(a), dy = -L * Math.sin(a), pad = o.pad || (o.labs ? 20 : 9), w = Math.abs(dx) + 2 * pad, h = Math.abs(dy) + 2 * pad, x1 = dx >= 0 ? pad : w - pad, y1 = dy >= 0 ? pad : h - pad, x2 = x1 + dx, y2 = y1 + dy, nx = Math.sin(a) * 6, ny = Math.cos(a) * 6;
  let b = line(x1, y1, x2, y2, { w: 2.4, cap: 'butt', c: o.c }); for (const [x, y] of [[x1, y1], [x2, y2]]) b += line(x - nx, y - ny, x + nx, y + ny, { w: 2.4, cap: 'butt', c: o.c });
  if (o.labs) b += txt(x1 - (dx >= 0 ? 11 : -11), y1 - 1, o.labs[0], 15) + txt(x2 + (dx >= 0 ? 11 : -11), y2 - 1, o.labs[1], 15);
  return svg(w, h, b, `data-fm-seg="${mm}"`);
}
/** a coloured strip or thing of mm millimetres */
const strip = (mm, o = {}) => svg(mm * MM + 4, (o.h || 16) + 4, rect(2, 2, mm * MM, o.h || 16, { f: o.f || C.yel, c: o.c || C.yelD, r: 2 }), `data-fm-strip="${mm}"`);

/* ------------------------------------------------------------------ the balance Roberval */
/** l, r = pictures ('theme/noun') or { kg/g: [weights] } or a word; tilt < 0 left down, 0 level, > 0 right down */
/** the empty edge below a picture (share of its height): the thing stands on the pan, it does not float */
const SINK = { 'fruits/apple': 0.023, 'fruits/banana': 0.018, 'fruits/orange': 0.012, 'fruits/lemon': 0.162, 'classroom/book': 0.236, 'toys/ball': 0.018, 'At the Supermarket/potato': 0.18, 'At the Supermarket/pear': 0.02, 'classroom/eraser': 0.076, 'toys/doll': 0.023, 'vegetables/pumpkin': 0.066, 'At the Supermarket/pineapple': 0.02, 'fruits/coconut': 0.061, 'fruits/strawberry': 0.021, 'At the Supermarket/mushroom': 0.053, 'classroom/pencil': 0.059, 'easter/feather': 0.178, 'music/drum': 0.078, 'toys/car': 0.178, 'toys/dice': 0.025, 'At the Supermarket/onion': 0.031, 'animals/cat': 0.014, 'camping/tent': 0.236, 'camping/backpack': 0.018 };
function roberval(l, r, tilt, src, o = {}) {
  const w = o.w || 220, h = o.h || 150, cx = w / 2, by = h - 14, arm = w * 0.31, dy = tilt * 13, p = o.pic || 56, py = h * 0.6;
  const side = (x, s, y) => { const list = [].concat(s); let q = `<path d="M${f1(x - 39)} ${f1(y)} Q${f1(x)} ${f1(y + 15)} ${f1(x + 39)} ${f1(y)} Z" fill="#DDE3E8" stroke="#5F6873" stroke-width="2"/>` + line(x, y + 7, x, y + 19, { c: '#5F6873', w: 4 }); const k = list.length, wts = k > 1 && list.every((z) => typeof z === 'object'), one = k > 1 ? Math.min(p * 0.72, 78 / k + 6) : p; const sw = wts ? Math.max(...list.map((z) => z.s || (z.kg ? 30 : 22))) + 2 : 0, y0 = y; list.forEach((it, i) => { const rw = Math.floor(i / 3), inR = Math.min(3, k - rw * 3), X = wts ? x + (i - rw * 3 - (inR - 1) / 2) * sw : x + (i - (k - 1) / 2) * (one * 0.86); y = wts ? y0 - rw * (sw + 1) : y0; if (typeof it === 'string') q += `<image href="${src(it)}" x="${f1(X - one / 2)}" y="${f1(y - one + 3 + one * (SINK[it] || 0))}" width="${f1(one)}" height="${f1(one)}" data-fm-on="${esc(it)}"/>`; else { const s2 = it.s || (it.kg ? 30 : 22), lab = it.kg ? `${it.kg}\u00a0kg` : `${it.g}\u00a0g`; q += `<path d="M${f1(X - s2 * 0.5)} ${f1(y + 2)} L${f1(X - s2 * 0.42)} ${f1(y - s2 * 0.8)} L${f1(X + s2 * 0.42)} ${f1(y - s2 * 0.8)} L${f1(X + s2 * 0.5)} ${f1(y + 2)} Z" fill="#C9A24B" stroke="#7E6120" stroke-width="1.6"/><circle cx="${f1(X)}" cy="${f1(y - s2 * 0.95)}" r="4" fill="#C9A24B" stroke="#7E6120" stroke-width="1.6"/>` + txt(X, y - s2 * 0.34, lab, 10, { fill: '#2E2A25' }); } }); return q; };
  const yL = py - dy, yR = py + dy;
  const b = `<path d="M${f1(cx - 58)} ${f1(by)} L${f1(cx + 58)} ${f1(by)} L${f1(cx + 40)} ${f1(by - 13)} L${f1(cx - 40)} ${f1(by - 13)} Z" fill="#9A938A" stroke="#5F584F" stroke-width="2"/>` + rect(cx - 6, py + 16, 12, by - 13 - py - 16, { f: '#B8B1A7', c: '#5F584F' }) + line(cx - arm, yL + 19, cx + arm, yR + 19, { c: '#5F6873', w: 6 }) + circ(cx, (yL + yR) / 2 + 19, 6, { f: '#5F6873', c: '#3D444C' }) + side(cx - arm, l, yL) + side(cx + arm, r, yR);
  return svg(w, h, b, `data-fm-balance="${tilt < 0 ? 'l' : tilt > 0 ? 'r' : 'e'}"`);
}

/* ------------------------------------------------------------------ figures: points in cm (or grid units) with codes */
/** right-angle mark at B between A and C; s in px */
function corner(p, q, r, s = 11, c = C.red) { const u = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }, [ax, ay] = u(q, p), [bx, by] = u(q, r); return `<polyline points="${f1(q[0] + ax * s)},${f1(q[1] + ay * s)} ${f1(q[0] + (ax + bx) * s)},${f1(q[1] + (ay + by) * s)} ${f1(q[0] + bx * s)},${f1(q[1] + by * s)}" fill="none" stroke="${c}" stroke-width="2" data-fm-corner="1"/>`; }
/** n small strokes across the middle of a side: sides with the same strokes have the same length */
function ticks(p, q, n = 1, c = C.blue) { const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, l = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / l, uy = (q[1] - p[1]) / l; let b = ''; for (let i = 0; i < n; i++) { const k = (i - (n - 1) / 2) * 5, x = mx + ux * k, y = my + uy * k; b += line(x - uy * 6 - ux * 2, y + ux * 6 - uy * 2, x + uy * 6 + ux * 2, y - ux * 6 + uy * 2, { c, w: 2 }); } return `<g data-fm-tick="${n}">${b}</g>`; }
/** fig { pts: [[x,y]..] in units of s px, names?, right?: [i..], equal?: [[side, n]..], fill?, circle?: { c: [x,y], r }, segs?: [[p,q]..], dots?: [[x,y,name]] } */
function figure(F, s, o = {}) {
  const LB = [], tag = (x, y, t, fs, q) => { LB.push([x, y, String(t).length * fs * 0.3 + 3, fs * 0.62]); return txt(x, y, t, fs, q); };
  const pad = o.pad === undefined ? 20 : o.pad, all = [...(F.pts || []), ...(F.dots || []).map((d) => [d[0], d[1]]), ...(F.segs || []).flatMap((z) => [z[0], z[1]])]; if (F.circle) { const { c, r } = F.circle; all.push([c[0] - r, c[1] - r], [c[0] + r, c[1] + r]); }
  const x0 = Math.min(...all.map((p) => p[0])), y0 = Math.min(...all.map((p) => p[1])), w = (Math.max(...all.map((p) => p[0])) - x0) * s + 2 * pad, h = (Math.max(...all.map((p) => p[1])) - y0) * s + 2 * pad, P = ([x, y]) => [(x - x0) * s + pad, (y - y0) * s + pad];
  let b = ''; const pts = (F.pts || []).map(P), n = pts.length; if (n) b += poly(pts, { f: F.fill || 'none', w: 2.4 });
  if (F.circle) { const [cx, cy] = P(F.circle.c); b += circ(cx, cy, F.circle.r * s, { w: 2.4 }); }
  for (const [p, q, st] of F.segs || []) { const a = P(p), c = P(q); b += line(a[0], a[1], c[0], c[1], { w: 2.4, dash: st, c: st ? '#77736C' : INK }); }
  for (const [p, q, k] of F.codes || []) b += ticks(P(p), P(q), k);
  for (const i of F.right || []) b += corner(pts[(i + n - 1) % n], pts[i], pts[(i + 1) % n]);
  for (const [i, k] of F.equal || []) b += ticks(pts[i], pts[(i + 1) % n], k);
  const cx = pts.reduce((q, p) => q + p[0], 0) / (n || 1), cy = pts.reduce((q, p) => q + p[1], 0) / (n || 1);
  (F.names || []).forEach((nm, i) => { if (!nm) return; const [x, y] = pts[i], l = Math.hypot(x - cx, y - cy) || 1; b += tag(x + (x - cx) / l * 12, y + (y - cy) / l * 12, nm, 16); });
  for (const [x, y, nm, dx = 0, dy = -13] of F.dots || []) { const [X, Y] = P([x, y]); b += line(X - 5, Y - 5, X + 5, Y + 5, { w: 2, c: C.redD }) + line(X - 5, Y + 5, X + 5, Y - 5, { w: 2, c: C.redD }); if (nm) b += tag(X + dx, Y + dy, nm, 16); }
  for (const [p, q, tx] of F.dims || []) { const a = P(p), c = P(q), m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], l = Math.hypot(c[0] - a[0], c[1] - a[1]), nx = -(c[1] - a[1]) / l, ny = (c[0] - a[0]) / l, si = o.dimSide || 1; b += tag(m[0] + nx * (Math.abs(nx) > 0.7 ? 25 : 15) * si, m[1] + ny * 13 * si, tx, 14, { fill: T.teal }); }
  // no label is cut at the edge of the drawing: the frame grows on the side that needs room
  const l = Math.max(0, ...LB.map((t) => t[2] - t[0])), r = Math.max(0, ...LB.map((t) => t[0] + t[2] - w)), u = Math.max(0, ...LB.map((t) => t[3] - t[1])), d = Math.max(0, ...LB.map((t) => t[1] + t[3] - h));
  return svg(w + l + r, h + u + d, l || u ? `<g transform="translate(${f1(l)} ${f1(u)})">${b}</g>` : b, o.attrs || 'data-fm-figure="1"');
}
/** squared or dotted paper cols x rows of s px, with things on it: figs [[pts], {dash,c,close}], marks [[x,y,name]], right [[p,q,r]] */
function paper(cols, rows, s, o = {}) {
  const m = o.m === undefined ? 6 : o.m, P = ([x, y]) => [m + x * s, m + y * s]; let b = '';
  if (o.dots) { for (let i = 0; i <= cols; i++) for (let j = 0; j <= rows; j++) b += circ(m + i * s, m + j * s, 1.9, { f: '#8A857D', c: 'none', w: 0 }); } else { for (let i = 0; i <= cols; i++) b += line(m + i * s, m, m + i * s, m + rows * s, { c: '#A9CBD6', w: 1, cap: 'butt' }); for (let j = 0; j <= rows; j++) b += line(m, m + j * s, m + cols * s, m + j * s, { c: '#A9CBD6', w: 1, cap: 'butt' }); }
  for (const [pts, q = {}] of o.figs || []) { const z = pts.map(P); b += q.open ? `<polyline points="${z.map((p) => p.map(f1).join(',')).join(' ')}" fill="none" stroke="${q.c || INK}" stroke-width="${q.w || 3}" stroke-linejoin="round" stroke-linecap="round"${q.dash ? ` stroke-dasharray="${q.dash}"` : ''}/>` : poly(z, { w: q.w || 3, c: q.c, f: q.f, dash: q.dash }); }
  for (const [p, q, r] of o.right || []) b += corner(P(p), P(q), P(r), 9);
  for (const [x, y, nm, dx = 0, dy = -12] of o.marks || []) { const [X, Y] = P([x, y]); b += line(X - 5, Y - 5, X + 5, Y + 5, { c: C.redD }) + line(X - 5, Y + 5, X + 5, Y - 5, { c: C.redD }); if (nm) b += txt(X + dx, Y + dy, nm, 15); }
  return svg(cols * s + 2 * m, rows * s + 2 * m, b, `data-fm-paper="${cols}x${rows}"${o.attrs ? ' ' + o.attrs : ''}`);
}

/* ------------------------------------------------------------------ the robot on its grid */
const DIRV = { N: [0, -1], E: [1, 0], S: [0, 1], O: [-1, 0] };
/** a small robot seen from above, its nose points where it goes */
function robotAt(x, y, s, dir) { const a = { N: 0, E: 90, S: 180, O: 270 }[dir], r = s * 0.36; return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${a})" data-fm-robot="${dir}"><rect x="${f1(-r - 4)}" y="${f1(-r * 0.6)}" width="6" height="${f1(r * 1.2)}" rx="2" fill="#5F6873"/><rect x="${f1(r - 2)}" y="${f1(-r * 0.6)}" width="6" height="${f1(r * 1.2)}" rx="2" fill="#5F6873"/><rect x="${f1(-r)}" y="${f1(-r * 0.8)}" width="${f1(2 * r)}" height="${f1(r * 1.7)}" rx="5" fill="${C.yel}" stroke="${INK}" stroke-width="2"/><path d="M0 ${f1(-r * 1.3)} L${f1(r * 0.62)} ${f1(-r * 0.62)} L${f1(-r * 0.62)} ${f1(-r * 0.62)} Z" fill="${C.red}" stroke="${INK}" stroke-width="1.6"/><circle cx="${f1(-r * 0.4)}" cy="${f1(-r * 0.1)}" r="2.6" fill="${INK}"/><circle cx="${f1(r * 0.4)}" cy="${f1(-r * 0.1)}" r="2.6" fill="${INK}"/></g>`; }
/** cols x rows cells of s px; robot [c, r, dir]; pics [[c, r, 'theme/noun']]; walls [[c, r]]; path [[c,r]..]; letters [[c,r,'A']] */
function robotGrid(cols, rows, s, o, src) {
  let b = ''; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) b += rect(2 + c * s, 2 + r * s, s, s, { f: (o.walls || []).some((w) => w[0] === c && w[1] === r) ? '#8D8579' : '#FFFFFF', c: '#9A938A', w: 1.4 });
  const P = (c, r) => [2 + (c + 0.5) * s, 2 + (r + 0.5) * s];
  if (o.path) b += `<polyline points="${o.path.map(([c, r]) => P(c, r).map(f1).join(',')).join(' ')}" fill="none" stroke="${C.red}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" data-fm-path="${o.path.map((p) => p.join(',')).join(';')}"/>`;
  for (const [c, r, p] of o.pics || []) { const [x, y] = P(c, r), z = s * 0.82; b += `<image href="${src(p)}" x="${f1(x - z / 2)}" y="${f1(y - z / 2)}" width="${f1(z)}" height="${f1(z)}"/>`; }
  for (const [c, r, L] of o.letters || []) { const [x, y] = P(c, r); b += txt(x, y + 1, L, Math.round(s * 0.46)); }
  if (o.robot) { const [x, y] = P(o.robot[0], o.robot[1]); b += robotAt(x, y, s, o.robot[2]); }
  return svg(cols * s + 4, rows * s + 4, b, `data-fm-grid="${cols}x${rows}"${o.robot ? ` data-fm-start="${o.robot.join(',')}"` : ''}`);
}
/** the cell and the direction after a program: A n = avance, D / G = pivote d'un quart de tour à droite / à gauche */
function run(start, prog) { let [c, r, d] = start; const O = 'NESO', path = [[c, r]]; for (const p of prog) { if (p === 'D') d = O[(O.indexOf(d) + 1) % 4]; else if (p === 'G') d = O[(O.indexOf(d) + 3) % 4]; else for (let i = 0; i < +p; i++) { c += DIRV[d][0]; r += DIRV[d][1]; path.push([c, r]); } } return { c, r, d, path }; }

/* ------------------------------------------------------------------ containers, scales, bars */
/** a jug or a bottle with its level: v of max, ticks every step, label unit; kind 'verre' | 'carafe' | 'bouteille' | 'seau' */
function vessel(kind, fill, o = {}) {
  const w = o.w || 70, h = o.h || 96, W2 = '#BFDDF0', WD = '#4A86B5'; const sh = { verre: [[0.12, 0.1], [0.88, 0.1], [0.78, 0.96], [0.22, 0.96]], carafe: [[0.16, 0.08], [0.84, 0.08], [0.84, 0.96], [0.16, 0.96]], bouteille: [[0.4, 0.04], [0.6, 0.04], [0.6, 0.24], [0.78, 0.38], [0.78, 0.97], [0.22, 0.97], [0.22, 0.38], [0.4, 0.24]], seau: [[0.04, 0.16], [0.96, 0.16], [0.82, 0.96], [0.18, 0.96]] }[kind];
  const pts = sh.map(([x, y]) => [x * w, y * h]), top = kind === 'bouteille' ? 0.3 : sh[0][1] + 0.06, yF = h * (0.96 - fill * (0.96 - top)), id = `fmv${Math.round(fill * 1000)}${kind}${w}x${h}`;
  let b = `<clipPath id="${id}"><polygon points="${pts.map((p) => p.map(f1).join(',')).join(' ')}"/></clipPath>` + poly(pts, { f: '#FFFFFF', c: 'none' }) + `<rect x="0" y="${f1(yF)}" width="${f1(w)}" height="${f1(h)}" fill="${W2}" clip-path="url(#${id})"/>` + (fill > 0 && fill < 1 ? `<g clip-path="url(#${id})">${line(0, yF, w, yF, { c: WD, w: 2 })}</g>` : '') + poly(pts, { c: '#5F6873', w: 2.4 });
  if (o.grad) { const { n, lab, every = 1 } = o.grad; for (let i = 1; i <= n; i++) { const y = h * (0.96 - (i / n) * (0.96 - top)); b += line(w * 0.16, y, w * (i % every === 0 ? 0.36 : 0.27), y, { w: 1.6, cap: 'butt' }); if (i % every === 0) b += txt(w * 0.16 - 5, y + 0.5, lab(i), 13, { anchor: 'end' }); } }
  if (kind === 'carafe') b += `<path d="M${f1(w * 0.84)} ${f1(h * 0.28)} q${f1(w * 0.2)} ${f1(h * 0.04)} ${f1(w * 0.14)} ${f1(h * 0.24)} q${f1(-w * 0.03)} ${f1(h * 0.12)} ${f1(-w * 0.14)} ${f1(h * 0.13)}" fill="none" stroke="#5F6873" stroke-width="3"/>`;
  if (kind === 'seau') b += `<path d="M${f1(w * 0.06)} ${f1(h * 0.17)} Q${f1(w * 0.5)} ${f1(-h * 0.16 + 4)} ${f1(w * 0.94)} ${f1(h * 0.17)}" fill="none" stroke="#5F6873" stroke-width="2.4"/>`;
  return o.grad ? svg(w + 34, h, `<g transform="translate(34 0)">${b}</g>`, `data-fm-vessel="${kind}" data-fm-fill="${f1(fill * 100)}"`) : svg(w, h, b, `data-fm-vessel="${kind}" data-fm-fill="${f1(fill * 100)}"`);
}
/** a bar model: rows [[{ v, w, q? }...]] widths in shares; total on top as a brace */
function bars(rows, o = {}) {
  const w = o.w || 420, bh = o.bh || 25, tot = o.total !== undefined;
  const ql = typeof o.total === 'string' ? 18 : 0; let y = tot ? 26 + ql : 3, b = ''; const all = Math.max(...rows.map((r) => r.parts.reduce((s, p) => s + p.w, 0))), x0 = o.names ? 96 : 3, U = (w - x0 - 6) / all;
  if (ql) b += txt((x0 + w - 3) / 2, 10, o.total, 17); if (tot) b += `<path${ql ? ` transform="translate(0 ${ql})"` : ''} d="M${x0} 24 q0 -8 8 -8 H${f1((x0 + w - 3) / 2 - 7)} q7 0 7 -7 q0 7 7 7 H${f1(w - 11)} q8 0 8 8" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
  rows.forEach((r) => { let x = x0; if (o.names) b += txt(2, y + bh / 2 + 1, r.name, 14, { anchor: 'start' }); r.parts.forEach((p) => { b += rect(x, y, p.w * U, bh, { f: p.f || (p.dash ? '#FFFFFF' : T.tealSoft), c: INK, w: 1.8, dash: p.dash ? '5 4' : '' }); if (p.v !== undefined) b += txt(x + p.w * U / 2, y + bh / 2 + 1, String(p.v), 16); x += p.w * U; }); y += bh + 7; });
  return svg(w, y, b, 'data-fm-bars="1"');
}
/** a plan of a room: things [{ k, x, y, w, h, lab }] in px; k = table | meuble | porte | fenetre | tableau */
function room(w, h, things, o = {}) {
  let b = rect(3, 3, w - 6, h - 6, { f: '#FBF8F1', w: 4 });
  for (const t of things) { const { k, x, y } = t; const f = { table: '#EBD3AE', meuble: '#CFE0EC', tableau: '#4F7F6B', bureau: '#DDB98A' }[k];
    if (k === 'porte') { b += t.v ? rect(x - 4, y, 8, t.h, { f: '#FFFFFF', c: C.redD, w: 2 }) : rect(x, y - 4, t.w, 8, { f: '#FFFFFF', c: C.redD, w: 2 }); } else if (k === 'fenetre') b += t.v ? rect(x - 4, y, 8, t.h, { f: '#BFDDF0', c: C.blueD, w: 2 }) : rect(x, y - 4, t.w, 8, { f: '#BFDDF0', c: C.blueD, w: 2 }); else b += rect(x, y, t.w, t.h, { f: t.f || f, r: 4, w: 1.8 });
    if (t.lab) [].concat(t.lab).forEach((s, i, l) => { b += txt(x + (t.w || 0) / 2 + (t.lx || 0), y + (t.h || 0) / 2 + 1 + (i - (l.length - 1) / 2) * 14 + (t.ly || 0), s, t.fs || 13, { fill: k === 'tableau' ? '#FFFFFF' : INK }); }); }
  return svg(w, h, b, `data-fm-room="1"${o.attrs ? ' ' + o.attrs : ''}`);
}
const clock = (h, m, size = 104, hands = 'both') => clockSvg({ h, m, size, hands, minuteMarks: true }).svg;

module.exports = { ...A, A, CM, MM, C, NN, nf, line, rect, circ, poly, label, coin, note, money, blocks, ruler, segment, strip, roberval, corner, ticks, figure, paper, robotGrid, robotAt, run, DIRV, vessel, bars, room, clock };
