/**
 * _da-math-23-tal.js: numbers of 3. klasse (batch da-math-23, 2026-12-28), adapted from _fi-math-2-luvut.js.
 *   tuhat G3-282 · luvut1000 G3-283 · paassa G3-633 · kymmenesosat G3-195 · pakkanen G3-196
 * Danish number words over 100 are written in several words: to hundrede og syvogfyrre (Dansk Sprognævn, « Et eller flere ord »).
 */
'use strict';
const K = require('./_da-math-23-kit.js'), G = require('./_da-math-23-art.js');
const { part, lab, card, cols, col, row, text, read, mid, box, eq, choice, lines, vast, taulu, nimi, ri, pick, shuffle, many, deal, kopio, spot, joo, sekoita, seat, shows, nf, note, page } = K;
const EN = ['', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'syv', 'otte', 'ni', 'ti', 'elleve', 'tolv', 'tretten', 'fjorten', 'femten', 'seksten', 'sytten', 'atten', 'nitten'], TI = ['', '', 'tyve', 'tredive', 'fyrre', 'halvtreds', 'tres', 'halvfjerds', 'firs', 'halvfems'];
/** 47 → syvogfyrre (1-99) */
const ord99 = (n) => (n < 20 ? EN[n] : (n % 10 ? EN[n % 10] + 'og' : '') + TI[Math.floor(n / 10)]);
/** 345 → tre hundrede og femogfyrre (1-999) */
const sana = (n) => { const s = Math.floor(n / 100), r = n % 100; return [s ? `${s === 1 ? 'et' : EN[s]} hundrede` : '', r ? ord99(r) : ''].filter(Boolean).join(' og '); };
const palikat = (n, u = 3.4, o = {}) => { const h = n >= 1000 ? undefined : 10 * u + 8; return shows(G.A.blocks(n, { u, h, ...o }), { palikat: n }); };
const digits = (n) => String(n).split('').map(Number);

/* ------------------------------------------------------------------ G3-282 */
const tuhat = {
  mode: 'tuhat', title: 'Tusind: 10 hundreder er 100 tiere',
  how: {
    1: 'Læg først tusind med ti hundredplader, og tæl højt: et hundrede, to hundrede, tre hundrede … Barnet tæller så hundredpladerne på billederne og finder ud af, hvor mange hundreder der mangler op til tusind.',
    2: 'Byt en hundredplade til ti tierstænger. Barnet siger højt, hvor mange stænger der skal til. I opgaven med flest skal begge antal laves om til det samme, før man sammenligner.',
    3: 'Gå op til tusind i to trin: først til den næste hele tier eller det næste hele hundrede, så til tusind. Hør på forklaringerne i den sidste opgave sammen.',
  },
  know: 'Ti ens giver altid den næste enhed: ti enere er en tier, ti tiere er et hundrede, og ti hundreder er et tusind. Fra tusind og op skriver man et punktum foran de sidste tre cifre: 1.000.',
  fn(level) {
    if (level === 1) {
      const p1 = part('Tæl hundredpladerne. Skriv det, der mangler.', () => cols(kopio([[4, 5, 8, 7], [3, 6, 4, 5], [8, 7, 3, 6], [2, 6, 9, 3], [7, 9, 2, 8]]).map((n, i, all) => card(col([row([lab(i), palikat(n * 100, 2.2)], 6), row([eq(`[${n}] · 100 = [${n * 100}]`)], 0, 'padding-left:30px')], 9), { st: 'padding:10px 9px' })), 2));
      const p2 = part('Hvor meget mangler der op til 1.000?', () => cols(kopio([[600, 100, 400, 500, 800, 700], [200, 300, 900, 600, 100, 400], [500, 800, 700, 200, 300, 900], [200, 950, 700, 450, 500, 750], [600, 350, 100, 850, 250, 400]]).map((n, i) => card([lab(i), eq(`${n} + [${1000 - n}] = 1000`, { w: 62 })], { h: 48, st: 'padding:5px 12px' })), 2, 7));
      const a = nimi(0), [tarina, m, astia, tavara, minne] = kopio([
        [`Skolen har 1000 blyanter i depotet. Der er 100 blyanter i hver kasse. ${a.n} bærer 7 kasser ud til klasserne.`, 7, 'kasser', 'blyanter', 'i depotet'],
        ['Skolen har 1000 ark farvet papir. Der er 100 ark i hver pakke. Eleverne bruger 6 pakker.', 6, 'pakker', 'ark', 'på skolen'],
        ['En butik har 1000 mandariner, 100 i hver kasse. Købmanden sælger 2 kasser.', 2, 'kasser', 'mandariner', 'i butikken'],
        ['En fabrik har 1000 små bolde. Der er 100 bolde i hver sæk. En lastbil kører 3 sække væk.', 3, 'sække', 'bolde', 'på fabrikken'],
        ['En gartner har 1000 blomsterløg. Der er 100 løg i hver pose. Gartneren planter 8 poser.', 8, 'poser', 'blomsterløg', 'hos gartneren'],
      ]);
      const p3 = part('Læs, regn, og skriv svarene.', () => col([read(tarina), card(row([lab(0), text(`Hvor mange ${astia} er der tilbage ${minne}?`, { w: 330 }), vast(10 - m, astia, `1000 : 100 − ${m} = ${10 - m}`, { bare: 1 })], 8), { h: 54 }), card(row([lab(1), text(`Hvor mange ${tavara} er der tilbage ${minne}?`, { w: 330 }), vast((10 - m) * 100, tavara, `1000 − ${m} · 100 = ${(10 - m) * 100}`, { bare: 1 })], 8), { h: 54 })], 8));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const Q = kopio([[[8, 83], [5, 54], [4, 35]], [[6, 63], [10, 94], [7, 73]], [[4, 44], [8, 76], [6, 65]], [[7, 66], [4, 43], [5, 58]], [[6, 64], [7, 75], [3, 26]]]);
      const A = many(6, (i) => { const n = i % 2 ? ri(2, 9) * 10 : ri(21, 98); return Q.some((q) => q[1] === n) ? null : n; }, (n) => n);
      const p1 = part('Hvor mange tiere? Der er 10 tiere i et hundrede.', () => cols(A.map((n, i) => card([lab(i), i < 3 ? eq(`${n * 10} = [${n}] · 10`, { w: 62 }) : eq(`${n} · 10 = [${n * 10}]`, { w: 66 })], { h: 62 })), 2));
      const p2 = part('Hvor meget mangler der op til 1.000?', () => cols(many(4, () => { const x = ri(11, 89); return x % 10 === 0 || A.includes(x) || A.includes(100 - x) ? null : x * 10; }, (x) => [Math.floor(x / 100), x % 100]).map((x, i) => card([lab(i), eq(`${x} + [${1000 - x}] = 1000`, { w: 66 })], { h: 66 })), 2));
      const p3 = part('Hvad er mest? Sæt ring om det.', () => cols(Q.map(([s, k], i) => { const L = lab(i), big = s * 10 > k, x = `${s} hundreder`, y = `${k} tiere`, at = Q.map(([s1, k1], j) => (s1 * 10 > k1 ? spot(j, 2, 'kumpi') : 1 - spot(j, 2, 'kumpi'))), turn = i === 1 && at.every((z) => z === at[0]) ? 1 : 0; return card(row([L, choice(spot(i, 2, 'kumpi') !== turn ? [y, x] : [x, y], big ? x : y, { stack: true, w: 145, why: big ? `${s * 100} > ${k * 10}` : `${k * 10} > ${s * 100}` })], 8), { h: 104 }); }), 3));
      return { html: [p1, p2, p3] };
    }
    const p1 = part('Hvor meget mangler der op til 1.000?', () => cols(many(6, (i) => { const x = i < 2 ? 1000 - ri(2, 9) : i < 4 ? ri(2, 8) * 100 + ri(91, 98) : ri(12, 88) * 10 + ri(1, 9); return x; }, (x) => [x, 'k' + (x % 100)]).map((x, i) => card([lab(i), eq(`${x} + [${1000 - x}] = 1000`, { w: 66 })], { h: 52 })), 2));
    const a = nimi(0), b = nimi(1), m = kopio([72, 63, 38, 45, 26]);
    const A2 = K.yksi([[`Til skolefesten er der trykt 1000 lodsedler. De ligger i bundter med 10 lodsedler. ${a.g} klasse har solgt ${m} bundter.`, 'bundter', 'lodsedler'], [`Til et loppemarked er der 1000 kort. De ligger i bunker med 10 kort. ${a.n} sælger ${m} bunker.`, 'bunker', 'kort'], [`Til en stor fest er der købt 1000 paptallerkener. Der er 10 tallerkener i hver pakke. Gæsterne bruger ${m} pakker.`, 'pakker', 'tallerkener'], [`Et værksted har 1000 skruer. Der er 10 skruer i hver pose. Tømreren bruger ${m} poser.`, 'poser', 'skruer'], [`Skolens værksted har 1000 perler. Der er 10 perler i hver æske. ${a.g} klasse bruger ${m} æsker.`, 'æsker', 'perler']], 'tuhat');
    const p2 = part('Læs, regn, og skriv svarene.', () => col([read(A2[0]), card(row([lab(0), text(`Hvor mange ${A2[1]} er der tilbage?`, { w: 300 }), vast(100 - m, A2[1], `1000 : 10 − ${m} = ${100 - m}`, { bare: 1 })], 8), { h: 52 }), card(row([lab(1), text(`Hvor mange ${A2[2]} er der tilbage?`, { w: 300 }), vast((100 - m) * 10, A2[2], `1000 − ${m} · 10 = ${(100 - m) * 10}`, { bare: 1 })], 8), { h: 52 })], 8));
    const L = [['99 tiere og 10 enere', 99, 10, 10, 1], ['9 hundreder og 9 tiere', 9, 100, 9, 10], ['8 hundreder og 20 tiere', 8, 100, 20, 10], ['90 tiere og 10 enere', 90, 10, 10, 1], ['5 hundreder og 50 tiere', 5, 100, 50, 10], ['7 hundreder og 40 tiere', 7, 100, 40, 10]], q = L[(page().v - 1) % 6], s = q[1] * q[2] + q[3] * q[4], ok = s === 1000;
    const p3 = part(`${b.n} siger: »Tusind er ${q[0]}.« Er det rigtigt? Forklar.`, () => col([choice(['ja', 'nej'], ok ? 'ja' : 'nej', { w: 100, why: `${q[1]} · ${q[2]} + ${q[3]} · ${q[4]} ${ok ? '=' : s > 1000 ? '>' : '<'} 1000` }), lines(3, '', `for eksempel: ${q[1]} · ${q[2]} = ${q[1] * q[2]} og ${q[3]} · ${q[4]} = ${q[3] * q[4]}, i alt ${nf(s)}`)], 6));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-283 */
const luvut1000 = {
  mode: 'luvut1000', title: 'Læs, skriv og vis tal til 1.000',
  how: {
    1: 'Barnet siger først, hvor mange hundreder, tiere og enere der er på billedet, og læser så tallet højt. Hør efter i talordene: Efter hundrederne kommer enerne før tierne.',
    2: 'Læs talordene højt sammen, og klap ved hundreder, enere og tiere. På tallinjen finder I først ud af, hvor langt der er mellem to streger.',
    3: 'Skriv talordet, som man siger det: først hundrederne, så »og« og resten i ét ord. Ved kortene kan barnet prøve med rigtige talkort. Prøv tallet i gåden på alle ledetråde.',
  },
  know: 'Tal over hundrede skrives i flere ord: tre hundrede og femogfyrre. Resten under hundrede er ét ord. Nul viser en tom plads: Er der ingen tiere, skriver man 0 på tiernes plads.',
  fn(level) {
    if (level === 1) {
      const N = many(3, (i) => { const s = ri(1, 4), k = i === 2 ? 0 : ri(1, 6), y = ri(2, 8); return s === k || k === y || s === y ? null : s * 100 + k * 10 + y; }, (n) => ['s' + digits(n)[0], 'y' + (n % 10), n]);
      const order = shuffle(N);
      const p1 = part('Hvilket tal viser billedet? Udfyld felterne.', () => col(order.map((n, i) => { const d = digits(n); return card([lab(i), `<div style="width:310px">${palikat(n, 4.4)}</div>`, col([row([eq(`${n} = [${d[0]}] · 100 + [${d[1]}] · 10 + [${d[2]}]`.replace(`${n} = `, ''), { plain: 1, fs: 18, w: 36, h: 34, gap: 4, why: `${n} = ${d[0]} · 100 + ${d[1]} · 10 + ${d[2]}` })]), row([text('Tallet er'), eq(`[${n}]`, { plain: 1, w: 72, why: `${d[0]} · 100 + ${d[1]} · 10 + ${d[2]} = ${n}` })], 8)], 8)], { st: 'padding:9px 10px;gap:6px' }); }), 9));
      const p2 = part('Læs talordet. Sæt ring om det samme tal.', () => col(many(4, () => { const [a, b, c] = [ri(2, 9), ri(2, 9), ri(1, 9)]; return new Set([a, b, c]).size < 3 ? null : a * 100 + b * 10 + c; }, (n) => ['a' + digits(n)[0], n]).map((n, i) => { const [a, b, c] = digits(n), w = [a * 100 + c * 10 + b, b * 100 + a * 10 + c]; return card([lab(i), text(sana(n), { w: 352 }), choice(seat(nf(n), w.map(String), spot(i, 3, 'sana')), nf(n), { w: 66, gap: 8, fact: { sana: sana(n), n } })], { h: 54 }); }), 7));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const W4 = many(4, (i) => { const n = i === 1 ? ri(2, 9) * 100 + ri(2, 9) : i === 2 ? ri(2, 9) * 100 + ri(1, 9) * 10 : i === 3 ? ri(2, 9) * 100 + ri(11, 19) : ri(2, 9) * 100 + ri(2, 9) * 10 + ri(1, 9); return n; }, (n) => ['a' + Math.floor(n / 100), n]);
      const p1 = part('Skriv tallet med cifre.', () => col(shuffle(W4).map((n, i) => card([lab(i), text(sana(n), { w: 430 }), eq(`[${n}]`, { plain: 1, w: 80, key: `${n}`, why: `${n} = ${Math.floor(n / 100) * 100} + ${n % 100}` })], { h: 50 })), 7));
      const D = many(4, (i) => { const n = i === 1 ? ri(2, 9) * 100 + ri(2, 9) : ri(2, 9) * 100 + ri(1, 9) * 10 + (i === 3 ? 0 : ri(1, 9)); return W4.includes(n) ? null : n; }, (n) => ['a' + Math.floor(n / 100), n]);
      const p2 = part('Del tallet op i hundreder, tiere og enere.', () => cols(D.map((n, i) => { const o = [Math.floor(n / 100) * 100, Math.floor(n / 10) % 10 * 10, n % 10].filter(Boolean); return card([lab(i), eq(`${n} = ${o.map((x) => `[${x}]`).join(' + ')}`, { fs: 19, w: 48 })], { h: 54, st: 'padding:8px 7px;gap:4px' }); }), 2));
      const pt = many(4, () => { const x = ri(1, 19) * 50; return x === 500 ? null : x; }, (x) => [x, 'n' + Math.floor(x / 150)]).sort((a, b) => a - b);
      const p3 = part('Hvilket tal peger pilen på?', () => card(col([G.lukusuora({ min: 0, max: 1000, step: 50, nums: [0, 500, 1000], pts: pt.map((v, i) => ({ v, l: 'abcd'[i] })), w: 640 }), row(pt.map((v, i) => row([lab(i), eq(`[${v}]`, { plain: 1, w: 70 })], 4)), 40, 'justify-content:center')], 6), { st: 'padding:9px 6px' }));
      return { html: [p1, p2, p3] };
    }
    const W2 = many(2, (i) => (i ? ri(2, 9) * 100 + ri(11, 19) : ri(2, 9) * 100 + ri(2, 9) * 10 + ri(1, 9)), (n) => Math.floor(n / 100));
    const p1 = part('Skriv tallet med ord.', () => col(W2.map((n, i) => card([lab(i), text(String(n), { fs: 22, w: 50 }), lines(1, '', sana(n), 540)], { h: 45 })), 6));
    const D = many(2, (i) => { const d = many(3, () => ri(i ? 0 : 1, 9), (x) => x); return i && !d.includes(0) ? null : d; }, (d) => d.slice().sort().join('')).map((d) => {
      // the cards never lie in the order of an answer
      const [x, y, z] = d.slice().sort((a, b) => a - b), s = d.join(''); return x === 0 && [`${y}0${z}`, `0${y}${z}`].includes(s) ? [z, 0, y] : s === `${z}${y}${x}` || s === `${x}${y}${z}` ? [d[1], d[0], d[2]] : d;
    });
    const kortti = (d) => `<span style="box-sizing:border-box;width:44px;height:54px;border:2px solid ${K.T.teal};border-radius:8px;background:${K.T.tealSoft};font-family:'Baloo 2',cursive;font-weight:700;font-size:28px;line-height:52px;text-align:center;flex-shrink:0">${d}</span>`;
    const p2 = part('Lav trecifrede tal med de tre kort. Brug alle kort hver gang.', () => col(D.map((d, i) => { const up = d.slice().sort((a, b) => b - a), lo = d.slice().sort((a, b) => a - b); if (lo[0] === 0) [lo[0], lo[1]] = [lo[1], 0]; page().printed.push(d.join(' ')); return card([lab(i), shows(row(d.map(kortti), 7), { kortit: d }), row([text('det største tal:'), eq(`[${up.join('')}]`, { plain: 1, w: 68, key: 'største: ' + up.join('') })], 6), row([text('det mindste tal:'), eq(`[${lo.join('')}]`, { plain: 1, w: 68, key: 'mindste: ' + lo.join('') })], 6)], { st: 'gap:14px' }); }), 7));
    const Y = deal([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 2, 'ener'), R = many(2, (i) => { const s = ri(3, 9), k = ri(1, s - 1), y = Y[i]; return s === y || k === y ? null : [s, k, y]; }, ([s]) => s);
    const p3 = part('Find tallet med ledetrådene.', () => cols(R.map(([s, k, y], i) => { const e = s - k; return card(col([row([lab(i), text(`Der er ${s} hundreder.`)]), text(`Der er ${e} færre tiere end hundreder.\n${y === 0 ? 'Der er ingen enere.' : `Der er ${y} ${y === 1 ? 'ener' : 'enere'}.`}`), row([text('Tallet er'), eq(`[${s * 100 + k * 10 + y}]`, { plain: 1, w: 74, why: `${s} · 100 + (${s} − ${e}) · 10 + ${y} = ${s * 100 + k * 10 + y}` })], 8)], 2)); }), 2));
    const a = ri(2, 7) * 100, pt = many(3, () => { const x = a + ri(1, 19) * 10; return x === a + 100 ? null : x; }, (x) => [x, 'n' + Math.floor((x - a) / 30)]).sort((x, y) => x - y);
    const p4 = part('Hvilket tal peger pilen på?', () => card(col([G.lukusuora({ min: a, max: a + 200, step: 10, nums: [a, a + 100, a + 200], pts: pt.map((v, i) => ({ v, l: 'abc'[i] })), w: 640 }), row(pt.map((v, i) => row([lab(i), eq(`[${v}]`, { plain: 1, w: 70 })], 4)), 40, 'justify-content:center')], 2), { st: 'padding:4px 6px' }));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-633 */
const paassa = {
  mode: 'paassa', title: 'Regn med hundreder og tiere i hovedet',
  how: {
    1: 'Sig regnestykkerne højt: tre tiere plus fire tiere, tre hundreder plus fire hundreder. Barnet opdager, at det samme lille regnestykke hjælper hver gang.',
    2: 'Spørg, før I regner: Er det hundrederne eller tierne, der ændrer sig? Når summen går over et helt hundrede, deler barnet tallet i to, så der først bliver et helt hundrede.',
    3: 'Et tal, der mangler, kan findes med det modsatte regnestykke. Hør på flere måder i den sidste opgave: Alle måder, der fører til det rigtige svar, er gode.',
  },
  know: 'Når man regner i hovedet, tænker man på, hvad cifrene er værd: 300 er 3 hundreder, og 30 er 3 tiere. Derfor er det godt at kunne plusstykkerne op til 20 udenad.',
  fn(level) {
    if (level === 1) {
      const S = many(6, (i) => { const a = ri(3, 9), b = ri(1, 8); if (i % 2) return a > b && a - b > 1 && b > 1 ? [a, '−', b, a - b] : null; return a + b < 10 && b > 1 ? [a, '+', b, a + b] : null; }, ([a, o, b]) => [[a, b].sort().join('-') + o, a + o + 'x']);
      const p1 = part('Regn først det lille regnestykke. Brug det til de næste.', () => cols(S.map(([a, o, b, s], i) => card(col([row([lab(i), eq(`${a} ${o} ${b} = [${s}]`, { w: 44 })]), eq(`${a * 10} ${o} ${b * 10} = [${s * 10}]`, { w: 52 }), eq(`${a * 100} ${o} ${b * 100} = [${s * 100}]`, { w: 58 })], 7, 'align-items:flex-end'), { st: 'justify-content:center;padding:10px 6px' })), 3));
      const M = many(6, (i) => { const s = ri(1, 9) * 100, k = ri(1, 9) * 10; return i % 2 ? [s + k, '−', i === 5 ? s : k, i === 5 ? k : s] : [s, '+', k, s + k]; }, ([a, , , s]) => [Math.floor(Math.max(a, s) / 100), 'k' + (Math.max(a, s) % 100)]);
      const p2 = part('Regn i hovedet.', () => cols(M.map(([a, o, b, s], i) => card([lab(i), eq(`${a} ${o} ${b} = [${s}]`, { w: 56, fs: 20 })], { h: 58, st: 'padding:8px 8px;gap:4px' })), 3));
      const a = nimi(0), [x, y, tarina, u] = kopio([
        [500, 300, `${a.n} samler på postkort. Der er 500 kort i den røde kasse og 300 kort i den blå. Hvor mange kort er der i alt?`, 'kort'],
        [400, 300, 'Skolens bibliotek har 400 fagbøger og 300 bøger med historier. Hvor mange bøger er det i alt?', 'bøger'],
        [600, 200, 'Der er 600 passagerer i toget. På stationen stiger 200 flere på. Hvor mange passagerer er der så i toget?', 'passagerer'],
        [200, 500, 'Der bliver solgt 200 billetter til en koncert mandag og 500 billetter tirsdag. Hvor mange billetter bliver der solgt i alt?', 'billetter'],
        [300, 600, 'Der kommer 300 gæster i svømmehallen fredag og 600 gæster lørdag. Hvor mange gæster kommer der i alt?', 'gæster'],
      ]);
      const p3 = part('Læs, regn, og skriv svaret.', () => card(col([text(tarina, { w: 640 }), row([eq(`[${x}] + [${y}] = [${x + y}]`, { w: 62 }), vast(x + y, u, `${x} + ${y} = ${x + y}`)], 26)], 8)));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const A = many(4, (i) => { const n = ri(3, 6) * 100 + ri(3, 6) * 10, s = ri(2, 3), op = i % 2 ? '−' : '+'; if (op === '−' && (n / 100 - s < 1 || (n % 100) / 10 - s < 1)) return null; return [n, op, s]; }, ([n]) => [n, 'k' + n % 100]);
      const p1 = part('Er det hundrederne eller tierne, der ændrer sig? Regn.', () => cols(A.map(([n, o, s], i) => { const f = (b) => (o === '+' ? n + b : n - b), sw = (page().v + i) % 2 ? [s * 100, s * 10] : [s * 10, s * 100]; return card(row([lab(i), col(sw.map((b) => eq(`${n} ${o} ${b} = [${f(b)}]`, { w: 66 })), 8)], 8), { h: 96, st: 'justify-content:center' }); }), 2));
      const B = many(3, (i) => { const a = ri(6, 9) * 10, b = ri(3, 8) * 10, h = i * ri(1, 4) * 100; return a + b <= 110 || a === b || a === 100 - (b - (100 - a)) ? null : [h + a, b, 100 - a]; }, ([a, b]) => ['a' + a % 100, 'b' + b, 'h' + Math.floor(a / 100)]);
      const p2 = part('Regn først op til et helt hundrede og så resten.', () => col(B.map(([a, b, c], i) => card([lab(i), eq(`${a} + ${b} = ${a} + [${c}] + [${b - c}] = [${a + b}]`, { w: 62 })], { h: 56, st: 'padding:8px 12px' })), 7));
      const a = nimi(0), [x, y, tarina, u] = kopio([
        [660, 90, `Klassen har læst 660 sider i læseugen. ${a.n} læser 90 sider mere. Hvor mange sider har klassen så læst?`, 'sider'],
        [470, 80, 'Kiosken har 470 juicebrikker. En bil kommer med 80 juicebrikker mere. Hvor mange juicebrikker har kiosken så?', 'juicebrikker'],
        [360, 50, `${a.n} ser 360 gæs fra fugletårnet om morgenen. Om aftenen kommer der 50 gæs mere. Hvor mange gæs er det i alt?`, 'gæs'],
        [280, 70, 'Toget har kørt 280 kilometer. Der er 70 kilometer tilbage. Hvor mange kilometer er hele turen?', 'kilometer'],
        [570, 60, 'En tømrer bruger 570 søm til et skur og 60 søm til en trappe. Hvor mange søm er det i alt?', 'søm'],
      ]);
      const p3 = part('Læs, regn, og skriv svaret.', () => card(col([text(tarina, { w: 640 }), row([eq(`[${x}] + [${y}] = [${x + y}]`, { w: 66 }), vast(x + y, u, `${x} + ${y} = ${x + y}`)], 26)], 9)));
      return { html: [p1, p2, p3] };
    }
    const Q = many(6, (i) => { const a = ri(12, 48) * 10, b = ri(12, 48) * 10; if (a % 100 === 0 || b % 100 === 0 || a === b || a + b > 980) return null; const t = i % 3, bridge = (a % 100) + (b % 100) >= 100; if ((i < 3) === bridge) return null; return [t, a, b]; }, ([, a, b]) => [a, b, a + b]);
    const p1 = part('Hvilket tal mangler? Regn i hovedet.', () => cols(Q.map(([t, a, b], i) => card([lab(i), eq(t === 0 ? `${a} + [${b}] = ${a + b}` : t === 1 ? `[${a + b}] − ${a} = ${b}` : `${a + b} − [${a}] = ${b}`, { w: 66 })], { h: 58 })), 2));
    const [h, o] = many(1, () => { const h = ri(3, 6) * 100 - 10, o = ri(12, 28) * 10; return o % 100 === 0 || o % 100 > 80 ? null : [h, o]; })[0], [h2, o2] = many(1, () => { const x = ri(3, 6) * 100 - 20, y = ri(12, 28) * 10; return y % 100 === 0 || y % 100 > 70 || x + 20 === h + 10 || y === o ? null : [x, y]; })[0], a = nimi(1);
    const p2 = part(`Læs, hvordan ${a.n} regner. Regn på samme måde.`, () => col([read(`${a.n} skal regne ${h} + ${o}. ${a.n} flytter først 10 fra ${o} over til ${h}. Nu er regnestykket ${h + 10} + ${o - 10} = ${h + o}.`), card(row([eq(`${h2} + ${o2} = [${h2 + 20}] + [${o2 - 20}] = [${h2 + o2}]`, { w: 66 })], 0), { h: 60, st: 'justify-content:center' })], 8));
    const [c, d] = many(1, () => { const c = ri(5, 9) * 100 + ri(1, 4) * 10, d = ri(2, 4) * 100 - 10; return c - d < 100 || c - d === h || c === h + o ? null : [c, d]; })[0];
    const p3 = part(`Hvordan regner du ${c} − ${d} i hovedet? Skriv dine trin.`, () => col([lines(3, '', `for eksempel: ${c} − ${d + 10} = ${c - d - 10} og ${c - d - 10} + 10 = ${c - d}`), vast(c - d, '', `${c} − ${d} = ${c - d}`)], 8));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-195 */
const d1 = (n) => nf((n / 10).toFixed(1));   // 13 → 1,3
const kymmenesosat = {
  mode: 'kymmenesosat', title: 'Tiendedele: 0,1 og 1,5',
  how: {
    1: 'Tæl delene i stangen sammen: Der er ti, og de er lige store. Barnet tæller de farvede dele, skriver dem som brøk og siger decimaltallet højt: nul komma to. I opgave 3 er en hel stang farvet og lidt af den næste.',
    2: 'Fra 0 til 1 er tallinjen delt i ti lige store stykker, så et stykke er en tiendedel. Når I sammenligner, kan barnet se, hvilket tal der ligger længst til højre på tallinjen.',
    3: 'Ti tiendedele er en hel. Når tallene skal i rækkefølge, ser man først på de hele og så på tiendedelene.',
  },
  know: 'Foran kommaet står de hele, efter kommaet står tiendedelene. 1,5 læses »en komma fem« og er det samme som halvanden. 1 og 1,0 er lige store, så begge svar er rigtige.',
  fn(level) {
    if (level === 1) {
      const N = kopio([[8, 1, 2, 7, 6, 4], [9, 5, 8, 1, 2, 7], [6, 4, 9, 5, 8, 1], [2, 7, 6, 4, 9, 5], [3, 9, 5, 1, 7, 2]]);
      const p1 = part('Hvor stor en del er farvet? Skriv en brøk og et decimaltal.', () => cols(N.map((n, i) => card(col([row([lab(i), G.murtopalkki(10, n, { w: 268, h: 40 })], 6), `<div style="padding-left:30px">${eq(`{[${n}]/[10]} = [${d1(n)}]`, { w: 62, fw: 42 })}</div>`], 8), { st: 'padding:9px 8px;justify-content:center' })), 2));
      const M = deal([2, 3, 4, 6, 7, 8, 9], 2, 'varita');
      const p2 = part('Farv lige så stor en del af stangen.', () => cols(M.map((n, i) => { const L = lab(i); page().printed.push(d1(n)); note(`${d1(n)}: ${n} dele`); return card(row([L, text(d1(n), { fs: 24, w: 40 }), shows(G.murtopalkki(10, 0, { w: 232, h: 40 }), { varita: n })], 6), { h: 62, st: 'padding:9px 8px' }); }), 2));
      const E = kopio([[5, 2], [3, 6], [7, 1], [4, 8], [9, 5]]);
      const p3 = part('Én hel stang og lidt til. Hvilket decimaltal er det?', () => cols(E.map((n, i) => card(col([row([lab(i), G.murtopalkki(10, 10, { w: 268, h: 32 })], 6), `<div style="padding-left:30px">${G.murtopalkki(10, n, { w: 268, h: 32 })}</div>`, `<div style="padding-left:30px">${eq(`1 + {${n}/10} = [${d1(10 + n)}]`, { w: 62 })}</div>`], 7), { st: 'padding:9px 8px;justify-content:center' })), 2));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const N = kopio([[2, 7, 9, 13, 18], [3, 6, 8, 12, 15], [1, 4, 11, 14, 17], [2, 8, 12, 16, 19], [4, 6, 9, 15, 17]]);
      const p1 = part('Hvilket decimaltal peger pilen på?', () => card(col([G.lukusuora({ min: 0, max: 2, step: 0.1, nums: [0, 1, 2], pts: N.map((v, i) => ({ v: v / 10, l: 'abcde'[i] })), w: 640 }), row(N.map((v, i) => row([lab(i), eq(`[${d1(v)}]`, { plain: 1, w: 58 })], 3)), 24, 'justify-content:center')], 8), { st: 'padding:12px 6px' }));
      const Q = many(6, (i) => { const a = ri(1, 9), b = ri(1, 9), t = i % 3; if (a === 5 || b === 5) return null; if (t === 2) return i === 2 ? [d1(a), '=', `{${a}/10}`, a, a] : a === b ? null : [`{${a}/10}`, a < b ? '<' : '>', d1(b), a, b]; return a === b ? null : [d1(a), a < b ? '<' : '>', d1(b), a, b]; }, ([, , , a, b]) => [a * 10 + b, b * 10 + a, 'a' + a]);
      const p2 = part('Skriv <, > eller =.', () => cols(shuffle(Q).map(([a, s, b], i) => card([lab(i), eq(`${a} [${s}] ${b}`)], { h: 66 })), 3));
      const nf5 = kopio([0, 1, 2, 3, 4]), p3 = part(`${['Halvdelen', 'En femtedel', 'To femtedele', 'Tre femtedele', 'Fire femtedele'][nf5]} af stangen er farvet. Skriv det, der mangler.`, () => card(row([G.murtopalkki(10, nf5 ? 2 * nf5 : 5, { w: 290, h: 44, tyk: nf5 ? 2 : 5 }), eq(nf5 ? `{${nf5}/5} = {[${2 * nf5}]/10} = [0,${2 * nf5}]` : '{1/2} = {[5]/10} = [0,5]', { w: 62, fw: 42 })], 22), { h: 78, st: 'justify-content:center' }));
      const a = nimi(0), [s, r, tarina] = kopio([
        [3, 3, `En plade chokolade har 10 lige store stykker. ${a.n} spiser 3 stykker, og en ven spiser 3 stykker. Hvor stor en del af pladen er spist?`],
        [1, 3, `En pizza er skåret i 10 lige store stykker. ${a.n} spiser 1 stykke, og en ven spiser 3 stykker. Hvor stor en del af pizzaen er spist?`],
        [2, 5, 'En køkkenhave er delt i 10 lige store bede. Der er gulerødder i 2 bede og ærter i 5 bede. Hvor stor en del af haven er sået til?'],
        [4, 5, `Et stakit har 10 lige lange stykker. ${a.n} maler 4 stykker, og far maler 5 stykker. Hvor stor en del af stakittet er malet?`],
        [6, 2, `En strimmel papir er delt i 10 lige store dele. ${a.n} farver 6 dele blå og 2 dele røde. Hvor stor en del af strimlen er farvet?`],
      ]), tot = s + r;
      const p4 = part('Læs, og svar.', () => card(col([text(`${tarina} Skriv et decimaltal.`, { w: 640 }), vast(d1(tot), '', `${s}/10 + ${r}/10 = ${d1(tot)}`)], 8)));
      return { html: [p1, p2, p3, p4] };
    }
    const N = many(4, (i) => (i < 2 ? ri(11, 19) : ri(2, 9)), (x) => [x, 'n' + Math.floor(x / 3)]).sort((a, b) => a - b);
    const p1 = part('Hvilket tal peger pilen på? Skriv et decimaltal og en brøk.', () => card(col([G.lukusuora({ min: 0, max: 2, step: 0.1, nums: [0, 1, 2], pts: N.map((v, i) => ({ v: v / 10, l: 'abcd'[i] })), w: 640 }), row(N.map((v, i) => row([lab(i), eq(`[${d1(v)}] = {[${v}]/10}`, { w: 54, fw: 40, fs: 20 })], 3)), 12, 'justify-content:center')], 8), { st: 'padding:10px 4px' }));
    const [m, o] = kopio([[3, 6], [2, 7], [1, 8], [4, 9], [2, 5]]), S = many(4, (i) => { const x = i === 0 ? kopio([10, 20, 10, 20, 10]) : i === 1 ? ri(11, 19) : ri(1, 9); return x === 10 + m ? null : x; }, (x) => x), SS = S.slice().sort((a, b) => a - b);
    const p2 = part('Skriv tallene i rækkefølge. Begynd med det mindste.', () => card(col([row(sekoita(S).map((n) => text(d1(n), { fs: 22 })), 50, 'justify-content:center'), eq(SS.map((n) => `[${d1(n)}]`).join(' < '), { w: 70 })], 9, 'align-items:center;width:100%')));
    const [q, r] = kopio([[15, 3], [14, 8], [12, 5], [18, 6], [16, 2]]);
    const p3 = part('Hvilket tal er det?', () => col([kopio([['0,1 større end 0,9', '0,9 + 0,1 = 1', '1'], ['0,2 større end 1,8', '1,8 + 0,2 = 2', '2'], ['0,2 større end 0,8', '0,8 + 0,2 = 1', '1'], ['0,1 større end 1,9', '1,9 + 0,1 = 2', '2'], ['0,3 større end 0,7', '0,7 + 0,3 = 1', '1']]), [`0,1 mindre end ${d1(q)}`, `${d1(q)} − 0,1 = ${d1(q - 1)}`, d1(q - 1)], [`${d1(r)} større end 1`, `1 + ${d1(r)} = ${d1(10 + r)}`, d1(10 + r)]].map(([t, w, k], i) => card([lab(i), text(t, { w: 260 }), eq(`[${k}]`, { plain: 1, w: 66, why: w, key: /^[12]$/.test(k) ? `${k} (også ${k},0)` : k })], { h: 48, st: 'padding:5px 12px' })), 6));
    const a = nimi(0);
    const p4 = part(`${a.n} siger: »${d1(10 + m)} er mindre end ${d1(o)}, fordi ${m} er mindre end ${o}.« Hvad er gået galt?`, () => lines(2, '', `for eksempel: man ser først på de hele; ${d1(10 + m)} har én hel, og ${d1(o)} har ingen hele`));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-196 */
const ast = (n) => `${nf(n)} °C`;
const VKO = ['mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag'];
const pakkanen = {
  mode: 'pakkanen', title: 'Minusgrader: koldere end nul',
  how: {
    1: 'Find først nul på termometeret. Over nul er det plusgrader, under nul er det minusgrader. Hver lille streg er en grad. Barnet læser temperaturen højt: minus fem grader. Man kan også sige fem graders frost.',
    2: 'Tæl nedad fra nul, en streg ad gangen. Jo længere man kommer under nul, jo koldere er det. Tegningen af termometeret hjælper, når I sammenligner.',
    3: 'Barnet holder fingeren på termometeret og tæller en grad ad gangen op eller ned. Der skal ikke læres regler for at regne med minustal endnu.',
  },
  know: 'Vand fryser til is ved nul grader. Minusgrader skrives med et minus foran, og der er mellemrum før °C: −5 °C. Temperaturerne på siden er fundet på til opgaverne.',
  fn(level) {
    if (level === 1) {
      const neg = deal([-15, -10, -5], 2, 'n'), pos = deal([5, 10, 15, 20], 3, 'p'), five = shuffle([...neg, ...pos]);
      const p1 = part('Aflæs temperaturen. Er det plusgrader eller minusgrader? Sæt ring.', () => cols(five.map((v, i) => card(col([row([lab(i)]), G.mittari(v, { u: 4.4 }), row([eq(`[${nf(v)}] °C`, { plain: 1, w: 52, fs: 18 })], 0), choice(['minusgrader', 'plusgrader'], v < 0 ? 'minusgrader' : 'plusgrader', { stack: true, fs: 16, w: 106, why: v < 0 ? `${nf(v)} < 0` : `${v} > 0` })], 5, 'align-items:center;width:100%'), { st: 'padding:7px 4px' })), 5, 7));
      const T3 = kopio([[12, 0, -3], [0, 7, -8], [4, 0, -6], [-9, 13, 0], [3, -7, 0]]);
      const p2 = part('Farv termometeret op til den rigtige temperatur.', () => cols(T3.map((v, i) => { const L = lab(i); note(ast(v)); return card([L, text(ast(v), { fs: 20, w: 78 }), shows(G.mittari(null, { u: 5 }), { varita: v })], { st: 'padding:7px 6px;gap:4px;justify-content:center' }); }), 3));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const f = (lo, hi) => { const x = ri(lo, hi); return x % 5 === 0 ? null : x; }, V = shuffle(many(5, (i) => (i < 3 ? f(-12, -1) : f(1, 19)), (x) => [x, 'a' + Math.abs(x)]));
      const p1 = part('Aflæs termometeret. En streg er en grad.', () => cols(V.map((v, i) => card(col([row([lab(i)]), G.mittari(v, { u: 7.8 }), eq(`[${nf(v)}] °C`, { plain: 1, w: 56, fs: 19 })], 5, 'align-items:center;width:100%'), { st: 'padding:7px 4px' })), 5, 7));
      const Q = many(3, (i) => { const a = -ri(1, 12), b = i === 1 ? ri(1, 12) : -ri(1, 12); return a === b || Math.abs(a - b) < 3 || Math.abs(a) === Math.abs(b) || (i !== 1 && Math.min(a, b) > -5) ? null : [Math.min(a, b), Math.max(a, b)]; }, ([a, b]) => [a, b]);
      const p2 = part('Hvor er det koldest? Sæt ring om temperaturen.', () => cols(Q.map(([a, b], i) => { const L = lab(i), x = [ast(a), ast(b)]; return card([L, choice(spot(i, 2, 'kylm') ? x.reverse() : x, ast(a), { w: 78, gap: 6, why: `${nf(a)} < ${nf(b)}` })], { h: 60, st: 'padding:7px;gap:4px' }); }), 3));
      const S = many(4, (i) => (i === 0 ? 0 : i === 1 ? ri(2, 9) : -ri(2, 12)), (x) => [x, 'a' + Math.abs(x)]), SS = S.slice().sort((a, b) => a - b);
      const p3 = part('Skriv temperaturerne i rækkefølge. Begynd med den koldeste.', () => card(col([row(sekoita(S).map((n) => text(ast(n), { fs: 21 })), 44, 'justify-content:center'), eq(SS.map((n) => `[${nf(n)}]`).join(' < '), { w: 72 })], 9, 'align-items:center;width:100%')));
      return { html: [p1, p2, p3] };
    }
    // from one morning to the next at most 11 degrees, as in a real week
    const [wk, i0] = kopio([[[2, -3, -7, -8, -1], 3], [[-6, -1, -4, -2, 4], 3], [[-8, -4, -3, -7, 1], 3], [[-2, 1, -5, -1, -4], 2], [[-1, -6, -2, 3, 0], 2]]), lo = Math.min(...wk), hi = Math.max(...wk), up = [i0, wk[i0 + 1] - wk[i0]];
    const p1 = part('Tabellen viser temperaturen hver morgen. Aflæs, og svar.', () => col([mid(taulu([VKO, wk.map(ast)], { w: 640, h: 36, fact: { viikko: wk } })), cols([
      () => [text('Hvilken morgen var koldest?'), eq(`[${VKO[wk.indexOf(lo)]}]`, { plain: 1, w: 150 })],
      () => [text('Hvilken morgen var varmest?'), eq(`[${VKO[wk.indexOf(hi)]}]`, { plain: 1, w: 150 })],
    ].map((f, i) => { const L = lab(i), [a, b] = f(); return card(col([row([L, a]), b], 6)); }), 2), card([lab(2), text(`Hvor mange grader varmere blev det fra ${VKO[up[0]]} morgen til ${VKO[up[0] + 1]} morgen?`, { w: 440 }), eq(`[${up[1]}]`, { plain: 1, w: 56, why: `${nf(wk[up[0]])} + ${up[1]} = ${nf(wk[up[0] + 1])}` }), text('grader')], { h: 54 })], 8));
    const LT = kopio([[-4, 9, 6, 10, -7, 5], [-3, 7, 2, 8, -9, 6], [-6, 8, 3, 10, -8, 6], [-2, 9, 4, 9, -3, 8], [-5, 8, 6, 7, -9, 8]]), Q = many(1, () => { const q = [() => { const [a, d] = LT; const w = K.yksi([['Om morgenen', 'Midt på dagen', 'midt på dagen'], ['Mandag', 'Tirsdag', 'tirsdag'], ['Om natten', 'Om morgenen', 'om morgenen'], ['Lørdag', 'Søndag', 'søndag'], ['Om morgenen', 'Om eftermiddagen', 'om eftermiddagen']], 'lampenee'); return [`${w[0]} er det ${ast(a)}. ${w[1]} er det ${d} grader varmere. Hvor mange grader er det ${w[2]}?`, a + d, `${nf(a)} + ${d} = ${nf(a + d)}`]; }, () => { const [, , a, d] = LT; const w = K.yksi([['Om eftermiddagen', 'Om natten', 'om natten'], ['Fredag', 'Lørdag', 'lørdag'], ['Midt på dagen', 'Om aftenen', 'om aftenen'], ['Onsdag', 'Torsdag', 'torsdag'], ['Om aftenen', 'Om natten', 'om natten']], 'kylmenee'); return [`${w[0]} er det ${ast(a)}. ${w[1]} er det ${d} grader koldere. Hvor mange grader er det ${w[2]}?`, a - d, `${a} − ${d} = ${nf(a - d)}`]; }, () => { const [, , , , a, b] = LT; const w = K.yksi(['i entreen', 'i garagen', 'i kælderen', 'i skuret', 'i drivhuset'], 'missa'); return a === -b ? null : [`Udenfor er det ${ast(a)}, og ${w} er det ${ast(b)}. Hvor mange grader varmere er det ${w}?`, b - a, `${nf(a)} + ${b - a} = ${b}`, 1]; }].map((f) => f()); return q.includes(null) || new Set(q.map((z) => z[1])).size < 3 ? null : q; })[0];
    const p2 = part('Regn. Brug termometeret, og tæl grader.', () => `<div style="display:flex;gap:9px;width:675px">${card(G.mittari(null, { u: 5.4 }).replace(/data-dn-fact="[^"]*"/, 'data-dn-help="1"'), { w: 96, st: 'padding:6px 3px;justify-content:center' })}${col(Q.map(([t, k, w, plain], i) => card(col([row([lab(i), text(t, { w: 510 })], 6), row([text('Svar:'), eq(`[${nf(k)}] ${plain ? 'grader' : '°C'}`, { plain: 1, w: 62, why: w })], 8, 'padding-left:30px')], 5), { w: 570 })), 8)}</div>`);
    return { html: [p1, p2] };
  },
};
module.exports = { PAGES: { 'G3-282': tuhat, 'G3-283': luvut1000, 'G3-633': paassa, 'G3-195': kymmenesosat, 'G3-196': pakkanen }, sana, ord99 };
