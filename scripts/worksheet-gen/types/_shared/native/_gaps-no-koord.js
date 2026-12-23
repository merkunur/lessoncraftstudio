/**
 * _gaps-no-koord.js: 3. trinn, matematikk, koordinatsystemet (batch gaps-nl-no, 2026-12-23). Punkter ligger der linjene møtes; det første
 * tallet sier hvor langt bortover, det andre hvor langt oppover.
 *   punkter  G3-186  navngi, plassere og utforske punkter (LK20 KM13251)
 *   skatt    G3-187  følge, rette og lage instruksjoner og regler i et spill (LK20 KM13252)
 */
'use strict';
const K = require('./_gaps-nl-no-kit.js');
const { T, C, W, part, lab, card, cols, col, row, text, read, eq, box, choice, lines, svg, tx, ri, many, spot, seat, note, eks } = K;
const p2s = ([x, y]) => `(${x}, ${y})`;
const same = (a, b) => a[0] === b[0] && a[1] === b[1];

/** the coordinate system 0..n, cell px; inner(X, Y) draws on top; fact = what is drawn, for the gate */
function plan(n, cell, inner = () => '', fact = null) {
  const L = 30, B = 28, R = 30, Tp = 30, w = L + n * cell + R, h = Tp + n * cell + B, X = (x) => L + x * cell, Y = (y) => Tp + (n - y) * cell, fs = cell < 30 ? 14 : 16;
  let s = '';
  for (let i = 1; i <= n; i++) s += `<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(n)}" stroke="${T.grid}" stroke-width="1.5"/><line x1="${X(0)}" y1="${Y(i)}" x2="${X(n)}" y2="${Y(i)}" stroke="${T.grid}" stroke-width="1.5"/>`;
  s += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(n) + 14}" y2="${Y(0)}" stroke="${T.ink}" stroke-width="3"/><path d="M${X(n) + 19},${Y(0)} l-9,-6 v12 Z" fill="${T.ink}"/>` +
    `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(n) - 14}" stroke="${T.ink}" stroke-width="3"/><path d="M${X(0)},${Y(n) - 19} l-6,9 h12 Z" fill="${T.ink}"/>`;
  for (let i = 0; i <= n; i++) s += tx(X(i), Y(0) + 20, i, fs) + (i ? tx(X(0) - 13, Y(i) + 5, i, fs) : '');
  return svg(w, h, s + inner(X, Y), { attr: ` data-gn-plan="${n}"${fact ? ` data-gn-fact="${K.esc(JSON.stringify(fact))}"` : ''}` });
}
/** a point with its letter; the letter stands up to the right, on white */
const dot = (X, Y, p, l, o = {}) => { const x = X(p[0]), y = Y(p[1]), f = o.fs || 18; return `<circle cx="${x}" cy="${y}" r="5.5" fill="${o.c || C.codeRed}" stroke="#FFFFFF" stroke-width="1.5"/>${l ? `<rect x="${x + 6}" y="${y - f - 3}" width="${f * 0.82}" height="${f - 1}" rx="3" fill="#FFFFFF"/>${tx(x + 6 + f * 0.41, y - 6, l, f)}` : ''}`; };
/** a treasure chest and a rock in the sea, centred on a point */
const kiste = (X, Y, p, l, k = 1) => { const x = X(p[0]), y = Y(p[1]); return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-14" y="-6" width="28" height="16" rx="2" fill="${C.codeBrown}" stroke="${T.ink}" stroke-width="1.6"/><path d="M-14,-6 a14,9 0 0 1 28,0 Z" fill="${C.codeOrange}" stroke="${T.ink}" stroke-width="1.6"/><rect x="-3.5" y="-8" width="7" height="8" rx="1.5" fill="${C.codeYellow}" stroke="${T.ink}" stroke-width="1.2"/></g>${l ? `<rect x="${x + 13}" y="${y - 25}" width="16" height="17" rx="3" fill="#FFFFFF"/>${tx(x + 21, y - 11, l, 18)}` : ''}`; };
const skjaer = (X, Y, p, k = 1) => `<path transform="translate(${X(p[0])},${Y(p[1])}) scale(${k})" d="M-14,9 L-9,-4 L-3,1 L3,-11 L9,-1 L14,9 Z" fill="${T.inkSoft}" stroke="${T.ink}" stroke-width="1.6" stroke-linejoin="round"/>`;
const hent = (l, p, o = {}) => eq(`${l}([${p[0]}], [${p[1]}])`, { plain: 1, w: o.w || 40, h: o.h || 34, fs: 20 });
/** the same, letter outside the fact: data-gn-plain="A (2, 5)" */
const navnPunkt = (l, p) => eq(`${l} ([${p[0]}], [${p[1]}])`, { plain: 1, w: 40, h: 34, fs: 20 });
/** points that do not touch: at least 2 steps apart, x ≠ y, and none the mirror of another unless wanted */
const far = (P, p, d = 2) => P.every((q) => Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]) >= d);
function spre(k, n, o = {}) { const lo = o.lo || 0; for (let t = 0; t < 4000; t++) { const P = (o.uten || []).slice(), z = P.length; for (let i = 0; i < 60 && P.length < z + k; i++) { const p = [ri(lo, n), ri(lo, n)]; if (p[0] === p[1] || Math.abs(p[0] - p[1]) === n || !far(P, p, o.d || 2) || P.some((q) => q[0] === p[1] && q[1] === p[0])) continue; P.push(p); } if (P.length === z + k) return P.slice(z); } throw new Error('gaps-no-koord: no points'); }

/** a point for the class to talk about: it stands nowhere on the page, nor does the one with its numbers turned round */
const ORD = ['null', 'én', 'to', 'tre', 'fire', 'fem', 'seks', 'sju'];
const klassens = (brukt) => eks([[3, 5], [2, 6], [1, 4], [2, 5], [3, 6], [1, 6], [2, 4], [1, 5], [3, 4], [1, 3], [4, 6], [5, 6], [4, 5], [2, 3], [1, 2]], (p) => ![p, [p[1], p[0]]].some((q) => brukt.some((x) => same(x, q))));
const orig = (p) => `I et koordinatsystem har punktene plass der linjene krysser hverandre, ikke i rutene. Vi skriver først hvor langt vi går bortover, så hvor langt vi går oppover: ${p2s(p)}. Punktet (0, 0) kalles origo.`;

/* ------------------------------------------------------------------ G3-186 */
const punkter = {
  mode: 'punkter', loc: 'no', title: 'Koordinatsystemet: Finn og tegn punkter',
  how: {
    1: (p) => `Lag et koordinatsystem med teip på gulvet eller kritt i skolegården. En elev går fra 0 bortover og så oppover, og klassen sier punktet høyt: «${ORD[p[0]]} bortover, ${ORD[p[1]]} oppover: punktet ${ORD[p[0]]}, ${ORD[p[1]]}». Så arbeider elevene på arket.`,
    2: (p) => `Spør først: Er ${p2s(p)} og ${p2s([p[1], p[0]])} samme punkt? La to elever stå på hvert sitt. På arket tegner elevene de gitte punktene, og setter strek med linjal fra punkt til punkt og tilbake til det første.`,
    3: 'La elevene prøve med blyant og linjal før dere snakker sammen. Spør: Hva er likt for to punkter som ligger rett over hverandre? Hva skjer med tallene når vi går langs det skrå mønsteret?',
  },
  fn(level) {
    if (level === 1) {
      const n = 6;
      const { A, ex, F, ny } = many(1, () => {
        const A = spre(6, n), ex = A.pop(), F = spre(3, n, { uten: A.concat([ex]), d: 1 }), fri = (q) => inne(q, n) && ![...A, ex, ...F].some((x) => same(x, q));
        const fra = (i, uten) => K.page().rng.shuffle([0, 1, 2, 3, 4].flatMap((k) => [2, 3].map((s) => ({ k, s, i, q: i ? [A[k][0] + s, A[k][1]] : [A[k][0], A[k][1] + s] })))).find((x) => fri(x.q) && x.k !== uten);
        const o = fra(0, -1), h = o && fra(1, o.k); return h ? { A, ex, F, ny: K.page().v % 2 ? [o, h] : [h, o] } : null;
      })[0];
      const fact = { S: ex, ...Object.fromEntries(A.map((p, i) => ['ABCDE'[i], p])) };
      const g = plan(n, 55, (X, Y) => dot(X, Y, ex, 'S', { c: C.codeBlue }) + A.map((p, i) => dot(X, Y, p, 'ABCDE'[i])).join(''), fact);
      const p1 = part('Skriv koordinatene til punktene. Først bortover, så oppover.', () => row([g, col([read(`Punktet S er i ${p2s(ex)}:\n${ex[0]} bortover, ${ex[1]} oppover.`, { w: 262 }), ...A.map((p, i) => card(navnPunkt('ABCDE'[i], p), { w: 262, h: 52, st: 'justify-content:center' }))], 8)], 14, 'align-items:center'));
      const p2 = part('Tegn inn punktene i koordinatsystemet. Skriv bokstaven ved siden av.', () => cols(F.map((p, i) => { note(`${'FGH'[i]}: ${p[0]} bortover, ${p[1]} oppover`); return card(text(`${'FGH'[i]} ${p2s(p)}`, { fs: 22 }), { h: 54, st: 'justify-content:center' }); }), 3));
      const p3 = part('Hvilket punkt er det?', () => cols(ny.map((x, i) => card(row([lab(i), eq(`${x.s} ruter ${x.i ? 'til høyre for' : 'over'} ${'ABCDE'[x.k]}: ([${x.q[0]}], [${x.q[1]}])`, { plain: 1, w: 34, h: 34, fs: 17 })], 4), { h: 54, st: 'padding:9px 6px' })), 2));
      const kl = klassens([...A, ex, ...F, ...ny.map((x) => x.q)]);
      return { html: [p1, p2, p3], how: punkter.how[1](kl), know: orig(kl) };
    }
    if (level === 2) {
      const n = 7, L = 'ABCDEFGH'.split('');
      // four pairs of points that a child mixes up: (3, 5) and (5, 3)
      const D = many(1, () => { const P = []; for (let i = 0; i < 80 && P.length < 8; i++) { const p = [ri(0, n), ri(0, n)], q = [p[1], p[0]]; if (Math.abs(p[0] - p[1]) < 2 || Math.abs(p[0] - p[1]) === n || !far(P, p) || !far(P.concat([p]), q)) continue; P.push(p, q); } return P.length === 8 ? P : null; })[0];
      const S = K.page().rng.shuffle(L.map((_, i) => i)), at = Object.fromEntries(S.map((k, i) => [L[i], D[k]])), inv = (p) => L.find((l) => same(at[l], p));
      const ask = [0, 1, 2, 3].map((i) => D[2 * i + ((K.page().v + i + (i > 1 ? 1 : 0)) % 2)]);
      const g = plan(n, 40, (X, Y) => L.map((l) => dot(X, Y, at[l], l)).join(''), at);
      const p1 = part('Hvilken bokstav står i punktet?', () => row([g, col(ask.map((p, i) => card(row([lab(i), eq(`${p2s(p)}: [${inv(p)}]`, { plain: 1, w: 50, fs: 21 })], 14), { w: 270, h: 58, st: 'justify-content:center' })), 9)], 24, 'align-items:center;justify-content:center'));
      const kinds = ['rekt', 'tre', 'fem', 'tre', 'rekt'], kind = kinds[(K.page().v - 1) % 5];
      const F = many(1, () => { const x = ri(0, 2), y = ri(0, 2), a = ri(3, 5), b = ri(2, 4); if (a === b || x + a > n || y + b > n) return null;
        if (kind === 'rekt') return [[x, y], [x + a, y], [x + a, y + b], [x, y + b]];
        if (kind === 'tre') { const top = [x + ri(0, a), y + b]; return [[x, y], [x + a, y], top]; }
        if (a % 2 || y + b + 2 > n) return null; return [[x, y], [x + a, y], [x + a, y + b], [x + a / 2, y + b + 2], [x, y + b]]; })[0];
      const right = { rekt: 'et rektangel', tre: 'en trekant', fem: 'en femkant' }[kind], alle = ['et rektangel', 'en trekant', 'en femkant'], o = seat(right, alle.filter((z) => z !== right), spot(0, 3));
      const g2 = plan(n, 36);
      const p2 = part('Tegn inn punktene, og trekk strek fra punkt til punkt.', () => row([col([read(F.map(p2s).join('\n'), { w: 140, st: 'text-align:center;font-size:20px;line-height:29px' })]), g2, col([text('Gå tilbake til det første punktet til slutt.', { w: 170 }), text('Hvilken figur ble det?', { w: 170 }), choice(o, right, { stack: true, fact: { figur: F } })], 11)], 14, 'align-items:center;justify-content:center'));
      const kl = klassens([...D, ...F]);
      return { html: [p1, p2], how: punkter.how[2](kl), know: orig(kl) };
    }
    const n = 10;
    const Z = many(1, () => {
      const x = ri(5, 7), y = ri(0, 2), a = ri(2, 3), b = ri(2, 4); if (a === b) return null; const H = [[x, y], [x + a, y], [x + a, y + b], [x, y + b]], miss = ri(0, 3);
      const step = [[1, 2], [2, 1], [1, 3], [2, 3], [3, 1]][(K.page().v - 1) % 5], s0 = [ri(0, 1), ri(0, 6)], M = [0, 1, 2, 3].map((i) => [s0[0] + i * step[0], s0[1] + i * step[1]]); if (M[3][0] > n || M[3][1] > n) return null;
      const P = [ri(1, 3), ri(0, 3)]; if (P[0] === P[1]) return null; const all = [...H, ...M, P]; if (all.some((p, i) => all.slice(i + 1).some((q) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) < 2)) || [...H, ...M, P].some((p) => Math.abs(p[0] - p[1]) === n) || M[3][0] === M[3][1] || H[miss][0] === H[miss][1]) return null;
      return { H, miss, M, step, P };
    })[0];
    const { H, miss, M, step, P } = Z, vis = H.filter((_, i) => i !== miss), D = H[miss], e = K.page().v;
    const NV = [['Jonas', 'han'], ['Amina', 'hun'], ['Emil', 'han'], ['Ida', 'hun'], ['Yusuf', 'han']][(e - 1) % 5];
    const g = plan(n, 31, (X, Y) => vis.map((p, i) => dot(X, Y, p, 'ABC'[i], { fs: 17 })).join('') + M.slice(0, 3).map((p, i) => dot(X, Y, p, String(i + 1), { fs: 17, c: C.codeBlue })).join('') + dot(X, Y, P, 'P', { fs: 17, c: C.codeGreen }), { hjorner: vis, monster: M.slice(0, 3), P });
    const p1 = part('Utforsk koordinatsystemet.', () => row([g, col([
      card(col([row([lab(0), text('A, B og C er hjørner i et rektangel. Hvor er det siste hjørnet, D?', { w: 236, fs: 17 })], 6, 'align-items:flex-start'), row([navnPunkt('D', D)], 0, 'justify-content:center')], 7), { w: 292, st: 'padding:9px 10px' }),
      card(col([row([lab(1), text('Punktene 1, 2 og 3 følger et mønster. Hvor er punkt 4?', { w: 236, fs: 17 })], 6, 'align-items:flex-start'), row([navnPunkt('4', M[3])], 0, 'justify-content:center')], 7), { w: 292, st: 'padding:9px 10px' }),
    ], 10)], 10, 'align-items:center'));
    const p2 = part('Skriv regelen for mønsteret med punktene 1, 2 og 3.', () => card(eq(`Vi går [${step[0]}] bortover og [${step[1]}] oppover hver gang.`, { plain: 1, w: 46, fs: 19 }), { h: 58, st: 'justify-content:center' }));
    const p3 = part(`${NV[0]} skriver at P er i ${p2s([P[1], P[0]])}. Hva har ${NV[1]} gjort feil?`, () => col([lines(2, '', `${NV[1] === 'han' ? 'Han' : 'Hun'} har byttet om tallene. Vi skriver først hvor langt vi går bortover, så oppover.`), row([text('Riktig:'), navnPunkt('P', P)], 12)], 9));
    return { html: [p1, p2, p3], know: orig(klassens([...H, ...M, P])) };
  },
};

/* ------------------------------------------------------------------ G3-187 */
const DIR = { h: ['til høyre', [1, 0]], v: ['til venstre', [-1, 0]], o: ['opp', [0, 1]], n: ['ned', [0, -1]] };
const steg = (p, L) => L.reduce(([x, y], [d, k]) => [x + DIR[d][1][0] * k, y + DIR[d][1][1] * k], p);
/** every point a route touches, the start and the end too */
const vei = (p, L) => L.reduce((W2, [d, k]) => { for (let i = 0; i < k; i++) W2.push(steg(W2[W2.length - 1], [[d, 1]])); return W2; }, [p]);
const inne = (p, n) => p[0] >= 0 && p[1] >= 0 && p[0] <= n && p[1] <= n;
const si = (L) => L.map(([d, k], i) => `${i + 1}. Gå ${k} ${DIR[d][0]}.`).join('\n');
const BARN = [['Ada', 'hun'], ['Emil', 'han'], ['Sara', 'hun'], ['Lukas', 'han'], ['Nora', 'hun'], ['Yusuf', 'han'], ['Ida', 'hun']];
const barn = (i) => BARN[(K.page().v + K.page().level * 2 + i * 3) % BARN.length][0];
const skatt = {
  mode: 'skatt', loc: 'no', title: 'Skattejakt med koordinater: Følg og lag instruksjoner',
  how: {
    1: 'Lek skattejakt på et koordinatsystem med teip på gulvet: Én elev leser instruksjonen steg for steg, en annen går. Alle steg telles fra linje til linje. Så følger elevene rutene på arket med fingeren eller en brikke før de krysser av. Det er skatten der barnet står etter det siste steget, som teller.',
    2: 'Avtal regelen: først sidelengs, så opp eller ned. Når alle følger den samme regelen, blir det bare én riktig instruksjon. I oppgave 2 går elevene nøyaktig slik det står, også når det er feil.',
    3: 'Hvert par trenger to terninger eller én terning som kastes to ganger, og hver sin brikke. Les reglene sammen, og spill én runde før elevene lager sine egne regler. La et annet par prøve spillet: Er reglene lette å forstå?',
  },
  know: 'En instruksjon virker når en annen kan følge den steg for steg og komme til samme sted hver gang. Det er den samme tenkningen som i programmering.',
  fn(level) {
    if (level === 1) {
      const n = 8;
      const Z = many(1, () => {
        const mk = () => { const a = ri(2, 5), b = ri(2, 5), c = ri(1, 3), h1 = K.page().rng.pick(['h', 'v']), u = K.page().rng.pick(['o', 'n']); if (a === b) return null; const s = [ri(0, n), ri(0, n)], L = [[h1, a], [u, b], [K.page().rng.pick(['h', 'v']), c]]; if (L[2][0] !== h1 && c >= a) return null; let q = s; for (const x of L) { q = steg(q, [x]); if (!inne(q, n)) return null; } return { s, L, q }; };
        const A = mk(), B = mk(); if (!A || !B || A.L[1][0] === B.L[1][0]) return null;
        const pts = [A.s, B.s, A.q, B.q], ws = [], veier = [...vei(A.s, A.L), ...vei(B.s, B.L)], paaVei = (p) => veier.filter((x) => same(x, p)).length; if ([A.q, B.q].some((p) => p[0] < 1 || p[1] < 1 || paaVei(p) !== 1)) return null;   // no route passes a treasure it does not end at
        for (const R of [A, B]) { const w = [steg(R.s, [[R.L[0][0] === 'h' ? 'v' : 'h', R.L[0][1]], ...R.L.slice(1)]), steg(R.s, [R.L[0], [R.L[1][0] === 'o' ? 'n' : 'o', R.L[1][1]], R.L[2]]), steg(R.s, [[R.L[0][0], R.L[1][1]], [R.L[1][0], R.L[0][1]], R.L[2]]), steg(R.s, [...R.L.slice(0, 2), [R.L[2][0], R.L[2][1] + 1]])].filter((p) => !paaVei(p) && inne(p, n) && p[0] > 0 && p[1] > 0 && far(pts.concat(ws), p)); if (!w.length) return null; ws.push(w[0]); }
        const all = pts.concat(ws); if (all.some((p, i) => all.slice(i + 1).some((q) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) < 2))) return null; return { A, B, ws };
      })[0];
      const rute = [Z.A.q, Z.B.q, ...Z.ws], order = [[0, 2, 1, 3], [2, 0, 3, 1], [3, 1, 0, 2], [1, 3, 2, 0], [2, 3, 0, 1]][(K.page().v - 1) % 5], at = Object.fromEntries(order.map((k, i) => ['ABCD'[i], rute[k]])), is = (p) => 'ABCD'.split('').find((l) => same(at[l], p));
      const g = plan(n, 45, (X, Y) => Object.entries(at).map(([l, p]) => kiste(X, Y, p, l)).join('') + dot(X, Y, Z.A.s, '1', { c: C.codeBlue }) + dot(X, Y, Z.B.s, '2', { c: C.codeBlue }), { ...at, 1: Z.A.s, 2: Z.B.s });
      const N = [barn(0), barn(1)];
      const p1 = part('Følg instruksjonene. Ved hvilken skatt stopper barna?', () => row([g, col([Z.A, Z.B].map((R, i) => card(col([row([lab(i), text(`${N[i]} starter i punkt ${i + 1}.`, { fs: 16 })], 6), read(si(R.L), { w: 208, st: 'padding:6px 12px' }), choice(['A', 'B', 'C', 'D'], is(R.q), { gap: 9, fact: { start: R.s, steg: R.L.map(([d, k]) => [DIR[d][0], k]), mal: at } })], 7), { w: 236, st: 'padding:9px 12px' })), 10)], 10, 'align-items:center'));
      const p2 = part('Skriv hvor skattene ligger, og hvor barna starter.', () => cols([...'ABCD'.split('').map((l) => ['Skatt ' + l, at[l]]), ['Punkt 1', Z.A.s], ['Punkt 2', Z.B.s]].map(([l, p]) => card(navnPunkt(l, p), { h: 52, st: 'justify-content:center;padding:6px 4px' })), 3, 8));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const n = 9;
      const Z = many(1, () => { const s = [ri(3, 6), ri(3, 6)], P = []; const quad = K.page().rng.shuffle([['h', 'o'], ['h', 'n'], ['v', 'o'], ['v', 'n']]); for (const [a, b] of quad) { const L = [[a, ri(1, 5)], [b, ri(1, 5)]], q = steg(s, L); if (!inne(q, n) || q[0] < 1 || q[1] < 1 || L[0][1] === L[1][1] || L[0][1] + L[1][1] < 4) return null; P.push({ L, q }); }
        if (new Set(P.map((x) => x.L.map((y) => y[1]).join())).size < 4) return null;
        const w = K.page().v % 2, R = P[3], bad = R.L.map((x) => x.slice()); bad[w][1] += K.page().rng.pick([-2, -1, 1, 2]); if (bad[w][1] < 1 || bad[0][1] === bad[1][1]) return null; const e = steg(s, bad); if (!inne(e, n) || P.some((x) => same(x.q, e))) return null; return { s, P, bad, w, e }; })[0];
      const at = Object.fromEntries(Z.P.map((x, i) => ['ABCD'[i], x.q]));
      const g = plan(n, 37, (X, Y) => Object.entries(at).map(([l, p]) => kiste(X, Y, p, l, 0.9)).join('') + dot(X, Y, Z.s, 'S', { c: C.codeBlue }), { ...at, S: Z.s });
      const linje = ([d, k]) => eq(`Gå [${k}] [${DIR[d][0]}].`, { plain: 1, w: 104, h: 34, fs: 18 }).replace(/width:104px/, 'width:42px');
      const p1 = part('Skriv instruksjoner fra S til skattene. Gå først sidelengs, så opp eller ned.', () => row([g, col([text('til høyre · til venstre · opp · ned', { fs: 16, st: `color:${T.teal}` }), ...Z.P.slice(0, 3).map((x, i) => card(row([lab(i), col([text(`Til skatt ${'ABC'[i]}:`, { fs: 17 }), ...x.L.map(linje)], 5)], 6, 'align-items:flex-start'), { w: 268, st: 'padding:7px 10px' }))], 7)], 8, 'align-items:center'));
      const N = barn(0), p2 = part(`${N} skal fra S til skatt D, men ett steg er feil.`, () => row([read(si(Z.bad), { w: 220 }), col([row([text(`Hit kommer ${N} nå:`), eq(`([${Z.e[0]}], [${Z.e[1]}])`, { plain: 1, w: 40, h: 34, fs: 20 })], 10), row([text('Hvilket steg er feil?'), choice(['steg 1', 'steg 2'], `steg ${Z.w + 1}`, { fact: { start: Z.s, feil: Z.bad.map(([d, k]) => [DIR[d][0], k]), mal: at.D } })], 10), row([text('Skriv steget riktig:'), linje(Z.P[3].L[Z.w])], 10)], 9)], 16, 'align-items:center'));
      return { html: [p1, p2] };
    }
    const n = 10;
    const Z = many(1, () => {
      const k = [ri(1, 4), ri(1, 5), ri(1, 5), ri(1, 4)], p = [k[0], k[1]], q = [k[0] + k[2], k[1] + k[3]]; if (p[0] === p[1] || q[0] === q[1] || !inne(q, n) || k[0] === k[2]) return null;
      const sk = [K.page().v % 2 ? p : q], sj = [K.page().v % 2 ? q : p]; const nei = [p, q, [k[1], k[0]], [q[1], q[0]]], more = spre(5, n, { lo: 1, uten: [p, q] }).filter((x) => !nei.some((y) => same(x, y))); if (more.length < 5) return null; const wt = [K.page().v % 5 === 2, K.page().v % 5 === 4];
      return { k, p, q, skatter: sk.concat(more.slice(0, 3)), skjer: wt[0] ? [more[3], more[4]] : sj.concat(more.slice(3, 4)) };
    })[0];
    const er = (p) => (Z.skatter.some((x) => same(x, p)) ? 3 : Z.skjer.some((x) => same(x, p)) ? -1 : 0), a = er(Z.p), b = er(Z.q), N = barn(0);
    const g = plan(n, 28, (X, Y) => Z.skatter.map((p) => kiste(X, Y, p, '', 0.75)).join('') + Z.skjer.map((p) => skjaer(X, Y, p, 0.8)).join(''), { skatter: Z.skatter, skjer: Z.skjer });
    const p1 = part(`Les reglene. Spill for ${N}.`, () => row([g, col([
      read('Regler\n1. Start i (0, 0) med 1 poeng.\n2. Kast to ganger. Første kast: så mange til høyre. Andre kast: så mange opp.\n3. Stopper du på en skatt, får du 3 poeng. Stopper du på et skjær, mister du 1 poeng.\n4. Neste runde begynner der du står.\n5. Spillet er slutt når du må gå utenfor rutenettet.', { w: 318, st: 'font-size:16px;line-height:21px;padding:6px 12px' }),
      card(col([row([lab(0), text(`Runde 1: ${N} kaster ${Z.k[0]} og ${Z.k[1]}.`, { fs: 17 })], 4), row([eq(`([${Z.p[0]}], [${Z.p[1]}])`, { plain: 1, w: 40, h: 34, fs: 20 }), text('poeng nå:', { fs: 17 }), eq(`[${1 + a}]`, { plain: 1, w: 46, h: 34 })], 10)], 6), { w: 318, st: 'padding:7px 11px' }),
      card(col([row([lab(1), text(`Runde 2: ${N} kaster ${Z.k[2]} og ${Z.k[3]}.`, { fs: 17 })], 4), row([eq(`([${Z.q[0]}], [${Z.q[1]}])`, { plain: 1, w: 40, h: 34, fs: 20 }), text('poeng nå:', { fs: 17 }), eq(`[${1 + a + b}]`, { plain: 1, w: 46, h: 34 })], 10)], 6), { w: 318, st: 'padding:7px 11px' }),
    ], 8)], 8, 'align-items:center').replace('<div style="display:flex;align-items', `<div data-gn-spill="${K.esc(JSON.stringify({ kast: Z.k, p: Z.p, q: Z.q, poeng: [1 + a, 1 + a + b] }))}" style="display:flex;align-items`));
    const p2 = part('Lag ditt eget spill: Tegn tre skatter og to skjær, og skriv reglene.', () => { note('Eget spill. Reglene må si hvor man starter, hvordan man flytter, og når spillet er slutt. En annen skal kunne spille uten å spørre'); return row([plan(8, 23), col([lines(5, '1.', '', 420)])], 8, 'align-items:center'); });
    return { html: [p1, p2] };
  },
};
module.exports = { PAGES: { 'G3-186': punkter, 'G3-187': skatt }, plan, dot };
