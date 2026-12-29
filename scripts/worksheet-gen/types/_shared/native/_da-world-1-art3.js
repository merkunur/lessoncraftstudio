/**
 * _da-world-1-art3.js: the way to school (one street, crossed at the fodgængerfelt), the outlines to draw reflectors on, single things
 * of a Danish school day. Added to _da-world-1-art.js.
 */
'use strict';
const D = require('./_da-world-1-art.js');
const { NO, FI, PT, T } = D;
const { rot, win, hus, tree, flower, kid, big, A, B } = NO;
const { R, E, L, F, G, TX, f1, sun, cloud, spruce, room, lawn, table, person, OUT } = A;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, DW, GREY, WATER, SNOW, BLUE, NIGHT, DR } = D.C;
const { OWN, SC } = D.mine;

/* ---------------------------------------------------------------- a Danish school: yellow brick, the flag */
const skole = (x, y, s = 1) => G(x, y, s, R(0, -46, 74, 46, '#E9D9B4', 0, 2) + F('M-5,-46 L79,-46 L70,-62 L4,-62 Z', '#A5473B', 2) + [8, 24, 46, 60].map((a) => win(a, -38, 9)).join('') + [8, 60].map((a) => win(a, -20, 9)).join('') + R(30, -22, 14, 22, '#5E8A6A', 0, 1.6) + L('M88,2 L88,-78', OUT, 3) + D.FL.Danmark(89, -77, 24));
D.skole = skole; OWN.skole = () => G(4, 90, 0.86, skole(0, 0, 1));
const feltskilt = (x, y) => L(`M${x},${y} L${x},${y - 40}`, GREY, 3) + R(x - 12, y - 62, 24, 24, '#1F6FB5', 2, 1.8) + F(`M${x},${y - 60} L${x + 10},${y - 42} L${x - 10},${y - 42} Z`, '#FFFFFF', 0) + L(`M${x},${y - 55} L${x},${y - 49} L${x - 4},${y - 43} M${x},${y - 49} L${x + 4},${y - 43}`, OUT, 1.8);
const STEDER = [['købmanden', 'w:affar'], ['legepladsen', 'P:parken'], ['biblioteket', 'w:bibliotek'], ['kirken', 'g:kirke'], ['kiosken', '!kioski']];
D.STEDER = STEDER;
/** the way to school of copy no: the places passed (with a ring for a number), the questions with their answers */
D.skolevej = (no) => {
  const i = (no - 1) % 5, a = STEDER[i], b = STEDER[(i + 2) % 5], d = STEDER[(i + 3) % 5], flip = no % 2 === 0, X = (x) => (flip ? 660 - x : x);
  const ic = (f, x, y, s = 0.76) => `<g data-sted="${f.slice(f[0] === '!' ? 1 : 2)}" data-xy="${f1(x)},${f1(y)}">${ic0(f, x, y, s)}</g>`, ic0 = (f, x, y, s) => { const n = f.slice(f[0] === '!' ? 1 : 2), g = f[0] === '!' ? D.OWN[n] : f[0] === 'w' ? B.OWN[n] : f[0] === 'g' ? require('./_da-world-k-art.js').OBJ[n] : null; return g ? `<g transform="translate(${f1(x - 50 * s)} ${f1(y - 50 * s)}) scale(${s})">${D.daSvg(g())}</g>` : `<svg x="${f1(x - 46)}" y="${f1(y - 35)}" width="92" height="69" viewBox="0 0 160 120">${D.daSvg(PT.SC[n]())}</svg>`; };
  const ring = (n, x, y) => E(x, y, 14, 14, '#FFFFFF', 2.2) + TX(x, y + 6.6, n, 19), ord = [[1, 2, 3, 4], [3, 1, 4, 2], [2, 4, 1, 3], [4, 3, 2, 1], [1, 4, 2, 3]][i], road = '#C6CCD2';
  const sti = `M${X(70)},206 L${X(70)},186 L${X(594)},186 L${X(594)},206`, V = X(402);
  const svg = R(0, 0, 660, 300, '#D9ECC9', 0, 0) + [[146, 274], [300, 268], [330, 78], [110, 76], [480, 82], [560, 70], [620, 92]].map(([x, y]) => G(X(x), y + 14, 0.66, tree(0, 0, 1))).join('') + R(0, 112, 660, 46, road, 0, 0) + R(V - 23, 0, 46, 300, road, 0, 0) + L(`M8,135 L${V - 34},135 M${V + 34},135 L652,135 M${V},8 L${V},104 M${V},206 L${V},292`, '#FFFFFF', 2.4, ' stroke-dasharray="12 10"') + L(sti, '#8A6A12', 10) + L(sti, '#F9D423', 6.4) + [0, 1, 2, 3].map((k) => R(V - 20.5 + k * 11, 174, 7.4, 24, '#FFFFFF', 0, 0.8)).join('') +
    feltskilt(V + (flip ? 40 : -40), 238) + G(X(70) - 26, 254, 1, hus(0, 0, 52, 32, '#C8574C', '#5A5F66', 16) + win(8, -24, 12) + R(32, -20, 11, 20, '#FFFFFF', 0, 1.4)) + T(X(70), 276, 'hjem', 17) + ic(a[1], X(222), 242) + ic(b[1], X(500), 242) + ic(d[1], X(216), 60) + skole(X(596) - 44, 272, 0.76) + ring(ord[0], X(222) + 50, 212) + ring(ord[1], X(500) - (flip ? -48 : 48), 212) + ring(ord[2], X(216) + 50, 30) + ring(ord[3], X(596) + (flip ? -46 : 42), flip ? 206 : 188);
  const sp = (q, r0, w, j) => { const o = w.slice(), r = (no + j) % 3; o.splice(r, 0, r0); return { q, o, r }; };
  const Q = [sp('Hvad går barnet forbi først på vej til skole?', a[0], [b[0], d[0]], 0), sp('Hvor går barnet over vejen?', 'i fodgængerfeltet', ['ved svinget', 'mellem bilerne'], 1), sp('Hvad går den gule vej ikke forbi?', d[0], [a[0], b[0]], 2)];
  return { svg, sign: [a, b, d].map((x) => x[0]).join() + flip, steder: [[a[0], ord[0], a[1]], [b[0], ord[1], b[1]], [d[0], ord[2], d[1]], ['skolen', ord[3], '!skole']], hjem: sp('Barnet går hjem fra skole. Hvad går det forbi først?', b[0], [a[0], d[0]], 1), sporg: Q };
};

/* ---------------------------------------------------------------- outlines to draw reflectors on, 660 x 230 */
D.REFLEKS = [
  ['Tegn reflekser på barnet, så det kan ses både forfra og bagfra.', 'barn', (no) => D.daSvg(NO && require('./_no-world-1-art3.js').reflektegn(no)).replace(/font-size="[\d.]+"([^>]*>bagfra<)/, 'font-size="18"$1'), 'en refleks på hver side, gerne lavt, og en på tasken'],
  ['Tegn reflekser på jakken og skoletasken.', 'jakketaske', () => FI.reppujatakki().replace('>takki<', '>jakke<').replace('>reppu<', '>skoletaske<').replace(/<text /g, '<text data-da="1" '), 'på begge sider af jakken og på ærmerne, bag på tasken og på siderne'],
  ['Tegn reflekser på den voksne, der går tur med hunden. Hunden skal også ses.', 'hund', () => FI.koiranulkoiluttaja(), 'en refleks på hver side af den voksne, gerne lavt; på hunden i halsbåndet eller som en vest'],
  ['Tegn lygter og reflekser på cyklen: hvid foran og rød bagpå.', 'cykel', () => FI.pyora(), 'en hvid lygte foran og en rød lygte bagpå; reflekser foran, bagpå, på pedaler og hjul'],
];
module.exports = D;
