/**
 * _fi-math-2-art.js: the drawings of batch fi-math-2 (Finnish matematiikka, 2. and 3. luokka, 2026-12-24) that the shared drawing
 * files do not have in Finnish: euro coins and notes (snt), charts with axis names, a thermometer with minus degrees, number lines
 * with arrows, fraction bars and circles, a dial scale, a robot field, blocks of a program, a street map. Pure functions, svg or html
 * strings; the picture cache is only read while a page builds. What a drawing shows stands in data-m2-fact: the gate reads it.
 */
'use strict';
const A = require('../fr-math-gaps-art.js'), K = require('./_fi-math-2-kit.js');
const { svg: S, txt, line, rect, circ, poly, CM, MM, C } = A, { T, esc, nf } = K, INK = T.ink, NB = '\u00a0';
const f1 = (v) => (Math.round(v * 10) / 10).toString(), F = (o) => `data-m2-fact="${esc(JSON.stringify(o))}"`;

/* ------------------------------------------------------------------ euro */
const MMC = { 5: 21.25, 10: 19.75, 20: 22.25, 50: 24.25, 100: 23.25, 200: 25.75 };
/** a coin of v cent (5, 10, 20, 50 snt, 1 €, 2 €) in the order of the real sizes */
function kolikko(v, d0 = 50) {
  const d = Math.round(d0 * MMC[v] / 25.75), c = d / 2, lab = v >= 100 ? `${v / 100}${NB}€` : `${v}${NB}snt`;
  const [ring, mid, edge] = v === 5 ? ['#C8743E', '#D99A6C', '#8E4E25'] : v <= 50 ? ['#E3C25A', '#EBD27F', '#A9862C'] : v === 100 ? ['#E3C25A', '#E4E4DF', '#A9862C'] : ['#D9D9D4', '#E9CD72', '#77736C'];
  return S(d, d, circ(c, c, c - 1.5, { f: ring, c: edge, w: 2 }) + circ(c, c, c - (v >= 100 ? 6 : 4), { f: mid, c: edge, w: 1 }) + txt(c, c + 0.5, lab, Math.max(11, Math.round(d * (v >= 100 ? 0.33 : 0.27))), { fill: '#2E2A25' }), `data-m2-money="${v}" role="img" aria-label="${lab}"`);
}
const NOTE = { 5: ['#C9C6BE', '#6F6B63'], 10: ['#E9ABA5', '#A8463C'], 20: ['#A5C3EA', '#3B67A3'], 50: ['#F3C48F', '#B4752A'], 100: ['#A9D3A4', '#43803F'] };
const MMS = { 5: [120, 62], 10: [127, 67], 20: [133, 72], 50: [140, 77], 100: [147, 82] };
/** a note, plainly drawn (no copy of a real one), in the true colour and the true size beside the others; h0 = the height of the 50 € note */
function seteli(e, h0 = 40) { const k = h0 / 77, w = Math.round(MMS[e][0] * k), h = Math.round(MMS[e][1] * k), [f, c] = NOTE[e]; return S(w, h, rect(1, 1, w - 2, h - 2, { f, c, r: 3 }) + rect(4.5, 4.5, w - 9, h - 9, { f: 'none', c, w: 1, r: 2 }) + txt(w / 2, h / 2 + 0.5, `${e}${NB}€`, Math.round(h * 0.42), { fill: '#2E2A25' }), `data-m2-money="${e * 100}" role="img" aria-label="${e}${NB}€"`); }
const raha = (c, o = {}) => (c >= 500 ? seteli(c / 100, o.h || 40) : kolikko(c, o.d || 48));
/** a heap of money: list of cents */
const rahat = (list, o = {}) => `<div data-m2-box ${F({ rahat: list })} style="display:flex;flex-wrap:wrap;align-items:center;gap:${o.gap || 6}px;${o.w ? `width:${o.w}px;` : ''}flex-shrink:0">${list.map((c) => raha(c, o)).join('')}</div>`;
/** the fewest notes and coins for c cents; pieces = what may be used */
const vahiten = (c, pieces = [5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5]) => { const out = []; for (const p of pieces) while (c >= p) { out.push(p); c -= p; } return out; };
/** a price label */
function hintalappu(s, w = 86) { return S(w, 34, `<path d="M2 17 L14 2 H${w - 2} V32 H14 Z" fill="#FFF7E2" stroke="${T.coral}" stroke-width="2.2" stroke-linejoin="round"/>` + circ(13, 17, 2.6, { c: T.coral, w: 1.6 }) + txt((w + 14) / 2, 17.5, s, 16), `data-m2-hinta="${esc(s)}"`); }

/* ------------------------------------------------------------------ charts */
/** pylväsdiagrammi: labels under the bars, a scale of step per line; tyhja = only the squares, the child draws; x, y = names of the axes */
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
function murtopalkki(n, k, o = {}) { const w = o.w || 250, h = o.h || 34, u = (w - 4) / n; let b = ''; for (let i = 0; i < n; i++) b += rect(2 + i * u, 2, u, h - 4, { f: i < k ? (o.f || '#F6C98A') : i < k + (o.k2 || 0) ? '#A9CDE8' : '#FFFFFF', w: 1.8 }); return S(w, h, b, F({ palkki: [n, k, o.k2 || 0] })); }
/** a circle (pannukakku) of n equal parts, k coloured */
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
  for (let i = 0; i <= max / step; i++) { const x = i * step, t = a(x), big = !o.every || i % o.every === 0; b += line(c + Math.cos(t) * R * 0.98, cy + Math.sin(t) * R * 0.98, c + Math.cos(t) * R * (big ? 0.84 : 0.9), cy + Math.sin(t) * R * (big ? 0.84 : 0.9), { w: big ? 2 : 1.2, cap: 'butt' }); if (big) b += txt(c + Math.cos(t) * R * 0.66, cy + Math.sin(t) * R * 0.66, nf(x), Math.round(R * 0.26)); }
  b += txt(c, cy + R * 0.66, o.unit || 'kg', Math.round(R * 0.28), { fill: T.teal }) + line(c, cy, c + Math.cos(a(v)) * R * 0.52, cy + Math.sin(a(v)) * R * 0.52, { c: C.red, w: 3 }) + circ(c, cy, 3.6, { f: C.red, c: C.red });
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
/** where the robot stands after a program: numbers = squares forward, 'O' = käänny oikealle, 'V' = käänny vasemmalle */
function aja(start, prog) { let [c, r, d] = start; const Q = 'NESO', path = [[c, r]]; for (const p of prog) { if (p === 'O') d = Q[(Q.indexOf(d) + 1) % 4]; else if (p === 'V') d = Q[(Q.indexOf(d) + 3) % 4]; else for (let i = 0; i < p; i++) { c += DV[d][0]; r += DV[d][1]; path.push([c, r]); } } return { c, r, d, path }; }
const komento = (p) => (p === 'O' ? 'käänny oikealle' : p === 'V' ? 'käänny vasemmalle' : `liiku ${p} ${p === 1 ? 'ruutu' : 'ruutua'}`);
/** a block of a program; key: the inside is a box to fill */
const lohko = (html, o = {}) => `<div data-m2-box style="box-sizing:border-box;display:flex;align-items:center;justify-content:${o.mid ? 'center' : 'flex-start'};gap:6px;min-height:${o.h || 32}px;padding:${o.h && o.h < 27 ? 0 : 3}px 11px;border:2px solid ${o.c || '#2C5A99'};border-radius:9px;background:${o.f || '#E4EEF9'};font-weight:800;font-size:${o.fs || 16}px;line-height:21px;${o.w ? `width:${o.w}px;` : ''}">${html}</div>`;
/** the blocks of a program one below the other */
const ohjelma = (prog, o = {}) => { prog.forEach((p) => K.page().printed.push(komento(p))); return `<div data-m2-box data-m2-prog="${esc(JSON.stringify(prog))}" style="display:flex;flex-direction:column;gap:3px;flex-shrink:0">${prog.map((p, i) => lohko((o.num ? `<span style="color:${T.teal}">${i + 1}.</span>` : '') + esc(komento(p)), o)).join('')}</div>`; };
/** toista k kertaa: a frame around its blocks; kKey = the number is a box */
const toista = (k, inner, o = {}) => `<div data-m2-box style="flex-shrink:0;border:2px solid #A9862C;border-left-width:14px;border-radius:10px;background:#FFF4D6;padding:4px 6px 8px 8px;display:flex;flex-direction:column;gap:4px;${o.w ? `width:${o.w}px;box-sizing:border-box;` : ''}"><div style="display:flex;align-items:center;gap:6px;font-weight:800;font-size:16px;line-height:24px">${typeof k === 'number' ? `toista ${k}${NB}kertaa` : `toista ${k} kertaa`}</div>${inner}</div>`;
/** arrows for the plan of a drawing on squares: a line path in cells */
const viiva = (cols, rows, s, pts, o = {}) => A.paper(cols, rows, s, { figs: [[pts, { open: !o.close, c: o.c || C.blueD, w: 3.4 }]], marks: o.marks || [], attrs: F({ viiva: pts }) });

/** the inside of a ruler of N cm: the wood goes on for 4 mm behind the last number */
const viivain = (N, o) => A.ruler(N, o).replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/ width="([\d.]+)"/, (_, x) => ` width="${+x + 14}"`);
module.exports = { viivain, A, S, txt, line, rect, circ, poly, CM, MM, C, F, f1, kolikko, seteli, raha, rahat, vahiten, hintalappu, pylvaat, mittari, lukusuora, murtopalkki, ympyra, kelloVaaka, kannu, dlmitat, kentta, aja, DV, komento, lohko, ohjelma, toista, viiva };
