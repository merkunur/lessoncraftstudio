/**
 * su-de-g6-art.js — the drawings in code of Batch DE-G6 (German pages for the last open curriculum lines, Daily Teaching
 * System, 2026-12-21): bottles with water and straws (Töne aus Luft), thermometers, German road signs (StVO shapes and
 * colours), a crossing seen from above, two meshing gears, a lever, the robot grid with arrow programs, and the room plans
 * of the Vorschule treasure map. Every svg carries data-lcs-prim="ns-art" and only the colours of PAL (the type's own
 * verify checks them). Each drawing states what it shows in data attributes, so the gate recomputes every key from them.
 */
'use strict';
const ART2 = require('./lit-de-c2-art.js');

const PAL = ['#146B5E', '#2B2622', '#2E2A26', '#2E6DA4', '#3A3530', '#4A443D', '#4E8A3C', '#7FB3D5', '#8A8276', '#8C5A2B', '#B5432F', '#B5651D', '#C0392B', '#C8BFAE', '#D9661C', '#D9D2C5', '#DDEBE8', '#E0A800', '#E8DCC4', '#F0E4CB', '#F2784B', '#F4C430', '#F5E9D2', '#F7F3EA', '#FBE3D8', '#FBE7A6', '#FBF3E4', '#FFF4EF', '#FFFDF4', '#FFFFFF'];
const INK = '#3A3530';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const svg = (w, h, inner, attrs = '') => `<svg data-lcs-prim="ns-art" data-c3-figure="1"${attrs ? ' ' + attrs : ''} width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
const T = (x, y, s, size = 15, anchor = 'middle', weight = 800, fill = INK) => `<text x="${x}" y="${y}" font-family="Nunito, sans-serif" font-weight="${weight}" font-size="${size}" text-anchor="${anchor}" fill="${fill}">${esc(s)}</text>`;

/* ---------------------------------------------------------------- Töne aus Luft */
/** a bottle with water up to `fill` (0..1 of its body) */
function bottle(fill, w = 62, h = 130) {
  const bx = 8, bw = w - 16, top = 34, bot = h - 6, neck = 14;
  const water = bot - (bot - top - 6) * fill;
  const body = `M${w / 2 - neck / 2} 4 h${neck} v18 q${(bw - neck) / 2} 6 ${(bw - neck) / 2} 16 V${bot - 6} q0 6 -6 6 H${bx + 6} q-6 0 -6 -6 V38 q0 -10 ${(bw - neck) / 2} -16 V4 z`;
  return svg(w, h, `<path d="${body}" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/><clipPath id="bc${Math.round(fill * 100)}"><path d="${body}"/></clipPath>` +
    `<rect x="0" y="${water.toFixed(1)}" width="${w}" height="${(h - water).toFixed(1)}" fill="#7FB3D5" clip-path="url(#bc${Math.round(fill * 100)})"/><path d="${body}" fill="none" stroke="${INK}" stroke-width="2"/>`,
  `data-g6-bottle="${fill}"`);
}
/** a drinking straw of `len` px, cut to a point at its top (a straw whistle) */
function straw(len, w = 40, h = 150) {
  // a drinking straw: a thin white tube with red rings, its top end pressed flat and cut to a V (the reed of a straw flute)
  const x = w / 2 - 5, y0 = h - 6 - len, tw = 10;
  let g = `<rect x="${x}" y="${y0 + 14}" width="${tw}" height="${h - 6 - y0 - 14}" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>`;
  for (let y = y0 + 22; y < h - 10; y += 12) g += `<rect x="${x + 1}" y="${y}" width="${tw - 2}" height="5" fill="#C0392B"/>`;
  g += `<path d="M${x - 2} ${y0 + 15} L${x - 2} ${y0} L${x + tw / 2} ${y0 + 8} L${x + tw + 2} ${y0} L${x + tw + 2} ${y0 + 15} Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
  return svg(w, h, g, `data-g6-straw="${len}"`);
}
/** a thermometer, the red column up to `level` (0..1) */
function thermo(level, w = 44, h = 130) {
  const top = 10, bot = h - 34, col = bot - (bot - top) * level;
  let g = `<rect x="${w / 2 - 7}" y="${top - 4}" width="14" height="${bot - top + 12}" rx="7" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i <= 5; i++) { const y = top + ((bot - top) * i) / 5; g += `<line x1="${w / 2 + 9}" y1="${y}" x2="${w / 2 + 16}" y2="${y}" stroke="${INK}" stroke-width="1.5"/>`; }
  g += `<rect x="${w / 2 - 3}" y="${col.toFixed(1)}" width="6" height="${(bot + 8 - col).toFixed(1)}" fill="#C0392B"/><circle cx="${w / 2}" cy="${h - 20}" r="13" fill="#C0392B" stroke="${INK}" stroke-width="2"/>`;
  return svg(w, h, g, `data-g6-thermo="${level}"`);
}

/* ---------------------------------------------------------------- road signs (StVO shapes and colours) */
/** a bicycle pictogram in a box of size s, centred at (cx, cy) */
function bikeAt(cx, cy, s, col) {
  const r = s * 0.2, lx = cx - s * 0.3, rx = cx + s * 0.3, y = cy + s * 0.12;
  return `<g fill="none" stroke="${col}" stroke-width="${Math.max(2, s * 0.06)}" stroke-linecap="round" stroke-linejoin="round"><circle cx="${lx}" cy="${y}" r="${r}"/><circle cx="${rx}" cy="${y}" r="${r}"/>` +
    `<path d="M${lx} ${y} L${cx - s * 0.05} ${y - s * 0.28} L${cx + s * 0.2} ${y - s * 0.28} L${rx} ${y} M${cx - s * 0.05} ${y - s * 0.28} L${cx} ${y} L${cx + s * 0.2} ${y - s * 0.28} M${cx - s * 0.1} ${y - s * 0.36} h${s * 0.12} M${cx + s * 0.16} ${y - s * 0.4} l${s * 0.05} ${s * 0.12}"/></g>`;
}
/** a walking person in a box of size s centred at (cx, cy) */
function personAt(cx, cy, s, col) {
  return `<circle cx="${cx}" cy="${cy - s * 0.36}" r="${s * 0.1}" fill="${col}"/><g fill="none" stroke="${col}" stroke-width="${Math.max(2.5, s * 0.08)}" stroke-linecap="round"><path d="M${cx} ${cy - s * 0.22} L${cx} ${cy + s * 0.08} M${cx} ${cy + s * 0.08} L${cx - s * 0.14} ${cy + s * 0.38} M${cx} ${cy + s * 0.08} L${cx + s * 0.14} ${cy + s * 0.38} M${cx - s * 0.16} ${cy - s * 0.05} L${cx} ${cy - s * 0.18} L${cx + s * 0.16} ${cy - s * 0.02}"/></g>`;
}
const SIGNS = ['radweg', 'geh-und-radweg', 'stop', 'vorfahrt-gewaehren', 'vorfahrtstrasse', 'rechts-vor-links', 'einfahrt-verboten', 'verbot-rad', 'gehweg'];
function sign(kind, s = 84) {
  const c = s / 2, r = s / 2 - 3;
  let g;
  if (kind === 'radweg') g = `<circle cx="${c}" cy="${c}" r="${r}" fill="#2E6DA4" stroke="#FFFFFF" stroke-width="2"/>${bikeAt(c, c, s * 0.62, '#FFFFFF')}`;
  else if (kind === 'gehweg') g = `<circle cx="${c}" cy="${c}" r="${r}" fill="#2E6DA4" stroke="#FFFFFF" stroke-width="2"/>${personAt(c, c + s * 0.04, s * 0.62, '#FFFFFF')}`;
  else if (kind === 'geh-und-radweg') g = `<circle cx="${c}" cy="${c}" r="${r}" fill="#2E6DA4" stroke="#FFFFFF" stroke-width="2"/><line x1="${s * 0.14}" y1="${c}" x2="${s * 0.86}" y2="${c}" stroke="#FFFFFF" stroke-width="3"/>${personAt(c, c - s * 0.2, s * 0.36, '#FFFFFF')}${bikeAt(c, c + s * 0.2, s * 0.4, '#FFFFFF')}`;
  else if (kind === 'stop') { const p = []; for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + (i * Math.PI) / 4; p.push(`${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`); } g = `<polygon points="${p.join(' ')}" fill="#C0392B" stroke="#FFFFFF" stroke-width="3"/>${T(c, c + s * 0.1, 'STOP', s * 0.27, 'middle', 900, '#FFFFFF')}`; }
  else if (kind === 'vorfahrt-gewaehren') g = `<polygon points="4,8 ${s - 4},8 ${c},${s - 6}" fill="#FFFFFF" stroke="#C0392B" stroke-width="${s * 0.1}" stroke-linejoin="round"/>`;
  else if (kind === 'vorfahrtstrasse') g = `<polygon points="${c},3 ${s - 3},${c} ${c},${s - 3} 3,${c}" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/><polygon points="${c},${s * 0.2} ${s * 0.8},${c} ${c},${s * 0.8} ${s * 0.2},${c}" fill="#F4C430" stroke="${INK}" stroke-width="1.5"/>`;
  else if (kind === 'rechts-vor-links') g = `<polygon points="${c},6 ${s - 4},${s - 8} 4,${s - 8}" fill="#FFFFFF" stroke="#C0392B" stroke-width="${s * 0.1}" stroke-linejoin="round"/><path d="M${c - s * 0.15} ${s * 0.42} L${c + s * 0.15} ${s * 0.74} M${c + s * 0.15} ${s * 0.42} L${c - s * 0.15} ${s * 0.74}" stroke="${INK}" stroke-width="${s * 0.07}" stroke-linecap="butt"/>`;
  else if (kind === 'einfahrt-verboten') g = `<circle cx="${c}" cy="${c}" r="${r}" fill="#C0392B" stroke="#FFFFFF" stroke-width="2"/><rect x="${s * 0.2}" y="${c - s * 0.08}" width="${s * 0.6}" height="${s * 0.16}" fill="#FFFFFF"/>`;
  else if (kind === 'verbot-rad') g = `<circle cx="${c}" cy="${c}" r="${r - s * 0.04}" fill="#FFFFFF" stroke="#C0392B" stroke-width="${s * 0.09}"/>${bikeAt(c, c, s * 0.56, INK)}`;
  else throw new Error('su-de-g6-art: no sign ' + kind);
  return svg(s, s, g, `data-g6-sign="${kind}"`);
}

/* ---------------------------------------------------------------- a crossing from above: you on the bicycle come from below,
 * a car comes from the left or the right; a sign may stand at your corner. Straight ahead for both. */
function crossing({ car, mine = null, w = 250, h = 220 }) {
  const cx = w / 2, cy = h / 2, rw = 56;
  let g = `<rect x="0" y="0" width="${w}" height="${h}" fill="#DDEBE8"/><rect x="${cx - rw / 2}" y="0" width="${rw}" height="${h}" fill="#C8BFAE"/><rect x="0" y="${cy - rw / 2}" width="${w}" height="${rw}" fill="#C8BFAE"/>`;
  g += `<line x1="${cx}" y1="0" x2="${cx}" y2="${cy - rw / 2 - 4}" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="8 8"/><line x1="${cx}" y1="${cy + rw / 2 + 4}" x2="${cx}" y2="${h}" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="8 8"/>`;
  g += `<line x1="0" y1="${cy}" x2="${cx - rw / 2 - 4}" y2="${cy}" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="8 8"/><line x1="${cx + rw / 2 + 4}" y1="${cy}" x2="${w}" y2="${cy}" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="8 8"/>`;
  // you: a bicycle in the right lane of the road from below, an arrow up
  const bx = cx + rw / 4, by = h - 34;
  g += `<rect x="${bx - 15}" y="${by - 18}" width="30" height="30" rx="6" fill="#FFFFFF" stroke="${INK}" stroke-width="1.5"/>${bikeAt(bx, by - 3, 26, INK)}<path d="M${bx} ${by - 24} V${by - 46} M${bx - 6} ${by - 40} L${bx} ${by - 47} L${bx + 6} ${by - 40}" fill="none" stroke="#146B5E" stroke-width="3" stroke-linecap="round"/>`;
  g += T(bx + 24, h - 8, 'du', 15, 'start');
  // the car: from the left it drives in the lower lane to the right; from the right in the upper lane to the left
  const left = car === 'links', ky = left ? cy + rw / 4 : cy - rw / 4, kx = left ? 30 : w - 30, dir = left ? 1 : -1;
  g += `<rect x="${kx - 20}" y="${ky - 11}" width="40" height="22" rx="6" fill="#2E6DA4" stroke="${INK}" stroke-width="1.5"/><rect x="${kx + dir * 4 - 6}" y="${ky - 8}" width="12" height="16" rx="2" fill="#DDEBE8"/>`;
  g += `<path d="M${kx + dir * 24} ${ky} h${dir * 18} M${kx + dir * 36} ${ky - 6} l${dir * 7} 6 l${-dir * 7} 6" fill="none" stroke="#146B5E" stroke-width="3" stroke-linecap="round"/>`;
  if (mine) g += `<g transform="translate(${cx + rw / 2 + 8},${cy + rw / 2 + 8})">${sign(mine, 38).replace(/<svg[^>]*>/, '').replace('</svg>', '')}</g>`;
  return svg(w, h, g, `data-g6-crossing="${car}|${mine || 'keins'}"`);
}
/** who goes first (the StVO rule the page teaches; the gate holds its own copy) */
const firstAt = (car, mine) => (mine === 'vorfahrtstrasse' ? 'du' : mine === 'stop' || mine === 'vorfahrt-gewaehren' ? 'auto' : car === 'rechts' ? 'auto' : 'du');

/* ---------------------------------------------------------------- gears and a lever */
function gearPath(cx, cy, r, n) {
  const ro = r + 7, ri = r - 2; let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * 2 * Math.PI, a1 = ((i + 0.25) / n) * 2 * Math.PI, a2 = ((i + 0.5) / n) * 2 * Math.PI, a3 = ((i + 0.75) / n) * 2 * Math.PI;
    const p = (a, rr) => `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
    d += `${i ? 'L' : 'M'}${p(a0, ri)} L${p(a1, ro)} L${p(a2, ro)} L${p(a3, ri)} `;
  }
  return d + 'Z';
}
/** two meshing gears: big with nBig teeth, small with nSmall teeth; their tooth counts are written under them */
function gears(nBig, nSmall, w = 300, h = 170) {
  const rB = 3 * nBig, rS = 3 * nSmall, cyB = rB + 10, cxB = 20 + rB + 7, cxS = cxB + rB + rS + 8, cyS = rB + 10;
  const sc = Math.min(1, (w - 10) / (cxS + rS + 10), (h - 30) / (2 * rB + 20));
  let g = `<g transform="scale(${sc.toFixed(3)})"><path d="${gearPath(cxB, cyB, rB, nBig)}" fill="#F4C430" stroke="${INK}" stroke-width="2"/><circle cx="${cxB}" cy="${cyB}" r="6" fill="${INK}"/>`;
  g += `<path d="${gearPath(cxS, cyS, rS, nSmall)}" fill="#7FB3D5" stroke="${INK}" stroke-width="2"/><circle cx="${cxS}" cy="${cyS}" r="5" fill="${INK}"/></g>`;
  g += T(cxB * sc, h - 10, `${nBig} Zähne`, 16) + T(cxS * sc, h - 10, `${nSmall} Zähne`, 16);
  return svg(w, h, g, `data-g6-gears="${nBig}|${nSmall}"`);
}
/** a lever (a bar that lifts a crate, seen from the side): the crate on the left end of the bar, the pivot (a stone)
 *  under the bar near the crate, three places A B C along the long arm at the distances given in `places`
 *  ({ L: letter, d: 0..1 of the long arm, 1 = the far end }) */
function lever(places, w = 330, h = 140, flip = false) {
  // flip: the crate on the right, the long arm to the left (the drawing mirrored, the words not)
  const X = (x) => (flip ? w - x : x);
  const y = 70, xL = 12, xP = 92, x1 = w - 14;
  let g = `<rect x="${flip ? X(xL + 58) : xL}" y="${y - 44}" width="58" height="40" rx="3" fill="#E0A800" stroke="${INK}" stroke-width="2"/>` + T(X(xL + 29), y - 18, 'Kiste', 13, 'middle', 800);
  g += `<rect x="${flip ? X(x1) : xL - 4}" y="${y - 4}" width="${x1 - xL + 4}" height="9" rx="3" fill="#8A8276" stroke="${INK}" stroke-width="2"/>`;
  g += `<path d="M${X(xP)} ${y + 6} L${X(xP) - 18} ${y + 34} L${X(xP) + 18} ${y + 34} Z" fill="#C0392B" stroke="${INK}" stroke-width="2"/><path d="M8 ${y + 35} H${w - 8}" stroke="${INK}" stroke-width="2"/>`;
  g += T(X(xP), y + 54, 'Drehpunkt', 14, 'middle', 800);
  for (const p of places) { const x = X(xP + 34 + p.d * (x1 - xP - 46)); g += `<path d="M${x} ${y - 40} V${y - 9} M${x - 6} ${y - 16} L${x} ${y - 9} L${x + 6} ${y - 16}" fill="none" stroke="#146B5E" stroke-width="3" stroke-linecap="round"/>` + T(x, y - 46, p.L, 17); }
  return svg(w, h, g, `data-g6-lever="${places.map((p) => p.L + ':' + p.d).join('|')}"`);
}

/* ---------------------------------------------------------------- the robot grid and arrow programs */
const DIRS = { o: [0, -1], u: [0, 1], l: [-1, 0], r: [1, 0] };
/** run a program (a string of o u l r) from cell [x, y] on an n x n grid; null when the robot leaves the grid or meets a tree */
function run(start, prog, n, trees = []) {
  let [x, y] = start;
  for (const c of prog) { x += DIRS[c][0]; y += DIRS[c][1]; if (x < 0 || y < 0 || x >= n || y >= n || trees.some((t) => t[0] === x && t[1] === y)) return null; }
  return [x, y];
}
function arrowIcon(c, s = 30) {
  const rot = { o: 0, r: 90, u: 180, l: 270 }[c];
  return `<svg data-lcs-prim="ns-art" data-g6-arrow="${c}" width="${s}" height="${s}" viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="28" height="28" rx="6" fill="#FBF3E4" stroke="${INK}" stroke-width="1.5"/><g transform="rotate(${rot} 15 15)"><path d="M15 6 L23 15 H18 V24 H12 V15 H7 Z" fill="#146B5E"/></g></svg>`;
}
/** a program as a row of arrow tiles (numbered above when `numbered`) */
const program = (prog, s = 30, numbered = false) => `<div data-g6-prog="${prog}" style="display:flex;gap:4px;align-items:flex-end">${[...prog].map((c, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:1px">${numbered ? `<span style="font:800 13px Nunito,sans-serif;color:${INK}">${i + 1}</span>` : ''}${arrowIcon(c, s)}</div>`).join('')}</div>`;
const THING = {
  stern: (x, y, s) => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? s * 0.18 : s * 0.4; p.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`); } return `<polygon points="${p.join(' ')}" fill="#F4C430" stroke="${INK}" stroke-width="1.5"/>`; },
  apfel: (x, y, s) => `<circle cx="${x}" cy="${y + 2}" r="${s * 0.3}" fill="#C0392B" stroke="${INK}" stroke-width="1.5"/><path d="M${x} ${y - s * 0.26} q${s * 0.12} ${-s * 0.14} ${s * 0.22} ${-s * 0.08}" stroke="#4E8A3C" stroke-width="3" fill="none"/>`,
  ball: (x, y, s) => `<circle cx="${x}" cy="${y}" r="${s * 0.3}" fill="#7FB3D5" stroke="${INK}" stroke-width="1.5"/><path d="M${x - s * 0.3} ${y} h${s * 0.6} M${x} ${y - s * 0.3} v${s * 0.6}" stroke="#FFFFFF" stroke-width="2"/>`,
  baum: (x, y, s) => `<rect x="${x - s * 0.06}" y="${y + s * 0.08}" width="${s * 0.12}" height="${s * 0.28}" fill="#8C5A2B"/><circle cx="${x}" cy="${y - s * 0.06}" r="${s * 0.28}" fill="#4E8A3C" stroke="${INK}" stroke-width="1.5"/>`,
};
/** the grid: columns A… and rows 1…, the robot at start, things { name: [x, y] }, trees [[x, y]] */
function robotGrid({ n = 5, start, things = {}, trees = [], cell = 46 }) {
  const o = 24, w = o + n * cell + 6, h = o + n * cell + 6;
  let g = '';
  for (let i = 0; i < n; i++) { g += T(o + i * cell + cell / 2, 17, String.fromCharCode(65 + i), 15) + T(11, o + i * cell + cell / 2 + 5, String(i + 1), 15); }
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g += `<rect x="${o + i * cell}" y="${o + j * cell}" width="${cell}" height="${cell}" fill="#FFFDF4" stroke="#C8BFAE" stroke-width="1.5"/>`;
  g += `<rect x="${o}" y="${o}" width="${n * cell}" height="${n * cell}" fill="none" stroke="${INK}" stroke-width="2"/>`;
  const at = (p) => [o + p[0] * cell + cell / 2, o + p[1] * cell + cell / 2];
  for (const t of trees) { const [x, y] = at(t); g += `<g data-g6-tree="${t.join(',')}">${THING.baum(x, y, cell)}</g>`; }
  for (const [k, p] of Object.entries(things)) { const [x, y] = at(p); g += `<g data-g6-thing="${k}|${p.join(',')}">${THING[k](x, y, cell)}</g>`; }
  { const [x, y] = at(start); g += `<g data-g6-robot="${start.join(',')}"><rect x="${x - cell * 0.3}" y="${y - cell * 0.3}" width="${cell * 0.6}" height="${cell * 0.6}" rx="6" fill="#8A8276" stroke="${INK}" stroke-width="1.5"/><circle cx="${x - cell * 0.12}" cy="${y - cell * 0.05}" r="${cell * 0.07}" fill="#FFFFFF"/><circle cx="${x + cell * 0.12}" cy="${y - cell * 0.05}" r="${cell * 0.07}" fill="#FFFFFF"/><rect x="${x - cell * 0.14}" y="${y + cell * 0.12}" width="${cell * 0.28}" height="${cell * 0.06}" fill="#FFFFFF"/></g>`; }
  return svg(w, h, g, `data-g6-grid="${n}"`);
}
/** a cell's name (A1 … E5) */
const cellName = (p) => String.fromCharCode(65 + p[0]) + (p[1] + 1);

/* ---------------------------------------------------------------- the Vorschule room plans (K-183) */
const SPOTS = [[14, 14], [86, 14], [158, 14], [14, 92], [86, 92], [158, 92]];
/** a room from above with things at spots; mode: full (things + cross) | empty (only the cross) | nocross (things, no
 *  cross) | blocks (grey blocks for the things + cross). The cross lies on the thing crossAt (or its spot when empty). */
function roomPlan({ things, crossAt, mode, w = 214, h = 158, cell = 50 }) {
  const sx = (w - 16) / 222, sy = (h - 16) / 150;
  let g = `<rect x="3" y="3" width="${w - 6}" height="${h - 6}" fill="#FFFDF4" stroke="${INK}" stroke-width="5"/><rect x="${w / 2 - 22}" y="0" width="44" height="7" fill="#FFFDF4"/>`;
  things.forEach((t) => {
    const x = 8 + t.x * sx, y = 8 + t.y * sy;
    if (mode === 'empty') return;
    if (mode === 'blocks') g += `<rect x="${x + 4}" y="${y + 4}" width="${cell - 8}" height="${cell - 8}" rx="4" fill="#C8BFAE" stroke="${INK}" stroke-width="1.5"/>`;
    else g += `<g transform="translate(${x},${y})">${ART2.topView(t.k, cell, '#D9D2C5').replace(/<svg[^>]*>/, '').replace('</svg>', '')}</g>`;
  });
  if (mode !== 'nocross') { const t = things.find((x) => x.k === crossAt); const x = 8 + t.x * sx + cell / 2, y = 8 + t.y * sy + cell / 2; g += `<path d="M${x - 13} ${y - 13} L${x + 13} ${y + 13} M${x + 13} ${y - 13} L${x - 13} ${y + 13}" stroke="#C0392B" stroke-width="6" stroke-linecap="round"/>`; }
  return svg(w, h, g, `data-g6-plan="${mode}" data-g6-cross="${mode === 'nocross' ? '' : crossAt}" data-g6-things="${mode === 'empty' ? '' : things.map((t) => t.k).join(',')}"`);
}

module.exports = { PAL, INK, svg, T, bottle, straw, thermo, sign, SIGNS, crossing, firstAt, gears, lever, run, arrowIcon, program, robotGrid, cellName, roomPlan, SPOTS, DIRS };
