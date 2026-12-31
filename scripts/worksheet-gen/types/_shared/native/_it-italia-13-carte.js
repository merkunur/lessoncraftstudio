/**
 * _it-italia-13-carte.js: the maps of batch it-italia-13 (2026-12-31). Regions and coast: Istat, administrative borders at 1 January 2026
 * (CC BY 4.0); other countries, rivers, lakes: Natural Earth 1:10m; Mercator, so north is always up. Europe: data/sach/fi-world-3s-geo.js.
 * carta(o) -> { vb: [w, h], svg }: o.view = [lon west, lat south, lon east, lat north], o.w = width of the drawing in its own units.
 */
'use strict';
const G0 = require('../../../data/sach/it-italia-13-geo.js');
const OUT = '#33302B', MARE = '#BFE0F2', ESTERO = '#EAE5D9', TERRA = '#CFE3B4';
const merc = (b) => Math.log(Math.tan(Math.PI / 4 + b * Math.PI / 360)) * 180 / Math.PI, f1 = (x) => Math.round(x * 10) / 10;
const LG = { Maggiore: 'Como@8.65', Como: 'Como@9.26', Garda: 'Garda@10.67', Trasimeno: 'Trasimeno@12.12', Bolsena: 'Bolsena@11.94' };
/** towns and places: lon, lat */
const POSTI = { Aosta: [7.32, 45.74], Torino: [7.69, 45.07], Genova: [8.93, 44.41], Milano: [9.19, 45.46], Trento: [11.12, 46.07], Venezia: [12.33, 45.44], Trieste: [13.77, 45.65], Bologna: [11.34, 44.49], Firenze: [11.26, 43.77], Perugia: [12.39, 43.11], Ancona: [13.52, 43.62], Roma: [12.5, 41.9], 'L’Aquila': [13.4, 42.35], Campobasso: [14.66, 41.56], Napoli: [14.27, 40.85], Bari: [16.87, 41.12], Potenza: [15.81, 40.64], Catanzaro: [16.59, 38.91], Palermo: [13.36, 38.12], Cagliari: [9.12, 39.22],
  Verona: [10.99, 45.44], Piacenza: [9.69, 45.05], Cremona: [10.02, 45.13], Ferrara: [11.62, 44.84], Monviso: [7.09, 44.67], Delta: [12.45, 44.97], Taranto: [17.24, 40.46], Agrigento: [13.58, 37.31], Bardonecchia: [6.7, 45.08], Parma: [10.33, 44.8], 'Reggio Emilia': [10.63, 44.7], Sassuolo: [10.78, 44.54], Matera: [16.6, 40.67], Pompei: [14.49, 40.75], 'Castel del Monte': [16.27, 41.08], Dolomiti: [11.95, 46.5], 'Monte Bianco': [6.87, 45.83], Cervino: [7.66, 45.98], 'Monte Rosa': [7.87, 45.94], 'Gran Sasso': [13.57, 42.47], Etna: [15.0, 37.75], Vesuvio: [14.43, 40.82], Marsala: [12.44, 37.8], Quarto: [8.99, 44.39], Teano: [14.07, 41.25], Elba: [10.25, 42.77], 'San Marino': [12.45, 43.94], Vaticano: [12.453, 41.903], Parigi: [2.35, 48.86], Berna: [7.45, 46.95], Vienna: [16.37, 48.21], Lubiana: [14.51, 46.05], Bassano: [11.73, 45.77] };
const ALPI = [[7.6, 44.2], [7.0, 44.55], [6.95, 45.05], [7.0, 45.5], [7.35, 45.85], [7.95, 46.0], [8.35, 46.25], [9.2, 46.3], [9.85, 46.3], [10.4, 46.45], [10.9, 46.7], [11.5, 46.85], [11.9, 46.4], [12.4, 46.6], [13.1, 46.45], [10.6, 46.1], [11.2, 46.35], [12.1, 46.15]];
const APPENNINI = [[8.5, 44.35], [9.2, 44.5], [9.8, 44.4], [10.4, 44.2], [11.0, 44.1], [11.6, 43.95], [12.1, 43.7], [12.5, 43.3], [12.95, 42.95], [13.3, 42.65], [13.6, 42.35], [13.75, 41.9], [14.1, 41.65], [14.6, 41.4], [15.1, 41.0], [15.4, 40.6], [15.75, 40.3], [16.05, 39.95], [16.3, 39.5], [16.45, 39.1], [16.3, 38.6], [15.95, 38.15]];
const PADANA = [[7.55, 44.6], [7.6, 45.2], [8.3, 45.6], [9.3, 45.65], [10.3, 45.5], [11.4, 45.55], [12.3, 45.85], [13.2, 46.0], [13.45, 45.8], [12.6, 45.55], [12.3, 45.2], [12.35, 44.7], [12.3, 44.25], [11.6, 44.35], [10.6, 44.6], [9.7, 44.9], [8.9, 44.85], [8.2, 44.95]];
const T = (x, y, s, z = 13, c = OUT, an = 'middle', o = {}) => `<text data-it="1" x="${f1(x)}" y="${f1(y)}" text-anchor="${an}" font-family="'Nunito',sans-serif" font-weight="800" font-size="${z}" fill="${c}"${o.i ? ' font-style="italic"' : ''}${o.rot ? ` transform="rotate(${o.rot} ${f1(x)} ${f1(y)})"` : ''} stroke="${o.halo || '#FFFFFF'}" stroke-width="${o.halo === 'none' ? 0 : 3}" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
const box = (x, y, w, h, o = {}) => `<rect x="${f1(x - w / 2)}" y="${f1(y - h / 2)}" width="${w}" height="${h}" rx="4" fill="${o.fill || '#FFFFFF'}" stroke="${o.c || OUT}" stroke-width="1.8"/>`;
const STELLA = (x, y, q, fill = '#FFFFFF', w = 1.8) => `<path d="M${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? q * 0.42 : q; return f1(x + d * Math.cos(a)) + ',' + f1(y + d * Math.sin(a)); }).join(' L')} Z" fill="${fill}" stroke="${OUT}" stroke-width="${w}" stroke-linejoin="round"/>`;
function carta(o) {
  const [l0, b0, l1, b1] = o.view, w = o.w || 660, X0 = (l0 - G0.l0) * G0.k, Y0 = (G0.m1 - merc(b1)) * G0.k, S = w / ((l1 - l0) * G0.k), h = Math.round((merc(b1) - merc(b0)) * G0.k * S), sw = (x) => f1(x / S * 100) / 100;
  const xy = (p) => { const [a, b] = typeof p === 'string' ? POSTI[p] : p; return [f1(((a - G0.l0) * G0.k - X0) * S), f1(((G0.m1 - merc(b)) * G0.k - Y0) * S)]; };
  let g = `<rect width="${w}" height="${h}" fill="${o.mare || MARE}"/><g transform="scale(${f1(S * 1000) / 1000}) translate(${f1(-X0)} ${f1(-Y0)})" stroke-linejoin="round">`;
  if (o.estero !== null) for (const [k, d] of Object.entries(G0.vicini)) g += `<path d="${d}" fill="${(o.paesi && o.paesi[k]) || o.estero || ESTERO}" stroke="#A8A08F" stroke-width="${sw(0.8)}"/>`;
  for (const [k, d] of Object.entries(G0.reg)) g += `<path d="${d}" fill="${(o.reg && o.reg[k]) || o.italia || TERRA}"/>`;
  if (o.padana) { const P = PADANA.map((q) => [((q[0] - G0.l0) * G0.k), (G0.m1 - merc(q[1])) * G0.k]), n = P.length, mid = (a, b) => `${f1((a[0] + b[0]) / 2)},${f1((a[1] + b[1]) / 2)}`; g += `<path d="M${mid(P[n - 1], P[0])} ${P.map((q, i) => `Q${f1(q[0])},${f1(q[1])} ${mid(q, P[(i + 1) % n])}`).join(' ')} Z" fill="${o.padana}"/>`; }
  if (o.bordi) g += `<path d="${G0.dentro}" fill="none" stroke="${o.bordi === true ? '#6B665C' : o.bordi}" stroke-width="${sw(o.bordoW || 1)}"/>`;
  g += `<path d="${G0.costa}" fill="none" stroke="${OUT}" stroke-width="${sw(o.costaW || 1.3)}"/>`;
  /* San Marino is another State: never the colour of the sea or of Italy (rule 81) */
  if (o.estero !== null) g += `<path d="${G0.sanmarino}" fill="${o.stati ? '#D9534F' : o.estero || ESTERO}" stroke="${OUT}" stroke-width="${sw(0.8)}"/>`;
  for (const k of o.fiumi || []) g += `<path d="${G0.fiumi[k]}" fill="none" stroke="#1F6FB5" stroke-width="${sw((o.fiumeW && o.fiumeW[k]) || 1.8)}" stroke-linecap="round"/>`;
  for (const k of o.laghi || []) g += `<path d="${G0.laghi[LG[k]]}" fill="#1F6FB5" stroke="#1F6FB5" stroke-width="${sw(0.8)}"/>`;
  g += '</g>';
  const mon = (P, c, z) => P.map(xy).sort((a, b) => a[1] - b[1]).map(([x, y]) => `<path d="M${f1(x - z)},${f1(y + z * 0.7)} L${x},${f1(y - z * 0.8)} L${f1(x + z)},${f1(y + z * 0.7)} Z" fill="${c}" stroke="${OUT}" stroke-width="1"/><path d="M${f1(x - z * 0.32)},${f1(y - z * 0.3)} L${x},${f1(y - z * 0.8)} L${f1(x + z * 0.32)},${f1(y - z * 0.3)} Z" fill="#FFFFFF"/>`).join('');
  if (o.alpi) g += mon(ALPI, o.alpi === true ? '#B98A5A' : o.alpi, o.monteZ || 9); if (o.appennini) g += mon(APPENNINI, o.appennini === true ? '#C9A36A' : o.appennini, (o.monteZ || 9) * 0.8);
  if (o.vaticano) { const [x, y] = xy('Vaticano'); g += `<rect x="${f1(x - 3)}" y="${f1(y - 3)}" width="6" height="6" fill="#F4C542" stroke="${OUT}" stroke-width="1"/>`; }
  for (const s of o.scritte || []) { const [x, y] = xy(s.at); g += T(x + (s.dx || 0), y + (s.dy || 0), s.t, s.z || 14, s.c || '#1F5F9A', s.an || 'middle', { i: s.i !== false, rot: s.rot, halo: s.halo || (s.c ? undefined : MARE) }); }
  for (const p of o.punti || []) { const [x, y] = xy(p.at || p.t), q = p.cap ? Math.max(3, Math.min(p.q || 5, 0.11 * w / (l1 - l0))) : p.q || 3.6, z = p.z || 13, d = { r: [q + 4, z * 0.35, 'start'], l: [-q - 4, z * 0.35, 'end'], t: [0, -q - 4, 'middle'], b: [0, q + z * 0.95, 'middle'] }[p.p || 'r'];
    g += (p.cap ? `<rect${(p.at || p.t) === 'Roma' ? ` data-roma="${Math.round(q * (l1 - l0) / w * 1000) / 1000}"` : ''} x="${f1(x - q)}" y="${f1(y - q)}" width="${2 * q}" height="${2 * q}" fill="#D9342F" stroke="${OUT}" stroke-width="1.4"/>` : `<circle cx="${x}" cy="${y}" r="${q}" fill="${p.c || '#D9342F'}" stroke="${OUT}" stroke-width="1.4"/>`) + (p.t && p.t !== ' ' ? T(x + d[0] + (p.dx || 0), y + d[1] + (p.dy || 0), p.n || p.t, z, OUT, d[2]) : ''); }
  /* the square of Rome stays clear of the coast: half its side is at most 0.11 degrees */
  /* white boxes (or circles with a number or a letter) beside a place, with a line to it */
  for (const c of o.caselle || []) { const [x, y] = xy(c.at), bx = x + (c.dx || 0), by = y + (c.dy || 0), bw = c.w || 24, bh = c.h || 24; if (c.dx || c.dy) g += `<path d="M${f1(bx)},${f1(by)} L${x},${y}" stroke="#FFFFFF" stroke-width="4"/><path d="M${f1(bx)},${f1(by)} L${x},${y}" stroke="#D35427" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3" fill="#D35427"/>`; g += c.tondo ? `<circle cx="${f1(bx)}" cy="${f1(by)}" r="${c.r || 11.5}" fill="${c.fill || '#FFFFFF'}" stroke="${OUT}" stroke-width="1.8"/>` + T(bx, by + 5.4, c.t || '', 15.5, OUT, 'middle', { halo: 'none' }) : box(bx, by, bw, bh, c) + (c.t ? T(bx - bw / 2 - 13, by + 5, c.t, 15) : ''); }
  if (o.rosa) { const [x, y, q = 24] = o.rosa; g += rosa(x, y, q, o.rosaT); }
  if (o.extra) g += o.extra(xy, T);
  g += `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="9" fill="none" stroke="#7C97A8" stroke-width="2"/>`;
  return { vb: [w, h], svg: g, xy };
}
/** the needle of a map: north up; the other letters only when asked */
const rosa = (x, y, q = 24, t = ['N', 'E', 'S', 'O']) => `<circle cx="${x}" cy="${y}" r="${q}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6"/><path d="M${x},${y - q * 0.72} L${x + q * 0.2},${y} L${x},${y + q * 0.72} L${x - q * 0.2},${y} Z" fill="#C9D3DB" stroke="${OUT}" stroke-width="1"/><path d="M${x},${y - q * 0.72} L${x + q * 0.2},${y} L${x - q * 0.2},${y} Z" fill="#D9342F" stroke="${OUT}" stroke-width="1"/>` + t.map((s, i) => (s ? T(x + [0, 1, 0, -1][i] * q * 1.36, y + [-1, 0, 1, 0][i] * q * 1.36 + 5, s, 14) : '')).join('');
const ITALIA = [5.9, 35.3, 19.2, 47.4];
/* ---------------------------------------------------------------- Europe */
const EU = require('../../../data/sach/fi-world-3s-geo.js').eurooppa;
/** o: view [x, y, w, h] in the frame 380 x 440; col { ITA: colour }, lab [[iso or x, text, dx, dy, size]] ; k = scale */
function europa(o) {
  const [x0, y0, vw, vh] = o.view, k = (o.w || 660) / vw, w = o.w || 660, h = Math.round(vh * k); let g = `<rect width="${w}" height="${h}" fill="${o.mare || MARE}"/><g transform="scale(${f1(k * 1000) / 1000}) translate(${-x0} ${-y0})">`;
  for (const [c, d] of Object.entries(EU.maat)) g += `<path d="${d}" fill="${(o.col && o.col[c]) || o.base || ESTERO}" stroke="#7D776A" stroke-width="${f1(100 / k) / 100}"/>`; g += '</g>';
  const xy = ([a, b]) => [(a - x0) * k, (b - y0) * k];
  for (const [at, s, dx = 0, dy = 0, z = 12.5] of o.lab || []) { const [x, y] = xy(at); g += T(x + dx, y + dy, s, z); }
  for (const c of o.caselle || []) { const [x, y] = xy(c.at), bx = x + (c.dx || 0), by = y + (c.dy || 0); if (c.dx || c.dy) g += `<path d="M${f1(bx)},${f1(by)} L${f1(x)},${f1(y)}" stroke="#FFFFFF" stroke-width="4"/><path d="M${f1(bx)},${f1(by)} L${f1(x)},${f1(y)}" stroke="#D35427" stroke-width="2"/><circle cx="${f1(x)}" cy="${f1(y)}" r="3" fill="#D35427"/>`; g += `<circle cx="${f1(bx)}" cy="${f1(by)}" r="12" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.8"/>` + T(bx, by + 5.4, c.t || '', 15.5, OUT, 'middle', { halo: 'none' }); }
  if (o.extra) g += o.extra(xy, T);
  return { vb: [w, h], svg: g + `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="9" fill="none" stroke="#7C97A8" stroke-width="2"/>`, xy };
}
module.exports = { carta, europa, EU, ITALIA, POSTI, REG: Object.keys(G0.reg), CEN: Object.fromEntries(Object.entries(G0.cen).map(([k, [x, y]]) => [k, [x / G0.k + G0.l0, (Math.atan(Math.exp((G0.m1 - y / G0.k) * Math.PI / 180)) - Math.PI / 4) * 360 / Math.PI]])), T, box, rosa, STELLA, MARE, TERRA, ESTERO };
