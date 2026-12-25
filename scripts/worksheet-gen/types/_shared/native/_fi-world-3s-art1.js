/**
 * _fi-world-3s-art1.js: the maps: the 19 maakunta, cities and waters, the five nature regions, the Nordic and Baltic countries, Europe,
 * a hiking map. Marks are letters or numbers in a round badge. Pure functions.
 */
'use strict';
const A = require('./_fi-world-3s-art.js'), GEO = require('../../../data/sach/fi-world-3s-geo.js');
const { R, E, L, F, G, TX, OUT, mark, big } = A, S = GEO.suomi, SEA = '#CDE6F2', LAND = '#E6E2D8', LAKE = '#7FBEDC';
const P = (d, fill, w = 1, st = '#5B5344') => `<path d="${d}" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/>`;
const pohja = () => R(0, 0, S.vb[0], S.vb[1], SEA, 0, 0) + Object.values(S.nap).map((d) => P(d, LAND, 0.8, '#BDB5A3')).join('');
const vesi = (k = 1) => `<path d="${S.jarvet}" fill="${LAKE}" stroke="none"/>` + (k ? ['Kemijoki', 'Oulujoki', 'Kymijoki'].map((j) => `<path d="${S.joet[j]}" fill="none" stroke="${LAKE}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`).join('') : '');
const nord = (x, y) => F(`M${x},${y} l7,18 l-7,-4 l-7,4 Z`, '#B5482F', 1.4) + TX(x, y + 32, 'P', 14);
/* the maakunta in five colours; no two neighbours share one */
const V = ['#F6D58A', '#CBD9B0', '#F2B79A', '#B9C6E8', '#E3C7E4'];
const MV = { Uusimaa: 0, 'Varsinais-Suomi': 1, Satakunta: 0, 'Kanta-Häme': 2, Pirkanmaa: 3, 'Päijät-Häme': 1, Kymenlaakso: 3, 'Etelä-Karjala': 0, 'Etelä-Savo': 2, 'Pohjois-Savo': 1, 'Pohjois-Karjala': 3, 'Keski-Suomi': 0, 'Etelä-Pohjanmaa': 1, Pohjanmaa: 2, 'Keski-Pohjanmaa': 3, 'Pohjois-Pohjanmaa': 2, Kainuu: 0, Lappi: 1, Ahvenanmaa: 3 };
/** where a mark stands: the middle of the region, a little moved where the regions are narrow */
const SIJA = { Ahvenanmaa: [22, 497], Uusimaa: [160, 512], 'Varsinais-Suomi': [90, 504], 'Kanta-Häme': [148, 480], 'Päijät-Häme': [172, 466], Kymenlaakso: [205, 494], 'Etelä-Karjala': [238, 474], Pohjanmaa: [80, 378] };
const paikka = (n) => SIJA[n] || S.cen[n];
big.maakunnat = { vb: S.vb, nimet: Object.keys(MV), fn: (at = {}, r = 9.5) => pohja() + Object.entries(S.maa).map(([n, d]) => P(d, V[MV[n]], 1.1)).join('') + Object.entries(at).map(([n, l]) => mark(...paikka(n), l, undefined, undefined, r)).join('') + nord(22, 24) };
/** waters and cities: at.vesi letters, at.kaup numbers; Halti is a small triangle */
const VAT = { Saimaa: [262, 440, 250, 462], Päijänne: [196, 420, 168, 456], Inarijärvi: [262, 52, 222, 66], Kemijoki: [128, 150, 158, 176], Oulujoki: [222, 262, 188, 284], Kymijoki: [232, 520, 202, 506], Itämeri: [30, 440], Halti: [64, 34, 92, 48] };
const KAT = { Helsinki: [152, 548], Espoo: [118, 542], Vantaa: [196, 536], Turku: [60, 528], Tampere: [96, 446], Oulu: [140, 268] };
/** Helsinki, Espoo and Vantaa lie closer than a letter is wide: an enlarged map of that corner beside the big one */
const LAHI = { Helsinki: [15, 13], Espoo: [-13, 13], Vantaa: [14, -11] }, SU = [140, 520.5, 21, 17], SX = 3, SY = 196, SK = 4.75;
/** the rings of a path (M and L only) cut to the box of the enlarged map and drawn at its size: nothing lies outside the frame */
const leikattu = (d) => d.split('M').slice(1).map((r) => { let q = r.replace('Z', '').split('L').map((x) => x.split(',').map(Number));
  for (const [i, v, s] of [[0, SU[0], 1], [0, SU[0] + SU[2], -1], [1, SU[1], 1], [1, SU[1] + SU[3], -1]]) { const on = (z) => (z[i] - v) * s >= 0, out = []; q.forEach((b, k) => { const c = q[(k + q.length - 1) % q.length]; if (on(b) !== on(c)) { const u = (v - c[i]) / (b[i] - c[i]); out.push([c[0] + (b[0] - c[0]) * u, c[1] + (b[1] - c[1]) * u]); } if (on(b)) out.push(b); }); q = out; if (!q.length) return ''; }
  return 'M' + q.map(([x, y]) => `${(SX + (x - SU[0]) * SK).toFixed(1)},${(SY + (y - SU[1]) * SK).toFixed(1)}`).join('L') + 'Z'; }).join('');
const suurennos = (kaup) => R(SU[0], SU[1], SU[2], SU[3], 'none', 0, 1.6).replace(/stroke="[^"]*"/, 'stroke="#D2493A"') + R(SX, SY, SU[2] * SK, SU[3] * SK, SEA, 0, 0) + P(leikattu(Object.values(S.maa).join('')), '#FBF3D9', 0.7, '#D9CDB0') + `<path d="${leikattu(S.jarvet)}" fill="${LAKE}"/>`
  + R(SX, SY, SU[2] * SK, SU[3] * SK, 'none', 0, 2).replace(/stroke="[^"]*"/, 'stroke="#D2493A"') + TX(SX + SU[2] * SK / 2, SY + SU[3] * SK + 14, 'suurennos', 13)
  + Object.keys(LAHI).map((n) => { const x = SX + (S.pt[n][0] - SU[0]) * SK, y = SY + (S.pt[n][1] - SU[1]) * SK; return E(x, y, 3.8, 3.8, '#B5482F', 1.2) + (kaup[n] ? mark(x + LAHI[n][0], y + LAHI[n][1], kaup[n], undefined, undefined, 9) : ''); }).join('');
big.vedet = { vb: S.vb, vedet: Object.keys(VAT), kaupungit: Object.keys(KAT), fn: ({ vesi: w = {}, kaup = {} } = {}) => pohja() + P(Object.values(S.maa).join(''), '#FBF3D9', 0.5, '#D9CDB0') + vesi() + F(`M${S.pt.Halti[0]},${S.pt.Halti[1] - 7} l7,12 h-14 Z`, '#8A6B4A', 1.2) + Object.keys(KAT).map((k) => E(S.pt[k][0], S.pt[k][1], 3.4, 3.4, '#B5482F', 1.2)).join('')
  + Object.entries(w).map(([n, l]) => mark(VAT[n][0], VAT[n][1], l, VAT[n][2], VAT[n][3], 10)).join('') + Object.entries(kaup).filter(([n]) => !LAHI[n]).map(([n, l]) => mark(KAT[n][0], KAT[n][1], l, S.pt[n][0], S.pt[n][1], 9)).join('') + (Object.keys(kaup).some((n) => LAHI[n]) ? suurennos(kaup) : '') + nord(22, 24) };
/** five regions of nature, drawn along the borders of the maakunta */
const AL = { Lappi: ['Lappi'], 'Vaara-Suomi': ['Kainuu', 'Pohjois-Karjala'], 'Järvi-Suomi': ['Pohjois-Savo', 'Etelä-Savo', 'Keski-Suomi', 'Pirkanmaa', 'Päijät-Häme', 'Etelä-Karjala', 'Kanta-Häme'], Pohjanmaa: ['Pohjanmaa', 'Etelä-Pohjanmaa', 'Keski-Pohjanmaa', 'Pohjois-Pohjanmaa'], 'rannikko ja saaristo': ['Uusimaa', 'Varsinais-Suomi', 'Satakunta', 'Kymenlaakso', 'Ahvenanmaa'] };
const AV = { Lappi: '#E3C7E4', 'Vaara-Suomi': '#A9CF9A', 'Järvi-Suomi': '#BFDDEE', Pohjanmaa: '#F6D58A', 'rannikko ja saaristo': '#F2B79A' }, AP = { Lappi: [172, 150], 'Vaara-Suomi': [240, 306], 'Järvi-Suomi': [176, 420], Pohjanmaa: [118, 348], 'rannikko ja saaristo': [96, 508] };
big.alueet = { vb: S.vb, nimet: Object.keys(AL), fn: (at = {}) => pohja() + Object.entries(AL).map(([a, L0]) => L0.map((n) => P(S.maa[n], AV[a], 0.9, AV[a])).join('')).join('') + `<path d="${S.jarvet}" fill="${LAKE}"/>` + Object.entries(at).map(([n, l]) => mark(...AP[n], l, undefined, undefined, 13)).join('') + nord(22, 24) };
/** the bare map with points for tafereel(): the lakes only */
big.suomi = { vb: S.vb, fn: () => pohja() + P(Object.values(S.maa).join(''), '#F3EBD0', 0.5, '#E2D8BC') + vesi(0) + nord(22, 24) };
/** cities by size for "Missä suomalaiset asuvat" */
const KT = { Helsinki: [168, 546, 9], Tampere: [92, 446, 6], Turku: [60, 528, 6], Oulu: [138, 268, 6], Jyväskylä: [206, 408, 5], Kuopio: [250, 372, 5] };
big.kaupungit = { vb: S.vb, nimet: Object.keys(KT), fn: (at = {}) => pohja() + P(Object.values(S.maa).join(''), '#FBF3D9', 0.5, '#D9CDB0') + vesi(0) + Object.entries(KT).map(([k, [, , r]]) => E(S.pt[k][0], S.pt[k][1], r, r, '#D9483F', 1.4)).join('') + Object.entries(at).map(([n, l]) => mark(KT[n][0], KT[n][1], l, S.pt[n][0], S.pt[n][1], 10)).join('') + nord(22, 24) };
/* countries */
const PM = { Suomi: 'FIN', Ruotsi: 'SWE', Norja: 'NOR', Tanska: 'DNK', Viro: 'EST', Latvia: 'LVA', Liettua: 'LTU', Venäjä: 'RUS', Saksa: 'DEU', Ranska: 'FRA', Espanja: 'ESP', Italia: 'ITA', Puola: 'POL', Kreikka: 'GRC', 'Iso-Britannia': 'GBR', Islanti: 'ISL' };
const CV = { SWE: '#F6D58A', NOR: '#CBD9B0', DNK: '#F2B79A', EST: '#B9C6E8', LVA: '#F2B79A', LTU: '#CBD9B0', RUS: '#E3D3BC', DEU: '#CBD9B0', FRA: '#B9C6E8', ESP: '#F6D58A', ITA: '#A9D3A0', POL: '#F2B79A', GRC: '#B9C6E8', GBR: '#F2B79A', ISL: '#CBD9B0', FIN: '#D9483F' };
const maat = (w, only) => R(0, 0, w.vb[0], w.vb[1], SEA, 0, 0) + Object.entries(w.maat).map(([k, d]) => P(d, k === 'ALD' ? '#D9483F' : !only || only.includes(k) ? CV[k] || LAND : LAND, 0.9)).join('');
const PK = { Tukholma: [208, 312], Oslo: [66, 288], Kööpenhamina: [74, 440], Tallinna: [258, 326], Riika: [252, 382], Vilna: [312, 442], Helsinki: [298, 292] };
big.pohjola = { vb: GEO.pohjola.vb, fn: (at = {}, caps = false) => { const w = GEO.pohjola; return maat(w) + (caps ? Object.keys(PK).map((c) => R(w.cap[c][0] - 3.4, w.cap[c][1] - 3.4, 6.8, 6.8, '#33302B', 0, 0)).join('') : '') + Object.entries(at).map(([n, l]) => { const p = PM[n] === 'RUS' ? [349, 332] : PM[n] === 'NOR' ? [78, 232] : w.at[PM[n]]; return mark(p[0], p[1], l, undefined, undefined, 12); }).join(''); } };
big.eurooppa = { vb: GEO.eurooppa.vb, fn: (at = {}) => { const w = GEO.eurooppa; return maat(w, Object.keys(at).map((n) => PM[n]).concat('FIN')) + Object.entries(at).map(([n, l]) => mark(w.at[PM[n]][0], w.at[PM[n]][1], l, undefined, undefined, 11)).join(''); } };
/* the hiking map: the paths of the Norwegian one with Finnish places */
const RN = { Startpunktet: 'Lähtöpaikka', Tjernet: 'Lampi', Utsikten: 'Näkötorni', Seterhytta: 'Laavu', Fjellhytta: 'Autiotupa' }, T0 = A.no3.big.turkart, RB = Object.fromEntries(Object.entries(RN).map(([a, b]) => [b, a]));
big.retkikartta = { vb: T0.vb, paikat: Object.values(RN), km: (r) => T0.km(r.map((n) => RB[n])), fn: () => Object.entries(RN).reduce((s, [a, b]) => { if (!s.includes('>' + a + '<')) throw new Error('fi-world-3s: the hiking map has no ' + a); return s.split('>' + a + '<').join('>' + b + '<'); }, T0.fn()).replace(/>N</, '>P<') };
/** north is up: the four directions with letters */
big.ilmansuunnat = { vb: [200, 200], fn: (at = {}) => A.nl.big.windroos({ 'het noorden': at.pohjoinen, 'het oosten': at['itä'], 'het zuiden': at['etelä'], 'het westen': at['länsi'] }) };
