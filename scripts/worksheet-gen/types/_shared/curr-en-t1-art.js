/**
 * curr-en-t1-art.js — the drawings of the English C3 batch T1 (2026-12-14; factory curr-en-t1.js). Pure functions that
 * return SVG markup (no picture is read while the module loads; library pictures are placed by href at build time).
 * Every colour is in the Batch S3 palette PAL3 (dk-social-3-art.js), which the SK page check holds every "sk-art"
 * drawing to. Built on the S1 helpers (rect / orect / line / circ / path / g, toGrey) and the S2 world map; none of
 * those files is edited.
 */
'use strict';
const A1 = require('./dk-social-1-art.js');
const A2 = require('./dk-social-2-art.js');
const K = require('./dk-social-k-art.js');
const { fileUri } = require('../../image-cache/resolve.js');
const { rect, orect, line, circ, path, g, toGrey } = A1;
const { f1, OUT } = K;

const C = {
  water: '#9CCFE6', waterEdge: '#5E9EC0', bank: '#9CCB7C', bankEdge: '#4E8A3C', hull: '#C0504D', deck: '#F4EBD9', penny: '#B5652E',
  pennyEdge: '#8B5E3C', sky: '#EEF6F8', mud: '#D2C4A8', paper: '#FBF5E6', grey: '#BFBFBF', dark: '#595959', white: '#FFFFFF', ink: '#3A3530',
  teal: '#146B5E', tealSoft: '#DDEBE8', coral: '#F2784B', gold: '#E0A800', flood: '#9DC3D4', road: '#E6E1D6', hill: '#D6EBC8',
};
const img = (p, x, y, w, h) => `<image href="${fileUri(p.theme, p.noun)}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" preserveAspectRatio="xMidYMid meet" data-dk-pic="${p.theme}/${p.noun}"/>`;
const BEAR = { theme: 'toys', noun: 'teddy_bear' };

/* ================================================================ K-752: the load (a bear or ten pennies) */
/** ten pennies in two short stacks, centred at (cx, base) */
function pennies(cx, base, s = 1) {
  let o = '';
  for (let k = 0; k < 10; k++) { const st = k < 5 ? -1 : 1, i = k % 5; o += `<ellipse cx="${f1(cx + st * 7 * s)}" cy="${f1(base - i * 3.2 * s)}" rx="${f1(6.5 * s)}" ry="${f1(2.4 * s)}" fill="${C.penny}" stroke="${C.pennyEdge}" stroke-width="0.8"/>`; }
  return `<g data-t1-load="pennies" data-t1-count="10">${o}</g>`;
}
const load = (who, cx, base, h) => (who === 'bear' ? `<g data-t1-load="bear">${img(BEAR, cx - h * 0.45, base - h, h * 0.9, h)}</g>` : pennies(cx, base - 2, h / 26));
/** a hull from x0 to x1 with its rim at y (depth d) */
const hull = (x0, x1, y, d) => path(`M${f1(x0)},${f1(y)} L${f1(x1)},${f1(y)} L${f1(x1 - d * 0.8)},${f1(y + d)} L${f1(x0 + d * 0.8)},${f1(y + d)} Z`, C.hull, 1.6);

/** the problem scene (0 0 240 120): a bank on each side, the water between, the load on the left bank and a dashed arrow
 *  across to a flag on the right bank */
function problemScene(who) {
  let s = rect(0, 0, 240, 120, C.sky);
  s += g('data-t1-drawn="water"', rect(70, 62, 100, 58, C.water) + line(70, 62, 170, 62, C.waterEdge, 1.4) + [0, 1, 2].map((k) => `<path d="M${84 + k * 28},${80 + (k % 2) * 14} q5,-4 10,0 q5,4 10,0" fill="none" stroke="${C.waterEdge}" stroke-width="1.2"/>`).join(''));
  s += g('data-t1-drawn="bank-left"', path('M0,58 L74,58 L70,120 L0,120 Z', C.bank, 1.4)) + g('data-t1-drawn="bank-right"', path('M166,58 L240,58 L240,120 L170,120 Z', C.bank, 1.4));
  s += load(who, 36, 58, who === 'bear' ? 44 : 30);
  s += g('data-t1-drawn="flag"', line(212, 58, 212, 22, C.ink, 2) + path('M212,22 L232,28 L212,34 Z', C.coral, 1.2));
  s += `<path d="M62,40 Q120,14 180,40" fill="none" stroke="${C.teal}" stroke-width="2.4" stroke-dasharray="6 4"/>` + path('M180,40 L170,40 L176,32 Z', C.teal, 1);
  return s;
}
/** one picture of a pair (0 0 120 90): kind float / dry / big, right or wrong, with the load */
function pairPicture(kind, right, who) {
  let s = rect(0, 0, 120, 90, C.sky);
  const lh = who === 'bear' ? 30 : 22;
  if (kind === 'float') {
    // the right picture: a log raft riding on the water (each pair's right picture is a different boat)
    if (right) s += rect(0, 58, 120, 32, C.water) + line(0, 58, 120, 58, C.waterEdge, 1.4) + g('data-t1-boat="floats"', [0, 1, 2, 3, 4, 5].map((k) => `<rect x="${18 + k * 14}" y="50" width="13" height="10" rx="5" fill="${C.penny}" stroke="${C.pennyEdge}" stroke-width="1.2"/>`).join('') + line(20, 52, 100, 52, C.pennyEdge, 1.4) + line(20, 58, 100, 58, C.pennyEdge, 1.4) + load(who, 60, 51, lh));
    else s += g('data-t1-boat="sinks"', `<g transform="rotate(14 60 70)">${hull(26, 94, 64, 16)}${load(who, 60, 65, lh)}</g>`) + `<rect x="0" y="30" width="120" height="60" fill="${C.water}" fill-opacity="0.72"/>` + line(0, 30, 120, 30, C.waterEdge, 1.4) + [[50, 22], [62, 14], [70, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${C.white}" stroke="${C.waterEdge}" stroke-width="1"/>`).join('');
  } else if (kind === 'dry') {
    if (right) {
      // the right picture: a tall teal boat with high sides, the load dry inside
      s += rect(0, 62, 120, 28, C.water) + line(0, 62, 120, 62, C.waterEdge, 1.4);
      s += g('data-t1-boat="dry"', load(who, 60, 43, lh) + path('M14,36 L106,36 L96,70 L24,70 Z', C.teal, 1.6) + line(18, 44, 102, 44, C.tealSoft, 2));
    } else {
      // the wrong picture: the red boat sits low, water fills it to a clear line, drops come over the side
      s += g('data-t1-boat="wet"', hull(18, 102, 44, 20) + `<path d="M23,47 L97,47 L91,62 L29,62 Z" fill="${C.water}" stroke="${C.waterEdge}" stroke-width="1.2"/>` + `<path d="M23,47 q6,-3 12,0 q6,3 12,0 q6,-3 12,0 q6,3 12,0 q6,-3 12,0 q6,3 14,0" fill="none" stroke="${C.waterEdge}" stroke-width="1.6"/>` + load(who, 60, 56, lh));
      s += rect(0, 58, 120, 32, C.water) + line(0, 58, 120, 58, C.waterEdge, 1.4);
      s += [[12, 40], [20, 32], [100, 34], [108, 42]].map(([x, y]) => `<path d="M${x},${y} q3,5 0,8 q-3,-3 0,-8 Z" fill="${C.water}" stroke="${C.waterEdge}" stroke-width="1"/>`).join('') + `<path d="M6,58 q6,-16 14,-14" fill="none" stroke="${C.waterEdge}" stroke-width="1.6"/>` + `<path d="M114,58 q-6,-16 -14,-14" fill="none" stroke="${C.waterEdge}" stroke-width="1.6"/>`;
    }
  } else {
    // the right picture: a wide gold boat with room to spare
    if (right) s += g('data-t1-boat="big"', path('M6,44 L114,44 L104,60 L16,60 Z', C.gold, 1.6) + line(10, 49, 110, 49, C.white, 1.6) + load(who, 46, 45, lh));
    else s += g('data-t1-boat="small"', hull(46, 74, 52, 7) + `<g transform="rotate(-18 60 52)">${load(who, 64, 50, lh)}</g>`);
    s += rect(0, 58, 120, 32, C.water) + line(0, 58, 120, 58, C.waterEdge, 1.4);
  }
  return s;
}
/** a question's picture cue (0 0 90 70) */
function questionCue(kind, who) {
  if (kind === 'wide') return rect(0, 0, 90, 70, C.sky) + rect(18, 34, 54, 36, C.water) + path('M0,34 L20,34 L18,70 L0,70 Z', C.bank, 1.2) + path('M70,34 L90,34 L90,70 L72,70 Z', C.bank, 1.2) +
    line(14, 20, 76, 20, C.teal, 2.4) + path('M14,20 L22,15 L22,25 Z', C.teal, 1) + path('M76,20 L68,15 L68,25 Z', C.teal, 1);
  if (kind === 'scale') return rect(0, 0, 90, 70, C.sky) + line(45, 18, 45, 62, C.ink, 2.4) + rect(30, 62, 30, 5, C.ink) + line(14, 22, 76, 22, C.ink, 2.4) + line(14, 22, 14, 40, C.ink, 1) + line(76, 22, 76, 40, C.ink, 1) +
    path('M4,40 L24,40 L20,46 L8,46 Z', C.gold, 1.2) + path('M66,40 L86,40 L82,46 L70,46 Z', C.gold, 1.2) + load(who, 14, 40, who === 'bear' ? 26 : 16);
  if (kind === 'bow') return rect(0, 0, 90, 70, C.sky) + img(BEAR, 24, 8, 42, 58) + `<g data-t1-drawn="bow">${path('M45,30 L33,23 L33,37 Z', '#4A7BD0', 1.2)}${path('M45,30 L57,23 L57,37 Z', '#4A7BD0', 1.2)}${circ(45, 30, 3, '#4A7BD0', 1)}</g>`;
  if (kind === 'tag') return rect(0, 0, 90, 70, C.sky) + `<g data-t1-drawn="tag">${path('M18,22 L62,22 L74,35 L62,48 L18,48 Z', C.white, 1.6)}${circ(66, 35, 3, C.sky, 1)}${line(26, 31, 54, 31, C.grey, 2)}${line(26, 39, 48, 39, C.grey, 2)}</g>`;
  // two pennies, each with a small white shine mark (a sparkle beside them)
  const coin = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="14" fill="${C.penny}" stroke="${C.pennyEdge}" stroke-width="1.4"/><circle cx="${cx}" cy="${cy}" r="10" fill="none" stroke="${C.pennyEdge}" stroke-width="0.8"/><path d="M${cx - 8},${cy - 3} q3,-6 9,-7" fill="none" stroke="${C.white}" stroke-width="2.4" stroke-linecap="round"/>`;
  const spark = (x, y, r) => `<path d="M${x},${y - r} L${x + r * 0.25},${y - r * 0.25} L${x + r},${y} L${x + r * 0.25},${y + r * 0.25} L${x},${y + r} L${x - r * 0.25},${y + r * 0.25} L${x - r},${y} L${x - r * 0.25},${y - r * 0.25} Z" fill="${C.gold}" stroke="${C.pennyEdge}" stroke-width="0.6"/>`;
  return rect(0, 0, 90, 70, C.sky) + `<g data-t1-drawn="shine">${coin(30, 42)}${coin(56, 36)}${spark(76, 16, 7)}${spark(14, 18, 5)}</g>`;
}

/* ================================================================ G3-801: the flood photograph and the flood map */
/** a drawn sample photograph in greys (0 0 200 130): Main Street under water, a rowboat with two people, store fronts
 *  with water halfway up their doors */
function floodPhoto() {
  let s = rect(0, 0, 200, 130, '#EEF6F8');
  s += [[6, 'MAIN ST. HARDWARE'], [70, 'DRUGS'], [132, 'BAKERY']].map(([x, w0], k) => orect(x, 18, 60, 70, ['#E8B96A', '#C0504D', '#F4EBD9'][k], 1.2) + orect(x + 22, 52, 16, 36, '#7B4A26', 1) + orect(x + 6, 34, 12, 12, '#9CC4E4', 0.8) + orect(x + 42, 34, 12, 12, '#9CC4E4', 0.8)).join('');
  s += `<rect x="0" y="70" width="200" height="60" fill="#5E9EC0"/>` + [0, 1, 2, 3].map((k) => `<path d="M${10 + k * 48},${92 + (k % 2) * 12} q8,-5 16,0 q8,5 16,0" fill="none" stroke="#FFFFFF" stroke-width="1.4"/>`).join('');
  s += g('data-t1-drawn="rowboat"', path('M70,96 L130,96 L122,108 L78,108 Z', '#8B5E3C', 1.2) + line(80, 99, 60, 112, OUT, 1.6) + line(120, 99, 140, 112, OUT, 1.6));
  // two grown-ups in the boat (heads, hats, shoulders), small
  s += [88, 112].map((x) => circ(x, 84, 5, '#F0C08F', 1) + path(`M${x - 7},96 L${x - 6},89 Q${x},86 ${x + 6},89 L${x + 7},96 Z`, '#4F6D9A', 1) + path(`M${x - 6},81 L${x + 6},81 L${x + 4},77 L${x - 4},77 Z`, '#3A3530', 0.8)).join('');
  return g('data-t1-drawn="flood-photo"', toGrey(s));
}
/** the flood map (0 0 200 130): the river, the streets on a grid, the flooded blocks shaded, the hill with the school */
function floodMap() {
  // the flood zone covers Main St. and River St. (as the photo of Main Street shows); Hill St. and the school on the hill stay dry
  const label = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="11" fill="#3A3530" stroke="#FFFFFF" stroke-width="2.6" paint-order="stroke">${t}</text>`;
  let s = rect(0, 0, 200, 130, '#F3E6C4');
  s += g('data-t1-drawn="flooded"', `<path d="M0,54 L200,50 L200,130 L0,130 Z" fill="${C.flood}" stroke="#5E9EC0" stroke-width="1" stroke-dasharray="4 3"/>`);
  s += g('data-t1-drawn="river"', `<path d="M0,114 Q60,104 100,110 T200,106" fill="none" stroke="#3B87A8" stroke-width="9"/>`);
  s += [40, 80, 120].map((x) => line(x, 34, x, 104, '#8B6A3A', 1.6)).join('') + [36, 70, 92].map((y) => line(4, y, 196, y, '#8B6A3A', 1.6)).join('');
  s += g('data-t1-drawn="hill"', `<ellipse cx="162" cy="22" rx="32" ry="13" fill="${C.hill}" stroke="#3F7A4A" stroke-width="1.2"/>` + orect(154, 14, 16, 12, '#C0504D', 1) + path('M152,14 L162,7 L172,14 Z', '#7B4A26', 1));
  s += label(162, 47, 'school') + label(60, 32, 'Hill St.') + label(60, 66, 'Main St.') + label(60, 88, 'River St.');
  s += g('data-t1-drawn="map-key"', orect(4, 4, 86, 19, '#FFFFFF', 0.8) + `<rect x="8" y="8" width="11" height="11" fill="${C.flood}" stroke="#5E9EC0" stroke-width="0.8"/><text x="23" y="18" font-family="Nunito" font-weight="800" font-size="11" fill="#3A3530">under water</text>`);
  return s;
}

module.exports = { C, problemScene, pairPicture, questionCue, floodPhoto, floodMap, worldMap: A2.worldMap };
