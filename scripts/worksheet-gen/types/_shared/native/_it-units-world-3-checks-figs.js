/** Drawings of the checks of scienze and of storia, geografia, educazione civica, classe terza (it-units-world-3, 2027-01-01): those of the classe seconda (library pictures, line of time) and three schemes of this lane:
 *  a map with letters and numbers, a graph of temperatures, a graph of a growing plant. Everything is drawn when a card is made, so the file loads without the picture cache. */
'use strict';
const K = require('./_it-units-world-2-checks-figs.js'), INK = '#33302B', TEAL = '#1F7A78';
const pic = (w, h, inner) => { const x = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`; return `<img alt="" width="${w}" height="${h}" style="display:block" src="data:image/svg+xml;base64,${Buffer.from(x, 'utf8').toString('base64')}">`; };
const T = (x, y, t, n = 12, a = 'middle', f = INK) => `<text x="${x}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${n}" font-weight="700" text-anchor="${a}" fill="${f}">${t}</text>`;
/** griglia({ scuola: 'B3', … }): letters along the top, numbers down the side */
const COL = ['#FCE3B4', '#CBE7D8', '#CFE0F2', '#F6D0CB'];
const griglia = (P) => { const c = 58, x0 = 24, y0 = 22; let s = '';
  for (let i = 0; i < 4; i++) { s += T(x0 + c * i + c / 2, 15, 'ABCD'[i], 15, 'middle', TEAL) + T(11, y0 + 42 * i + 27, i + 1, 15, 'middle', TEAL); for (let j = 0; j < 4; j++) s += `<rect x="${x0 + c * i}" y="${y0 + 42 * j}" width="${c}" height="42" fill="#FFFDF8" stroke="#A79F90" stroke-width="1.4"/>`; }
  Object.entries(P).forEach(([n, k], q) => { const i = 'ABCD'.indexOf(k[0]), j = +k[1] - 1; s += `<rect x="${x0 + c * i + 3}" y="${y0 + 42 * j + 6}" width="${c - 6}" height="30" rx="6" fill="${COL[q]}" stroke="${INK}" stroke-width="1.3"/>` + T(x0 + c * i + c / 2, y0 + 42 * j + 25, n, 11.5); });
  return pic(262, 194, s); };
/** barre([['lun', 8], …]): a bar for every day, a line for every 2 degrees */
const barre = (l) => { const y = (g) => 128 - g * 7; let s = ''; for (let g = 0; g <= 16; g += 2) s += `<path d="M30 ${y(g)} H256" stroke="#D9D2C4" stroke-width="1.2"/>` + T(25, y(g) + 4, g, 11, 'end');
  l.forEach(([d, g], i) => { s += `<rect x="${42 + i * 43}" y="${y(g)}" width="26" height="${g * 7}" fill="#E9A23B" stroke="${INK}" stroke-width="1.3"/>` + T(55 + i * 43, 145, d, 12.5); });
  return pic(262, 152, s + `<path d="M30 10 V128 H256" stroke="${INK}" stroke-width="2" fill="none"/>` + T(33, 9, '°C', 11, 'start')); };
/** crescita([2, 6, …]): a point for every week, a line for every 2 centimetres */
const crescita = (l) => { const y = (g) => 138 - g * 6, x = (i) => 62 + i * 43; let s = ''; for (let g = 0; g <= 20; g += 2) s += `<path d="M30 ${y(g)} H256" stroke="#D9D2C4" stroke-width="1.2"/>` + T(25, y(g) + 4, g, 11, 'end');
  s += l.map((g, i) => `<path d="M${x(i)} ${y(g)} V138" stroke="#D9D2C4" stroke-width="1.2" stroke-dasharray="3 3"/>` + T(x(i), 154, i + 1, 12.5)).join('') + `<path d="M${l.map((g, i) => x(i) + ' ' + y(g)).join(' L')}" stroke="#3E8E4E" stroke-width="2.4" fill="none"/>` + l.map((g, i) => `<circle cx="${x(i)}" cy="${y(g)}" r="4.6" fill="#3E8E4E" stroke="${INK}" stroke-width="1.2"/>`).join('');
  return pic(262, 172, s + `<path d="M30 12 V138 H256" stroke="${INK}" stroke-width="2" fill="none"/>` + T(33, 10, 'cm', 11, 'start') + T(143, 169, 'settimana', 11.5)); };
module.exports = { ...K, griglia, barre, crescita };
