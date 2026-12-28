/**
 * _da-math-23-penge.js: kroner and øre (batch da-math-23, 2026-12-28). Every amount is in øre inside this file (50 = 50 øre, 100 = 1 kr.).
 *   2. klasse: sedler G2-631 · halvtreds G2-200 (new)      3. klasse: komma G3-640 · priser G3-181 · overslag G3-641
 * Money that is drawn or paid in cash ends in ,00 or ,50 (the 50 øre coin is the smallest, SOURCES.md); the 1.000 kr. note is no longer in use.
 */
'use strict';
const K = require('./_da-math-23-kit.js'), G = require('./_da-math-23-art.js');
const { T, part, lab, card, cols, col, row, text, box, eq, choice, lines, vast, svg, shows, pic, taulu, pysty, nimi, ri, pick, shuffle, many, deal, kopio, spot, joo, sekoita, seat, eu, note, page, mid, fact } = K;
const { rahat, seteli, vahiten, hintalappu } = G;
/** [name, price in whole kroner, « en bold », picture] */
const TING = [['bold', 80, 'en bold', 'toys/ball'], ['bog', 150, 'en bog', 'classroom/book'], ['puslespil', 90, 'et puslespil', 'activities/puzzle'], ['hue', 110, 'en hue', 'winter/hat'], ['rygsæk', 320, 'en rygsæk', 'classroom/backpack'], ['robot', 280, 'en robot', 'toys/robot'], ['paraply', 120, 'en paraply', 'accessories/umbrella'], ['kælk', 240, 'en kælk', 'winter/sled'], ['lommelygte', 70, 'en lommelygte', 'tools/flashlight'], ['drage', 60, 'en drage', 'toys/kite'], ['skateboard', 350, 'et skateboard', 'toys/skateboard'], ['bamse', 130, 'en bamse', 'toys/teddy_bear'], ['dukke', 180, 'en dukke', 'toys/doll'], ['halstørklæde', 140, 'et halstørklæde', 'accessories/scarf']];
/** [name in the shop, price in øre] */
const VARER = [['1 liter mælk', 1350], ['et rugbrød', 2250], ['en ost', 4850], ['en pose æbler', 1850], ['en pakke smør', 2700], ['en klase bananer', 1650], ['1 liter juice', 2350], ['en pose kartofler', 1900], ['en pakke havregryn', 1450], ['et hæfte', 1200], ['en sæbe', 1750], ['en pose nødder', 3250], ['en bakke tomater', 1950], ['en bakke hindbær', 2950], ['et glas honning', 4200], ['en pose pasta', 1150], ['en pose ris', 2600], ['en pakke is', 3850]];
const kr = (n) => `${n} kr.`, EUR = { fs: 20 };

/* ------------------------------------------------------------------ G2-631 */
const sedler = {
  mode: 'sedler', title: 'Betal med sedler',
  how: {
    1: 'Barnet begynder med den største seddel og tæller videre med de mindre. Læg det samme beløb på bordet med legepenge.',
    2: 'Leg butik. Den, der sælger, tæller byttepengene op fra prisen, til I når det beløb, der blev betalt. Man kan også regne et minusstykke.',
    3: 'Barnet begynder med den største seddel, der er plads til i beløbet. Betaler barnet det rigtige beløb med andre sedler, er det også rigtigt betalt. Spørg så, om det kan gøres med færre.',
  },
  know: 'De danske sedler er 50, 100, 200 og 500 kr. Sedlen på 1.000 kr. bruges ikke mere. De penge, man får igen, når man har betalt for meget, hedder byttepenge.',
  fn(level) {
    if (level === 1) {
      const A = many(4, (i) => { const n = shuffle([5000, 10000, 20000, 50000, 10000]).slice(0, i % 2 ? 3 : 2), c = i < 2 ? [] : shuffle([1000, 2000, 2000, 1000]).slice(0, i - 1); const L = [...n, ...c].sort((a, b) => b - a), s = L.reduce((a, b) => a + b) / 100; return s > 990 ? null : [L, s]; }, ([, s]) => s);
      const p1 = part('Hvor mange penge er der? Læg sammen.', () => cols(A.map(([L, s], i) => card(col([row([lab(i), rahat(L, { h: 42, d: 46, w: 288, gap: 5 })], 6), row([text('I alt'), eq(`[${s}] kr.`, { plain: 1, w: 66, why: `${L.map((x) => x / 100).join(' + ')} = ${s}` })], 8, 'padding-left:30px')], 10), { h: 126, st: 'padding:9px 7px' })), 2));
      const B = deal(TING, 3, 'h');
      const p2 = part('Er der penge nok? Sæt ring.', () => col(B.map(([n, p, , q], i) => { const L = lab(i), ok = joo(i, 3, 'r'), s = ok ? p + ri(0, 3) * 10 : p - ri(1, 3) * 10, R = vahiten(s * 100, [20000, 10000, 5000, 2000, 1000]); return card([L, pic(q, 48), text(n, { w: 116 }), hintalappu(kr(p), 88), rahat(R, { h: 34, d: 38, w: 224, gap: 4 }), choice(['ja', 'nej'], ok ? 'ja' : 'nej', { w: 54, gap: 5, why: ok ? `${s} ${s === p ? '=' : '>'} ${p}` : `${s} < ${p}` })], { h: 78, st: 'padding:7px 9px;gap:9px' }); }), 8));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const D0 = deal(TING, 5, 'v'), D = many(5, (i) => { const [n, p, ...z] = D0[i], q = p + pick([-10, 0, 10, 20, 30]); return [100, 200, 210].includes(q) ? null : [n, q, ...z]; }, (x) => ['s' + x[1]]), M = D.map(([, p]) => [50, 100, 200, 500].find((x) => x > p));
      const p1 = part('Du betaler med en seddel. Hvor mange penge får du tilbage?', () => col(D.map(([n, p, , q], i) => card([lab(i), pic(q, 42), text(n, { w: 116 }), hintalappu(kr(p), 84), seteli(M[i], 38), eq(`${M[i]} kr. − ${p} kr. = [${M[i] - p}] kr.`, { w: 56, fs: 19, gap: 4 })], { h: 58, st: 'padding:6px 9px;gap:9px' })), 7));
      const Z = many(2, () => { const [a, b] = shuffle(TING).slice(0, 2), s = a[1] + b[1], m = s < 200 ? 200 : 500; return s === m || s > 480 || D.some((x) => x[0] === a[0] || x[0] === b[0] || x[1] === s) ? null : [a, b, s, m]; }, ([a, b, s]) => ['s' + s, a[0], b[0]]);
      const p2 = part('Regn først ud, hvad de to ting koster. Regn så ud, hvad der er tilbage.', () => col(Z.map(([a, b, s, m], i) => { const x = nimi(i); return card(col([row([lab(i), text(`${x.g} mor køber ${a[2]} til ${a[1]} kr. og ${b[2]} til ${b[1]} kr. Hun betaler med ${m} kr.`, { w: 600 })]), row([eq(`${a[1]} kr. + ${b[1]} kr. = [${s}] kr.`, { w: 56, ...EUR }), eq(`${m} kr. − [${s}] kr. = [${m - s}] kr.`, { w: 56, ...EUR })], 26, 'padding-left:34px')], 7)); }), 8));
      return { html: [p1, p2] };
    }
    const pcs = [500, 200, 100, 50], S = many(4, (i) => { const s = ri(i < 2 ? 3 : 11, i < 2 ? 9 : 19) * 50, V = vahiten(s * 100, [50000, 20000, 10000, 5000]); return V.length < 2 ? null : s; }, (s) => s);
    const p1 = part('Betal det rigtige beløb. Brug så få sedler som muligt. Skriv, hvor mange af hver.', () => mid(taulu([['Beløb', ...pcs.map(kr)], ...S.map((s, i) => { page().lab = K.abc(i); const V = vahiten(s * 100, [50000, 20000, 10000, 5000]).map((x) => x / 100), n = pcs.map((x) => V.filter((y) => y === x).length); note(`${s} kr. = ${V.join(' + ')}`); return [kr(s), ...n.map((k) => box(k ? String(k) : null, { w: 60, h: 34 }))]; })], { h: 46, w: 600, fact: { tasan: S } })));
    const a = nimi(0), b = nimi(1), [hinta, m] = kopio([[330, 500], [120, 200], [280, 500], [140, 200], [370, 500]]), ret = m - hinta;
    const p2 = part('Læs, regn, og skriv svaret.', () => card(col([text(K.yksi([['et spil', 'spillet'], ['en trøje', 'trøjen'], ['en taske', 'tasken'], ['et par sko', 'skoene'], ['en lampe', 'lampen']].map((w) => `${a.g} far betaler for ${w[0]} med ${m} kr. Han får ${ret} kr. tilbage. Hvad kostede ${w[1]}?`), 'koeb'), { w: 640 }), row([eq(`[${m}] [−] [${ret}] = [${hinta}]`, { w: 56 }), vast(hinta, 'kr.', `${m} − ${ret} = ${hinta}`)], 26)], 8)));
    const Q = many(1, () => { const L = shuffle(TING).slice(0, 4), sums = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) sums.push([L[i][1] + L[j][1], L[i], L[j]]); const [s, x, y] = pick(sums); return s % 50 || s > 600 || sums.filter((q) => q[0] === s).length > 1 || L.some((l) => l[1] === s) ? null : [L, s, x, y]; })[0]; if (page().v % 5 === 0) { const L = Q[0], S = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) S.push([L, L[i][1] + L[j][1], L[i], L[j]]); const q = S.find((z) => { const V = vahiten(z[1] * 100, [50000, 20000, 10000, 5000]); return z[1] % 50 === 0 && V.length === 2 && V[0] !== V[1] && S.filter((y) => y[1] === z[1]).length === 1 && !L.some((l) => l[1] === z[1]); }); if (q) Q.splice(0, 4, ...q); } const RV = vahiten(Q[1] * 100, [50000, 20000, 10000, 5000]);
    const p3 = part(`${b.g} mor køber to ting. Hun betaler det rigtige beløb med de sedler, du ser. Hvilke to ting?`, () => card(col([mid(rahat(RV, { h: 40 })), row(Q[0].map(([n, p, , q]) => col([pic(q, 50), text(n, { st: 'text-align:center' }), hintalappu(kr(p), 86)], 4, 'align-items:center;width:150px')), 8), (note(`${Q[2][0]} og ${Q[3][0]} (rækkefølgen er lige meget)`), ''), row([box(Q[2][0], { w: 190, h: 38, why: `${Q[2][1]} + ${Q[3][1]} = ${Q[1]}` }), text('og'), box(Q[3][0], { w: 190, h: 38, why: `${Q[2][1]} + ${Q[3][1]} = ${Q[1]}` })], 12)], 9, 'align-items:center;width:100%')));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G2-200 (new): two 50 øre are one krone */
const SMAA = [['en bolle', 850], ['et æble', 350], ['en banan', 250], ['en blyant', 450], ['et viskelæder', 650], ['en gulerod', 150], ['et bolsje', 150], ['et kort', 1250], ['en agurk', 1150], ['en tomat', 350], ['et klistermærke', 250], ['en citron', 550], ['en pære', 450], ['et hæfte', 1450], ['en ballon', 750]], HELE = [['en appelsin', 600], ['en is', 1200], ['en kiwi', 400], ['en saks', 1900], ['en limstift', 1500], ['en avocado', 800], ['en peberfrugt', 700]];
const TALORD = ['nul', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'syv', 'otte', 'ni', 'ti', 'elleve', 'tolv', 'tretten', 'fjorten', 'femten'];
const sagt = (c) => `${TALORD[Math.floor(c / 100)]} ${c < 200 ? 'krone' : 'kroner'}${c % 100 ? ' og halvtreds øre' : ''}`;
/** a purse of 1 kr., 2 kr. and 50 øre coins with this many of each */
const pung = (a50, a1, a2 = 0) => [...Array(a2).fill(200), ...Array(a1).fill(100), ...Array(a50).fill(50)];
const kogoe = (c, o = {}) => eq(`[${Math.floor(c / 100)}] kr. og [${c % 100}] øre`, { plain: 1, w: 46, fs: 20, key: c % 100 ? `${Math.floor(c / 100)} kr. og ${c % 100} øre` : `${c / 100} kr. og 0 øre`, ...o });
const halvtreds = {
  mode: 'halvtreds', title: 'To 50-ører er en krone',
  how: {
    1: 'Læg rigtige mønter på bordet. Barnet samler 50-ørerne to og to og siger »en krone« hver gang. Til sidst tæller det kronerne.',
    2: 'Læs hver pris højt: to kroner og halvtreds øre. Kommaet står mellem kroner og øre.',
    3: 'Barnet lægger først kronerne sammen og så de to 50-ører, som bliver til en krone mere.',
  },
  know: '50-øren er den eneste mønt, vi har i øre. Der går 100 øre på en krone. Prisen 2,50 kr. betyder 2 kroner og 50 øre.',
  fn(level) {
    if (level === 1) {
      const N = many(3, () => ri(2, 6) * 2, (n) => n);
      const p1 = part('To 50-ører er en krone. Hvor mange kroner er det?', () => cols(N.map((n, i) => card(col([row([lab(i), rahat(pung(n, 0), { d: 56, w: 172, gap: 4 })], 4), row([eq(`[${n / 2}] kr.`, { plain: 1, w: 50, why: `${n} · 50 øre = ${n / 2} kr.` })], 0, 'padding-left:30px')], 8), { h: 164, st: 'padding:9px 7px' })), 3));
      const V = many(4, (i) => { const a50 = i % 2 ? ri(1, 2) * 2 + 1 : ri(1, 3), a1 = ri(1, 4), a2 = i > 1 ? 1 : 0; return i === 2 && a50 % 2 ? null : a50 + a1 + a2 > 8 ? null : [a50, a1, a2, a50 * 50 + a1 * 100 + a2 * 200]; }, (x) => x[3]);
      const p2 = part('Hvor mange penge er der i pungen?', () => cols(V.map(([a50, a1, a2, s], i) => card(col([row([lab(i), rahat(pung(a50, a1, a2), { d: 56, w: 284, gap: 4 })], 4), `<div style="padding-left:30px">${kogoe(s, { why: `${pung(a50, a1, a2).map((x) => x + ' øre').join(' + ')} = ${s} øre` })}</div>`], 8), { h: 128, st: 'padding:9px 7px' })), 2));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const D = deal(SMAA, 4, 'p').map((x, i) => (i === 3 ? HELE[page().v % HELE.length] : x));
      const p1 = part('Læs prisen. Hvor mange kroner og øre er det?', () => cols(D.map(([n, p], i) => { page().printed.push(eu(p)); return card([lab(i), col([text(n, { fs: 17 }), hintalappu(`${eu(p)} kr.`, 98)], 4, 'width:124px'), kogoe(p, { w: 44, fs: 18, gap: 4, key: `${eu(p)} kr. = ${Math.floor(p / 100)} kr. ${p % 100} øre`, why: `${eu(p)} kr. = ${Math.floor(p / 100)} kr. ${p % 100} øre` })], { h: 80, st: 'padding:7px 7px;gap:6px' }); }), 2));
      const R = many(2, () => { const s = ri(2, 6) * 100 + 50; return D.some((x) => x[1] === s) ? null : s; }, (s) => s);
      const p2 = part('Hvilken pung passer til prisen? Sæt ring om den.', () => col(R.map((s, i) => { const L = lab(i), W2 = [s - 50, s + 100], O = seat(s, W2, spot(i, 3, 'pung')), mk = (c) => (c % 100 ? [...vahiten(c - 150, [200, 100]), 50, 50, 50] : [...vahiten(c - 100, [200, 100]), 50, 50]); return card([L, hintalappu(`${eu(s)} kr.`, 92), choice(O.map((c) => eu(c)), eu(s), { gap: 8, w: 162, fact: { pris: s }, pic: (x) => rahat(mk(Math.round(+x.replace(',', '.') * 100)), { d: 42, gap: 3, w: 144 }) })], { h: 122, st: 'padding:8px 8px;gap:8px' }); }), 7));
      const S3 = many(2, () => { const s = ri(2, 14) * 100 + 50; return D.some((x) => x[1] === s) || R.includes(s) ? null : s; }, (s) => s);
      const p3 = part('Hvordan siger man prisen? Sæt ring.', () => col(S3.map((s, i) => { const L = lab(i), w = [`${TALORD[Math.floor(s / 100)]} kroner og femten øre`, `halvtreds kroner og ${TALORD[Math.floor(s / 100)]} øre`, ...(TALORD[Math.floor(s / 100)].length < 5 ? Array(2).fill(`${TALORD[Math.floor(s / 100)]} kroner og femoghalvtreds øre`) : [])]; return card([L, text(`${eu(s)} kr.`, { w: 82, fs: 20 }), choice(shuffle([sagt(s), pick(w)]), sagt(s), { w: 256, fs: 17, fact: { sagt: s } })], { h: 48, st: 'padding:6px 9px' }); }), 6));
      return { html: [p1, p2, p3] };
    }
    const A = many(5, (i) => { const a = ri(1, 9) * 100 + 50, b = ri(1, 9) * 100 + 50; return a === b || (i > 2 && a + b < 1100) ? null : [a, b, a + b]; }, ([a, b, s]) => [s, a]);
    const p1 = part('Læg priserne sammen. Hver gang bliver det hele kroner.', () => cols([...A, null].map((x, i) => { if (!x) { const n = kopio([12, 14, 16, 18, 20]); return card([lab(i), eq(`${n} · 50 øre = [${n / 2}] kr.`, { w: 52 })], { h: 54 }); } const [a, b, s] = x; return card([lab(i), eq(`${eu(a)} kr. + ${eu(b)} kr. = [${s / 100}] kr.`, { w: 50, fs: 19, gap: 4 })], { h: 54, st: 'padding:7px 8px;gap:4px' }); }), 2));
    const Q = many(2, () => { const [a, b] = shuffle(SMAA).slice(0, 2), c = pick(HELE); return a[1] === b[1] ? null : [shuffle([a, b, c]), a, b]; }, ([L, a, b]) => [L.map((x) => x[0]).sort().join(), a[1] + b[1], ...L.map((x) => x[0])]);
    const p2 = part('Hvilke to ting koster hele kroner til sammen? Skriv dem.', () => col(Q.map(([L, a, b], i) => { const l = lab(i); note(`${a[0]} og ${b[0]} (rækkefølgen er lige meget)`); note(`${eu(a[1])} kr. + ${eu(b[1])} kr. = ${(a[1] + b[1]) / 100} kr.`); page().printed.push(...L.map((x) => eu(x[1])));
      return card([l, shows(taulu(L.map(([n, p]) => [n, `${eu(p)} kr.`]), { head: false, w: 238, h: 30 }), { kuitti: L.map((x) => x[1]) }), col([row([box(a[0], { w: 142, h: 34, why: `${eu(a[1])} kr. + ${eu(b[1])} kr. = ${(a[1] + b[1]) / 100} kr.` }), text('og'), box(b[0], { w: 142, h: 34, why: `${eu(a[1])} kr. + ${eu(b[1])} kr. = ${(a[1] + b[1]) / 100} kr.` })], 6), row([text('De koster'), eq(`[${(a[1] + b[1]) / 100}] kr.`, { plain: 1, w: 52, nokey: 1, why: `${eu(a[1])} kr. + ${eu(b[1])} kr. = ${(a[1] + b[1]) / 100} kr.` })], 7)], 9)], { h: 112, st: 'padding:9px 8px;gap:12px' }); }), 7));
    const n = nimi(0), [h50, h1, vare] = kopio([[5, 2, ['en småkage', 450]], [3, 4, ['en ispind', 550]], [7, 1, ['en juicebrik', 500]], [4, 3, ['et postkort', 450]], [6, 2, ['en mandarin', 550]]]), har = h50 * 50 + h1 * 100, ok = har >= vare[1];
    const p3 = part(`${n.n} har ${TALORD[h50]} 50-ører og ${TALORD[h1]} ${h1 === 1 ? 'enkrone' : 'enkroner'}. ${vare[0].replace(/^e/, 'E')} koster ${eu(vare[1])} kr. Er der penge nok?`, () => col([choice(['ja', 'nej'], ok ? 'ja' : 'nej', { w: 80, why: `${eu(har)} ${har === vare[1] ? '=' : ok ? '>' : '<'} ${eu(vare[1])}` }), lines(2, 'fordi', `${h50} · 50 øre + ${h1} kr. = ${eu(har)} kr.`)], 6));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-640 */
const metri = (c) => `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')}`;
const komma = {
  mode: 'komma', title: 'Kommaet i priser og længder',
  how: {
    1: 'Tæl først kronerne og så ørerne. Kronerne skrives til venstre for kommaet, ørerne til højre. Læs beløbet højt: tolv kroner og halvtreds øre.',
    2: 'Efter kommaet skriver man her altid to cifre. Sådan gør man også med meter: 2 m 5 cm er 2,05 m. Mål en rigtig ting, og skriv længden i meter.',
    3: 'Når barnet sammenligner, ser det først på de hele kroner eller meter og så på cifrene efter kommaet. Lad det forklare for en makker, før det skriver.',
  },
  know: '12,50 kr. er 12 kroner og 50 øre. 1,25 m er 1 meter og 25 centimeter. Mange priser i butikken ender på ,95, men når man betaler med mønter og sedler, runder kassen af til nærmeste 50 øre.',
  fn(level) {
    if (level === 1) {
      const H = many(4, (i) => { const e = ri(i < 2 ? 2 : 11, i < 2 ? 9 : 78), s = i === 2 ? 0 : 50; return vahiten(e * 100 + s).length > 5 ? null : [e, s]; }, ([e]) => 'e' + e);
      const p1 = part('Hvor mange penge er der? Skriv kroner og øre, og skriv så beløbet med komma.', () => cols(H.map(([e, s], i) => card(col([row([lab(i), rahat(vahiten(e * 100 + s), { h: 38, d: 48, w: 288, gap: 4 })], 5), row([eq(`[${e}] kr. [${s}] øre = [${eu(e * 100 + s)}] kr.`, { w: 44, fs: 18, gap: 4 }).replace(/width:44px;height:36px"><\/span><span>kr\.<\/span><\/span>$/, 'width:68px;height:36px"></span><span>kr.</span></span>')], 0, 'padding-left:16px')], 9), { h: 150, st: 'padding:9px 6px' })), 2));
      const D = kopio([[['en is', 2495], ['en bog', 8950], ['en bold', 4900], ['1 liter mælk', 1375]], [['et hæfte', 1295], ['en hue', 7950], ['en ost', 4875], ['en blyant', 600]], [['en banan', 350], ['et spil', 9995], ['en pose nødder', 3250], ['en cykelklokke', 2700]], [['en kop kakao', 1850], ['en drage', 5995], ['et æble', 425], ['en taske', 9800]], [['en pakke smør', 2695], ['en agurk', 1150], ['en puslespilsæske', 7900], ['en sæbe', 1575]]]).map(([n, p]) => [n === 'en puslespilsæske' ? 'et puslespil' : n, p]);
      const p2 = part('Læs prisen. Hvor mange kroner og øre er det?', () => cols(D.map(([n, p], i) => { page().printed.push(eu(p)); return card([lab(i), col([text(n, { fs: 17 }), hintalappu(`${eu(p)} kr.`, 102)], 4, 'width:132px'), eq(`[${Math.floor(p / 100)}] kr. [${p % 100}] øre`, { plain: 1, w: 44, fs: 18, gap: 4, key: `${eu(p)} kr. = ${Math.floor(p / 100)} kr. ${p % 100} øre`, why: `${eu(p)} kr. = ${Math.floor(p / 100)} kr. ${p % 100} øre` })], { h: 88, st: 'padding:7px 7px;gap:6px' }); }), 2));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const A = many(6, (i) => { const e = ri(2, 98), s = pick([50, 50, 95, 75, 25]); return i === 5 ? [0, pick([50, 75, 25, 95])] : e % 10 === 0 ? null : [e, s]; }, ([e, s]) => e * 100 + s);
      const p1 = part('Skriv prisen med komma eller med kroner og øre.', () => cols(A.map(([e, s], i) => { const x = e * 100 + s; return card([lab(i), i % 3 === 1 ? eq(`${eu(x)} kr. = [${e}] kr. [${s}] øre`, { w: 46, fs: 18, gap: 4 }) : eq(`${e ? e + ' kr. ' : ''}${s} øre = [${eu(x)}] kr.`, { w: 68, fs: 19 })], { h: 58, st: 'padding:7px 9px;gap:6px' }); }), 2));
      const B = many(6, (i) => { const m = ri(1, 4), c = i === 3 ? pick([5, 8]) : i % 3 === 1 ? ri(2, 9) * 10 : ri(11, 99); return [m, c]; }, ([m, c]) => m * 100 + c);
      const p2 = part('Skriv længden i meter eller i meter og centimeter.', () => cols(shuffle(B).map(([m, c], i) => { const x = m * 100 + c; return card([lab(i), i % 3 === 1 ? eq(`${metri(x)} m = [${m}] m [${c}] cm`, { w: 46, fs: 19 }) : i % 3 === 2 ? eq(`${x} cm = [${metri(x)}] m`, { w: 66, fs: 20 }) : eq(`${m} m ${c} cm = [${metri(x)}] m`, { w: 66, fs: 20 })], { h: 58, st: 'padding:7px 9px' }); }), 2));
      const Q = [['Et viskelæder koster', '6,50 kr.', ['650 kr.', '0,65 kr.']], ['En seng er', '2,00 m lang', ['20 m lang', '0,20 m lang']], ['En is koster', '24,50 kr.', ['245 kr.', '2,45 kr.']], ['En cykel er', '1,60 m lang', ['16 m lang', '0,16 m lang']], ['En dør er', '2,05 m høj', ['0,25 m høj', '20,5 m høj']], ['Et bord er', '0,75 m højt', ['7,50 m højt', '0,07 m højt']], ['En blyant koster', '4,50 kr.', ['450 kr.', '0,45 kr.']], ['En bil er', '4,30 m lang', ['0,43 m lang', '43 m lang']], ['Et rugbrød koster', '22,50 kr.', ['225 kr.', '2,25 kr.']], ['Et barn på 9 år er', '1,35 m højt', ['13,5 m højt', '0,13 m højt']]];
      const p3 = part('Hvad passer? Sæt ring.', () => col(kopio([[6, 9], [5, 4], [8, 7], [0, 1], [2, 3]]).map((k) => Q[k]).map(([t, r, w], i) => card([lab(i), text(t, { w: 178 }), choice(seat(r, w, spot(i, 3, 's')), r, { w: 128, gap: 8, fact: { arvio: t } })], { h: 50 })), 7));
      return { html: [p1, p2, p3] };
    }
    const h0 = ri(11, 78), S = many(4, (i) => [h0 * 100 + 95, h0 * 100 + 50, ri(2, 9) * 100 + 95, (h0 + ri(1, 9)) * 100][i], (x) => x);
    const p1 = part('Skriv priserne i rækkefølge fra billigst til dyrest.', () => card(col([row(sekoita(S).map((x) => text(`${eu(x)} kr.`, { fs: 21 })), 40, 'justify-content:center'), eq(S.slice().sort((a, b) => a - b).map((x) => `[${eu(x)}] kr.`).join(' < '), { w: 74, fs: 18, gap: 4 })], 10, 'align-items:center;width:100%')));
    const V = many(6, (i) => { const m = ri(1, 3), c = ri(2, 9) * 10, x = m * 100 + c, k = ri(4, 48); return [() => [`${metri(x)} m`, `${x + pick([-15, 5, 20])} cm`], () => [`${metri(m * 100 + 5)} m`, `${m} m 50 cm`], () => [`${x} cm`, `${metri(x)} m`], () => [`${k},50 kr.`, `${k} kr. 50 øre`], () => [`${k + 1},00 kr.`, `${k},95 kr.`], () => [`0,75 kr.`, `${pick([50, 95, 25])} øre`]][i](); }, (x) => x[0]);
    const val = (s) => { const t = s.replace(',', '.').match(/[\d.]*\d|[a-zø]+/g); let v = 0; for (let i = 0; i < t.length; i += 2) v += +t[i] * ({ m: 100, cm: 1, kr: 100, 'øre': 1 })[t[i + 1]]; return Math.round(v); };
    const p2 = part('Sæt det rigtige tegn: <, > eller =.', () => cols(shuffle(V).map(([a, b], i) => { const x = val(a), y = val(b); return card([lab(i), eq(`${a} [${x < y ? '<' : x > y ? '>' : '='}] ${b}`, { fs: 20 })], { h: 52 }); }), 2));
    const a = nimi(0), e = K.yksi([2, 3, 4, 5, 6], 'hele'), s = kopio([5, 8, 4, 6, 9]);
    const p3 = part(`${a.n} skriver: ${e} m ${s} cm = ${e},${s} m. Hvad er gået galt?`, () => col([lines(2, '', `centimeter skal have to cifre efter kommaet; ${e},${s} m er ${e} m ${s}0 cm`), row([text('Det er rigtigt sådan:'), eq(`${e} m ${s} cm = [${eu(e * 100 + s)}] m`, { w: 70 })], 10)], 8));
    const [c, d] = kopio([[420, 30], [360, 70], [270, 20], [380, 40], [510, 60]]);
    const p4 = part('Læs, regn, og skriv svaret.', () => card(col([text(K.yksi([['Et bræt', 'saver', 'brættet'], ['Et reb', 'klipper', 'rebet'], ['Et stykke stof', 'klipper', 'stoffet'], ['En liste af træ', 'saver', 'listen'], ['En snor', 'klipper', 'snoren']].map((w) => `${w[0]} er ${metri(c)} m langt. ${nimi(1).n} ${w[1]} ${d} cm af. Hvor langt er ${w[2]} nu? Skriv svaret i meter.`.replace(/^(En .*?) langt(.*)langt er/, '$1 lang$2lang er')), 'braet'), { w: 640 }), vast(metri(c - d), 'm', `${metri(c)} m − ${d} cm = ${metri(c - d)} m`)], 8)));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-181 */
/** squares for the child's own reckoning with a line above the last row */
function ruder(n, rows = 4, c = 32) { const w = n * c; let b = ''; for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) b += `<rect x="${1 + i * c}" y="${1 + r * c + (r === rows - 1 ? 5 : 0)}" width="${c}" height="${c}" fill="none" stroke="#BFD3DA" stroke-width="1.2"/>`; b += `<line x1="1" y1="${(rows - 1) * c + 3.5}" x2="${w + 1}" y2="${(rows - 1) * c + 3.5}" stroke="${T.ink}" stroke-width="2.4"/>`; return shows(svg(w + 2, rows * c + 8, b, { attr: ' data-lcs-prim="sk-art"' }), { tyhja: 1 }); }
/** two prices with the digits one place out of line (only the two numbers and the sign, no result) */
function skaev(a, b) { const c = 26, w = c * 7, R = w - 18, put = (s, y, off) => s.split('').reverse().map((ch, i) => `<text x="${R - (i + off) * c * 0.8}" y="${y}" font-family="Nunito" font-weight="700" font-size="24" text-anchor="middle" fill="${T.ink}">${ch}</text>`).join(''); page().printed.push(a, b); return svg(w, 84, put(a, 28, 0) + `<text x="16" y="62" font-family="Nunito" font-weight="700" font-size="24" text-anchor="middle" fill="${T.ink}">+</text>` + put(b, 62, 1) + `<line x1="6" y1="74" x2="${w - 6}" y2="74" stroke="${T.ink}" stroke-width="2.6"/>`); }
const priser = {
  mode: 'priser', title: 'Læg priser sammen: komma under komma',
  how: {
    1: 'Se først efter, om kommaerne står under hinanden. Læg ørerne sammen først og så kronerne. Kommaet flytter lige ned i svaret.',
    2: '50 øre og 50 øre er 1 krone. Skriv ,00 under stregen, og læg den ene krone oven i kronerne.',
    3: 'Barnet skriver selv priserne under hinanden. Bagefter tjekker det summen på en lommeregner. Den viser 45,5, når svaret er 45,50.',
  },
  know: 'At skrive priserne under hinanden er én god måde. Man kan også lægge kronerne sammen for sig og ørerne for sig. Når kommaerne står under hinanden, kommer kroner under kroner og øre under øre.',
  fn(level) {
    const plus = (oe, ti) => { const a = ri(11, 58) * 100 + pick([0, 50]), b = ri(11, 38) * 100 + pick([0, 50]), k = (a % 100) + (b % 100) === 100, x = Math.floor(a / 100) % 10 + Math.floor(b / 100) % 10 + (k ? 1 : 0); return a === b || a % 1000 < 100 || b % 1000 < 100 || k !== oe || (a % 100 === 0 && b % 100 === 0) || (x > 9) !== ti || a + b > 9900 || x === 10 ? null : [a, b, a + b]; };
    const P = (L, t, m, i0 = 0) => part(t, () => cols(L.map(([a, b, s], i) => card(col([row([lab(i + i0), pysty(eu(a), '+', eu(b), eu(s), { mem: m, w: 32 })], 4), text('kroner', { fs: 16, st: 'text-align:right' })], 2), { st: 'padding:10px 8px;justify-content:center' })), 3));
    if (level === 1) {
      const A = many(3, () => plus(false, false), ([a, , s]) => [a, s]), B = many(3, () => plus(false, true), ([a, , s]) => [a, s]);
      const pA = P(A, 'Læg priserne sammen. Kommaet i svaret står under de andre kommaer.', 0), pB = P(B, 'Her bliver enerne til mere end 10. Brug de små bokse.', 1);
      const D = many(1, () => { const q = shuffle(VARER).slice(0, 2), s = q[0][1] + q[1][1]; return s > 9900 || A.concat(B).some((x) => x[2] === s) || (q[0][1] % 100) + (q[1][1] % 100) === 100 ? null : [...q, s]; })[0], a = nimi(0);
      const p3 = part('Skriv summen.', () => card([col([text(`${a.g} far køber ${D[0][0]} til ${eu(D[0][1])} kr. og ${D[1][0]} til ${eu(D[1][1])} kr. Hvad koster det til sammen?`, { w: 390 }), vast(eu(D[2]), 'kr.', `${eu(D[0][1])} kr. + ${eu(D[1][1])} kr. = ${eu(D[2])} kr.`)], 9), pysty(eu(D[0][1]), '+', eu(D[1][1]), eu(D[2]), { mem: 1, w: 32, nokey: 1 })], { st: 'padding:10px 14px;justify-content:space-between' }));
      return { html: [pA, pB, p3] };
    }
    if (level === 2) {
      const M = shuffle([...many(3, () => plus(true, false), ([a, , s]) => [a, s]), ...many(3, (i) => plus(i < 2, true), ([a, , s]) => [a, s])]);
      if (new Set(M.map((x) => x[2])).size < 6) throw new Error('no draw: same sum twice');
      const p1 = P(M, 'Regn. 50 øre og 50 øre er 1 krone.', 1);
      const D = many(1, () => { const L = shuffle(VARER).slice(0, 3), s = L.reduce((q, x) => q + x[1], 0); return s > 9900 || M.some((x) => x[2] === s) ? null : [L, s]; })[0];
      const p2 = part('Regn ud, hvad det hele koster.', () => card([shows(taulu(D[0].map(([n, p]) => [n, `${eu(p)} kr.`]), { head: false, w: 262, h: 32 }), { kuitti: D[0].map((x) => x[1]) }), ruder(5, 5, 28), vast(eu(D[1]), 'kr.', `${D[0].map((x) => eu(x[1]) + ' kr.').join(' + ')} = ${eu(D[1])} kr.`, { lead: 'I alt:', w: 78 })], { st: 'padding:10px 12px;justify-content:space-between' }));
      return { html: [p1, p2] };
    }
    const E = many(2, (i) => plus(!i, true), ([a, b, s]) => [a, b, s]);
    const p1 = part('Skriv priserne under hinanden, og regn. Tjek med en lommeregner.', () => cols(E.map(([a, b, s], i) => card(col([row([lab(i), text(`${eu(a)} kr. + ${eu(b)} kr.`, { fs: 20 })]), row([ruder(6, 4, 27), vast(eu(s), 'kr.', `${eu(a)} kr. + ${eu(b)} kr. = ${eu(s)} kr.`, { bare: 1, w: 78 })], 9, 'padding-left:2px')], 8), { st: 'padding:10px 8px' })), 2));
    const x = many(1, () => { const e = ri(31, 68), b = ri(3, 8) * 100 + 50; return E.some((q) => q[1] === b) || e % 10 === 0 || e % 10 + b / 100 < 11 ? null : [e * 100 + pick([0, 50]), b]; })[0], a = nimi(1);
    // the mistake: the lower price is written one place too far to the left
    const p2 = part(`${a.n} vil regne ${eu(x[0])} kr. + ${eu(x[1])} kr. Hvad er gået galt? Regn rigtigt.`, () => card([shows(skaev(eu(x[0]), eu(x[1])), { vino: [x[0], x[1]] }), col([lines(2, '', 'kommaerne står ikke under hinanden, så kroner og øre bliver blandet sammen', 262), row([eq(`[${eu(x[0] + x[1])}] kr.`, { plain: 1, w: 82, why: `${eu(x[0])} kr. + ${eu(x[1])} kr. = ${eu(x[0] + x[1])} kr.` })], 8)], 8), ruder(6, 4, 26)], { st: 'padding:10px 12px;justify-content:space-between' }));
    const D = many(1, () => { const L = shuffle(VARER).slice(0, 2), s = L[0][1] + L[1][1]; return s > 9000 || s < 5200 || E.some((q) => q[2] === s) ? null : [L, s]; })[0], b = nimi(2);
    const p3 = part('Hvad koster det, og hvor mange penge er der tilbage?', () => card([col([text(`${b.g} mor køber ${D[0][0][0]} til ${eu(D[0][0][1])} kr. og ${D[0][1][0]} til ${eu(D[0][1][1])} kr. Hun betaler med 100 kr.`, { w: 400 }), row([text('Det koster:', { w: 106 }), eq(`[${eu(D[1])}] kr.`, { plain: 1, w: 74, key: `det koster ${eu(D[1])} kr.`, why: `${eu(D[0][0][1])} kr. + ${eu(D[0][1][1])} kr. = ${eu(D[1])} kr.` })], 8), row([text('Tilbage:', { w: 106 }), eq(`[${eu(10000 - D[1])}] kr.`, { plain: 1, w: 74, key: `tilbage ${eu(10000 - D[1])} kr.`, why: `100 kr. − ${eu(D[1])} kr. = ${eu(10000 - D[1])} kr.` })], 8)], 7), ruder(7, 5, 26)], { st: 'padding:10px 12px;justify-content:space-between' }));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-641 */
const ca = (c) => Math.round(c / 1000) * 10;
const overslag = {
  mode: 'overslag', title: 'Er der penge nok? Lav et overslag',
  how: {
    1: 'Barnet finder den hele tier, prisen er tættest på. Tegnet ≈ læses »er cirka«. Et overslag er nok, når der tydeligt er penge nok eller tydeligt mangler nogle.',
    2: 'Rund hver pris af til hele tiere, og læg dem sammen i hovedet. Det er ikke nødvendigt at regne præcist.',
    3: 'Når overslaget ligger meget tæt på det beløb, man har, skal man regne præcist. Spørg: Er priserne rundet op eller ned?',
  },
  know: 'Rund af til hele tiere: 28,50 kr. ligger tættest på 30 kr., og 32,50 kr. ligger også tættest på 30 kr. Et overslag er et klogt gæt, hvor man har regnet lidt.',
  fn(level) {
    if (level === 1) {
      const D = deal(VARER, 6, 'p');
      const p1 = part('Rund prisen af til hele tiere.', () => cols(D.map(([n, p], i) => card([lab(i), text(n, { w: 134, fs: 16 }), eq(`${eu(p)} kr. ≈ [${ca(p)}] kr.`, { w: 44, fs: 18, gap: 3 })], { h: 68, st: 'padding:7px 6px;gap:3px' })), 2));
      const Q = many(3, (i) => { const L = shuffle(VARER).slice(0, 2), s = L[0][1] + L[1][1], e = ca(L[0][1]) + ca(L[1][1]), ok = joo(i, 3, 'r'), m = ok ? pick([50, 50, 100]) : 50; return Math.abs(s - m * 100) < 700 || Math.abs(e - m) < 1 || (s < m * 100) !== ok || (m === 100 && s < 5600) ? null : [L, m, e, ok, s]; }, ([L]) => [L[0][0], L[1][0]]);
      const p2 = part('Lav et overslag. Er der penge nok? Sæt ring.', () => col(Q.map(([L, m, e, ok, s], i) => { const l = lab(i); return card([l, col([text(`${L[0][0]}: ${eu(L[0][1])} kr.`, { fs: 16 }), text(`${L[1][0]}: ${eu(L[1][1])} kr.`, { fs: 16 })], 2, 'width:262px'), col([eq(`[${ca(L[0][1])}] + [${ca(L[1][1])}] = [${e}] kr.`, { w: 50, fs: 19, gap: 5, h: 34 }), row([text('Du har'), seteli(m, 34), choice(['ja', 'nej'], ok ? 'ja' : 'nej', { w: 60, gap: 7, why: `${eu(s)} ${ok ? '<' : '>'} ${m}` })], 10)], 9)], { h: 84, st: 'padding:8px 7px;gap:5px' }); }), 8));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const Q = many(4, (i) => { const ok = joo(i, 4, 'r'), m = (i * 3 + page().v) % 4 < 2 ? 50 : 100, L = shuffle(ok && m === 50 ? VARER.filter((x) => x[1] < 1800) : !ok && m === 100 ? VARER.filter((x) => x[1] > 2500) : VARER).slice(0, 3), s = L.reduce((q, x) => q + x[1], 0), e = L.reduce((q, x) => q + ca(x[1]), 0); return Math.abs(s - m * 100) < 700 || Math.abs(e - m) < 1 || Math.abs(s - m * 100) > 3600 || (s < m * 100) !== ok ? null : [L, m, e, ok, s]; }, ([L]) => L[0][0] + L[1][0]);
      const p1 = part('Lav et overslag. Er der penge nok? Sæt ring.', () => cols(Q.map(([L, m, e, ok, s], i) => { const l = lab(i); return card(col([row([l, shows(taulu(L.map(([n, p]) => [n, `${eu(p)} kr.`]), { head: false, fs: 16, w: 268 }), { kuitti: L.map((x) => x[1]) })], 4), eq(`[${ca(L[0][1])}] + [${ca(L[1][1])}] + [${ca(L[2][1])}] = [${e}] kr.`, { w: 44, fs: 19, gap: 4, h: 34 }), row([text('Du har'), seteli(m, 34), choice(['ja', 'nej'], ok ? 'ja' : 'nej', { w: 54, gap: 5, why: `${eu(s)} ${ok ? '<' : '>'} ${m}` })], 9)], 9), { st: 'padding:10px 8px' }); }), 2));
      const a = nimi(0), [hv, k, vare, fl] = kopio([['til en fest', 4, '1 liter juice', 'liter juice'], ['til klassens tur', 5, 'en pose æbler', 'poser æbler'], ['til lejrturen', 3, 'en pakke is', 'pakker is'], ['til weekenden', 4, 'en bakke hindbær', 'bakker hindbær'], ['til klassen', 6, 'et hæfte', 'hæfter']]), x = VARER.find((z) => z[0] === vare);
      const p2 = part('Lav et overslag med hele tiere.', () => card(col([text(`${a.g} far køber ${k} ${fl} ${hv}. ${vare.replace(/^e/, 'E')} koster ${eu(x[1])} kr. Hvad koster det hele cirka?`, { w: 640 }), row([eq(`[${k}] · [${ca(x[1])}] kr. = [${k * ca(x[1])}] kr.`, { w: 50 }), vast(k * ca(x[1]), 'kr.', `${k} · ${ca(x[1])} = ${k * ca(x[1])}`, { lead: 'Cirka' })], 26)], 8)));
      return { html: [p1, p2] };
    }
    const Q = many(2, (i) => { const L = shuffle(VARER).slice(0, 3), s = L.reduce((q, x) => q + x[1], 0), m = 10000, ok = joo(i, 2, 'r'); return Math.abs(s - m) > 600 || s === m || (s < m) !== ok ? null : [L, m, ok, s, L.reduce((q, x) => q + ca(x[1]), 0)]; }, ([L, , , s]) => [s]);
    const p1 = part('Her er et overslag ikke nok. Lav et overslag, og regn så præcist. Er der penge nok?', () => cols(Q.map(([L, m, ok, s, e], i) => { const l = lab(i); return card(col([row([l, shows(taulu(L.map(([n, p]) => [n, `${eu(p)} kr.`]), { head: false, fs: 16, w: 268 }), { kuitti: L.map((x) => x[1]) })], 4), row([text('Overslag:', { w: 88 }), eq(`[${e}] kr.`, { plain: 1, w: 60, key: `overslag ${e} kr.`, why: `${L.map((x) => ca(x[1])).join(' + ')} = ${e}` })], 6), row([text('Præcist:', { w: 88 }), eq(`[${eu(s)}] kr.`, { plain: 1, w: 80, key: `præcist ${eu(s)} kr.`, why: `${L.map((x) => eu(x[1]) + ' kr.').join(' + ')} = ${eu(s)} kr.` })], 6), row([text('Er 100 kr. nok?'), choice(['ja', 'nej'], ok ? 'ja' : 'nej', { w: 58, gap: 5, why: `${eu(s)} ${ok ? '<' : '>'} ${m / 100}` })], 8)], 8), { st: 'padding:10px 8px' }); }), 2));
    const a = nimi(0);
    const y = many(1, () => { const t = shuffle(VARER).slice(0, 3), up = t.every((x) => x[1] % 1000 > 500), dn = t.every((x) => x[1] % 1000 < 500); return (page().v % 2 ? up : dn) ? [t, up] : null; })[0], e2 = y[0].reduce((q, x) => q + ca(x[1]), 0), s2 = y[0].reduce((q, x) => q + x[1], 0);
    const p2 = part(`${a.n} laver et overslag: ${y[0].map((x) => ca(x[1]) + ' kr.').join(' + ')} = ${e2} kr.`, () => card([shows(taulu(y[0].map(([n, p]) => [n, `${eu(p)} kr.`]), { head: false, w: 256, h: 34 }), { kuitti: y[0].map((x) => x[1]) }), col([text(`Koster det i virkeligheden mere eller mindre end ${e2} kr.?`, { w: 350 }), choice(['mere', 'mindre'], y[1] ? 'mindre' : 'mere', { w: 100, why: `${eu(s2)} ${y[1] ? '<' : '>'} ${e2}` }), lines(2, 'fordi', y[1] ? 'alle priserne er rundet op' : 'alle priserne er rundet ned', 350)], 6)], { st: 'padding:10px 10px;gap:16px' }));
    const V = kopio([[['Klassen tænker på, hvad maden til turen vil koste.', 'et overslag'], ['Kassen skriver, hvad du skal betale.', 'præcist']], [['Du vil hurtigt se, hvilken kurv der er dyrest.', 'et overslag'], ['Du skal give de rigtige byttepenge tilbage.', 'præcist']], [['Du vil vide, om 200 kr. er nok til nogle små ting.', 'et overslag'], ['I tæller, hvor mange penge der er i klassens kasse.', 'præcist']], [['Du tænker på, hvor mange penge du skal tage med i svømmehallen.', 'et overslag'], ['Du betaler for en is med lige penge.', 'præcist']], [['Din far tænker på, hvad ugens mad vil koste.', 'et overslag'], ['To venner skal betale lige meget for en pizza.', 'præcist']]]), W3 = (joo(0, 1, 'ark') ? ['et overslag', 'præcist'] : ['præcist', 'et overslag']).map((k) => V.find((x) => x[1] === k));
    const p3 = part('Er et overslag nok, eller skal man regne præcist? Sæt ring.', () => col(W3.map(([t, k], i) => card([lab(i), text(t, { w: 380 }), choice(['et overslag', 'præcist'], k, { w: 106, gap: 6, fs: 17, fact: { tarkkuus: t } })], { h: 50, st: 'padding:6px 9px' })), 6));
    return { html: [p1, p2, p3] };
  },
};
module.exports = { PAGES: { 'G2-631': sedler, 'G2-200': halvtreds, 'G3-640': komma, 'G3-181': priser, 'G3-641': overslag }, sagt, ca, VARER };
