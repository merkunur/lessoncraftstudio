/**
 * _da-world-2n-art.js: the drawings of the Danish 2. klasse pages of natur/teknologi (batch da-world-2n, 2026-12-30). OWN = single things
 * (100 x 100), SC = scenes (160 x 120), D = the big drawings. daSvg() puts the words inside a borrowed drawing into Danish: first the words
 * of this batch, then those of da-world-1; a word neither knows is an error.
 */
'use strict';
const D1 = require('./_da-world-1-art.js');
const NO = require('./_no-world-2-art.js');
const A = require('./_sv-world-k-art.js');
const { R, E, L, F, G, TX, sun, cloud, spruce, OUT } = A;
const { rot } = NO;
const f1 = (n) => +(+n).toFixed(1);

/* ---------------------------------------------------------------- the words in the borrowed drawings */
const ORD = { 'første dag': '1. dag', 'etter 1 uke': 'efter 1 uge', 'etter 2 uker': 'efter 2 uger', 'skittent vann': 'snavset vand', 'klarere vann': 'klarere vand', papir: 'papir', vann: 'vand',
  'taille en cm': 'højde i cm', 'âge en années': 'alder i år', sec: 'tørt', humide: 'vådt', sombre: 'mørkt', clair: 'lyst', MELK: 'MÆLK', MAITO: 'MÆLK', 'MJÖLK': 'MÆLK', MEEL: 'MEL', OLIE: 'OLIE', SALT: 'SALT', SUKKER: 'SUKKER',
  Norge: 'Norge', Sverige: 'Sverige', Danmark: 'Danmark', Finland: 'Finland', Island: 'Island', Stockholm: 'Stockholm', 'København': 'København', Oslo: 'Oslo', Helsingfors: 'Helsinki', 'Reykjavík': 'Reykjavik', Norskehavet: 'Norskehavet', 'Østersjøen': 'Østersøen', Russland: 'Rusland', Tyskland: 'Tyskland',
  'côté sec': 'tørt', 'côté humide': 'vådt', 'côté clair': 'lyst', 'côté sombre': 'mørkt', '1. päivä': '1. dag', 'viikon päästä': 'efter 1 uge', '2 viikon päästä': 'efter 2 uger', 'likaista vettä': 'snavset vand', 'kirkkaampaa': 'klarere vand', paperia: 'papir', 'vettä': 'vand' };
const own = Object.keys(ORD);
function daSvg(svg) {
  return D1.daSvg(String(svg).replace(/<text([^>]*)>([^<]*)<\/text>/g, (m, attr, t) => {
    if (/data-da/.test(attr)) return m; const s = t.trim(); if (!own.includes(s)) return m;
    const u = ORD[s], k = Math.min(1, (s.length + 0.8) / u.length);
    return `<text data-da="1"${k < 1 ? attr.replace(/font-size="([\d.]+)"/, (_, z) => `font-size="${f1(z * Math.max(k, 0.6))}"`) : attr}>${u}</text>`;
  }));
}
const DA = D1.DA;
const T = (x, y, t, s = 16, c = OUT) => `<text data-da="1" x="${x}" y="${y}" text-anchor="middle" font-family="'Baloo 2',cursive" font-weight="700" font-size="${s}" fill="${c}">${t}</text>`;
const TL = (x, y, t, s = 14, c = OUT) => `<text data-da="1" x="${x}" y="${y}" font-family="'Baloo 2',cursive" font-weight="700" font-size="${s}" fill="${c}">${t}</text>`;
/** a letter in a ring, with a line to the thing it names */
const mk = (x, y, t, tx, ty) => (t === undefined ? '' : (tx !== undefined ? L(`M${x},${y} L${tx},${ty}`, OUT, 1.8) + E(tx, ty, 2.4, 2.4, OUT, 0) : '') + E(x, y, 11.5, 11.5, '#FFFFFF', 2) + TX(x, y + 5.6, t, 16, OUT));
const OWN = {}, SC = {}, D = {};
const X = { D1, NO, A, R, E, L, F, G, TX, sun, cloud, spruce, OUT, rot, f1, T, TL, mk, OWN, SC, D };
module.exports = { OWN, SC, D, daSvg, DA, X };
require('./_da-world-2n-art2.js');
require('./_da-world-2n-art3.js');
