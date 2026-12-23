/**
 * _gaps-no-regning.js: 3. trinn, matematikk (batch gaps-nl-no, 2026-12-23).
 *   sjekk    G3-292  addisjon og subtraksjon er motsatte regnearter: finne et tall, sjekke et svar, forklare (LK20 KM13244)
 *   doble    G3-185  doble og halvere tosifrede tall i hodet, og bruke det i ganging og deling (LK20 KM13254)
 */
'use strict';
const K = require('./_gaps-nl-no-kit.js');
const { T, C, W, part, lab, card, cols, col, row, text, read, eq, choice, lines, svg, tx, ri, many, spot, seat, note, makeRng, paa, eks } = K;
const NAVN = [['Emil', 'han'], ['Sara', 'hun'], ['Yusuf', 'han'], ['Ida', 'hun'], ['Jonas', 'han'], ['Amina', 'hun'], ['Lukas', 'han'], ['Nora', 'hun']];
const navn = (i) => NAVN[(K.page().v - 1 + i * 3 + K.page().level) % NAVN.length];
const up = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const r100 = (n) => Math.round(n / 100) * 100;

/* ------------------------------------------------------------------ G3-292 */
/** en stolpe: hele tallet over to deler */
function stolpe(hel, a, w = 290) {
  const h = 74, x = 2, W2 = w - 4, k = Math.round(W2 * Math.min(0.7, Math.max(0.3, a / hel)));
  return svg(w, h, `<rect x="${x}" y="2" width="${W2}" height="33" rx="6" fill="${T.tealSoft}" stroke="${T.teal}" stroke-width="2"/>${tx(w / 2, 25, hel, 20)}` +
    `<rect x="${x}" y="39" width="${k}" height="33" rx="6" fill="${T.coralSoft}" stroke="${T.teal}" stroke-width="2"/>${tx(x + k / 2, 62, a, 20)}` +
    `<rect x="${x + k + 3}" y="39" width="${W2 - k - 3}" height="33" rx="6" fill="#FFFFFF" stroke="${T.teal}" stroke-width="2"/>${tx(x + k + 3 + (W2 - k - 3) / 2, 62, '?', 20)}`, { attr: ` data-gn-fact="${K.esc(JSON.stringify({ hel, del: a }))}"` });
}
/** en oppstilling slik den står i elevens bok */
function oppstilling(a, op, b, svar) {
  const X = [44, 68, 92], sif = (n, y) => String(n).split('').reverse().map((d, i) => tx(X[2 - i], y, d, 24)).join('');
  return svg(112, 104, `${sif(a, 26)}${tx(16, 58, op, 24)}${sif(b, 58)}<line x1="8" y1="68" x2="106" y2="68" stroke="${T.ink}" stroke-width="2.4"/>${sif(svar, 95)}`, { attr: ` data-gn-fact="${K.esc(JSON.stringify({ a, op, b, svar }))}"` });
}
/** a − b med vekslinger; feil = det en elev får når tieren ikke blir mindre, eller når det minste sifferet alltid trekkes fra */
function minus() {
  const a = ri(420, 980), b = ri(130, 380), x = String(a).split('').map(Number), y = String(b).split('').map(Number), s = a - b;
  if (x[2] >= y[2] || x[1] <= y[1] || x[1] === 0 || s < 110 || !y[2] || !y[1]) return null;
  return { a, b, op: '−', s, feil: K.page().rng.pick([s + 10, (x[0] - y[0]) * 100 + (x[1] - y[1]) * 10 + (y[2] - x[2])]) };
}
/** a + b med én minnetier; feil = minnetallet er glemt */
function pluss() {
  const a = ri(140, 580), b = ri(130, 380), x = String(a).split('').map(Number), y = String(b).split('').map(Number), s = a + b;
  if (x[2] + y[2] < 11 || x[1] + y[1] > 8 || !x[1] || !y[1]) return null;
  return { a, b, op: '+', s, feil: s - 10 };
}
const sjekk = {
  mode: 'sjekk', loc: 'no', title: 'Addisjon og subtraksjon: Sjekk svaret med motsatt regneart',
  how: {
    1: 'Se på den første stolpen sammen: Hele tallet ligger øverst, delene ligger under. Hvilket regnestykke gir den delen som mangler? Elevene skriver subtraksjonen og sjekker med addisjon. Det er like riktig å skrive delene i motsatt rekkefølge i addisjonen.',
    2: 'Dekk til svaret i den første oppstillingen, og spør: Hvilket regnestykke kan fortelle oss om svaret stemmer? Elevene skriver sjekken først og krysser av etterpå. I et plusstykke kan de trekke fra det ene eller det andre tallet.',
    3: 'La elevene først si hva de vet: Er det hele tallet eller en del som mangler? Deretter velger de regneart. Forklaringen i oppgave 3 sier de høyt til en makker før de skriver. Andre regnestykker med de samme tre tallene er også riktige, for eksempel ',
  },
  know: () => { const N = paa(), [a, b] = eks([[430, 180], [540, 260], [620, 350], [710, 240], [360, 170], [850, 390], [930, 480], [270, 130], [435, 215], [645, 325], [785, 445]], ([x, y]) => ![x, y, x - y].some((n) => N.has(n))); return `Minus og pluss er motsatte regnearter. ${a} − ${b} spør: Hva må jeg legge til ${b} for å få ${a}? Derfor kan pluss sjekke minus, og minus kan sjekke pluss.`; },
  fn(level) {
    if (level === 1) {
      const B = many(4, () => { const a = ri(12, 48) * 10, b = ri(12, 48) * 10; if (a === b || a % 100 === 0 || b % 100 === 0 || (a % 100) + (b % 100) > 90 || a + b > 990) return null; return [a, b]; }, ([a, b]) => ['n' + a, 'n' + b, 'n' + (a + b)]);
      const p1 = part('Hvilket tall mangler? Skriv et minusstykke, og sjekk med et plusstykke.', () => cols(B.map(([a, b], i) => card(col([row([lab(i), stolpe(a + b, a, 262)], 4), row([text('Regn:', { w: 58 }), eq(`[${a + b}] − [${a}] = [${b}]`, { fs: 19, w: 56, h: 34 })], 4), row([text('Sjekk:', { w: 58 }), eq(`[${b}] + [${a}] = [${a + b}]`, { fs: 19, w: 56, h: 34 })], 4)], 9), { st: 'justify-content:center;padding:11px 8px' })), 2));
      const S = many(2, (i) => { const a = ri(31, 68) * 10, b = ri(12, 28) * 10; if (a % 100 === 0 || b % 100 === 0 || (a % 100) < (b % 100) || a - b <= b || a + 2 * b > 1000 || (a % 100) + (b % 100) > 90 || B.flat().includes(a)) return null; return [a, b]; }, ([a, b]) => ['n' + a, 'n' + b]);
      const p2 = part('Hvilket regnestykke sjekker svaret? Kryss av.', () => col(S.map(([a, b], i) => {
        const minusFirst = (K.page().v + i) % 2 === 0, l = lab(i);
        const q = minusFirst ? `${a} − ${b} = ${a - b}` : `${a} + ${b} = ${a + b}`, right = minusFirst ? `${a - b} + ${b} = ${a}` : `${a + b} − ${b} = ${a}`;
        const wrong = minusFirst ? [`${a} + ${b} = ${a + b}`, `${a - b} − ${b} = ${a - 2 * b}`] : [`${a} − ${b} = ${a - b}`, `${a + b} + ${b} = ${a + 2 * b}`];
        return card(col([row([l, text(q, { fs: 21 })]), choice(seat(right, wrong, spot(i, 3, 'p2')), right, { fact: { sjekker: q }, gap: 20 })], 7), { st: 'padding:10px 13px' });
      }), 9));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const n = K.page().v, M = many(2, minus, (x) => ['a' + x.a, 'b' + x.b, 's' + x.s, 's' + x.feil]), A = many(2, () => { const x = pluss(); return x && M.some((m) => [m.s, m.feil].some((q) => q === x.s || q === x.feil)) ? null : x; }, (x) => ['a' + x.a, 'b' + x.b, 's' + x.s, 's' + x.feil]);
      const order = [[M[0], A[0], A[1], M[1]], [A[0], M[0], M[1], A[1]], [M[0], A[0], M[1], A[1]], [A[0], M[0], A[1], M[1]], [M[0], M[1], A[0], A[1]]][(n - 1) % 5], right = [[1, 0, 0, 1], [0, 1, 0, 0], [0, 0, 1, 1], [1, 0, 1, 0], [0, 1, 1, 1]][(n + 1) % 5];
      const p1 = part('Er svaret riktig? Sjekk med motsatt regneart, og kryss av.', () => cols(order.map((x, i) => {
        const l = lab(i), vist = right[i] ? x.s : x.feil, chk = x.op === '−' ? `[${vist}] + [${x.b}] = [${vist + x.b}]` : `[${vist}] − [${x.b}] = [${vist - x.b}]`;
        return card(col([row([l, oppstilling(x.a, x.op, x.b, vist), choice(['riktig', 'feil'], right[i] ? 'riktig' : 'feil', { fact: { a: x.a, op: x.op, b: x.b, svar: vist }, stack: true })], 12), row([text('Sjekk:', { w: 58 }), eq(chk, { fs: 19, w: 54, h: 34 })], 4), row([text('Riktig svar:'), eq(`[${x.s}]`, { plain: 1, w: 66, h: 34 })], 8)], 8), { st: 'padding:10px 8px' });
      }), 2));
      const O = many(2, (i) => { const a = ri(310, 690), b = ri(110, 290), f = (q) => { const m = q % 100; return m > 8 && m !== 50 && Math.abs(m - 50) > 8 && m < 92; }; if (!f(a) || !f(b) || r100(a) === r100(b) || a - b < 60) return null; return [a, b]; }, ([a, b]) => ['r' + r100(a), 'q' + b]);
      const p2 = part('Gjør et overslag. Rund av til nærmeste hundrer før du regner.', () => col(O.map(([a, b], i) => { const op = (n + i) % 2 ? '+' : '−', s = op === '+' ? r100(a) + r100(b) : r100(a) - r100(b); return card(row([lab(i), eq(`${a} ${op} ${b} ≈ [${r100(a)}] ${op} [${r100(b)}] = [${s}]`, { fs: 21, w: 66 })], 10), { h: 56 }); }), 8));
      return { html: [p1, p2] };
    }
    const f = many(4, (i) => {
      const a = ri(135, 480), b = ri(135, 480), s = a + b; if (a % 10 === 0 || b % 10 === 0 || (a % 10) + (b % 10) < 11 || Math.abs(a - b) < 20 || s > 980) return null; return [a, b, s];
    }, ([a, b, s]) => ['n' + a, 'n' + b, 'n' + s]);
    const kinds = K.page().rng.shuffle(['a', 'b', 'c', ['a', 'b', 'c'][K.page().v % 3]]);
    const p1 = part('Hvilket tall mangler? Skriv regnestykket som hjelper deg.', () => col(f.map(([a, b, s], i) => {
      const l = lab(i), k = kinds[i], Q = k === 'a' ? `[${a}] + ${b} = ${s}` : k === 'b' ? `${s} − [${a}] = ${b}` : `[${s}] − ${a} = ${b}`, H = k === 'c' ? `[${b}] [+] [${a}] = [${s}]` : `[${s}] [−] [${b}] = [${a}]`;
      return card(row([l, `<div style="width:235px">${eq(Q, { w: 60 })}</div>`, text('Jeg regner:'), eq(H, { fs: 20, w: 56 })], 10), { h: 52, st: 'padding:6px 13px' });
    }), 7));
    const [e, h] = navn(0), [b0, z] = many(1, () => { const y = ri(2, 6) * 100 - ri(2, 4), x = Math.ceil(y / 100) * 100 + ri(1, 3) * 100 + ri(2, 8); return [y, x]; })[0], t0 = Math.ceil(b0 / 100) * 100;
    const [b1, a1] = many(1, () => { const y = ri(2, 6) * 100 - ri(2, 4), x = Math.ceil(y / 100) * 100 + ri(1, 3) * 100 + ri(2, 8); return y === b0 || x === z || Math.ceil(y / 100) * 100 === t0 || x - y === z - b0 ? null : [y, x]; })[0], t1 = Math.ceil(b1 / 100) * 100;
    const p2 = part(`Les hvordan ${e} regner. Regn det neste stykket på samme måte.`, () => col([
      read(`${e} skal regne ${z} − ${b0}. ${up(h)} tenker: ${b0} + ${t0 - b0} = ${t0} og ${t0} + ${z - t0} = ${z}.\nSvaret er ${t0 - b0} + ${z - t0} = ${z - b0}.`),
      card(col([row([text('Regn:'), text(`${a1} − ${b1}`, { fs: 21 })]), row([eq(`${b1} + [${t1 - b1}] = ${t1}`, { w: 52 }), eq(`${t1} + [${a1 - t1}] = ${a1}`, { w: 60 })], 34), row([text('Svar:'), eq(`${a1} − ${b1} = [${a1 - b1}]`, { w: 62 })], 10)], 8))], 8));
    const p3 = part(`Hvorfor kan ${e} bruke pluss når det står minus? Forklar.`, () => lines(3, '', `for eksempel: Minus og pluss er motsatte regnearter. ${z} − ${b0} er det tallet vi må legge til ${b0} for å få ${z}.`));
    const [xa, xb, xs] = f[kinds.indexOf('b')];
    return { html: [p1, p2, p3], how: sjekk.how[3] + `${xb} + ${xa} = ${xs}.` };
  },
};

/* ------------------------------------------------------------------ G3-185 */
const stor = (n) => { K.page().printed.push(String(n)); return `<span data-gn-box style="font-family:'Baloo 2',cursive;font-weight:700;font-size:34px;line-height:40px;color:${T.teal};min-width:46px;text-align:center">${n}</span>`; };
const ord = (s, o = {}) => eq(s, { plain: 1, fs: 19, h: 34, ...o }), halv = (s) => ord(s, { fs: 17, w: 44 });
const doble = {
  mode: 'doble', loc: 'no', title: 'Dobling og halvering med tosifrede tall',
  how: {
    1: () => { const N = paa(), n = eks([23, 13, 31, 14, 41, 12, 21, 32, 24, 42, 34, 43], (x) => !N.has(x) && !N.has(2 * x)); return `Bygg ${n} to ganger med tiere og enere, og skyv tierne sammen for seg og enerne for seg. Del så ${2 * n} i to like hauger. Elevene gjør det samme med tallene på arket.`; },
    2: 'Bygg 35 to ganger: 5 og 5 enere gir en ny tier. Ved halvering går det motsatt vei: En tier må veksles når det er et odde antall tiere. Skriv mellomregningen på tavla.',
    3: 'Elevene bruker dobling og halvering som verktøy. Spør etter hvert stykke: Hva har du doblet? Hvor mange ganger? Forklaringen i oppgave 4 tar dere til slutt sammen.',
  },
  know: 'Å doble to ganger er det samme som å gange med 4, og å doble tre ganger er å gange med 8. Å halvere to ganger er å dele på 4. Mellomregningene kan skrives ned, da holder tallene seg på plass.',
  fn(level) {
    // 16 pairs of digits (1 to 4 and 1 to 4), dealt so that two of five copies share at most one, and no number stands doubled and halved on one page
    const v = K.page().v, fem = (v - 1) % 5, deal4 = (skift) => K.page().rng.shuffle([0, 1, 2, 3].map((t) => { const e = (fem < 4 ? [0, 2, 3, 1][t] ^ ((fem + skift) % 4) : [0, 3, 1, 2][t] ^ skift), r = makeRng('gn|doble|' + Math.floor((v - 1) / 5)), T4 = r.shuffle([1, 2, 3, 4]), E4 = r.shuffle([1, 2, 3, 4]); return [v < 6 ? t + 1 : T4[t], v < 6 ? e + 1 : E4[e]]; }));
    if (level === 1) {
      const D = deal4(0).map(([t, e]) => [t * 10, e]), H = deal4(1).map(([t, e]) => [t * 20, 2 * e]);
      const kort = (n, L, i) => card(row([lab(i), stor(n), col(L(), 6)], 8), { h: 138, st: 'padding:9px 9px' });
      const p1 = part('Doble tallet. Regn tierne og enerne hver for seg.', () => cols(D.map(([t, e], i) => kort(t + e, () => [eq(`${t} + ${t} = [${2 * t}]`, { w: 54, h: 34, fs: 20 }), eq(`${e} + ${e} = [${2 * e}]`, { w: 54, h: 34, fs: 20 }), ord(`dobbelt: [${2 * (t + e)}]`, { w: 60 })], i)), 2));
      const p2 = part('Halver tallet. Halver tierne og enerne hver for seg.', () => cols(H.map(([t, e], i) => kort(t + e, () => [halv(`halvparten av ${t} er [${t / 2}]`), halv(`halvparten av ${e} er [${e / 2}]`), halv(`halvparten av ${t + e} er [${(t + e) / 2}]`)], i)), 2));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const D = deal4(0).map(([t, e]) => [t * 10, e + 5]), H = deal4(1).map(([t, e]) => [t * 20, 10 + 2 * e]);
      const p1 = part('Doble tallet. Det blir mer enn ti enere.', () => cols(D.map(([t, e], i) => card(row([lab(i), stor(t + e), col([eq(`${t} + ${t} = [${2 * t}]`, { w: 54, h: 34, fs: 20 }), eq(`${e} + ${e} = [${2 * e}]`, { w: 54, h: 34, fs: 20 }), ord(`dobbelt: [${2 * (t + e)}]`, { w: 60 })], 6)], 10), { h: 134, st: 'padding:9px 10px' })), 2));
      const p2 = part('Halver tallet. Del det opp slik at begge delene er lette å halvere.', () => cols(H.map(([t, e], i) => card(col([row([lab(i), eq(`${t + e} = ${t} + [${e}]`, { w: 50, h: 34 })], 8), ord(`halvparten av ${t} er [${t / 2}]`, { w: 50 }), ord(`halvparten av ${t + e} er [${(t + e) / 2}]`, { w: 50 })], 6), { h: 138, st: 'padding:9px 12px' })), 2));
      return { html: [p1, p2] };
    }
    const [f4, f8] = many(1, () => { const a = ri(13, 24), b = ri(12, 17); return a % 10 === 0 || a === b || 2 * b === a || 2 * a === 4 * b ? null : [a, b]; })[0];
    const Q = many(2, () => { const q = ri(13, 24); return q % 10 === 0 || q === f4 || q === f8 || q === 2 * f8 || 2 * q === f4 ? null : 4 * q; });
    const F = many(2, () => { const x = 2 * ri(12, 43); return x % 10 === 0 || x > 86 || x === f4 || x === f8 || Q.includes(x) ? null : x; });
    const kol = (w, l) => card(l, { w, st: 'padding:9px 12px' });
    const p1 = part('Doble flere ganger.', () => `<div style="display:flex;gap:9px">${kol(290, row([lab(0), col([text(`4 · ${f4}`, { fs: 21 }), eq(`2 · ${f4} = [${2 * f4}]`, { w: 52, h: 34, fs: 20 }), eq(`2 · [${2 * f4}] = [${4 * f4}]`, { w: 52, h: 34, fs: 20 })], 6)]))}${kol(376, row([lab(1), col([text(`8 · ${f8}`, { fs: 21 }), row([eq(`2 · ${f8} = [${2 * f8}]`, { w: 50, h: 34, fs: 20 })]), row([eq(`2 · [${2 * f8}] = [${4 * f8}]`, { w: 50, h: 34, fs: 20 }), eq(`2 · [${4 * f8}] = [${8 * f8}]`, { w: 50, h: 34, fs: 20 })], 18)], 6)], 8))}</div>`);
    const p2 = part('Del på 4: Halver to ganger.', () => col(Q.map((n, i) => card(row([lab(i), eq(`${n} : 2 = [${n / 2}]`, { w: 52, h: 34, fs: 20 }), eq(`[${n / 2}] : 2 = [${n / 4}]`, { w: 52, h: 34, fs: 20 }), row([text('Da er'), eq(`${n} : 4 = [${n / 4}]`, { w: 52, h: 34, fs: 20 })], 7)], 26), { h: 54 })), 8));
    const p3 = part('Gang med 5: Gang med 10, og halver svaret.', () => cols(F.map((n, i) => card(row([lab(i), eq(`10 · ${n} = [${10 * n}]`, { w: 58, h: 34, fs: 19 }), eq(`5 · ${n} = [${5 * n}]`, { w: 58, h: 34, fs: 19 })], 8), { st: 'padding:9px 8px' })), 2));
    const [e, h] = navn(1), n = many(1, () => { const t = ri(1, 4), x = ri(6, 9), q = t * 10 + x; return [f4, f8, 2 * f8, ...F, ...Q].includes(q) ? null : q; })[0], feil = Math.floor(n / 10) * 20 + ((2 * (n % 10)) % 10);
    const p4 = part(`${e} sier: «Det dobbelte av ${n} er ${feil}.» Hva har ${h} glemt?`, () => col([lines(2, '', `${up(h)} har glemt den nye tieren: ${n % 10} + ${n % 10} = ${2 * (n % 10)}.`), row([text('Riktig svar:'), eq(`[${2 * n}]`, { plain: 1, w: 62 })])], 8));
    return { html: [p1, p2, p3, p4] };
  },
};
module.exports = { PAGES: { 'G3-292': sjekk, 'G3-185': doble } };
