/**
 * _da-math-23-regn.js: calculating in 3. klasse (batch da-math-23, 2026-12-28), adapted from _fi-math-2-laskut.js.
 *   vaiheet G3-291 · tarkista G3-292 · osissa G3-636 · nelja G3-008
 * The calculation with the numbers under each other is one way among several (Fælles Mål asks for no fixed algorithm); mente = the small number.
 */
'use strict';
const K = require('./_da-math-23-kit.js'), G = require('./_da-math-23-art.js');
const { T, W, part, lab, card, cols, col, row, text, read, mid, box, eq, choice, lines, vast, grid, svg, tx, shows, pic, taulu, pysty, nimi, ri, pick, shuffle, many, deal, kopio, spot, joo, seat, nf, note, page, tie, esc } = K;

/* ------------------------------------------------------------------ G3-291 */
const D3 = (n) => String(n).padStart(3, '0').split('').map(Number);
/** a + b with one carry from the ones (k = 1) or from the tens (k = 2) or both (3) */
const summa = (k, lo = 120, hi = 580) => { const a = ri(lo, hi), b = ri(115, 390), x = D3(a), y = D3(b), c1 = x[2] + y[2] > 9 ? 1 : 0, c2 = x[1] + y[1] + c1 > 9 ? 1 : 0; if ((c1 ? 1 : 0) + (c2 ? 2 : 0) !== k || a + b > 980 || !x[1] || !y[1] || !x[2] || !y[2] || a === b || (x[2] + y[2]) % 10 === 0) return null; return [a, b, a + b]; };
const vaiheet = {
  mode: 'vaiheet', title: 'Forklar trinnene, og find fejlen',
  how: {
    1: 'Regn et stykke sammen på tavlen, og sig hvert trin højt. Begynd med enerne. Det lille tal, menten, skrives over den næste kolonne. Bruger I en anden måde i klassen, så vis den ved siden af.',
    2: 'Barnet regner hvert stykke selv i sit hæfte eller dækker svaret til og regner forfra. Først bagefter leder I efter, hvad der gik galt.',
    3: 'Øv forklaringen mundtligt med en makker først. Brug ordene enere, tiere, hundreder og mente.',
  },
  know: 'Ti enere veksles til en tier. Derfor skriver man 1 i mente over tierne. Menten skal med, når man regner den næste kolonne.',
  fn(level) {
    const E = {
      muisti: { t: 'menten er glemt', f: ([a, b, s]) => s - (D3(a)[2] + D3(b)[2] > 9 ? 10 : 100) },
      paikka: { t: 'cifrene står i de forkerte kolonner' },
      ykkoset: { t: 'enerne er regnet forkert', f: ([, , s]) => (s % 10 < 9 ? s + 1 : s - 1) },
    };
    if (level === 1) {
      const A = many(2, () => summa(1), ([a, b]) => [a % 10 + '+' + b % 10, a]);
      const p1 = part('Udfyld trinnene. Skriv så svaret i regnestykket.', () => cols(A.map(([a, b, s], i) => { const x = D3(a), y = D3(b), L = lab(i); return card(col([row([L, pysty(a, '+', b, s, { mem: 1, h: 34 })], 16), col([row([text('Enere:', { w: 98 }), eq(`${x[2]} + ${y[2]} = [${x[2] + y[2]}]`, { w: 46, h: 32, fs: 19 })], 4), text('Skriv 1 i mente.'), row([text('Tiere:', { w: 98 }), eq(`1 + ${x[1]} + ${y[1]} = [${1 + x[1] + y[1]}]`, { w: 46, h: 32, fs: 19 })], 4), row([text('Hundreder:', { w: 98 }), eq(`${x[0]} + ${y[0]} = [${x[0] + y[0]}]`, { w: 46, h: 32, fs: 19 })], 4)], 6)], 12), { st: 'padding:11px 10px' }); }), 2));
      const B = many(6, (i) => summa([1, 0, 2][i % 3]), ([a, b, s]) => [a, s]);
      const p2 = part('Regn. Skriv menten, hvis du har brug for den.', () => cols(shuffle(B).map(([a, b, s], i) => card([lab(i), pysty(a, '+', b, s, { mem: 1 })], { st: 'padding:8px 8px;justify-content:center;gap:4px' })), 3));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const V = many(3, (i) => summa([1, 2, 1][i]), ([a, b, s]) => [a, s]), ok = V.map((_, i) => joo(i, 3, 'ok'));
      const p1 = part('Er svaret rigtigt? Sæt ring om dit svar, og ret de forkerte.', () => cols(V.map((x, i) => { const [a, b, s] = x, L = lab(i), sh = ok[i] ? s : E.muisti.f(x); return card(col([row([L, pysty(a, '+', b, s, { shown: String(sh) })], 6), choice(['rigtigt', 'forkert'], ok[i] ? 'rigtigt' : 'forkert', { w: 86, gap: 6, why: `${a} + ${b} ${sh === s ? '=' : '>'} ${sh}` }), ok[i] ? row([text('Det rigtige svar:', { fs: 16 }), box(null, { w: 58, h: 32 })], 4) : row([text('Det rigtige svar:', { fs: 16 }), eq(`[${s}]`, { plain: 1, w: 58, h: 32, why: `${a} + ${b} = ${s}` })], 4)], 9), { st: 'padding:9px 7px;justify-content:center' }); }), 3));
      const kinds = ['muisti', 'paikka', 'ykkoset'], K2 = many(2, (i) => kinds[(page().v + i + (i && page().v % 2 ? 1 : 0)) % 3], (x) => x);
      const p2 = part('Hvad er gået galt? Sæt ring om det.', () => col(K2.map((k, i) => {
        const L = lab(i); let d, x;
        if (k === 'paikka') { x = many(1, () => { const a = ri(210, 560), b = ri(21, 39), q = a + b * 10; return a % 10 === 0 || b % 10 === 0 || D3(a)[1] + (b % 10) > 9 || !D3(a)[1] ? null : [a, b, q]; })[0]; d = pysty(x[0], '+', x[1] + ' ', x[0] + x[1], { shown: String(x[2]) }); } else { x = many(1, () => { const q = summa(1); return q && !V.some((z) => z[0] === q[0]) ? q : null; })[0]; d = pysty(x[0], '+', x[1], x[2], { shown: String(E[k].f(x)) }); }
        return card([L, d, choice(seat(E[k].t, kinds.filter((z) => z !== k).map((z) => E[z].t), spot(i, 3, 'virhe')), E[k].t, { stack: true, fact: { virhe: k } }), col([text('Regn rigtigt:'), box(String(x[0] + x[1]), { w: 72, why: `${x[0]} + ${x[1]} = ${x[0] + x[1]}` }), (note(`${x[0]} + ${x[1]} = ${x[0] + x[1]}`), '')], 6)], { st: 'padding:9px 12px;gap:18px' });
      }), 9));
      return { html: [p1, p2] };
    }
    const H = many(3, (i) => summa([1, 2, 3][i]), ([a, b, s]) => [a, s]), holes = [{ a: [0], b: [1] }, { a: [1], b: [2] }, { b: [0], a: [2] }];
    const p1 = part('Hvilke cifre mangler?', () => cols(H.map(([a, b, s], i) => card([lab(i), pysty(a, '+', b, s, { hole: holes[i] })], { st: 'padding:12px 8px;justify-content:center;gap:4px' })), 3));
    const a = nimi(0), x = many(1, () => { const q = summa(1); return q && !H.some((z) => z[0] === q[0]) ? q : null; })[0], k = page().v % 2 ? 'muisti' : 'ykkoset', bad = k === 'muisti' ? x[2] - 10 : +`${D3(x[0])[0] + D3(x[1])[0]}${D3(x[0])[1] + D3(x[1])[1]}${D3(x[0])[2] + D3(x[1])[2]}`;
    const p2 = part(`Forklar, hvad ${a.n} har gjort forkert.`, () => card([shows(pysty(x[0], '+', x[1], x[2], { shown: String(bad) }), { vaara: [x[0], x[1], bad] }), col([lines(3, '', k === 'muisti' ? 'menten blev ikke lagt til tierne' : `enerne gav ${D3(x[0])[2] + D3(x[1])[2]}, og hele tallet blev skrevet i svaret; på enernes plads skal der kun stå ${x[2] % 10}, og 1 skrives i mente over tierne`, 430), row([text('Det rigtige svar:'), eq(`[${x[2]}]`, { plain: 1, w: 70, why: `${x[0]} + ${x[1]} = ${x[2]}` })], 8)], 8)], { st: 'padding:10px 14px;gap:24px' }));
    const y = many(1, () => { const q = summa(2); return q && !H.some((z) => z[0] === q[0]) ? q : null; })[0];
    const p3 = part('Regn. Skriv så, hvad du gør først, og hvad du gør bagefter.', () => card([pysty(y[0], '+', y[1], y[2], { mem: 1 }), lines(4, '', 'først enerne, så tierne; tierne giver mere end ni, så 1 skrives i mente over hundrederne; til sidst hundrederne og menten', 440)], { st: 'padding:10px 14px;gap:24px' }));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-292 */
function palkkimalli(koko, a, w = 280) {
  const h = 72, W2 = w - 4, k = Math.round(W2 * Math.min(0.68, Math.max(0.32, a / koko)));
  return shows(svg(w, h, `<rect x="2" y="2" width="${W2}" height="32" rx="6" fill="${T.tealSoft}" stroke="${T.teal}" stroke-width="2"/>${tx(w / 2, 25, koko, 20)}<rect x="2" y="38" width="${k}" height="32" rx="6" fill="${T.coralSoft}" stroke="${T.teal}" stroke-width="2"/>${tx(2 + k / 2, 61, a, 20)}<rect x="${k + 5}" y="38" width="${W2 - k - 3}" height="32" rx="6" fill="#FFFFFF" stroke="${T.teal}" stroke-width="2"/>${tx(k + 5 + (W2 - k - 3) / 2, 61, '?', 20)}`), { koko, osa: a });
}
const erotus = (lo = 420, hi = 960) => { const a = ri(lo, hi), b = ri(130, 380), x = D3(a), y = D3(b); return x[2] >= y[2] || x[1] <= y[1] || !x[1] || !y[1] || !y[2] || a - b < 110 ? null : [a, b, a - b]; };
const tarkista = {
  mode: 'tarkista', title: 'Tjek minus med plus',
  how: {
    1: 'Se på den første tegning sammen: Øverst er det hele, nedenunder er delene. Barnet regner den del, der mangler, og tjekker ved at lægge delene sammen. Det er lige meget, hvilken del man begynder med.',
    2: 'Dæk svaret til i det første stykke, og spørg: Hvilket plusstykke kan vise, om det er rigtigt? Barnet regner først plusstykket og sætter bagefter ring.',
    3: 'Barnet siger først, hvad der mangler: det hele eller en del. Så vælger det et regnestykke. Sig forklaringen højt til en makker, før den bliver skrevet ned.',
  },
  know: 'Plus og minus er hinandens modsatte: 502 − 238 = 264, for 264 + 238 = 502. Giver plusstykket ikke det tal, man begyndte med, er der en fejl.',
  fn(level) {
    if (level === 1) {
      const B = many(4, () => { const a = ri(12, 48) * 10, b = ri(12, 48) * 10; return a === b || a % 100 === 0 || b % 100 === 0 || (a % 100) + (b % 100) > 90 || a + b > 990 ? null : [a, b]; }, ([a, b]) => ['n' + a, 'n' + b, 'n' + (a + b)]);
      const p1 = part('Hvilket tal mangler? Regn med minus, og tjek med plus.', () => cols(B.map(([a, b], i) => card(col([row([lab(i), palkkimalli(a + b, a, 262)], 4), row([text('Regn:', { w: 76 }), eq(`${a + b} − ${a} = [${b}]`, { fs: 19, w: 56, h: 34 })], 4), row([text('Tjek:', { w: 76 }), eq(`[${b}] + ${a} = [${a + b}]`, { fs: 19, w: 56, h: 34 })], 4)], 9), { st: 'justify-content:center;padding:10px 8px' })), 2));
      const S = many(2, (i) => { const a = ri(31, 68) * 10, b = ri(12, 28) * 10; return a % 100 === 0 || b % 100 === 0 || (a % 100) < (b % 100) || a - b <= b || (a % 100) + (b % 100) > 90 || B.flat().includes(a) || a + 2 * b > 990 ? null : [a, b]; }, ([a, b]) => ['n' + a, 'n' + b]);
      const p2 = part('Hvilket plusstykke tjekker svaret? Sæt ring om det.', () => col(S.map(([a, b], i) => { const m = true, L = lab(i), q = m ? `${a} − ${b} = ${a - b}` : `${a} + ${b} = ${a + b}`, right = m ? `${a - b} + ${b} = ${a}` : `${a + b} − ${b} = ${a}`, wrong = m ? [`${a} + ${b} = ${a + b}`, `${a - b} + ${a} = ${2 * a - b}`] : [`${a} − ${b} = ${a - b}`, `${a + b} + ${b} = ${a + 2 * b}`]; return card(col([row([L, text(q, { fs: 21 })]), choice(seat(right, wrong, spot(i, 3, 'p2')), right, { fact: { tarkistaa: q }, w: 190 })], 7), { st: 'padding:9px 12px' }); }), 9));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const M = many(4, () => erotus(), ([a, b, s]) => [a, b, s]), L4 = M.map((x) => [...x, '−']);
      const p1 = part('Er svaret rigtigt? Tjek med plus, og sæt ring om dit svar.', () => cols(L4.map(([a, b, s, op], i) => { const L = lab(i), ok = joo(i, 4, 'ok'), sh = ok ? s : i % 2 ? s + 10 : s - 10; return card(col([row([L, pysty(a, op, b, s, { shown: String(sh), w: 28 }), choice(['rigtigt', 'forkert'], ok ? 'rigtigt' : 'forkert', { stack: true, w: 90, why: `${a} ${op} ${b} ${ok ? '=' : sh > s ? '<' : '>'} ${sh}` })], 12), row([text('Tjek:'), eq(`${sh} + ${b} = [${sh + b}]`, { fs: 19, w: 60, h: 34 })], 6)], 9), { st: 'padding:9px 8px' }); }), 2));
      const Q = many(3, () => erotus(), ([a, b, s]) => [a, b, s]).filter((x) => !M.some((y) => y[0] === x[0])).slice(0, 2);
      const p2 = part('Regn, som du vil. Tjek så med plus.', () => col(Q.map(([a, b, s], i) => card([lab(i), eq(`${a} − ${b} = [${s}]`, { w: 62, fs: 20 }), `<span style="width:22px"></span>`, text('Tjek:'), eq(`[${s}] + ${b} = [${a}]`, { w: 62, fs: 20 })], { h: 60, st: 'padding:8px 12px;gap:10px' })), 8));
      return { html: [p1, p2] };
    }
    const F = many(4, () => { const a = ri(135, 480), b = ri(135, 480); return a % 10 === 0 || b % 10 === 0 || (a % 10) + (b % 10) < 11 || Math.abs(a - b) < 20 || a + b > 980 ? null : [a, b, a + b]; }, ([a, b, s]) => ['n' + a, 'n' + b, 'n' + s]), kinds = kopio(['abca', 'cabb', 'bcac', 'abbc', 'caba']).split('');
    const p1 = part('Hvilket tal mangler? Skriv det regnestykke, der hjælper.', () => col(F.map(([a, b, s], i) => { const k = kinds[i], Q = k === 'a' ? `[${a}] + ${b} = ${s}` : k === 'b' ? `${s} − [${a}] = ${b}` : `[${s}] − ${a} = ${b}`, H = k === 'c' ? `[${b}] [+] [${a}] = [${s}]` : `[${s}] [−] [${b}] = [${a}]`; return card(row([lab(i), `<div style="width:225px">${eq(Q, { w: 60 })}</div>`, text('Jeg regner:'), eq(H, { fs: 20, w: 56 })], 10), { h: 52, st: 'padding:6px 12px' }); }), 7));
    const n = nimi(1), [t, off, sag, ting] = kopio([[[342, 128], 10, 'bruger', 'perler'], [[451, 236], -10, 'sælger', 'lodsedler'], [[563, 247], 10, 'læser', 'sider'], [[374, 159], -10, 'giver', 'kort'], [[682, 356], 10, 'planter', 'løg']]), d = t[0] - t[1];
    const p2 = part('Læs, og tjek.', () => card(col([text(K.kopio([`${n.n} har ${t[0]} perler og bruger ${t[1]} perler. ${n.n} regner: ${t[0]} − ${t[1]} = ${d + off}.`, `${n.g} klasse har ${t[0]} lodsedler og sælger ${t[1]} lodsedler. ${n.n} regner: ${t[0]} − ${t[1]} = ${d + off}.`, `En bog har ${t[0]} sider. ${n.n} har læst ${t[1]} sider. ${n.n} regner: ${t[0]} − ${t[1]} = ${d + off}.`, `${n.n} har ${t[0]} kort og giver ${t[1]} kort væk. ${n.n} regner: ${t[0]} − ${t[1]} = ${d + off}.`, `En gartner har ${t[0]} løg og planter ${t[1]} løg. ${n.n} regner: ${t[0]} − ${t[1]} = ${d + off}.`]), { w: 640 }), row([text('Tjek:'), eq(`${d + off} + ${t[1]} = [${d + off + t[1]}]`, { w: 62 }), `<span style="width:16px"></span>`, text('Det rigtige svar er'), eq(`[${d}]`, { plain: 1, w: 62, why: `${t[0]} − ${t[1]} = ${d}` }), text(`${ting}.`)], 8)], 7)));
    const z = many(1, () => { const q = erotus(); return q && !F.flat().includes(q[0]) ? q : null; })[0];
    const p3 = part(`Hvorfor kan man tjekke ${z[0]} − ${z[1]} med plus? Forklar.`, () => lines(4, '', `for eksempel: ${z[0]} er det hele, og ${z[1]} er en del af det. Når man lægger delene ${z[2]} og ${z[1]} sammen, får man ${z[0]} igen`));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-636 */
const osissa = {
  mode: 'osissa', title: 'Del det op: 4 · 37',
  how: {
    1: 'Byg det første stykke med tierstænger og enere. Barnet regner først alle stængerne, så alle enerne, og lægger til sidst de to dele sammen.',
    2: 'Barnet siger først, hvordan tallet kan deles op i tiere og enere. Skriv de to resultater ned, så de ikke bliver glemt undervejs. Rektanglet viser det samme som en tegning.',
    3: 'Sammenlign måderne: Nogle gange er det nemmest at gange med den næste hele tier og trække det fra, der er for meget. Begge måder er rigtige.',
  },
  know: 'Man må dele et tal op, gange delene hver for sig og lægge resultaterne sammen: 4 · 37 = 4 · 30 + 4 · 7. Der er ikke én bestemt måde at skrive det op på.',
  fn(level) {
    if (level === 1) {
      const A = kopio([[[2, 14], [3, 12], [4, 26], [3, 25]], [[2, 23], [4, 12], [3, 17], [4, 19]], [[2, 24], [3, 14], [4, 16], [3, 27]], [[2, 13], [3, 22], [4, 17], [2, 26]], [[2, 21], [4, 22], [3, 24], [4, 15]]]);
      const p1 = part('Regn først stængerne, så enerne. Læg de to dele sammen.', () => cols(A.map(([k, n], i) => { const t = n - n % 10, y = n % 10, L = lab(i); page().printed.push(`${k} · ${n}`); return card(col([row([L, text(`${k} · ${n}`, { fs: 22, w: 72 }), shows(`<div style="display:flex;flex-direction:column;gap:3px">${Array.from({ length: k }, () => `<div style="display:flex;gap:7px;align-items:center">${vaaka(t / 10, y)}</div>`).join('')}</div>`, { sauvat: [k, t / 10, y] })], 8), eq(`${k} · ${t} = [${k * t}]`, { w: 52, fs: 19, h: 34 }), eq(`${k} · ${y} = [${k * y}]`, { w: 52, fs: 19, h: 34 }), eq(`${k} · ${n} = [${k * n}]`, { w: 52, fs: 20, h: 34 })], 7), { st: 'padding:10px 9px' }); }), 2));
      const B = many(6, () => { const k = ri(2, 5), n = ri(1, 3) * 10 + ri(1, 9); return n % 10 === k || A.some((x) => x[1] === n) || k * n > 99 ? null : [k, n]; }, ([k, n]) => [n, k * n]);
      const p2 = part('Del op, og regn.', () => cols(B.map(([k, n], i) => card([lab(i), eq(`${k} · ${n} = [${k * (n - n % 10)}] + [${k * (n % 10)}] = [${k * n}]`, { w: 46, fs: 19, gap: 4 })], { h: 56, st: 'padding:7px 7px;gap:3px' })), 2));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const A = many(4, () => { const k = ri(3, 8), n = ri(2, 6) * 10 + ri(3, 9); return n % 10 === k || k * n > 400 || n === 37 ? null : [k, n]; }, ([k, n]) => [n, k * n]);
      const p1 = part('Del tallet op i tiere og enere. Gang hver del.', () => col(A.map(([k, n], i) => { const t = n - n % 10, y = n % 10; return card([lab(i), eq(`${k} · ${n} = ${k} · [${t}] + ${k} · [${y}] = [${k * t}] + [${k * y}] = [${k * n}]`, { w: 50, fs: 19, gap: 4 })], { h: 58, st: 'padding:8px 10px;gap:5px' }); }), 8));
      const S = [(k, n) => [`Der er ${k} rækker i et teater. Der er ${n} pladser i hver række. Hvor mange pladser er der i alt?`, 'pladser'], (k, n) => [`Der er ${n} perler i en pose. {N} køber ${k} poser. Hvor mange perler er det?`, 'perler'], (k, n) => [`Bogbussen kommer ${k} gange. Hver gang låner børnene ${n} bøger. Hvor mange bøger låner de i alt?`, 'bøger'], (k, n) => [`{N} løber ${k} runder. En runde tager ${n} sekunder. Hvor mange sekunder løber {N}?`, 'sekunder'], (k, n) => [`Der er ${k} vogne i et tog. Der er ${n} passagerer i hver vogn. Hvor mange passagerer er der i toget?`, 'passagerer'], (k, n) => [`{N} læser i ${k} aftener. Hver aften læser {N} i ${n} minutter. Hvor mange minutter bliver det i alt?`, 'minutter'], (k, n) => [`Der er ${k} sider i et klistermærkehæfte. Der er ${n} klistermærker på hver side. Hvor mange klistermærker er der i alt?`, 'klistermærker'], (k, n) => [`Et bræt er ${n} cm langt. {N} lægger ${k} brædder efter hinanden. Hvor lang bliver rækken?`, 'cm'], (k, n) => [`En butik har ${k} kasser med appelsiner. Der er ${n} appelsiner i hver kasse. Hvor mange appelsiner er det i alt?`, 'appelsiner'], (k, n) => [`En klasse køber ${k} spil. Et spil koster ${n} kr. Hvor meget koster spillene i alt?`, 'kr.']];
      const Z = many(3, () => { const k = ri(3, 6), n = ri(2, 5) * 10 + ri(2, 8); return A.some((x) => x[1] === n || x[0] * x[1] === k * n) || (n % 10) * k < 10 ? null : [k, n]; }, ([k, n]) => [n, k * n]), D = deal(S, 1, 's');
      const p3r = part('Rektanglet er delt i to. Skriv, hvor mange felter der er i hver del.', () => cols(Z.slice(1).map(([k, n], i) => { const t = n - n % 10, y = n % 10, L = lab(i); note(`${k * t} og ${k * y}`); return card(col([row([L, text(`${k} · ${n}`, { fs: 21 })], 6), rektangel(k, t, y), eq(`[${k * t}] + [${k * y}] = [${k * n}]`, { w: 52, fs: 20 })], 7), { st: 'padding:9px 9px;justify-content:center' }); }), 2));
      const p2 = part('Læs, regn, og skriv svaret.', () => col(Z.slice(0, 1).map(([k, n], i) => { const [t, u] = D[i](k, n); return card(col([row([text(t.replace(/\{N\}/g, nimi(i).n), { w: 600 })]), row([eq(`[${k}] · [${n}] = [${k * n}]`, { w: 54 }), vast(k * n, u, `${k} · ${n} = ${k * n}`)], 26)], 7)); }), 8));
      return { html: [p1, p3r, p2] };
    }
    const x = kopio([[5, 47], [5, 64], [3, 36], [6, 28], [4, 35]]), z = kopio([[5, 31, 38], [4, 29, 24], [6, 21, 17], [5, 19, 25], [4, 41, 42]]);
    const A = many(3, () => { const k = ri(3, 7), n = ri(2, 6) * 10 + 9 - ri(0, 1); return n === x[1] || n === z[1] || k * n === x[0] * x[1] ? null : [k, n]; }, ([k, n]) => [n, 'k' + k]);
    const p1 = part('Gang med den næste hele tier. Træk så det fra, der er for meget.', () => col(A.map(([k, n], i) => { const t = n + 10 - n % 10, y = t - n; return card([lab(i), eq(`${k} · ${n} = ${k} · ${t} − ${k} · [${y}] = [${k * t}] − [${k * y}] = [${k * n}]`, { w: 50, fs: 19, gap: 4 })], { h: 58, st: 'padding:8px 10px;gap:5px' }); }), 8));
    const a = nimi(0), [k, n] = x, t = n - n % 10, y = n % 10;
    const p2 = part(`${a.n} regner: ${k} · ${n} = ${k * t} + ${y} = ${k * t + y}. Hvad er glemt?`, () => col([lines(2, '', `enerne skal også ganges: ${k} · ${y} = ${k * y}`), row([text('Det rigtige svar:'), eq(`${k} · ${n} = [${k * n}]`, { w: 66 })], 10)], 8));
    const zp = z[0] * z[1] - z[2], zt = K.kopio([[`Skolen køber ${z[0]} kasser popcorn. Der er ${z[1]} poser i hver kasse. Til skolefesten bliver der solgt ${zp} poser. Hvor mange poser er der tilbage?`, 'poser'], [`Der bliver stillet ${z[0]} rækker stole op i salen. Der er ${z[1]} stole i hver række. Der kommer ${zp} gæster, og alle sætter sig. Hvor mange stole er tomme?`, 'stole'], [`Der er ${z[0]} sider i et album. Der er plads til ${z[1]} klistermærker på hver side. ${nimi(3).n} har sat ${zp} klistermærker i. Hvor mange er der plads til endnu?`, 'klistermærker'], [`Biblioteket får ${z[0]} kasser med bøger. Der er ${z[1]} bøger i hver kasse. Samme dag bliver der lånt ${zp} af bøgerne. Hvor mange er der tilbage?`, 'bøger'], [`En skolehave har ${z[0]} kasser med små planter. Der er ${z[1]} planter i hver kasse. Børnene planter ${zp} af dem ud. Hvor mange planter er der tilbage?`, 'planter']]);
    const p3 = part('Læs, og løs opgaven. Skriv alle dine regnestykker.', () => card(col([text(zt[0], { w: 640 }), row([grid(20, 5), vast(z[2], zt[1], `${z[0]} · ${z[1]} − ${z[0] * z[1] - z[2]} = ${z[2]}`)], 16), (note(`${z[0]} · ${z[1]} = ${z[0] * z[1]}, ${z[0] * z[1]} − ${z[0] * z[1] - z[2]} = ${z[2]}`), '')], 8)));
    return { html: [p1, p2, p3] };
  },
};
/** a rectangle of k rows, cut after t of its t + y columns (not drawn to scale) */
function rektangel(k, t, y) { const w = 288, h = 78, x0 = 26, WW = w - x0 - 4, W1 = Math.round((WW * t) / (t + y) * 10) / 10, W2 = Math.round((WW - W1) * 10) / 10; return shows(svg(w, h, `<rect x="${x0}" y="22" width="${W1}" height="52" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2"/><rect x="${x0 + W1}" y="22" width="${W2}" height="52" fill="${T.coralSoft}" stroke="${T.ink}" stroke-width="2"/>${tx(x0 + W1 / 2, 16, t, 17)}${tx(x0 + W1 + W2 / 2, 16, y, 17)}${tx(12, 54, k, 17)}`), { rektangel: [k, t, y] }); }
/** t rods lying down and y cubes: one row */
function vaaka(t, y, u = 5.8) { const w = t * (10 * u + 4) + y * (u + 4) + 2; let b = ''; for (let i = 0; i < t; i++) { const X = 1 + i * (10 * u + 4); b += `<rect x="${X}" y="1" width="${10 * u}" height="${u + 2}" fill="#F6E2A8" stroke="#8E5F31" stroke-width="1.3"/>`; for (let k = 1; k < 10; k++) b += `<line x1="${X + k * u}" y1="1" x2="${X + k * u}" y2="${u + 3}" stroke="#8E5F31" stroke-width="0.8"/>`; } for (let i = 0; i < y; i++) b += `<rect x="${1 + t * (10 * u + 4) + i * (u + 4)}" y="1" width="${u + 1}" height="${u + 2}" fill="#F6E2A8" stroke="#8E5F31" stroke-width="1.3"/>`; return svg(w + 1, u + 4, b, { attr: ' data-lcs-prim="sk-art"' }); }

/* ------------------------------------------------------------------ G3-008 */
/** the same calculation in four ways: k groups of n */
const RYHMAT = [
  { id: 'munat', n: 6, s: (k, n, a) => `${a.n} har ${k} bakker æg. Der er ${n} æg i hver bakke.`, q: 'Hvor mange æg er der i alt?', u: 'æg' },
  { s: (k, n) => `Der står ${k} tallerkener på bordet. Der ligger ${n} jordbær på hver tallerken.`, q: 'Hvor mange jordbær er der i alt?', u: 'jordbær' },
  { s: (k, n, a) => `${a.n} læser i ${k} aftener. Hver aften læser ${a.n} ${n} sider.`, q: 'Hvor mange sider bliver det i alt?', u: 'sider' },
  { s: (k, n) => `Der er ${k} hold med til et stævne. Der er ${n} spillere på hvert hold.`, q: 'Hvor mange spillere er der i alt?', u: 'spillere' },
  { s: (k, n, a) => `${a.n} fylder ${k} poser. Der skal ${n} perler i hver pose.`, q: 'Hvor mange perler skal der bruges?', u: 'perler' },
  { s: (k, n) => `Der er ${k} rækker i et bed. Der er ${n} blomster i hver række.`, q: 'Hvor mange blomster er der i bedet?', u: 'blomster' },
  { s: (k, n) => `Der står ${k} kasser på hylden. Der er ${n} bolde i hver kasse.`, q: 'Hvor mange bolde er der i alt?', u: 'bolde' },
  { s: (k, n) => `Der er ${k} grupper på tur. Der er ${n} børn i hver gruppe.`, q: 'Hvor mange børn er der på tur?', u: 'børn' },
  { s: (k, n, a) => `${a.n} laver ${k} kort. Der skal ${n} stjerner på hvert kort.`, q: 'Hvor mange stjerner skal der bruges?', u: 'stjerner' },
  { s: (k, n, a) => `${a.n} spiller klaver i ${k} dage. Hver dag spiller ${a.n} ${n} sange.`, q: 'Hvor mange sange bliver det i alt?', u: 'sange' },
];
const palkki4 = (k, n, w = 280) => { const u = (w - 4) / k; return shows(svg(w, 40, Array.from({ length: k }, (_, i) => `<rect x="${2 + i * u}" y="2" width="${u}" height="36" fill="${T.tealSoft}" stroke="${T.teal}" stroke-width="2"/>${tx(2 + (i + 0.5) * u, 27, n, 19)}`).join('')), { palkit: [k, n] }); };
const kasat = (k, n) => shows(`<div style="display:flex;flex-wrap:wrap;gap:7px;width:290px">${Array.from({ length: k }, () => { const per = n > 6 ? 4 : 3, rows = Math.ceil(n / per); return svg(per * 14 + 10, rows * 14 + 10, `<rect x="1" y="1" width="${per * 14 + 8}" height="${rows * 14 + 8}" rx="9" fill="#FFF7E2" stroke="${T.grid}" stroke-width="2"/>` + Array.from({ length: n }, (_, i) => `<rect x="${7 + (i % per) * 14}" y="${7 + Math.floor(i / per) * 14}" width="10" height="10" rx="2" fill="#3F78C8" stroke="#2C5A99" stroke-width="1"/>`).join(''), { attr: ' data-lcs-prim="sk-art"' }); }).join('')}</div>`, { kasat: [k, n] });
const TAVAT = ['Ting', 'Tegning', 'Ord', 'Regnestykke'];
const otsikko = (s) => `<div data-dn-box style="font-family:'Baloo 2',cursive;font-weight:700;font-size:19px;line-height:24px;color:${T.teal}">${s}</div>`;
/** a sentence with a box for every … */
const aukot = (s, keys, why) => { page().printed.push(s); note(keys.join(' og ')); let i = 0; return `<div class="dn-t" data-dn-box style="width:304px;line-height:33px">${s.split('…').map((x) => esc(x)).reduce((a, x) => `${a}${box(String(keys[i++]), { w: 40, h: 29, why })}${x}`)}</div>`; };
const nelja = {
  mode: 'nelja', title: 'Vis det samme på fire måder',
  how: {
    1: 'Byg det første stykke med rigtige klodser. Barnet viser med fingeren, hvor de samme grupper er i hvert felt: i tingene, på tegningen, i historien og i regnestykket.',
    2: 'Barnet begynder med det felt, der virker nemmest. Klodser, knapper eller kogler kan bruges som ting. Se til sidst efter, om alle felter viser det samme regnestykke.',
    3: 'Spørg, hvordan barnet kan se, at tegningen og historien passer sammen. Flere tegninger kan være rigtige, bare man kan se, hvor mange grupper der er, og hvor mange der er i hver.',
  },
  know: 'Det samme kan vises med ting, med en tegning, med ord og med tal. Når barnet kan gå fra den ene måde til den anden, forstår det regnestykket og husker ikke bare svaret.',
  fn(level) {
    if (level === 1) {
      const X = kopio([[[4, 3, 3], [3, 5, 2]], [[3, 8, 7], [5, 6, 6]], [[4, 6, 0], [5, 7, 5]], [[3, 4, 4], [4, 5, 9]], [[6, 4, 8], [4, 8, 1]]]), A = X.map((x) => x.slice(0, 2)), R = X.map((x) => RYHMAT[x[2]]);
      const p = A.map(([k, n], j) => part(j ? 'Lav det samme med dette regnestykke.' : 'Alle felter viser det samme regnestykke. Udfyld dem.', () => { const a = nimi(j); return `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:${W}px">${[
        col([row([lab(0), otsikko(TAVAT[0])]), kasat(k, n), row([box(String(k), { w: 42, h: 32, why: `${k} · ${n} = ${k * n}` }), text('grupper, i hver gruppe'), box(String(n), { w: 42, h: 32, why: `${k} · ${n} = ${k * n}` }), (note(`${k} grupper med ${n} i hver`), '')], 6)], 6),
        col([row([lab(1), otsikko(TAVAT[1])]), palkki4(k, n), row([text('I alt'), eq(`[${k * n}]`, { plain: 1, w: 54, h: 32, why: `${k} · ${n} = ${k * n}` })], 7)], 7),
        col([row([lab(2), otsikko(TAVAT[2])]), aukot(`${R[j].s('…', '…', a)} ${R[j].q}`, [k, n], `${k} · ${n} = ${k * n}`)], 6),
        col([row([lab(3), otsikko(TAVAT[3])]), eq(Array(k).fill(n).join(' + ') + ` = [${k * n}]`, { w: 50, h: 32, fs: 18, gap: 3 }), eq(`[${k}] · [${n}] = [${k * n}]`, { w: 48, h: 32 })], 8),
      ].map((x) => card(x, { st: 'padding:7px 10px;align-items:flex-start' })).join('')}</div>`; }));
      return { html: p };
    }
    if (level === 2) {
      const r = deal(RYHMAT, 1, 'r2')[0], [k, n] = many(1, () => { const k = ri(3, 6), n = r.n || ri(4, 9); return k === n ? null : [k, n]; })[0], g = page().v % 3, a = nimi(0), tyhja = (h) => `<div style="box-sizing:border-box;width:304px;height:${h}px;border:2px dashed ${T.grid};border-radius:8px"></div>`;
      const given = [kasat(k, n), palkki4(k, n), text(`${r.s(k, n, a)} ${r.q}`, { w: 304 })][g];
      const p1 = part('Et felt er færdigt. Vis det samme regnestykke på de andre måder.', () => `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;width:${W}px">${[0, 1, 2, 3].map((j) => { const L = lab(j), H = otsikko(['Ting: tegn klodserne i grupper', 'Tegning: tegn en stang med lige store dele', 'Ord: skriv en historie', 'Regnestykke'][j].split(j === g ? ':' : '§')[0]); const inner = j === g ? given : j === 0 ? (note(`${k} grupper med ${n} i hver`), tyhja(120)) : j === 1 ? (note(`${k} lige lange dele med ${n} i hver`), tyhja(120)) : j === 2 ? lines(4, '', `for eksempel: ${r.s(k, n, a)} ${r.q}`, 304) : col([row([text('Med plus:', { w: 90 }), box(null, { w: 206 })], 6), row([text('Med gange:', { w: 90 }), eq(`[${k}] · [${n}] = [${k * n}]`, { w: 44, fs: 19, gap: 4, key: `${Array(k).fill(n).join(' + ')} = ${k * n}; ${k} · ${n} = ${k * n}` })], 6)], 10); return card(col([row([L, H]), inner], 7), { st: 'padding:9px 10px;align-items:flex-start;min-height:190px' }); }).join('')}</div>`);
      const m = many(1, () => { const x = ri(3, 6), y = ri(3, 9); return x === y || x * y === k * n || x === k ? null : [x, y]; })[0], bad = m[1] + 1 > 9 ? m[1] - 1 : m[1] + 1, ok = joo(0, 1, 'sopii');
      const p2 = part('Passer tegningen til regnestykket? Sæt ring, og forklar.', () => card(col([row([text(`${m[0]} · ${m[1]}`, { fs: 23, w: 66 }), palkki4(m[0], ok ? m[1] : bad, 300), choice(['ja', 'nej'], ok ? 'ja' : 'nej', { w: 74, fact: { sopii: [m[0], m[1], m[0], ok ? m[1] : bad] } })], 16), lines(2, '', ok ? `der er ${m[0]} dele på tegningen, og hver er ${m[1]}` : `der er ${m[0]} dele på tegningen, men hver er ${bad} og ikke ${m[1]}`, 645)], 6)));
      return { html: [p1, p2] };
    }
    const m = kopio([[3, 5], [3, 4], [4, 6], [3, 7], [4, 7]]), [k, n, e] = many(1, () => { const k = ri(3, 6), n = ri(4, 9), e = ri(3, 8); return k === n || e === n || e === k || k * n === m[0] * m[1] ? null : [k, n, e]; })[0], a = nimi(0);
    const S = [[`${a.n} køber ${k} poser æbler. Der er ${n} æbler i hver pose. Der ligger ${e} æbler derhjemme i forvejen. Hvor mange æbler er der så i alt?`, 'æbler'], [`Der er ${k} telte på en lejrtur. Der sover ${n} børn i hvert telt. I hytten sover der ${e} børn. Hvor mange børn er der på lejrtur?`, 'børn'], [`${a.n} laver ${k} kort. Der kommer ${n} stjerner på hvert kort. Der er ${e} stjerner tilbage på bordet. Hvor mange stjerner var der fra begyndelsen?`, 'stjerner'], [`Biblioteket har ${k} hylder med tegneserier. Der er ${n} tegneserier på hver hylde. På bordet ligger der ${e} mere. Hvor mange tegneserier er der i alt?`, 'tegneserier'], [`${a.n} har sået ${k} rækker gulerødder. Der er ${n} gulerødder i hver række. I en krukke er der ${e} gulerødder mere. Hvor mange gulerødder er der i alt?`, 'gulerødder']];
    const pickS = S[(page().v - 1) % 5], tot = k * n + e;
    const p1 = part('Læs historien. Vis den som tegning og som regnestykke.', () => col([read(pickS[0]), cols([card(col([row([lab(0), otsikko('Tegning')]), `<div style="width:304px;height:132px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box"></div>`, (note(`${k} lige store dele med ${n} i hver og en del med ${e}`), '')], 7)), card(col([row([lab(1), otsikko('Regnestykke')]), eq(`[${k}] · [${n}] + [${e}] = [${tot}]`, { w: 46, fs: 20 }), vast(tot, pickS[1], `${k} · ${n} + ${e} = ${tot}`)], 14))], 2)], 9));
    const w = [[m[0] + 1, m[1]], [m[0], m[1] === 9 ? 8 : m[1] + 1]], at = spot(0, 3, 'kuva'), opts = seat(m, w, at), key = 'ABC'[at];
    const p2 = part(`Hvilken tegning passer til ${m[0]} · ${m[1]} = ${m[0] * m[1]}? Sæt ring om bogstavet.`, () => card(col([...opts.map((o, i) => row([text('ABC'[i], { fs: 20, w: 24 }), palkki4(o[0], o[1], 420)], 10)), choice(['A', 'B', 'C'], key, { w: 50, fact: { kuvat: opts, lasku: m } })], 7)));
    const p3 = part(`Tegn prikker i rækker. Forklar med tegningen, at ${m[0]} · ${m[1]} er det samme som ${m[1]} · ${m[0]}.`, () => row([`<div style="width:210px;height:100px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box;flex-shrink:0;background:#FFFFFF"></div>`, lines(3, '', `for eksempel: ${m[0]} rækker med ${m[1]} prikker i hver; ser man på langs i stedet for på tværs, er det ${m[1]} rækker med ${m[0]} prikker`, W - 226)], 16));
    return { html: [p1, p2, p3] };
  },
};
module.exports = { PAGES: { 'G3-291': vaiheet, 'G3-292': tarkista, 'G3-636': osissa, 'G3-008': nelja } };
