/**
 * _fi-world-3s-art3.js: the schoolyard as an orienteering map with its map signs. Pure functions.
 * One square of the grid is 10 metres; the controls stand on corners of the grid.
 */
'use strict';
const A = require('./_fi-world-3s-art.js');
const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
const { R, E, L, F, TX, OUT, f1, OWN, big } = A, W = '#FFFFFF', RED = '#C2185B', FOR = '#FFFFFF', OPEN = '#F9E3A4';

/* ---------------------------------------------------------------- the map signs, centre x,y; k = scale */
const M = {
  koulu: (x, y, k = 1) => F(`M${x - 34 * k},${y - 18 * k} h${68 * k} v${36 * k} h${-26 * k} v${-14 * k} h${-42 * k} Z`, '#6B6558', 1.6),
  puu: (x, y, k = 1) => E(x, y, 9 * k, 9 * k, '#5E8F45', 1.6),
  kivi: (x, y, k = 1) => E(x, y, 6 * k, 6 * k, '#33302B', 0),
  lampi: (x, y, k = 1) => F(`M${x - 24 * k},${y} Q${x - 20 * k},${y - 16 * k} ${x},${y - 13 * k} Q${x + 26 * k},${y - 12 * k} ${x + 23 * k},${y + 4 * k} Q${x + 14 * k},${y + 17 * k} ${x - 6 * k},${y + 13 * k} Q${x - 24 * k},${y + 14 * k} ${x - 24 * k},${y} Z`, '#8CC7E8', 1.6),
  aita: (x, y, k = 1) => L(`M${x - 28 * k},${y} H${x + 28 * k}`, '#33302B', 2.6) + range(4, (i) => L(`M${x - 22 * k + i * 15 * k},${y} l${5 * k},${-8 * k}`, '#33302B', 2)).join(''),
  polku: (x, y, k = 1) => `<path d="M${x - 30 * k},${y + 10 * k} Q${x - 8 * k},${y - 14 * k} ${x + 30 * k},${y - 6 * k}" fill="none" stroke="#33302B" stroke-width="2.6" stroke-dasharray="8 5"/>`,
  'lähtö': (x, y, k = 1) => `<path d="M${x},${f1(y - 13 * k)} L${f1(x + 12 * k)},${f1(y + 8 * k)} L${f1(x - 12 * k)},${f1(y + 8 * k)} Z" fill="none" stroke="${RED}" stroke-width="3"/>`,
  rasti: (x, y, k = 1) => `<circle cx="${x}" cy="${y}" r="${12 * k}" fill="none" stroke="${RED}" stroke-width="3"/>`,
  maali: (x, y, k = 1) => `<circle cx="${x}" cy="${y}" r="${13 * k}" fill="none" stroke="${RED}" stroke-width="2.6"/><circle cx="${x}" cy="${y}" r="${8 * k}" fill="none" stroke="${RED}" stroke-width="2.6"/>`,
};
for (const k of Object.keys(M)) OWN['m-' + k.replace('ä', 'a').replace('ö', 'o')] = () => R(6, 14, 88, 72, k === 'puu' || k === 'kivi' || k === 'polku' ? OPEN : W, 6, 1.6) + M[k](50, 50, 1.15);

/* ---------------------------------------------------------------- the yard */
const S = 45, X0 = 22, Y0 = 24, at = (c, r) => [X0 + c * S, Y0 + r * S];
/** what stands where: [name in the inessive of the question, sign, column, row] */
const KOH = { 'koulun nurkka': [4, 1], 'yksinäinen puu': [8, 2], 'iso kivi': [11, 1], 'lammen ranta': [12, 4], 'aidan pää': [2, 4], 'polkujen risteys': [7, 5] };
const LAHTO = [5, 4];
/** nrs = { 'iso kivi': '1', … } */
big.piha = { vb: [705, 290], kohteet: Object.keys(KOH), koh: KOH, lahto: LAHTO, fn: (nrs = {}) => {
  let s = R(X0, Y0, 14 * S, 5.6 * S, OPEN, 0, 0) + R(X0 + 9.4 * S, Y0, 4.6 * S, 5.6 * S, FOR, 0, 0);
  s += range(15, (i) => L(`M${X0 + i * S},${Y0} V${Y0 + 5.6 * S}`, '#C9BFA8', 1)).join('') + range(6, (i) => L(`M${X0},${Y0 + i * S} H${X0 + 14 * S}`, '#C9BFA8', 1)).join('');
  const p = (n) => at(...KOH[n]), [kx, ky] = p('koulun nurkka'), [tx, ty] = p('yksinäinen puu'), [sx, sy] = p('iso kivi'), [lx, ly] = p('lammen ranta'), [ax, ay] = p('aidan pää'), [rx, ry] = p('polkujen risteys');
  s += F(`M${kx},${ky} h-150 v-24 h150 Z`, '#6B6558', 1.6) + M.puu(tx, ty) + M.kivi(sx, sy) + M.lampi(lx + 26, ly + 6) + [[10, 3], [13, 1], [12.4, 2.4], [10.3, 5], [13.4, 5.1]].map((q) => M.puu(...at(...q), 0.8)).join('');
  s += L(`M${ax},${ay} V${ay + 1.4 * S}`, '#33302B', 2.6) + range(4, (i) => L(`M${ax},${ay + 8 + i * 15} l-8,5`, '#33302B', 2)).join('');
  s += [`M${rx - 6 * S},${ry + 12} Q${rx - 2 * S},${ry + 8} ${rx},${ry} T${rx + 6.6 * S},${ry - 2 * S}`, `M${rx},${ry} Q${rx - 10},${ry - 60} ${kx + 20},${ky + 14}`].map((d) => `<path d="${d}" fill="none" stroke="#33302B" stroke-width="2.4" stroke-dasharray="8 5"/>`).join('');
  s += M['lähtö'](...at(...LAHTO)) + R(X0, Y0, 14 * S, 5.6 * S, 'none', 0, 2.2);
  for (const [n, l] of Object.entries(nrs)) { const [x, y] = p(n); s += M.rasti(x, y) + R(x + 13, y - 27, 18, 20, W, 4, 0).replace('/>', ' fill-opacity="0.85"/>') + TX(x + 22, y - 11, l, 17, RED); }
  return s + F('M682,46 l-8,24 l8,-6 l8,6 Z', RED, 0) + TX(682, 40, 'P', 16);
} };
/** the way along the lines of the grid from a to b: [squares east (-: west), squares south (-: north)] */
big.piha.matka = (a, b) => { const p = (n) => (n === 'lähtö' ? LAHTO : KOH[n]), x = p(a), y = p(b); return [y[0] - x[0], y[1] - x[1]]; };
