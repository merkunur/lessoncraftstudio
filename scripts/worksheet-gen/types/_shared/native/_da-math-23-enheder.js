/**
 * _da-math-23-enheder.js: units and fractions of 3. klasse (batch da-math-23, 2026-12-28).
 *   millimeter G3-638 · laengder G3-176 · kilometer G3-639 · gram G3-294 · centiliter G3-180 · dele G2-841
 * Lengths to measure are drawn at real size (1 cm = 96/2.54 px); the teacher page says: print at 100 %.
 */
'use strict';
const K = require('./_da-math-23-kit.js'), G = require('./_da-math-23-art.js');
const { part, lab, card, cols, col, row, text, box, eq, choice, lines, vast, mid, svg, shows, pic, src, taulu, nimi, ri, pick, shuffle, many, deal, kopio, spot, joo, seat, note, page, nf } = K;
const { A, kelloVaaka, dlmitat, murtopalkki, ympyra } = G;
const PRINT = 'Print siden uden at formindske den (100 %), så længderne passer.';
/** value of « 2 m 30 cm » in the smallest unit of the list */
const U = { km: 1e6, m: 1000, dm: 100, cm: 10, mm: 1, kg: 1000, g: 1, l: 1000, dl: 100, cl: 10 };
const vaerdi = (s) => { let t = 0; s.replace(/\u00a0/g, ' ').replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1').replace(/(\d+) (km|dm|cm|mm|kg|dl|cl|m|g|l)\b/g, (_, n, u) => { t += n * U[u]; return ''; }); return t; };
const tegn = (V, n = 2, h = 50) => cols(V.map(([a, b], i) => { const x = vaerdi(a), y = vaerdi(b); return card([lab(i), eq(`${a} [${x < y ? '<' : x > y ? '>' : '='}] ${b}`, { fs: 20 })], { h, st: 'padding:6px 9px;gap:6px' }); }), n);
const lave = (L, o = {}) => cols(L.map((s, i) => card([lab(i), eq(s, (s.match(/\[/g) || []).length > 1 && s.length > 20 && !/dl \+/.test(s) ? { w: 50, fs: 19 } : s.length > 23 && !/= 1 k/.test(s) ? { w: 50, fs: 18 } : { w: o.w || 56, fs: 20 })], { h: o.h || 52, st: 'padding:6px 9px;gap:6px' })), o.n || 2);
const id = (s) => 'x' + s.replace(/[[\] ]/g, '');
const ordne = (L, w = 122) => card(col([row(['<span style="width:22px"></span>', ...L.map((x) => text(x, { fs: 20, w: w, st: 'text-align:center' }))], 14), row(['<span style="width:22px"></span>', eq(L.slice().sort((a, b) => vaerdi(a) - vaerdi(b)).map((x) => `[${x}]`).join(' < '), { w, fs: 20 })], 10)], 8));

/* ------------------------------------------------------------------ G3-638 */
/** a strip of n mm above a ruler of N cm with millimetres, real size */
const baand = (n, N, f) => { const w = N * A.CM + 30; return shows(`<svg xmlns="http://www.w3.org/2000/svg" width="${w.toFixed(1)}" height="62" viewBox="0 0 ${w.toFixed(1)} 62" style="display:block" data-lcs-prim="sk-art"><rect x="8" y="3" width="${(n * A.MM).toFixed(1)}" height="15" rx="1.5" fill="${f}" stroke="#8E5F31" stroke-width="1.2"/><g transform="translate(0 22)">${G.viivain(N, { mm: true })}</g></svg>`, { mitta: [0, n], mm: 1 }); };
const FARVE = ['#F2C14E', '#7FB3E0', '#8CC98A', '#E9ABA5'];
const linje = (mm, labs) => shows(A.segment(mm, { labs, pad: labs ? 20 : 9 }), { jana: mm });
const millimeter = {
  mode: 'millimeter', title: 'Millimeter: mål og tegn præcist',
  how: {
    1: 'Barnet læser først de hele centimeter og tæller så de små streger videre. Den lidt længere streg midt imellem er ved 5 millimeter.',
    2: 'Linjestykket skal begynde ved 0 på linealen, ikke ved linealens kant. En forskel på 1 millimeter er i orden.',
    3: 'Barnet måler hver side for sig og skriver tallene, før det lægger dem sammen. En forskel på 1 millimeter pr. side er i orden.',
  },
  know: `1 centimeter er 10 millimeter. ${PRINT}`,
  fn(level) {
    if (level === 1) {
      const L = many(3, (i) => ri(3, 11) * 10 + [5, ri(1, 4), ri(6, 9)][i], (x) => Math.floor(x / 10));
      const p1 = part('Hvor langt er båndet? Se på linealen.', () => col(shuffle(L).map((n, i) => card(col([row([lab(i), baand(n, 13, FARVE[i])], 8), row([eq(`[${Math.floor(n / 10)}] cm [${n % 10}] mm = [${n}] mm`, { w: 50, fs: 20 })], 0, 'padding-left:32px')], 6), { st: 'padding:8px 10px' })), 8));
      const M = many(6, (i) => { const c = ri(2, 14), m = ri(1, 9); return [`${c} cm = [${c * 10}] mm`, `${c * 10} mm = [${c}] cm`, `${c} cm ${m} mm = [${c * 10 + m}] mm`][i % 3]; }, id);
      const p2 = part('Skriv det tal, der mangler. 1 cm = 10 mm', () => lave(shuffle(M)));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const L = many(4, () => { const n = ri(28, 128); return n % 10 === 0 ? null : n; }, (x) => Math.floor(x / 10)), O = [['A', 'B'], ['C', 'D'], ['E', 'F'], ['G', 'H']];
      const p1 = part('Gæt først, hvilket der er længst. Mål så linjestykkerne med din lineal.', () => col(L.map((n, i) => card([lab(i), `<div style="width:514px;flex-shrink:0">${linje(n, O[i])}</div>`, eq(`[${n}] mm`, { plain: 1, w: 56, why: `${Math.floor(n / 10)} cm ${n % 10} mm = ${n} mm` })], { h: 52, st: 'padding:5px 9px;gap:6px' })), 6));
      const D = many(3, () => { const n = ri(35, 115); return n % 10 === 0 || L.includes(n) ? null : n; }, (x) => Math.floor(x / 10));
      const p2 = part('Tegn linjestykket. Begynd ved punktet.', () => col(D.map((n, i) => { const s = i === 0 ? `${Math.floor(n / 10)} cm ${n % 10} mm` : `${n} mm`; const l = lab(i); note(`linjestykket er ${s} langt`); return card([l, text(s, { w: 124, fs: 20 }), shows(svg(468, 34, `<circle cx="8" cy="17" r="4" fill="${K.T.ink}"/>`, { attr: ' data-lcs-prim="sk-art"' }), { piirra: n })], { h: 54, st: 'padding:5px 9px' }); }), 6));
      const p3 = part('Sæt det rigtige tegn: <, > eller =.', () => tegn(shuffle(many(4, (i) => { const c = ri(3, 9), m = ri(2, 9); return c === m ? null : [[`${c} cm ${m} mm`, `${c * 10 + m} mm`], [`${c} cm ${m} mm`, `${m * 10 + c} mm`], [`${c * 10 + m} mm`, `${c + 1} cm`], [`${c} cm`, `${c}${m} mm`]][i]; }, (x) => x[0])), 2, 46));
      return { html: [p1, p2, p3] };
    }
    // a triangle with sides of whole millimetres at real size (a right angle, so that the third side is exact enough)
    const [a, b, c] = [[45, 60, 75], [33, 56, 65], [39, 52, 65], [36, 77, 85], [48, 55, 73]][(page().v - 1) % 5], u = A.MM;
    const tri = shows(A.figure({ pts: [[0, 0], [0, a], [b, a]], names: ['A', 'B', 'C'], right: [1] }, u, { pad: 32 }), { kolmio: [a, b, c] });
    const p1 = part('Mål trekantens sider. Hvor langt er der hele vejen rundt?', () => card([tri, col([...[['Side AB', a], ['Side BC', b], ['Side CA', c]].map(([t, x]) => row([text(t, { w: 88 }), eq(`[${x}] mm`, { plain: 1, w: 54, key: `${t.replace('S', 's')} ${x} mm`, why: `${x} mm + 0 mm = ${x} mm` })], 6)), row([text('Rundt om', { w: 88 }), eq(`[${a + b + c}] mm`, { plain: 1, w: 60, key: `rundt om ${a + b + c} mm`, why: `${a} + ${b} + ${c} = ${a + b + c}` })], 6)], 6)], { st: 'padding:8px 12px;justify-content:space-between' }));
    const n = ri(56, 98), d = ri(12, 27), big = page().v % 2;
    const p2 = part(`Mål linjestykket AB. Tegn linjestykket CD, som er ${d} mm ${big ? 'længere' : 'kortere'}.`, () => card(col([row([linje(n, ['A', 'B']), eq(`AB = [${n}] mm`, { plain: 1, w: 56, key: `AB = ${n} mm`, why: `${n} mm + 0 mm = ${n} mm` })], 14), row([shows(svg(500, 40, `<circle cx="20" cy="20" r="4" fill="${K.T.ink}"/>` + G.txt(9, 19, 'C', 15), { attr: ' data-lcs-prim="sk-art"' }), { piirra: big ? n + d : n - d }), eq(`CD = [${big ? n + d : n - d}] mm`, { plain: 1, w: 56, key: `CD = ${big ? n + d : n - d} mm`, why: `${n} ${big ? '+' : '−'} ${d} = ${big ? n + d : n - d}` })], 4)], 8), { st: 'padding:9px 10px' }));
    const q = nimi(0), [k, m] = many(1, () => { const x = ri(4, 9), y = ri(2, 8); return x === y ? null : [x, y]; })[0], p3 = part(`${q.n} siger: »${k} cm ${m} mm er ${k + m} mm.« Hvad er gået galt?`, () => col([lines(3, '', `man skal først lave centimeter om til millimeter: ${k} cm er ${k * 10} mm`), row([text('Det er rigtigt sådan:'), eq(`${k} cm ${m} mm = [${k * 10 + m}] mm`, { w: 56 })], 8)], 7));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-176 */
const LT = [['en blyants længde', 'cm'], ['et togs længde', 'm'], ['en myres længde', 'mm'], ['et klasseværelses længde', 'm'], ['en negls tykkelse', 'mm'], ['en bogs bredde', 'cm'], ['et riskorns længde', 'mm'], ['en tallerkens bredde', 'cm'], ['en svømmehals længde', 'm'], ['en skos længde', 'cm']];
const laengder = {
  mode: 'laengder', title: 'Meter, centimeter og millimeter',
  how: {
    1: 'Vis rigtige mål: En meter er cirka et langt skridt for en voksen, en centimeter er bredden af en finger, og en millimeter er det mindste mellemrum på linealen. Gæt altid, før I måler.',
    2: 'Når enheden bliver mindre, bliver tallet større. Sig højt: Der går 100 centimeter på en meter og 10 millimeter på en centimeter.',
    3: 'Lav først alle længder om til den samme enhed. En decimeter er 10 centimeter, cirka så bred som en hånd.',
  },
  know: { 1: '1 m = 100 cm = 1.000 mm. 1 cm = 10 mm.', 2: '1 m = 100 cm = 1.000 mm. 1 cm = 10 mm.', 3: '1 m = 10 dm = 100 cm = 1.000 mm. Decimeter bruger man ikke så tit til daglig, men den gør det nemt at forstå både liter og meter.' },
  fn(level) {
    if (level === 1) {
      const D = shuffle(['m', 'cm', 'mm'].flatMap((u) => deal(LT.filter((t) => t[1] === u), 2, u)));
      const p1 = part('Hvad vil du måle det i? Sæt ring.', () => cols(D.map(([t, u], i) => card(col([row([lab(i), text(t)], 6), choice(['mm', 'cm', 'm'], u, { w: 60, gap: 8, fact: { yksikko: t } })], 7), { st: 'padding:8px 10px' })), 2));
      const p2 = part('Skriv de tal, der mangler.', () => card(row([text('1 m', { fs: 21 }), ...['[100] cm', '[1.000] mm'].map((s, i) => text('=', { fs: 22 }) + eq(s, { plain: 1, w: i ? 76 : 60, why: `1 m = ${s.replace(/[[\]]/g, '')}` }))], 14, 'justify-content:center;width:100%'), { h: 58 }));
      const M = many(4, (i) => { const n = ri(2, 9); return [`${n} m = [${n * 100}] cm`, `${n} cm = [${n * 10}] mm`, `${n * 100} cm = [${n}] m`, `${n * 10} mm = [${n}] cm`, `${n + 9} cm = [${(n + 9) * 10}] mm`, `${n + 1} m = [${(n + 1) * 100}] cm`][i]; }, id);
      const p3 = part('Skriv det tal, der mangler.', () => lave(shuffle(M), { h: 48 }));
      const own = kopio([['længden af din blyant', 'bredden af din negl', 'cm', 'mm'], ['længden af din saks', 'bredden af en mønt', 'cm', 'mm'], ['længden af dit penalhus', 'bredden af en knap', 'cm', 'mm'], ['højden af din bog', 'tykkelsen af din blyant', 'cm', 'mm'], ['bredden af dit bord', 'tykkelsen af et viskelæder', 'cm', 'mm']]), fri = (e) => row([box(null, { w: 90, h: 28 }), text(e)], 6, 'justify-content:center');
      const p4 = part('Gæt først. Mål så.', () => mid(taulu([['Det skal du måle', 'Mit gæt', 'Jeg målte'], [own[0], fri(own[2]), fri(own[2])], [own[1], fri(own[3]), fri(own[3])]], { w: 640, h: 36 })));
      return { html: [p1, p2, p3, p4] };
    }
    if (level === 2) {
      const f = [() => { const m = ri(1, 4), c = ri(3, 95); return `${m} m ${c} cm = [${m * 100 + c}] cm`; }, () => { const c = ri(2, 12), m = ri(1, 9); return `${c} cm ${m} mm = [${c * 10 + m}] mm`; }, () => { const c = ri(2, 12), m = ri(1, 9); return `${c * 10 + m} mm = [${c}] cm [${m}] mm`; }, () => { const m = ri(2, 5), c = ri(12, 95); return `${m * 100 + c} cm = [${m}] m [${c}] cm`; }, () => { const m = ri(1, 4), c = ri(1, 9); return `${m} m ${c} cm = [${m * 100 + c}] cm`; }, () => { const n = ri(13, 40); return `${n} cm = [${n * 10}] mm`; }, () => { const n = ri(13, 40); return `${n * 10} mm = [${n}] cm`; }, () => { const n = ri(2, 6); return `${nf(n * 1000)} mm = [${n}] m`; }];
      const p1 = part('Skriv de tal, der mangler.', () => lave(shuffle(many(8, (i) => f[i](), id)), { h: 50, w: 54 }));
      const V = many(6, (i) => { const n = ri(2, 8); return [[`${n} m`, `${n * 100} cm`], [`${n} m`, `${n * 100 + pick([-50, 8])} cm`], [`${n} cm`, `${n * 10 + pick([-4, 6])} mm`], [`1 m ${n} cm`, `1${n}0 cm`], [`${n} cm ${n + 1} mm`, `${n}${n + 1} mm`], [`${n * 10} cm`, `${n} m`]][i]; }, (x) => x[0]);
      const p2 = part('Sæt det rigtige tegn: <, > eller =.', () => tegn(shuffle(V), 2, 48));
      const n = nimi(0), [a, c, k, b] = kopio([[3, 0, 4, 32], [2, 60, 0, 0], [5, 0, 3, 45], [3, 25, 0, 0], [4, 75, 0, 0]]), T = [[`Et bræt er ${a} m langt. ${n.n} saver ${c} cm af. Hvor langt er brættet nu?`, a * 100 - c, `${a} m − ${c} cm = ${a * 100 - c} cm`], [`Der står ${k} kasser ved siden af hinanden. Hver kasse er ${b} cm bred. Hvor lang er rækken?`, k * b, `${k} · ${b} = ${k * b}`], [`Et reb er ${a} m langt. ${n.n} klipper ${c} cm af. Hvor langt er rebet nu?`, a * 100 - c, `${a} m − ${c} cm = ${a * 100 - c} cm`], [`Der hænger ${k} billeder ved siden af hinanden. Hvert billede er ${b} cm bredt. Hvor lang er rækken?`, k * b, `${k} · ${b} = ${k * b}`], [`Et stykke stof er ${a} m langt. ${n.g} mor klipper ${c} cm af. Hvor langt er stoffet nu?`, a * 100 - c, `${a} m − ${c} cm = ${a * 100 - c} cm`]], tt = kopio([1, 0, 3, 2, 4]);
      const p3 = part('Læs, regn, og skriv svaret i centimeter.', () => card([text(T[tt][0], { w: 460 }), vast(T[tt][1], 'cm', T[tt][2])], { h: 76, st: 'padding:9px 10px;justify-content:space-between' }));
      return { html: [p1, p2, p3] };
    }
    const k = ri(2, 5), O = many(1, () => { const L = [`${k} dm`, `${k * 10 + ri(2, 9)} cm`, `${k * 100 - ri(1, 9) * 10} mm`, `${k * 10 - ri(11, 15)} cm`]; return new Set(L.map(vaerdi)).size < 4 ? null : L; }, () => 'o')[0];
    const p1 = part('Skriv længderne i rækkefølge fra kortest til længst. 1 dm = 10 cm', () => ordne(K.sekoita(O, vaerdi)));
    const f = [() => { const m = ri(1, 3), c = ri(2, 9) * 10, d = ri(1, 9); return [`${m} m ${c} cm + ${d} dm`, m * 100 + c + d * 10, 'cm']; }, () => { const c = ri(4, 9), m = ri(1, 9), z = ri(11, 28); return [`${c} cm ${m} mm + ${z} mm`, c * 10 + m + z, 'mm']; }, () => { const m = ri(2, 4), d = ri(3, 9); return [`${m} m − ${d} dm`, m * 10 - d, 'dm']; }, () => { const d = ri(3, 8), c = ri(4, 19); return [`${d} dm − ${c} cm`, d * 10 - c, 'cm']; }];
    const p2 = part('Regn. Se efter, hvilken enhed svaret skal have.', () => lave(many(4, (i) => f[i](), (x) => x[0]).map(([t, v, u]) => `${t} = [${v}] ${u}`), { h: 56, w: 60 }));
    const r = ri(2, 4), s = ri(2, 6), st = K.yksi([['Et stykke garn', 'langt'], ['Et bånd', 'langt'], ['En snor', 'lang'], ['Et reb', 'langt'], ['En strimmel papir', 'lang']], 'garn');
    const p3 = part('Løs opgaven. Skriv alle dine regnestykker.', () => card([col([text(`${st[0]} er ${r * 3} dm ${st[1]}. Det bliver klippet i tre lige lange stykker. Så bliver der klippet ${s} cm af det ene stykke. Hvor langt er det stykke nu?`.replace(/^(En .*?)\. Det bliver/, '$1. Den bliver'), { w: 340 }), vast(r * 10 - s, 'cm', `${r * 3} dm : 3 − ${s} cm = ${r * 10 - s} cm`)], 8), K.grid(14, 6)], { st: 'padding:10px 12px;justify-content:space-between' }));
    const n = nimi(0), w = K.yksi([2, 3, 4, 5, 6], 'dm'), yes = page().v % 2 === 0, p4 = part(`${n.n} siger: »${w} dm er ${w * (yes ? 100 : 10)} mm.« Er det rigtigt? Forklar.`, () => col([choice(['ja', 'nej'], yes ? 'ja' : 'nej', { w: 88, why: yes ? `${w} dm = ${w * 100} mm` : `${w} dm > ${w * 10} mm` }), lines(2, '', `${yes ? 'ja' : 'nej'}: ${w} dm er ${w * 10} cm, og det er ${w * 100} mm`)], 6));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-639 */
/** a straight road with places and the distances between them (not to scale) */
/** the road in true proportion: the distances on the map are as long as the numbers say */
function vej3(P, d) { const n = P.length, w = 620, D = d.reduce((a, b) => a + b, 0), x = (i) => Math.round((50 + (w - 100) * d.slice(0, i).reduce((a, b) => a + b, 0) / D) * 10) / 10, y = 46; let b = G.line(x(0), y, x(n - 1), y, { c: '#8D8579', w: 9 }); P.forEach((p, i) => { b += G.circ(x(i), y, 9, { f: '#FFFFFF', w: 3 }) + G.txt(x(i), 16, p, 16); if (i) b += G.txt((x(i - 1) + x(i)) / 2, y + 24, `${nf(d[i - 1])}\u00a0m`, 16, { fill: K.T.teal }); }); return shows(svg(w, 84, b, { attr: ' data-lcs-prim="sk-art"' }), { tie: d, paikat: P }); }
const kilometer = {
  mode: 'kilometer', title: 'Hvor langt er en kilometer?',
  how: {
    1: 'Find en tur på en kilometer, som barnet kender, for eksempel til skole eller til stranden, og gå den sammen. Hvor mange minutter tog det?',
    2: 'Når man har 1.000 meter, har man en kilometer. Barnet lægger først meterne sammen og laver dem så om.',
    3: 'Barnet tegner en lille skitse af turen og skriver længderne på. Svaret skal være i kilometer og meter.',
  },
  know: 'En kilometer er 1.000 meter. Det tager cirka 12-15 minutter at gå en kilometer.',
  fn(level) {
    if (level === 1) {
      const E = [['gangen på skolen', 'm'], ['turen fra København til Odense', 'km'], ['bassinet i svømmehallen', 'm'], ['sejlturen fra Rønne til Køge', 'km'], ['en fodboldbane', 'm'], ['togturen fra Aarhus til Aalborg', 'km'], ['skolens gymnastiksal', 'm'], ['turen over Storebæltsbroen', 'km']];
      const D = shuffle([...deal(E.filter((x) => x[1] === 'm'), 2, 'm'), ...deal(E.filter((x) => x[1] === 'km'), 2, 'k')]);
      if (D.every((q, i) => !i || q[1] !== D[i - 1][1])) D.push(D.splice(2, 1)[0]);
      const p1 = part('Måler man længden i meter eller i kilometer? Sæt ring.', () => col(D.map(([t, u], i) => card([lab(i), text(t, { w: 340 }), choice(['meter', 'kilometer'], u === 'm' ? 'meter' : 'kilometer', { w: 110, gap: 8, fact: { yksikko: t } })], { h: 50, st: 'padding:6px 10px' })), 7));
      const M = many(6, () => ri(1, 9) * 100, (x) => x);
      const p2 = part('Hvor mange meter mangler der til en kilometer?', () => lave(M.map((x) => `${x} m + [${1000 - x}] m = 1 km`), { w: 62, h: 52 }));
      const p3 = part('Skriv det tal, der mangler. 1 km = 1.000 m', () => lave(shuffle(many(4, (i) => { const n = ri(2, 9); return i % 2 ? `${nf(n * 1000)} m = [${n}] km` : `${n} km = [${nf(n * 1000)}] m`; }, id)), { w: 76, h: 52 }));
      const k = kopio([2, 4, 3, 5, 6]);
      const p4 = part('Det tager 15 minutter at gå 1 km. Hvor lang tid tager turen?', () => card([text(`${k} km:`, { w: 70, fs: 20 }), eq(`[${k}] · 15 = [${k * 15}]`, { w: 52 }), text('minutter')], { h: 54 }));
      return { html: [p1, p2, p3, p4] };
    }
    if (level === 2) {
      const f = (i) => { const k = ri(1, 7), m = i === 2 ? ri(1, 9) * 10 : ri(1, 19) * 50; if (m % 1000 === 0) return null; return i % 2 ? `${nf(k * 1000 + m)} m = [${k}] km [${m}] m` : `${k} km ${m} m = [${nf(k * 1000 + m)}] m`; };
      const p1 = part('Skriv de tal, der mangler. 1 km = 1.000 m', () => lave(shuffle(many(6, f, id)), { w: 70, h: 50 }));
      const PL = shuffle(['Hjem', 'Skole', 'Butik', 'Bibliotek', 'Strand', 'Kiosk']).slice(0, 4), d = kopio([[300, 900, 400], [800, 700, 400], [500, 800, 900], [600, 500, 400], [700, 900, 500]]);
      const F1 = { Hjem: 'hjemmefra', Skole: 'fra skolen', Butik: 'fra butikken', Bibliotek: 'fra biblioteket', Strand: 'fra stranden', Kiosk: 'fra kiosken' }, F2 = { Hjem: 'og hjem', Skole: 'til skolen', Butik: 'til butikken', Bibliotek: 'til biblioteket', Strand: 'til stranden', Kiosk: 'til kiosken' }, s = d[0] + d[1] + d[2];
      const Km = (a, b, x, w, i) => card([lab(i), text(`Turen ${F1[PL[a]]} ${F2[PL[b]]}`, { w: 286 }), eq(`[${nf(x)}] m${x > 1000 ? ` = [${Math.floor(x / 1000)}] km [${x % 1000}] m` : ''}`, { plain: x < 1001 ? 1 : 0, w: 64, fs: 19, why: w }).replace('data-dn-plain="0"', '')], { h: 54, st: 'padding:7px 9px;gap:7px' });
      const p2 = part('Se på kortet. Hvor lang er turen?', () => col([mid(vej3(PL, d)), Km(0, 2, d[0] + d[1], `${d[0]} + ${d[1]} = ${d[0] + d[1]}`, 0), Km(1, 3, d[1] + d[2], `${d[1]} + ${d[2]} = ${d[1] + d[2]}`, 1), Km(0, 3, s, `${d[0]} + ${d[1]} + ${d[2]} = ${s}`, 2)], 7));
      const V = many(4, (i) => { const k = ri(2, 6); return [[`${k} km`, `${k * 100} m`], [`${k} km 50 m`, `${nf(k * 1000 + 500)} m`], [`${nf(k * 1000 + 200)} m`, `${k} km 200 m`], [`${k * 100} m`, `1 km`]][i]; }, (x) => x[0]);
      const p3 = part('Sæt det rigtige tegn: <, > eller =.', () => tegn(shuffle(V), 2, 48));
      return { html: [p1, p2, p3] };
    }
    const n = nimi(0), m = nimi(1), [L, k, w] = kopio([[1500, 3, 800], [2500, 2, 900], [1200, 3, 600], [2300, 2, 500], [1400, 2, 700]]), tot = L * k, km = (x) => `${Math.floor(x / 1000)} km${x % 1000 ? ` ${x % 1000} m` : ''}`;
    const days = 5, q = 2 * w * days, [vejen, goer] = K.yksi([['En sti i skoven', 'løber'], ['En løberute', 'løber'], ['En natursti', 'går'], ['En cykelrute', 'cykler'], ['Vejen rundt om søen', 'går']], 'rute'), hen = K.yksi(['Der er … til skole. N går i skole', 'Der er … til biblioteket. N går på biblioteket', 'Der er … til legepladsen. N går hen på legepladsen', 'Der er … til stranden. N går til stranden', 'Der er … til fodboldbanen. N går hen på fodboldbanen'], 'hen').replace('…', `${w} m`).replace('N', m.n);
    const p1 = part('Læs, regn, og skriv svaret.', () => col([
      card(col([row([lab(0), text(`${vejen} er ${km(L)} lang. ${n.n} ${goer} den ${k} gange. Hvor langt ${goer} ${n.n}?`, { w: 600 })]), row([eq(`[${nf(tot)}] m = [${Math.floor(tot / 1000)}] km [${tot % 1000}] m`, { w: 70, fs: 20, why: `${k} · ${L} = ${tot}` })], 0, 'padding-left:32px')], 7)),
      card(col([row([lab(1), text(`${hen} og hjem igen i fem dage. Hvor langt er det i alt?`, { w: 600 })]), row([eq(`[${nf(q)}] m = [${Math.floor(q / 1000)}] km [${q % 1000}] m`, { w: 70, fs: 20, why: `${days} · 2 · ${w} = ${q}` })], 0, 'padding-left:32px')], 7))], 8));
    const [sa, s, ting = 'skridt'] = kopio([['Når et barn går 100 skridt', 50], ['Når et barn løber 100 skridt', 100], ['Når et barn går 100 korte skridt', 40], ['Når et lille barn går 100 skridt', 25], ['Når en voksen løber 100 lange skridt', 125]]), v = 1000 / s;
    const p2 = part(`Hvor mange ${ting} går der på en kilometer?`, () => card(col([text(`${sa}, kommer det cirka ${s} m frem. Hvor mange gange 100 ${ting} skal der til en kilometer?`.replace(/(en voksen .*?), kommer det/, '$1, kommer man'), { w: 640 }), row([eq(`1.000 m : ${s} m = [${v}]`, { w: 54, fs: 20 }), eq(`[${v}] · 100 = [${nf(v * 100)}]`, { w: 70, fs: 20 }), text(ting)], 20)], 8)));
    const x = nimi(2), a = K.yksi([2, 3, 4, 5, 6], 'km'), p3 = part(`${x.n} siger: »${a} km 50 m er ${a}50 m.« Hvad er gået galt?`, () => col([lines(2, '', `en kilometer er 1.000 meter, så ${a} km er ${nf(a * 1000)} m`), row([text('Det er rigtigt sådan:'), eq(`${a} km 50 m = [${nf(a * 1000 + 50)}] m`, { w: 74 })], 8)], 7));
    const O = [`${a} km`, `${nf(a * 1000 + 100)} m`, `${a * 100} m`, `${a} km 50 m`];
    const p4 = part('Skriv længderne i rækkefølge fra kortest til længst.', () => ordne(K.sekoita(O, vaerdi)));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-294 */
const VAEGT = [['en pakke smør', 200, 'g', 'At the Supermarket/butter'], ['et æble', 150, 'g', 'fruits/apple'], ['en cykel', 14, 'kg', 'vehicles/bicycle'], ['en blyant', 6, 'g', 'classroom/pencil'], ['et jordbær', 15, 'g', 'fruits/strawberry'], ['en kat', 4, 'kg', 'animals/cat'], ['et græskar', 3, 'kg', 'vegetables/pumpkin'], ['en banan', 150, 'g', 'fruits/banana'], ['en vaskemaskine', 65, 'kg'], ['en gulerod', 100, 'g', 'vegetables/carrot'], ['en stor hund', 30, 'kg', 'animals/dog']];
const gram = {
  mode: 'gram', title: 'Gram og kilogram: gæt, og vej',
  how: {
    1: 'Hold en pakke smør i den ene hånd og et æble i den anden. Der er 100 gram mellem to streger på vægten. Barnet gætter først og vejer så på en køkkenvægt.',
    2: 'Barnet lægger først lodderne sammen. Når vægten er i balance, vejer maden det samme som lodderne. Hver gang der er 1.000 gram, er der et kilogram.',
    3: 'Lav først alle vægte om til gram. Vej til sidst tre ting derhjemme eller i klassen, og sammenlign med gættene.',
  },
  know: '1 kilogram er 1.000 gram, og et halvt kilo er 500 gram. En liter mælk vejer cirka 1 kg, og en pakke smør vejer tit 200 g. Vægtene på siden er almindelige, afrundede tal.',
  fn(level) {
    if (level === 1) {
      const D = deal(VAEGT.filter((t) => t[3]), 6, 'w');
      const p1 = part('Er det gram eller kilogram? Sæt ring.', () => cols(D.map(([t, k, u, p], i) => card(col([row([lab(i), pic(p, 48), text(t, { fs: 17 })], 6), row([text(`cirka ${k}`, { fs: 18 }), choice(['g', 'kg'], u, { w: 46, gap: 5, fact: { paino: t, luku: k } })], 7)], 7), { st: 'padding:9px 8px' })), 3));
      const C = shuffle(kopio([[600, 700, 800], [100, 400, 700], [300, 600, 900], [200, 500, 900], [300, 400, 500]]));
      const p2 = part('Hvor mange gram viser vægten?', () => cols(C.map((v, i) => card(col([row([lab(i), kelloVaaka(v, 1000, { w: 166, unit: 'g', step: 100, every: 2 })], 2), eq(`[${v}] g`, { plain: 1, w: 62, why: `${v} g + 0 g = ${v} g` })], 7, 'align-items:center;width:100%'), { st: 'padding:8px 5px' })), 3));
      const p3 = part('Hvor mange gram mangler der til et kilogram?', () => lave(many(4, () => { const x = ri(1, 9) * 100; return C.includes(1000 - x) ? null : x; }, (x) => x).map((x) => `${x} g + [${1000 - x}] g = 1 kg`), { w: 62, h: 50 }));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const f = (i) => { const k = ri(1, 6), g = i === 2 ? ri(2, 9) * 10 : ri(1, 19) * 50; return [`${k + 1} kg = [${nf((k + 1) * 1000)}] g`, `${nf(k * 1000 + g)} g = [${k}] kg [${g}] g`, `${k} kg ${g} g = [${nf(k * 1000 + g)}] g`][i % 3]; };
      const p1 = part('Skriv de tal, der mangler. 1 kg = 1.000 g', () => { const L = shuffle(many(5, f, id)); return cols([...L.map((s, i) => card([lab(i), eq(s, (s.match(/\[/g) || []).length > 1 ? { w: 50, fs: 19 } : s.length > 23 ? { w: 50, fs: 18 } : { w: 70, fs: 20 })], { h: 54, st: 'padding:6px 9px;gap:6px' })), card([lab(5), text(kopio(['Et halvt kilo er', 'Halvandet kilo er', 'Et kvart kilo er', 'To og et halvt kilo er', 'Et halvt kilo er'])), eq(`[${kopio(['500', '1.500', '250', '2.500', '500'])}] g`, { plain: 1, w: 62, why: kopio(['1 kg : 2 = 500 g', '1 kg + 500 g = 1.500 g', '1 kg : 4 = 250 g', '2 kg + 500 g = 2.500 g', '1 kg : 2 = 500 g']), key: kopio(['et halvt kilo = 500 g', 'halvandet kilo = 1.500 g', 'et kvart kilo = 250 g', 'to og et halvt kilo = 2.500 g', 'et halvt kilo = 500 g']) })], { h: 54, st: 'padding:6px 9px;gap:6px' })], 2); });
      // food that really weighs this: [picture, how many, the weights on the other pan]
      const Q = { aeble: 'fruits/apple', druer: 'At the Supermarket/grapes', blomkaal: 'vegetables/cauliflower', ost: 'At the Supermarket/cheese', banan: 'fruits/banana', broed: 'At the Supermarket/bread', ananas: 'fruits/pineapple', broccoli: 'vegetables/broccoli', smoer: 'At the Supermarket/butter', kaal: 'vegetables/cabbage', gulerod: 'vegetables/carrot' };
      const B = shuffle(kopio([
        [['aeble', 2, [200, 100]], ['druer', 1, [200, 200]], ['blomkaal', 1, [500, 200]]], [['ost', 1, [100, 100]], ['gulerod', 3, [200, 50]], ['broed', 1, [500, 200]]], [['ananas', 1, [500, 500]], ['broccoli', 1, [200, 200]], ['aeble', 3, [500, 50]]],
        [['smoer', 1, [200]], ['ost', 1, [200, 100]], ['kaal', 1, [500, 500]]], [['gulerod', 2, [100, 100]], ['broed', 1, [500, 100]], ['banan', 2, [200, 100]]],
      ])), summa = (w) => w.reduce((x, y) => x + y);
      const p2 = part('Vægten er i balance. Hvor meget vejer maden?', () => cols(B.map(([q, m, w], i) => card(col([row([lab(i), shows(A.roberval(Array(m).fill(Q[q]), w.map((g) => ({ g, s: w.length > 2 ? 26 : 34 })), 0, src, m > 2 ? { w: 182, h: 136, pic: 36 } : { w: 182, h: 136 }), { punnukset: w, ruoka: q, montako: m })], 0), eq(`[${nf(summa(w))}] g`, { plain: 1, w: 66, why: `${w.join(' + ')} = ${summa(w)}` })], 6, 'align-items:center;width:100%'), { st: 'padding:7px 4px' })), 3));
      const n = nimi(0), [a, b] = kopio([[350, 400], [250, 450], [300, 350], [400, 550], [200, 450]]), S = [[`${n.g} far køber to pakker pasta på 500 g og en pose mel på 2 kg. Hvor meget vejer varerne til sammen?`, 3, 'kg', '2 · 500 g + 2 kg = 3 kg'], [`Der er ${a} g jordbær og ${b} g banan i en skål. Hvor meget frugt er der i alt?`, a + b, 'g', `${a} + ${b} = ${a + b}`], [`Der er 2 kg mel i en pose. ${n.n} bruger ${b} g til boller. Hvor mange gram mel er der tilbage?`, 2000 - b, 'g', `2 kg − ${b} g = ${2000 - b} g`], [`Et æg vejer cirka 60 g. Hvor meget vejer ${a / 50} æg?`, 60 * a / 50, 'g', `${a / 50} · 60 = ${60 * a / 50}`], [`En madpakke vejer ${a} g, og en drikkedunk vejer ${b} g. Hvor meget vejer de til sammen?`, a + b, 'g', `${a} + ${b} = ${a + b}`], [`Der er 1 kg kartofler i en pose. ${n.n} skræller ${b} g af dem. Hvor mange gram er der tilbage i posen?`, 1000 - b, 'g', `1 kg − ${b} g = ${1000 - b} g`], [`En müslibar vejer 50 g. Hvor meget vejer ${a / 50} müslibarer?`, a, 'g', `${a / 50} · 50 = ${a}`], [`${n.g} mor køber en pose gulerødder på 1 kg og to pakker ris på 500 g. Hvor meget vejer varerne til sammen?`, 2, 'kg', '1 kg + 2 · 500 g = 2 kg'], [`Der er 2 kg kattemad i en pose. Katten spiser ${b} g på en uge. Hvor mange gram er der tilbage?`, 2000 - b, 'g', `2 kg − ${b} g = ${2000 - b} g`], [`En stor ost vejer 1 kg. Der bliver skåret ${b} g af. Hvor mange gram ost er der tilbage?`, 1000 - b, 'g', `1 kg − ${b} g = ${1000 - b} g`], [`Der er 1 kg havregryn i en pose. Familien spiser ${b} g. Hvor mange gram er der tilbage?`, 1000 - b, 'g', `1 kg − ${b} g = ${1000 - b} g`], [`Der er ${b} g blåbær og ${a - 50} g hindbær i en kurv. Hvor mange gram bær er der i alt?`, a + b - 50, 'g', `${b} + ${a - 50} = ${a + b - 50}`]];
      const p3 = part('Læs, regn, og skriv svaret.', () => col(((A2, B2) => shuffle([K.yksi(A2, 'fra'), K.yksi(B2, 'til')]))(S.filter((s) => /−/.test(s[3])), S.filter((s) => !/−/.test(s[3]))).map(([t, x, u, w], i) => card([lab(i), text(t, { w: 440 }), vast(nf(x), u, w)], { h: 74, st: 'padding:8px 10px;justify-content:space-between' })), 7));
      return { html: [p1, p2, p3] };
    }
    const n = nimi(0), k = ri(2, 4), T5 = kopio([[`Der er ${k} bøger i en rygsæk. En bog vejer 400 g. Der er også 1 liter vand, som vejer 1 kg. Hvor meget vejer det, der er i rygsækken?`, k * 400 + 1000, `${k} · 400 g + 1 kg = ${k * 400 + 1000} g`], [`Der er ${k + 2} pakker ris i en kasse. En pakke vejer 500 g. Den tomme kasse vejer 100 g. Hvor meget vejer kassen med ris?`, (k + 2) * 500 + 100, `${k + 2} · 500 + 100 = ${(k + 2) * 500 + 100}`], [`Der er ${k} poser mel i en taske. En pose vejer 2 kg. Den tomme taske vejer 100 g. Hvor meget vejer tasken med mel?`, k * 2000 + 100, `${k} · 2 kg + 100 g = ${k * 2000 + 100} g`], [`Der er ${k + 1} pakker pasta i en kasse. En pakke vejer 500 g. Den tomme kasse vejer 200 g. Hvor meget vejer kassen med pasta?`, (k + 1) * 500 + 200, `${k + 1} · 500 + 200 = ${(k + 1) * 500 + 200}`], [`Klassen tager 1 kg æbler og ${k} pakker kiks med på tur. En pakke kiks vejer 300 g. Hvor meget vejer maden i alt?`, k * 300 + 1000, `${k} · 300 g + 1 kg = ${k * 300 + 1000} g`]]);
    const p1 = part('Læs, og regn. Skriv alle dine regnestykker.', () => card([col([text(T5[0], { w: 340 }), eq(`[${nf(T5[1])}] g = [${Math.floor(T5[1] / 1000)}] kg [${T5[1] % 1000}] g`, { w: 64, fs: 20, why: T5[2] })], 9), K.grid(14, 6)], { st: 'padding:10px 12px;justify-content:space-between' }));
    const [a, a1, a2, a3] = kopio([[2, 200, 50, 200], [4, 700, 70, 400], [3, 200, 50, 300], [5, 200, 20, 520], [1, 600, 60, 160]]), O = [`${a} kg`, `${nf(a * 1000 + a1)} g`, `${a} kg ${a2} g`, `${a3} g`];
    const p2 = part('Skriv vægtene i rækkefølge fra lettest til tungest.', () => ordne(K.sekoita(O, vaerdi)));
    const own = kopio([['et penalhus', 'et æble', 'et hæfte'], ['en kop', 'en saks', 'et brød'], ['et viskelæder', 'en bog', 'en sko'], ['en tallerken', 'en banan', 'en hue'], ['en drikkedunk', 'en ske', 'en kartoffel']]);
    const p3 = part('Gæt først. Vej så på en køkkenvægt.', () => mid(taulu([['Det skal du veje', 'Mit gæt', 'Vægten viste'], ...own.map((x) => [x, row([box(null, { w: 90, h: 30 }), text('g')], 6, 'justify-content:center'), row([box(null, { w: 90, h: 30 }), text('g')], 6, 'justify-content:center')])], { w: 640, h: 40 })));
    const m = nimi(1), kg = K.yksi([2, 3, 4, 5, 6], 'kg'), stor = kopio([900, 800, 950, 700, 850]), p4 = part(`${m.n} siger: »${stor} g er mere end ${kg} kg, fordi ${stor} er et større tal.« Hvad er gået galt?`, () => lines(2, '', `enhederne er ikke ens: ${kg} kg er ${nf(kg * 1000)} g, og det er mere end ${stor} g`));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-180 */
const centiliter = {
  mode: 'centiliter', title: 'Liter, deciliter og centiliter',
  how: {
    1: 'Mål vand op med et decilitermål, hæld det i en literkande, og tæl højt. Barnet gætter først, hvor mange deciliter der kan være.',
    2: 'Barnet tænker over, hvor mange hele liter der er, og skriver resten i deciliter. På samme måde går der 10 centiliter på en deciliter.',
    3: 'Kig på flasker og dåser derhjemme: På en dåse sodavand står der tit 33 cl. Lav alt om til centiliter, før I sammenligner.',
  },
  know: '1 l = 10 dl = 100 cl, og 1 dl = 10 cl. Liter forkortes l, deciliter dl og centiliter cl.',
  fn(level) {
    if (level === 1) {
      const B = [['et glas', 'dl', 2, 'kitchen tools/glass'], ['en spand', 'l', 10, 'beach/bucket'], ['en kaffekop', 'dl', 1, 'kitchen tools/cup'], ['et badekar', 'l', 150, 'around the house/bathtub'], ['et krus', 'dl', 3, 'kitchen tools/mug'], ['en gryde', 'l', 3, 'kitchen tools/saucepan'], ['en elkedel', 'l', 2, 'around the house/kettle'], ['en yoghurt', 'dl', 2, 'breakfast/yoghurt']];
      const D = shuffle([...deal(B.filter((x) => x[1] === 'l'), 3, 'l'), ...deal(B.filter((x) => x[1] === 'dl'), 3, 'd')]);
      const p1 = part('Er det liter eller deciliter? Sæt ring.', () => cols(D.map(([t, u, k, p], i) => card(col([row([lab(i), pic(p, 50), text(t, { fs: 17 })], 6), row([text(`cirka ${k}`, { fs: 18 }), choice(['dl', 'l'], u, { w: 46, gap: 5, fact: { tilavuus: t, luku: k } })], 7)], 7), { st: 'padding:9px 8px' })), 3));
      const S = many(4, () => ri(4, 9), (x) => x);
      const p2 = part('Hvor mange deciliter er der? Hvor mange mangler der til en liter?', () => cols(S.map((k, i) => card(col([row([lab(i), dlmitat(k, { u: 26 })], 6), eq(`[${k}] dl + [${10 - k}] dl = 1 l`, { w: 46, fs: 20 })], 7), { st: 'padding:9px 9px' })), 2));
      const p3 = part('Skriv det tal, der mangler. 1 l = 10 dl, og 1 dl = 10 cl', () => lave(shuffle(many(6, (i) => { const n = ri(2, 9), [x, y] = i < 3 ? ['l', 'dl'] : ['dl', 'cl']; return i % 2 ? `${n * 10} ${y} = [${n}] ${x}` : `${n} ${x} = [${n * 10}] ${y}`; }, id)), { n: 3, w: 48, h: 50 }));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const f = (i) => { const l = ri(1, 7), d = ri(1, 9), [x, y] = i < 4 ? ['l', 'dl'] : ['dl', 'cl']; return [`${l} ${x} ${d} ${y} = [${l * 10 + d}] ${y}`, `${l * 10 + d} ${y} = [${l}] ${x} [${d}] ${y}`][i % 2]; };
      const p1 = part('Skriv de tal, der mangler. 1 l = 10 dl, og 1 dl = 10 cl', () => lave(shuffle(many(6, f, id)), { h: 54, w: 50 }));
      const g = [() => { const a = ri(1, 3), b = ri(2, 8), c = ri(1, 9 - b); return `${a} l ${b} dl + ${c} dl = [${a}] l [${b + c}] dl`; }, () => { const a = ri(1, 3), b = ri(6, 9), c = ri(5, 9); return `${a} l ${b} dl + ${c} dl = [${a + 1}] l [${b + c - 10}] dl`; }, () => { const a = ri(1, 3), c = ri(2, 8); return `${a} l − ${c} dl = [${a * 10 - c}] dl`; }, () => { const a = ri(3, 8), c = ri(2, 8); return `${a} dl − ${c} cl = [${a * 10 - c}] cl`; }];
      const p2 = part('Regn.', () => lave(many(4, (i) => { const s = g[i](); return /\[(0|10)\] dl/.test(s) ? null : s; }, id), { h: 54, w: 46 }));
      const R = kopio([['Hindbærsmoothie', [['yoghurt', 6], ['hindbær', 8], ['æblejuice', 2]]], ['Grøntsagssuppe', [['grøntsager', 8], ['vand', 9], ['fløde', 2]]], ['Frugtpunch', [['appelsinjuice', 8], ['æblejuice', 6], ['vand', 4]]], ['Risengrød', [['mælk', 9], ['vand', 5], ['grødris', 2]]], ['Koldskål', [['kærnemælk', 9], ['yoghurt', 6], ['sukker', 1]]]]), k = ri(2, 3), n = nimi(0);
      const p3 = part('Læs listen, og regn.', () => card([shows(taulu([[R[0], 'Mængde'], ...R[1].map(([a, d]) => [a, `${d} dl`])], { w: 250, h: 36 }), { resepti: R[1].map((x) => x[1]) }), col([text(`${n.n} vil lave ${k === 2 ? 'dobbelt' : 'tre gange'} så meget.`, { w: 350 }), ...[R[1][1], R[1][0]].map(([a, d]) => row([text(a, { w: 112, fs: 17 }), eq(`[${d * k}] dl = [${Math.floor(d * k / 10)}] l [${d * k % 10}] dl`, { w: 42, fs: 19, why: `${k} · ${d} = ${d * k}`, key: `${a} ${d * k} dl = ${Math.floor(d * k / 10)} l ${d * k % 10} dl` })], 4))], 8)], { st: 'padding:10px 10px;justify-content:space-between;align-items:center' }));
      const V = many(3, (i) => { const l = ri(1, 4), d = ri(2, 9); return [[`${l} l ${d} dl`, `${l}${d} dl`], [`${l * 10 + d} dl`, `${l + 1} l`], [`${l} dl ${d} cl`, `${l * 10 + (d > 5 ? d - 3 : d + 3)} cl`]][i]; }, (x) => x[0] + x[1]);
      const p4 = part('Sæt det rigtige tegn: <, > eller =.', () => tegn(shuffle(V), 3, 50));
      return { html: [p1, p2, p3, p4] };
    }
    const p1 = part('Skriv de tal, der mangler. 1 l = 100 cl, og 1 dl = 10 cl', () => lave(shuffle(many(6, (i) => { const x = ri(2, 9), y = ri(1, 9); return [`${x} l = [${x * 100}] cl`, `${x} dl = [${x * 10}] cl`, `${x * 100} cl = [${x}] l`, `${x} dl ${y} cl = [${x * 10 + y}] cl`, `1 l ${x * 10} cl = [${100 + x * 10}] cl`, `${x * 10} cl = [${x}] dl`][i]; }, id)), { w: 60, h: 50 }));
    const e = [['et glas', '2 dl', ['2 cl', '2 l']], ['en dåse sodavand', '33 cl', ['33 dl', '33 l']], ['en spand', '10 l', ['10 dl', '10 cl']], ['en lille vandflaske', '50 cl', ['50 l', '50 dl']], ['en gryde', '3 l', ['3 dl', '3 cl']], ['en kaffekop', '1 dl', ['1 cl', '1 l']]];
    const p2 = part('Hvor meget kan der være i? Sæt ring.', () => col(deal(e, 3, 'e').map(([t, r, w], i) => card([lab(i), text(t, { w: 230 }), choice(seat(r, w, spot(i, 3, 'rum')), r, { w: 84, gap: 9, fact: { tilavuus: t } })], { h: 48, st: 'padding:6px 10px' })), 6));
    const O = kopio([['3 dl', '35 cl', '25 cl', '1 l'], ['4 dl', '45 cl', '33 cl', '1 l'], ['6 dl', '65 cl', '50 cl', '2 l'], ['2 dl', '25 cl', '15 cl', '1 l'], ['8 dl', '90 cl', '75 cl', '1 l']]);
    const p3 = part('Skriv i rækkefølge fra mindst til mest.', () => ordne(K.sekoita(O, vaerdi)));
    const n = nimi(0), k = ri(2, 4), T = [[`${n.n} hælder 1 l juice op i glas. Der skal 25 cl i hvert glas. Hvor mange glas bliver der fyldt?`, 4, '1 l : 25 cl = 4', 'glas'], [`Der er 5 dl vand i en flaske. ${n.n} drikker ${k * 5} cl. Hvor mange centiliter er der tilbage?`, 50 - k * 5, `5 dl − ${k * 5} cl = ${50 - k * 5} cl`], [`Der er 1 l vand i en kande. Blomsterne får ${k * 10} cl. Hvor mange centiliter er der tilbage?`, 100 - k * 10, `1 l − ${k * 10} cl = ${100 - k * 10} cl`], [`Der er 33 cl i en dåse sodavand. Hvor mange centiliter er der i ${k} dåser?`, 33 * k, `${k} · 33 = ${33 * k}`], [`5 dl yoghurt bliver delt i skåle. Der er 10 cl i hver skål. Hvor mange skåle bliver det til?`, 5, '5 dl : 10 cl = 5', 'skåle']], T2 = [[`${n.n} drikker ${k + 1} glas vand om dagen. Der er 20 cl i hvert glas. Hvor mange centiliter drikker ${n.n}?`, (k + 1) * 20, `${k + 1} · 20 = ${(k + 1) * 20}`], [`Man blander 1 dl saft med ${k * 15} cl vand. Hvor mange centiliter saftevand bliver det?`, 10 + k * 15, `1 dl + ${k * 15} cl = ${10 + k * 15} cl`], [`Der er 1 l mælk i en karton. Vi bruger 3 dl til boller. Hvor mange centiliter er der tilbage?`, 70, '1 l − 3 dl = 70 cl'], [`En suppe bliver lavet af 8 dl vand og ${k * 10} cl fløde. Hvor mange centiliter er det i alt?`, 80 + k * 10, `8 dl + ${k * 10} cl = ${80 + k * 10} cl`], [`Der er 2 dl shampoo i en flaske. Familien bruger ${k * 3} cl på en uge. Hvor mange centiliter er der tilbage?`, 20 - k * 3, `2 dl − ${k * 3} cl = ${20 - k * 3} cl`]];
    const p4 = part('Læs, regn, og skriv svaret.', () => col([kopio(T), kopio(T2)].map(([t, x, w, u], i) => card([lab(i), text(t, { w: 440 }), vast(x, u || 'cl', w)], { h: 72, st: 'padding:8px 10px;justify-content:space-between' })), 7));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G2-841 */
const NAVN = { 2: 'en halv', 3: 'en tredjedel', 4: 'en fjerdedel', 6: 'en sjettedel', 8: 'en ottendedel' }, stort = (s) => s.charAt(0).toUpperCase() + s.slice(1), TAL = { 2: 'to', 3: 'tre', 4: 'fire', 6: 'seks', 8: 'otte' };
/** a strip without parts: the child divides it; marks for eighths (or thirds, sixths) below help */
const tom = (n, w = 480, marks = 8) => { let b = G.rect(2, 2, w - 4, 32, { f: '#FFFFFF', w: 1.8 }); for (let i = 1; i < marks; i++) b += G.line(2 + (w - 4) * i / marks, 34, 2 + (w - 4) * i / marks, 41, { c: '#8A857D', w: 1.6, cap: 'butt' }); return shows(svg(w, 44, b, { attr: ' data-lcs-prim="sk-art"' }), { jaa: n }); };
const dele = {
  mode: 'dele', title: 'Flere dele, mindre stykker',
  how: {
    1: 'Fold to lige lange strimler papir: den ene i to dele, den anden i fire. Barnet sammenligner, hvilken del der er størst.',
    2: 'Alle strimlerne er lige lange. Når man deler den samme strimmel i flere dele, bliver hver del mindre.',
    3: 'Læg de foldede strimler oven på hinanden, og find de steder, hvor kanterne mødes.',
  },
  know: 'I en brøk fortæller tallet nederst, nævneren, hvor mange lige store dele det hele er delt i. Man kan kun sammenligne delene, når det hele er lige stort.',
  fn(level) {
    if (level === 1) {
      const N = shuffle([2, 3, 4, 8]);
      const p1 = part('Farv en af delene. Hvor stor en del er det? Sæt ring.', () => col(N.map((n, i) => { const w = shuffle([2, 3, 4, 8].filter((x) => x !== n)).slice(0, 2); const l = lab(i); note('en del er farvet'); return card([l, shows(murtopalkki(n, 0, { w: 226, h: 36 }), { varita1: n }), choice(seat(NAVN[n], w.map((x) => NAVN[x]), spot(i, 3, 'n')), NAVN[n], { w: 122, gap: 5, fs: 16, fact: { osa: n } })], { h: 62, st: 'padding:7px 9px;gap:8px' }); }), 7));
      const P = many(3, () => { const [a, b] = shuffle([2, 3, 4, 8]).slice(0, 2); return [a, b]; }, ([a, b]) => Math.min(a, b) + '-' + Math.max(a, b)); { const f = P.map(([a, b]) => (a < b ? 1 : 0)); if (f.every((x) => x === f[0])) P[1].reverse(); }
      const p2 = part('Hvilken farvet del er størst? Sæt ring.', () => cols(P.map(([a, b], i) => card(col([row([lab(i), col([murtopalkki(a, 1, { w: 162, h: 32 }), murtopalkki(b, 1, { w: 162, h: 32 })], 5)], 6), choice([NAVN[a], NAVN[b]], NAVN[Math.min(a, b)], { w: 134, stack: 1, fs: 16, why: `1/${Math.min(a, b)} > 1/${Math.max(a, b)}` })], 8), { st: 'padding:9px 5px' })), 3));
      const k = kopio([2, 8, 4, 3, 6]);
      const p3 = part(`Del strimlen i ${TAL[k]} lige store dele. Farv ${k === 2 ? 'en halvdel' : NAVN[k]}.`, () => { note(k === 2 ? 'en streg i midten, en del farvet' : `${k - 1} streger, en del farvet`); return card(tom(k, 480, k % 3 ? 8 : 6), { st: 'padding:10px 12px;justify-content:center' }); });
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const p1 = part('Hvor stor en del er farvet? Skriv en brøk.', () => cols(shuffle([2, 3, 4, 8]).map((n, i) => card([lab(i), murtopalkki(n, 1, { w: 226, h: 36 }), eq('{[1]/[' + n + ']}', { plain: 1, fw: 36, fh: 28, key: `1/${n}`, why: `1/${n} = 1/${n}` })], { h: 84, st: 'padding:7px 9px;gap:9px' })), 2));
      const V = shuffle([[2, 3], [2, 4], [2, 8], [3, 4], [3, 8], [4, 8]]);
      const bal = V.map(([a, b], i) => (i % 2 ? [b, a] : [a, b]));
      const p2 = part('Hvad er størst? Sæt det rigtige tegn: < eller >.', () => cols(shuffle(bal).map(([a, b], i) => card([lab(i), eq(`{1/${a}} [${a < b ? '>' : '<'}] {1/${b}}`, { gap: 9 })], { h: 66, st: 'padding:6px 9px;justify-content:center' })), 3));
      const n = nimi(0), [a, b] = kopio([[2, 4], [4, 8], [3, 8], [2, 8], [3, 4]]), q = K.yksi(['De to pizzaer', 'De to æbletærter', 'De to lagkager', 'De to pandekager', 'De to hindbærtærter'], 'rund'), f = joo(0, 1, 'ab');
      const p3 = part('Læs, og sæt ring.', () => card([col([text(`${q} A og B er lige store. A bliver delt i ${TAL[f ? a : b]} lige store stykker og B i ${TAL[f ? b : a]}. ${n.n} vil gerne have et stort stykke. Hvor skal ${n.n} tage et stykke?`, { w: 400 }), choice(['fra A', 'fra B'], f ? 'fra A' : 'fra B', { w: 92, why: `1/${a} > 1/${b}` })], 9), row([['A', f ? a : b], ['B', f ? b : a]].map(([t, k]) => col([ympyra(k, 0, 88), text(t, { st: 'text-align:center' })], 3)), 14)], { st: 'padding:10px 12px;justify-content:space-between' }));
      const us = page().v % 5 < 3;
      const p4 = part('Hvilket ord mangler? Sæt ring.', () => card([text(((q) => `En strimmel er delt i ${q[us ? 0 : 1]} lige store dele. Hvis man deler den i ${q[us ? 1 : 0]} i stedet, bliver hver del …`)(kopio([[2, 4], [3, 6], [4, 8], [2, 3], [4, 6]])), { w: 420 }), choice(joo(0, 1, 'l') ? ['mindre', 'større'] : ['større', 'mindre'], us ? 'mindre' : 'større', { w: 90, gap: 6, fs: 17, fact: { saanto: us ? 'flere' : 'færre' } })], { h: 56, st: 'padding:8px 9px;gap:8px' }));
      return { html: [p1, p2, p3, p4] };
    }
    const E = shuffle(kopio([[[2, 4], [2, 8], [4, 8]], [[2, 6], [3, 6], [4, 8]], [[2, 10], [5, 10], [2, 4]], [[3, 9], [2, 6], [2, 8]], [[4, 8], [5, 10], [3, 6]]]));
    const p1 = part('Hvor mange små dele er lige så meget som den store del?', () => col(E.map(([a, b], i) => card([lab(i), col([murtopalkki(a, 1, { w: 440, h: 30 }), murtopalkki(b, 0, { w: 440, h: 30 })], 5), eq(`{1/${a}} = {[${b / a}]/${b}}`, { fw: 38, fh: 28, gap: 9 })], { h: 86, st: 'padding:8px 9px;gap:22px' })), 7));
    const SERIE = K.yksi([[2, 3, 4, 8], [2, 3, 6, 8], [2, 4, 5, 10], [3, 4, 6, 8], [2, 3, 5, 10]], 'serie'), O = K.sekoita(SERIE, (x) => -x);
    const p2 = part('Skriv brøkerne i rækkefølge fra mindst til størst.', () => card(row([...O.map((n) => eq(`{1/${n}}`, { plain: 1, nokey: 1, why: `1/${n} = 1/${n}` })), `<span style="width:26px"></span>`, eq(SERIE.slice().reverse().map((n) => `{[1]/[${n}]}`).join(' < '), { fw: 34, fh: 28, gap: 8 })], 16), { h: 86, st: 'padding:7px 12px' }));
    const n = nimi(0), [a, b] = [[4, 8], [3, 8], [2, 4], [3, 4], [2, 8]][(page().v - 1) % 5];
    const p3 = part(`${n.n} siger: »${stort(NAVN[b])} er større end ${NAVN[a]}, fordi ${b} er mere end ${a}.« Hvad er gået galt?`, () => lines(2, '', `når der er flere dele, er hver del mindre: ${NAVN[b]} er mindre end ${NAVN[a]}`));
    const p4 = part(`Vis det med en tegning: Farv ${a === 2 ? 'en halvdel' : NAVN[a]} af den øverste strimmel og ${NAVN[b]} af den nederste.`, () => { note(`den øverste i ${TAL[a]} dele, den nederste i ${TAL[b]} dele, en del farvet i hver`); return card(col([tom(a, 480, a === 3 ? 3 : 8), tom(b)], 6), { st: 'padding:9px 12px' }); });
    return { html: [p1, p2, p3, p4] };
  },
};
module.exports = { PAGES: { 'G3-638': millimeter, 'G3-176': laengder, 'G3-639': kilometer, 'G3-294': gram, 'G3-180': centiliter, 'G2-841': dele }, vaerdi, NAVN };
