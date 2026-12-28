/**
 * _da-math-23-nye.js: chance and figures that grow, 3. klasse (batch da-math-23, 2026-12-28).
 *   chance G3-288 · figurfoelge G3-244
 * No fraction of chance is asked for. Every growing figure is drawn from its rule, so its count is true.
 */
'use strict';
const K = require('./_da-math-23-kit.js'), G = require('./_da-math-23-art.js');
const { T, W, part, lab, card, cols, col, row, text, mid, box, eq, choice, lines, vast, svg, shows, taulu, nimi, ri, pick, shuffle, many, deal, kopio, spot, joo, seat, note, page, fact } = K;
const { FIGUR, antal, figur, A, rect, circ, line } = G, INK = T.ink;
const fri = (w, h = 34) => box(null, { w, h });

/* ------------------------------------------------------------------ G3-288 */
const FV = { r: ['rød', 'røde', '#D9483B'], b: ['blå', 'blå', '#3F7FBF'], g: ['gul', 'gule', '#F4C542'], n: ['grøn', 'grønne', '#5FA35A'] };
/** a see-through bag with cubes, mixed in rows from the bottom */
function pose(L, w = 150, px = 150) {
  const s = 21, k = 5, rows = Math.ceil(L.length / k), h = 132; let b = `<path d="M34 16 Q${w / 2} 26 ${w - 34} 16 L${w - 40} 30 Q${w - 6} 58 ${w - 8} 104 Q${w - 8} ${h - 5} ${w / 2} ${h - 5} Q8 ${h - 5} 8 104 Q6 58 40 30 Z" fill="#F4F1EA" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M40 30 Q${w / 2} 40 ${w - 40} 30" fill="none" stroke="#B4752A" stroke-width="4" stroke-linecap="round"/>`;
  L.forEach((c, i) => { const r = Math.floor(i / k), inR = r === rows - 1 ? L.length - k * r : k, x = w / 2 + (i % k - (inR - 1) / 2) * (s + 3) - s / 2, y = h - 14 - s - r * (s + 3); b += rect(x, y, s, s, { f: FV[c][2], c: INK, w: 1.8, r: 3 }); });
  return shows(svg(w, h, b, { px, attr: ' data-lcs-prim="sk-art"' }), { pose: L.slice().sort().join('') });
}
const fyld = (o) => shuffle(Object.entries(o).flatMap(([c, n]) => Array(n).fill(c)));
const streger = (n) => { let b = '', x = 5; for (let i = 0; i < n; i++) { if (i % 5 === 4) { b += line(x - 34, 24, x - 2, 6, { w: 2.2 }); x += 9; } else { b += line(x, 4, x, 26, { w: 2.2 }); x += 8; } } return shows(svg(Math.max(20, x + 4), 30, b, { attr: ' data-lcs-prim="sk-art"' }), { tukki: n }); };
const POSER = [{ r: 7, b: 2, g: 1 }, { b: 6, g: 3, r: 1 }, { g: 7, n: 2, b: 1 }, { n: 6, r: 3, g: 1 }, { b: 7, r: 2, n: 1 }];
const chance = {
  mode: 'chance', title: 'Gæt, træk og sammenlign: chanceeksperiment',
  how: {
    1: 'Læg lige så mange klodser af hver farve i en pose som på tegningen, for eksempel centicubes, knapper eller perler. Barnet trækker en uden at kigge, sætter en streg og lægger den tilbage. Ryst posen, før I trækker igen.',
    2: 'Barnet skriver sit gæt, før det slår. Slå med terningen på et klæde, så den ikke triller væk. Lav forsøget to gange, hvis I har tid, og sammenlign.',
    3: 'Brug to terninger i hver sin farve. Så kan man se, at 2 + 5 og 5 + 2 er to forskellige slag.',
  },
  know: { 1: 'Man kan ikke vide, hvad man trækker næste gang. Men når der er flest af en farve, kommer den som regel oftest.', 2: 'Terningen husker ikke de gamle slag. Alle sider har lige store chancer hver gang.', 3: 'Med to terninger er 7 den sum, der kan laves på flest måder. Derfor kommer den som regel oftere end 2 og 12.' },
  fn(level) {
    if (level === 1) {
      const P = kopio(POSER), Fx = Object.keys(P).sort((a, b) => P[b] - P[a]), out = ['r', 'b', 'g', 'n'].find((c) => !P[c]), L = fyld(P), vis = shuffle(Fx);
      const p1 = part('Se på posen. Du trækker en klods uden at kigge. Hvad er rigtigt? Sæt ring.', () => { const ST = shuffle([[`Du trækker en ${FV[Fx[1]][0]} klods.`, 'muligt', { klods: Fx[1] }], [`Du trækker en ${FV[out][0]} klods.`, 'umuligt', { klods: out }], [page().v % 2 ? `Du trækker en ${FV[Fx[2]][0]}, en ${FV[Fx[0]][0]} eller en ${FV[Fx[1]][0]} klods.` : `Du trækker en klods, der ikke er ${FV[out][0]}.`, 'sikkert', { klods: '*' }]]); return row([pose(L), col(ST.map(([t, r, f], i) => card([lab(i), text(t, { w: 214 }), choice(['sikkert', 'muligt', 'umuligt'], r, { w: 72, gap: 5, fs: 16, fact: { ...f, i: L.slice().sort().join('') } })], { h: 54, st: 'padding:6px 9px;gap:6px', w: 505 })), 7)], 14); });
      const p2 = part('Hvilken farve tror du, man trækker oftest? Sæt ring.', () => card([choice(vis.map((c) => FV[c][0]), FV[Fx[0]][0], { w: 84, fact: { oftest: L.slice().sort().join('') } }), text('Forklar:'), `<span data-dn-write="1" style="flex:1;height:32px;border-bottom:2px solid #8A857D"></span>`, (note(`der er flest ${FV[Fx[0]][1]} klodser i posen`), '')], { h: 58 }));
      const p3 = part('Træk 10 gange. Læg klodsen tilbage hver gang. Skriv dit gæt først.', () => mid(taulu([['Farve', 'Mit gæt', 'Streger', 'Det skete'], ...vis.map((c) => [FV[c][0], fri(70), fri(230), fri(70)])], { w: 640, h: 46 })));
      const [q4, k4] = kopio([['Passede dit gæt? Hvorfor blev det måske ikke det samme?', 'for eksempel: man kan ikke vide, hvad man trækker, og 10 gange er ikke ret mange'], ['Hvilken farve trak du oftest? Var det den, du troede?', 'barnets eget resultat'], ['Hvad tror du, der sker, hvis du trækker 10 gange til?', 'for eksempel: det bliver nok ikke helt det samme'], ['Sammenlign med en makker. Hvorfor fik I måske ikke det samme?', 'man kan ikke vide, hvad man trækker'], ['Kan man vide, hvilken farve der kommer næste gang? Forklar.', 'nej, men man kan vide, hvilken farve der er flest af']]), p4 = part(q4, () => lines(2, '', k4));
      return { html: [p1, p2, p3, p4] };
    }
    if (level === 2) {
      const [A1, B1, C1] = kopio([[{ r: 8, b: 2 }, { r: 5, b: 5 }, { r: 1, b: 9 }], [{ g: 9, n: 1 }, { g: 2, n: 8 }, { g: 5, n: 5 }], [{ b: 5, g: 5 }, { b: 9, g: 1 }, { b: 2, g: 8 }], [{ n: 2, r: 8 }, { n: 9, r: 1 }, { n: 5, r: 5 }], [{ b: 5, r: 5 }, { b: 1, r: 9 }, { b: 8, r: 2 }]]), ps = [A1, B1, C1], at = spot(0, 3, 'pose'), R = ps[at], [c1, c2] = Object.keys(A1), bias = R[c1] - 5, n1 = 10 + (bias > 0 ? ri(6, 8) : bias < 0 ? -ri(6, 8) : pick([-1, 1])), n2 = 20 - n1, x = nimi(0);
      const p1 = part(`${x.n} har trukket 20 gange fra en af poserne. Hvilken pose var det nok? Sæt ring.`, () => card([mid(taulu([['Farve', 'Streger', 'Antal'], ...[[c1, n1], [c2, n2]].map(([c, n]) => { page().lab = ''; return [FV[c][0], streger(n), eq(`[${n}]`, { plain: 1, w: 48, h: 32, key: `${FV[c][0]} ${n}`, why: `${n} = ${n}` })]; })], { w: 330, h: 38 })), ...[0, 1, 2].map((i) => col([text('ABC'[i], { st: 'text-align:center' }), pose(fyld(ps[i]), 150, 100)], 1, 'align-items:center'))], { st: 'padding:9px 8px;gap:7px' }) + `<div style="height:8px"></div>` + card([choice(['A', 'B', 'C'], 'ABC'[at], { w: 54, fact: { nokpose: ps.map((q) => [q[c1], q[c2]]), fik: [n1, n2] } }), text('Forklar:'), `<span data-dn-write="1" style="flex:1;height:32px;border-bottom:2px solid #8A857D"></span>`, (note(`der blev trukket ${n1} ${FV[c1][1]} og ${n2} ${FV[c2][1]}, og det passer bedst med pose ${'ABC'[at]}`), '')], { h: 56 }));
      const p2 = part('Slå 30 gange med en terning. Skriv dit gæt først.', () => mid(taulu([['Tal', '1', '2', '3', '4', '5', '6'], ['Mit gæt', ...Array.from({ length: 6 }, () => fri(56, 30))], ['Streger', ...Array.from({ length: 6 }, () => fri(72, 36))], ['Det\u00a0skete', ...Array.from({ length: 6 }, () => fri(56, 30))]], { side: 1, w: 660, h: 36 })));
      const [q3, k3] = kopio([['Hvilket tal kom oftest? Hvorfor blev det ikke præcis som dit gæt?', 'man kan ikke vide, hvad man slår; alle tal har lige store chancer, men det bliver sjældent helt lige mange'], ['Hvor mange gange skulle hvert tal komme, hvis det blev helt lige? Blev det sådan?', '5 gange, for 30 : 6 = 5; det sker næsten aldrig'], ['Sammenlign med en makker. Hvorfor fik I ikke det samme?', 'man kan ikke vide, hvad man slår'], ['Hvilket tal kom færrest gange? Er det sværere at slå end de andre?', 'nej, alle sider har lige store chancer'], ['Hvor stor er forskellen på det tal, der kom flest gange, og det, der kom færrest?', 'barnets egne tal trukket fra hinanden']]), p3 = part(q3, () => lines(1, '', k3));
      const [cl, cr, cw] = kopio([['Jeg har ikke slået en 6’er i lang tid. Så kommer den helt sikkert næste gang.', 'nej', 'nej: terningen husker ikke de gamle slag'], ['Det er lige så let at slå en 1’er som en 6’er.', 'ja', 'ja: alle sider har lige store chancer'], ['Man kan slå en 6’er tre gange i træk.', 'ja', 'ja: det sker ikke så tit, men det kan ske'], ['Hvis jeg slår 6 gange, får jeg altid alle seks tal.', 'nej', 'nej: et tal kan komme flere gange, og så mangler der et andet'], ['Det er umuligt at slå en 7’er med en terning.', 'ja', 'ja: der er kun tallene fra 1 til 6']]);
      const p4 = part(`${nimi(1).n} siger: »${cl}« Er det rigtigt? Forklar.`, () => col([choice(['ja', 'nej'], cr, { w: 88, fact: { vaite: cl } }), lines(1, '', cw)], 5));
      return { html: [p1, p2, p3, p4] };
    }
    const maader = (s) => { const L = []; for (let i = 1; i <= 6; i++) if (s - i >= 1 && s - i <= 6) L.push([i, s - i]); return L; };
    const [s1, s2, s3] = kopio([[7, 3, 11], [4, 7, 12], [6, 2, 7], [3, 8, 10], [7, 5, 12]]);
    const ord = [s1, s2, s3], p1 = part('Du slår med en rød og en blå terning. Skriv alle måder, man kan få summen på.', () => { const at0 = page().keys.length, html = mid(taulu([['Sum', 'Rød + blå', 'Antal måder'], ...ord.map((s) => { return [String(s), fri(380, 38), eq(`[${maader(s).length}]`, { plain: 1, w: 48, h: 34, key: `${maader(s).length} ${maader(s).length === 1 ? 'måde' : 'måder'}`, why: `${maader(s).length} = ${maader(s).length}` }).replace('data-dn-key=', `${fact({ maader: s })} data-dn-key=`)]; })], { w: 660, h: 52, cw: [70, 420, 130] })); page().keys.splice(at0); note(ord.map((s, i) => `${i ? 'Sum' : 'sum'} ${s}: ${maader(s).map((m) => m.join(' + ')).join(', ')}; ${maader(s).length} ${maader(s).length === 1 ? 'måde' : 'måder'}`).join('. ')); return html; });
    const mx = Math.max(...ord.map((s) => maader(s).length)), best = ord.find((s) => maader(s).length === mx), p2 = part('Hvilken af de tre summer tror du kommer oftest? Sæt ring.', () => card([choice(ord.map(String), String(best), { w: 60, fact: { flest: ord } }), text('Forklar:'), `<span data-dn-write="1" style="flex:1;height:32px;border-bottom:2px solid #8A857D"></span>`, (note(`summen ${best} kan laves på flest måder`), '')], { h: 56 }));
    const p3 = part('Slå 30 gange med to terninger. Sæt en streg for hver sum.', () => mid(taulu([['Sum', ...Array.from({ length: 11 }, (_, i) => String(i + 2))], ['Streger', ...Array.from({ length: 11 }, () => fri(35, 70))], ['Antal', ...Array.from({ length: 11 }, () => fri(35, 30))]], { side: 1, w: W - 4, h: 42, fs: 15 })));
    const [q4, k4] = kopio([['Passede det med dit gæt? Hvorfor er resultatet ikke ens, når andre prøver?', 'man kan ikke vide, hvad man slår; med flere slag kommer de midterste summer som regel oftest'], ['Hvilke summer kom slet ikke eller næsten ikke? Hvorfor mon?', 'for eksempel 2 og 12: de kan kun laves på en måde'], ['Læg en makkers slag til dine. Hvilken sum kom oftest nu?', 'som regel en af de midterste summer'], ['Hvorfor kan summen aldrig blive 1?', 'den mindste sum er 1 + 1 = 2'], ['Hvorfor kan summen aldrig blive 13?', 'den største sum er 6 + 6 = 12']]), p4 = part(q4, () => lines(2, '', k4));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-244 */
const flise = (x, y, u) => rect(x, y, u, u, { f: '#9CCBE6', c: INK, w: 1.6 });
/** more figures that grow, added to the drawing file's list (only this batch reads it) */
Object.assign(FIGUR, {
  sekskanter: { a: 5, b: 1, ting: 'pinde', f: (n, u) => { const h = u * 0.866, pind = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { c: '#B4752A', w: 4.2 }), y = [4, 4 + u / 2, 4 + 1.5 * u, 4 + 2 * u]; let b = pind(4, y[1], 4, y[2]); for (let i = 0; i < n; i++) { const x = 4 + 2 * h * i; b += pind(x, y[1], x + h, y[0]) + pind(x + h, y[0], x + 2 * h, y[1]) + pind(x + 2 * h, y[1], x + 2 * h, y[2]) + pind(x + 2 * h, y[2], x + h, y[3]) + pind(x + h, y[3], x, y[2]); } return [2 * h * n + 8, 2 * u + 8, b]; } },
  bro: { a: 2, b: 3, ting: 'fliser', f: (n, u) => { let b = ''; for (let j = 0; j < 3; j++) b += flise(2 + j * u, 2, u); for (let i = 1; i <= n; i++) b += flise(2, 2 + i * u, u) + flise(2 + 2 * u, 2 + i * u, u); return [3 * u + 4, (n + 1) * u + 4, b]; } },
  gryde: { a: 2, b: 4, ting: 'fliser', f: (n, u) => { let b = ''; for (let j = 0; j < 4; j++) b += flise(2 + j * u, 2 + n * u, u); for (let i = 0; i < n; i++) b += flise(2, 2 + i * u, u) + flise(2 + 3 * u, 2 + i * u, u); return [4 * u + 4, (n + 1) * u + 4, b]; } },
  mur: { a: 4, b: 0, ting: 'fliser', f: (n, u) => { let b = ''; for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) b += flise(2 + j * u, 2 + i * u, u); return [4 * u + 4, n * u + 4, b]; } },
  anker: { a: 3, b: 2, ting: 'fliser', f: (n, u) => { const c = 2 + n * u; let b = flise(c, c, u) + flise(c, c + u, u); for (let i = 1; i <= n; i++) b += flise(c - i * u, c, u) + flise(c + i * u, c, u) + flise(c, c - i * u, u); return [(2 * n + 1) * u + 4, (n + 2) * u + 4, b]; } },
});
const U0 = { kvadrater: 40, sekskanter: 32, trekanter: 48, huse: 26, hjoerne: 24, taarne: 24, kryds: 13, tretaarn: 24, vinge: 16, bro: 22, gryde: 21, mur: 22, anker: 15 };
const nav = (html, t) => col([html, text(t, { fs: 16, st: 'text-align:center' })], 5, 'align-items:center;justify-content:flex-end');
const raekke = (k, L, u) => L.map((n) => nav(figur(k, n, u || U0[k]), `Figur ${n}`));
const papir = (k, c, r, w) => (FIGUR[k].ting === 'fliser' ? shows(A.paper(c, r, U0[k] > 15 ? U0[k] : 15, {}), { tegnfig: k }) : shows(`<div data-dn-box style="width:${w}px;height:${r * 19}px;border:2px dashed #C9C0B0;border-radius:10px;box-sizing:border-box;background:#fff"></div>`, { tegnfig: k }));
const tabl = (k, N, giv = []) => { const t = FIGUR[k].ting, at0 = page().keys.length, html = mid(taulu([['Figur', ...N.map(String)], [`Antal ${t}`, ...N.map((n) => { return giv.includes(n) ? String(antal(k, n)) : eq(`[${antal(k, n)}]`, { plain: 1, w: 50, h: 34, key: `${antal(k, n)}`, why: `${FIGUR[k].a} · ${n} + ${FIGUR[k].b < 0 ? 0 : FIGUR[k].b}${FIGUR[k].b < 0 ? ` − ${-FIGUR[k].b}` : ''} = ${antal(k, n)}` }); })]], { side: 1, w: Math.min(W, 160 + N.length * 84), h: 44, fact: { figtabel: [k, N] } })), K0 = page().keys; K0.splice(at0); page().lab = ''; note(N.filter((n) => !giv.includes(n)).map((n) => `figur ${n}: ${antal(k, n)}`).join(', ')); return html; };
const figurfoelge = {
  mode: 'figurfoelge', title: 'Figurfølger: tegn den næste figur',
  how: {
    1: 'Byg figurerne med klodser eller ispinde. Barnet peger på det nye i hver figur, før det tegner den næste.',
    2: 'Spørg: Hvor sidder de nye? Barnet farver det, der kommer til fra figur til figur, og skriver så reglen.',
    3: 'Barnet finder først ud af, hvor mange der kommer til hver gang. Så kan det regne ud, hvor mange gange man skal lægge til for at komme fra figur 1 til figur 10.',
  },
  know: { 1: 'I en figurfølge vokser figurerne efter en regel. Her kommer der lige mange til hver gang.', 2: 'I en figurfølge vokser figurerne efter en regel. Her kommer der lige mange til hver gang.', 3: 'Fra figur 1 til figur 10 er der 9 spring. Man kan lægge til 9 gange eller gange med 9.' },
  fn(level) {
    if (level === 1) {
      const [k, k2] = kopio([['trekanter', 'taarne'], ['bro', 'gryde'], ['tretaarn', 'hjoerne'], ['gryde', 'bro'], ['hjoerne', 'taarne']]), t = FIGUR[k].ting, u2 = U0[k2] * 0.8;
      const p1 = part('Se, hvordan figurerne vokser. Tegn figur 4.', () => { note(`figur 4 har ${antal(k, 4)} ${t}`); return card([...raekke(k, [1, 2, 3]), nav(papir(k, 9, 7, 200), 'Figur 4')], { st: 'padding:12px 14px;justify-content:space-between;align-items:flex-end' }); });
      const p2 = part(`Hvor mange ${t} er der i hver figur? Skriv i tabellen.`, () => tabl(k, [1, 2, 3, 4, 5]));
      const p3 = part(`Hvor mange ${t} kommer der til hver gang?`, () => vast(FIGUR[k].a, t, `${antal(k, 3)} − ${antal(k, 2)} = ${FIGUR[k].a}`));
      const S = seat(4, kopio([[3, 5], [5, 6], [3, 5], [6, 5], [2, 5]]), spot(0, 3, 'n')), p4 = part('Her er en anden figurfølge. Hvilken figur er den næste? Sæt ring om bogstavet.', () => { return card([...raekke(k2, [1, 2, 3], u2), `<span style="width:2px;height:110px;background:#CFC6B5"></span>`, ...S.map((n, i) => nav(figur(k2, n, u2), 'ABC'[i])), choice(['A', 'B', 'C'], 'ABC'[S.indexOf(4)], { stack: 1, w: 42, fact: { naeste: [k2, S] } })], { st: 'padding:12px 12px;justify-content:space-between;align-items:flex-end' }); });
      return { html: [p1, p2, p3, p4] };
    }
    if (level === 2) {
      const [k, k2] = kopio([['kvadrater', 'mur'], ['kryds', 'tretaarn'], ['anker', 'kvadrater'], ['mur', 'vinge'], ['vinge', 'kryds']]), t = FIGUR[k].ting, t2 = FIGUR[k2].ting;
      const p1 = part('Se, hvordan figurerne vokser. Tegn figur 4.', () => { note(`figur 4 har ${antal(k, 4)} ${t}`); return card([...raekke(k, [1, 2, 3]), nav(papir(k, k === 'kryds' ? 11 : k === 'mur' ? 7 : k === 'anker' ? 11 : 11, k === 'kryds' ? 9 : k === 'mur' ? 6 : 7, 196), 'Figur 4')], { st: 'padding:12px 10px;justify-content:space-between;align-items:flex-end' }); });
      const p2 = part(`Hvor mange ${t} er der i hver figur? Skriv i tabellen.`, () => tabl(k, [1, 2, 3, 4, 5, 6]));
      const p3 = part('Skriv reglen færdig.', () => card([text('Der kommer'), box(String(FIGUR[k].a), { w: 54, why: `${antal(k, 3)} − ${antal(k, 2)} = ${FIGUR[k].a}` }), (note(`Der kommer ${FIGUR[k].a} ${t} til hver gang.`), text(`${t} til hver gang.`))], { h: 56 }));
      const p4 = part('Her er figur 2 og 3 i en anden figurfølge. Tegn figur 1, og svar.', () => { return card([nav(papir(k2, k2 === 'kryds' ? 7 : 6, 5, 110), 'Figur 1'), ...raekke(k2, [2, 3]), col([row([lab(0), (note(`figur 1 har ${antal(k2, 1)} ${t2}`), text('Figur 1 har')), box(String(antal(k2, 1)), { w: 50, why: `${antal(k2, 2)} − ${FIGUR[k2].a} = ${antal(k2, 1)}` }), text(`${t2}.`)], 6), row([lab(1), text('Figur 6 har'), box(String(antal(k2, 6)), { w: 50, why: `${antal(k2, 1)} + 5 · ${FIGUR[k2].a} = ${antal(k2, 6)}` }), text(`${t2}.`), (note(`figur 6 har ${antal(k2, 6)} ${t2}`), '')], 6)], 12)], { st: 'padding:12px 12px;justify-content:space-between;align-items:flex-end' }); });
      return { html: [p1, p2, p3, p4] };
    }
    const k = kopio(['sekskanter', 'huse', 'kryds', 'mur', 'anker']), { a, b, ting: t } = FIGUR[k], x = nimi(0), n3 = kopio([9, 8, 9, 12, 7]);
    const p1 = part('Se, hvordan figurerne vokser. Skriv i tabellen.', () => card(row(raekke(k, [1, 2, 3], U0[k]), 40, 'align-items:flex-end;justify-content:center;width:100%'), { st: 'padding:12px 12px' }) + `<div style="height:9px"></div>` + tabl(k, [1, 2, 3, 4, 5]));
    const p2 = part(`Hvor mange ${t} er der i figur 10? Regn uden at tegne, og skriv, hvordan.`, () => { const s = vast(antal(k, 10), t, `${antal(k, 1)} + 9 · ${a} = ${antal(k, 10)}`); return col([s, lines(2, '', `for eksempel: ${antal(k, 1)} + 9 · ${a} = ${antal(k, 10)}`)], 4); });
    const p3 = part(`Hvilken figur har ${antal(k, n3)} ${t}?`, () => card([text('Det er figur nummer'), box(String(n3), { w: 56, why: `${antal(k, 1)} + ${n3 - 1} · ${a} = ${antal(k, n3)}` }), (note(`figur nummer ${n3}`), '')], { h: 56 }));
    const h = kopio([5, 4, 3, 6, 10]), dob = b === 0, p4 = part(`${x.n} siger: »Figur ${2 * h} har dobbelt så mange ${t} som figur ${h}.« Er det rigtigt? Forklar.`, () => col([choice(['ja', 'nej'], dob ? 'ja' : 'nej', { w: 88, why: `2 · ${antal(k, h)} ${dob ? '=' : '>'} ${antal(k, 2 * h)}` }), lines(2, '', `${dob ? 'ja' : 'nej'}: figur ${h} har ${antal(k, h)}, og det dobbelte er ${2 * antal(k, h)}, men figur ${2 * h} har ${antal(k, 2 * h)}`.replace(', men figur', dob ? ', og figur' : ', men figur'))], 5));
    return { html: [p1, p2, p3, p4] };
  },
};
module.exports = { PAGES: { 'G3-288': chance, 'G3-244': figurfoelge }, POSER };
