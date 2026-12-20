/**
 * math-de-c4-art.js — the new drawings of Batch DE-MATH-C4 (German Mathematik, Vorschule and Klasse 1-3, 2026-12-17).
 * Drawn in code, so every number a drawing shows is the number the gate reads from its stamp. The C2 drawings
 * (math-de-c2-art.js) are only imported, never edited.
 *   hand / foot                 the measuring units of the Vorschule (an outline, no fingers counted)
 *   bodyMeasure                 a table, a bench or a rug with n hands or feet laid along it, end to end
 *   digitBox                    a digit in its Kästchen: right, mirrored, lying or too big
 *   isoBox                      a box of a × b × c unit cubes (Schrägbild, the unit lines drawn on its faces)
 *   colChart / hBarChart        a column chart (also with an axis that does not start at 0) and a bar chart
 *   shirt / trousers / cup      the pieces to combine (colour = the content, every piece named)
 *   noteBig / unitCube          a 100-€ note, a single Einerwürfel
 *   numLine                     a Zahlenstrahl with an arrow at one value
 *   scale                       a kitchen scale dial with its needle at a weight
 *   rectNet                     a net of rectangles on a grid (a cuboid net or not)
 *   lines                       a straight line g and three lines through a point (one senkrecht)
 */
'use strict';
const A = require('./math-de-c2-art.js');
const { svg, txt, f1, T } = A;
const INK = T.ink || '#2D2A26';

/* ---------------------------------------------------------------- Vorschule measuring */
function handPath(x, y, s) { // a left hand seen from above, fingers up, thumb to the right side (the child's own left hand on the table)
  const u = s / 10;
  return `<path d="M${f1(x + 2 * u)},${f1(y + 10 * u)} L${f1(x + 2 * u)},${f1(y + 4.6 * u)} Q${f1(x + 2 * u)},${f1(y + 4 * u)} ${f1(x + 2.6 * u)},${f1(y + 4 * u)}`
    + ` L${f1(x + 2.6 * u)},${f1(y + 1.6 * u)} Q${f1(x + 3.15 * u)},${f1(y + 0.9 * u)} ${f1(x + 3.7 * u)},${f1(y + 1.6 * u)} L${f1(x + 3.7 * u)},${f1(y + 4 * u)}`
    + ` L${f1(x + 3.9 * u)},${f1(y + 0.9 * u)} Q${f1(x + 4.45 * u)},${f1(y + 0.1 * u)} ${f1(x + 5 * u)},${f1(y + 0.9 * u)} L${f1(x + 5.1 * u)},${f1(y + 4 * u)}`
    + ` L${f1(x + 5.4 * u)},${f1(y + 1.3 * u)} Q${f1(x + 5.95 * u)},${f1(y + 0.6 * u)} ${f1(x + 6.5 * u)},${f1(y + 1.3 * u)} L${f1(x + 6.4 * u)},${f1(y + 4.4 * u)}`
    + ` L${f1(x + 6.9 * u)},${f1(y + 2.6 * u)} Q${f1(x + 7.5 * u)},${f1(y + 2.1 * u)} ${f1(x + 7.9 * u)},${f1(y + 2.8 * u)} L${f1(x + 7.6 * u)},${f1(y + 5.8 * u)}`
    + ` Q${f1(x + 9.6 * u)},${f1(y + 5.2 * u)} ${f1(x + 9.4 * u)},${f1(y + 6.4 * u)} L${f1(x + 7.8 * u)},${f1(y + 8.2 * u)} L${f1(x + 7.8 * u)},${f1(y + 10 * u)} Z"`
    + ` fill="#F6D2B5" stroke="#A86F4C" stroke-width="1.8" stroke-linejoin="round"/>`;
}
function footPath(x, y, s) { // a footprint, toes up; s = its length
  const w = s * 0.42, cx = x + w / 2;
  let b = `<path d="M${f1(cx - w * 0.38)},${f1(y + s * 0.3)} Q${f1(cx - w * 0.55)},${f1(y + s * 0.75)} ${f1(cx - w * 0.2)},${f1(y + s * 0.98)} Q${f1(cx + w * 0.2)},${f1(y + s * 1.02)} ${f1(cx + w * 0.28)},${f1(y + s * 0.72)} Q${f1(cx + w * 0.5)},${f1(y + s * 0.42)} ${f1(cx + w * 0.42)},${f1(y + s * 0.25)} Q${f1(cx)},${f1(y + s * 0.12)} ${f1(cx - w * 0.38)},${f1(y + s * 0.3)} Z" fill="#F6D2B5" stroke="#A86F4C" stroke-width="1.8"/>`;
  [[-0.32, 0.17, 0.12], [-0.08, 0.1, 0.1], [0.13, 0.09, 0.085], [0.3, 0.12, 0.075], [0.43, 0.18, 0.065]].forEach(([dx, dy, r]) => { b += `<circle cx="${f1(cx + dx * w)}" cy="${f1(y + dy * s)}" r="${f1(r * w * 1.2)}" fill="#F6D2B5" stroke="#A86F4C" stroke-width="1.5"/>`; });
  return b;
}
const hand = (s = 40) => svg(s, s, handPath(0, 0, s), 'data-mc-art="hand"');
const foot = (s = 44) => svg(s * 0.45, s * 1.04, footPath(0, 0, s), 'data-mc-art="foot"');
/** a thing n units long with the units laid along it; kind tisch | bank | teppich; unit hand | foot */
function bodyMeasure(kind, n, unit, u = 40) {
  const len = n * (unit === 'foot' ? u * 0.5 : u), pad = 10, w = len + 2 * pad;
  let b = '', h;
  if (kind === 'teppich') {
    h = u * 1.25 + 26;
    b += `<rect x="${pad}" y="10" width="${f1(len)}" height="${f1(u * 1.25)}" rx="4" fill="#D9A6C9" stroke="#8E4E7B" stroke-width="2"/>`;
    for (let i = 0; i <= len; i += 8) b += `<line x1="${f1(pad + i)}" y1="${f1(10 + u * 1.25)}" x2="${f1(pad + i)}" y2="${f1(18 + u * 1.25)}" stroke="#8E4E7B" stroke-width="1.6"/>`;
  } else {
    const top = u + 12, th = 12; h = top + th + (kind === 'bank' ? 28 : 44);
    b += `<rect x="${pad}" y="${top}" width="${f1(len)}" height="${th}" rx="3" fill="${kind === 'bank' ? '#B7D3A6' : '#D9B48A'}" stroke="${kind === 'bank' ? '#5F8A4C' : '#8A5A2E'}" stroke-width="2"/>`;
    const legH = kind === 'bank' ? 26 : 42;
    for (const lx of [pad + 8, pad + len - 18]) b += `<rect x="${f1(lx)}" y="${top + th}" width="10" height="${legH}" fill="${kind === 'bank' ? '#B7D3A6' : '#D9B48A'}" stroke="${kind === 'bank' ? '#5F8A4C' : '#8A5A2E'}" stroke-width="2"/>`;
  }
  for (let i = 0; i < n; i++) {
    if (unit === 'hand') b += handPath(pad + i * u, kind === 'teppich' ? 10 + u * 0.12 : 10, u);
    else b += footPath(pad + i * u * 0.5 + 1, kind === 'teppich' ? 12 : 8, u * 1.05);
  }
  return svg(w, h, b, `data-mc-art="bodymeasure" data-mc-thing="${kind}" data-mc-unit="${unit}" data-mc-n="${n}"`);
}

/* ---------------------------------------------------------------- digits in Kästchen */
/** a digit in its Kästchen (s px) in a row of three Kästchen: ok | mirror | lying | big. Every variant has the same
 *  canvas and the same Kästchen, so a «zu groß» digit visibly runs over its Kästchen into the neighbours. */
function digitBox(d, how, s = 44, single = false) {
  const pad = single ? 4 : Math.round(s * 0.4), W = single ? s + 8 : 3 * s + 2, H = s + 2 * pad, x0 = single ? 4 : 1 + s, y0 = pad;
  let b = (single ? [1] : [0, 1, 2]).map((i) => `<rect x="${f1((single ? 4 - s : 1) + i * s)}" y="${f1(y0)}" width="${s}" height="${s}" fill="#FFFFFF" stroke="#8FB3C9" stroke-width="1.6"/>`).join('');
  const fs = how === 'big' ? s * 2 : s * 0.82, cx = x0 + s / 2, cy = y0 + s / 2;
  const tr = how === 'mirror' ? ` transform="translate(${f1(2 * cx)},0) scale(-1,1)"` : how === 'lying' ? ` transform="rotate(90 ${f1(cx)} ${f1(cy)})"` : '';
  b += `<g${tr}><text x="${f1(cx)}" y="${f1(cy + fs * 0.35)}" text-anchor="middle" font-family="'Nunito', sans-serif" font-weight="800" font-size="${f1(fs)}" fill="${INK}">${d}</text></g>`;
  return svg(W, H, b, `data-mc-art="digit" data-mc-digit="${d}" data-mc-how="${how}"`);
}

/* ---------------------------------------------------------------- boxes of unit cubes */
/** a × b × c (width × depth × height) unit cubes, Schrägbild: depth up to the right at 45°, half as long */
function isoBox(a, b, c, u = 22, fill = '#F3D9A6') {
  const dx = u * 0.5, dy = u * 0.5, x0 = 3, y0 = 3 + b * dy;
  const W = a * u + b * dx + 6, H = c * u + b * dy + 6;
  const P = (x, y) => `${f1(x)},${f1(y)}`;
  const L = (x1, y1, x2, y2, w = 1, col = '#B08A4E') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${col}" stroke-width="${w}"/>`;
  let s = '';
  // front face
  s += `<polygon points="${P(x0, y0)} ${P(x0 + a * u, y0)} ${P(x0 + a * u, y0 + c * u)} ${P(x0, y0 + c * u)}" fill="${fill}"/>`;
  // top face
  s += `<polygon points="${P(x0, y0)} ${P(x0 + b * dx, y0 - b * dy)} ${P(x0 + a * u + b * dx, y0 - b * dy)} ${P(x0 + a * u, y0)}" fill="#FAEBCB"/>`;
  // right face
  s += `<polygon points="${P(x0 + a * u, y0)} ${P(x0 + a * u + b * dx, y0 - b * dy)} ${P(x0 + a * u + b * dx, y0 - b * dy + c * u)} ${P(x0 + a * u, y0 + c * u)}" fill="#E3C185"/>`;
  for (let i = 1; i < a; i++) { s += L(x0 + i * u, y0, x0 + i * u, y0 + c * u) + L(x0 + i * u, y0, x0 + i * u + b * dx, y0 - b * dy); }
  for (let j = 1; j < c; j++) { s += L(x0, y0 + j * u, x0 + a * u, y0 + j * u) + L(x0 + a * u, y0 + j * u, x0 + a * u + b * dx, y0 + j * u - b * dy); }
  for (let k = 1; k < b; k++) { s += L(x0 + k * dx, y0 - k * dy, x0 + a * u + k * dx, y0 - k * dy) + L(x0 + a * u + k * dx, y0 - k * dy, x0 + a * u + k * dx, y0 - k * dy + c * u); }
  const E = (x1, y1, x2, y2) => L(x1, y1, x2, y2, 2.4, INK);
  s += E(x0, y0, x0 + a * u, y0) + E(x0 + a * u, y0, x0 + a * u, y0 + c * u) + E(x0 + a * u, y0 + c * u, x0, y0 + c * u) + E(x0, y0 + c * u, x0, y0)
    + E(x0, y0, x0 + b * dx, y0 - b * dy) + E(x0 + b * dx, y0 - b * dy, x0 + a * u + b * dx, y0 - b * dy) + E(x0 + a * u, y0, x0 + a * u + b * dx, y0 - b * dy)
    + E(x0 + a * u + b * dx, y0 - b * dy, x0 + a * u + b * dx, y0 - b * dy + c * u) + E(x0 + a * u, y0 + c * u, x0 + a * u + b * dx, y0 - b * dy + c * u);
  return svg(W, H, s, `data-mc-art="isobox" data-mc-dims="${a},${b},${c}"`);
}

/* ---------------------------------------------------------------- charts */
const BAR = ['#7FA7D9', '#E58B7B', '#8CC084', '#F2CF5B', '#B48CD9', '#F2A65A'];
/** a column chart; min = where the axis starts (0, or a cut axis); step = the scale step */
function colChart(values, labels, { w = 300, h = 200, min = 0, step = 2, title = '', marks = {}, colour = null, top: topV = null, empty = false } = {}) {
  const left = marks.yaxis ? 66 : 40, bottom = 34, top = title ? 30 : 16, maxV = Math.max(...values), top2 = topV || Math.ceil(maxV / step) * step, ph = h - bottom - top, bw = (w - left - 14) / values.length;
  const Y = (v) => h - bottom - ((v - min) / (top2 - min)) * ph;
  let b = title ? txt(w / 2, 13, title, 14, { font: "'Baloo 2', cursive" }) : '';
  for (let v = min; v <= top2; v += step) b += `<line x1="${left}" y1="${f1(Y(v))}" x2="${w - 8}" y2="${f1(Y(v))}" stroke="#E4DDD0" stroke-width="1"/>` + txt(left - 14, Y(v), String(v), 12, { weight: 700 });
  values.forEach((v, i) => { const x = left + i * bw + bw * 0.18; b += (empty ? '' : `<rect x="${f1(x)}" y="${f1(Y(v))}" width="${f1(bw * 0.64)}" height="${f1(h - bottom - Y(v))}" fill="${colour || BAR[i % BAR.length]}" stroke="${INK}" stroke-width="1.6"/>`) + txt(x + bw * 0.32, h - bottom + 14 + (labels.length > 4 && i % 2 ? 12 : 0), labels[i], 12, { weight: 700 }); });
  b += `<line x1="${left}" y1="${top - 6}" x2="${left}" y2="${h - bottom}" stroke="${INK}" stroke-width="2.4"/><line x1="${left}" y1="${h - bottom}" x2="${w - 6}" y2="${h - bottom}" stroke="${INK}" stroke-width="2.4"/>`;
  if (min > 0) b += `<path d="M${left - 6},${h - bottom - 8} l12,-5 M${left - 6},${h - bottom - 3} l12,-5" stroke="${INK}" stroke-width="2"/>`;
  // numbered marks: «Säule» in the middle of the first column, «Achse» halfway up, left of the y-axis numbers with a
  // short arrow to the axis; their centres are stamped (data-mc-markat) so the gate measures that they never overlap
  const at = [], mark = (n, x, y) => { at.push(`${n}@${Math.round(x)},${Math.round(y)}`); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="10" fill="${T.coral}"/>` + txt(x, y + 0.5, String(n), 13, { fill: '#FFFFFF' }); };
  if (marks.yaxis) { const my = (top + h - bottom) / 2; b += `<line x1="26" y1="${f1(my)}" x2="${left - 30}" y2="${f1(my)}" stroke="${T.coral}" stroke-width="2.4"/>` + mark(marks.yaxis, 14, my); }
  if (marks.bar) b += mark(marks.bar, left + bw * 0.5, (Y(values[0]) + h - bottom) / 2);
  if (marks.xaxis) b += mark(marks.xaxis, w - 16, h - bottom - 13);
  return svg(w, h, b, `data-mc-art="colchart" data-mc-values="${empty ? 'leer' : values.join(',')}" data-mc-labels="${labels.join(',')}" data-mc-min="${min}"${at.length ? ` data-mc-markat="${at.join(';')}"` : ''}`);
}
function hBarChart(values, labels, { w = 300, h = 170, step = 2, marks = {} } = {}) {
  const left = 74, bottom = 26, top = 10, maxV = Math.max(...values), top2 = Math.ceil(maxV / step) * step, pw = w - left - 14, bh = (h - bottom - top) / values.length;
  const X = (v) => left + (v / top2) * pw;
  let b = '';
  for (let v = 0; v <= top2; v += step) b += `<line x1="${f1(X(v))}" y1="${top}" x2="${f1(X(v))}" y2="${h - bottom}" stroke="#E4DDD0" stroke-width="1"/>` + txt(X(v), h - bottom + 13, String(v), 12, { weight: 700 });
  values.forEach((v, i) => { const y = top + i * bh + bh * 0.18; b += `<rect x="${left}" y="${f1(y)}" width="${f1(X(v) - left)}" height="${f1(bh * 0.64)}" fill="${BAR[i % BAR.length]}" stroke="${INK}" stroke-width="1.6"/>` + txt(left - 38, y + bh * 0.32, labels[i], 12, { weight: 700 }); });
  b += `<line x1="${left}" y1="${top - 4}" x2="${left}" y2="${h - bottom}" stroke="${INK}" stroke-width="2.4"/><line x1="${left}" y1="${h - bottom}" x2="${w - 6}" y2="${h - bottom}" stroke="${INK}" stroke-width="2.4"/>`;
  const mark = (n, x, y) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="10" fill="${T.coral}"/>` + txt(x, y + 0.5, String(n), 13, { fill: '#FFFFFF' });
  if (marks.bar) b += mark(marks.bar, X(values[0]) + 14, top + bh * 0.5);
  return svg(w, h, b, `data-mc-art="hbarchart" data-mc-values="${values.join(',')}"`);
}

/* ---------------------------------------------------------------- pieces to combine */
const CLOTH = { rot: ['#E5534B', '#9E2F29'], blau: ['#4C86D6', '#27538F'], grün: ['#5DB264', '#2F7536'], gelb: ['#F4D03F', '#A8891A'], lila: ['#A070D0', '#64398F'], orange: ['#F39C40', '#A85F14'], schwarz: ['#4A4A4A', '#1E1E1E'] };
function shirt(c, s = 56) {
  const [f, e] = CLOTH[c];
  return svg(s, s * 0.9, `<path d="M${f1(s * 0.3)},${f1(s * 0.06)} L${f1(s * 0.06)},${f1(s * 0.2)} L${f1(s * 0.14)},${f1(s * 0.4)} L${f1(s * 0.26)},${f1(s * 0.34)} L${f1(s * 0.26)},${f1(s * 0.86)} L${f1(s * 0.74)},${f1(s * 0.86)} L${f1(s * 0.74)},${f1(s * 0.34)} L${f1(s * 0.86)},${f1(s * 0.4)} L${f1(s * 0.94)},${f1(s * 0.2)} L${f1(s * 0.7)},${f1(s * 0.06)} Q${f1(s * 0.5)},${f1(s * 0.2)} ${f1(s * 0.3)},${f1(s * 0.06)} Z" fill="${f}" stroke="${e}" stroke-width="2.2" stroke-linejoin="round"/>`, `data-mc-art="shirt" data-mc-colour="${c}"`);
}
function trousers(c, s = 56) {
  const [f, e] = CLOTH[c];
  return svg(s * 0.8, s, `<path d="M${f1(s * 0.1)},${f1(s * 0.06)} L${f1(s * 0.7)},${f1(s * 0.06)} L${f1(s * 0.76)},${f1(s * 0.94)} L${f1(s * 0.47)},${f1(s * 0.94)} L${f1(s * 0.4)},${f1(s * 0.36)} L${f1(s * 0.33)},${f1(s * 0.94)} L${f1(s * 0.04)},${f1(s * 0.94)} Z" fill="${f}" stroke="${e}" stroke-width="2.2" stroke-linejoin="round"/>`, `data-mc-art="trousers" data-mc-colour="${c}"`);
}
const SORT = { Vanille: ['#F8EFC8', '#B59E52'], Schoko: ['#7A4A2A', '#43270F'], Erdbeere: ['#F29AB0', '#B0506A'], Zitrone: ['#F7E15A', '#A8941A'], Pistazie: ['#A8C97F', '#5E7E3A'] };
/** an ice-cream cup with two scoops (left, right) */
function cup(sorts, s = 64) {
  const [l, r] = sorts.map((x) => SORT[x]);
  return svg(s, s, `<circle cx="${f1(s * 0.34)}" cy="${f1(s * 0.4)}" r="${f1(s * 0.2)}" fill="${l[0]}" stroke="${l[1]}" stroke-width="2"/><circle cx="${f1(s * 0.66)}" cy="${f1(s * 0.4)}" r="${f1(s * 0.2)}" fill="${r[0]}" stroke="${r[1]}" stroke-width="2"/>`
    + `<path d="M${f1(s * 0.1)},${f1(s * 0.52)} L${f1(s * 0.9)},${f1(s * 0.52)} L${f1(s * 0.76)},${f1(s * 0.96)} L${f1(s * 0.24)},${f1(s * 0.96)} Z" fill="#9FC9E8" stroke="#3B6E95" stroke-width="2.2" stroke-linejoin="round"/>`, `data-mc-art="cup" data-mc-sorts="${sorts.join('+')}"`);
}
const scoop = (x, s = 30) => svg(s, s, `<circle cx="${s / 2}" cy="${s / 2}" r="${s / 2 - 2}" fill="${SORT[x][0]}" stroke="${SORT[x][1]}" stroke-width="2"/>`, `data-mc-art="scoop" data-mc-sort="${x}"`);

/* ---------------------------------------------------------------- numbers to 1000 */
function noteBig(e, h = 40) { // a 100-€ note (green), landscape
  const w = Math.round(h * 2.3);
  return svg(w, h, `<rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="4" fill="#9CCB8E" stroke="#3F7A33" stroke-width="2.4"/><rect x="5" y="5" width="${w - 10}" height="${h - 10}" rx="2" fill="none" stroke="#3F7A33" stroke-width="1.2"/>` + txt(w / 2, h / 2 + 0.5, `${e} €`, Math.round(h * 0.42), { font: "'Baloo 2', cursive" }), `data-mc-money="${e * 100}"`);
}
const unitCube = (s = 14) => svg(s, s, `<rect x="1" y="1" width="${s - 2}" height="${s - 2}" fill="#F6E2A8" stroke="#8A6A2E" stroke-width="1.6"/>`, 'data-mc-art="unit"');
/** a Zahlenstrahl from a to b, long ticks every big (labelled), short ticks every small; an arrow at v */
function numLine(a, b, big, small, v, w = 560) {
  const pad = 22, X = (x) => pad + ((x - a) / (b - a)) * (w - 2 * pad), h = 62, y = 36;
  let s = `<line x1="${pad - 8}" y1="${y}" x2="${w - pad + 10}" y2="${y}" stroke="${INK}" stroke-width="2.4"/><polygon points="${w - pad + 16},${y} ${w - pad + 6},${y - 5} ${w - pad + 6},${y + 5}" fill="${INK}"/>`;
  for (let x = a; x <= b; x += small) { const isBig = (x - a) % big === 0; s += `<line x1="${f1(X(x))}" y1="${y - (isBig ? 9 : 5)}" x2="${f1(X(x))}" y2="${y + (isBig ? 9 : 5)}" stroke="${INK}" stroke-width="${isBig ? 2.2 : 1.3}"/>`; if (isBig) s += txt(X(x), y + 20, String(x), 12, { weight: 700 }); }
  s += `<path d="M${f1(X(v))},${y - 10} L${f1(X(v) - 6)},${y - 22} M${f1(X(v))},${y - 10} L${f1(X(v) + 6)},${y - 22} M${f1(X(v))},${y - 10} L${f1(X(v))},${y - 30}" stroke="${T.coral}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  return svg(w + 8, h, s, `data-mc-art="numline" data-mc-range="${a},${b},${big},${small}" data-mc-at="${v}"`);
}

/* ---------------------------------------------------------------- weighing */
/** a kitchen scale (dial 0 … max g, a long tick every lab g with its number, a short tick every minor g), needle at g */
function scale(g, max = 1000, lab = 100, minor = 50, s = 150) {
  const c = s / 2, r = s * 0.42, a0 = -150, a1 = 150, ang = (x) => ((a0 + (x / max) * (a1 - a0)) * Math.PI) / 180;
  const P = (x, rr) => [c + rr * Math.sin(ang(x)), c - rr * Math.cos(ang(x))];
  let b = `<rect x="${f1(s * 0.12)}" y="${f1(s * 0.86)}" width="${f1(s * 0.76)}" height="${f1(s * 0.12)}" rx="5" fill="#C9D6DF" stroke="${INK}" stroke-width="2"/><circle cx="${c}" cy="${c}" r="${f1(r + 8)}" fill="#FFFFFF" stroke="${INK}" stroke-width="2.6"/>`;
  for (let x = 0; x <= max; x += minor) { const isL = x % lab === 0, [x1, y1] = P(x, r), [x2, y2] = P(x, r - (isL ? 11 : 6)); b += `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${INK}" stroke-width="${isL ? 2 : 1.2}"/>`; if (isL) { const [tx, ty] = P(x, r - 23); b += txt(tx, ty, String(x), s > 140 ? 11 : 10, { weight: 700 }); } }
  const [nx, ny] = P(g, r - 6);
  b += `<line x1="${c}" y1="${c}" x2="${f1(nx)}" y2="${f1(ny)}" stroke="${T.coral}" stroke-width="3.2" stroke-linecap="round"/><circle cx="${c}" cy="${c}" r="5" fill="${INK}"/>` + txt(c, c + r * 0.45, 'g', 13, { weight: 800 });
  return svg(s, s, b, `data-mc-art="scale" data-mc-scale="${max},${lab},${minor}" data-mc-grams="${g}"`);
}

/* ---------------------------------------------------------------- nets of rectangles */
/** faces: [[x, y, w, h], …] in grid units; u px per unit; the unit grid drawn inside every face */
function rectNet(faces, u = 14) {
  const W = Math.max(...faces.map(([x, , w]) => x + w)) * u + 4, H = Math.max(...faces.map(([, y, , h]) => y + h)) * u + 4;
  let b = '';
  for (const [x, y, w, h] of faces) {
    b += `<rect x="${f1(2 + x * u)}" y="${f1(2 + y * u)}" width="${f1(w * u)}" height="${f1(h * u)}" fill="#E9F1F7"/>`;
    for (let i = 1; i < w; i++) b += `<line x1="${f1(2 + (x + i) * u)}" y1="${f1(2 + y * u)}" x2="${f1(2 + (x + i) * u)}" y2="${f1(2 + (y + h) * u)}" stroke="#C3D5E2" stroke-width="1"/>`;
    for (let j = 1; j < h; j++) b += `<line x1="${f1(2 + x * u)}" y1="${f1(2 + (y + j) * u)}" x2="${f1(2 + (x + w) * u)}" y2="${f1(2 + (y + j) * u)}" stroke="#C3D5E2" stroke-width="1"/>`;
  }
  for (const [x, y, w, h] of faces) b += `<rect x="${f1(2 + x * u)}" y="${f1(2 + y * u)}" width="${f1(w * u)}" height="${f1(h * u)}" fill="none" stroke="#2E5C8A" stroke-width="2.2"/>`;
  return svg(W, H, b, `data-mc-art="rectnet" data-mc-faces="${faces.map((f) => f.join(',')).join(';')}"`);
}

/* ---------------------------------------------------------------- lines (Geodreieck) */
/** a line g at angle base (degrees) through the middle, a point P on it and three lines through P at the given angles to g, named a b c */
function lineFan(base, angles, w = 190, h = 140) {
  const cx = w / 2, cy = h / 2 + 10, R = Math.hypot(w, h);
  const seg = (deg, col, wd, lab) => { const r = (deg * Math.PI) / 180, dx = Math.cos(r), dy = -Math.sin(r); const ext = Math.min(w * 0.46 / Math.max(Math.abs(dx), 0.01), (h * 0.44) / Math.max(Math.abs(dy), 0.01)); return `<line x1="${f1(cx - dx * ext)}" y1="${f1(cy - dy * ext)}" x2="${f1(cx + dx * ext)}" y2="${f1(cy + dy * ext)}" stroke="${col}" stroke-width="${wd}" stroke-linecap="round"/>` + (lab ? txt(cx + dx * ext * 0.98 + (dx >= 0 ? 8 : -8), cy + dy * ext * 0.98 - 8, lab, 14, { weight: 800 }) : ''); };
  let b = seg(base, INK, 2.8, 'g');
  angles.forEach((a, i) => { b += seg(base + a, ['#2E6FB5', '#C0392B', '#2E8B57'][i], 2.4, 'abc'[i]); });
  b += `<circle cx="${cx}" cy="${cy}" r="4" fill="${INK}"/>` + txt(cx - 12, cy + 14, 'P', 13, { weight: 800 });
  void R;
  return svg(w, h, b, `data-mc-art="linefan" data-mc-base="${base}" data-mc-angles="${angles.join(',')}"`);
}

/** a building seen from above: the occupied fields filled strong orange, empty ones white; the grid is the footprint.
 *  Stamped like the C2 plan (data-mc-plan, 1 = occupied) so the gate reads it the same way */
function topGrid(M, s = 20) {
  const rows = M.length, cols = M[0].length, w = cols * s + 4, h = rows * s + 4;
  let b = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) b += `<rect x="${2 + c * s}" y="${2 + r * s}" width="${s}" height="${s}" fill="${M[r][c] ? '#F39C40' : '#FFFFFF'}" stroke="${A.T.ink}" stroke-width="2"/>`;
  return A.svg(w, h, b, `data-mc-art="topview" data-mc-plan="${M.map((r) => r.map((x) => (x ? 1 : 0)).join('')).join('/')}"`);
}

module.exports = { topGrid, hand, foot, bodyMeasure, digitBox, isoBox, colChart, hBarChart, CLOTH, shirt, trousers, SORT, cup, scoop, noteBig, unitCube, numLine, scale, rectNet, lineFan };
