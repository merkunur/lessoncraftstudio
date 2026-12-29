/**
 * _da-world-1-art.js: the drawings of the Danish 1. klasse pages of batch da-world-1 (2026-12-29). OWN = single things (100 x 100),
 * SC = scenes (160 x 120), and the big drawings of the pages. A name this batch does not draw itself comes from the Finnish and
 * Norwegian class 1 batches. daSvg() puts the words inside a borrowed drawing into Danish; a word it does not know is an error.
 * Map of Denmark: data/sach/da-world-1-geo.js.
 */
'use strict';
const FI = require('./_fi-world-1-art.js');
const NO = FI.NO, Y = FI.Y, PT = FI.PT;
const { rot, win, hus, tree, flower, kid, bird, A, B } = NO;
const { R, E, L, F, G, TX, f1, person, sun, cloud, spruce, OUT } = A;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, DW, GREY, WATER, SNOW, BLUE, SOIL, NIGHT } = NO.C;
const { marks } = require('./_fr-world-1-art2.js');
const FR = require('./_fr-world-1-art.js');
const DR = '#C8102E'; // the red of Dannebrog

/* ---------------------------------------------------------------- the words in the borrowed drawings */
const ORD = { EINO: 'EMIL',
  HONUNG: 'HONNING', HUNAJA: 'HONNING', MAJS: 'MAJS', MAT: 'MAD', 'MJÖLK': 'MÆLK', MELK: 'MÆLK', MAITO: 'MÆLK', 'NÖTTER': 'NØDDER', 'NØTTER': 'NØDDER', SALTA: 'SALTEDE', SALTE: 'SALTEDE', STOPP: 'STOP', 'STOPP!': 'STOP!', 'SEIS!': 'STOP!', 'HJÄLP!': 'HJÆLP!',
  BADHUS: 'SVØMMEHAL', BIBLIOTEK: 'BIBLIOTEK', KIRJASTO: 'BIBLIOTEK', BRANDSTATION: 'BRANDSTATION', BRANNSTASJON: 'BRANDSTATION', 'VÅRDCENTRAL': 'LÆGEHUS', LEGE: 'LÆGE', KOMMUNEHUS: 'RÅDHUS', GYMPA: 'IDRÆT', 'TVÅL': 'SÆBE', KOULU: 'SKOLE', PANTTI: 'PANT', KIOSKI: 'KIOSK',
  papp: 'pap', DRYCK: 'DRIK', 'FÄRG': 'MALING', OLJA: 'OLIE', vitt: 'hvidt', AVISA: 'AVIS', 'Hei!': 'Hej!', FEBRUARI: 'FEBRUAR', DO: 'WC', KLICK: 'KLIK', 'Varför?': 'Hvorfor?', 'Var bor': 'Hvor bor', 'PIP PIP': 'BIP BIP', knut: 'knude', LIVRE: 'BOG',
  'Id mubarak!': 'Eid mubarak!', 'bjørk': 'birk', koivu: 'birk', foran: 'forfra', bak: 'bagfra', opp: 'op', 'opp:': 'op:', 'pust inn': 'ånd ind', 'pust ut': 'pust ud', 'fem fingrer, fem pust': 'fem åndedrag', hjem: 'hjem', 'v.': 'år', koti: 'hjem', suiker: 'sukker', MEEL: 'MEL', 'ELEVRÅD': 'ELEVRÅD', taulu: 'tavle', BANANER: 'BANANER', 'ylös:': 'op:', 'alas:': 'ned:', takaa: 'bagfra', 'edestä': 'forfra', 'STOP !': 'STOP!', abc: 'abc',
};
const MDR = 'januar februar marts april maj juni juli august september oktober november december'.split(' '), DAN = new Set(['RÅDHUS', 'STATION', 'PAP', 'HAVE', 'METAL', 'MAJA', ...MDR, 'START', 'MÅL', 'STOP', 'HAVRE', 'CHIPS', 'LIM', 'SALT', 'pant', 'PANT', 'SKOLE', 'KIOSK', 'PIZZA', 'STOP', 'STOP!', 'MEL', 'Hej!', 'du?', 'cm', 'kg', '1 kg', '8 kg', 'WC', 'gran', 'år', 'ned:', 'hjem', 'BIBELEN', 'ØST', 'NORD', 'SYD', 'VEST', 'HA HA', 'skole', 'Danmark', 'Tyskland', 'Sverige', 'Jylland', 'Fyn', 'Sjælland', 'Bornholm', 'MAJS', 'birk', 'bøg', 'rødgran', 'tavle']);
/** the texts of a drawing in Danish; a longer word is set smaller, so it keeps its room. Words of this batch's own drawings carry data-da */
function daSvg(svg) {
  return String(svg).replace(/<text([^>]*)>([^<]*)<\/text>/g, (m, attr, t) => {
    if (/data-da/.test(attr)) return m;
    const s = t.trim(); let u = Object.prototype.hasOwnProperty.call(ORD, s) ? ORD[s] : undefined;
    if (u === undefined) { const h = /^(\d+) (?:timer|tuntia)$/.exec(s); if (h) u = h[1] + ' timer'; }
    if (u === undefined) { if (!/[A-Za-zÅÄÖåäöÆØæøéèàç]{2,}/.test(s) || DAN.has(s)) return m; throw new Error('da-world-1: a foreign word in a drawing: ' + s); }
    if (u === s) return m;
    const k = Math.min(1, (s.length + 0.6) / u.length); return `<text data-da="1"${k < 1 ? attr.replace(/font-size="([\d.]+)"/, (_, z) => `font-size="${f1(z * Math.max(k, 0.55))}"`) : attr}>${u}</text>`;
  });
}
/** a Danish word in a drawing of this batch */
const DA = (svg) => svg.replace(/<text /g, '<text data-da="1" ');
const T = (x, y, t, s = 17, c) => DA(c ? TX(x, y, t, s, c) : TX(x, y, t, s));
/** a word that starts at x */
const TL = (x, y, t, s = 16) => `<text data-da="1" x="${x}" y="${y}" font-family="'Baloo 2',cursive" font-weight="700" font-size="${s}" fill="${OUT}">${t}</text>`;

const OWN = {}, SC = {};
const D = { FI, NO, FR, Y, PT, OWN: new Proxy(OWN, { get: (t, k) => t[k] || FI.OWN[k] }), SC: new Proxy(SC, { get: (t, k) => t[k] || FI.SC[k] }), mine: { OWN, SC }, daSvg, DA, T, TL, C: { ...NO.C, DR } };

/* ---------------------------------------------------------------- efterår: a beech and a Norway spruce, a mushroom */
D.traeer = (at) => {
  const jord = R(0, 0, 440, 172, '#EAF6FC', 0, 0) + R(0, 172, 440, 78, '#C9A27A', 0, 0) + L('M0,172 L440,172', DG, 6), ST = '#A7A9A6';
  const j1 = 'M150,172 Q130,190 96,204 M150,172 Q146,200 132,230 M152,172 Q162,204 178,232 M154,172 Q178,188 208,200', j2 = 'M336,172 Q318,186 286,194 M336,172 Q334,196 328,214 M338,172 Q356,188 388,196';
  const gren = 'M151,96 Q178,86 206,84 M149,112 Q126,100 98,98 M151,90 Q140,70 128,56 M151,88 Q160,70 170,54';
  const blade = [[150, 36, 40], [112, 58, 32], [190, 56, 32], [150, 66, 34], [90, 84, 22], [212, 80, 22]];
  const boeg = L(j1, OUT, 9) + L(j1, '#8A7A66', 5.4) + F('M138,174 Q145,130 143,74 L158,74 Q157,130 166,174 Z', ST, 2) + L('M146,150 q3,-14 1,-34 M154,164 q3,-18 0,-44', '#8E908D', 1.8) +
    blade.map(([x, y, r]) => E(x, y, r, r * 0.76, '#7FBF5E', 1.6)).join('') + blade.map(([x, y, r]) => E(x, y, r - 2, r * 0.76 - 2, '#7FBF5E', 0)).join('') + L(gren, OUT, 6) + L(gren, ST, 3.4) +
    Array.from({ length: 30 }, (_, i) => { const a = i * 2.4, r = 10 + (i * 13) % 44; return F(`M${f1(150 + Math.cos(a) * r * 1.3)},${f1(56 + Math.sin(a) * r * 0.66)} q4,-6 8,0 q-4,6 -8,0 Z`, i % 3 ? '#5FA84E' : '#A9D98A', 0); }).join('');
  const gran = L(j2, OUT, 9) + L(j2, '#8A5A34', 5.4) + R(330, 140, 13, 34, '#8A5A34', 0, 2) + [[336, 12, 26, 40], [336, 38, 38, 42], [336, 68, 50, 46], [336, 100, 60, 50]].map(([x, y, w, h]) => F(`M${x},${y} Q${x - w * 0.4},${y + h * 0.7} ${x - w},${y + h} Q${x - w * 0.5},${y + h - 3} ${x - w * 0.25},${y + h + 2} Q${x},${y + h - 4} ${x + w * 0.25},${y + h + 2} Q${x + w * 0.5},${y + h - 3} ${x + w},${y + h} Q${x + w * 0.4},${y + h * 0.7} ${x},${y} Z`, DG, 2)).join('') + [[318, 62], [354, 96], [310, 128], [366, 134]].map(([x, y]) => F(`M${x - 3},${y} L${x + 3},${y} L${x + 2},${y + 15} L${x - 2},${y + 15} Z`, '#A8683A', 1.2)).join('');
  return jord + boeg + gran + T(236, 242, 'bøg', 17) + T(396, 242, 'rødgran', 17) + marks(at, { krone: [42, 30, 104, 46], gren: [252, 58, 206, 84], stamme: [54, 140, 143, 146], rod: [54, 214, 100, 203] }, 15);
};
D.svamp = (at) => Y.sopp(Object.fromEntries(Object.entries({ hat: 'hatten', stok: 'stilken', lameller: 'skivene', 'tråde i jorden': 'trådene i jorda' }).filter(([k]) => at[k]).map(([k, n]) => [n, at[k]])));

/* ---------------------------------------------------------------- the body, the day, the plate */
const LED = { halsen: 'le cou', skulderen: 'l’épaule', albuen: 'le coude', 'håndleddet': 'le poignet', hoften: 'la hanche', 'knæet': 'le genou', anklen: 'la cheville' };
D.krop = (at) => require('./_fr-world-1-art2.js').corps(Object.fromEntries(Object.entries(at).map(([k, v]) => [LED[k], v])));
const FARV = [['sover', '#7FA8DB'], ['rører mig', '#E98A7C'], ['lærer', '#F4D35E'], ['spiser', '#8CC96A'], ['hviler', '#F2AE63']];
D.FARV = FARV;
D.dagkode = (px, full) => `<div style="display:flex;gap:9px;width:675px;height:42px">${FARV.map(([w, c]) => `<div class="l2-card" style="flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:7px;padding:0 4px"><span style="width:22px;height:22px;border:2.4px solid ${OUT};border-radius:50%;background:${full ? c : '#fff'};flex-shrink:0"></span><span class="w1-cap" data-dk-box style="font-size:16px">${w}</span></div>`).join('')}</div>`;
D.dagbaand = (px, low) => require('./_fr-world-1-art2.js').bande24(px, low);
/** the day of a made-up child, hour by hour (colour index per hour): 10 or 11 hours of sleep */
D.dag = (no) => { const i = (no - 1) % 5, up = [7, 6, 7, 6, 7][i], bed = [20, 20, 21, 21, 20][i], go = [[10, 15], [10, 14, 16], [15], [10, 14, 15, 16], [10, 15, 16]][i], h = Array.from({ length: 24 }, (_, k) => (k < up || k >= bed ? 0 : go.includes(k) ? 1 : k === up || k === 11 || k === 18 ? 3 : k >= 8 && k <= 13 ? 2 : 4)); return { h, sover: h.filter((x) => x === 0).length, roerer: h.filter((x) => x === 1).length, up, bed }; };
D.dagbillede = (p) => { const cw = 27; return R(0, 0, 675, 74, '#FFFFFF', 0, 0) + p.h.map((k, i) => R(13 + i * cw, 4, cw, 42, FARV[k][1], 0, 1.8)).join('') + Array.from({ length: 9 }, (_, i) => TX(13 + i * 3 * cw, 66, String(i * 3), 16)).join(''); };
/** the Y plate (Fødevarestyrelsen; DTU 2022): 2/5 vegetables, 2/5 potatoes, bread, rice, pasta, 1/5 fish, eggs, beans, meat */
D.tallerken = (full) => {
  const cx = 330, cy = 113, r = 98, g = '#6B665E', p = (a) => `${f1(cx + r * Math.sin(a * Math.PI / 180))},${f1(cy - r * Math.cos(a * Math.PI / 180))}`;
  const del = (a, b, c) => F(`M${cx},${cy} L${p(a)} A${r},${r} 0 0 1 ${p(b)} Z`, full ? c : '#FFFFFF', 2.2);
  return R(0, 0, 660, 230, '#FBF3E4', 0, 0) + E(cx, cy, r + 10, r + 10, '#FFFFFF', 2.6) + del(180, 324, '#CFE8BE') + del(36, 180, '#F8E3AE') + del(324, 396, '#F6CDB8') +
    (full ? T(cx - 46, cy + 40, 'A', 44) + T(cx + 46, cy + 40, 'B', 44) + T(cx, cy - 46, 'C', 34) + T(100, 116, 'A grøntsager', 19) + T(558, 112, 'B kartofler, ris,', 18) + T(558, 134, 'pasta, brød', 18) + T(530, 28, 'C fisk, æg, bønner, kød', 18) : T(100, 124, 'grøntsager', 18, g) + T(560, 112, 'kartofler, ris,', 18, g) + T(560, 134, 'pasta, brød', 18, g) + T(530, 28, 'fisk, æg, bønner, kød', 18, g)) +
    L('M198,44 L198,190 M190,44 L190,70 M206,44 L206,70 M190,70 q8,12 16,0', GREY, 4) + L('M462,44 L462,190', GREY, 5) + F('M462,44 Q474,60 470,104 L462,104 Z', GREY, 0);
};

/* ---------------------------------------------------------------- light, months, the bird table */
D.lysbaand = (rows, full, px, labW = 120) => FI.valonauha(rows, full, px, labW).replace(/(\d+) tuntia/g, '$1 timer').replace(/(<text[^>]*? x=")0("[^>]*>j)/g, '$13$2').replace(/(<text x=")0("[^>]*>j)/g, '$13$2');
D.skygge = (no) => Y.lampevegg(no); D.form = (no) => ({ trekanten: 'trekanten', klossen: 'klodsen', ballen: 'bolden' })[Y.lampevegg.form(no)];
D.maaneder = (L4) => DA(FI.asteet(L4));
const FUGL = (k) => (k[0] === 'w' ? B.OWN[k.slice(2)] : k[0] === 'P' ? PT.OBJ[k.slice(2)] : D.OWN[k.slice(1)])();
D.foderbraet = (K, list, no) => {
  const S = [[74, 92], [150, 58], [234, 161], [300, 161], [366, 161], [448, 60], [524, 92], [96, 170], [508, 172], [172, 176], [432, 178]], bag = list.flatMap(([k, n]) => Array(n).fill(k)), ord = K.S.B.makeRng('foder' + no + bag.join()).shuffle(S.map((_, i) => i)).slice(0, bag.length);
  return R(0, 0, 600, 260, '#DFEAF3', 0, 0) + F('M0,226 Q140,210 300,222 T600,216 L600,260 L0,260 Z', '#A9C98A', 0) + L('M0,98 Q60,94 122,93 M0,72 Q80,64 184,59 M0,168 Q100,172 186,178', DW, 5) + L('M600,98 Q540,94 482,93 M600,72 Q520,64 414,60 M600,170 Q500,173 416,180', DW, 5) + R(292, 166, 16, 70, DW, 0, 2) + R(196, 162, 208, 8, WOOD, 1, 2.2) + L('M212,162 L212,66 M388,162 L388,66', WOOD, 7) + F('M178,72 L300,16 L422,72 Z', '#A5473B', 2.4) + [[250, 160], [330, 160], [290, 161]].map(([x, y]) => E(x, y, 16, 3, '#C9A868', 0.8)).join('') +
    bag.map((k, i) => { const [x, y] = S[ord[i]], fl = ord[i] % 2; return `<g transform="translate(${fl ? x + 31 : x - 31} ${y - 57}) scale(${fl ? -0.62 : 0.62} 0.62)" data-fugl="${k}">${FUGL(k)}</g>`; }).join('');
};
D.stemmer = (K, rows, px) => Y.stemmer(K, rows, px);
D.tidslinje = (labs) => DA(Y.tidslinje(labs)); D.aandehaand = () => Y.pustehand(); D.hjaelpehaand = () => Y.hjelpehand(); D.badetoej = (no) => Y.badetoy(no); D.gammelgade = (no) => Y.gammelgate(no);
const SKRALD = { brusboks: 'dåse', plastflaske: 'plastflaske', bananskall: 'bananskræl', avis: 'avis', plastpose: 'plastpose', pappkopp: 'papkrus', matpapir: 'madpapir', melkekartong: 'mælkekarton' };
D.affald = (no, n) => { const r = Y.rusk(no, n); return { ...r, navn: r.navn.map((k) => SKRALD[k]) }; };

module.exports = D;
require('./_da-world-1-art2.js');
require('./_da-world-1-art3.js');
require('./_da-world-1-art4.js');
require('./_da-world-1-art5.js');
