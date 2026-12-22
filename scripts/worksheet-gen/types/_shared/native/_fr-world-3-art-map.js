/**
 * _fr-world-3-art-map.js: the maps of batch fr-world-3 (French CE2): France with relief, rivers, cities and population, the five
 * overseas outlines, the Roman Empire, the royal lands. Coastlines from Natural Earth (public domain, data/sach/fr-world-3-geo.js),
 * the departments from IGN (Licence Ouverte). Every function returns the inner markup of its own frame.
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const B = require('./_fr-world-2-art-soc.js');
const D1 = require('./_fr-world-1-art5.js');
let GG = null; const geo = () => (GG = GG || require('../../../data/sach/fr-world-3-geo.js'));
const { R, E, L, F, G, OUT, f1 } = A, W1 = '#FFFFFF', mark = D1.mark;
const T = (x, y, t, s = 14, c = OUT, a = 'middle', w = 700) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" font-family="'Baloo 2',cursive" font-weight="${w}" font-size="${s}" fill="${c}">${t}</text>`;
/** a name on a map: white edge, readable on every colour */
const N = (x, y, t, s = 14, c = OUT, a = 'middle') => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" font-family="'Nunito',sans-serif" font-weight="800" font-size="${s}" fill="${c}" stroke="#FFFFFF" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
const KF = 32 * Math.cos(46.6 * Math.PI / 180), q = (lon, lat) => [(lon + 6) * KF, (51.6 - lat) * 32];
const poly = (P, p = q) => 'M' + P.map((x) => p(...x).map(f1).join(',')).join(' L');
const raw = (d, fill, st = OUT, sw = 1.4, ex = '') => `<path d="${d}" fill="${fill}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round"${ex}/>`;
/** a name for a clip path that depends only on what is drawn */
const nom = (...a) => { let h = 7; for (const ch of JSON.stringify(a)) h = (h * 31 + ch.charCodeAt(0)) % 1e9; return h.toString(36); };
const SEA = '#CBE6F4', LAND = '#F7EFD8', NEIGH = '#E6E2D8', BLEU = '#2F7FB5';

/* massifs: outline, place of the letter, of the peak */
const MASSIFS = {
  'les Alpes': [[[6.0, 46.35], [7.0, 46.35], [6.95, 45.6], [7.1, 45.2], [6.85, 44.7], [7.5, 44.1], [7.2, 43.85], [6.2, 43.9], [5.6, 44.6], [5.75, 45.4]], [6.4, 44.95]],
  'les Pyrénées': [[[-1.6, 43.3], [-0.5, 43.18], [0.8, 43.05], [2.0, 42.9], [2.8, 42.6], [2.6, 42.42], [1.6, 42.55], [0.7, 42.75], [-0.4, 42.85], [-1.4, 43.1]], [0.4, 42.95]],
  'le Massif central': [[[2.2, 46.1], [3.3, 46.3], [4.3, 46.2], [4.65, 45.4], [4.3, 44.6], [3.7, 43.9], [2.6, 43.55], [2.0, 44.3], [1.75, 45.3]], [3.0, 45.1]],
  'le Jura': [[[5.45, 46.1], [6.05, 46.35], [6.9, 47.2], [7.1, 47.42], [6.5, 47.3], [5.9, 46.9], [5.4, 46.4]], [6.1, 46.8]],
  'les Vosges': [[[6.7, 47.8], [7.15, 47.85], [7.4, 48.4], [7.3, 48.9], [6.95, 48.6], [6.7, 48.2]], [7.05, 48.3]],
  'la montagne corse': [[[8.75, 42.5], [9.1, 42.48], [9.22, 42.1], [9.25, 41.75], [9.02, 41.62], [8.85, 42.0]], [9.0, 42.1]],
};
const pics = (x, y, s = 1) => G(x, y, s, F('M-13,8 L-5,-9 L0,1 L6,-13 L15,8 Z', '#8D6A48', 1.4) + F('M-5,-9 L-7.4,-4 L-5,-5 L-2.7,-4.4 Z M6,-13 L3,-6.6 L6,-8 L8.8,-6.6 Z', W1, 0.8));
const VILLES = { Paris: [2.35, 48.86, 'start', 7, 5], Lyon: [4.84, 45.76, 'start', 8, 5], Marseille: [5.37, 43.3, 'end', -8, 5], Lille: [3.06, 50.63, 'start', 8, 3], Toulouse: [1.44, 43.6, 'end', -8, 5], Orléans: [1.9, 47.9, 'end', -7, 1], Tours: [0.69, 47.39, 'middle', 0, -8], Nantes: [-1.55, 47.22, 'middle', 4, -9], Rouen: [1.1, 49.44, 'middle', 2, 16], Bordeaux: [-0.58, 44.84, 'start', 8, 6], Avignon: [4.81, 43.95, 'end', -8, 2], Strasbourg: [7.75, 48.58, 'end', -8, 5], Reims: [4.03, 49.26, 'start', 8, 5], Senlis: [2.58, 49.21, 'start', 8, 2] };
/** what must be added to the rivers of the source so that they reach the sea */
const FIN = { Loire: [[-1.6, 47.21], [-1.9, 47.29], [-2.2, 47.26]], Seine: [[0.5, 49.46], [0.12, 49.44]], Garonne: [[-0.53, 44.9], [-0.7, 45.2], [-1.08, 45.56]] };
const FL = { 'la Seine': 'Seine', 'la Loire': 'Loire', 'la Garonne': 'Garonne', 'le Rhône': 'Rhone', 'le Rhin': 'Rhin' };
const FLP = { 'la Seine': [1.75, 49.62, 1.55, 49.12], 'la Loire': [3.75, 47.5, 3.0, 47.27], 'la Garonne': [0.55, 45.0, -0.05, 44.42], 'le Rhône': [5.45, 44.65, 4.8, 44.65], 'le Rhin': [8.55, 48.2, 7.75, 48.35] };
/**
 * France in the frame 675 x 336: the map on the left (0-350), o.droite on the right.
 * massifs: true | names · fleuves: names · villes: names (named) · points: { name: letter } · at: { massif or river or [lon, lat] name: letter }
 * densites: colour the departments · mers: name the seas
 */
function france({ massifs = null, fleuves = null, villes = [], nus = [], lettres = {}, densites = false, mers = true, zones = null, droite = '', pic = true, lieux = {} } = {}) {
  const g = geo(), cid = 'fr3c' + nom(massifs, fleuves, villes, nus, lettres, densites, mers, zones), m = Array.isArray(massifs) ? massifs : massifs ? Object.keys(MASSIFS) : [];
  let s = `<clipPath id="${cid}k"><rect x="0" y="0" width="352" height="336"/></clipPath>` + R(0, 0, 352, 336, SEA, 0, 0) + `<g clip-path="url(#${cid}k)">` + raw(g.autour, NEIGH, '#B9B2A2', 1) + '</g>' + raw(g.france, LAND, OUT, 1.8);
  if (densites) s += g.densites.map((d, i) => raw(d, DENS[i], DENS[i], 0.8)).join('') + raw(g.france, 'none', OUT, 1.6);
  if (zones) s += `<clipPath id="${cid}"><path d="${g.france}"/></clipPath><g clip-path="url(#${cid})">${zones}</g>` + raw(g.france, 'none', OUT, 1.6);
  if (m.length) s += `<clipPath id="${cid}m"><path d="${g.france}"/></clipPath><g clip-path="url(#${cid}m)">` + m.map((n) => raw(poly(MASSIFS[n][0]) + ' Z', '#D9A66B', '#A9793F', 1.2)).join('') + '</g>' + (pic ? m.map((n) => pics(...q(...MASSIFS[n][1]), n === 'la montagne corse' || n === 'les Vosges' ? 0.7 : 0.9)).join('') : '');
  for (const n of fleuves || []) { const k = FL[n], w = 2.6; s += `<g clip-path="url(#${cid}k)">` + [g.fleuves[k]].concat(FIN[k] ? [poly(FIN[k])] : []).map((d) => L(d, BLEU, w)).join('') + '</g>'; }
  if (mers) s += N(70, 210, 'océan', 13, '#1F5F88') + N(70, 225, 'Atlantique', 13, '#1F5F88') + N(84, 66, 'Manche', 13, '#1F5F88') + N(232, 326, 'mer Méditerranée', 13, '#1F5F88');
  s += villes.map((n) => { const [a, b, an, dx, dy] = VILLES[n], [x, y] = q(a, b); return E(x, y, 4, 4, '#C8371E', 1.4) + N(x + dx, y + dy, n, 13.5, OUT, an); }).join('') + nus.map((n) => { const [x, y] = q(VILLES[n][0], VILLES[n][1]); return E(x, y, 5, 5, '#C8371E', 1.6); }).join('');
  s += Object.entries(lettres).map(([n, t]) => { if (FLP[n]) { const [a, b, c, d] = FLP[n]; return mark(...q(a, b), t, ...q(c, d), 11); } if (MASSIFS[n]) { const P = LM[n]; return mark(...q(P[0], P[1]), t, ...q(P[2], P[3]), 11); } if (VILLES[n]) { const P = LV[n], v = q(VILLES[n][0], VILLES[n][1]); return mark(v[0] + P[0], v[1] + P[1], t, v[0], v[1], 11); } const P = lieux[n]; return mark(...q(P[0], P[1]), t, ...q(P[2], P[3]), 11); }).join('');
  return s + `<rect x="0.8" y="0.8" width="350.4" height="334.4" fill="none" stroke="${OUT}" stroke-width="1.6"/>` + droite;
}
const DENS = ['#FBF0C9', '#F7C978', '#E88A3E', '#B23A1E'];
const LM = { 'les Alpes': [7.75, 45.5, 6.7, 45.35], 'les Pyrénées': [0.5, 42.0, 0.6, 42.75], 'le Massif central': [1.1, 45.9, 2.4, 45.55], 'le Jura': [7.4, 46.6, 6.35, 46.75], 'les Vosges': [8.1, 48.6, 7.15, 48.55], 'la montagne corse': [8.0, 42.6, 8.95, 42.35] };
const LV = { Paris: [-22, -12], Lyon: [-22, -14], Marseille: [-20, 20], Lille: [22, -4], Toulouse: [-20, -14], Orléans: [-24, 4], Bordeaux: [-24, -4], Strasbourg: [18, 14], Nantes: [-22, 12] };
/** the legend of the four shades, at (x, y); noms: the four lines ('' = to be written) */
const legendeDens = (x, y, noms) => T(x, y, 'Habitants pour 1 km²', 16, OUT, 'start') + DENS.map((c, i) => R(x, y + 12 + i * 31, 38, 23, c, 3, 1.6) + (noms[i] ? N(x + 48, y + 29 + i * 31, noms[i], 14.5, OUT, 'start') : R(x + 48, y + 12 + i * 31, 176, 23, W1, 3, 1.4))).join('');
/** one overseas island or land on its own little card; o: name, lettre */
const OM = { Guadeloupe: 'guadeloupe', Martinique: 'martinique', Guyane: 'guyane', 'La Réunion': 'reunion', Mayotte: 'mayotte' };
function carton(x, y, s, n, { lettre = '', titre = true, pic = null, fond = LAND, montre = '' } = {}) {
  const g = geo().outremer[OM[n]];
  return `<g transform="translate(${x} ${y}) scale(${s})">` + R(0, 0, 100, 100, SEA, 4, 1.6) + (n === 'Guyane' ? R(0.8, 60, 98.4, 39.2, NEIGH, 0, 0) + F('M0.8,12 L20,16 L34,30 L34,99.2 L0.8,99.2 Z M66,30 L99.2,46 L99.2,99.2 L60,99.2 Z', NEIGH, 0) : '') + raw(g, fond, OUT, 1.5) + (pic ? pics(...pic) : '') + montre + '</g>' + (titre ? N(x + 50 * s, y + 100 * s + 15, titre === true ? n : titre, 14) : '') + (lettre ? mark(x + 14 * s, y + 14 * s, lettre, undefined, 0, 11) : '');
}

/* ---------------------------------------------------------------- the Roman world, frame 675 x 420 of the source, cut to 640 x 330 */
const KR = 11.3 * Math.cos(40 * Math.PI / 180), z = (lon, lat) => [(lon + 12) * KR, (59 - lat) * 11.3];
const EMPIRE = [[-3.3, 55.0], [-1.4, 55.0], [0.6, 53.6], [2.4, 52.6], [4.2, 52.2], [6.1, 51.8], [6.9, 50.9], [7.6, 50.35], [9.0, 50.1], [9.5, 49.0], [10.8, 49.0], [11.9, 48.85], [13.5, 48.6], [16.4, 48.2], [18.9, 47.8], [19.0, 46.8], [18.9, 45.9], [20.3, 45.2], [21.0, 46.3], [22.5, 47.3], [24.5, 47.4], [26.0, 46.3], [26.5, 45.5], [28.2, 45.4], [30.2, 45.2], [31, 43.5], [33, 42.8], [38, 41.8], [41.6, 41.9], [45, 41], [46.5, 39.5], [46, 37.5], [45, 35.5], [46, 33], [48.4, 30.6], [47.6, 30.2], [45, 31.2], [42, 33.6], [39.5, 34.2], [37.6, 31.6], [37.2, 29.2], [35, 27.6], [34.6, 24.4], [32.6, 23.6], [30.2, 24.6], [29.2, 27.2], [28, 29.4], [25, 30.6], [20.5, 30.2], [18, 29.8], [15, 30.4], [12, 31.4], [10.3, 32.6], [8.5, 33.7], [6, 34.3], [3, 35], [0, 34.6], [-2, 34.6], [-4, 34], [-6.8, 33.8], [-10, 34.5], [-12, 37], [-12, 44], [-7, 48.9], [-6.6, 50.2], [-5.6, 51.6], [-5.0, 52.6], [-5.0, 53.6], [-3.8, 54.6]];
const PROV = { 'l’Italie': [12.9, 43.3], 'la Gaule': [2.2, 46.9], 'l’Hispanie': [-4.2, 40.1], 'la Grèce': [21.8, 39.4], 'l’Égypte': [29.6, 28.6], 'l’Afrique': [8.6, 35.6], 'la Bretagne': [-1.4, 52.3] };
/** plein: the Empire in colour (false: a dashed edge to colour in) · lettres / noms: { province: letter } · mer / rome: letter or true (named) */
function empire({ plein = true, lettres = {}, noms = [], mer = true, rome = true, routes = false, points = [] } = {}) {
  const id = 'fr3e' + nom(plein, lettres, noms, mer, rome, routes, points), g = geo().rome, d = poly(EMPIRE, z) + ' Z', Y0 = 40;
  let s = `<clipPath id="${id}k"><rect x="0" y="40" width="545" height="340"/></clipPath><g clip-path="url(#${id}k)">` + R(0, 0, 545, 420, SEA, 0, 0) + raw(g, '#EFEADB', '#CFC7B4', 0.8) + `<clipPath id="${id}"><path d="${g}"/></clipPath>` + `<g clip-path="url(#${id})">${raw(d, plein ? '#E7A06A' : W1, '#B23A1E', plein ? 1.6 : 3.4, plein ? '' : ' stroke-dasharray="7 5"')}</g>` + raw(g, 'none', plein ? '#C98552' : '#CFC7B4', 0.8);
  if (routes) s += ROUTES.map((r) => L(poly(r, z), '#6B3A1E', 1.8, ' stroke-dasharray="5 3"')).join('');
  s += noms.map((n) => N(...z(...PROV[n]), n.replace(/^(la |l’)/, ''), 14.5)).join('') + Object.entries(lettres).filter(([n]) => PROV[n]).map(([n, t]) => mark(...z(...PROV[n]), t, undefined, 0, 12)).join('');
  const [mx, my] = z(18.5, 34.6), [rx, ry] = z(12.5, 41.9);
  if (mer === true) s += N(mx, my, 'mer Méditerranée', 14, '#1F5F88'); else if (mer) s += mark(mx, my, mer, undefined, 0, 12);
  s += rome === true ? E(rx, ry, 4.6, 4.6, '#B23A1E', 1.6) + N(rx - 8, ry + 14, 'Rome', 14.5, '#8E1F0C', 'end') : rome ? E(rx, ry, 4.6, 4.6, '#B23A1E', 1.6) + mark(rx - 30, ry + 24, rome, rx, ry, 12) : '';
  s += points.map(([lo, la, t, a = 'start', dx = 7, dy = 5]) => { const [x, y] = z(lo, la); return E(x, y, 3.6, 3.6, OUT, 0) + N(x + dx, y + dy, t, 13, OUT, a); }).join('');
  return `<g transform="translate(0 ${-Y0})">${s}</g></g>` + `<rect x="0.8" y="0.8" width="543.4" height="338.4" fill="none" stroke="${OUT}" stroke-width="1.6"/>`;
}
const ROUTES = [[[12.5, 41.9], [11.5, 43.5], [9.5, 44.6], [7.7, 43.8], [5.4, 43.4], [3.0, 43.2], [-0.2, 40], [-4, 37.6]], [[4.8, 45.8], [4.8, 43.9]], [[4.8, 45.8], [4.0, 49.2], [1.6, 50.7]], [[4.8, 45.8], [7.6, 50.4]], [[12.5, 41.9], [15.5, 41], [17.9, 40.6]], [[19.6, 41.3], [23, 40.7], [28.9, 41]], [[28.9, 41], [32.8, 39.9], [36.2, 36.3], [35.2, 32], [31.2, 30.1], [29.9, 31.2]], [[10.2, 36.8], [5, 36.5], [-1, 35.6]]];

/* ---------------------------------------------------------------- the royal lands: 987 · 1223 · 1328 */
const ROYAUME = [[3.6, 51.35], [4.1, 50.9], [3.6, 50.4], [4.3, 49.95], [5.0, 49.8], [5.2, 49.2], [5.5, 48.6], [5.8, 48.0], [5.4, 47.5], [5.2, 46.9], [4.85, 46.2], [4.8, 45.7], [4.7, 45.0], [4.75, 44.3], [4.7, 43.9], [4.5, 43.0], [3.3, 42.3], [1.7, 42.5], [0.7, 42.7], [-0.6, 42.8], [-1.75, 43.3], [-3, 44], [-6, 47.5], [-6, 49], [-2.2, 49.9], [0.8, 50.9], [2.4, 51.4]];
const DOM = {
  987: [[[2.1, 49.05], [2.4, 49.4], [2.75, 49.5], [3.1, 49.45], [2.85, 49.2], [2.65, 48.85], [2.5, 48.5], [2.45, 48.1], [2.5, 47.85], [2.1, 47.65], [1.7, 47.8], [1.85, 48.15], [2.0, 48.5], [1.95, 48.8]]],
  1223: [[[-2.2, 49.95], [-1.55, 48.6], [-1.0, 48.3], [-1.1, 47.9], [-1.25, 47.35], [-1.0, 47.05], [-0.3, 47.0], [0.2, 46.95], [0.9, 46.8], [1.6, 46.85], [2.3, 46.7], [2.75, 47.1], [2.9, 47.6], [2.9, 48.1], [3.0, 48.5], [2.95, 48.9], [3.4, 49.2], [3.6, 49.6], [3.3, 50.1], [2.9, 50.6], [2.2, 50.85], [1.3, 50.8], [0.6, 50.3]], [[2.6, 46.2], [3.3, 46.2], [3.6, 45.8], [3.4, 45.4], [2.8, 45.4], [2.6, 45.8]]],
  1328: [[[-2.2, 49.95], [-1.55, 48.6], [-1.0, 48.3], [-1.1, 47.9], [-1.25, 47.35], [-1.0, 47.05], [-2.6, 46.8], [-1.6, 45.8], [-0.7, 45.75], [0.1, 45.9], [0.9, 46.1], [1.7, 46.3], [2.4, 46.5], [2.75, 47.1], [2.9, 47.6], [3.4, 47.9], [4.0, 47.95], [4.7, 47.9], [5.4, 48.1], [5.5, 48.6], [5.2, 49.2], [5.0, 49.8], [4.3, 49.95], [3.6, 49.95], [2.9, 50.1], [2.0, 50.2], [1.2, 50.3], [0.4, 50.2]],
    [[2.5, 46.2], [3.4, 46.15], [4.0, 45.95], [4.8, 45.95], [4.8, 45.6], [4.2, 45.5], [3.7, 45.2], [4.0, 44.9], [4.75, 44.6], [4.7, 43.9], [4.6, 43.0], [3.2, 42.4], [2.3, 42.7], [1.7, 42.95], [1.0, 43.2], [0.7, 43.6], [1.0, 44.2], [1.4, 44.7], [1.9, 44.9], [2.4, 45.2], [2.5, 45.7]]] };
/** year: 987 | 1223 | 1328 · plein: the royal lands are coloured (false: a dashed edge) · villes: names · titre: true = the year is written, '' = a box */
function domaine(x, y, s, year, { plein = true, villes = [], titre = true, lettre = '' } = {}) {
  const g = geo(), id = 'fr3r' + nom(x, y, s, year, plein, villes, titre, lettre);
  return `<g transform="translate(${x} ${y}) scale(${s})">` + R(0, 0, 352, 336, SEA, 0, 0) + `<clipPath id="${id}k"><rect x="0" y="0" width="352" height="336"/></clipPath><g clip-path="url(#${id}k)">` + raw(g.autour, '#EFEBE2', '#CFC8B8', 1) + '</g>' + `<clipPath id="${id}"><path d="${g.france} ${g.autour}"/></clipPath>` + raw(g.france, '#EFEBE2', '#A79F8C', 1.2) +
    `<g clip-path="url(#${id})">${raw(poly(ROYAUME) + ' Z', '#F6E3A8', '#8A6A1E', 3)}${DOM[year].map((p) => raw(poly(p) + ' Z', plein ? '#3D63B8' : W1, '#24407F', plein ? 1.6 : 4, plein ? '' : ' stroke-dasharray="8 6"')).join('')}</g>` + raw(g.france, 'none', '#6B6353', 1.4) +
    villes.map((n) => { const [a, b, an, dx, dy] = VILLES[n], [vx, vy] = q(a, b); return E(vx, vy, 5, 5, '#C8371E', 1.6) + `<g transform="translate(${f1(vx + dx)} ${f1(vy + dy)}) scale(${f1(1 / s)})">${N(0, 0, n, 14, OUT, an)}</g>`; }).join('') + `<rect x="0.8" y="0.8" width="350.4" height="334.4" fill="none" stroke="${OUT}" stroke-width="2"/></g>` +
    (titre === true ? T(x + 176 * s, y + 336 * s + 19, year, 18) : titre ? T(x + 176 * s, y + 336 * s + 19, titre, 18) : titre === null ? '' : R(x + 176 * s - 40, y + 336 * s + 4, 80, 26, W1, 4, 1.8)) + (lettre ? mark(x + 20, y + 20, lettre, undefined, 0, 13) : '');
}
/** the window on the two islands of the Antilles, laid on the planisphere (px = its height): the letters of at stand here */
function antilles(px, at) {
  const w = Math.min(675, Math.max(480, Math.floor(px * 2000 / 875.42))), u = 2000 / w, isl = (k, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${raw(geo().outremer[k], '#E7A06A', OUT, 2.4)}</g>`;
  const cx = 0.128 * w, cy = px * 0.5, r = 43, tx = 0.3 * w, ty = px * 0.44;
  return `<g data-w3-antilles="" transform="scale(${u})">` + L(`M${tx},${ty} L${cx + 12},${cy - r + 2} M${tx},${ty} L${cx + 14},${cy + r - 2}`, OUT, 1.4) + E(tx, ty, 3.4, 3.4, '#C8371E', 1) + E(cx, cy, r, r, SEA, 2.2) + isl('guadeloupe', cx - 23, cy - 38, 0.4) + isl('martinique', cx - 8, cy + 2, 0.34) + (at.Guadeloupe ? mark(cx - 26, cy - 14, at.Guadeloupe, undefined, 0, 10) : '') + (at.Martinique ? mark(cx - 14, cy + 22, at.Martinique, undefined, 0, 10) : '') + '</g>';
}
module.exports = { antilles, T, N, france, carton, legendeDens, DENS, empire, domaine, PROV, MASSIFS, VILLES, FL, pics, q, z, OM, mark, raw };
