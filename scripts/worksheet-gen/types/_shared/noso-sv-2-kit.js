/**
 * noso-sv-2-kit.js — the parts of Batch NOSO-2 (Swedish NO and SO, åk 2, Daily Teaching System, 2026-12-10).
 * Everything of the NOSO-1 kit (noso-sv-1-kit.js, imported, never changed), plus the drawings in code this batch needs:
 * Swedish coins and notes (value only), a piggy jar, a bank card and a phone, the evaporation dish at four water levels
 * and with salt left, the water filter in a bottle, the religious symbols (crescent and star, Star of David, cross), the
 * tally marks of a vote and an outline map of the Nordic countries. The symbols are added to the NOSO-1 symbol table
 * under an «n2-» key (additive: no NOSO-1 symbol changes); every colour is on the NOSO-1 palette (NS_PAL).
 */
'use strict';
const N = require('./noso-sv-1-kit.js');
const { esc, NS_PAL } = N;
const INK = '#3A3530';
const TXT = (x, y, s, size, fill = INK, anchor = 'middle', weight = 800) => `<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="${weight}" font-size="${size}" text-anchor="${anchor}" fill="${fill}">${esc(s)}</text>`;

/* ---------------------------------------------------------------- money */
const coin = (v, r, gold) => `<circle cx="50" cy="50" r="${r}" fill="${gold ? '#E0B44C' : '#C9C2B6'}" stroke="${gold ? '#8A6A3A' : '#6B6B73'}" stroke-width="3"/>` +
  `<circle cx="50" cy="50" r="${r - 7}" fill="none" stroke="${gold ? '#8A6A3A' : '#6B6B73'}" stroke-width="1.2"/>` + TXT(50, 56, String(v), v >= 10 ? 30 : 34) + TXT(50, 74, 'kr', 13);
const note = (v, bg) => `<rect x="3" y="24" width="94" height="52" rx="5" fill="${bg}" stroke="#6B6B73" stroke-width="2.5"/><rect x="10" y="31" width="80" height="38" rx="3" fill="none" stroke="#6B6B73" stroke-width="1"/>` + TXT(50, 58, v + ' kr', 22);
const SYM2 = {
  'n2-kr1': () => coin(1, 34, false),
  'n2-kr2': () => coin(2, 40, false),
  'n2-kr5': () => coin(5, 42, true),
  'n2-kr10': () => coin(10, 46, true),
  'n2-sedel20': () => note(20, '#E9DCC2'),
  'n2-sedel50': () => note(50, '#F3E2B5'),
  'n2-sedel100': () => note(100, '#9CC3E6'),
  // a bank card: blue, a gold chip, two lines of numbers
  'n2-kort': () => `<rect x="6" y="22" width="88" height="56" rx="7" fill="#3B6FB6" stroke="${INK}" stroke-width="2.5"/><rect x="16" y="36" width="18" height="13" rx="2" fill="#E0B44C" stroke="#8A6A3A" stroke-width="1"/>` +
    `<rect x="16" y="58" width="62" height="5" rx="2" fill="#BFDDF2"/><rect x="16" y="67" width="34" height="4" rx="2" fill="#BFDDF2"/>`,
  // a phone paying: the screen with a tick, two waves to the card reader
  'n2-mobil': () => `<rect x="28" y="6" width="44" height="88" rx="8" fill="#2E2E33"/><rect x="32" y="14" width="36" height="66" rx="3" fill="#9CC3E6"/><circle cx="50" cy="87" r="3" fill="#6B6B73"/>` +
    `<circle cx="50" cy="47" r="13" fill="#3E9A4B"/><path d="M43 47 L48 52 L58 41" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  // a glass savings jar with coins inside and a slot in the lid
  'n2-sparburk': () => `<rect x="24" y="10" width="52" height="12" rx="3" fill="#8A8276" stroke="${INK}" stroke-width="2"/><rect x="40" y="13" width="20" height="4" rx="2" fill="${INK}"/>` +
    `<path d="M22 22 H78 Q86 22 86 32 V84 Q86 94 76 94 H24 Q14 94 14 84 V32 Q14 22 22 22 Z" fill="#E3F0FA" stroke="#6B6B73" stroke-width="2.5"/>` +
    [[30, 84], [46, 86], [62, 84], [38, 76], [56, 76], [72, 82], [47, 68]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="4.5" fill="${i % 3 ? '#E0B44C' : '#C9C2B6'}" stroke="${i % 3 ? '#8A6A3A' : '#6B6B73'}" stroke-width="1.4"/>`).join(''),
  // religious symbols (no person is ever drawn)
  'n2-manskara': () => `<path d="M56 10 A40 40 0 1 0 56 90 A46 46 0 0 1 56 10 Z" fill="#3E7D3A"/><path d="${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 8 : 19; return (i ? 'L' : 'M') + (70 + r * Math.cos(a)).toFixed(1) + ' ' + (50 + r * Math.sin(a)).toFixed(1); }).join(' ')} Z" fill="#3E7D3A"/>`,
  'n2-davidsstjarna': () => `<path d="M50 10 L85 70 H15 Z" fill="none" stroke="#3B6FB6" stroke-width="6" stroke-linejoin="round"/><path d="M50 90 L15 30 H85 Z" fill="none" stroke="#3B6FB6" stroke-width="6" stroke-linejoin="round"/>`,
  'n2-kors': () => `<rect x="42" y="8" width="16" height="84" rx="2" fill="#7A5230"/><rect x="20" y="28" width="60" height="16" rx="2" fill="#7A5230"/>`,
};
/* the evaporation dish seen from the side: a shallow glass dish, the water at a level, a pencil line where it started */
const dish = (lvl, salt) => {
  const top = 40, bot = 74, wy = bot - (bot - top - 4) * lvl;
  let b = `<line x1="4" y1="78" x2="96" y2="78" stroke="#8A8276" stroke-width="2"/>`;
  if (lvl > 0) b += `<path d="M${14 + (wy - top) * 0.25} ${wy} H${86 - (wy - top) * 0.25} L80 ${bot} H20 Z" fill="#9CC3E6"/>`;
  if (salt) b += [[26, 70], [34, 72], [42, 69], [51, 72], [59, 70], [67, 72], [74, 70], [38, 66], [55, 66], [47, 64], [63, 66]].map(([x, y]) => `<rect x="${x - 2.4}" y="${y - 2.4}" width="4.8" height="4.8" fill="#FFFFFF" stroke="#8A8276" stroke-width="1" transform="rotate(20 ${x} ${y})"/>`).join('');
  b += `<path d="M10 ${top} H90 L80 ${bot} H20 Z" fill="none" stroke="#6B6B73" stroke-width="2.6" stroke-linejoin="round"/>`;
  b += `<line x1="11" y1="${top + 6}" x2="17" y2="${top + 6}" stroke="#C0392B" stroke-width="2.4"/>`;
  return b;
};
Object.assign(SYM2, {
  'n2-fat-full': () => dish(1, false),
  'n2-fat-halv': () => dish(0.55, false),
  'n2-fat-lite': () => dish(0.2, false),
  'n2-fat-tom': () => dish(0, false),
  'n2-fat-salt': () => dish(0, true),
  // the filter: a cut bottle upside down in a jar; from the top grus (stones), sand, a coffee filter; clear drops below
  'n2-filter': () => `<path d="M24 6 H76 V52 L60 66 V72 H40 V66 L24 52 Z" fill="#F4F8FB" stroke="#6B6B73" stroke-width="2.2"/>` +
    [[32, 16], [42, 13], [54, 16], [66, 13], [36, 24], [50, 23], [62, 24], [70, 20], [28, 22]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4.5" fill="#8A8276" stroke="#5B5B5B" stroke-width="1"/>`).join('') +
    `<path d="M25 30 H75 V44 H25 Z" fill="#E7D3B0"/>` + [[30, 35], [38, 40], [46, 34], [55, 39], [63, 35], [70, 40], [34, 43], [60, 43]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#B9A27A"/>`).join('') +
    `<path d="M25 45 H75 V52 L60 64 H40 L25 52 Z" fill="#FFFFFF" stroke="#C9C2B6" stroke-width="1.6"/>` +
    `<path d="M30 76 H70 V96 H30 Z" fill="none" stroke="#6B6B73" stroke-width="2.2"/><path d="M31 88 H69 V95 H31 Z" fill="#BFDDF2"/>` +
    `<path d="M50 74 Q47 79 50 81 Q53 79 50 74 Z" fill="#9CC3E6"/>`,
});
for (const [k, fn] of Object.entries(SYM2)) { if (N.SYM[k] && N.SYM[k] !== fn) throw new Error('noso-sv-2: symbol taken ' + k); N.SYM[k] = fn; }

/** an empty dish for a diary cell: the child draws the water line in it (the red mark = where the water was on day 1) */
const dishRow = (w, h) => `<svg width="${w}" height="${h}" viewBox="0 37 100 43" preserveAspectRatio="none" data-lcs-prim="ns-art" data-s1-icon="n2-fat-rad" xmlns="http://www.w3.org/2000/svg">${dish(0, false)}</svg>`;

/* ---------------------------------------------------------------- a vote: tally marks (fives crossed) */
function tallyHtml(n, h = 40) {
  const groups = Math.ceil(n / 5); const w = Math.max(30, groups * 44);
  let b = '';
  for (let g = 0; g < groups; g++) {
    const k = Math.min(5, n - g * 5), x0 = 6 + g * 44;
    for (let i = 0; i < Math.min(k, 4); i++) b += `<line x1="${x0 + i * 8}" y1="6" x2="${x0 + i * 8}" y2="${h - 6}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
    if (k === 5) b += `<line x1="${x0 - 4}" y1="${h - 10}" x2="${x0 + 28}" y2="10" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  }
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-lcs-prim="ns-art" data-s1-icon="streck-${n}" data-n2-votes="${n}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
}

/* ---------------------------------------------------------------- the Nordic countries (outline map) */
// lon, lat; simplified outlines a K-2 child reads as the countries (not a survey map)
const B_SN = [[20.5, 69.06], [20.1, 68.5], [18.6, 68.4], [18.0, 68.5], [17.6, 68.0], [16.7, 67.6], [16.0, 67.0], [15.4, 66.3], [14.5, 65.8], [14.4, 65.1], [13.9, 64.4], [12.7, 64.0], [12.1, 63.4], [12.2, 62.6], [12.3, 61.8], [12.8, 61.2], [12.4, 60.5], [11.9, 59.9], [11.6, 59.4], [11.3, 59.1]];
const C_SE = [[11.3, 59.1], [11.2, 58.9], [11.3, 58.3], [11.8, 57.7], [12.1, 57.2], [12.6, 56.7], [13.0, 56.25], [12.95, 55.95], [13.15, 55.4], [14.2, 55.4], [14.4, 56.0], [15.9, 56.1], [16.5, 56.8], [16.6, 57.6], [16.8, 58.3], [17.9, 58.9], [18.9, 59.7], [18.3, 60.3], [17.3, 60.7], [17.2, 61.7], [17.6, 62.5], [18.6, 63.2], [20.3, 63.8], [21.3, 64.5], [21.4, 65.3], [22.3, 65.8]];
const B_SF = [[24.1, 65.8], [23.7, 66.4], [23.6, 67.0], [23.9, 67.6], [23.4, 68.1], [22.0, 68.5], [20.5, 69.06]];
const C_NO = [[11.3, 59.1], [10.6, 59.9], [10.2, 59.0], [9.5, 58.9], [8.3, 58.2], [7.0, 58.0], [5.6, 58.6], [5.2, 59.4], [5.0, 60.4], [4.9, 61.3], [5.3, 62.2], [6.2, 62.7], [7.9, 63.3], [9.0, 63.9], [10.5, 64.5], [11.6, 65.4], [12.4, 66.3], [13.4, 67.1], [14.6, 68.1], [15.8, 68.6], [17.2, 69.3], [18.8, 69.9], [20.5, 70.2], [22.5, 70.7], [25.0, 71.1], [27.5, 71.0], [29.5, 70.7], [31.0, 70.3], [30.6, 69.8]];
const B_NF = [[29.1, 69.7], [28.2, 69.9], [27.0, 69.9], [26.0, 69.7], [25.7, 69.0], [24.9, 68.6], [23.6, 68.7], [22.4, 68.7], [21.3, 69.3], [20.5, 69.06]];
const C_FI = [[24.1, 65.8], [25.3, 65.3], [24.6, 64.9], [23.5, 64.0], [22.3, 63.3], [21.5, 62.5], [21.4, 61.5], [21.4, 60.7], [22.0, 60.2], [22.9, 59.85], [24.0, 60.0], [26.0, 60.4], [27.8, 60.5], [29.0, 61.2], [31.5, 62.9], [30.5, 63.5], [29.6, 64.5], [30.0, 65.7], [29.5, 67.0], [28.6, 68.0], [28.9, 69.05], [29.1, 69.7]];
const COUNTRIES = {
  Sverige: [...C_SE, ...B_SF, ...B_SN.slice(1)],
  Norge: [...C_NO, ...B_NF, ...B_SN.slice(1)],
  Finland: [...C_FI, ...B_NF.slice(1), ...B_SF.slice().reverse().slice(1)],
  Danmark: [[8.1, 55.5], [8.2, 56.6], [8.6, 57.1], [9.9, 57.6], [10.6, 57.7], [10.3, 56.6], [10.9, 56.4], [10.2, 56.0], [9.8, 55.4], [9.6, 54.9], [8.6, 54.9]],
};
const DK_ISLANDS = [[[11.1, 55.7], [11.7, 55.95], [12.15, 55.95], [12.2, 55.6], [11.9, 55.15], [11.2, 55.2]], [[9.85, 55.5], [10.6, 55.6], [10.8, 55.1], [10.1, 55.0]]];
// Gotland and Öland (2026-12-21, review NOSO-3: a map of Sweden shows them; Öland drawn a little clear of the coast)
const SE_ISLANDS = [[[18.1, 57.35], [18.2, 56.92], [18.65, 57.2], [18.9, 57.5], [19.3, 57.95], [18.75, 57.95], [18.2, 57.7]], [[16.75, 56.2], [17.15, 56.45], [17.55, 57.1], [17.55, 57.38], [17.2, 57.15], [16.95, 56.7]]];
const ICELAND = [[-24.0, 65.5], [-22.0, 66.4], [-18.0, 66.2], [-15.0, 66.4], [-13.6, 65.2], [-14.5, 64.4], [-18.0, 63.4], [-21.0, 63.8], [-22.7, 64.0], [-24.0, 64.8]];
const LAKES = { Vänern: [[12.4, 59.2], [13.3, 59.35], [14.0, 59.0], [13.8, 58.6], [13.1, 58.6], [12.7, 58.4], [12.4, 58.8]], Vättern: [[14.2, 58.85], [14.5, 58.8], [14.8, 58.3], [14.6, 57.85], [14.25, 57.9], [14.4, 58.4]] };
/** where each country's letter sits (lon, lat; Island: in its box) */
const LABEL_AT = { Sverige: [15.9, 61.0], Norge: [8.6, 61.6], Finland: [26.6, 63.2], Danmark: [9.0, 56.4] };
const Z = 4;   // map units per degree step (fonts and strokes in the same units: a 300 px map prints its letters at ~19 px)
const MAP = { lon0: 4.3, lat1: 71.5, kx: 6 * 0.47 * Z, ky: 6 * Z, w: 79 * Z, h: 103 * Z };
const px = ([lon, lat]) => [(lon - MAP.lon0) * MAP.kx, (MAP.lat1 - lat) * MAP.ky];
const isl = ([lon, lat]) => [(3 + (lon + 24.6) * 1.6) * Z, (5 + (66.8 - lat) * 3.0) * Z];
const poly = (pts, f, fill, extra = '') => `<path d="M${pts.map((p) => f(p).map((v) => v.toFixed(1)).join(' ')).join(' L')} Z" fill="${fill}" stroke="${INK}" stroke-width="${0.6 * Z}" stroke-linejoin="round"${extra}/>`;
const badge = (x, y, s) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${3.8 * Z}" fill="#FFFFFF" stroke="${INK}" stroke-width="${0.6 * Z}"/>` + TXT(x.toFixed(1), (y + 1.9 * Z).toFixed(1), s, 5.2 * Z);
/**
 * the map: letters = { Sverige: 'A', … Island: 'E' } (a letter on each country, or none); opts.lakes / opts.city / opts.fjall
 * draw the two big lakes, Stockholm and the mountains. Width w px. Stamped with the letter each country carries.
 */
function nordenHtml(w, letters = {}, { lakes = false, city = false, fjall = false, compass = true } = {}) {
  let b = `<rect x="0" y="0" width="${MAP.w}" height="${MAP.h}" fill="#BFDDF2"/>`;
  // the land east of Finland, so Finland is not an island
  b += `<path d="M${px([28.0, 60.5]).join(' ')} L${px([29.0, 61.2]).join(' ')} L${px([31.5, 62.9]).join(' ')} L${px([30.5, 63.5]).join(' ')} L${px([29.6, 64.5]).join(' ')} L${px([30.0, 65.7]).join(' ')} L${px([29.5, 67.0]).join(' ')} L${px([28.6, 68.0]).join(' ')} L${px([28.9, 69.05]).join(' ')} L${px([29.1, 69.7]).join(' ')} L${px([30.6, 69.8]).join(' ')} L${px([31.9, 69.6]).join(' ')} L${px([31.9, 59.2]).join(' ')} L${px([28.0, 59.6]).join(' ')} Z" fill="#E9DCC2" stroke="${INK}" stroke-width="${0.4 * Z}"/>`;
  // Estonia and Latvia (not Nordic: plain land, no letter)
  b += poly([[21.0, 57.0], [22.0, 58.6], [23.5, 59.3], [28.0, 59.4], [28.0, 56.2], [21.0, 56.2]], px, '#E9DCC2');
  for (const [c, pts] of Object.entries(COUNTRIES)) b += poly(pts, px, '#F4F1EA', ` data-n2-country="${c}"`);
  for (const pts of DK_ISLANDS) b += poly(pts, px, '#F4F1EA');
  for (const pts of SE_ISLANDS) b += poly(pts, px, '#F4F1EA');
  if (fjall) for (const [lon, lat] of [[13.2, 63.0], [14.0, 64.8], [15.2, 66.2], [16.8, 67.4], [18.6, 68.1]]) { const [x, y] = px([lon, lat]); b += `<path d="M${(x - 2.4 * Z).toFixed(1)} ${(y + 2 * Z).toFixed(1)} L${x.toFixed(1)} ${(y - 2.4 * Z).toFixed(1)} L${(x + 2.4 * Z).toFixed(1)} ${(y + 2 * Z).toFixed(1)} Z" fill="#9FB4C4" stroke="#6B6B73" stroke-width="${0.3 * Z}" data-n2-fjall="1"/>`; }
  if (lakes) for (const [n, pts] of Object.entries(LAKES)) b += poly(pts, px, '#9CC3E6', ` data-n2-lake="${n}"`);
  if (city) { const [x, y] = px([18.07, 59.33]); b += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${1.6 * Z}" fill="#C0392B" stroke="${INK}" stroke-width="${0.3 * Z}" data-n2-city="Stockholm"/>`; }
  // Island in a box at the top left (it lies far out to the west)
  b += `<rect x="${Z}" y="${Z}" width="${25 * Z}" height="${17 * Z}" fill="#BFDDF2" stroke="${INK}" stroke-width="${0.5 * Z}"/>` + poly(ICELAND, isl, '#F4F1EA', ' data-n2-country="Island"');
  for (const [c, at] of Object.entries(LABEL_AT)) if (letters[c]) { const [x, y] = px(at); b += badge(x, y, letters[c]); }
  if (letters.Island) { const [x, y] = isl([-18.8, 64.9]); b += badge(x, y, letters.Island); }
  if (compass) b += `<path d="M${10 * Z} ${21 * Z} L${13 * Z} ${33 * Z} L${10 * Z} ${30 * Z} L${7 * Z} ${33 * Z} Z" fill="${INK}"/>` + TXT(16.5 * Z, 28 * Z, 'N', 5.2 * Z);
  const h = Math.round(w * MAP.h / MAP.w);
  const stamp = Object.entries(letters).map(([c, l]) => `${c}:${l}`).join(',');
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${MAP.w} ${MAP.h}" data-lcs-prim="ns-art" data-s1-icon="norden" data-n2-letters="${esc(stamp)}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
}

module.exports = { ...N, INK, tallyHtml, dishRow, nordenHtml, SYM2, COUNTRIES, SE_ISLANDS };
