/**
 * _da-world-3n-art2.js: maps of Denmark for batch da-world-3n, from data/sach/da-world-3n-geo.js (Natural Earth, public domain):
 * landskaber (six landscapes), byer (towns), regioner (the four regions from 1 January 2027).
 */
'use strict';
const D = require('./_da-world-3n-art.js'), GEO = require('../../../data/sach/da-world-3n-geo.js');
const { R, E, L, F, TX, OUT, mark, big } = D;
const [VW, VH] = GEO.vb, HAV = '#D8ECF6', LAND = '#F4EFD9', NABO = '#E3E0D8', KANT = '#6F6A5E';
const P = (d, fill, w = 1.1, st = KANT) => `<path d="${d}" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/>`;
const nord = (x, y) => L(`M${x},${y + 22} V${y - 8}`, OUT, 2.4) + F(`M${x},${y - 18} L${x - 7},${y - 4} H${x + 7} Z`, OUT, 0) + TX(x, y + 38, 'N', 15);
const bund = () => R(0, 0, VW, VH, HAV, 8, 0) + P(GEO.de + GEO.se, NABO, 0.8, '#B8B3A6');
const km = () => { const w = 50 / GEO.kmPx; return L(`M${VW - 24 - w},${VH - 14} H${VW - 24} M${VW - 24 - w},${VH - 19} v10 M${VW - 24},${VH - 19} v10`, OUT, 1.8) + TX(VW - 24 - w / 2, VH - 20, '50 km', 12); };
const kart = () => bund() + P(GEO.land, LAND);
/* the letter beside the place */
const LS = { 'Råbjerg Mile': [124, 26], 'Randbøl Hede': [98, 214], 'Mariager Fjord': [168, 118], Hammeren: [392, 252], 'Møns Klint': [304, 296], Marsken: [22, 300] };
big.landskaber = { vb: GEO.vb, fn: (at = {}) => kart() + Object.entries(at).map(([n, l]) => mark(LS[n][0], LS[n][1], l, GEO.at[n][0], GEO.at[n][1], 11)).join('') + nord(28, 38) + km() };
const BY = { København: [304, 226], Aarhus: [166, 172], Odense: [172, 250], Aalborg: [102, 80], Esbjerg: [18, 232], Rønne: [380, 316], Skagen: [186, 38], Viborg: [74, 142], Vejle: [80, 216], Roskilde: [232, 218], Kolding: [80, 272] };
big.byer = { vb: GEO.vb, fn: (at = {}) => kart() + Object.entries(at).map(([n, l]) => E(GEO.at[n][0], GEO.at[n][1], 4, 4, '#C8423A', 1.5) + mark(BY[n][0], BY[n][1], l, GEO.at[n][0], GEO.at[n][1], 11)).join('') + nord(28, 38) + km() };
const RF = { Nordjylland: '#FBE3B8', Midtjylland: '#CFE6BF', Syddanmark: '#F6D0C4', Østdanmark: '#D9CDEB' }, RP = { Nordjylland: [118, 96], Midtjylland: [96, 168], Syddanmark: [84, 258], Østdanmark: [226, 262] };
big.regioner = { vb: GEO.vb, fn: (at = {}) => bund() + Object.entries(GEO.reg).map(([n, d]) => P(d, RF[n], 1.2)).join('') + Object.entries(at).map(([n, l]) => mark(RP[n][0], RP[n][1], l, undefined, undefined, 13)).join('') + nord(28, 38) + km() };
