/**
 * _da-math-4-tal.js: numbers of 2. and 3. klasse (batch da-math-4, 2026-12-29), printed with the kit of da-math-23.
 *   venner G1-440 · regel G1-483 · skema G2-402 · tiere G2-403 (2. klasse)      plads G2-399 · kort G2-398 (3. klasse)
 * The types come from the worksheet makers; the makers keep their own pages, these are the pages of the year.
 */
'use strict';
const K = require('./_da-math-23-kit.js'), G = require('./_da-math-23-art.js'), { makeRng } = require('../../../lib/rng.js');
const { T, part, lab, card, cols, col, row, text, read, mid, box, eq, choice, lines, vast, taulu, nimi, ri, pick, shuffle, many, deal, kopio, spot, seat, shows, fact, note, page, esc } = K;
/** a box with the fact the gate works its key out from */
const fbox = (key, f, o = {}) => { if (!o.nokey) note(o.key || key); return box(key, o).replace('data-dn-key=', `${fact(f)} data-dn-key=`); };
/** where the right answer of row i stands (three rows, three places): evenly over the copies, on no page three times the same place */
const MOENSTRE = Array.from({ length: 27 }, (_, x) => [x % 3, Math.floor(x / 3) % 3, Math.floor(x / 9)]).filter((m) => new Set(m).size > 1);
const sted = (i, salt) => makeRng(`da-math-4|${page().mode}|${page().level}|${salt}`).shuffle(MOENSTRE.slice())[(page().v - 1) % MOENSTRE.length][i % 3];
const digits = (n) => String(n).split('').map(Number);
const HTE = ['Hundreder', 'Tiere', 'Enere'], SMAA = ['hundreder', 'tiere', 'enere'];
/** the blocks of n, as large as they fit into w (the bars stand on the same line whatever their number) */
const palikat = (n, w = 262, max = 5.6) => { let u = max, svg = ''; for (; u > 2.4; u -= 0.1) { svg = G.A.blocks(n, { u, h: 10 * u + 8 }); if (+/ width="([\d.]+)"/.exec(svg)[1] <= w) break; } return shows(svg, { palikat: n }); };
/** a covered digit: the sign stays in the text, a dark field is what one sees */
const daekket = (html) => html.replace(/>([^<]*■[^<]*)</g, (m, t) => '>' + t.replace(/■/g, `<span style="display:inline-block;width:14px;height:20px;margin:0 1px;background:${T.ink};border-radius:3px;color:${T.ink};font-size:14px;line-height:20px;overflow:hidden;vertical-align:-4px">■</span>`) + '<');
/** three digits, one of them with a line under it */
const under = (n, at) => { const d = digits(n); page().printed.push(String(n)); return `<span class="dn-t" data-dn-box style="font-size:26px;line-height:34px;width:64px;text-align:center;flex-shrink:0;letter-spacing:2px">${d.map((x, i) => (i === at ? `<span style="border-bottom:3px solid ${T.ink}">${x}</span>` : x)).join('')}</span>`; };

/* ------------------------------------------------------------------ G1-440 */
/** ten bars of ten: the first n drawn whole, the others only a dashed line */
const stave = (n) => { let b = ''; for (let i = 0; i < 10; i++) { const x = 4 + i * 25 + (i > 4 ? 8 : 0); if (i < n) { b += G.rect(x, 3, 17, 82, { f: '#9CCBE6', c: T.ink, w: 1.8, r: 2 }); for (let k = 1; k < 10; k++) b += G.line(x, 3 + k * 8.2, x + 17, 3 + k * 8.2, { c: T.ink, w: 0.9, cap: 'butt' }); } else b += G.rect(x, 3, 17, 82, { f: '#FFFFFF', c: '#8A8276', w: 1.6, r: 2 }).replace('<rect ', '<rect stroke-dasharray="4 4" '); } return shows(G.S(264, 88, b), { stave: n }); };
const HIST = [
  [(n, a) => `${n} sparer op til et spil til 100 kr. og har ${a} kr. Hvor mange penge mangler ${n}?`, 'kr.'],
  [(n, a) => `En bog har 100 sider. ${n} har læst ${a} sider. Hvor mange sider er der tilbage?`, 'sider'],
  [(n, a) => `Der er plads til 100 mennesker i salen. Der er kommet ${a}. Hvor mange er der plads til endnu?`, 'mennesker'],
  [(n, a) => `Klassen vil samle 100 kastanjer. Den har samlet ${a}. Hvor mange mangler?`, 'kastanjer'],
  [(n, a) => `Et puslespil har 100 brikker. ${n} har lagt ${a} brikker. Hvor mange brikker er der tilbage?`, 'brikker'],
  [(n, a) => `${n} har 100 klistermærker og giver ${a} væk. Hvor mange er der tilbage?`, 'klistermærker'],
  [(n, a) => `${n} løber på en bane på 100 meter og har løbet ${a} meter. Hvor langt er der igen?`, 'meter'],
  [(n, a) => `Bageren har bagt 100 boller og har solgt ${a}. Hvor mange boller er der tilbage?`, 'boller'],
  [(n, a) => `Der er 100 perler i en pose. ${n} bruger ${a} perler. Hvor mange perler er der tilbage?`, 'perler'],
  [(n, a) => `Man vinder, når man har 100 point. ${n} har ${a} point. Hvor mange point mangler ${n}?`, 'point'],
];
const venner = {
  mode: 'venner', title: 'Hundredevenner: to tal, der giver 100',
  how: {
    1: 'Læg ti tierstænger på bordet, og tæl til hundrede i tiere. Tag nogle væk, og spørg, hvor mange tiere der mangler. Barnet siger først tiervennen højt og så hundredevennen: 3 og 7, 30 og 70.',
    2: 'Gå altid op til den næste hele tier først. Barnet viser springene på en tallinje eller med tierstænger og femmere, før det skriver. Læg de to tal sammen til sidst, og se, om de giver 100.',
    3: 'Lad barnet fortælle historien med egne ord, før det regner. I opgaven med fejlen skal barnet regne efter og se, hvad det giver. Hør flere forklaringer i klassen.',
  },
  know: 'To hundredevenner giver 100 tilsammen. Med hele tiere hjælper tiervennerne: 4 + 6 = 10, så 40 + 60 = 100. Når begge tal slutter på 5, giver de to femmere en tier, så tierne skal kun give 90: 25 + 75 = 100. Det er den tier, mange børn glemmer.',
  fn(level) {
    if (level === 1) {
      const A = many(4, () => ri(1, 9), (n) => n);
      const p1 = part('Hvor mange tiere mangler der? Skriv hundredevennen.', () => cols(A.map((n, i) => card(col([row([lab(i), stave(n)], 6), row([eq(`${n * 10} + [${100 - n * 10}] = 100`)], 0, 'padding-left:30px')], 7), { st: 'padding:9px 10px' })), 2));
      const B = many(4, () => { const n = ri(1, 9); return A.filter((x) => x === n).length && page().rng.int(0, 2) ? null : n; }, (n) => n);
      const p2 = part('Skriv tiervennen. Brug den til at finde hundredevennen.', () => cols(B.map((n, i) => card([lab(i), col([eq(`${n} + [${10 - n}] = 10`), eq(`${n * 10} + [${100 - n * 10}] = 100`)], 6)], { h: 92 })), 2));
      const Q = many(3, (i) => { const n = ri(1, 9); return n === 5 || (i === 0 && A.includes(n) && B.includes(n)) ? null : n; }, (n) => n);
      const p3 = part('Sæt ring om det tal, der giver 100 sammen med det øverste tal.', () => cols(Q.map((n, i) => { const r = 100 - n * 10, D = r === 10 ? [20, 30] : r === 90 ? [70, 80] : pick([[r - 10, r + 10], r > 20 ? [r - 10, r - 20] : [r + 10, r + 20], r < 80 ? [r + 10, r + 20] : [r - 10, r + 10]]); return card(col([row([lab(i), text(String(n * 10), { fs: 26, w: 60 })], 8), choice(seat(String(r), shuffle(D).map(String), sted(i, 'ven')), String(r), { w: 56, gap: 7, why: `${n * 10} + ${r} = 100` })], 6), { h: 88 }); }), 3));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const A = many(3, () => ri(1, 8) * 10 + 5, (n) => 'p' + Math.min(n, 100 - n));
      const p1 = part('Gå først op til den næste tier. Gå så op til 100.', () => cols(A.map((n, i) => { const t = n + 5; return card([lab(i), col([eq(`${n} + 5 = [${t}]`), eq(`${t} + [${100 - t}] = 100`), eq(`${n} + [${100 - n}] = 100`)], 5)], { h: 134, st: 'padding:9px 10px;gap:6px' }); }), 3));
      const B = many(6, (i) => { const n = i % 3 === 1 ? ri(0, 9) * 10 + 5 : ri(1, 9) * 10; return n === 50 || A.includes(n) || A.includes(100 - n) ? null : n; }, (n) => 'p' + Math.min(n, 100 - n));
      const p2 = part('Skriv det tal, der mangler.', () => cols(B.map((n, i) => card([lab(i), eq(i % 3 === 0 ? `${n} + [${100 - n}] = 100` : i % 3 === 1 ? `[${100 - n}] + ${n} = 100` : `100 = ${n} + [${100 - n}]`)], { h: 56 })), 2));
      const C5 = many(4, () => { const a = ri(1, 9) * 5, b = 100 - a, X = shuffle([b - 10, b + 10, a + 10, a - 10, 50]).filter((x) => x > 0 && x < 100 && x !== a && x !== b).slice(0, 3), S = shuffle([a, b, ...X]); if (X.length < 3 || new Set(S).size < 5) return null; let k = 0; S.forEach((x, i) => S.slice(i + 1).forEach((y) => { if (x + y === 100) k++; })); return k === 1 ? { a, b, S } : null; }, (x) => x.a);
      const p3 = part('Find de to tal, der er hundredevenner. Skriv dem.', () => cols(C5.map((x, i) => card(col([row([lab(i), text(x.S.join('\u00a0\u00a0\u00a0\u00a0'), { fs: 20 })], 6), shows(eq(`[${x.a}] + [${x.b}] = 100`, { fs: 19 }), { par: x.S })], 8), { h: 92, st: 'padding:8px 10px' })), 2));
      return { html: [p1, p2, p3] };
    }
    const H = deal(HIST, 2, 'hist'), NN = many(2, () => ri(2, 17) * 5, (n) => n), p1 = part('Læs, regn, og skriv svaret.', () => col(H.map(([f, u], i) => { const L = lab(i); return card([L, text(f(nimi(i).n, NN[i]), { w: 392 }), vast(100 - NN[i], u, `100 − ${NN[i]} = ${100 - NN[i]}`, { bare: 1 })], { h: 68, st: 'justify-content:space-between' }); }), 8));
    const p2 = part('Tre tal skal give 100. Skriv det tal, der mangler.', () => cols(many(4, (i) => { const a = i < 2 ? ri(1, 5) * 10 + 5 : ri(1, 5) * 10, b = ri(1, 5) * 10 + (i % 2 ? 5 : 0), c = 100 - a - b; return c >= 10 && a !== b ? [a, b, c] : null; }, ([a, b, c]) => [a, b, c].sort().join()).map(([a, b, c], i) => card([lab(i), eq(i % 2 ? `${a} + [${c}] + ${b} = 100` : `${a} + ${b} + [${c}] = 100`)], { h: 52 })), 2));
    const n = nimi(3), F = kopio([
      [`${n.n} skriver: 35 + 75 = 100. Find fejlen, og ret den.`, '35 + [65] = 100', '35 + 75 = 110. De to femmere giver en tier mere, så tierne skal kun give 90'],
      [`${n.n} siger: »Hundredevennen til 60 er 50.« Find fejlen, og ret den.`, '60 + [40] = 100', '60 + 50 = 110. 6 tiere og 4 tiere er 10 tiere'],
      [`${n.n} skriver: 100 − 25 = 85. Find fejlen, og ret den.`, '100 − 25 = [75]', '25 + 85 = 110, så 85 er en tier for meget'],
      [`${n.n} siger: »45 og 45 er hundredevenner.« Find fejlen, og ret den.`, '45 + [55] = 100', '45 + 45 = 90. Der mangler en tier'],
      [`${n.n} skriver: 100 − 70 = 40. Find fejlen, og ret den.`, '100 − 70 = [30]', '70 + 40 = 110. 7 tiere og 3 tiere er 10 tiere'],
    ]);
    const p3 = part(F[0], () => col([card([eq(F[1])], { h: 52 }), lines(2, 'Fejlen er, at', `for eksempel: ${F[2]}`)], 4));
    const O = kopio([
      ['Skriv tre par hundredevenner. Alle tallene skal slutte på 5.', 'for eksempel: 15 + 85, 25 + 75 og 45 + 55'],
      ['Skriv tre par hundredevenner. Det ene tal skal være større end 70.', 'for eksempel: 80 + 20, 75 + 25 og 90 + 10'],
      ['Skriv tre par hundredevenner. Forskellen på de to tal skal være større end 20.', 'for eksempel: 70 + 30, 85 + 15 og 65 + 35'],
      ['Skriv tre par hundredevenner. Begge tal skal være større end 30.', 'for eksempel: 40 + 60, 35 + 65 og 45 + 55'],
      ['Skriv tre par hundredevenner. Det ene tal skal være mindre end 30.', 'for eksempel: 10 + 90, 25 + 75 og 15 + 85'],
    ]);
    const p4 = part(O[0], () => { note(O[1]); return cols([0, 1, 2].map(() => card(row([box(null, { w: 54 }), text('+'), box(null, { w: 54 }), text('= 100')], 7), { h: 56 })), 3); });
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G1-483 */
/** a row of numbers: null in show = a box. The gate finds the rule again from the numbers that are printed */
const raekke = (L, show, o = {}) => `<div data-dn-raekke style="display:flex;align-items:center;gap:${o.gap || 7}px;flex-shrink:0">${L.map((x, i) => (show[i] ? (page().printed.push(String(x)), `<span data-dn-tal="${x}" class="dn-t" style="box-sizing:border-box;width:${o.w || 48}px;height:38px;border-radius:9px;background:${T.cream};border:2px solid ${T.creamDeep};text-align:center;line-height:34px;font-size:20px">${x}</span>`) : fbox(String(x), { led: i }, { w: o.w || 48, h: 38 }))).join('')}</div>`;
const rk = (a, d, n) => Array.from({ length: n }, (_, i) => a + i * d);
const regler = (L) => L.map((d) => (d > 0 ? `læg ${d} til` : `træk ${-d} fra`));
const reglen = (d) => row([text('Regel:'), text(d > 0 ? 'læg' : 'træk'), fbox(String(Math.abs(d)), { regel: d > 0 ? 1 : -1 }, { w: 48, key: `${d > 0 ? 'læg' : 'træk'} ${Math.abs(d)} ${d > 0 ? 'til' : 'fra'}` }), text(d > 0 ? 'til' : 'fra')], 6);
const regel = {
  mode: 'regel', title: 'Find reglen i talrækken',
  how: {
    1: 'Gå talrækken på gulvet eller på en tallinje, og sig springet højt: læg 5 til, læg 5 til. Barnet peger fra tal til tal og siger, hvor langt springet er, før det sætter ring.',
    2: 'Spørg ved hver række: Hvor langt er der fra det ene tal til det næste? Prøv reglen på hele rækken, ikke kun på de to første tal. I den sidste opgave er det netop det, der afslører fejlen.',
    3: 'I de første rækker bliver tallene mindre. Rækker med to trin er lettest at se, når man tegner små buer mellem tallene og skriver trinnet på hver bue.',
  },
  know: 'En regel skal passe på alle spring i rækken. Når tallene vokser, siger vi »læg til«, og når de bliver mindre, siger vi »træk fra«. To tal er ikke nok til at kende en regel: 10, 20 kan fortsætte med 30 (læg 10 til) eller med 40 (fordobl).',
  fn(level) {
    const STEP = level === 1 ? [2, 5, 10, 1] : [2, 3, 4, 5, 10, 20];
    if (level === 1) {
      const start = (d, n) => (d === 10 ? ri(0, 9 - n) * 10 + pick([0, 0, 5]) : d === 5 ? ri(1, 12) * 5 : d === 2 ? ri(2, 25) * 2 : ri(18, 87)) || 10;
      const p1 = part('Se på tallene. Sæt ring om reglen.', () => col(many(3, () => { const d = pick(STEP), a = start(d, 4); return a + 3 * d <= 100 ? [a, d] : null; }, ([a, d]) => [d, 's' + a]).map(([a, d], i) => { const L = rk(a, d, 4), W = shuffle(STEP.filter((x) => x !== d)).slice(0, 2); return card([lab(i), raekke(L, L.map(() => 1), { w: 46 }), choice(seat(regler([d])[0], regler(W), sted(i, 'regel')), regler([d])[0], { w: 108, gap: 8, fact: { regel: L } })], { h: 58, st: 'padding:7px 9px' }); }), 7));
      const D = shuffle([2, 5, 10, pick([1, 5, 10])]), p2 = part('Reglen står der. Skriv de tal, der mangler.', () => col(many(4, (i) => { const d = D[i], a = start(d, 6); return a + 5 * d <= 110 && a + 5 * d >= 0 ? [a, d] : null; }, ([a, d]) => d + '|' + a).map(([a, d], i) => { const L = rk(a, d, 6), k = i % 2 ? 2 : 3; return card([lab(i), text(`Regel: ${regler([d])[0]}`, { w: 170 }), shows(raekke(L, L.map((_, j) => j < k), { w: 54 }), { trin: [d] })], { h: 58, st: 'padding:7px 9px;justify-content:space-between' }); }), 7));
      const p3 = part('Lav selv rækken. Skriv fem tal.', () => cols(many(2, () => { const d = pick([2, 5, 10]), a = ri(3, 40); return a % d && a + 4 * d <= 100 ? [a, d] : null; }, ([a, d]) => [d, 's' + a]).map(([a, d], i) => { const L = rk(a, d, 5); return card(col([row([lab(i), text(`Begynd med ${a}.\nRegel: ${regler([d])[0]}.`)], 5), shows(raekke(L, L.map(() => 0), { w: 52 }), { trin: [d], fra: a })], 7), { h: 96, st: 'padding:8px 9px' }); }), 2));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const p1 = part('Find reglen. Skriv også de to næste tal.', () => col(many(4, (i) => { const d = i === 0 ? pick([5, 10]) : pick(STEP), a = ri(3, 60); return a + 5 * d <= 150 && (d < 5 || a % d) ? [a, d] : null; }, ([a, d]) => [d, 's' + a]).map(([a, d], i) => { const L = rk(a, d, 6); return card([row([lab(i), raekke(L, L.map((_, j) => j < 4), { w: 52 })], 8), reglen(d)], { h: 56, st: 'padding:7px 9px;justify-content:space-between' }); }), 7));
      const p2 = part('Hvilke tal mangler inde i rækken? Skriv også reglen.', () => col(many(3, () => { const d = pick(STEP), a = ri(3, 60), g = pick([[2, 4], [1, 4], [2, 3], [1, 3]]); return a + 5 * d <= 150 ? [a, d, g] : null; }, ([a, d]) => [d, 's' + a]).map(([a, d, g], i) => { const L = rk(a, d, 6); return card([row([lab(i), raekke(L, L.map((_, j) => !g.includes(j)), { w: 52 })], 8), reglen(d)], { h: 56, st: 'padding:7px 9px;justify-content:space-between' }); }), 7));
      const AT = shuffle([0, 1, 2, 3, 4]), p3 = part('Et tal er forkert. Sæt ring om det, og skriv det rigtige tal.', () => col(many(3, (i) => { const d = pick([2, 3, 4, 5, 10]), a = ri(3, 50), at = AT[i], e = pick([-1, 1, 2]); return e === d ? null : [a, d, at, e]; }, ([a, d]) => [d, 's' + a]).map(([a, d, at, e], i) => { const L = rk(a, d, 5), M = L.map((x, j) => (j === at ? x + e : x)); return card([row([lab(i), choice(M.map(String), String(M[at]), { w: 56, gap: 8, fact: { forkert: M }, key: `${M[at]} skal være ${L[at]}` })], 8), row([text('Rigtigt tal:'), fbox(String(L[at]), { ret: M }, { w: 56, nokey: 1 })], 8)], { h: 56, st: 'padding:7px 9px;justify-content:space-between' }); }), 7));
      return { html: [p1, p2, p3] };
    }
    const p1 = part('Nu bliver tallene mindre. Find reglen, og skriv de to næste tal.', () => col(many(3, () => { const d = pick([2, 3, 4, 5, 10, 20]), a = ri(50, 150); return a - 5 * d > 0 && (d < 5 || a % d) ? [a, d] : null; }, ([a, d]) => [d, 's' + a]).map(([a, d], i) => { const L = rk(a, -d, 6); return card([row([lab(i), raekke(L, L.map((_, j) => j < 4), { w: 52 })], 8), reglen(-d)], { h: 56, st: 'padding:7px 9px;justify-content:space-between' }); }), 7));
    const p2 = part('Her har reglen to trin. Find trinnene, og skriv de to næste tal.', () => col(many(2, () => { const x = pick([3, 4, 5, 6, 10, 20]), y = pick([1, 2, 3, 5]), a = ri(5, 40); return x > y + 1 ? [a, x, y] : null; }, ([a, x, y]) => [x, 'y' + y, 's' + a]).map(([a, x, y], i) => { const L = [a]; for (let j = 1; j < 8; j++) L.push(L[j - 1] + (j % 2 ? x : -y)); return card(col([row([lab(i), raekke(L, L.map((_, j) => j < 6), { w: 56 })], 8), row([text('Regel: læg'), fbox(String(x), { trin2: 0 }, { w: 48, key: `læg ${x} til` }), text('til, træk'), fbox(String(y), { trin2: 1 }, { w: 48, key: `træk ${y} fra` }), text('fra')], 7, 'padding-left:32px')], 8), { h: 108 }); }), 7));
    const n = nimi(0), v = (page().v - 1) % 5;
    const ja = (a, d, q) => { const ok = (q - a) % d === 0; return part(`Rækken begynder med ${a}, og reglen er »læg\u00a0${d}\u00a0til«. Kommer tallet ${q} med i rækken?`, () => col([choice(['ja', 'nej'], ok ? 'ja' : 'nej', { w: 90, fact: { med: [a, d, q] } }), lines(2, 'Det ved jeg, fordi', ok ? `for eksempel: ${rk(a, d, (q - a) / d + 1).slice(-3).join(', ')}` : `for eksempel: ${rk(a, d, 4).join(', ')} … Alle tallene slutter på ${[...new Set(rk(a, d, 10).map((x) => x % 10))].sort().join(' eller ')}`)], 6)); };
    const p3 = [
      () => ja(3, 5, 40),
      () => part(`Rækken begynder med 5, og reglen er »læg\u00a010\u00a0til«. Hvad er tal nummer\u00a08? ${n.n} vil ikke skrive alle tallene. Hvordan kan man regne det ud?`, () => col([card([text('Tal nummer 8 er'), box('75', { why: '5 + 7 · 10 = 75' }), (note('75'), '')], { h: 52 }), lines(2, '', 'for eksempel: Der er 7 spring fra det første tal, og 7 spring på 10 er 70. 5 + 70 = 75')], 4)),
      () => part('Rækken begynder med 10 og 20. Hvordan kan den fortsætte? Lav to rækker, og skriv din regel til hver.', () => { note('for eksempel: 30, 40, 50 (læg 10 til) og 40, 80, 160 (det dobbelte)'); return col([0, 1].map(() => card(row([text('10'), text('20'), box(null, { w: 50 }), box(null, { w: 50 }), box(null, { w: 50 }), text('Regel:'), `<span data-dn-write="1" style="flex:1 1 auto;border-bottom:2px solid ${T.inkSoft};height:30px"></span>`], 10, 'width:100%'), { h: 54 })), 6); }),
      () => ja(4, 10, 64),
      () => part('Alma tæller 5, 10, 15 og så videre. Noah tæller 2, 4, 6 og så videre. Hvilke tre tal siger de begge to, når de tæller til 30?'.replace('Alma', n.n).replace('Noah', nimi(1).n), () => col([card([...[10, 20, 30].map((x) => fbox(String(x), { begge: [5, 2, x] }, { w: 54 }))], { h: 52 }), lines(2, 'Begge siger dem, fordi', 'for eksempel: De er hele tiere, og hele tiere er med i både 5-tabellen og 2-tabellen')], 4)),
    ][v]();
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G2-402 */
/** counters in the place chart */
const brikker = (B, o = {}) => { const cw = o.cw || 86, h = 108; let b = ''; for (let i = 0; i < 3; i++) { const x = 1.5 + i * cw; b += G.rect(x, 1.5, cw, 26, { f: T.tealSoft, c: T.ink, w: 2 }) + K.tx(x + cw / 2, 20, HTE[i], 15) + G.rect(x, 27.5, cw, h - 29, { f: '#FFFFFF', c: T.ink, w: 2 }); for (let k = 0; k < B[i]; k++) b += G.circ(x + 14 + (k % 4) * 19.2, 43 + Math.floor(k / 4) * 24, 8, { f: '#F2C14E', c: T.ink, w: 1.8 }); } return shows(G.S(cw * 3 + 3, h, b), { brikker: B }); };
const tab = (rows, o = {}) => mid(taulu(rows, { fs: 17, cw: o.cw || [140, 140, 140, 140], h: o.h || 42, ...o }));
/** three digits for a copy: none twice in a number, zero only where asked */
const tal3 = (zero) => { const d = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3); if (zero === 1) d[1] = 0; if (zero === 2) d[2] = 0; return +d.join(''); };
const skema = {
  mode: 'skema', title: 'Positionsskema: hvor hører cifferet til?',
  how: {
    1: 'Byg tallet med hundredplader, tierstænger og enerterninger, og læg dem i et stort skema på bordet. Barnet peger på pladsen og siger: »Der er tre hundreder.« Så skriver det cifferet.',
    2: 'En tom plads får cifferet 0. Læg tallet med materialer, og lad barnet se, at der ingen tiere er, men at nullet alligevel skal skrives. Sig altid pladsens navn: 8 tiere er 80.',
    3: 'Brug knapper eller centicubes som brikker. Barnet flytter brikken og fortæller, hvad der sker med tallet: Der er en ener mindre og en tier mere. Hør forklaringerne i den sidste opgave i klassen.',
  },
  know: 'Et ciffer er værd noget forskelligt, alt efter hvor det står. I 555 er det første 5-tal 500 værd, det næste 50 og det sidste 5. Nullet holder pladsen: uden det ville 407 blive til 47.',
  fn(level) {
    if (level === 1) {
      const A = many(2, () => { const n = ri(1, 3) * 100 + ri(1, 6) * 10 + ri(1, 9), d = digits(n); return new Set(d).size === 3 ? n : null; }, (n) => n);
      const p1 = part('Hvad viser billedet? Skriv cifrene på deres plads.', () => col(A.map((n, i) => card([lab(i), mid(palikat(n, 330, 8), 'flex:1 1 auto;justify-content:flex-start'), mid(taulu([HTE, digits(n).map((c, k) => fbox(String(c), { ciffer: [n, k], af: 'palikat' }, { w: 46, h: 34, key: k ? undefined : `${n}: ${c}` }))], { w: 258, fs: 16 }))], { h: 104, st: 'gap:10px;padding:8px 12px' })), 8));
      const B = many(4, () => { const n = tal3(0); return A.includes(n) ? null : n; }, (n) => n);
      const p2 = part('Skriv tallene i skemaet.', () => tab([['Tal', ...HTE], ...B.map((n) => { note(String(n) + ': ' + digits(n).join(', ')); return [String(n), ...digits(n).map((c, k) => fbox(String(c), { ciffer: [n, k], af: 'tal' }, { w: 46, h: 32, nokey: 1 }))]; })]));
      const R = shuffle([0, 1, 2]), p3 = part('Hvilken plads har det ciffer, der er streg under?', () => col(many(3, () => tal3(0), (n) => n).map((n, i) => card([lab(i), under(n, R[i]), choice(SMAA, SMAA[R[i]], { w: 128, gap: 12, fact: { under: [n, R[i]] } })], { h: 50, st: 'padding:5px 12px;gap:22px' })), 7));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const Z = shuffle([0, 0, 1, 2]), A = many(4, (i) => tal3(Z[i]), (n) => n);
      const p1 = part('Skriv tallet.', () => tab([[...HTE, 'Tallet er'], ...A.map((n) => [...digits(n).map(String), fbox(String(n), { samlet: digits(n) }, { w: 76, h: 32 })])]));
      const p2 = part('Hvad er cifferet værd?', () => { const k = shuffle([0, 1, 2, pick([0, 1])]); return cols(many(4, () => tal3(0), (n) => n).map((n, i) => { const c = digits(n)[k[i]], w = c * [100, 10, 1][k[i]], d = digits(n); return card([lab(i), eq(`${c} i ${n} er [${w}] værd`, { plain: 1, fs: 20, w: 62, why: `${n} − ${n - w} = ${w}`, key: String(w) })], { h: 56 }); }), 2); });
      const C = many(4, (i) => { const n = tal3(i === 1 ? 1 : i === 2 ? 2 : 0), d = digits(n), o = shuffle([0, 1, 2].filter((k) => d[k])); return o.length === 3 && o.join() === '0,1,2' ? null : [n, o]; }, ([n]) => n);
      const en = (c, k) => `${c}\u00a0${c === 1 ? ['hundrede', 'tier', 'ener'][k] : SMAA[k]}`;
      const p3 = part('Byg tallet. Pas på rækkefølgen.', () => cols(C.map(([n, o], i) => { const d = digits(n), W = o.map((k) => en(d[k], k)); return card([lab(i), text(W.length > 2 ? `${W[0]}, ${W[1]} og ${W[2]}` : W.join(' og '), { w: 186 }), fbox(String(n), { byg: 1 }, { w: 70 })], { h: 70 }); }), 2));
      return { html: [p1, p2, p3] };
    }
    const FL = [[2, 1], [1, 0], [2, 0], [1, 2], [0, 1], [0, 2]], NAMES = ['hundrederne', 'tierne', 'enerne'];
    const P = many(2, () => { const [f, t] = pick(FL), B = [ri(1, 6), ri(1, 7), ri(1, 7)]; if (f === 0 && B[0] < 2) return null; const N = B.slice(); N[f]--; N[t]++; return new Set(B).size > 1 && N[f] >= 0 && N[0] > 0 ? { f, t, B, N } : null; }, (x) => ['f' + x.f + x.t, 'b' + x.B.join('')]);
    // no number of the second row may stand in the first: the counters would show an answer
    { const no = [P[0].B, P[0].N].map(String), x = P[1]; if (no.includes(String(x.B)) || no.includes(String(x.N))) for (const B of [[2, 7, 4], [3, 5, 2], [4, 6, 3]]) { const N = B.slice(); N[x.f]--; N[x.t]++; if (!no.includes(String(B)) && !no.includes(String(N))) { P[1] = { ...x, B, N }; break; } } }
    const p1 = part('Skriv tallet. Flyt så en brik, og skriv det nye tal.', () => col(P.map((x, i) => card([lab(i), brikker(x.B), col([row([text('Tallet er'), fbox(x.B.join(''), { brikTal: 0 }, { w: 70 })], 8), text(`Flyt en brik fra ${NAMES[x.f]} til ${NAMES[x.t]}.`, { w: 330, fs: 17 }), row([text('Nu er tallet'), fbox(x.N.join(''), { brikTal: [x.f, x.t] }, { w: 70 })], 8)], 6)], { h: 128, st: 'gap:14px' })), 8));
    const Q = many(3, () => { const n = tal3(0), [f, t] = pick([[0, 2], [0, 1], [1, 2]]), d = digits(n); [d[f], d[t]] = [d[t], d[f]]; return [n, f, t, +d.join('')]; }, ([n, f, t]) => ['n' + n, 'p' + f + t]);
    Q.forEach((q, i) => { const no = Q.filter((x, j) => j !== i).flatMap((x) => [x[0], x[3]]); if (!i || !(no.includes(q[0]) || no.includes(q[3]))) return; for (const n of [352, 814, 627, 495]) { const d = digits(n); [d[q[1]], d[q[2]]] = [d[q[2]], d[q[1]]]; const m = +d.join(''); if (!no.includes(n) && !no.includes(m)) { Q[i] = [n, q[1], q[2], m]; break; } } });
    { const S = Q.map((q) => q[3] > q[0]); if (S.every((x) => x === S[0])) { const q = Q[1], m = q[3]; Q[1] = [m, q[1], q[2], q[0]]; } }
    const p2 = part('Byt om på to cifre. Bliver tallet større eller mindre?', () => col(Q.map(([n, f, t, m], i) => card([lab(i), text(`${n}: byt ${SMAA[f]} og ${SMAA[t]}`, { w: 270 }), fbox(String(m), { byt: [n, f, t] }, { w: 70 }), choice(['større', 'mindre'], m > n ? 'større' : 'mindre', { w: 86, why: `${m} ${m > n ? '>' : '<'} ${n}` })], { h: 50, st: 'padding:5px 12px' })), 7));
    const a = nimi(4).n, F = kopio([
      [`${a} skal skrive fire hundrede og syv. ${a} skriver 47. Hvad er der galt?`, '407', '407 = 400 + 7', 'Der er ingen tiere, så der skal stå 0 på tiernes plads'],
      [`${a} skal skrive tre hundrede og tyve. ${a} skriver 302. Hvad er der galt?`, '320', '320 = 300 + 20', 'De 2 er tiere og skal stå på tiernes plads. Der er ingen enere, så 0 skal stå til sidst'],
      [`${a} skal skrive seks hundrede og otte. ${a} skriver 6008. Hvad er der galt?`, '608', '608 = 600 + 8', 'Hundrederne har kun en plads. De 6 hundreder, 0 tiere og 8 enere giver tre cifre'],
      [`${a} har 2 tiere, 5 hundreder og 9 enere. ${a} skriver 259. Hvad er der galt?`, '529', '529 = 500 + 20 + 9', 'Hundrederne skal stå først, også når de bliver nævnt som nummer to'],
      [`${a} skal skrive syv hundrede og fjorten. ${a} skriver 741. Hvad er der galt?`, '714', '714 = 700 + 14', 'Fjorten er 1 tier og 4 enere, så 1 skal stå på tiernes plads'],
    ]);
    const p3 = part(F[0], () => col([card([text('Det rigtige tal er'), box(F[1], { w: 76, why: F[2] }), (note(F[1]), '')], { h: 50 }), lines(2, '', `for eksempel: ${F[3]}`)], 4));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G2-403 */
const TH = [
  [(n) => `En landmand har ${n} æg. Der er plads til 10 æg i en bakke. Hvor mange bakker bliver fyldt?`, 'bakker'],
  [(n) => `Der er ${n} blyanter på lageret. De ligger i æsker med 10. Hvor mange æsker er der?`, 'æsker'],
  [(n) => `En klasse har samlet ${n} kr. i mønter på 10 kr. Hvor mange mønter er det?`, 'mønter'],
  [(n) => `Bageren har ${n} boller og lægger 10 boller i hver pose. Hvor mange poser bliver det til?`, 'poser'],
  [(n) => `${n} børn skal på tur. Der er 10 børn på hvert hold. Hvor mange hold er der?`, 'hold'],
  [(n) => `Skolen har ${n} stole. De skal stå i rækker med 10. Hvor mange rækker bliver det til?`, 'rækker'],
  [(n) => `En gartner har ${n} tulipaner og laver buketter med 10. Hvor mange buketter bliver det til?`, 'buketter'],
  [(n) => `Der er ${n} perler i et glas. Der skal 10 perler på hver snor. Hvor mange snore kan man lave?`, 'snore'],
  [(n) => `En bog har ${n} sider. Man læser 10 sider hver dag. Hvor mange dage tager det?`, 'dage'],
  [(n) => `Klassen har ${n} klodser og bygger tårne med 10 klodser. Hvor mange tårne bliver det til?`, 'tårne'],
];
/** 240 and its 24 tens are the example of the title: another number, free on this page, takes their place (after the draw, so that nothing else changes) */
const ej240 = (L, ...andre) => { if (!L.includes(24)) return L; const m = [22, 26, 28, 32, 34].find((x) => ![L, ...andre].flat().includes(x)); return L.map((n) => (n === 24 ? m : n)); };
const tiere = {
  mode: 'tiere', title: 'Hvor mange tiere er der i 240?',
  how: {
    1: 'Byt en hundredplade til ti tierstænger, og tæl dem højt. Barnet skal se, at der gemmer sig ti tiere i hvert hundrede. Så tæller det alle tierne: ti tiere, tyve tiere, enogtyve tiere …',
    2: 'Skeln mellem to spørgsmål: Hvilket ciffer står på tiernes plads, og hvor mange tiere er der i alt? I 340 står der 4 på tiernes plads, men der er 34 tiere i alt.',
    3: 'Læg tallet med materialer, når der bliver brug for det: 3 hundreder og 12 tiere kan byttes til 4 hundreder og 2 tiere. I den sidste opgave er forklaringen vigtigere end svaret.',
  },
  know: 'Der er 10 tiere i et hundrede. Derfor er der 24 tiere i 240: 20 tiere i de to hundreder og 4 tiere til. Det hjælper senere, når man skal veksle, og når man ganger og dividerer med 10.',
  fn(level) {
    if (level === 1) {
      const A0 = many(3, (i) => (i ? ri(11, 29) : ri(11, 19)), (n) => n);
      const B0 = many(4, () => { const n = ri(2, 8) * 10 + ri(2, 9); return A0.includes(n) ? null : n; }, (n) => [n, 'h' + Math.floor(n / 10)]);
      const A = ej240(A0, B0), B = ej240(B0, A);
      const p1 = part('Tæl tierne. Der er 10 tiere i hver stor plade.', () => cols(A.map((n, i) => card(col([lab(i), mid(palikat(n * 10, 188, 6), 'min-height:66px'), eq(`[${n}] tiere = ${n * 10}`, { plain: 1, fs: 20, w: 50, why: `${n} · 10 = ${n * 10}` })], 7), { h: 136, st: 'padding:8px 10px' })), 3));
      const p2 = part('Hvor mange tiere er der i hver del og i hele tallet?', () => cols(B.map((n, i) => { const t = n % 10, h = n - t; return card([lab(i), col([[h * 10, h], [t * 10, t], [n * 10, n]].map(([x, y]) => eq(`${x} er [${y}] tiere`, { plain: 1, fs: 20, w: 50, h: 32, why: `${y} · 10 = ${x}` })), 5)], { h: 126 }); }), 2));
      const Q = ej240(many(3, (i) => { const n = ri(1, 9) * 10 + ri(1, 9); return B0.includes(n) || n % 11 === 0 ? null : n; }, (n) => n), A, B, [22]);
      const p3 = part('Hvor mange tiere er der i tallet? Sæt ring.', () => cols(Q.map((n, i) => card(col([row([lab(i), text(String(n * 10), { fs: 26 })], 10), choice(seat(String(n), shuffle([String(n % 10), String(n * 10)]), sted(i, 'antal')), String(n), { w: 57, gap: 6, why: `${n} · 10 = ${n * 10}` })], 6), { h: 90 })), 3));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const A0 = many(6, () => ri(11, 99), (n) => n), A = ej240(A0, [22]);
      const p1 = part('Skriv det, der mangler.', () => cols(A.map((n, i) => card([lab(i), i % 2 ? eq(`${n} tiere = [${n * 10}]`, { plain: 1, why: `${n} · 10 = ${n * 10}` }) : eq(`${n * 10} = [${n}] tiere`, { plain: 1, w: 54, why: `${n * 10} = ${n} · 10` })], { h: 52 })), 2));
      const hel = page().v % 4, B = ej240(many(4, (i) => { const n = i === hel ? ri(2, 9) * 10 : ri(11, 99); return A.includes(n) || (i !== hel && (n % 11 === 0 || n % 10 === 0)) ? null : n; }, (n) => n), A, [22]);
      const p2 = part('Udfyld skemaet. Se forskel på tiernes plads og tiere i alt.', () => tab([['Tal', 'Ciffer på hundredernes plads', 'Ciffer på tiernes plads', 'Tiere i alt'], ...B.map((n) => { const x = n * 10, d = digits(x); note(`${x}: ${d[0]}, ${d[1]} og ${n} i alt`); return [String(x), fbox(String(d[0]), { ciffer: [x, 0], af: 'tal' }, { w: 46, h: 32, nokey: 1 }), fbox(String(d[1]), { ciffer: [x, 1], af: 'tal' }, { w: 46, h: 32, nokey: 1 }), fbox(String(n), { tiereIAlt: x }, { w: 54, h: 32, nokey: 1 })]; })], { cw: [90, 180, 160, 130] }));
      const H = deal(TH, 2, 'th'), N = ej240(many(2, () => { const n = ri(11, 48); return A.includes(n) || B.includes(n) ? null : n; }, (n) => n), A, B, [22]);
      const p3 = part('Læs, regn, og skriv svaret.', () => col(H.map(([f, u], i) => { const L = lab(i); return card([L, text(f(N[i] * 10), { w: 408 }), vast(N[i], u, `${N[i]} · 10 = ${N[i] * 10}`, { bare: 1 })], { h: 68, st: 'justify-content:space-between' }); }), 8));
      return { html: [p1, p2, p3] };
    }
    const A = many(6, (i) => { const n = ri(11, 99) * 10 + (i === 2 ? 0 : ri(2, 9)); return n % 111 ? n : null; }, (n) => n);
    const p1 = part('Hvor mange tiere og enere er der i tallet?', () => cols(A.map((n, i) => card([lab(i), eq(`${n} = [${Math.floor(n / 10)}] tiere og [${n % 10}] enere`, { plain: 1, fs: 18, w: 48, gap: 4, why: `${Math.floor(n / 10)} · 10 + ${n % 10} = ${n}` })], { h: 52, st: 'padding:6px 9px;gap:6px' })), 2));
    const p2 = part('Der er flere end 9 tiere. Hvilket tal er det?', () => cols(many(4, () => { const h = ri(1, 6), t = ri(11, 28); return h * 10 + t < 100 ? [h, t] : null; }, ([h, t]) => ['h' + h, 't' + t]).map(([h, t], i, L) => (h * 10 + t === 24 ? [h, [16, 19, 21, 23].find((x) => !L.some((q) => q[1] === x))] : [h, t])).map(([h, t], i) => card([lab(i), eq(`${h} ${h === 1 ? 'hundrede' : 'hundreder'} og ${t} tiere = [${h * 100 + t * 10}]`, { plain: 1, fs: 18, w: 60, gap: 4, why: `${h} · 100 + ${t} · 10 = ${h * 100 + t * 10}`, key: String(h * 100 + t * 10) })], { h: 52, st: 'padding:6px 9px;gap:6px' })), 2));
    const a = nimi(2), F = kopio([
      ['Der er 5 tiere i 350, for der står 5 på tiernes plads.', 'nej', '5 · 10 < 350', '5 er kun cifferet på tiernes plads. Der er 30 tiere i de 3 hundreder, så der er 35 i alt'],
      ['Der er 42 tiere i 420, for 40 tiere er 400, og 2 tiere er 20.', 'ja', '42 · 10 = 420', '40 tiere og 2 tiere er 42 tiere, og 42 tiere er 420'],
      ['Der er ingen tiere i 400, for der står 0 på tiernes plads.', 'nej', '0 · 10 < 400', 'Der er 10 tiere i hvert hundrede, så der er 40 tiere i 400'],
      ['Der er flere tiere i 290 end i 310, for 9 er større end 1.', 'nej', '29 < 31', 'Der er 29 tiere i 290 og 31 tiere i 310'],
      ['Når jeg lægger 1 tier til 390, har jeg 40 tiere.', 'ja', '390 + 10 = 40 · 10', '390 er 39 tiere, og med en tier mere er der 40 tiere. Det er 400'],
    ]);
    const p3 = part(`${a.n} siger: »${F[0]}« Er det rigtigt? Forklar.`, () => col([choice(['ja', 'nej'], F[1], { w: 90, why: F[2] }), lines(3, '', `for eksempel: ${F[3]}`)], 6));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G2-399 */
const FRA = (a, b) => digits(a).findIndex((x, i) => x !== digits(b)[i]);
/** two numbers whose first difference stands at place k; the later digits speak against it where they can */
const par = (k, o = {}) => { for (;;) { const a = tal3(o.zero || 0), d = digits(a), e = d.slice(), up = page().rng.int(0, 1); e[k] = d[k] + (up ? 1 : -1) * ri(1, k === 2 ? 5 : 2); if (e[k] < (k ? 0 : 1) || e[k] > 9) continue; for (let i = k + 1; i < 3; i++) e[i] = up ? ri(0, Math.max(0, d[i] - 1)) : ri(Math.min(9, d[i] + 1), 9); const b = +e.join(''); if (b !== a && FRA(a, b) === k && b > 99) return [a, b]; } };
const sgn = (a, b) => (a < b ? '<' : '>');
/** the pairs of one task: neither sign may stand in (nearly) all rows. Rows are turned round, nothing is drawn anew */
const vend = (L) => { const min = Math.max(1, Math.floor(L.length / 3)), op = L.filter(([a, b]) => a < b).length; if (Math.min(op, L.length - op) >= min) return L; const mest = op > L.length / 2, R = L.length < 6 ? [1, 2] : page().v % 4 === 2 ? [1, 3, 5] : [1, 2, 4]; return L.map((x, i) => (R.slice(0, L.length < 6 ? 1 : 3).includes(i) && x[0] < x[1] === mest ? [x[1], x[0]] : x)); };
const DATA = [
  ['Så mange børn går der på tre skoler:', ['Åskolen', 'Byskolen', 'Skovskolen'], 'Skole', 'Antal børn', 'Hvilken skole har flest børn?', 'Hvilken skole har færrest børn?'],
  ['Så mange mennesker besøgte museet på tre dage:', ['fredag', 'lørdag', 'søndag'], 'Dag', 'Gæster', 'Hvilken dag kom der flest?', 'Hvilken dag kom der færrest?'],
  ['Så mange sider er der i tre bøger:', ['Dyrebogen', 'Havbogen', 'Rumbogen'], 'Bog', 'Antal sider', 'Hvilken bog har flest sider?', 'Hvilken bog har færrest sider?'],
  ['Så mange boller solgte bageren på tre dage:', ['mandag', 'tirsdag', 'onsdag'], 'Dag', 'Boller', 'Hvilken dag solgte bageren flest?', 'Hvilken dag solgte bageren færrest?'],
  ['Så mange point fik tre hold i et spil:', ['Rød', 'Gul', 'Blå'], 'Hold', 'Point', 'Hvilket hold fik flest point?', 'Hvilket hold fik færrest point?'],
];
const plads = {
  mode: 'plads', title: 'Hvilken plads afgør det? Sammenlign tal',
  how: {
    1: 'Skriv de to tal under hinanden i et positionsskema på tavlen. Dæk alt undtagen hundrederne. Er de ens, viser I tierne, og til sidst enerne. Barnet siger stop ved den første plads, hvor cifrene er forskellige.',
    2: 'Barnet begynder altid fra venstre. Bed det pege på den plads, der afgør det, før det skriver tegnet. Den åbne side af tegnet vender mod det største tal.',
    3: 'Lad barnet prøve med både 0 og 9 i det felt, der er dækket. Bliver svaret det samme, kan man vide det, og ellers kan man ikke. Den sidste opgave er god at tale om to og to.',
  },
  know: 'Den første plads fra venstre, hvor cifrene er forskellige, afgør, hvilket tal der er størst. Cifrene efter den plads betyder ikke noget: 412 er større end 398, selv om 9 og 8 er store cifre.',
  fn(level) {
    if (level === 1) {
      const R = shuffle([0, 1, 2]), A = vend(many(3, (i) => par(R[i]), ([a, b]) => ['a' + a, 'b' + b]));
      const p1 = part('Se fra venstre. På hvilken plads er cifrene først forskellige? Skriv < eller >.', () => col(A.map(([a, b], i) => card([lab(i), taulu([HTE, digits(a).map(String), digits(b).map(String)], { fs: 16, cw: [84, 84, 84] }), col([choice(SMAA, SMAA[FRA(a, b)], { w: 98, gap: 6, fs: 17, fact: { plads: [a, b] } }), row([eq(`${a} [${sgn(a, b)}] ${b}`, { fs: 23 })], 0, 'padding-left:4px')], 9)], { h: 112, st: 'gap:12px' })), 7));
      const O2 = shuffle([0, 0, 1, 1, 2, 2]), p2 = part('Skriv < eller >.', () => cols(vend(many(6, (i) => { const x = par(O2[i]); return A.some((q) => q.includes(x[0]) || q.includes(x[1])) ? null : x; }, ([a, b]) => ['a' + a, 'b' + b])).map(([a, b], i) => card([lab(i), eq(`${a} [${sgn(a, b)}] ${b}`)], { h: 48, st: 'padding:5px 12px' })), 3, 7));
      const p3 = part('Sæt ring om det største tal.', () => cols(many(3, () => { const [a, b] = par(pick([1, 2])), c = Math.min(a, b) - pick([1, 2, 10, 20]); return c > 100 && !digits(c).includes(0) ? [a, b, c] : null; }, (x) => x.map((q) => 'n' + q)).map((x, i) => { const m = Math.max(...x); return card([lab(i), choice(seat(String(m), x.filter((q) => q !== m).map(String), sted(i, 'stor')), String(m), { w: 50, gap: 4, fact: { stoerst: x } })], { h: 56, st: 'padding:6px 7px;gap:4px' }); }), 3));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const R = shuffle([0, 1, 2, 1]), A = vend(many(4, (i) => par(R[i], { zero: i === 3 ? 1 : 0 }), ([a, b]) => ['a' + a, 'b' + b]));
      const p1 = part('Skriv < eller >. Sæt ring om den plads, der afgør det.', () => cols(A.map(([a, b], i) => card(col([row([lab(i), eq(`${a} [${sgn(a, b)}] ${b}`, { fs: 23 })], 12), choice(SMAA, SMAA[FRA(a, b)], { w: 96, gap: 6, fs: 17, fact: { plads: [a, b] } })], 9), { h: 104, st: 'padding:9px 9px' })), 2));
      const p2 = part('Skriv de tre tal i rækkefølge. Begynd med det mindste.', () => col(many(3, (i) => { const d = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), P3 = shuffle([[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]).slice(0, 3).map((p) => +p.map((k) => d[k]).join('')); const S = P3.slice().sort((a, b) => a - b); return S.join() === P3.join() || !P3.some((x, j) => P3.some((y, q) => q > j && String(x)[0] === String(y)[0])) ? null : [P3, S]; }, (x) => x[1].join()).map(([P3, S], i) => card([lab(i), text(P3.join('\u00a0\u00a0\u00a0\u00a0'), { w: 180, fs: 20 }), eq(`[${S[0]}] < [${S[1]}] < [${S[2]}]`, { w: 72 })], { h: 54 })), 7));
      const D = kopio(DATA), N = many(1, () => { const [a, b] = par(1), c = Math.floor(a / 100) * 100 + ri(1, 99); return c !== a && c !== b && !digits(c).slice(1).includes(0) ? shuffle([a, b, c]) : null; }, (x) => x.join())[0];
      const p3 = part(D[0], () => row([taulu([[D[2], D[3]], ...D[1].map((n, i) => [n, String(N[i])])], { fs: 18, cw: [122, 128], fact: { tabel3: [D[1], N] } }), col([[D[4], Math.max(...N)], [D[5], Math.min(...N)]].map(([q, m], i) => card(col([row([lab(i), text(q)], 6), choice(D[1], D[1][N.indexOf(m)], { w: 114, gap: 6, fs: 17, fact: { hvem: i ? 'min' : 'max' } })], 6), { h: 82 })), 7, 'flex:1 1 auto')], 14));
      return { html: [p1, p2, p3] };
    }
    const KL = many(3, (i) => { const kind = [0, 1, 2][(i + page().v) % 3], [a, b] = par(kind === 0 ? 0 : 1).map(digits); let x, y; if (kind === 0) { x = [a[0], '■', a[2]]; y = [b[0], '■', b[2]]; } else if (kind === 1) { x = [a[0], '■', a[2]]; y = [a[0], '■', b[2] === a[2] ? (b[2] + 1) % 10 : b[2]]; } else { x = [a[0], a[1], '■']; y = [a[0], b[1], '■']; } return [x.join(''), y.join('')]; }, (x) => x.join());
    const VED = 'det kan man ikke vide', best = ([x, y]) => { const F = (s) => Array.from({ length: 10 }, (_, k) => +s.replace('■', k)); return Math.min(...F(x)) > Math.max(...F(y)) ? x : Math.min(...F(y)) > Math.max(...F(x)) ? y : F(x)[0] - F(y)[0] && x.indexOf('■') === 2 && x.slice(0, 2) !== y.slice(0, 2) ? (x > y ? x : y) : VED; };
    const p1 = part('Et ciffer er dækket i hvert tal. Hvilket tal er størst?', () => cols(KL.map((x, i) => card(col([lab(i), choice([...x, VED], best(x), { gap: 8, fs: 17, fact: { klat: x } }).replace(new RegExp(`(data-dn-opt="${VED}"[^>]*style=")`), '$1padding:4px 5px;')], 4), { h: 122 })), 3));
    const p2 = part('Hvilke cifre kan der stå under det sorte felt? Skriv dem alle.', () => cols(many(4, (i) => { const k = i % 2 ? 2 : 1, a = tal3(0), g = i < 2 ? '>' : '<', d = digits(a), t = +d.map((x, j) => (j < k ? x : j === k ? ri(3, 6) : ri(1, 9))).join(''), s = d.map((x, j) => (j === k ? '■' : x)).join(''), L = Array.from({ length: 10 }, (_, q) => q).filter((q) => (g === '>' ? +s.replace('■', q) > t : +s.replace('■', q) < t)); return L.length > 1 && L.length < 6 && +a !== t ? [s, g, t, L] : null; }, ([s, , t]) => ['s' + s, 't' + t]).map(([s, g, t, L], i) => card([lab(i), text(`${s} ${g} ${t}`, { fs: 20, w: 120 }), fbox(L.join(', '), { cifre: [s, g, t] }, { w: 138 })], { h: 52 })), 2));
    const M = many(2, () => { const n = tal3(0), d = digits(n).sort(), all = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map((p) => +p.map((k) => d[k]).join('')), lo = Math.floor(n / 10) * 10 - ri(0, 2) * 10, hi = Math.floor(n / 10) * 10 + ri(2, 4) * 10; return lo < n && n < hi && hi < 1000 && all.filter((x) => x > lo && x < hi).length === 1 && all.filter((x) => String(x)[0] === String(n)[0]).length === 2 ? [n, d, lo, hi] : null; }, ([n]) => n);
    const p3 = part('Brug alle tre cifre. Skriv tallet.', () => cols(M.map(([n, d, lo, hi], i) => card([lab(i), text(`Cifrene er ${d.join(', ').replace(/, (\d)$/, ' og $1')}. Tallet er større end ${lo} og mindre end ${hi}.`, { w: 210 }), fbox(String(n), { gaade: [d, lo, hi] }, { w: 68 })], { h: 78, st: 'padding:8px 9px;gap:7px' })), 2));
    const a = nimi(1).n, F = kopio([
      ['398 er større end 412, for 9 og 8 er store cifre.', 'nej', 'Hundrederne afgør det. 4 hundreder er mere end 3 hundreder'],
      ['Jeg behøver kun se på hundrederne, når jeg sammenligner 618 og 581.', 'ja', '6 hundreder er mere end 5 hundreder, så resten betyder ikke noget'],
      ['Et tal med tre cifre er altid større end et tal med to cifre.', 'ja', 'Det mindste tal med tre cifre er 100, og det største med to cifre er 99'],
      ['570 er større end 507. Det er enerne, der afgør det.', 'nej', '570 er størst, men tierne afgør det: 7 tiere er mere end 0 tiere'],
      ['Når hundrederne er ens, er det altid enerne, der afgør det.', 'nej', 'Man ser på tierne først. 482 er større end 467, selv om 7 er mere end 2'],
    ]);
    const p4 = part(`${a} siger: »${F[0]}« Er det rigtigt? Forklar.`, () => col([choice(['ja', 'nej'], F[1], { w: 90, fact: { siger: F[0] } }), lines(2, '', `for eksempel: ${F[2]}`)], 6));
    return { html: [daekket(p1), daekket(p2), p3, p4] };
  },
};

/* ------------------------------------------------------------------ G2-398 */
const cifferkort = (D, s = 44) => { const h = Math.round(s * 1.3); let b = ''; D.forEach((d, i) => { if (d === null) { b += G.rect(2 + i * (s + 7), 2, s, h, { f: '#FFFFFF', c: '#8A8276', w: 2, r: 6 }).replace('<rect ', '<rect stroke-dasharray="5 4" '); return; } b += G.rect(2 + i * (s + 7), 2, s, h, { f: '#FFF4D6', c: T.ink, w: 2, r: 6 }) + K.tx(2 + i * (s + 7) + s / 2, 2 + h / 2 + s * 0.24, String(d), Math.round(s * 0.68)); page().printed.push(String(d)); }); const g = G.S(D.length * (s + 7) - 3, h + 4, b); return D.includes(null) ? g : shows(g, { kort: D }); };
const PERM = (D, n = 3) => { const out = new Set(), go = (p, rest) => { if (p.length === n) { if (p[0] !== 0) out.add(+p.join('')); return; } rest.forEach((x, i) => go([...p, x], rest.filter((_, j) => j !== i))); }; go([], D); return [...out].sort((a, b) => a - b); };
const tre = (z) => { const D = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, z ? 2 : 3); if (z) D.splice(ri(0, 2), 0, 0); return D; };
const usort = (D) => { const P3 = PERM(D), n = +D.join(''); return n !== P3[0] && n !== P3[P3.length - 1]; };
const kort = {
  mode: 'kort', title: 'Cifferkort: største og mindste tal',
  how: {
    1: 'Klip små kort med cifrene, og lad barnet flytte rundt på dem, før det skriver. Spørg: Hvilket kort skal ligge på hundredernes plads, når tallet skal være størst?',
    2: 'Kortet med 0 kan ikke ligge forrest, for så har tallet kun to cifre. Lad barnet lægge alle de tal, det kan, og lede efter en orden: først alle dem, der begynder med det mindste ciffer.',
    3: 'Her er der et kort for meget, så barnet skal også vælge, hvilket kort der ikke skal med. Spil spillet i den sidste opgave bagefter med rigtige kort.',
  },
  know: 'Det største tal får man, når det største ciffer ligger på hundredernes plads, det næststørste på tiernes og det mindste på enernes. Det mindste tal er omvendt, men et 0 må ikke stå først: med 0, 3 og 7 er det mindste tal 307.',
  fn(level) {
    if (level === 1) {
      const A = many(3, () => { const D = tre(0); return usort(D) ? D : null; }, (D) => D.slice().sort().join(''));
      const p1 = part('Hvad er det største tal, man kan lave med kortene? Sæt ring.', () => cols(A.map((D, i) => { const P3 = PERM(D), m = P3[5], W = shuffle([P3[4], P3[3], P3[0]]).slice(0, 2); return card(col([row([lab(i), cifferkort(D, 40)], 6), choice(seat(String(m), W.map(String), sted(i, 'maks')), String(m), { w: 60, gap: 6, fact: { laegStoerst: 1 } })], 9), { h: 128, st: 'padding:9px 9px' }); }), 3));
      const B = many(4, () => { const D = tre(0); return usort(D) && !A.some((x) => x.slice().sort().join() === D.slice().sort().join()) ? D : null; }, (D) => D.slice().sort().join(''));
      const p2 = part('Skriv det største og det mindste tal, man kan lave.', () => cols(B.map((D, i) => { const P3 = PERM(D); return card([lab(i), cifferkort(D, 38), col([row([text('størst:', { w: 64 }), fbox(String(P3[5]), { laeg: 'max' }, { w: 66, key: `${P3[5]} (størst)` })], 5), row([text('mindst:', { w: 64 }), fbox(String(P3[0]), { laeg: 'min' }, { w: 66, key: `${P3[0]} (mindst)` })], 5)], 7)], { h: 104, st: 'padding:9px 8px;gap:6px' }); }), 2));
      const p3 = part('Skriv de to tal, man kan lave, når kortet skal ligge på den plads.', () => cols(many(2, () => { const D = tre(0), k = ri(0, 2), at = ri(0, 2); return usort(D) && k !== at ? [D, k, at] : null; }, ([D, k, at]) => [D.slice().sort().join(''), 'a' + at]).map(([D, k, at], i) => { const L = PERM(D).filter((n) => digits(n)[at] === D[k]); return card(col([row([lab(i), text(`${D[k]} på ${['hundredernes', 'tiernes', 'enernes'][at]} plads`)], 7), row([cifferkort(D, 34), fbox(String(L[0]), { fast: [D[k], at, 0] }, { w: 64 }), text('og'), fbox(String(L[1]), { fast: [D[k], at, 1] }, { w: 64 })], 7)], 8), { h: 112, st: 'padding:8px 9px' }); }), 2));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const B = many(4, (i) => { const D = tre(i < 3 ? 1 : 0); return usort(D) && new Set(D).size === 3 ? D : null; }, (D) => D.slice().sort().join(''));
      const p1 = part('Skriv det største og det mindste tal. 0 må ikke stå først.', () => cols(B.map((D, i) => { const P3 = PERM(D); return card([lab(i), cifferkort(D, 38), col([row([text('størst:', { w: 64 }), fbox(String(P3[P3.length - 1]), { laeg: 'max' }, { w: 66, key: `${P3[P3.length - 1]} (størst)` })], 5), row([text('mindst:', { w: 64 }), fbox(String(P3[0]), { laeg: 'min' }, { w: 66, key: `${P3[0]} (mindst)` })], 5)], 7)], { h: 102, st: 'padding:9px 8px;gap:6px' }); }), 2));
      const D6 = many(1, () => { const D = tre(0); return usort(D) ? D : null; }, (D) => D.slice().sort().join(''))[0];
      const p2 = part('Man kan lave seks tal med de tre kort. Skriv dem fra det mindste til det største.', () => card([cifferkort(D6, 40), eq(PERM(D6).map((x) => `[${x}]`).join(' < '), { w: 58, gap: 3, fs: 18 })], { h: 76, st: 'gap:12px;padding:9px 9px' }));
      const C = many(3, () => { const D = tre(0), t = ri(2, 9) * 100 - pick([0, 0, 50]), P3 = PERM(D), dist = P3.map((x) => Math.abs(x - t)).sort((a, b) => a - b), n = P3.find((x) => Math.abs(x - t) === dist[0]); return dist[0] < 60 && dist[1] - dist[0] > 9 && n !== +D.join('') && n !== P3[0] && n !== P3[5] ? [D, t, n] : null; }, ([D, t]) => [D.slice().sort().join(''), 't' + t]);
      const p3 = part('Lav det tal, der er tættest på.', () => cols(C.map(([D, t, n], i) => card(col([row([lab(i), cifferkort(D, 40)], 6), row([text(`tættest på\u00a0${t}:`, { fs: 17, st: 'white-space:nowrap' }), fbox(String(n), { taet: t }, { w: 62 })], 5)], 10), { h: 124, st: 'padding:9px 9px' })), 3));
      return { html: [p1, p2, p3] };
    }
    const [D, a1, b1, c1, tb, tc] = many(1, () => { const X = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), A3 = PERM(X), tb2 = ri(3, 6) * 100, tc2 = ri(3, 8) * 100, ev = A3.filter((x) => x % 2 === 0), b2 = A3.find((x) => x > tb2), ds = A3.map((x) => Math.abs(x - tc2)).sort((p, q) => p - q), c2 = A3.find((x) => Math.abs(x - tc2) === ds[0]); if (!ev.length || !b2 || ds[1] - ds[0] < 5 || new Set([ev[ev.length - 1], b2, c2]).size < 3 || ev[ev.length - 1] === A3[A3.length - 1] || b2 === A3[0] || tb2 === tc2) return null; return [X, ev[ev.length - 1], b2, c2, tb2, tc2]; }, (x) => x[0].slice().sort().join(''))[0];
    const p1 = part('Vælg tre af de fire kort hver gang. Hvilket tal er det?', () => row([card([cifferkort(D, 44)], { h: 164, st: 'padding:10px 12px' }), col([['det største lige tal', a1, { valg: 'lige' }], [`det mindste tal over ${tb}`, b1, { valg: ['over', tb] }], [`det tal, der er tættest på ${tc}`, c1, { valg: ['taet', tc] }]].map(([q, n, f], i) => card([lab(i), text(q, { w: 272 }), fbox(String(n), f, { w: 70 })], { h: 50, st: 'padding:5px 11px;justify-content:space-between' })), 7, 'flex:1 1 auto')], 12));
    const a = nimi(2).n, b = nimi(5).n, F = kopio([
      ['Med 0, 3 og 7 er det mindste trecifrede tal 037.', 'nej', '0 må ikke stå først, for 037 er bare 37. Det mindste tal er 307'],
      ['Med 1, 2 og 3 kan jeg lave et tal, der er større end 321.', 'nej', '3 er det største ciffer og ligger først, og så kommer 2. Større kan det ikke blive'],
      ['Med 5, 5 og 8 kan jeg kun lave tre forskellige tal.', 'ja', 'Tallene er 558, 585 og 855. De to femmere er ens'],
      ['Med 0, 5 og 8 kan jeg lave seks trecifrede tal.', 'nej', 'Tallene er 508, 580, 805 og 850. Der er kun fire, for 0 må ikke stå først'],
      ['Med 2, 4 og 6 er alle de tal, jeg kan lave, lige tal.', 'ja', 'Det sidste ciffer er altid 2, 4 eller 6'],
    ]);
    const p2 = part(`${a} siger: »${F[0]}« Er det rigtigt? Forklar.`, () => col([choice(['ja', 'nej'], F[1], { w: 90, fact: { siger: F[0] } }), lines(2, '', `for eksempel: ${F[2]}`)], 6));
    // the game: largest or smallest number wins; one card lies already
    const [maal, kt, ligger, fri, ret, hv] = kopio([
      ['størst', 8, '■ 4 ■', ['hundredernes', 'enernes'], 'hundredernes', '8 er et stort ciffer og skal være mest værd'],
      ['størst', 1, '■ ■ 6', ['hundredernes', 'tiernes'], 'tiernes', '1 er et lille ciffer. Der skal helst komme et større kort på hundredernes plads'],
      ['mindst', 1, '■ 5 ■', ['hundredernes', 'enernes'], 'hundredernes', '1 er det mindste ciffer, der må stå først, og tallet skal være lille'],
      ['mindst', 9, '■ ■ 3', ['hundredernes', 'tiernes'], 'tiernes', '9 er et stort ciffer. Tallet bliver mindre, når 9 ikke står på hundredernes plads'],
      ['størst', 2, '■ 7 ■', ['hundredernes', 'enernes'], 'enernes', '2 er et lille ciffer. Der skal helst komme et større kort på hundredernes plads'],
    ]);
    const p3 = part(`${b} trækker et kort ad gangen og lægger det på en plads. Det ${maal === 'størst' ? 'største' : 'mindste'} tal vinder.`, () => col([card([shows(cifferkort(ligger.split(' ').map((x) => (x === '■' ? null : +x)), 40), { spil: [maal, kt, ligger] }), text(`Nu trækker ${b} et ${kt}-tal. Hvor er det bedst at lægge det?`, { w: 258, fs: 17 }), choice(fri.map((x) => `på ${x} plads`), `på ${ret} plads`, { stack: true, w: 204, fs: 17, fact: { spilSvar: [maal, kt, ligger] } })], { h: 92, st: 'justify-content:space-between' }), lines(2, 'Det er bedst, fordi', `for eksempel: ${hv}`)], 4));
    return { html: [p1, p2, p3] };
  },
};

module.exports = { PAGES: { 'G1-440': venner, 'G1-483': regel, 'G2-402': skema, 'G2-403': tiere, 'G2-399': plads, 'G2-398': kort }, fbox, PERM, sted };
