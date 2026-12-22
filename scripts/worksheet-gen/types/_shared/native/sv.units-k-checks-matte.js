/** Kontrollkort till förskoleklassens matematik (2026-12-22): formjakt, tangram, rör dig och räkna, visa hur du löste det. Typernas egna
 *  blad har inga kort att klippa (en teckenförklaring, en tärning att slå, rutor att rita i). Läraren läser allt högt. */
'use strict';
const { batch, Y, P } = require('./_sv-noso-check-kit.js');
const INK = '#3A3530';
const svg = (inner, w) => ({ w: `(${w})`, html: (px) => `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>` });
const r = (x, y, w, h, f, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${INK}" stroke-width="2.6"/>`;
const c = (x, y, R, f, sw = 2.6) => `<circle cx="${x}" cy="${y}" r="${R}" fill="${f}" stroke="${INK}" stroke-width="${sw}"/>`;
const p = (d, f = 'none', sw = 2.6) => `<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
/* saker med en tydlig form */
const T = {
  klocka: svg(c(50, 50, 42, '#FFFFFF') + [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => `<path d="M50 13 V19" stroke="${INK}" stroke-width="3" transform="rotate(${a} 50 50)"/>`).join('') + p('M50 50 V26 M50 50 L67 58', 'none', 4), 'klocka'),
  tallrik: svg(c(50, 50, 42, '#DCEBF7') + c(50, 50, 27, '#FFFFFF'), 'tallrik'),
  mynt: svg(c(50, 50, 36, '#E8B93C') + `<circle cx="50" cy="50" r="29" fill="none" stroke="#A97E14" stroke-width="2"/><path d="M36 62 V42 L44 50 L50 38 L56 50 L64 42 V62 Z" fill="#F7D774" stroke="#7A5A0A" stroke-width="2.4" stroke-linejoin="round"/>`, 'mynt'),
  knapp: svg(c(50, 50, 38, '#D9538A') + [[41, 41], [59, 41], [41, 59], [59, 59]].map(([x, y]) => c(x, y, 5, '#FFFFFF', 2)).join(''), 'knapp'),
  hjul: svg(c(50, 50, 42, '#4A4540') + c(50, 50, 25, '#D7DBDF') + c(50, 50, 6, '#4A4540'), 'hjul'),
  dorr: svg(r(28, 6, 44, 88, '#B9754A') + r(36, 16, 28, 28, '#D9A57F') + r(36, 54, 28, 28, '#D9A57F') + c(66, 50, 3, '#F2C230', 1.6), 'dörr'),
  brev: svg(r(8, 26, 84, 50, '#FFF6DE') + p('M8 26 L50 56 L92 26'), 'brev'),
  bok: svg(r(24, 10, 54, 80, '#2F6FD0') + p('M34 10 V90') + r(44, 24, 24, 12, '#FFFFFF'), 'bok'),
  tavla: svg(r(8, 20, 84, 60, '#C98B4A') + r(16, 28, 68, 44, '#CFE9F7') + p('M16 72 L38 46 L52 60 L64 50 L84 72 Z', '#6DBB5A'), 'tavla'),
  talt: svg(p('M8 82 L50 16 L92 82 Z', '#F2A33A') + p('M50 16 L38 82 H62 Z', '#7A4A1E'), 'tält'),
  drake: svg(p('M50 6 L80 38 L50 92 L20 38 Z', '#E5533D') + p('M50 6 V92 M20 38 H80'), 'drake'),
};
/* former och tangrambitar */
const BLUE = '#8FC3E8', YEL = '#F6D365', GRN = '#9BD08A', PNK = '#F3A6B8';
const F = {
  tri: svg(p('M14 84 L50 20 L86 84 Z', BLUE), 'triangel'), kva: svg(r(20, 20, 60, 60, YEL), 'kvadrat'), par: svg(p('M8 74 L34 28 H92 L66 74 Z', GRN), 'parallellogram'), cir: svg(c(50, 50, 36, PNK), 'cirkel'),
  rek: svg(r(8, 28, 84, 44, BLUE), 'rektangel'),
  kva2: svg(p('M18 18 H82 L18 82 Z', BLUE) + p('M82 18 V82 H18 Z', YEL), 'kvadrat av två trianglar'),
  tri2: svg(p('M50 20 L50 80 L6 80 Z', BLUE) + p('M50 20 L50 80 L94 80 Z', YEL), 'stor triangel av två trianglar'),
  kva3: svg(r(18, 18, 32, 64, GRN) + r(50, 18, 32, 64, PNK), 'kvadrat av två rektanglar'),
  hus: svg(r(24, 46, 52, 44, YEL) + p('M16 46 L50 12 L84 46 Z', PNK), 'hus av en kvadrat och en triangel'),
  fisk: svg(p('M8 50 L42 22 L76 50 L42 78 Z', BLUE) + p('M70 50 L94 28 V72 Z', YEL), 'fisk'),
  triV: svg(`<g transform="rotate(132 50 52)">${p('M14 84 L50 20 L86 84 Z', BLUE)}</g>`, 'triangel som är vriden'),
  kvaV: svg(`<g transform="rotate(38 50 50)">${r(22, 22, 56, 56, YEL)}</g>`, 'kvadrat som är vriden'),
};
/* prickar, rutor och saker att räkna */
const DOT = { 1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]] };
const die = (n) => svg(r(10, 10, 80, 80, '#FFFFFF', 14) + DOT[n].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.4" fill="${INK}"/>`).join(''), `tärning, ${n}`);
const boxes = (n, tot = 6) => ({ w: `(${n} färgade rutor)`, wide: 108, html: (px) => `<svg width="${px}" height="${Math.round(px * 24 / 126)}" viewBox="0 0 126 24" aria-hidden="true">${Array.from({ length: tot }, (_, i) => `<rect x="${2 + i * 21}" y="3" width="18" height="18" rx="3" fill="${i < n ? '#F2A33A' : '#FFFFFF'}" stroke="${INK}" stroke-width="2"/>`).join('')}</svg>` });
const many = (n, one, w) => svg(Array.from({ length: n }, (_, i) => one(20 + (i % 3) * 30, (n > 6 ? 20 : n > 3 ? 32 : 50) + Math.floor(i / 3) * 30)).join(''), `${n} ${w}`);
const sten = (n) => many(n, (x, y) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="10" fill="#A9B0B5" stroke="${INK}" stroke-width="2"/>`, 'stenar');
const apple = (n) => many(n, (x, y) => c(x, y + 1, 11, '#E5533D', 2) + p(`M${x} ${y - 10} q2 -6 7 -6`, 'none', 2.2), 'äpplen');
/** två grupper bredvid varandra: 2 äpplen och 2 till, 3 stenar och 1 till */
const grupper = (a, b, one, w) => svg([a, b].map((n, g) => Array.from({ length: n }, (_, i) => one(g ? 80 : 22, 50 + (i - (n - 1) / 2) * 30)).join('')).join('') + `<path d="M51 14 V86" stroke="#C8BFAE" stroke-width="2.4" stroke-dasharray="5 5"/>`, w);
const TVA2 = grupper(2, 2, (x, y) => c(x, y + 1, 13, '#E5533D', 2) + p(`M${x} ${y - 12} q2 -6 7 -6`, 'none', 2.2), '2 äpplen och 2 äpplen'), STEN31 = grupper(3, 1, (x, y) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="11" fill="#A9B0B5" stroke="${INK}" stroke-width="2"/>`, '3 stenar och 1 sten');

module.exports = batch('units-k-matte', 'f', {
  'K-371': { items: [
    P('Vilken sak har formen av en cirkel?', [T.klocka, T.dorr, T.talt]),
    P('Vilken sak har formen av en rektangel?', [T.dorr, T.tallrik, T.drake]),
    P('Vilken sak har formen av en rektangel?', [T.brev, T.knapp, T.talt]),
    P('Vilken sak har formen av en cirkel?', [T.mynt, T.tavla, T.drake]),
    P('Vilken sak har fyra raka sidor och fyra räta hörn?', [T.tavla, T.hjul, T.talt]),
    P('Vilken sak har inga hörn?', [T.hjul, T.bok, T.brev]),
    Y('Knappen har formen av en cirkel.', true, T.knapp),
    Y('Tallriken har formen av en rektangel.', false, T.tallrik),
    Y('Boken har formen av en rektangel.', true, T.bok),
    Y('Dörren har formen av en cirkel.', false, T.dorr),
    Y('En rektangel har fyra hörn.', true, F.rek),
    Y('En cirkel har hörn.', false, F.cir),
  ] },
  'K-353': { items: [
    P('Vilken figur är lagd av två trianglar?', [F.kva2, F.kva3, F.hus]),
    P('Vilken bit är en triangel?', [F.tri, F.kva, F.par]),
    P('Vilken bit är en kvadrat?', [F.kva, F.tri, F.par]),
    P('Biten är vriden. Vilken bit är en triangel?', [F.triV, F.kvaV, F.par]),
    P('Vilken figur är lagd av en kvadrat och en triangel?', [F.hus, F.kva3, F.tri2]),
    P('Två trianglar blir en stor triangel. Vilken bild visar det?', [F.tri2, F.kva2, F.kva3]),
    Y('Den här kvadraten är lagd av två trianglar.', false, F.kva3),
    Y('Den här stora triangeln är lagd av två trianglar.', true, F.tri2),
    Y('En bit är samma form när man vrider den.', true),
    Y('När man vrider en kvadrat blir den en triangel.', false, F.kvaV),
    Y('Det här är en vriden triangel.', true, F.triV),
    Y('Ett tangram har bara en bit.', false),
  ] },
  'K-088': { items: [
    P('Vi ska hoppa fyra gånger. Vilken tärning visar det?', [die(4), die(3), die(5)]),
    P('Vi ska klappa två gånger. Vilken tärning visar det?', [die(2), die(1), die(3)]),
    P('Vi ska snurra tre gånger. Vilken tärning visar det?', [die(3), die(2), die(5)]),
    P('Vi ska stampa sex gånger. Vilken tärning visar det?', [die(6), die(4), die(5)]),
    P('Tärningen visar fem. Vilken rad har fem färgade rutor?', [boxes(5), boxes(4), boxes(6)], die(5)),
    P('Vi hoppade tre gånger och färgade en ruta för varje hopp. Vilken rad är vår?', [boxes(3), boxes(2), boxes(4)]),
    P('Vilken rad visar flest hopp?', [boxes(6), boxes(2), boxes(4)]),
    Y('Tärningen visar två. Vi klappar två gånger.', true, die(2)),
    Y('Tärningen visar fyra. Vi hoppar fem gånger.', false, die(4)),
    Y('Vi säger ett tal för varje hopp.', true),
    Y('Man ska säga två tal för varje hopp.', false),
    Y('Tärningen visar fem prickar.', true, die(5)),
  ] },
  'K-821': { items: [
    P('Alma har två stenar. Hon får en till. Vilken bild visar alla hennes stenar?', [sten(3), sten(2), sten(4)]),
    P('Nils har fyra äpplen. Han får två till. Vilken bild visar alla hans äpplen?', [apple(6), apple(4), apple(5)]),
    P('Det ligger fem äpplen i skålen. Vi äter två. Vilken bild visar äpplena som är kvar?', [apple(3), apple(5), apple(4)]),
    P('Elif har fyra stenar. Hon ger bort en. Vilken bild visar stenarna som är kvar?', [sten(3), sten(5), sten(2)]),
    P('Leo hittar tre stenar. Maja hittar två. Vilken bild visar alla stenar?', [sten(5), sten(3), sten(4)]),
    P('Det ligger tre äpplen på bordet och tre i påsen. Vilken bild visar alla äpplen?', [apple(6), apple(3), apple(7)]),
    Y('Två barn kan räkna på olika sätt och få samma svar.', true),
    Y('Det finns bara ett sätt att räkna ut något.', false),
    Y('Man kan visa hur man tänkte genom att rita.', true),
    Y('Tre stenar och en sten till är fem stenar.', false, STEN31),
    Y('Två äpplen och två äpplen till är fyra äpplen.', true, TVA2),
    Y('Man får inte använda fingrarna när man räknar.', false),
  ] },
});
