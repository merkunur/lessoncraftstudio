/**
 * math-de-c2-art.js — the drawings in code of Batch DE-MATH-C2 (German Mathematik, Vorschule and Klasse 1-3, 2026-12-17):
 * Zwanzigerfeld and Hunderterfeld with Plättchen, euro coins and notes (diameters in the order of the real coins), a
 * crate with its number, dice, blocks along a stick, pattern strips (fence, tiles, jumper, beads), arrow cards, cubes in
 * isometric view (buildings, a die), nets, solids and their views, Karopapier with figures, a plan grid, lines and
 * angles, number signs (clock, calendar, house number, bus, telephone, price tag), bags of balls, a bar chart.
 * Pure functions returning svg strings; nothing here reads the picture cache at load (a type module loads without it).
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');

const T = TOK.color;
const f1 = (v) => (Math.round(v * 10) / 10).toString();
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// every drawing is marked as art (sk-art): the print lint's palette list is for the page frame, not for drawings
const svg = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" data-lcs-prim="sk-art"${attrs ? ' ' + attrs : ''}>${body}</svg>`;
const txt = (x, y, s, size, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-family="${o.font || "'Nunito', sans-serif"}" font-size="${size}" font-weight="${o.weight || 800}" fill="${o.fill || T.ink}" text-anchor="${o.anchor || 'middle'}" dominant-baseline="central">${esc(s)}</text>`;
const RED = '#D9483B', RED_D = '#A8342A', BLUE = '#3F78C8', BLUE_D = '#2C5A99', YEL = '#F2C14E', YEL_D = '#C99A2E', GRN = '#5FA35A', GRN_D = '#43803F';
const WOOD = '#C98F55', WOOD_D = '#8E5F31', GREY = '#9A938A';
const COPPER = '#C8743E', COPPER_D = '#8E4E25', GOLD = '#E3C25A', GOLD_D = '#A9862C', SILVER = '#D9D9D4', METAL_D = '#77736C';

/* ================================================================ Plättchen fields */
/** a Zwanzigerfeld (rows x 10, a wider gap after the fifth column) with n red Plättchen filled row by row; rows 1 = one row */
function field20(n, { rows = 2, cell = 30 } = {}) {
  const gap = 8, pad = 4, w = pad * 2 + cell * 10 + gap, h = pad * 2 + cell * rows;
  let b = `<rect x="1" y="1" width="${f1(w - 2)}" height="${f1(h - 2)}" rx="4" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>`;
  for (let r = 0; r < rows; r++) for (let c = 0; c < 10; c++) {
    const x = pad + c * cell + (c >= 5 ? gap : 0), y = pad + r * cell;
    b += `<rect x="${f1(x)}" y="${f1(y)}" width="${cell}" height="${cell}" fill="none" stroke="${T.grid}" stroke-width="1.2"/>`;
    if (r * 10 + c < n) b += `<circle cx="${f1(x + cell / 2)}" cy="${f1(y + cell / 2)}" r="${f1(cell * 0.36)}" fill="${RED}" stroke="${RED_D}" stroke-width="1.5"/>`;
  }
  if (rows === 2) b += `<line x1="${pad}" y1="${f1(pad + cell)}" x2="${f1(w - pad)}" y2="${f1(pad + cell)}" stroke="${T.ink}" stroke-width="1.6"/>`;
  b += `<line x1="${f1(pad + cell * 5 + gap / 2)}" y1="${pad}" x2="${f1(pad + cell * 5 + gap / 2)}" y2="${f1(h - pad)}" stroke="${T.ink}" stroke-width="1.6"/>`;
  return svg(w, h, b, `data-mc-art="field20" data-mc-n="${n}"`);
}
/** a Hunderterfeld (10 x 10, gaps after the fifth row and column) with n Plättchen: full rows first, then the rest */
function field100(n, cell = 19) {
  const gap = 6, pad = 3, w = pad * 2 + cell * 10 + gap, h = w;
  let b = `<rect x="1" y="1" width="${f1(w - 2)}" height="${f1(h - 2)}" rx="3" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>`;
  for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) {
    const x = pad + c * cell + (c >= 5 ? gap : 0), y = pad + r * cell + (r >= 5 ? gap : 0);
    b += `<rect x="${f1(x)}" y="${f1(y)}" width="${cell}" height="${cell}" fill="none" stroke="${T.grid}" stroke-width="1"/>`;
    if (r * 10 + c < n) b += `<circle cx="${f1(x + cell / 2)}" cy="${f1(y + cell / 2)}" r="${f1(cell * 0.36)}" fill="${RED}" stroke="${RED_D}" stroke-width="1.2"/>`;
  }
  return svg(w, h, b, `data-mc-art="field100" data-mc-n="${n}"`);
}
/** a Hunderterplatte (base-ten flat), a Zehnerstange, a Einerwürfel, a Tausenderwürfel: the Dienes material */
function flat(s = 60) { let b = `<rect x="1" y="1" width="${f1(s - 2)}" height="${f1(s - 2)}" fill="#F6E2A8" stroke="${WOOD_D}" stroke-width="2"/>`; for (let i = 1; i < 10; i++) b += `<line x1="${f1(1 + i * (s - 2) / 10)}" y1="1" x2="${f1(1 + i * (s - 2) / 10)}" y2="${f1(s - 1)}" stroke="${WOOD}" stroke-width="0.8"/><line x1="1" y1="${f1(1 + i * (s - 2) / 10)}" x2="${f1(s - 1)}" y2="${f1(1 + i * (s - 2) / 10)}" stroke="${WOOD}" stroke-width="0.8"/>`; return svg(s, s, b, 'data-mc-art="flat"'); }
function rod(s = 60) { const w = s / 10 + 2; let b = `<rect x="1" y="1" width="${f1(w - 2)}" height="${f1(s - 2)}" fill="#F6E2A8" stroke="${WOOD_D}" stroke-width="1.6"/>`; for (let i = 1; i < 10; i++) b += `<line x1="1" y1="${f1(1 + i * (s - 2) / 10)}" x2="${f1(w - 1)}" y2="${f1(1 + i * (s - 2) / 10)}" stroke="${WOOD}" stroke-width="0.8"/>`; return svg(w, s, b, 'data-mc-art="rod"'); }
function thousandCube(s = 70) {
  const d = s * 0.35, w = s + d, h = s + d;
  const b = `<polygon points="1,${f1(d)} ${f1(s)},${f1(d)} ${f1(s)},${f1(h - 1)} 1,${f1(h - 1)}" fill="#F6E2A8" stroke="${WOOD_D}" stroke-width="2"/>` +
    `<polygon points="1,${f1(d)} ${f1(d)},1 ${f1(w - 1)},1 ${f1(s)},${f1(d)}" fill="#FBEFC8" stroke="${WOOD_D}" stroke-width="2"/>` +
    `<polygon points="${f1(s)},${f1(d)} ${f1(w - 1)},1 ${f1(w - 1)},${f1(s)} ${f1(s)},${f1(h - 1)}" fill="#E8CC86" stroke="${WOOD_D}" stroke-width="2"/>` +
    Array.from({ length: 9 }, (_, i) => `<line x1="${f1(1 + (i + 1) * (s - 1) / 10)}" y1="${f1(d)}" x2="${f1(1 + (i + 1) * (s - 1) / 10)}" y2="${f1(h - 1)}" stroke="${WOOD}" stroke-width="0.6"/><line x1="1" y1="${f1(d + (i + 1) * (s - d) / 10 + (i + 1) * (d / 10))}" x2="${f1(s)}" y2="${f1(d + (i + 1) * (s - d) / 10 + (i + 1) * (d / 10))}" stroke="${WOOD}" stroke-width="0.6"/>`).join('');
  return svg(w, h, b, 'data-mc-art="thousand"');
}

/* ================================================================ euro money */
/** real diameters in mm (only the order is drawn): 1, 2, 5 cent copper; 10, 20, 50 cent gold; 1 € and 2 € bimetal */
const COIN_MM = { 1: 16.25, 2: 18.75, 5: 21.25, 10: 19.75, 20: 22.25, 50: 24.25, 100: 23.25, 200: 25.75 };
const NOTE_LOOK = { 5: ['#B9B6AE', '#6F6B63'], 10: ['#E39B94', '#A8463C'], 20: ['#8DB3E2', '#3B67A3'], 50: ['#F0B56B', '#B4752A'] };
/** a coin of v cent (100 = 1 €, 200 = 2 €), drawn at d px for 2 € */
function coin(v, dMax = 58) {
  const d = Math.round(dMax * COIN_MM[v] / 25.75), c = d / 2;
  const lab = v >= 100 ? `${v / 100} €` : `${v} ct`;
  let ring, centre, edge;
  if (v <= 5) { ring = COPPER; centre = COPPER; edge = COPPER_D; } else if (v <= 50) { ring = GOLD; centre = GOLD; edge = GOLD_D; } else if (v === 100) { ring = GOLD; centre = SILVER; edge = GOLD_D; } else { ring = SILVER; centre = GOLD; edge = METAL_D; }
  const fs = Math.round(d * (lab.length > 4 ? 0.27 : 0.32));
  return svg(d, d, `<circle cx="${f1(c)}" cy="${f1(c)}" r="${f1(c - 1.5)}" fill="${ring}" stroke="${edge}" stroke-width="2.4"/><circle cx="${f1(c)}" cy="${f1(c)}" r="${f1(c - 5.5)}" fill="${centre}" stroke="${edge}" stroke-width="1.1"/>` + txt(c, c + 0.5, lab, fs, { fill: '#2E2A25' }), `data-mc-money="${v}" role="img" aria-label="${esc(lab)}"`);
}
/** a note of e euros (5, 10, 20, 50): landscape, the value large in the middle */
function note(e, h = 46) {
  const w = Math.round(h * 2.05 * (1 + ([5, 10, 20, 50].indexOf(e)) * 0.05));
  const [fill, edge] = NOTE_LOOK[e];
  return svg(w, h, `<rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="4" fill="${fill}" stroke="${edge}" stroke-width="2.4"/><rect x="5" y="5" width="${w - 10}" height="${h - 10}" rx="2" fill="none" stroke="${edge}" stroke-width="1.2"/>` + txt(w / 2, h / 2 + 0.5, `${e} €`, Math.round(h * 0.38), { fill: '#2E2A25' }) +
    '', `data-mc-money="${e * 100}" role="img" aria-label="${e} €"`);
}
/** a coin or a note by its value in cent */
const money = (cents, o = {}) => (cents >= 500 ? note(cents / 100, o.noteH || 44) : coin(cents, o.coinPx || 54));

/* ================================================================ Vorschule things */
/** a closed wooden crate with the number of what is in it: the numeral and as many dots (dice layout) */
function crate(n, w = 110, h = 92) {
  const dots = DOTS[n] || [];
  let b = `<rect x="3" y="12" width="${w - 6}" height="${h - 15}" rx="5" fill="${WOOD}" stroke="${WOOD_D}" stroke-width="2.5"/><rect x="1" y="4" width="${w - 2}" height="14" rx="4" fill="#B57B43" stroke="${WOOD_D}" stroke-width="2.5"/>`;
  b += `<line x1="8" y1="${f1(h * 0.55)}" x2="${w - 8}" y2="${f1(h * 0.55)}" stroke="${WOOD_D}" stroke-width="1.5"/>`;
  b += `<rect x="10" y="24" width="${f1(w * 0.36)}" height="${f1(h - 38)}" rx="6" fill="#FFFFFF" stroke="${WOOD_D}" stroke-width="1.5"/>` + txt(10 + w * 0.18, 24 + (h - 38) / 2, String(n), Math.round(h * 0.42), { font: "'Baloo 2', cursive" });
  const bx = w * 0.5, by = 24, bw = w * 0.42, bh = h - 38;
  b += `<rect x="${f1(bx)}" y="${by}" width="${f1(bw)}" height="${f1(bh)}" rx="6" fill="#FFFFFF" stroke="${WOOD_D}" stroke-width="1.5"/>`;
  for (const [u, v] of dots) b += `<circle cx="${f1(bx + 6 + u * (bw - 12))}" cy="${f1(by + 6 + v * (bh - 12))}" r="${f1(Math.min(bw, bh) * 0.085)}" fill="${T.ink}"/>`;
  return svg(w, h, b, `data-mc-art="crate" data-mc-n="${n}"`);
}
/** dice-dot layouts in a unit square (1-10: 7-10 as two columns of fives at most) */
const DOTS = {
  1: [[0.5, 0.5]], 2: [[0.2, 0.2], [0.8, 0.8]], 3: [[0.2, 0.2], [0.5, 0.5], [0.8, 0.8]], 4: [[0.2, 0.2], [0.8, 0.2], [0.2, 0.8], [0.8, 0.8]],
  5: [[0.2, 0.2], [0.8, 0.2], [0.5, 0.5], [0.2, 0.8], [0.8, 0.8]], 6: [[0.2, 0.2], [0.8, 0.2], [0.2, 0.5], [0.8, 0.5], [0.2, 0.8], [0.8, 0.8]],
  7: [[0.2, 0.15], [0.8, 0.15], [0.2, 0.5], [0.5, 0.5], [0.8, 0.5], [0.2, 0.85], [0.8, 0.85]], 8: [[0.2, 0.12], [0.8, 0.12], [0.2, 0.37], [0.8, 0.37], [0.2, 0.63], [0.8, 0.63], [0.2, 0.88], [0.8, 0.88]],
  9: [[0.15, 0.15], [0.5, 0.15], [0.85, 0.15], [0.15, 0.5], [0.5, 0.5], [0.85, 0.5], [0.15, 0.85], [0.5, 0.85], [0.85, 0.85]],
  10: [[0.15, 0.1], [0.5, 0.1], [0.85, 0.1], [0.15, 0.37], [0.85, 0.37], [0.15, 0.63], [0.85, 0.63], [0.15, 0.9], [0.5, 0.9], [0.85, 0.9]],
};
/** a die face with n dots (1-6) */
function die(n, s = 40, fill = '#FFFFFF') {
  let b = `<rect x="1.5" y="1.5" width="${f1(s - 3)}" height="${f1(s - 3)}" rx="${f1(s * 0.16)}" fill="${fill}" stroke="${T.ink}" stroke-width="2.2"/>`;
  for (const [u, v] of DOTS[n]) b += `<circle cx="${f1(4 + u * (s - 8))}" cy="${f1(4 + v * (s - 8))}" r="${f1(s * 0.085)}" fill="${T.ink}"/>`;
  return svg(s, s, b, `data-mc-art="die" data-mc-n="${n}"`);
}
/** a colour die face (a square filled with the colour, the name under it for the adult) */
const COLOURS = { rot: [RED, RED_D], blau: [BLUE, BLUE_D], gelb: [YEL, YEL_D], grün: [GRN, GRN_D] };
const colourFace = (c, s = 40) => svg(s, s, `<rect x="1.5" y="1.5" width="${f1(s - 3)}" height="${f1(s - 3)}" rx="${f1(s * 0.16)}" fill="${COLOURS[c][0]}" stroke="${COLOURS[c][1]}" stroke-width="2.2"/>`, `data-mc-art="colourface" data-mc-colour="${c}"`);
/** a bundle of tally strokes for k (groups of five, the fifth across) */
function tally(k, h = 28) {
  const groups = Math.floor(k / 5), rest = k % 5, gw = 34, w = Math.max(10, groups * gw + rest * 7 + 6);
  let b = '', x = 4;
  for (let g = 0; g < groups; g++) { for (let i = 0; i < 4; i++) b += `<line x1="${f1(x + i * 6)}" y1="3" x2="${f1(x + i * 6)}" y2="${h - 3}" stroke="${T.ink}" stroke-width="2.2" stroke-linecap="round"/>`; b += `<line x1="${f1(x - 3)}" y1="${h - 6}" x2="${f1(x + 21)}" y2="6" stroke="${T.ink}" stroke-width="2.2" stroke-linecap="round"/>`; x += gw; }
  for (let i = 0; i < rest; i++) b += `<line x1="${f1(x + i * 7)}" y1="3" x2="${f1(x + i * 7)}" y2="${h - 3}" stroke="${T.ink}" stroke-width="2.2" stroke-linecap="round"/>`;
  return svg(w, h, b, `data-mc-art="tally" data-mc-n="${k}"`);
}
/** a stick (a long coloured bar) with blocks laid along it: layout 'fair' | 'gap' | 'overlap' | 'shift'; returns svg */
function measureStick(nBlocks, layout, { block = 40, h = 70 } = {}) {
  const len = nBlocks * block, w = len + 2 * block + 20, x0 = 14;
  // the stick: a plain rod exactly nBlocks blocks long (no tip: its length is never in doubt); dashed lines mark both ends
  let b = `<rect x="${x0}" y="10" width="${len}" height="16" rx="3" fill="${YEL}" stroke="${YEL_D}" stroke-width="2"/>`;
  b += `<line x1="${x0 + len}" y1="4" x2="${x0 + len}" y2="${h - 4}" stroke="${T.inkSoft}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
  b += `<line x1="${x0}" y1="4" x2="${x0}" y2="${h - 4}" stroke="${T.inkSoft}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
  const xs = [];
  if (layout === 'fair') for (let i = 0; i < nBlocks; i++) xs.push(x0 + i * block);
  if (layout === 'gap') { let x = x0; for (let i = 0; i < nBlocks - 1; i++) { xs.push(x); x += block + (i % 2 ? 14 : 8); } }
  if (layout === 'overlap') { let x = x0; for (let i = 0; i < nBlocks + 1; i++) { xs.push(x); x += block - Math.round(block / (nBlocks + 1)) - 2; } }
  if (layout === 'shift') for (let i = 0; i < nBlocks; i++) xs.push(x0 + block * 0.75 + i * block);
  xs.forEach((x, i) => { b += `<rect x="${f1(x)}" y="32" width="${block}" height="${h - 40}" rx="3" fill="${i % 2 ? BLUE : RED}" stroke="${i % 2 ? BLUE_D : RED_D}" stroke-width="1.8" opacity="0.92"/>`; });
  return svg(w, h, b, `data-mc-art="stick" data-mc-layout="${layout}" data-mc-n="${xs.length}"`);
}
/** pattern strips for the Muster-Detektive: kind fence | tiles | jumper | beads; seq = array of tokens; the cell at index
 *  `blank` (or later) is left empty (a dashed outline) */
const PAT = { a: [RED, RED_D], b: [BLUE, BLUE_D], c: [YEL, YEL_D], d: [GRN, GRN_D] };
function patternStrip(kind, seq, blankFrom, cell = 44) {
  const n = seq.length, w = n * cell + 8, h = kind === 'fence' ? cell * 1.7 : cell + 8;
  let b = '';
  if (kind === 'fence') b += `<rect x="2" y="${f1(h * 0.45)}" width="${w - 4}" height="9" fill="${WOOD}" stroke="${WOOD_D}" stroke-width="1.4"/><rect x="2" y="${f1(h * 0.72)}" width="${w - 4}" height="9" fill="${WOOD}" stroke="${WOOD_D}" stroke-width="1.4"/>`;
  if (kind === 'jumper') b += `<rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="10" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>`;
  if (kind === 'beads') b += `<line x1="2" y1="${f1(h / 2)}" x2="${w - 2}" y2="${f1(h / 2)}" stroke="${T.ink}" stroke-width="2"/>`;
  seq.forEach((tk, i) => {
    const x = 4 + i * cell, blank = i >= blankFrom;
    if (blank) { b += `<rect x="${f1(x + 3)}" y="${f1(kind === 'fence' ? 4 : 6)}" width="${cell - 6}" height="${f1(kind === 'fence' ? h - 8 : cell - 4)}" rx="6" fill="#FFFFFF" stroke="${T.coral}" stroke-width="2" stroke-dasharray="5 4"/>`; return; }
    b += patternPiece(kind, tk, x, h, cell);
  });
  return svg(w, h, b, `data-mc-art="pattern-${kind}"`);
}
function patternPiece(kind, tk, x, h, cell) {
  const [fill, edge] = PAT[tk];
  if (kind === 'fence') { const tall = tk === 'a' ? h - 6 : tk === 'b' ? h * 0.62 : h * 0.8; const y = h - tall - 2; return `<polygon points="${f1(x + 8)},${f1(y + 10)} ${f1(x + cell / 2)},${f1(y)} ${f1(x + cell - 8)},${f1(y + 10)} ${f1(x + cell - 8)},${f1(h - 2)} ${f1(x + 8)},${f1(h - 2)}" fill="${tk === 'c' ? '#EAD2A6' : WOOD}" stroke="${WOOD_D}" stroke-width="2"/>`; }
  // tiles and jumper squares are told apart by a white mark too (a: plain, b: a dot, c: a cross), never by colour alone
  const mark = (cx, cy, r) => (tk === 'b' ? `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.34)}" fill="#FFFFFF"/>` : tk === 'c' ? `<path d="M${f1(cx - r * 0.42)},${f1(cy - r * 0.42)} L${f1(cx + r * 0.42)},${f1(cy + r * 0.42)} M${f1(cx + r * 0.42)},${f1(cy - r * 0.42)} L${f1(cx - r * 0.42)},${f1(cy + r * 0.42)}" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>` : '');
  if (kind === 'tiles') return `<rect x="${f1(x + 2)}" y="4" width="${cell - 4}" height="${cell}" fill="${fill}" stroke="${edge}" stroke-width="2"/>` + mark(x + cell / 2, 4 + cell / 2, cell / 2);
  if (kind === 'jumper') return `<rect x="${f1(x + 4)}" y="8" width="${cell - 8}" height="${cell - 8}" rx="3" fill="${fill}" stroke="${edge}" stroke-width="1.6"/>` + mark(x + cell / 2, 4 + cell / 2, cell / 2 - 4);
  const r = tk === 'a' ? cell * 0.36 : tk === 'b' ? cell * 0.24 : cell * 0.3;
  return tk === 'c' ? `<rect x="${f1(x + cell / 2 - r)}" y="${f1(h / 2 - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}" rx="3" fill="${fill}" stroke="${edge}" stroke-width="2"/>` : `<circle cx="${f1(x + cell / 2)}" cy="${f1(h / 2)}" r="${f1(r)}" fill="${fill}" stroke="${edge}" stroke-width="2"/>`;
}
/** one pattern piece alone (an option to tick) */
const patternOption = (kind, tk, cell = 44) => { const h = kind === 'fence' ? cell * 1.7 : cell + 8; return svg(cell + 4, h, patternPiece(kind, tk, 2, h, cell), `data-mc-art="piece-${kind}" data-mc-token="${tk}"`); };

/** an arrow card (dir: r l u d), optionally a loop card: the arrow with k dots under it */
function arrowCard(dir, s = 40, loop = 0) {
  const a = { r: 0, d: 90, l: 180, u: 270 }[dir], c = s / 2, h = loop ? s + 26 : s;
  let b = `<rect x="1.5" y="1.5" width="${f1(s - 3)}" height="${f1(h - 3)}" rx="7" fill="${loop ? T.tealSoft : '#FFFFFF'}" stroke="${loop ? T.teal : T.ink}" stroke-width="2.2"/>`;
  b += `<g transform="rotate(${a} ${f1(c)} ${f1(c)})"><line x1="${f1(s * 0.22)}" y1="${f1(c)}" x2="${f1(s * 0.66)}" y2="${f1(c)}" stroke="${T.ink}" stroke-width="4" stroke-linecap="round"/><polygon points="${f1(s * 0.8)},${f1(c)} ${f1(s * 0.58)},${f1(c - s * 0.17)} ${f1(s * 0.58)},${f1(c + s * 0.17)}" fill="${T.ink}"/></g>`;
  // a loop card: how often, as a numeral under the arrow ("so oft")
  if (loop) b += `<line x1="6" y1="${f1(s - 2)}" x2="${f1(s - 6)}" y2="${f1(s - 2)}" stroke="${T.teal}" stroke-width="1.4"/>` + txt(c, s + 11, String(loop), 20, { font: "'Baloo 2', cursive", fill: T.teal });
  return svg(s, h, b, `data-mc-art="arrow" data-mc-dir="${dir}"${loop ? ` data-mc-loop="${loop}"` : ''}`);
}

/* ================================================================ number things (K-955, G3-991) */
function numberThing(kind, n, s = 92) {
  let b = '';
  const big = (x, y, v, size) => txt(x, y, String(v), size, { font: "'Baloo 2', cursive" });
  if (kind === 'clock') { b += `<circle cx="${s / 2}" cy="${s / 2}" r="${s / 2 - 3}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="3"/>`; for (let k = 1; k <= 12; k++) { const a = (k / 12) * 2 * Math.PI; b += txt(s / 2 + Math.sin(a) * s * 0.36, s / 2 - Math.cos(a) * s * 0.36, String(k), Math.max(10, Math.round(s * 0.12)), { weight: 800 }); } b += `<line x1="${s / 2}" y1="${s / 2}" x2="${s / 2}" y2="${f1(s * 0.22)}" stroke="${T.ink}" stroke-width="3" stroke-linecap="round"/><line x1="${s / 2}" y1="${s / 2}" x2="${f1(s * 0.7)}" y2="${s / 2}" stroke="${T.ink}" stroke-width="4" stroke-linecap="round"/><circle cx="${s / 2}" cy="${s / 2}" r="3.5" fill="${T.ink}"/>`; }
  if (kind === 'calendar') { b += `<rect x="6" y="10" width="${s - 12}" height="${s - 14}" rx="6" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.5"/><rect x="6" y="10" width="${s - 12}" height="${f1(s * 0.24)}" rx="6" fill="${RED}" stroke="${T.ink}" stroke-width="2.5"/><line x1="${f1(s * 0.32)}" y1="4" x2="${f1(s * 0.32)}" y2="16" stroke="${T.ink}" stroke-width="3" stroke-linecap="round"/><line x1="${f1(s * 0.68)}" y1="4" x2="${f1(s * 0.68)}" y2="16" stroke="${T.ink}" stroke-width="3" stroke-linecap="round"/>` + big(s / 2, s * 0.64, n, Math.round(s * 0.36)); }
  if (kind === 'house') { b += `<polygon points="${f1(s * 0.1)},${f1(s * 0.45)} ${s / 2},${f1(s * 0.08)} ${f1(s * 0.9)},${f1(s * 0.45)}" fill="${RED}" stroke="${RED_D}" stroke-width="2.5"/><rect x="${f1(s * 0.18)}" y="${f1(s * 0.44)}" width="${f1(s * 0.64)}" height="${f1(s * 0.52)}" fill="#F5E1B8" stroke="${WOOD_D}" stroke-width="2.5"/><rect x="${f1(s * 0.24)}" y="${f1(s * 0.62)}" width="${f1(s * 0.18)}" height="${f1(s * 0.34)}" fill="${WOOD}" stroke="${WOOD_D}" stroke-width="2"/><rect x="${f1(s * 0.48)}" y="${f1(s * 0.56)}" width="${f1(s * 0.3)}" height="${f1(s * 0.2)}" rx="3" fill="${BLUE}" stroke="${BLUE_D}" stroke-width="2"/>` + txt(s * 0.63, s * 0.66, String(n), Math.round(s * 0.15), { fill: '#FFFFFF' }); }
  if (kind === 'bus') { b += `<rect x="4" y="${f1(s * 0.2)}" width="${s - 8}" height="${f1(s * 0.56)}" rx="8" fill="${YEL}" stroke="${YEL_D}" stroke-width="2.5"/><rect x="10" y="${f1(s * 0.3)}" width="${f1(s * 0.22)}" height="${f1(s * 0.2)}" fill="#DDEFFC" stroke="${T.ink}" stroke-width="1.5"/><rect x="${f1(s * 0.38)}" y="${f1(s * 0.3)}" width="${f1(s * 0.22)}" height="${f1(s * 0.2)}" fill="#DDEFFC" stroke="${T.ink}" stroke-width="1.5"/><rect x="${f1(s * 0.66)}" y="${f1(s * 0.24)}" width="${f1(s * 0.24)}" height="${f1(s * 0.16)}" fill="#2E2A25"/>` + txt(s * 0.78, s * 0.32, String(n), Math.round(s * 0.13), { fill: '#FFD34E' }) + `<circle cx="${f1(s * 0.25)}" cy="${f1(s * 0.78)}" r="${f1(s * 0.09)}" fill="${T.ink}"/><circle cx="${f1(s * 0.75)}" cy="${f1(s * 0.78)}" r="${f1(s * 0.09)}" fill="${T.ink}"/>`; }
  if (kind === 'phone') { b += `<rect x="${f1(s * 0.25)}" y="4" width="${f1(s * 0.5)}" height="${s - 8}" rx="8" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.5"/>`; let k = 1; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { b += txt(s * 0.35 + c * s * 0.15, s * 0.3 + r * s * 0.17, String(k), Math.max(10, Math.round(s * 0.11))); k++; } b += txt(s / 2, s * 0.81, '0', Math.max(10, Math.round(s * 0.11))); }
  if (kind === 'price') { b += `<polygon points="${f1(s * 0.06)},${f1(s * 0.5)} ${f1(s * 0.28)},${f1(s * 0.22)} ${f1(s * 0.94)},${f1(s * 0.22)} ${f1(s * 0.94)},${f1(s * 0.78)} ${f1(s * 0.28)},${f1(s * 0.78)}" fill="#FFF4C2" stroke="${YEL_D}" stroke-width="2.5"/><circle cx="${f1(s * 0.24)}" cy="${f1(s * 0.5)}" r="4" fill="#FFFFFF" stroke="${YEL_D}" stroke-width="2"/>` + txt(s * 0.6, s * 0.5, `${n} €`, Math.round(s * 0.22), { font: "'Baloo 2', cursive" }); }
  if (kind === 'page') { b += `<rect x="${f1(s * 0.14)}" y="4" width="${f1(s * 0.72)}" height="${s - 8}" rx="4" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.5"/>`; for (let i = 0; i < 5; i++) b += `<line x1="${f1(s * 0.24)}" y1="${f1(s * 0.16 + i * s * 0.11)}" x2="${f1(s * 0.76)}" y2="${f1(s * 0.16 + i * s * 0.11)}" stroke="${T.grid}" stroke-width="2.5" stroke-linecap="round"/>`; b += txt(s / 2, s * 0.84, String(n), Math.round(s * 0.15)); }
  if (kind === 'sign') { b += `<rect x="4" y="${f1(s * 0.18)}" width="${s - 8}" height="${f1(s * 0.42)}" rx="5" fill="#FFD34E" stroke="${T.ink}" stroke-width="2.5"/><line x1="${s / 2}" y1="${f1(s * 0.6)}" x2="${s / 2}" y2="${s - 4}" stroke="${GREY}" stroke-width="5"/>` + txt(s / 2, s * 0.39, `${n} km`, Math.round(s * 0.2), { font: "'Baloo 2', cursive" }); }
  if (kind === 'crowd') { for (let i = 0; i < 5; i++) { const x = s * (0.15 + i * 0.175); b += `<circle cx="${f1(x)}" cy="${f1(s * 0.3)}" r="${f1(s * 0.07)}" fill="${[RED, BLUE, GRN, YEL, RED][i]}"/><rect x="${f1(x - s * 0.07)}" y="${f1(s * 0.4)}" width="${f1(s * 0.14)}" height="${f1(s * 0.24)}" rx="5" fill="${[RED, BLUE, GRN, YEL, RED][i]}"/>`; } b += `<rect x="6" y="${f1(s * 0.66)}" width="${s - 12}" height="${f1(s * 0.28)}" rx="5" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>` + txt(s / 2, s * 0.8, String(n), Math.round(s * 0.17), { font: "'Baloo 2', cursive" }); }
  return svg(s, s, b, `data-mc-art="thing-${kind}"${n !== undefined ? ` data-mc-n="${n}"` : ''}`);
}

/* ================================================================ cubes in isometric view */
/** a building given as heights[r][c] (r = 0 back row … last = front row; c = 0 left …), seen from the front right;
 *  returns { svg, w, h } */
function building(H, s = 24, attrs = '') {
  const rows = H.length, cols = H[0].length, maxH = Math.max(1, ...H.flat());
  const dx = s * 0.4, dy = s * 0.4;                // Schrägbild (Kavalierperspektive): the depth goes up to the right at 45°, half as long
  const P = (x, y, z) => [x * s + y * dx, -z * s - y * dy];  // x right along a row, y towards the back, z up; the front faces are squares
  const all = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) for (let z = 0; z < H[r][c]; z++) all.push([c, rows - 1 - r, z]);
  // painter: farther first (larger y), then left to right, then lower first
  all.sort((a, b) => (b[1] - a[1]) || (a[0] - b[0]) || (a[2] - b[2]));
  const pts = []; for (const [x, y, z] of all) for (const [dx, dy, dz] of [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]]) pts.push(P(x + dx, y + dy, z + dz));
  if (!pts.length) pts.push([0, 0]);
  const minX = Math.min(...pts.map((p) => p[0])), maxX = Math.max(...pts.map((p) => p[0])), minY = Math.min(...pts.map((p) => p[1])), maxY = Math.max(...pts.map((p) => p[1]));
  const ox = -minX + 3, oy = -minY + 3, w = maxX - minX + 6, h = maxY - minY + 6;
  const poly = (ps, fill) => `<polygon points="${ps.map(([x, y]) => `${f1(x + ox)},${f1(y + oy)}`).join(' ')}" fill="${fill}" stroke="${T.ink}" stroke-width="1.6" stroke-linejoin="round"/>`;
  let b = '';
  for (const [x, y, z] of all) {
    b += poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#F4D79A');   // top
    b += poly([P(x, y, z), P(x + 1, y, z), P(x + 1, y, z + 1), P(x, y, z + 1)], '#E3A85C');                 // front
    b += poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], '#C98744');   // right
  }
  void maxH;
  return { svg: svg(w, h, b, `data-mc-art="building" data-mc-plan="${H.map((r) => r.join('')).join('/')}"${attrs ? ' ' + attrs : ''}`), w, h };
}
/** the Bauplan of a building: a grid seen from above, each cell the number of cubes (or an empty box to write in) */
function planGrid(H, s = 34, blank = false) {
  const rows = H.length, cols = H[0].length, w = cols * s + 4, h = rows * s + 4;
  let b = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    b += `<rect x="${2 + c * s}" y="${2 + r * s}" width="${s}" height="${s}" fill="${H[r][c] ? '#FBF3E4' : '#FFFFFF'}" stroke="${T.ink}" stroke-width="2"/>`;
    if (!blank && H[r][c]) b += txt(2 + c * s + s / 2, 2 + r * s + s / 2 + 1, String(H[r][c]), Math.round(s * 0.52), { font: "'Baloo 2', cursive" });
  }
  return svg(w, h, b, `data-mc-art="bauplan" data-mc-plan="${H.map((r) => r.join('')).join('/')}"`);
}
/** isometric dot paper (the Punkteraster for drawing cube buildings) */
function isoDots(w, h, s = 22) {
  let b = `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="6" fill="#FFFFFF" stroke="${T.grid}" stroke-width="1.5"/>`;
  const ax = s * 0.866;
  for (let i = 0, x = 12; x < w - 8; i++, x += ax) for (let y = 12 + (i % 2) * s / 2; y < h - 8; y += s) b += `<circle cx="${f1(x)}" cy="${f1(y)}" r="1.8" fill="${T.inkSoft}"/>`;
  return svg(w, h, b, 'data-mc-art="isodots"');
}
/** a die in isometric view with top, front and right faces showing their dots */
function isoDie(top, front, right, s = 70) {
  const ax = s * 0.5, ay = s * 0.46,  /* a steeper top face, so the pips on top can be counted */ w = s + ax + 8, h = s + ay + 8;
  const ox = 4, oy = ay + 4;
  const F = [[ox, oy], [ox + s, oy], [ox + s, oy + s], [ox, oy + s]];
  const R = [[ox + s, oy], [ox + s + ax, oy - ay], [ox + s + ax, oy - ay + s], [ox + s, oy + s]];
  const U = [[ox, oy], [ox + ax, oy - ay], [ox + s + ax, oy - ay], [ox + s, oy]];
  const poly = (ps, fill) => `<polygon points="${ps.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ')}" fill="${fill}" stroke="${T.ink}" stroke-width="2.2" stroke-linejoin="round"/>`;
  const dots = (face, n) => DOTS[n].map(([u, v]) => { const [a, b2, , d] = face; const x = a[0] + (b2[0] - a[0]) * (0.12 + u * 0.76) + (d[0] - a[0]) * (0.12 + v * 0.76), y = a[1] + (b2[1] - a[1]) * (0.12 + u * 0.76) + (d[1] - a[1]) * (0.12 + v * 0.76); return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(s * 0.06)}" ry="${f1(s * 0.05)}" fill="${T.ink}"/>`; }).join('');
  const b = poly(F, '#FFFFFF') + poly(R, '#ECE6DA') + poly(U, '#F7F3EC') + dots(F, front) + dots([R[0], R[1], R[2], R[3]], right) + dots([U[0], U[3], U[2], U[1]], top);
  return svg(w, h, b, `data-mc-art="isodie" data-mc-die="${top}${front}${right}"`);
}

/** the tipping directions drawn on the floor, in the die's own Schrägbild (right →, back ↗, front ↙, left ←); numbered when there are two */
function tipArrows(ts, s = 64) {
  // one floor per tip: with two tips the floors stand side by side, numbered 1 and 2 (an arrow path on one floor overlaps itself)
  const h = s * 0.84, R = [s * 0.3, 0], B = [s * 0.2, -s * 0.18], V = { r: R, l: [-R[0], 0], h: B, v: [-B[0], -B[1]] }, lab = ts.length > 1 ? 16 : 0;
  let b = '';
  ts.forEach((d, i) => {
    const ox = i * s, c = [ox + s * 0.5, lab + h * 0.5];
    const fl = [[c[0] - R[0] * 1.3 - B[0], c[1] - B[1]], [c[0] + R[0] * 1.3 - B[0], c[1] - B[1]], [c[0] + R[0] * 1.3 + B[0], c[1] + B[1]], [c[0] - R[0] * 1.3 + B[0], c[1] + B[1]]];
    b += `<polygon points="${fl.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ')}" fill="#F7F3EC" stroke="#C9C2B5" stroke-width="1.5"/>`;
    const [vx, vy] = V[d], L = Math.hypot(vx, vy), ux = vx / L, uy = vy / L, sx = c[0] - vx / 2, sy = c[1] - vy / 2, ex = sx + vx, ey = sy + vy;
    b += `<line x1="${f1(sx)}" y1="${f1(sy)}" x2="${f1(ex - ux * 7)}" y2="${f1(ey - uy * 7)}" stroke="${T.coral}" stroke-width="3" stroke-linecap="round"/><polygon points="${f1(ex)},${f1(ey)} ${f1(ex - ux * 10 - uy * 6)},${f1(ey - uy * 10 + ux * 6)} ${f1(ex - ux * 10 + uy * 6)},${f1(ey - uy * 10 - ux * 6)}" fill="${T.coral}"/>`;
    if (lab) b += txt(ox + s * 0.5, 12, String(i + 1), 14);
  });
  return svg(s * ts.length, h + lab, b, `data-mc-art="tiparrows" data-mc-tips="${ts.join('')}"`);
}

/* ================================================================ nets, solids, views */
/** a net of squares: cells [[r,c]...] on a grid of s px; labels {key 'r,c': text}; shade: 'r,c' filled */
function squareNet(cells, s = 30, labels = {}, shade = null) {
  const maxR = Math.max(...cells.map((c) => c[0])), maxC = Math.max(...cells.map((c) => c[1]));
  const w = (maxC + 1) * s + 4, h = (maxR + 1) * s + 4;
  let b = '';
  for (const [r, c] of cells) {
    const k = r + ',' + c;
    b += `<rect x="${2 + c * s}" y="${2 + r * s}" width="${s}" height="${s}" fill="${shade === k ? '#F2B79E' : '#FFFFFF'}" stroke="${T.ink}" stroke-width="2"/>`;
    if (labels[k]) b += txt(2 + c * s + s / 2, 2 + r * s + s / 2 + 1, labels[k], Math.round(s * 0.5), { font: "'Baloo 2', cursive" });
  }
  return svg(w, h, b, `data-mc-art="net" data-mc-cells="${cells.map((c) => c.join(',')).join(';')}"`);
}
/** a net of another solid (cuboid 1x2x3 style, square pyramid, triangular prism, cylinder, cone) */
function solidNet(kind, s = 26) {
  let b = '', w = 0, h = 0;
  const R = (x, y, ww, hh) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(ww)}" height="${f1(hh)}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>`;
  const P = (pts) => `<polygon points="${pts.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ')}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2" stroke-linejoin="round"/>`;
  if (kind === 'quader') { const a = s * 2, c = s; w = 2 * a + 2 * c + 4; h = 2 * c + s * 1.4 + 4; const y = c + 2; b += R(2, y, c, s * 1.4) + R(2 + c, y, a, s * 1.4) + R(2 + c + a, y, c, s * 1.4) + R(2 + 2 * c + a, y, a, s * 1.4) + R(2 + c, 2, a, c) + R(2 + c, y + s * 1.4, a, c); }
  if (kind === 'pyramide') { const a = s * 1.5, t = s * 1.3; w = a + 2 * t + 4; h = w; const x0 = 2 + t, y0 = 2 + t; b += R(x0, y0, a, a) + P([[x0, y0], [x0 + a, y0], [x0 + a / 2, y0 - t]]) + P([[x0, y0 + a], [x0 + a, y0 + a], [x0 + a / 2, y0 + a + t]]) + P([[x0, y0], [x0, y0 + a], [x0 - t, y0 + a / 2]]) + P([[x0 + a, y0], [x0 + a, y0 + a], [x0 + a + t, y0 + a / 2]]); }
  if (kind === 'prisma') { const a = s * 1.3, l = s * 2.2, th = a * 0.866; w = 3 * a + 4; h = l + 2 * th + 4; const x0 = 2, y0 = 2 + th; b += R(x0, y0, a, l) + R(x0 + a, y0, a, l) + R(x0 + 2 * a, y0, a, l) + P([[x0 + a, y0], [x0 + 2 * a, y0], [x0 + 1.5 * a, y0 - th]]) + P([[x0 + a, y0 + l], [x0 + 2 * a, y0 + l], [x0 + 1.5 * a, y0 + l + th]]); }
  if (kind === 'zylinder') { const r = s * 0.44, l = 2 * Math.PI * r; /* the rectangle is as long as the circle is round */ w = l + 4; h = 4 * r + s * 1.6 + 4; b += `<circle cx="${f1(2 + l / 2)}" cy="${f1(2 + r)}" r="${f1(r)}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>` + R(2, 2 + 2 * r, l, s * 1.6) + `<circle cx="${f1(2 + l / 2)}" cy="${f1(2 + 3 * r + s * 1.6)}" r="${f1(r)}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>`; }
  if (kind === 'kegel') { const R0 = s * 2.4, r = s * 0.62; w = R0 * 1.5 + 4; h = R0 + 2 * r + 6; const cx = w / 2, cy = 2; const a1 = Math.PI / 2 - 0.75, a2 = Math.PI / 2 + 0.75; b += `<path d="M${f1(cx)},${f1(cy)} L${f1(cx + R0 * Math.cos(a1))},${f1(cy + R0 * Math.sin(a1))} A${f1(R0)},${f1(R0)} 0 0 1 ${f1(cx + R0 * Math.cos(a2))},${f1(cy + R0 * Math.sin(a2))} Z" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>` + `<circle cx="${f1(cx)}" cy="${f1(cy + R0 + r + 2)}" r="${f1(r)}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>`; }
  return svg(w, h, b, `data-mc-art="solidnet" data-mc-solid="${kind}"`);
}
/** a solid in a simple 3D line drawing (hidden edges dashed) */
function solid(kind, s = 70) {
  const L = (x1, y1, x2, y2, dash) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${T.ink}" stroke-width="2.2"${dash ? ' stroke-dasharray="4 3"' : ''} stroke-linecap="round"/>`;
  const fillP = (pts, fill) => `<polygon points="${pts.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ')}" fill="${fill}" stroke="none"/>`;
  let b = '', w = s, h = s;
  const box = (bw, bh, d) => { const x0 = 3, y0 = 3 + d * 0.6, dx = d * 0.8, dy = d * 0.6; w = bw + dx + 6; h = bh + dy + 6;
    b += fillP([[x0, y0], [x0 + bw, y0], [x0 + bw, y0 + bh], [x0, y0 + bh]], '#F7E2BE') + fillP([[x0, y0], [x0 + dx, y0 - dy], [x0 + bw + dx, y0 - dy], [x0 + bw, y0]], '#FBEFD8') + fillP([[x0 + bw, y0], [x0 + bw + dx, y0 - dy], [x0 + bw + dx, y0 + bh - dy], [x0 + bw, y0 + bh]], '#EBCB95');
    b += L(x0, y0, x0 + bw, y0) + L(x0 + bw, y0, x0 + bw, y0 + bh) + L(x0 + bw, y0 + bh, x0, y0 + bh) + L(x0, y0 + bh, x0, y0) + L(x0, y0, x0 + dx, y0 - dy) + L(x0 + bw, y0, x0 + bw + dx, y0 - dy) + L(x0 + bw, y0 + bh, x0 + bw + dx, y0 + bh - dy) + L(x0 + dx, y0 - dy, x0 + bw + dx, y0 - dy) + L(x0 + bw + dx, y0 - dy, x0 + bw + dx, y0 + bh - dy) + L(x0 + dx, y0 - dy, x0 + dx, y0 + bh - dy, 1) + L(x0 + dx, y0 + bh - dy, x0, y0 + bh, 1) + L(x0 + dx, y0 + bh - dy, x0 + bw + dx, y0 + bh - dy, 1); };
  if (kind === 'wuerfel') box(s * 0.7, s * 0.7, s * 0.36);
  if (kind === 'quader') box(s * 1.05, s * 0.5, s * 0.36);
  if (kind === 'kugel') { w = s; h = s; b += `<circle cx="${s / 2}" cy="${s / 2}" r="${s / 2 - 3}" fill="#BFD8F0" stroke="${T.ink}" stroke-width="2.2"/><ellipse cx="${s / 2}" cy="${s / 2}" rx="${s / 2 - 3}" ry="${f1(s * 0.13)}" fill="none" stroke="${T.ink}" stroke-width="1.4" stroke-dasharray="4 3"/>`; }
  if (kind === 'zylinder') { const rx = s * 0.32, ry = s * 0.1, hh = s * 0.7; w = 2 * rx + 6; h = hh + 2 * ry + 6; const cx = w / 2; b += `<rect x="${f1(cx - rx)}" y="${f1(3 + ry)}" width="${f1(2 * rx)}" height="${f1(hh)}" fill="#C9E3C3"/><ellipse cx="${f1(cx)}" cy="${f1(3 + ry + hh)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#C9E3C3" stroke="${T.ink}" stroke-width="2.2"/><rect x="${f1(cx - rx)}" y="${f1(3 + ry)}" width="${f1(2 * rx)}" height="${f1(hh)}" fill="#C9E3C3"/><ellipse cx="${f1(cx)}" cy="${f1(3 + ry)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#DFF0DA" stroke="${T.ink}" stroke-width="2.2"/>` + L(cx - rx, 3 + ry, cx - rx, 3 + ry + hh) + L(cx + rx, 3 + ry, cx + rx, 3 + ry + hh) + `<path d="M${f1(cx - rx)},${f1(3 + ry + hh)} A${f1(rx)},${f1(ry)} 0 0 0 ${f1(cx + rx)},${f1(3 + ry + hh)}" fill="none" stroke="${T.ink}" stroke-width="2.2"/>`; }
  if (kind === 'kegel') { const rx = s * 0.34, ry = s * 0.1, hh = s * 0.78; w = 2 * rx + 6; h = hh + ry + 6; const cx = w / 2, by = 3 + hh; b += `<polygon points="${f1(cx)},3 ${f1(cx - rx)},${f1(by)} ${f1(cx + rx)},${f1(by)}" fill="#F3C9C2"/><ellipse cx="${f1(cx)}" cy="${f1(by)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#F3C9C2" stroke="none"/>` + L(cx, 3, cx - rx, by) + L(cx, 3, cx + rx, by) + `<path d="M${f1(cx - rx)},${f1(by)} A${f1(rx)},${f1(ry)} 0 0 0 ${f1(cx + rx)},${f1(by)}" fill="none" stroke="${T.ink}" stroke-width="2.2"/><path d="M${f1(cx - rx)},${f1(by)} A${f1(rx)},${f1(ry)} 0 0 1 ${f1(cx + rx)},${f1(by)}" fill="none" stroke="${T.ink}" stroke-width="1.4" stroke-dasharray="4 3"/>`; }
  if (kind === 'pyramide') { const a = s * 0.78, d = s * 0.3, hh = s * 0.72; w = a + d * 0.8 + 6; h = hh + d * 0.6 + 6; const x0 = 3, y0 = 3 + hh + d * 0.6, dx = d * 0.8, dy = d * 0.6, apex = [x0 + (a + dx) / 2, 3];
    b += fillP([[x0, y0], [x0 + a, y0], apex], '#F7E2BE') + fillP([[x0 + a, y0], [x0 + a + dx, y0 - dy], apex], '#EBCB95') + L(x0, y0, x0 + a, y0) + L(x0 + a, y0, x0 + a + dx, y0 - dy) + L(x0, y0, x0 + dx, y0 - dy, 1) + L(x0 + dx, y0 - dy, x0 + a + dx, y0 - dy, 1) + L(apex[0], apex[1], x0, y0) + L(apex[0], apex[1], x0 + a, y0) + L(apex[0], apex[1], x0 + a + dx, y0 - dy) + L(apex[0], apex[1], x0 + dx, y0 - dy, 1); }
  if (kind === 'prisma') { const a = s * 0.62, l = s * 0.62, dx = l * 0.8, dy = l * 0.5, th = a * 0.866; w = a + dx + 6; h = th + dy + 6; const x0 = 3, y0 = 3 + th + dy; const t = [x0 + a / 2, y0 - th];
    b += fillP([[x0, y0], [x0 + a, y0], t], '#F7E2BE') + fillP([[x0 + a, y0], [x0 + a + dx, y0 - dy], [t[0] + dx, t[1] - dy], t], '#EBCB95') + L(x0, y0, x0 + a, y0) + L(x0 + a, y0, t[0], t[1]) + L(t[0], t[1], x0, y0) + L(x0 + a, y0, x0 + a + dx, y0 - dy) + L(t[0], t[1], t[0] + dx, t[1] - dy) + L(t[0] + dx, t[1] - dy, x0 + a + dx, y0 - dy) + L(x0, y0, x0 + dx, y0 - dy, 1) + L(x0 + dx, y0 - dy, x0 + a + dx, y0 - dy, 1) + L(x0 + dx, y0 - dy, t[0] + dx, t[1] - dy, 1); }
  return svg(w, h, b, `data-mc-art="solid" data-mc-solid="${kind}"`);
}
/** the silhouette of a solid seen from the front (f) or from above (o) */
function solidView(kind, dirn, s = 56) {
  const st = `fill="#E9E2D4" stroke="${T.ink}" stroke-width="2.4"`;
  const c = s / 2, r = s * 0.38;
  let b = '';
  if (dirn === 'o') {
    if (kind === 'kugel' || kind === 'zylinder') b = `<circle cx="${c}" cy="${c}" r="${f1(r)}" ${st}/>`;
    if (kind === 'kegel') b = `<circle cx="${c}" cy="${c}" r="${f1(r)}" ${st}/><circle cx="${c}" cy="${c}" r="3" fill="${T.ink}"/>`;
    if (kind === 'wuerfel') b = `<rect x="${f1(c - r)}" y="${f1(c - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}" ${st}/>`;
    if (kind === 'quader') b = `<rect x="${f1(c - r * 1.2)}" y="${f1(c - r * 0.55)}" width="${f1(2.4 * r)}" height="${f1(1.1 * r)}" ${st}/>`;
    if (kind === 'pyramide') b = `<rect x="${f1(c - r)}" y="${f1(c - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}" ${st}/><line x1="${f1(c - r)}" y1="${f1(c - r)}" x2="${f1(c + r)}" y2="${f1(c + r)}" stroke="${T.ink}" stroke-width="2"/><line x1="${f1(c + r)}" y1="${f1(c - r)}" x2="${f1(c - r)}" y2="${f1(c + r)}" stroke="${T.ink}" stroke-width="2"/>`;
  } else {
    if (kind === 'kugel') b = `<circle cx="${c}" cy="${c}" r="${f1(r)}" ${st}/>`;
    if (kind === 'zylinder') b = `<rect x="${f1(c - r * 0.7)}" y="${f1(c - r * 1.15)}" width="${f1(1.4 * r)}" height="${f1(2.3 * r)}" ${st}/>`;
    if (kind === 'kegel' || kind === 'pyramide') b = `<polygon points="${c},${f1(c - r * 1.15)} ${f1(c - r)},${f1(c + r)} ${f1(c + r)},${f1(c + r)}" ${st}/>`;
    if (kind === 'wuerfel') b = `<rect x="${f1(c - r)}" y="${f1(c - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}" ${st}/>`;
    if (kind === 'quader') b = `<rect x="${f1(c - r * 1.2)}" y="${f1(c - r * 0.5)}" width="${f1(2.4 * r)}" height="${f1(r)}" ${st}/>`;
  }
  return svg(s, s, b, `data-mc-art="view" data-mc-solid="${kind}" data-mc-dir="${dirn}"`);
}
/** a table from above with objects (kind, x 0-2, y 0-2) and four children's names at the sides */
const OBJ_COL = { wuerfel: '#E3A85C', kugel: '#7FB3E6', kegel: '#E98B7E', zylinder: '#8CC584' };
function tableTop(objs, names, s = 200) {
  const m = 34, t = s - 2 * m, cell = t / 3;
  let b = `<rect x="${m}" y="${m}" width="${t}" height="${t}" rx="10" fill="#F5E1B8" stroke="${WOOD_D}" stroke-width="3"/>`;
  for (const o of objs) { const cx = m + (o.x + 0.5) * cell, cy = m + (o.y + 0.5) * cell, r = cell * 0.32; b += topSymbol(o.kind, cx, cy, r); }
  b += txt(s / 2, s - m / 2, names.S, 15) + txt(s / 2, m / 2, names.N, 15) + `<text x="${f1(m / 2)}" y="${f1(s / 2)}" font-family="'Nunito', sans-serif" font-size="15" font-weight="800" fill="${T.ink}" text-anchor="middle" dominant-baseline="central" transform="rotate(-90 ${f1(m / 2)} ${f1(s / 2)})">${esc(names.W)}</text>` + `<text x="${f1(s - m / 2)}" y="${f1(s / 2)}" font-family="'Nunito', sans-serif" font-size="15" font-weight="800" fill="${T.ink}" text-anchor="middle" dominant-baseline="central" transform="rotate(90 ${f1(s - m / 2)} ${f1(s / 2)})">${esc(names.E)}</text>`;
  return svg(s, s, b, `data-mc-art="tabletop" data-mc-objs="${objs.map((o) => o.kind + ':' + o.x + ',' + o.y).join(';')}"`);
}
function topSymbol(kind, cx, cy, r) {
  const st = `fill="${OBJ_COL[kind]}" stroke="${T.ink}" stroke-width="2"`;
  if (kind === 'wuerfel') return `<rect x="${f1(cx - r)}" y="${f1(cy - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}" ${st}/>`;
  if (kind === 'kegel') return `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" ${st}/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="2.5" fill="${T.ink}"/>`;
  return `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" ${st}/>`;
}
/** what a child sees: the objects left to right (order), each as its front silhouette in its colour */
function photo(order, s = 46) {
  const w = order.length * s + 16, h = s + 18;
  let b = `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="6" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/><line x1="6" y1="${h - 9}" x2="${w - 6}" y2="${h - 9}" stroke="${WOOD_D}" stroke-width="3"/>`;
  order.forEach((k, i) => { const cx = 8 + i * s + s / 2, by = h - 10, r = s * 0.34, st = `fill="${OBJ_COL[k]}" stroke="${T.ink}" stroke-width="2"`;
    if (k === 'wuerfel') b += `<rect x="${f1(cx - r)}" y="${f1(by - 2 * r)}" width="${f1(2 * r)}" height="${f1(2 * r)}" ${st}/>`;
    if (k === 'kugel') b += `<circle cx="${f1(cx)}" cy="${f1(by - r)}" r="${f1(r)}" ${st}/>`;
    if (k === 'kegel') b += `<polygon points="${f1(cx)},${f1(by - 2.6 * r)} ${f1(cx - r)},${f1(by)} ${f1(cx + r)},${f1(by)}" ${st}/>`;
    if (k === 'zylinder') b += `<rect x="${f1(cx - r * 0.8)}" y="${f1(by - 2.5 * r)}" width="${f1(1.6 * r)}" height="${f1(2.5 * r)}" ${st}/>`; });
  return svg(w, h, b, `data-mc-art="photo" data-mc-order="${order.join(',')}"`);
}
/** a building seen from one side: column heights as squares on a ground line */
function sideView(cols, s = 20) {
  const n = cols.length, mh = Math.max(...cols, 1), w = n * s + 8, h = mh * s + 10;
  let b = `<line x1="2" y1="${h - 4}" x2="${w - 2}" y2="${h - 4}" stroke="${T.ink}" stroke-width="2"/>`;
  cols.forEach((k, i) => { for (let z = 0; z < k; z++) b += `<rect x="${4 + i * s}" y="${h - 4 - (z + 1) * s}" width="${s}" height="${s}" fill="#E3A85C" stroke="${T.ink}" stroke-width="1.6"/>`; });
  return svg(w, h, b, `data-mc-art="sideview" data-mc-cols="${cols.join(',')}"`);
}

/* ================================================================ Karopapier and plans */
/** Karopapier cols x rows of s px; figures: [{ pts: [[x,y]...] (grid points), closed, colour, dash }]; axis: { x } or
 *  { y } in grid units; dots: [[x,y,label]] */
function karo(cols, rows, s, { figures = [], axis = null, dots = [], frame = true } = {}) {
  const w = cols * s + 2, h = rows * s + 2;
  let b = frame ? `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="#FFFFFF" stroke="${T.grid}" stroke-width="1.2"/>` : '';
  for (let i = 1; i < cols; i++) b += `<line x1="${1 + i * s}" y1="1" x2="${1 + i * s}" y2="${h - 1}" stroke="#D9E6EE" stroke-width="1"/>`;
  for (let i = 1; i < rows; i++) b += `<line x1="1" y1="${1 + i * s}" x2="${w - 1}" y2="${1 + i * s}" stroke="#D9E6EE" stroke-width="1"/>`;
  if (axis && axis.x !== undefined) b += `<line x1="${1 + axis.x * s}" y1="1" x2="${1 + axis.x * s}" y2="${h - 1}" stroke="${T.coral}" stroke-width="3"/>`;
  if (axis && axis.y !== undefined) b += `<line x1="1" y1="${1 + axis.y * s}" x2="${w - 1}" y2="${1 + axis.y * s}" stroke="${T.coral}" stroke-width="3"/>`;
  for (const fg of figures) {
    const pts = fg.pts.map(([x, y]) => `${f1(1 + x * s)},${f1(1 + y * s)}`).join(' ');
    b += fg.closed !== false ? `<polygon points="${pts}" fill="${fg.fill || '#BFD8F0'}" fill-opacity="0.85" stroke="${fg.colour || BLUE_D}" stroke-width="2.6" stroke-linejoin="round"${fg.dash ? ' stroke-dasharray="5 4"' : ''}/>` : `<polyline points="${pts}" fill="none" stroke="${fg.colour || BLUE_D}" stroke-width="2.6"${fg.dash ? ' stroke-dasharray="5 4"' : ''}/>`;
  }
  for (const [x, y, lab] of dots) b += `<circle cx="${f1(1 + x * s)}" cy="${f1(1 + y * s)}" r="3.6" fill="${T.ink}"/>` + (lab ? txt(1 + x * s + 9, 1 + y * s - 9, lab, 13) : '');
  return svg(w, h, b, `data-mc-art="karo"`);
}
/** a plan: cols x rows cells; cells: { 'c,r': { src, name } } a picture in the cell; water: ['c,r'], bridge: ['c,r'];
 *  start: [c, r]; path: [[c,r]...] drawn as a red line through cell centres */
function plan(cols, rows, s, { cells = {}, water = [], bridge = [], start = null, path = null, startLabel = 'Start', heading = null } = {}) {
  const w = cols * s + 2, h = rows * s + 2;
  let b = `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="#F4F8EC" stroke="${T.ink}" stroke-width="2"/>`;
  for (const k of water) { const [c, r] = k.split(',').map(Number); b += `<rect x="${1 + c * s}" y="${1 + r * s}" width="${s}" height="${s}" fill="#9CC9EC"/>`; }
  for (const k of bridge) { const [c, r] = k.split(',').map(Number); b += `<rect x="${1 + c * s + 4}" y="${1 + r * s}" width="${s - 8}" height="${s}" fill="${WOOD}" stroke="${WOOD_D}" stroke-width="2"/>`; }
  for (let i = 1; i < cols; i++) b += `<line x1="${1 + i * s}" y1="1" x2="${1 + i * s}" y2="${h - 1}" stroke="${T.grid}" stroke-width="1.2"/>`;
  for (let i = 1; i < rows; i++) b += `<line x1="1" y1="${1 + i * s}" x2="${w - 1}" y2="${1 + i * s}" stroke="${T.grid}" stroke-width="1.2"/>`;
  for (const [k, v] of Object.entries(cells)) { const [c, r] = k.split(',').map(Number); b += `<image href="${v.src}" x="${1 + c * s + 3}" y="${1 + r * s + 3}" width="${s - 6}" height="${s - 6}" preserveAspectRatio="xMidYMid meet" data-mc-pic="${esc(v.pic || '')}"/>`; }
  if (path && path.length > 1) b += `<polyline points="${path.map(([c, r]) => `${f1(1 + (c + 0.5) * s)},${f1(1 + (r + 0.5) * s)}`).join(' ')}" fill="none" stroke="${RED}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 0"/>`;
  if (start) { const [c, r] = start; b += `<circle cx="${f1(1 + (c + 0.5) * s)}" cy="${f1(1 + (r + 0.5) * s)}" r="${f1(s * 0.3)}" fill="${GRN}" stroke="${GRN_D}" stroke-width="2"/>` + (heading ? (() => { const cx = 1 + (c + 0.5) * s, cy = 1 + (r + 0.5) * s, q = s * 0.2, rotDeg = { N: 0, O: 90, S: 180, W: 270 }[heading]; return `<polygon points="${f1(cx)},${f1(cy - q * 1.2)} ${f1(cx + q)},${f1(cy + q * 0.8)} ${f1(cx - q)},${f1(cy + q * 0.8)}" fill="#FFFFFF" transform="rotate(${rotDeg} ${f1(cx)} ${f1(cy)})" data-mc-heading="${heading}"/>`; })() : txt(1 + (c + 0.5) * s, 1 + (r + 0.5) * s, startLabel === 'Start' ? 'S' : startLabel, Math.round(s * 0.3), { fill: '#FFFFFF' })); }
  return svg(w, h, b, `data-mc-art="plan"`);
}

/* ================================================================ lines and angles */
/** a line figure in a box w x h: kind strecke | gerade | strahl; two points P1 P2 in box px; labels */
function lineFig(kind, p1, p2, w = 150, h = 70, labs = ['A', 'B']) {
  kind = String(kind).toLowerCase();
  const [x1, y1] = p1, [x2, y2] = p2, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
  // as in German schoolbooks, no arrowheads: a Gerade runs to the frame on both sides, a Strahl from its Anfangspunkt to the frame
  const out = (x, y, ax, ay) => { const tx = ax > 0 ? (w - 4 - x) / ax : ax < 0 ? (4 - x) / ax : Infinity, ty = ay > 0 ? (h - 4 - y) / ay : ay < 0 ? (4 - y) / ay : Infinity; const k = Math.min(tx, ty); return [x + ax * k, y + ay * k]; };
  const seg = (a, c) => `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(c[0])}" y2="${f1(c[1])}" stroke="${T.ink}" stroke-width="2.6"/>`;
  let b = `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="4" fill="none" stroke="#C9C2B5" stroke-width="1.5"/>`;
  if (kind === 'strecke') b += seg(p1, p2);
  if (kind === 'strahl') b += seg(p1, out(x2, y2, ux, uy));
  if (kind === 'gerade') b += seg(out(x1, y1, -ux, -uy), out(x2, y2, ux, uy));
  b += `<circle cx="${f1(x1)}" cy="${f1(y1)}" r="4" fill="${T.coral}"/><circle cx="${f1(x2)}" cy="${f1(y2)}" r="4" fill="${T.coral}"/>` + txt(x1 - uy * 14, y1 + ux * 14, labs[0], 14) + txt(x2 - uy * 14, y2 + ux * 14, labs[1], 14);
  return svg(w, h, b, `data-mc-art="line" data-mc-kind="${kind}"`);
}
/** two lines in a box: rel parallel | senkrecht | schraeg (crossing at deg), rotated by rot */
function linePair(rel, rot = 0, w = 130, h = 100, deg = 55) {
  const c = [w / 2, h / 2], L = Math.min(w, h) * 0.42;
  const seg = (a, off) => { const r = (a * Math.PI) / 180, ux = Math.cos(r), uy = Math.sin(r), nx = -uy * off, ny = ux * off; return `<line x1="${f1(c[0] - ux * L + nx)}" y1="${f1(c[1] - uy * L + ny)}" x2="${f1(c[0] + ux * L + nx)}" y2="${f1(c[1] + uy * L + ny)}" stroke="${T.ink}" stroke-width="3" stroke-linecap="round"/>`; };
  let b = '';
  if (rel === 'parallel') b = seg(rot, -16) + seg(rot, 16);
  if (rel === 'senkrecht') b = seg(rot, 0) + seg(rot + 90, 0);
  if (rel === 'schraeg') b = seg(rot, 0) + seg(rot + deg, 0);
  return svg(w, h, b, `data-mc-art="linepair" data-mc-rel="${rel}"`);
}
/** an angle of deg degrees (two rays from a vertex), rotated by rot */
function angleFig(deg, rot = 0, w = 110, h = 90) {
  const v = [w * 0.3, h * 0.72], L = Math.min(w, h) * 0.62;
  const ray = (a) => { const r = (a * Math.PI) / 180; return `<line x1="${f1(v[0])}" y1="${f1(v[1])}" x2="${f1(v[0] + Math.cos(r) * L)}" y2="${f1(v[1] - Math.sin(r) * L)}" stroke="${T.ink}" stroke-width="3" stroke-linecap="round"/>`; };
  return svg(w, h, ray(rot) + ray(rot + deg) + `<circle cx="${f1(v[0])}" cy="${f1(v[1])}" r="3.5" fill="${T.coral}"/>`, `data-mc-art="angle" data-mc-deg="${deg}"`);
}

/* ================================================================ data and chance */
/** a bag with balls: counts { rot, blau, gelb } */
function bag(counts, w = 120, h = 120, label = '') {
  let b = `<path d="M${f1(w * 0.3)},${f1(h * 0.16)} Q${f1(w * 0.05)},${f1(h * 0.55)} ${f1(w * 0.12)},${f1(h * 0.86)} Q${f1(w / 2)},${f1(h * 1.0)} ${f1(w * 0.88)},${f1(h * 0.86)} Q${f1(w * 0.95)},${f1(h * 0.55)} ${f1(w * 0.7)},${f1(h * 0.16)} Z" fill="#F1E3C6" stroke="${WOOD_D}" stroke-width="2.5"/><path d="M${f1(w * 0.28)},${f1(h * 0.16)} Q${f1(w / 2)},${f1(h * 0.24)} ${f1(w * 0.72)},${f1(h * 0.16)}" fill="none" stroke="${WOOD_D}" stroke-width="3"/>`;
  const balls = []; for (const [c, n] of Object.entries(counts)) for (let i = 0; i < n; i++) balls.push(c);
  const per = 4, r = Math.min(w * 0.075, 9);
  balls.forEach((c, i) => { const row = Math.floor(i / per), col = i % per, x = w * 0.26 + col * (w * 0.16) + (row % 2) * (w * 0.04), y = h * 0.36 + row * (r * 2.1); b += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${COLOURS[c][0]}" stroke="${COLOURS[c][1]}" stroke-width="1.6"/>`; });
  if (label) b += txt(w / 2, h * 0.08, label, 16, { font: "'Baloo 2', cursive" });
  return svg(w, h, b, `data-mc-art="bag" data-mc-counts="${Object.entries(counts).map(([c, n]) => c + n).join(',')}"`);
}
/** a bar chart: values, labels; numbered marks (1..k) pointing at parts { axis, bar, label, title } */
function barChart(values, labels, { w = 360, h = 220, step = 2, marks = {} } = {}) {
  const left = 40, bottom = 34, top = 18, maxV = Math.max(...values), top2 = Math.ceil(maxV / step) * step, ph = h - bottom - top, bw = (w - left - 20) / values.length;
  let b = '';
  const stagger = labels.some((l) => String(l).length * 6.8 > bw * 0.98);  // narrow charts: every second name one line lower, so the names never run into each other
  for (let v = 0; v <= top2; v += step) { const y = h - bottom - (v / top2) * ph; b += `<line x1="${left}" y1="${f1(y)}" x2="${w - 10}" y2="${f1(y)}" stroke="#E4DDD0" stroke-width="1"/>` + txt(left - 12, y, String(v), 12, { weight: 700 }); }
  values.forEach((v, i) => { const x = left + i * bw + bw * 0.2, y = h - bottom - (v / top2) * ph; b += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(bw * 0.6)}" height="${f1(h - bottom - y)}" fill="${[BLUE, RED, GRN, YEL, '#9B6FC9'][i % 5]}" stroke="${T.ink}" stroke-width="1.5"/>` + txt(x + bw * 0.3, h - bottom + 12 + (stagger && i % 2 ? 14 : 0), labels[i], 12, { weight: 700 }); });
  b += `<line x1="${left}" y1="${top - 6}" x2="${left}" y2="${h - bottom}" stroke="${T.ink}" stroke-width="2.4"/><line x1="${left}" y1="${h - bottom}" x2="${w - 8}" y2="${h - bottom}" stroke="${T.ink}" stroke-width="2.4"/>`;
  const mark = (n, x, y) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="10" fill="${T.coral}"/>` + txt(x, y + 0.5, String(n), 13, { fill: '#FFFFFF' });
  if (marks.axis) b += mark(marks.axis, left + 2, top - 8 + 4);
  if (marks.bar) b += mark(marks.bar, left + bw * 0.5, h - bottom - (values[0] / top2) * ph - 12);
  if (marks.xaxis) b += mark(marks.xaxis, w - 13, h - bottom - 13);
  return svg(w, h, b, `data-mc-art="barchart" data-mc-values="${values.join(',')}"`);
}

module.exports = { tipArrows, T, f1, esc, svg, txt, COLOURS, DOTS, field20, field100, flat, rod, thousandCube, COIN_MM, coin, note, money, crate, die, colourFace, tally, measureStick, patternStrip, patternOption, arrowCard, numberThing, building, planGrid, isoDots, isoDie, squareNet, solidNet, solid, solidView, tableTop, photo, sideView, karo, plan, lineFig, linePair, angleFig, bag, barChart };
