/**
 * curr-en-tx3-art.js — the drawings of the English Texas batch TX3 (K-3 science and math, Daily Teaching System,
 * 2026-12-15; factory curr-en-tx3.js). Pure functions that return SVG markup; nothing here reads a picture or the cache
 * while the module loads (the server has no picture cache). Every drawing is an <svg data-lcs-prim="sk-art"> with
 * data-tx-art="<name>", and a drawing a question is made from carries its facts in data attributes (the gate reads them):
 *
 *   tenFrame     one ten-frame or two side by side, counters filled row by row (data-tx-dots = how many); the make-a-ten
 *                picture fills the first frame with two colors (data-tx-split="a,b")
 *   dice         the dot pattern of a number cube, 1-6 (data-tx-dots)
 *   measureRow   a thing to measure (a ribbon, a pencil, a crayon, a straw) and under it a row of units laid end to end
 *                (cubes, paper clips, craft sticks, inch tiles, centimeter cubes, 10-centimeter rods, foot rulers); each
 *                unit carries data-tx-unit, the row data-tx-count = how many
 *   openLine     an open number line: its two ends labeled, letters at real places (data-tx-at on each letter)
 *   fracStrip    one whole cut into equal parts, one part shaded (data-tx-parts); fracCircle the same as a circle
 *   barParts     a part-part-whole bar model; barTimes a comparison bar model (k bars of n against one)
 *   areaModel    a rectangle cut into tens and ones (data-tx-area="m,tens,ones")
 *   flat         a flat shape: circle, square, rectangle, triangle, rhombus, hexagon, pentagon, trapezoid, octagon
 *   solid        a see-through solid, hidden edges dashed: cube, rectangular prism, triangular prism, square pyramid,
 *                cylinder, cone, sphere (the style of geometry-tasks.js, drawn here: that file is not changed)
 *   dotGrid      dot paper to draw on
 *   rock         a rock with its four properties (size, shape, color, texture: data-tx-rock)
 *   compose      a picture of shapes put together or cut apart (two squares, six triangles in a hexagon, a rectangle cut
 *                corner to corner, a square cut out of a rectangle, a shape cut in half)
 *   object art   a few things the library has no picture of: safety goggles on a face, a hand lens, a ramp with a car,
 *                a terrarium, a balance of a Sun-Earth-Moon model …  (ART below)
 */
'use strict';
const tokens = require('../../primitives/_tokens.js');

const C = tokens.color;
const INK = C.ink, TEAL = C.teal, CORAL = C.coral;
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const svg = (w, h, vb, body, name, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="${vb}" style="display:block;overflow:hidden" data-lcs-prim="sk-art" data-tx-art="${name}"${attrs ? ' ' + attrs : ''}>${body}</svg>`;
const T = (x, y, s, size = 16, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-family="${o.font || 'Nunito, sans-serif'}" font-weight="${o.weight || 800}" font-size="${size}" fill="${o.fill || INK}" text-anchor="${o.anchor || 'middle'}" dominant-baseline="central">${String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;

/* ================================================================ counting pictures */
/** a ten-frame (or two side by side, n up to 20); split = [a, b]: the first a counters red, the next b blue */
function tenFrame(n, { double = n > 10, cell = 30, split = null } = {}) {
  const frames = double ? 2 : 1, gap = 14, fw = 5 * cell, fh = 2 * cell;
  const w = frames * fw + (frames - 1) * gap + 4, h = fh + 4;
  let s = '';
  for (let f = 0; f < frames; f++) {
    const x0 = 2 + f * (fw + gap);
    s += `<rect x="${x0}" y="2" width="${fw}" height="${fh}" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>`;
    for (let c = 1; c < 5; c++) s += `<line x1="${x0 + c * cell}" y1="2" x2="${x0 + c * cell}" y2="${2 + fh}" stroke="${INK}" stroke-width="1.6"/>`;
    s += `<line x1="${x0}" y1="${2 + cell}" x2="${x0 + fw}" y2="${2 + cell}" stroke="${INK}" stroke-width="1.6"/>`;
  }
  for (let i = 0; i < n; i++) {
    const f = Math.floor(i / 10), k = i % 10, r = Math.floor(k / 5), c = k % 5;
    const x = 2 + f * (fw + gap) + c * cell + cell / 2, y = 2 + r * cell + cell / 2;
    const fill = split ? (i < split[0] ? CORAL : '#4F86C6') : TEAL;
    s += `<circle cx="${x}" cy="${y}" r="${cell * 0.34}" fill="${fill}" stroke="${INK}" stroke-width="1.4"/>`;
  }
  return svg(w, h, `0 0 ${w} ${h}`, s, double ? 'double-ten-frame' : 'ten-frame', `data-tx-dots="${n}"${split ? ` data-tx-split="${split.join(',')}"` : ''}`);
}
/** the dots of a number cube */
const PIPS = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] };
function dice(n, px = 58) {
  let s = `<rect x="3" y="3" width="94" height="94" rx="16" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`;
  for (const [c, r] of PIPS[n]) s += `<circle cx="${22 + c * 28}" cy="${22 + r * 28}" r="9" fill="${INK}"/>`;
  return svg(px, px, '0 0 100 100', s, 'dice', `data-tx-dots="${n}"`);
}
/** a picture graph to fill: columns headed by a word, n empty boxes each (bottom up) */
function graphGrid(cols, rows, cw = 92, ch = 34) {
  const w = cols * cw + 4, h = rows * ch + 4;
  let s = '';
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) s += `<rect x="${2 + c * cw + 6}" y="${2 + r * ch + 2}" width="${cw - 12}" height="${ch - 4}" rx="4" fill="#FFFFFF" stroke="${C.grid}" stroke-width="1.6"/>`;
  s += `<line x1="2" y1="${h - 1}" x2="${w - 2}" y2="${h - 1}" stroke="${INK}" stroke-width="2.4"/>`;
  return svg(w, h, `0 0 ${w} ${h}`, s, 'graph-grid', `data-tx-rows="${rows}"`);
}

/* ================================================================ measuring */
const UNITS = {
  cube: { len: 1, label: 'cube' },
  clip: { len: 2, label: 'paper clip' },
  stick: { len: 4, label: 'craft stick' },
  inch: { len: 1, label: 'inch tile' },
  cm: { len: 1, label: 'centimeter cube' },
  rod: { len: 10, label: '10-centimeter rod' },
  foot: { len: 12, label: 'foot ruler' },
};
function unitShape(kind, x, y, w, h) {
  if (kind === 'clip') {
    // a paper clip lying flat: an outer loop from one end of its length to the other, and an inner loop
    const r = h / 2 - 3, ri = r - 4, y0 = y + 3, y1 = y + h - 3;
    const outer = `<rect x="${f1(x + 1.5)}" y="${f1(y0)}" width="${f1(w - 3)}" height="${f1(y1 - y0)}" rx="${f1(r)}" fill="none" stroke="#6E7B85" stroke-width="2.6"/>`;
    const inner = `<path d="M${f1(x + w * 0.62)},${f1(y1 - 4)} H${f1(x + 6 + ri)} A${f1(ri)},${f1(ri)} 0 0 1 ${f1(x + 6 + ri)},${f1(y0 + 4)} H${f1(x + w - 6 - ri)}" fill="none" stroke="#6E7B85" stroke-width="2.2" stroke-linecap="round"/>`;
    return `<g data-tx-unit="clip">${outer}${inner}</g>`;
  }
  if (kind === 'stick') return `<g data-tx-unit="stick"><rect x="${f1(x + 1)}" y="${f1(y + 3)}" width="${f1(w - 2)}" height="${f1(h - 6)}" rx="${f1((h - 6) / 2)}" fill="#E8C48A" stroke="${INK}" stroke-width="1.6"/></g>`;
  if (kind === 'rod') {
    let s = `<g data-tx-unit="rod"><rect x="${f1(x)}" y="${f1(y + 1)}" width="${f1(w)}" height="${f1(h - 2)}" fill="#F7D9A8" stroke="${INK}" stroke-width="1.8"/>`;
    for (let i = 1; i < 10; i++) s += `<line x1="${f1(x + (w * i) / 10)}" y1="${f1(y + 1)}" x2="${f1(x + (w * i) / 10)}" y2="${f1(y + h - 1)}" stroke="${C.grid}" stroke-width="1"/>`;
    return s + '</g>';
  }
  if (kind === 'foot') {
    let s = `<g data-tx-unit="foot"><rect x="${f1(x)}" y="${f1(y + 1)}" width="${f1(w)}" height="${f1(h - 2)}" fill="#FBF3E4" stroke="${INK}" stroke-width="1.8"/>`;
    for (let i = 1; i < 12; i++) s += `<line x1="${f1(x + (w * i) / 12)}" y1="${f1(y + 1)}" x2="${f1(x + (w * i) / 12)}" y2="${f1(y + h * 0.45)}" stroke="${INK}" stroke-width="1"/>`;
    return s + '</g>';
  }
  const fill = { cube: '#9CC9A8', inch: '#F4B6A0', cm: '#A9C8E8' }[kind];
  return `<g data-tx-unit="${kind}"><rect x="${f1(x + 0.6)}" y="${f1(y + 1)}" width="${f1(w - 1.2)}" height="${f1(h - 2)}" fill="${fill}" stroke="${INK}" stroke-width="1.4"/></g>`;
}
/** the thing to measure: a ribbon, a pencil, a crayon, a straw, a rope (its ends lie exactly on the ends of the units) */
function thing(kind, x, y, w, h) {
  if (kind === 'pencil') return `<path d="M${f1(x)},${f1(y + h / 2)} L${f1(x + h * 1.1)},${f1(y)} H${f1(x + w - 8)} Q${f1(x + w)},${f1(y)} ${f1(x + w)},${f1(y + h / 2)} Q${f1(x + w)},${f1(y + h)} ${f1(x + w - 8)},${f1(y + h)} H${f1(x + h * 1.1)} Z" fill="#F6C343" stroke="${INK}" stroke-width="1.8"/><path d="M${f1(x)},${f1(y + h / 2)} L${f1(x + h * 0.45)},${f1(y + h * 0.3)} V${f1(y + h * 0.7)} Z" fill="${INK}"/><rect x="${f1(x + w - 16)}" y="${f1(y)}" width="10" height="${f1(h)}" fill="#E9A0A6" stroke="${INK}" stroke-width="1.4"/>`;
  if (kind === 'crayon') return `<path d="M${f1(x)},${f1(y + h / 2)} L${f1(x + h)},${f1(y + 2)} H${f1(x + w)} V${f1(y + h - 2)} H${f1(x + h)} Z" fill="#E4574B" stroke="${INK}" stroke-width="1.8"/><rect x="${f1(x + h * 1.6)}" y="${f1(y + 2)}" width="${f1(Math.max(10, w * 0.4))}" height="${f1(h - 4)}" fill="#F7D9A8" stroke="${INK}" stroke-width="1.2"/>`;
  if (kind === 'straw') return `<rect x="${f1(x)}" y="${f1(y + h * 0.25)}" width="${f1(w)}" height="${f1(h * 0.5)}" rx="4" fill="#CFE6F2" stroke="${INK}" stroke-width="1.8"/><line x1="${f1(x + 4)}" y1="${f1(y + h / 2)}" x2="${f1(x + w - 4)}" y2="${f1(y + h / 2)}" stroke="#4F86C6" stroke-width="2" stroke-dasharray="6 6"/>`;
  if (kind === 'rope') return `<rect x="${f1(x)}" y="${f1(y + h * 0.3)}" width="${f1(w)}" height="${f1(h * 0.4)}" rx="${f1(h * 0.2)}" fill="#D9B27C" stroke="${INK}" stroke-width="1.8"/><path d="M${f1(x + 6)},${f1(y + h * 0.3)} ${Array.from({ length: Math.floor((w - 12) / 10) }, (_, i) => `l5,${f1(h * 0.4)} m5,${f1(-h * 0.4)}`).join(' ')}" fill="none" stroke="#A67C45" stroke-width="1.4"/>`;
  // a ribbon
  return `<rect x="${f1(x)}" y="${f1(y + h * 0.2)}" width="${f1(w)}" height="${f1(h * 0.6)}" fill="#B07CC6" stroke="${INK}" stroke-width="1.8"/>`;
}
/**
 * a thing and, under it, one row per unit kind: rows = [{ kind, count, upTo }] (upTo: only the first `upTo` units drawn,
 * the row is only started). unitPx = the length of the smallest unit (1) in px.
 */
function measureRow(thingKind, lenUnits, rows, unitPx, { label = true } = {}) {
  const w = lenUnits * unitPx + 4, th = 26, rh = 30, gap = 8;
  const h = th + rows.length * (rh + gap) + 4;
  let s = `<line x1="2" y1="0" x2="2" y2="${h}" stroke="${C.inkSoft}" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="${w - 2}" y1="0" x2="${w - 2}" y2="${h}" stroke="${C.inkSoft}" stroke-width="1.4" stroke-dasharray="4 4"/>`;
  s += thing(thingKind, 2, 2, lenUnits * unitPx, th - 2);
  rows.forEach((r, i) => {
    const u = UNITS[r.kind].len * unitPx, n = r.upTo != null ? r.upTo : r.count;
    let g = '';
    for (let k = 0; k < n; k++) g += unitShape(r.kind, 2 + k * u, 0, u, rh);
    s += `<g transform="translate(0 ${th + gap + i * (rh + gap)})" data-tx-row="${r.kind}" data-tx-count="${r.count}">${g}</g>`;
  });
  return svg(w, h, `0 0 ${w} ${h}`, s, 'measure', `data-tx-thing="${thingKind}" data-tx-len="${lenUnits}"`);
}

/* ================================================================ number lines, fractions, bar models */
/** an open number line from a to b (no ticks between), letters at places: marks = [{ L, v }] */
function openLine(a, b, marks, w = 600) {
  const x0 = 34, x1 = w - 34, y = 46, h = 82;
  const X = (v) => x0 + ((v - a) / (b - a)) * (x1 - x0);
  let s = `<line x1="${x0 - 22}" y1="${y}" x2="${x1 + 22}" y2="${y}" stroke="${INK}" stroke-width="3"/>` +
    `<path d="M${x0 - 26},${y} l10,-7 v14 Z M${x1 + 26},${y} l-10,-7 v14 Z" fill="${INK}"/>` +
    `<line x1="${x0}" y1="${y - 12}" x2="${x0}" y2="${y + 12}" stroke="${INK}" stroke-width="3"/><line x1="${x1}" y1="${y - 12}" x2="${x1}" y2="${y + 12}" stroke="${INK}" stroke-width="3"/>` +
    T(x0, y + 28, a.toLocaleString('en-US'), 18) + T(x1, y + 28, b.toLocaleString('en-US'), 18);
  for (const m of marks) {
    const x = X(m.v);
    s += `<g data-tx-letter="${m.L}" data-tx-at="${m.v}"><line x1="${f1(x)}" y1="${y - 9}" x2="${f1(x)}" y2="${y + 9}" stroke="${CORAL}" stroke-width="3"/><circle cx="${f1(x)}" cy="${y - 26}" r="14" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>${T(x, y - 26, m.L, 17, { font: 'Baloo 2, cursive' })}</g>`;
  }
  return svg(w, h, `0 0 ${w} ${h}`, s, 'open-line', `data-tx-ends="${a},${b}"`);
}
/** one whole as a strip cut into n equal parts, `shaded` parts shaded from the left */
function fracStrip(n, shaded, w = 300, h = 40, letter = null) {
  const lw = letter ? 34 : 0;
  let s = letter ? `<circle cx="15" cy="${h / 2 + 2}" r="14" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>${T(15, h / 2 + 2, letter, 17, { font: 'Baloo 2, cursive' })}` : '';
  const pw = (w - lw - 4) / n;
  for (let i = 0; i < n; i++) s += `<rect x="${f1(lw + 2 + i * pw)}" y="2" width="${f1(pw)}" height="${h}" fill="${i < shaded ? '#F7B79C' : '#FFFFFF'}" stroke="${INK}" stroke-width="2.2"/>`;
  return svg(w, h + 4, `0 0 ${w} ${h + 4}`, s, 'frac-strip', `data-tx-parts="${n}" data-tx-shaded="${shaded}"${letter ? ` data-tx-letter="${letter}"` : ''}`);
}
function fracCircle(n, shaded, px = 90) {
  const c = 50, r = 44;
  let s = '';
  for (let i = 0; i < n; i++) {
    const a0 = -Math.PI / 2 + (2 * Math.PI * i) / n, a1 = a0 + (2 * Math.PI) / n;
    const p0 = [c + r * Math.cos(a0), c + r * Math.sin(a0)], p1 = [c + r * Math.cos(a1), c + r * Math.sin(a1)];
    s += `<path d="M${c},${c} L${f1(p0[0])},${f1(p0[1])} A${r},${r} 0 ${n === 1 ? 1 : 0} 1 ${f1(p1[0])},${f1(p1[1])} Z" fill="${i < shaded ? '#F7B79C' : '#FFFFFF'}" stroke="${INK}" stroke-width="2.4"/>`;
  }
  return svg(px, px, '0 0 100 100', s, 'frac-circle', `data-tx-parts="${n}" data-tx-shaded="${shaded}"`);
}
/** a part-part-whole bar model: whole on top, the two parts under it; a label '?' is the unknown */
function barParts(whole, p1, p2, lw, w = 560) {
  const total = Number(whole) || (Number(p1) + Number(p2)), a = Number(p1) || total - Number(p2);
  const x0 = 4, ww = w - 8, h = 82, a1 = Math.max(70, Math.min(ww - 70, (ww * a) / total));
  const box = (x, y, bw, lab, fill) => `<rect x="${f1(x)}" y="${y}" width="${f1(bw)}" height="33" fill="${fill}" stroke="${INK}" stroke-width="2.2"/>${T(x + bw / 2, y + 16.5, lab, 20, { fill: lab === '?' ? CORAL : INK, font: 'Baloo 2, cursive' })}`;
  const s = box(x0, 4, ww, lw.whole, '#DDEBE8') + box(x0, 45, a1, lw.p1, '#FBF3E4') + box(x0 + a1, 45, ww - a1, lw.p2, '#FBE3D8');
  return svg(w, h, `0 0 ${w} ${h}`, s, 'bar-parts', `data-tx-bar="${lw.whole}|${lw.p1}|${lw.p2}"`);
}
/** a comparison bar model: a bar of n, and k bars of n in a row against it (k times as many) */
function barTimes(n, k, names, w = 600) {
  const lw = 92, unit = Math.min(110, (w - lw - 8) / k), h = 96;
  let s = T(lw - 8, 22, names[0], 16, { anchor: 'end' }) + T(lw - 8, 70, names[1], 16, { anchor: 'end' });
  s += `<rect x="${lw}" y="4" width="${f1(unit)}" height="36" fill="#DDEBE8" stroke="${INK}" stroke-width="2.2"/>${T(lw + unit / 2, 22, n, 18, { font: 'Baloo 2, cursive' })}`;
  for (let i = 0; i < k; i++) s += `<rect x="${f1(lw + i * unit)}" y="52" width="${f1(unit)}" height="36" fill="#FBE3D8" stroke="${INK}" stroke-width="2.2"/>${T(lw + i * unit + unit / 2, 70, n, 18, { font: 'Baloo 2, cursive' })}`;
  return svg(w, h, `0 0 ${w} ${h}`, s, 'bar-times', `data-tx-times="${k},${n}"`);
}
/** a rectangle m tall, split into the tens and the ones of a two-digit number (labels on the sides) */
function areaModel(m, tens, ones, w = 420) {
  const h = 110, x0 = 40, y0 = 26, ww = w - x0 - 6, hh = h - y0 - 4;
  const tw = Math.max(ww * 0.55, Math.min(ww - 80, (ww * tens) / (tens + ones)));
  const s = T(x0 + tw / 2, 12, tens, 18, { font: 'Baloo 2, cursive' }) + T(x0 + tw + (ww - tw) / 2, 12, ones, 18, { font: 'Baloo 2, cursive' }) + T(18, y0 + hh / 2, m, 18, { font: 'Baloo 2, cursive' }) +
    `<rect x="${x0}" y="${y0}" width="${f1(tw)}" height="${hh}" fill="#DDEBE8" stroke="${INK}" stroke-width="2.2"/><rect x="${f1(x0 + tw)}" y="${y0}" width="${f1(ww - tw)}" height="${hh}" fill="#FBE3D8" stroke="${INK}" stroke-width="2.2"/>` +
    T(x0 + tw / 2, y0 + hh / 2, 'A', 20, { fill: C.inkSoft, font: 'Baloo 2, cursive' }) + T(x0 + tw + (ww - tw) / 2, y0 + hh / 2, 'B', 20, { fill: C.inkSoft, font: 'Baloo 2, cursive' });
  return svg(w, h, `0 0 ${w} ${h}`, s, 'area-model', `data-tx-area="${m},${tens},${ones}"`);
}

/* ================================================================ shapes and solids */
const regular = (n, r, cx = 50, cy = 52, rot = -90) => Array.from({ length: n }, (_, i) => { const a = ((rot + (360 * i) / n) * Math.PI) / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
const poly = (pts, fill = '#FBE3D8', sw = 3) => `<polygon points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const FLAT = {
  circle: () => `<circle cx="50" cy="50" r="40" fill="#CFE6F2" stroke="${INK}" stroke-width="3"/>`,
  square: () => poly([[14, 14], [86, 14], [86, 86], [14, 86]], '#F7D9A8'),
  rectangle: () => poly([[6, 26], [94, 26], [94, 74], [6, 74]], '#D8ECC8'),
  triangle: () => poly([[50, 10], [92, 86], [8, 86]], '#F7B79C'),
  rhombus: () => poly([[50, 6], [80, 50], [50, 94], [20, 50]], '#E3D3EE'),
  hexagon: () => poly(regular(6, 44, 50, 50, 0), '#FBE3D8'),
  pentagon: () => poly(regular(5, 44, 50, 54), '#DDEBE8'),
  trapezoid: () => poly([[28, 22], [72, 22], [94, 78], [6, 78]], '#F7D9A8'),
  octagon: () => poly(regular(8, 44, 50, 50, 22.5), '#CFE6F2'),
};
const FLAT_FACTS = { circle: [0, 0], triangle: [3, 3], square: [4, 4], rectangle: [4, 4], rhombus: [4, 4], trapezoid: [4, 4], pentagon: [5, 5], hexagon: [6, 6], octagon: [8, 8] };
function flat(kind, px = 64) { return svg(px, px, '0 0 100 100', FLAT[kind](), 'flat-' + kind, `data-tx-shape="${kind}"`); }

/** see-through solids (hidden edges dashed), 120 × 120 */
function solidBody(kind) {
  const P = (pts) => pts.map((q) => q.map(f1).join(',')).join(' ');
  const face = (pts, fill) => `<polygon points="${P(pts)}" fill="${fill}" fill-opacity="0.6" stroke="none"/>`;
  const seg = (a, b, hid) => `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${TEAL}" stroke-width="${hid ? 2 : 3}" stroke-linecap="round"${hid ? ' stroke-dasharray="5 5" data-lcs-hidden="1"' : ''}/>`;
  if (kind === 'cube' || kind === 'rectangular_prism') {
    const [w, h, d] = kind === 'cube' ? [60, 60, 26] : [78, 44, 24];
    const x0 = (120 - w - d) / 2, yb = (120 + h + d) / 2 - d;
    const A = [x0, yb + d / 2], B = [x0 + w, yb + d / 2], Cc = [x0 + w, yb + d / 2 - h], D = [x0, yb + d / 2 - h];
    const o = (q) => [q[0] + d, q[1] - d];
    const [A2, B2, C2, D2] = [A, B, Cc, D].map(o);
    return face([A, B, Cc, D], C.tealSoft) + face([D, Cc, C2, D2], C.creamDeep) + face([B, B2, C2, Cc], C.coralSoft) +
      seg(A2, A, 1) + seg(A2, B2, 1) + seg(A2, D2, 1) + seg(A, B) + seg(B, Cc) + seg(Cc, D) + seg(D, A) + seg(D, D2) + seg(Cc, C2) + seg(B, B2) + seg(D2, C2) + seg(C2, B2);
  }
  if (kind === 'triangular_prism') {
    const A = [14, 96], B = [70, 96], Tp = [42, 46], d = [32, -22];
    const o = (q) => [q[0] + d[0], q[1] + d[1]];
    const [A2, B2, T2] = [A, B, Tp].map(o);
    return face([A, B, Tp], C.tealSoft) + face([B, B2, T2, Tp], C.coralSoft) + face([Tp, T2, A2, A], C.creamDeep) +
      seg(A, A2, 1) + seg(A2, B2, 1) + seg(A2, T2, 1) + seg(A, B) + seg(B, Tp) + seg(Tp, A) + seg(B, B2) + seg(Tp, T2) + seg(B2, T2);
  }
  if (kind === 'pyramid') {
    const A = [16, 98], B = [80, 98], Cc = [104, 76], D = [40, 76], Tp = [60, 12];
    return face([Tp, A, B], C.tealSoft) + face([Tp, B, Cc], C.coralSoft) + seg(D, A, 1) + seg(D, Cc, 1) + seg(Tp, D, 1) + seg(A, B) + seg(B, Cc) + seg(Tp, A) + seg(Tp, B) + seg(Tp, Cc);
  }
  if (kind === 'cylinder') {
    return `<path d="M 24 26 L 24 96 A 36 11 0 0 0 96 96 L 96 26 Z" fill="${C.tealSoft}" fill-opacity="0.6"/><ellipse cx="60" cy="26" rx="36" ry="11" fill="${C.creamDeep}" stroke="${TEAL}" stroke-width="3"/>` +
      `<path d="M 24 96 A 36 11 0 0 1 96 96" fill="none" stroke="${TEAL}" stroke-width="2" stroke-dasharray="5 5" data-lcs-hidden="1"/><path d="M 24 96 A 36 11 0 0 0 96 96" fill="none" stroke="${TEAL}" stroke-width="3"/>` + seg([24, 26], [24, 96]) + seg([96, 26], [96, 96]);
  }
  if (kind === 'cone') {
    return `<path d="M 60 12 L 22 94 A 38 12 0 0 0 98 94 Z" fill="${C.tealSoft}" fill-opacity="0.6"/>` +
      `<path d="M 22 94 A 38 12 0 0 1 98 94" fill="none" stroke="${TEAL}" stroke-width="2" stroke-dasharray="5 5" data-lcs-hidden="1"/><path d="M 22 94 A 38 12 0 0 0 98 94" fill="${C.creamDeep}" fill-opacity="0.5" stroke="${TEAL}" stroke-width="3"/>` + seg([60, 12], [22, 94]) + seg([60, 12], [98, 94]);
  }
  if (kind === 'sphere') {
    return `<defs><radialGradient id="tx3-sph" cx="38%" cy="34%" r="70%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="${TEAL}" stop-opacity="0.45"/></radialGradient></defs><circle cx="60" cy="60" r="44" fill="url(#tx3-sph)" stroke="${TEAL}" stroke-width="3"/>`;
  }
  throw new Error('curr-en-tx3-art: no solid ' + kind);
}
/** faces, edges, vertices of the solids whose counts no book disputes (the round solids: their flat faces only) */
const SOLID_FACTS = {
  cube: { faces: 6, edges: 12, vertices: 8, curved: false, flatFaces: 6, faceShapes: ['square'] },
  rectangular_prism: { faces: 6, edges: 12, vertices: 8, curved: false, flatFaces: 6, faceShapes: ['rectangle'] },
  triangular_prism: { faces: 5, edges: 9, vertices: 6, curved: false, flatFaces: 5, faceShapes: ['triangle', 'rectangle'] },
  pyramid: { faces: 5, edges: 8, vertices: 5, curved: false, flatFaces: 5, faceShapes: ['square', 'triangle'] },
  cylinder: { curved: true, flatFaces: 2, faceShapes: ['circle'] },
  cone: { curved: true, flatFaces: 1, faceShapes: ['circle'] },
  sphere: { curved: true, flatFaces: 0, faceShapes: [] },
};
function solid(kind, px = 80) { return svg(px, px, '0 0 120 120', solidBody(kind), 'solid-' + kind, `data-tx-solid="${kind}"`); }
/** dot paper: cols × rows dots */
function dotGrid(cols, rows, w, h) {
  const dx = w / cols, dy = h / rows;
  let s = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += `<circle cx="${f1(dx / 2 + c * dx)}" cy="${f1(dy / 2 + r * dy)}" r="2.6" fill="${C.inkSoft}"/>`;
  return svg(w, h, `0 0 ${w} ${h}`, s, 'dot-grid');
}

/* ================================================================ rocks */
const ROCK_COLORS = { gray: '#9A9A9A', brown: '#A0714F', pink: '#E7A9A0', black: '#4A4A4A', white: '#F2EEE6' };
/** a rock: size big|small, shape round|flat|pointy, color, texture smooth|rough (each drawn so a child sees it) */
function rock({ size, shape, color, texture }, px = 70, seed = 1) {
  // round: a smooth circle; flat: a thin oval; pointy: a sharp-cornered stone. Rough rocks have a bumpy outline and
  // bumps all over; smooth rocks have a clean outline and a shine.
  const r = size === 'big' ? 46 : 22;   // a big rock about twice a small one (review TX3: "big" must be seen)
  const ry = shape === 'round' ? r * 0.94 : shape === 'flat' ? r * 0.46 : r;
  const rough = texture === 'rough';
  let outline;
  if (shape === 'pointy') {
    let pts = [[50 - r * 0.05, 52 - r], [50 + r * 0.7, 52 + r * 0.35], [50 + r * 0.85, 52 + r * 0.8], [50 - r * 0.9, 52 + r * 0.75], [50 - r * 0.55, 52 + r * 0.1]];
    if (rough) { const out = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; for (let k = 0; k < 4; k++) { const t = k / 4; const x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t; const nx = -(q[1] - p[1]), ny = q[0] - p[0], L = Math.hypot(nx, ny); const d = k % 2 ? r * 0.07 : 0; out.push([x - (nx / L) * d, y - (ny / L) * d]); } }); pts = out; }
    outline = `<polygon points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" stroke-linejoin="round"`;
  } else if (rough) {
    const n = 22, pts = Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n, k = i % 2 ? 0.9 : 1; return [50 + r * k * Math.cos(a), 52 + ry * k * Math.sin(a)]; });
    outline = `<polygon points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" stroke-linejoin="round"`;
  } else outline = `<ellipse cx="50" cy="52" rx="${f1(r)}" ry="${f1(ry)}"`;
  let s = `${outline} fill="${ROCK_COLORS[color]}" stroke="${INK}" stroke-width="2.6"/>`;
  const cy = shape === 'pointy' ? 52 + r * 0.35 : 52;
  if (rough) {
    const n = size === 'big' ? 14 : 7, dr = size === 'big' ? 3.2 : 2.6;
    for (let i = 0; i < n; i++) { const a = ((i * 137.5 + seed * 31) % 360) * Math.PI / 180, d = Math.sqrt(((i * 53 + seed * 17) % 97) / 97); s += `<circle cx="${f1(50 + d * r * (shape === 'pointy' ? 0.38 : 0.6) * Math.cos(a))}" cy="${f1(cy + d * (shape === 'pointy' ? r * 0.3 : ry * 0.55) * Math.sin(a))}" r="${dr}" fill="${color === 'black' ? '#BDB6AA' : INK}" fill-opacity="0.6"/>`; }
  } else {
    const hx = shape === 'pointy' ? 50 - r * 0.25 : 50 - r * 0.38, hy = shape === 'pointy' ? 52 + r * 0.3 : 52 - ry * 0.45;
    s += `<ellipse cx="${f1(hx)}" cy="${f1(hy)}" rx="${f1(r * 0.22)}" ry="${f1(Math.max(2.4, (shape === 'flat' ? ry : r) * 0.12))}" fill="${color === 'white' ? '#C9C2B6' : '#FFFFFF'}" fill-opacity="0.85"/>`;
  }
  return svg(px, px, '0 0 100 100', s, 'rock', `data-tx-rock="${size},${shape},${color},${texture}"`);
}

/* ================================================================ shapes put together and cut apart */
const DASH = `stroke="${CORAL}" stroke-width="3.2" stroke-dasharray="7 6"`;
const COMPOSE = {
  'two-squares': () => poly([[10, 30], [50, 30], [50, 70], [10, 70]], '#F7D9A8') + poly([[50, 30], [90, 30], [90, 70], [50, 70]], '#F7D9A8'),
  'six-triangles': () => regular(6, 44, 50, 50, 0).map((p, i, a) => poly([[50, 50], p, a[(i + 1) % 6]], i % 2 ? '#F7B79C' : '#FBE3D8', 2.4)).join(''),
  'two-trapezoids': () => { const h = regular(6, 44, 50, 50, 0); return poly([h[3], h[4], h[5], h[0]], '#E3D3EE') + poly([h[0], h[1], h[2], h[3]], '#D8ECC8'); },
  'three-rhombuses': () => { const h = regular(6, 44, 50, 50, 0); return poly([[50, 50], h[0], h[1], h[2]], '#E3D3EE') + poly([[50, 50], h[2], h[3], h[4]], '#CFE6F2') + poly([[50, 50], h[4], h[5], h[0]], '#F7D9A8'); },
  'two-triangles-square': () => poly([[14, 14], [86, 14], [86, 86]], '#F7B79C') + poly([[14, 14], [86, 86], [14, 86]], '#FBE3D8'),
  'rect-diagonal': () => poly([[6, 26], [94, 26], [94, 74], [6, 74]], '#D8ECC8') + `<line x1="6" y1="74" x2="94" y2="26" ${DASH}/>`,
  'rect-half': () => poly([[6, 26], [94, 26], [94, 74], [6, 74]], '#D8ECC8') + `<line x1="2" y1="50" x2="98" y2="50" ${DASH}/>`,
  'rect-square-out': () => poly([[4, 35], [96, 35], [96, 65], [4, 65]], '#D8ECC8') + `<line x1="34" y1="29" x2="34" y2="71" ${DASH}/>`,   // a 30 x 30 square cut off a long rectangle
  'square-half': () => poly([[14, 14], [86, 14], [86, 86], [14, 86]], '#F7D9A8') + `<line x1="10" y1="50" x2="90" y2="50" ${DASH}/>`,
  'circle-half': () => `<circle cx="50" cy="50" r="40" fill="#CFE6F2" stroke="${INK}" stroke-width="3"/><line x1="50" y1="4" x2="50" y2="96" ${DASH}/>`,
  'square-four': () => poly([[14, 14], [86, 14], [86, 86], [14, 86]], '#F7D9A8') + `<line x1="50" y1="10" x2="50" y2="90" ${DASH}/><line x1="10" y1="50" x2="90" y2="50" ${DASH}/>`,
  'rect-four-triangles': () => poly([[6, 26], [94, 26], [94, 74], [6, 74]], '#D8ECC8') + `<line x1="6" y1="26" x2="94" y2="74" ${DASH}/><line x1="6" y1="74" x2="94" y2="26" ${DASH}/>`,
  'hexagon-half': () => poly(regular(6, 44, 50, 50, 0), '#FBE3D8') + `<line x1="2" y1="50" x2="98" y2="50" ${DASH}/>`,
};
function compose(kind, px = 84) { return svg(px, px, '0 0 100 100', COMPOSE[kind](), 'compose-' + kind, `data-tx-compose="${kind}"`); }

/* ================================================================ things the library has no picture of */
const OBJ = {
  goggles: { label: 'safety goggles', d: () => `<rect x="8" y="34" width="84" height="34" rx="16" fill="#CFE6F2" stroke="${INK}" stroke-width="3"/><line x1="50" y1="36" x2="50" y2="66" stroke="${INK}" stroke-width="3"/><path d="M8,50 C2,50 2,44 0,44 M92,50 C98,50 98,44 100,44" stroke="${INK}" stroke-width="3" fill="none"/><path d="M18,42 q8,-4 14,0 M58,42 q8,-4 14,0" stroke="#FFFFFF" stroke-width="3" fill="none"/>` },
  'hand-lens': { label: 'a hand lens', d: () => `<circle cx="40" cy="40" r="28" fill="#DDEBE8" stroke="${INK}" stroke-width="5"/><path d="M28,30 q8,-8 18,-4" stroke="#FFFFFF" stroke-width="4" fill="none"/><line x1="60" y1="60" x2="90" y2="90" stroke="#8A6A4A" stroke-width="12" stroke-linecap="round"/>` },
  'wash-hands': { label: 'hands washed with soap and water', d: () => `<path d="M30,10 h30 v10 h-10 v8" fill="none" stroke="${INK}" stroke-width="4"/><path d="M50,32 v10 M46,48 v8 M54,46 v10" stroke="#4F86C6" stroke-width="3" stroke-linecap="round"/><ellipse cx="50" cy="76" rx="34" ry="16" fill="#F2C9A8" stroke="${INK}" stroke-width="3"/><circle cx="34" cy="64" r="6" fill="#FFFFFF" stroke="${INK}" stroke-width="1.5"/><circle cx="62" cy="62" r="5" fill="#FFFFFF" stroke="${INK}" stroke-width="1.5"/><circle cx="48" cy="60" r="4" fill="#FFFFFF" stroke="${INK}" stroke-width="1.5"/>` },
  'hot-plate': { label: 'a hot plate', d: () => `<rect x="10" y="56" width="80" height="30" rx="6" fill="#B8BDC2" stroke="${INK}" stroke-width="3"/><ellipse cx="50" cy="56" rx="30" ry="8" fill="#E4574B" stroke="${INK}" stroke-width="3"/><path d="M36,40 q-6,-8 0,-16 M50,40 q-6,-8 0,-16 M64,40 q-6,-8 0,-16" stroke="${CORAL}" stroke-width="3" fill="none"/>` },
  ramp: { label: 'a toy car on a ramp', d: () => `<polygon points="6,90 94,90 6,40" fill="#E8C48A" stroke="${INK}" stroke-width="3"/><g transform="rotate(29 40 58)"><rect x="26" y="44" width="30" height="12" rx="4" fill="#E4574B" stroke="${INK}" stroke-width="2.4"/><circle cx="32" cy="58" r="5" fill="${INK}"/><circle cx="50" cy="58" r="5" fill="${INK}"/></g>` },
  terrarium: { label: 'a terrarium', d: () => `<rect x="10" y="20" width="80" height="70" rx="6" fill="#EAF4F8" stroke="${INK}" stroke-width="3"/><rect x="12" y="66" width="76" height="22" fill="#8A6A4A"/><path d="M30,66 v-18 M30,52 q-10,-4 -12,-14 M30,56 q10,-4 12,-12 M66,66 v-22 M66,50 q-8,-6 -6,-16 M66,54 q8,-4 14,-10" stroke="#3E8E4A" stroke-width="3.4" fill="none" stroke-linecap="round"/><ellipse cx="48" cy="82" rx="8" ry="4" fill="#9A9A9A"/><rect x="8" y="14" width="84" height="8" rx="3" fill="#B8BDC2" stroke="${INK}" stroke-width="2"/>` },
  'sun-earth-moon': { label: 'a model of the Sun, Earth and Moon', d: () => `<circle cx="22" cy="50" r="18" fill="#F6C343" stroke="${INK}" stroke-width="2.4"/><ellipse cx="62" cy="50" rx="30" ry="12" fill="none" stroke="${C.inkSoft}" stroke-width="1.6" stroke-dasharray="4 4"/><circle cx="88" cy="48" r="8" fill="#4F86C6" stroke="${INK}" stroke-width="2"/><circle cx="96" cy="34" r="3.5" fill="#C9C9C9" stroke="${INK}" stroke-width="1.4"/>` },
  'landform-model': { label: 'a clay model of a mountain and a river', d: () => `<rect x="4" y="70" width="92" height="20" rx="3" fill="#E8C48A" stroke="${INK}" stroke-width="2.4"/><polygon points="14,72 40,24 66,72" fill="#A0714F" stroke="${INK}" stroke-width="2.6"/><polygon points="32,38 40,24 48,38 44,36 40,40 36,36" fill="#FFFFFF"/><path d="M62,76 q12,6 34,4" stroke="#4F86C6" stroke-width="5" fill="none"/>` },
  'whisper': { label: 'a child whispering', d: () => `<circle cx="38" cy="44" r="22" fill="#F2C9A8" stroke="${INK}" stroke-width="3"/><circle cx="32" cy="40" r="2.6" fill="${INK}"/><path d="M44,52 q-4,4 -8,0" stroke="${INK}" stroke-width="2.4" fill="none"/><rect x="47" y="44" width="6" height="18" rx="3" fill="#F2C9A8" stroke="${INK}" stroke-width="2"/><path d="M68,38 q6,6 0,12 M76,34 q8,10 0,20" stroke="${C.inkSoft}" stroke-width="2.4" fill="none" stroke-dasharray="3 4"/>` },
  'fire-alarm': { label: 'a fire alarm', d: () => `<rect x="24" y="18" width="52" height="64" rx="8" fill="#E4574B" stroke="${INK}" stroke-width="3"/><circle cx="50" cy="44" r="14" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/><rect x="40" y="64" width="20" height="10" rx="3" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/><path d="M12,36 q-6,14 0,28 M88,36 q6,14 0,28 M4,30 q-8,20 0,40 M96,30 q8,20 0,40" stroke="${CORAL}" stroke-width="3" fill="none"/>` },
  telescope: { label: 'a telescope', d: () => `<g transform="rotate(-28 50 50)"><rect x="12" y="38" width="62" height="18" rx="4" fill="#4F86C6" stroke="${INK}" stroke-width="3"/><rect x="72" y="34" width="16" height="26" rx="3" fill="#2F5F96" stroke="${INK}" stroke-width="3"/><rect x="4" y="42" width="10" height="10" fill="#B8BDC2" stroke="${INK}" stroke-width="2"/></g><path d="M44,62 L30,94 M48,62 L50,94 M52,62 L70,94" stroke="${INK}" stroke-width="3"/>` },
  // a red toy wagon with its pull handle (G1-872, review TX3: no library picture of a wagon), in the library's flat style:
  // flat fills, a darker band for the shaded side, a light rim, no heavy outline
  wagon: { label: 'a toy wagon', d: () => `<ellipse cx="54" cy="90" rx="40" ry="4" fill="#000000" fill-opacity="0.08"/>`
    + `<path d="M26,66 L8,30" stroke="#55616B" stroke-width="4.5" stroke-linecap="round"/><path d="M8,30 L3,22 M8,30 L14,23" stroke="#55616B" stroke-width="4" stroke-linecap="round"/><rect x="0" y="16" width="17" height="7" rx="3.5" fill="#3A444C" transform="rotate(-8 8 19)"/>`
    + `<rect x="22" y="64" width="12" height="5" rx="2" fill="#55616B"/>`
    + `<path d="M24,44 H92 L88,70 H28 Z" fill="#E4574B"/><path d="M26,58 H90 L88,70 H28 Z" fill="#B9402F"/><rect x="21" y="40" width="74" height="7" rx="3.5" fill="#F27E70"/>`
    + `<path d="M30,50 H84" stroke="#F59A8F" stroke-width="3" stroke-linecap="round" stroke-opacity="0.8"/>`
    + `<rect x="34" y="68" width="6" height="7" fill="#55616B"/><rect x="74" y="68" width="6" height="7" fill="#55616B"/>`
    + `<circle cx="37" cy="79" r="10" fill="#323C44"/><circle cx="37" cy="79" r="4.5" fill="#C9D1D6"/><path d="M30,74 A9,9 0 0 1 36,70.5" stroke="#5E6A73" stroke-width="2" fill="none" stroke-linecap="round"/>`
    + `<circle cx="77" cy="79" r="10" fill="#323C44"/><circle cx="77" cy="79" r="4.5" fill="#C9D1D6"/><path d="M70,74 A9,9 0 0 1 76,70.5" stroke="#5E6A73" stroke-width="2" fill="none" stroke-linecap="round"/>` },
};
const isArt = (p) => /^art:/.test(String(p));
const artName = (p) => String(p).slice(4);
const artLabel = (p) => (OBJ[artName(p)] || {}).label;
function drawArt(p, px) {
  const n = artName(p);
  if (OBJ[n]) return svg(px, px, '0 0 100 100', OBJ[n].d(), n);
  if (FLAT[n]) return flat(n, px);
  throw new Error('curr-en-tx3-art: no drawing ' + n);
}
const ART = Object.assign({}, OBJ, Object.fromEntries(Object.keys(FLAT).map((k) => [k, { label: 'a ' + k }])));

module.exports = { svg, f1, T, INK, TEAL, CORAL, tenFrame, dice, graphGrid, UNITS, measureRow, openLine, fracStrip, fracCircle, barParts, barTimes, areaModel,
  FLAT, FLAT_FACTS, flat, solid, SOLID_FACTS, dotGrid, rock, ROCK_COLORS, COMPOSE, compose, ART, isArt, artName, artLabel, drawArt };
