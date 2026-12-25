/**
 * _fi-world-1-art.js: the drawings of the Finnish 1. luokka pages of batch fi-world-1 (2026-12-25). OWN = single things (100 x 100),
 * SC = scenes (160 x 120), and the big drawings of the pages. A name this batch does not draw itself comes from the Norwegian
 * batch (_no-world-1-art.js). fiSvg() puts the words inside a borrowed drawing into Finnish; a word it does not know is an error.
 */
'use strict';
const NO = require('./_no-world-1-art.js');
const Y = require('./_no-world-1-art3.js');   // the big drawings (with _no-world-1-art4.js)
const PT = require('./_sv-p-themes-art.js');
const { rot, win, hus, tree, flower, kid, bird, A, B } = NO;
const { R, E, L, F, G, TX, f1, person, sun, cloud, spruce, OUT } = A;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, DW, GREY, WATER, SNOW, BLUE, SOIL, NIGHT } = NO.C;
const { marks } = require('./_fr-world-1-art2.js');

/* ---------------------------------------------------------------- the words in the borrowed drawings */
const SANAT = {
  HAVRE: 'KAURA', HONUNG: 'HUNAJA', MAJS: 'MAISSI', MAT: 'RUOKA', 'MJÖLK': 'MAITO', 'NÖTTER': 'PÄHKINÄT', 'NØTTER': 'PÄHKINÄT', SALTA: 'SUOLA', SALTE: 'SUOLA', STOPP: 'SEIS', 'STOPP!': 'SEIS!', 'HJÄLP!': 'APUA!',
  BADHUS: 'UIMAHALLI', BIBLIOTEK: 'KIRJASTO', BRANDSTATION: 'PALOASEMA', BRANNSTASJON: 'PALOASEMA', 'VÅRDCENTRAL': 'TERVEYSASEMA', LEGE: 'LÄÄKÄRI', KOMMUNEHUS: 'KUNNANTALO', GYMPA: 'LIIKUNTA', 'TVÅL': 'SAIPPUA', CHIPS: 'SIPSI',
  SKOLE: 'KOULU', pant: 'pantti', papp: 'kartonki', PANT: 'PANTTI', DRYCK: 'JUOMA', LIM: 'LIIMA', 'FÄRG': 'MAALI', OLJA: 'ÖLJY', SALT: 'SUOLA', vitt: 'valkoinen', AVISA: 'UUTISET', 'Hej!': 'Hei!', FEBRUARI: 'HELMIKUU', KIOSK: 'KIOSKI', DO: 'WC',
  '1 MAJ': 'VAPPU', KLICK: 'NAPS', 'Varför?': 'Miksi?', 'Var bor': 'Missä', 'du?': 'asut?', 'PIP PIP': 'PIIP PIIP', knut: 'solmu', PIZZA: 'PIZZA', LIVRE: 'KIRJA',
  'bjørk': 'koivu', gran: 'kuusi', foran: 'edestä', bak: 'takaa', 'år': 'v.', 'opp:': 'ylös:', 'pust inn': 'hengitä sisään', 'ned:': 'alas:', 'pust ut': 'hengitä ulos', 'fem fingrer, fem pust': 'viisi hengitystä', hjem: 'koti',
};
const OMAT = new Set(['Hei!', 'cm', 'kg', 'PIZZA', 'Id mubarak!', 'WC', 'ensin', 'sitten', 'nyt', 'KOULU', 'KIRJASTO', 'KIOSKI', 'PANTTI', 'A', 'B', 'C', 'D', 'E', 'z', 'P', 'S', 'N', 'Ö', 'V', 'k', 'l', 'EINO', 'HA HA']);
/** the texts of a drawing in Finnish; a longer word is set smaller, so it keeps its room */
function fiSvg(svg) {
  return String(svg).replace(/<text([^>]*)>([^<]*)<\/text>/g, (m, attr, t) => {
    const s = t.trim(); let u = SANAT[s];
    if (u === undefined) { const h = /^(\d+) timer$/.exec(s); if (h) u = h[1] + ' tuntia'; }
    if (u === undefined) { if (!/[A-Za-zÅÄÖåäöÆØæøéèàç]{2,}/.test(s) || OMAT.has(s)) return m; throw new Error('fi-world-1: a foreign word in a drawing: ' + s); }
    if (u === s) return m;
    const k = Math.min(1, (s.length + 0.6) / u.length); return `<text${k < 1 ? attr.replace(/font-size="([\d.]+)"/, (_, z) => `font-size="${f1(Math.max(z * Math.max(k, 0.55), /^(UUTISET|LÄÄKÄRI)$/.test(u) ? Math.min(z, 10.4) : 0))}"`) : attr}>${u}</text>`;
  });
}

const OWN = {}, SC = {};
const D = { NO, OWN: new Proxy(OWN, { get: (t, k) => t[k] || NO.OWN[k] }), SC: new Proxy(SC, { get: (t, k) => t[k] || NO.SC[k] }), mine: { OWN, SC }, fiSvg, C: NO.C };

/* ---------------------------------------------------------------- the forest */
/** the leaf of an aspen: nearly round, a wavy edge, a long flat stalk */
OWN.haapa = () => { const n = 16, p = Array.from({ length: n * 2 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / n, r = (i % 2 ? 33 : 37) * (Math.abs(i - n) < 2 ? 0.96 : 1); return `${f1(50 + Math.cos(a) * r)},${f1(40 + Math.sin(a) * r * 0.92)}`; }); return L('M50,72 Q54,84 47,97', '#8A9A3C', 4) + F('M' + p.join(' L') + ' Z', '#E9C23F', 2.4) + L('M50,76 L50,10 M50,64 L26,44 M50,64 L74,44 M50,46 L32,26 M50,46 L68,26', '#B98E1E', 2); };
/** a birch and a pine side by side, the roots to be seen; at = { osa: letter } on the birch */
D.puut = (at) => {
  const maa = R(0, 0, 440, 172, '#EAF6FC', 0, 0) + R(0, 172, 440, 78, '#C9A27A', 0, 0) + L('M0,172 L440,172', DG, 6), T = '#FBFBF8';
  const j1 = 'M150,172 Q130,190 96,204 M150,172 Q146,200 132,230 M152,172 Q162,204 178,232 M154,172 Q178,188 208,200', j2 = 'M336,172 Q318,186 286,194 M336,172 Q334,196 328,216 M338,172 Q356,188 388,196';
  const koivu = L(j1, OUT, 9) + L(j1, '#B9875A', 5.4) + F('M142,174 Q146,110 146,46 L156,46 Q156,110 162,174 Z', T, 2) + [164, 150, 134, 118, 104, 90, 78].map((y, i) => L(`M${i % 2 ? 144 : 152},${y} l${i % 2 ? 7 : 8},1`, OUT, 3)).join('') + L('M150,106 Q176,92 204,86', OUT, 7) + L('M149,120 Q128,108 104,104', OUT, 6.4) + L('M149,120 Q128,108 104,104', T, 3.4) +
    [[150, 38, 34], [118, 62, 26], [184, 60, 26], [150, 72, 28], [100, 92, 18], [208, 80, 18]].map(([x, y, r]) => E(x, y, r, r * 0.8, '#8CC96A', 1.6)).join('') + [[150, 38, 32], [118, 62, 24], [184, 60, 24], [150, 70, 27]].map(([x, y, r]) => E(x, y, r, r * 0.8, '#8CC96A', 0)).join('') +
    Array.from({ length: 26 }, (_, i) => { const a = i * 2.4, r = 10 + (i * 13) % 42; return F(`M${f1(150 + Math.cos(a) * r * 1.2)},${f1(54 + Math.sin(a) * r * 0.7)} l3,-6 l3,6 l-3,5 Z`, i % 3 ? '#6DB55C' : '#A8DB85', 0); }).join('') + L('M150,106 Q176,92 204,86', OUT, 6) + L('M150,106 Q176,92 204,86', T, 3);
  const nuppu = (x, y, r) => E(x, y, r, r * 0.62, DG, 1.8) + Array.from({ length: 9 }, (_, i) => L(`M${f1(x - r * 0.8 + i * r * 0.2)},${f1(y + r * 0.2)} l${i % 2 ? 2 : -2},${f1(-r * 0.5)}`, '#6DAE74', 1.8)).join('');
  const manty = L(j2, OUT, 9) + L(j2, '#8A5A34', 5.4) + F('M328,174 Q332,110 331,40 L341,40 Q342,110 346,174 Z', '#8A5A34', 2) + F('M331.6,108 L331,40 L341,40 L341.4,108 Z', '#D98A4E', 0) + L('M331.6,108 L331,40 M341.4,108 L341,40', OUT, 1.6) + L('M336,92 Q310,84 296,70 M336,80 Q360,74 380,58 M336,60 Q316,54 306,42 M336,54 Q352,46 362,34', '#B9703C', 5) +
    nuppu(292, 66, 28) + nuppu(384, 56, 28) + nuppu(302, 38, 25) + nuppu(368, 30, 25) + nuppu(336, 22, 30) + [[288, 80], [380, 72], [346, 40]].map(([x, y]) => E(x, y, 4, 5, '#A8683A', 1.3)).join('');
  return maa + koivu + manty + TX(222, 242, 'koivu', 17) + TX(400, 242, 'mänty', 17) + marks(at, { latvus: [54, 34, 112, 50], oksa: [246, 62, 204, 86], runko: [54, 138, 144, 144], juuret: [54, 214, 100, 203] }, 15);
};
D.sieni = (at) => Y.sopp(at);
D.Y = Y; D.PT = PT;
module.exports = D;
require('./_fi-world-1-art2.js');
require('./_fi-world-1-art3.js');
require('./_fi-world-1-art4.js');
