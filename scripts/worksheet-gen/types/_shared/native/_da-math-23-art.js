/**
 * _da-math-23-art.js: the drawings of batch da-math-23 (Danish matematik, 2. and 3. klasse, 2026-12-28): Danish coins (from _da-math-k1-art.js) and notes of
 * 50, 100, 200 and 500 kr. (the 1.000 kr. note is no longer in use), charts with axis names, thermometer, number lines, fraction bars, dial scale, measuring
 * jug, robot field and program blocks as in _fi-math-2-art.js with Danish words; own: the calculator, figures of sticks and dots, a door of cards.
 * Pure functions, svg or html strings; the picture cache is only read while a page builds. What a drawing shows stands in data-dn-fact: the gate reads it.
 */
'use strict';
const A = require('../fr-math-gaps-art.js'), K = require('./_da-math-23-kit.js');
const { svg: S, txt, line, rect, circ, poly, CM, MM, C } = A, { T, esc, nf } = K, INK = T.ink, NB = '\u00a0';
const f1 = (v) => (Math.round(v * 10) / 10).toString(), F = (o) => `data-dn-fact="${esc(JSON.stringify(o))}"`;

/* ------------------------------------------------------------------ kroner and øre: every amount in øre (50 = 50 øre, 100 = 1 kr., 5000 = 50 kr.) */
const DK = require('./_da-math-k1-art.js');
/** diameters in mm (Danmarks Nationalbank): the coins of one page keep their real relative size */
const MMC = { 50: require('../../../data/money/currencies.js').CURRENCIES.da.ore[0].mm, 100: 20.25, 200: 24.5, 500: 28.5, 1000: 23.35, 2000: 27 };
/** a coin; d0 = the diameter of the 5 krone in px */
const kolikko = (v, d0 = 50) => DK.coin(v / 100, d0 / 28.5).replace(/data-dm-money="[^"]*"/, `data-dn-money="${v}"`).replace('data-dm-box', 'data-dn-box').replace(/ data-dm-mm="[^"]*"/, '');
/** a note, plainly drawn (no copy of a real one), in the true colour and with the true width beside the others (all 72 mm high) */
const NOTE = { 50: ['#D9CBE6', '#7A5A9B', 125], 100: ['#F6DDA6', '#B9822B', 135], 200: ['#C9E2C0', '#4F8646', 145], 500: ['#C2D7EE', '#3F6CA6', 155] };
function seteli(e, h0 = 40) {
  const [f, c, mm] = NOTE[e], h = Math.round(h0), w = Math.round(h * mm / 72), W2 = w / 2;
  return S(w, h, rect(1, 1, w - 2, h - 2, { f, c, r: 3 }) + rect(4, 4, w - 8, h - 8, { f: 'none', c, w: 1, r: 2 }) + `<path d="M7 ${f1(h * 0.8)} Q${f1(W2)} ${f1(h * 0.42)} ${w - 7} ${f1(h * 0.8)}" fill="none" stroke="${c}" stroke-width="1.4" opacity="0.45"/>` + txt(W2, h / 2 + 0.5, `${e}${NB}kr.`, Math.round(h * 0.4), { fill: '#2E2A25' }), `data-dn-money="${e * 100}" role="img" aria-label="${e}${NB}kr."`);
}
const raha = (c, o = {}) => (c >= 5000 ? seteli(c / 100, o.h || 40) : kolikko(c, o.d || 48));
/** a heap of money: list of øre */
const rahat = (list, o = {}) => `<div data-dn-box ${F({ rahat: list })} style="display:flex;flex-wrap:wrap;align-items:center;gap:${o.gap || 6}px;${o.w ? `width:${o.w}px;` : ''}flex-shrink:0">${list.map((c) => raha(c, o)).join('')}</div>`;
/** the fewest notes and coins for c øre; pieces = what may be used */
const vahiten = (c, pieces = [50000, 20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50]) => { const out = []; for (const p of pieces) while (c >= p) { out.push(p); c -= p; } return out; };
/** a price label */
function hintalappu(s, w = 86) { return S(w, 34, `<path d="M2 17 L14 2 H${w - 2} V32 H14 Z" fill="#FFF7E2" stroke="${T.coral}" stroke-width="2.2" stroke-linejoin="round"/>` + circ(13, 17, 2.6, { c: T.coral, w: 1.6 }) + txt((w + 14) / 2, 17.5, s, 16), `data-dn-hinta="${esc(s)}"`); }

/* ------------------------------------------------------------------ charts */
/** søjlediagram: labels under the bars, a scale of step per line; tyhja = only the squares, the child draws; x, y = names of the axes */
function pylvaat(values, labels, o = {}) {
  const step = o.step || 1, n = values.length, bw = o.bw || 64, top = o.top || Math.ceil(Math.max(...values) / step) + 1, rh = o.rh || 20, x0 = 52, y0 = o.y ? 26 : 12, w = x0 + n * bw + 12, ph = top * rh, h = y0 + ph + 28 + (o.x ? 20 : 0);
  let b = ''; const Y = (v) => y0 + ph - (v / step) * rh;
  for (let k = 0; k <= top; k++) { b += line(x0, y0 + ph - k * rh, x0 + n * bw, y0 + ph - k * rh, { c: '#CFC6B6', w: 1.2, cap: 'butt' }); if (!o.every || k % o.every === 0) b += txt(x0 - 8, y0 + ph - k * rh, nf(k * step), 14, { anchor: 'end' }); }
  values.forEach((v, i) => { const X = x0 + i * bw + bw * 0.19, bb = bw * 0.62; if (!o.tyhja && !(o.puuttuu || []).includes(i)) b += rect(X, Y(v), bb, y0 + ph - Y(v), { f: [C.blue, C.yel, C.grn, C.red, '#9B6FC9', '#C98F55'][i % 6], w: 1.8 }); else b += line(X, y0 + ph - top * rh, X, y0 + ph, { c: '#CFC6B6', w: 1.2, dash: '3 4' }) + line(X + bb, y0 + ph - top * rh, X + bb, y0 + ph, { c: '#CFC6B6', w: 1.2, dash: '3 4' }); b += txt(X + bb / 2, y0 + ph + 14, labels[i], o.fs || 14); });
  b += line(x0, y0 - 6, x0, y0 + ph, { w: 2.4 }) + line(x0, y0 + ph, x0 + n * bw + 6, y0 + ph, { w: 2.4 });
  if (o.y) b += txt(6, 9, o.y, 14, { anchor: 'start', fill: T.teal }); if (o.x) b += txt(x0 + n * bw / 2, h - 9, o.x, 14, { fill: T.teal });
  return S(w, h, b, F({ pylvaat: values, nimet: labels, step, tyhja: o.tyhja ? 1 : 0, puuttuu: o.puuttuu || [] }));
}

/* ------------------------------------------------------------------ thermometer, number lines */
/** a thermometer min … max, a line for every degree, numbers at the tens; v null = empty, the child colours it */
function mittari(v, o = {}) {
  const min = o.min === undefined ? -20 : o.min, max = o.max === undefined ? 20 : o.max, u = o.u || 5.2, w = 84, y0 = 12, H = (max - min) * u, h = y0 + H + 40, Y = (t) => y0 + (max - t) * u, x = 30;
  let b = rect(x - 7, y0 - 7, 14, H + 18, { r: 7, c: INK, w: 2 }) + circ(x, y0 + H + 21, 13, { f: v === null ? '#FFFFFF' : C.red, c: INK, w: 2 });
  if (v !== null) b += `<rect x="${x - 3.6}" y="${f1(Y(v))}" width="7.2" height="${f1(y0 + H + 14 - Y(v))}" fill="${C.red}"/>`; else b += `<rect x="${x - 5.9}" y="${f1(y0 + H + 6)}" width="11.8" height="9" fill="#FFFFFF"/>`;
  for (let t = min; t <= max; t++) { const k = t % 10 === 0 ? 14 : t % 5 === 0 ? 10 : 6; b += line(x + 8, Y(t), x + 8 + k, Y(t), { w: t === 0 ? 2.6 : t % 5 === 0 ? 1.8 : 1, cap: 'butt' }); if (t % 10 === 0) b += txt(x + 26, Y(t) + 0.5, nf(t), 14, { anchor: 'start' }); }
  b += txt(x + 26, 4 + 1, '', 8);
  return S(w, h, b, F({ mittari: v, min, max }));
}
/** a number line: from min to max with a tick every step; nums = the printed numbers; pts = [{ v, l }] arrows from above with a letter */
function lukusuora(o) {
  const w = o.w || 640, x0 = 24, U = (w - 2 * x0) / (o.max - o.min), top = o.pts && o.pts.length ? 42 : 12, y = top + 10, h = y + 34, X = (v) => x0 + (v - o.min) * U, n = Math.round((o.max - o.min) / o.step);
  let b = line(8, y, w - 8, y, { w: 2.6 }) + `<path d="M${w - 16} ${y - 6} L${w - 7} ${y} L${w - 16} ${y + 6}" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
  for (let i = 0; i <= n; i++) { const v = Math.round((o.min + i * o.step) * 1000) / 1000, big = o.nums.includes(v); b += line(X(v), y - (big ? 10 : 6), X(v), y + (big ? 10 : 6), { w: big ? 2.4 : 1.5, cap: 'butt' }); if (big) b += txt(X(v), y + 23, (o.fmt || nf)(v), 15); }
  for (const p of o.pts || []) b += line(X(p.v), 24, X(p.v), y - 10, { c: C.red, w: 2.4 }) + `<path d="M${f1(X(p.v) - 5)} ${y - 17} L${f1(X(p.v))} ${y - 8} L${f1(X(p.v) + 5)} ${y - 17}" fill="none" stroke="${C.red}" stroke-width="2.4"/>` + txt(X(p.v), 12, p.l, 17, { fill: T.teal });
  return S(w, h, b, F({ suora: [o.min, o.max, o.step], pts: (o.pts || []).map((p) => [p.l, p.v]) }));
}

/* ------------------------------------------------------------------ fractions */
/** a bar of n equal parts, the first k coloured; dash = no colour */
function murtopalkki(n, k, o = {}) { const w = o.w || 250, h = o.h || 34, u = (w - 4) / n; let b = ''; for (let i = 0; i < n; i++) b += rect(2 + i * u, 2, u, h - 4, { f: i < k ? (o.f || '#F6C98A') : i < k + (o.k2 || 0) ? '#A9CDE8' : '#FFFFFF', w: 1.8 }); if (o.tyk) for (let i = o.tyk; i < n; i += o.tyk) b += line(2 + i * u, 2, 2 + i * u, h - 2, { w: 4.4 }); return S(w, h, b, F({ palkki: [n, k, o.k2 || 0] })); }
/** a circle (pandekage) of n equal parts, k coloured */
function ympyra(n, k, d = 96, o = {}) {
  const c = d / 2, r = c - 3, P = (i) => { const a = -Math.PI / 2 + (i / n) * 2 * Math.PI; return [c + r * Math.cos(a), c + r * Math.sin(a)]; }; let b = circ(c, c, r, { f: '#FFFFFF' });
  if (n > 1) for (let i = 0; i < n; i++) { const [x1, y1] = P(i), [x2, y2] = P(i + 1); if (i < k) b += `<path d="M${f1(c)} ${f1(c)} L${f1(x1)} ${f1(y1)} A${f1(r)} ${f1(r)} 0 ${n === 1 ? 1 : 0} 1 ${f1(x2)} ${f1(y2)} Z" fill="${o.f || '#F6C98A'}"/>`; } else if (k) b += circ(c, c, r, { f: '#F6C98A' });
  if (n > 1) for (let i = 0; i < n; i++) { const [x1, y1] = P(i); b += line(c, c, x1, y1, { w: 1.8 }); } b += circ(c, c, r, { w: 2.4 });
  return S(d, d, b, F({ ympyra: [n, k] }));
}

/* ------------------------------------------------------------------ scale with a dial: kg */
function kelloVaaka(v, max, o = {}) {
  const w = o.w || 128, h = w * 1.16, c = w / 2, R = w * 0.36, cy = h - R - 8, a = (x) => -Math.PI * 1.25 + (x / max) * Math.PI * 1.5, step = o.step || 1;
  let b = `<path d="M${f1(c - R * 1.25)} ${f1(h - 3)} L${f1(c - R * 0.95)} ${f1(cy - R * 0.9)} H${f1(c + R * 0.95)} L${f1(c + R * 1.25)} ${f1(h - 3)} Z" fill="#CFE0EC" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` + rect(c - 5, 13, 10, cy - R - 8, { f: '#B8B1A7' }) + rect(4, 6, w - 8, 8, { f: '#DDE3E8', r: 4 }) + circ(c, cy, R, { f: '#FFFFFF', w: 2.2 });
  for (let i = 0; i <= max / step; i++) { const x = i * step, t = a(x), big = !o.every || i % o.every === 0; b += line(c + Math.cos(t) * R * 0.98, cy + Math.sin(t) * R * 0.98, c + Math.cos(t) * R * (big ? 0.84 : 0.9), cy + Math.sin(t) * R * (big ? 0.84 : 0.9), { w: big ? 2 : 1.2, cap: 'butt' }); if (big) { const lr = max < 100 ? 0.66 : x >= 1000 ? 0.56 : 0.6; b += txt(c + Math.cos(t) * R * lr, cy + Math.sin(t) * R * lr, nf(x), Math.round(R * (max < 100 ? 0.26 : 0.2))); } }
  b += txt(c, cy + R * 0.66, o.unit || 'kg', Math.round(R * 0.28), { fill: T.teal }) + line(c, cy, c + Math.cos(a(v)) * R * (max < 100 ? 0.52 : 0.4), cy + Math.sin(a(v)) * R * (max < 100 ? 0.52 : 0.4), { c: C.red, w: 3 }) + circ(c, cy, 3.6, { f: C.red, c: C.red });
  return S(w, h, b, F({ vaaka: v, max, unit: o.unit || 'kg' }));
}

/* ------------------------------------------------------------------ litre and decilitre */
/** a measuring jug of 1 litre with a scale 1-10 dl; v dl of water */
const kannu = (v, o = {}) => A.vessel('carafe', v / 10, { w: o.w || 84, h: o.h || 128, grad: { n: 10, every: o.every || 1, lab: (i) => (i === 10 ? '1 l' : String(i)) } }).replace('<svg ', `<svg ${F({ kannu: v })} `);
/** a row of dl measures, k of n filled */
function dlmitat(k, o = {}) { const u = o.u || 30, w = k * (u + 5) + 2; let b = ''; for (let i = 0; i < k; i++) { const x = 1 + i * (u + 5); b += `<path d="M${x + 1} 3 H${x + u - 1} L${x + u - 5} ${u} H${x + 5} Z" fill="#BFDDF0" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>` + txt(x + u / 2, u * 0.55 + 1, '1', 13); } return S(w, u + 3, b, F({ dl: k })); }

/* ------------------------------------------------------------------ robot field, program blocks */
const DV = { N: [0, -1], E: [1, 0], S: [0, 1], O: [-1, 0] };
/** o: robot [c, r, dir]; pics [[c, r, 'theme/noun']]; letters [[c, r, 'A']]; walls [[c, r]]; path; numbers on the edge: axes */
function kentta(cols, rows, s, o) {
  const g = A.robotGrid(cols, rows, s, o, K.src);
  return g.replace('<svg ', `<svg ${F({ kentta: [cols, rows], robotti: o.robot || null, kirjaimet: o.letters || [], kuvat: (o.pics || []).map((p) => [p[0], p[1], p[2].split('/')[1]]), esteet: o.walls || [], reitti: o.path || null })} `);
}
/** where the robot stands after a program: numbers = squares forward, 'O' = drej til højre, 'V' = drej til venstre */
function aja(start, prog) { let [c, r, d] = start; const Q = 'NESO', path = [[c, r]]; for (const p of prog) { if (p === 'O') d = Q[(Q.indexOf(d) + 1) % 4]; else if (p === 'V') d = Q[(Q.indexOf(d) + 3) % 4]; else for (let i = 0; i < p; i++) { c += DV[d][0]; r += DV[d][1]; path.push([c, r]); } } return { c, r, d, path }; }
const komento = (p) => (p === 'O' ? 'drej til højre' : p === 'V' ? 'drej til venstre' : `gå ${p} ${p === 1 ? 'felt' : 'felter'} frem`);
/** a block of a program; key: the inside is a box to fill */
const lohko = (html, o = {}) => `<div data-dn-box style="box-sizing:border-box;display:flex;align-items:center;justify-content:${o.mid ? 'center' : 'flex-start'};gap:6px;min-height:${o.h || 32}px;padding:${o.h && o.h < 27 ? 0 : 3}px 11px;border:2px solid ${o.c || '#2C5A99'};border-radius:9px;background:${o.f || '#E4EEF9'};font-weight:800;font-size:${o.fs || 16}px;line-height:21px;${o.w ? `width:${o.w}px;` : ''}">${html}</div>`;
/** the blocks of a program one below the other */
const ohjelma = (prog, o = {}) => { prog.forEach((p) => K.page().printed.push(komento(p))); return `<div data-dn-box data-dn-prog="${esc(JSON.stringify(prog))}" style="display:flex;flex-direction:column;gap:3px;flex-shrink:0">${prog.map((p, i) => lohko((o.num ? `<span style="color:${T.teal}">${i + 1}.</span>` : '') + esc(komento(p)), o)).join('')}</div>`; };
/** gentag k gange: a frame around its blocks; kKey = the number is a box */
const toista = (k, inner, o = {}) => `<div data-dn-box style="flex-shrink:0;border:2px solid #A9862C;border-left-width:14px;border-radius:10px;background:#FFF4D6;padding:4px 6px 8px 8px;display:flex;flex-direction:column;gap:4px;${o.w ? `width:${o.w}px;box-sizing:border-box;` : ''}"><div style="display:flex;align-items:center;gap:6px;font-weight:800;font-size:16px;line-height:24px">${typeof k === 'number' ? `gentag ${k}${NB}gange` : `gentag ${k} gange`}</div>${inner}</div>`;
/** arrows for the plan of a drawing on squares: a line path in cells */
const viiva = (cols, rows, s, pts, o = {}) => A.paper(cols, rows, s, { figs: [[pts, { open: !o.close, c: o.c || C.blueD, w: 3.4 }]], marks: o.marks || [], attrs: F({ viiva: pts }) });

/** the inside of a ruler of N cm: the wood goes on for 4 mm behind the last number */
const viivain = (N, o) => A.ruler(N, o).replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/ width="([\d.]+)"/, (_, x) => ` width="${+x + 14}"`);
/* ------------------------------------------------------------------ the calculator (a plain drawing, no make) */
/** shown = what stands in the display ('' = empty: the child writes there); o.names = letters at five keys: { '=': 'a' }; o.w = width */
function lommeregner(shown, o = {}) {
  const w = 150, h = 206, K5 = [['7', '8', '9', ':'], ['4', '5', '6', '·'], ['1', '2', '3', '−'], ['0', 'C', '=', '+']], out = {};
  let b = rect(3, 3, w - 6, h - 6, { f: '#55636E', c: INK, w: 2.4, r: 12 }) + rect(13, 14, w - 26, 38, { f: '#EDF3E6', c: INK, w: 2, r: 5 }) + (shown === '' ? '' : txt(w - 22, 34, String(shown), 25, { anchor: 'end' }));
  K5.forEach((r, i) => r.forEach((k, j) => { const x = 14 + j * 31.4, y = 64 + i * 34; const op = /[^0-9]/.test(k); b += rect(x, y, 28, 28, { f: k === '=' ? '#F2C14E' : k === 'C' ? '#F0A79B' : op ? '#BFD9EE' : '#FFFFFF', c: INK, w: 1.8, r: 6 }) + txt(x + 14, y + 14.5, k, 18); out[k] = [x + 14, y + 14]; }));
  const sc = (o.w || w) / w; return S(w, h, b, `${F({ lommeregner: String(shown) })}`).replace(/width="150" height="206"/, `width="${f1(w * sc)}" height="${f1(h * sc)}"`);
}
/** one key of the calculator */
const tast = (k, s = 34) => S(s, s, rect(1.5, 1.5, s - 3, s - 3, { f: k === '=' ? '#F2C14E' : k === 'C' ? '#F0A79B' : /[^0-9]/.test(k) ? '#BFD9EE' : '#FFFFFF', c: INK, w: 2, r: 7 }) + txt(s / 2, s / 2 + 0.5, k, Math.round(s * 0.6)), F({ tast: k }));

/* ------------------------------------------------------------------ figures that grow: every figure is drawn from its rule, so its count is true */
const stk = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { c: '#B4752A', w: 4.2 }) + circ(x1, y1, 0.1, { c: '#B4752A', w: 1 });
/** kind: squares (3n+1 sticks), triangles (2n+1 sticks), houses in a row (5n+1), steps, corner, crosses and towers of tiles; returns { svg, n } */
const FIGUR = {
  kvadrater: { a: 3, b: 1, ting: 'pinde', f: (n, u) => { let b = stk(4, 4, 4, 4 + u); for (let i = 0; i < n; i++) { const x = 4 + i * u; b += stk(x, 4, x + u, 4) + stk(x, 4 + u, x + u, 4 + u) + stk(x + u, 4, x + u, 4 + u); } return [n * u + 8, u + 8, b]; } },
  trekanter: { a: 2, b: 1, ting: 'pinde', f: (n, u) => { const H = u * 0.87, P = (i) => [4 + i * u / 2, i % 2 ? 4 : 4 + H]; let b = stk(...P(0), ...P(1)); for (let i = 0; i < n; i++) b += stk(...P(i), ...P(i + 2)) + stk(...P(i + 1), ...P(i + 2)); return [(n + 1) * u / 2 + 8, H + 8, b]; } },
  huse: { a: 5, b: 0, ting: 'pinde', f: (n, u) => { let b = ''; const H = u * 0.6; for (let i = 0; i < n; i++) { const x = 4 + i * (u + 10); b += stk(x, 4 + H, x, 4 + H + u) + stk(x + u, 4 + H, x + u, 4 + H + u) + stk(x, 4 + H + u, x + u, 4 + H + u) + stk(x, 4 + H, x + u / 2, 4) + stk(x + u / 2, 4, x + u, 4 + H); } return [n * (u + 10) - 2, u + H + 8, b]; } },
  hjoerne: { a: 2, b: -1, ting: 'fliser', f: (n, u) => { let b = ''; for (let i = 0; i < n; i++) b += flise(2, 2 + i * u, u) + (i ? flise(2 + i * u, 2 + (n - 1) * u, u) : ''); return [n * u + 4, n * u + 4, b]; } },
  taarne: { a: 2, b: 0, ting: 'fliser', f: (n, u) => { let b = ''; for (let i = 0; i < n; i++) b += flise(2, 2 + i * u, u) + flise(2 + u, 2 + i * u, u); return [2 * u + 4, n * u + 4, b]; } },
  te: { a: 2, b: 1, ting: 'fliser', f: (n, u) => { let b = flise(2 + u, 2, u); for (let i = 0; i < n; i++) b += (i ? flise(2 + u, 2 + i * u, u) : flise(2, 2, u) + flise(2 + 2 * u, 2, u)); return null; } },
  kryds: { a: 4, b: 1, ting: 'fliser', f: (n, u) => { const c = 2 + n * u; let b = flise(c, c, u); for (let i = 1; i <= n; i++) b += flise(c - i * u, c, u) + flise(c + i * u, c, u) + flise(c, c - i * u, u) + flise(c, c + i * u, u); return [(2 * n + 1) * u + 4, (2 * n + 1) * u + 4, b]; } },
  tretaarn: { a: 3, b: 0, ting: 'fliser', f: (n, u) => { let b = ''; for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) b += flise(2 + j * u, 2 + i * u, u); return [3 * u + 4, n * u + 4, b]; } },
  vinge: { a: 3, b: 1, ting: 'fliser', f: (n, u) => { const c = 2 + n * u; let b = flise(c, c, u); for (let i = 1; i <= n; i++) b += flise(c - i * u, c, u) + flise(c + i * u, c, u) + flise(c, c - i * u, u); return [(2 * n + 1) * u + 4, (n + 1) * u + 4, b]; } },
};
delete FIGUR.te;
const flise = (x, y, u) => rect(x, y, u, u, { f: '#9CCBE6', c: INK, w: 1.6 });
/** figure n of a kind with its true count */
const antal = (k, n) => FIGUR[k].a * n + FIGUR[k].b;
function figur(k, n, u) { const [w, h, b] = FIGUR[k].f(n, u); return S(Math.ceil(w), Math.ceil(h), b, F({ figur: [k, n], antal: antal(k, n) })); }
module.exports = { lommeregner, tast, FIGUR, antal, figur, DK, viivain, A, S, txt, line, rect, circ, poly, CM, MM, C, F, f1, kolikko, seteli, raha, rahat, vahiten, hintalappu, pylvaat, mittari, lukusuora, murtopalkki, ympyra, kelloVaaka, kannu, dlmitat, kentta, aja, DV, komento, lohko, ohjelma, toista, viiva };
