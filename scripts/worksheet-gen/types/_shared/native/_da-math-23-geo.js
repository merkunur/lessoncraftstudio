/**
 * _da-math-23-geo.js: geometry of 2. and 3. klasse (batch da-math-23, 2026-12-28).
 *   byggetegning G2-967 · former G2-964 (2. klasse)      linjestykke G2-963 (3. klasse)
 * A page that asks for a measure draws it at real size; the other papers count squares (tern).
 */
'use strict';
const K = require('./_da-math-23-kit.js'), G = require('./_da-math-23-art.js');
const { part, lab, card, cols, col, row, text, box, eq, choice, lines, svg, shows, nimi, ri, pick, shuffle, many, deal, kopio, spot, joo, seat, note, page } = K;
const { A, C, F } = G;
const PIN = K.T.ink;

/* ------------------------------------------------------------------ G2-967 */
const klodser = (H) => H.flat().reduce((a, b) => a + b, 0), avain = (H) => H.map((r) => r.join('')).join('/');
/** every tower can be seen; an empty square behind a tower of two could hide a cube, so that is not allowed either */
const synlig = (H) => { for (let r = 0; r < H.length - 1; r++) for (let c = 0; c < H[0].length; c++) if ((H[r][c] && H[r][c] <= Math.max(0, H[r + 1][c])) || (!H[r][c] && H[r + 1][c] > 1)) return false; return true; };
/** a building with r rows (the last is the front), c columns, heights 0 … top; the ground squares hang together */
function byg(r, c, top, lo, hi) {
  return many(1, () => { const H = Array.from({ length: r }, () => Array.from({ length: c }, () => ri(0, top))), n = klodser(H); if (n < lo || n > hi || !synlig(H) || Math.max(...H.flat()) < 2 || H.some((q) => q.every((x) => !x)) || H[0].map((_, i) => H.some((q) => q[i])).includes(false)) return null; const cells = []; H.forEach((q, i) => q.forEach((x, j) => x && cells.push(i + ',' + j))); const seen = new Set([cells[0]]); let grow = true; while (grow) { grow = false; for (const z of cells) if (!seen.has(z)) { const [i, j] = z.split(',').map(Number); if ([[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]].some((q) => seen.has(q.join()))) { seen.add(z); grow = true; } } } return seen.size === cells.length ? H : null; })[0];
}
/** the building on its floor: every square of the plan is seen in light grey under it, and an arrow shows the front edge */
const bygning = (H, s = 24) => {
  const R = H.length, C = H[0].length, d = s * 0.4, P = (x, y, z) => [x * s + y * d, -z * s - y * d], B = A.building(H, s), b0 = [0, 0], r1 = (v) => Math.round(v * 10) / 10; b0[0] = Infinity; b0[1] = Infinity;
  H.forEach((L, r) => L.forEach((h, c) => { if (h) for (const [x, y, z] of [[c, R - 1 - r, 0], [c, R - r, h]]) { const q = P(x, y, z); b0[0] = Math.min(b0[0], q[0]); b0[1] = Math.min(b0[1], q[1]); } }));
  const x0 = Math.min(0, b0[0] - 3) - 2, y0 = Math.min(P(0, R, 0)[1] - 2, b0[1] - 3), w = Math.max(C * s + R * d + 4, b0[0] - 3 + B.w) - x0, h = 28 - y0, ln = (a, b) => `<line x1="${r1(a[0] - x0)}" y1="${r1(a[1] - y0)}" x2="${r1(b[0] - x0)}" y2="${r1(b[1] - y0)}" stroke="#B9B2A6" stroke-width="1.3"/>`;
  let g = `<polygon points="${[P(0, 0, 0), P(C, 0, 0), P(C, R, 0), P(0, R, 0)].map((q) => `${r1(q[0] - x0)},${r1(q[1] - y0)}`).join(' ')}" fill="#F1EFEA"/>`;
  for (let i = 0; i <= C; i++) g += ln(P(i, 0, 0), P(i, R, 0));
  for (let j = 0; j <= R; j++) g += ln(P(0, j, 0), P(C, j, 0));
  const m = (C * s) / 2 - x0, y = -y0; g += B.svg.replace('<svg ', `<svg x="${r1(b0[0] - 3 - x0)}" y="${r1(b0[1] - 3 - y0)}" `) + `<polygon points="${r1(m)},${r1(y + 4)} ${r1(m - 6)},${r1(y + 12)} ${r1(m + 6)},${r1(y + 12)}" fill="${K.T.teal}"/><text x="${r1(m)}" y="${r1(y + 25)}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="14" fill="${K.T.ink}">forfra</text>`;
  return shows(K.svg(Math.ceil(w), Math.ceil(h), g, { attr: ' data-lcs-prim="sk-art"' }), { rakennus: H });
};
/** the plan as squares with boxes; the word « forfra » below */
const plan = (H, how, s = 38) => col([`<div data-dn-box ${F({ plan: H, kysy: how === 'box' ? 1 : 0 })} style="display:grid;grid-template-columns:repeat(${H[0].length},${s}px);width:${H[0].length * s + 2}px;border:1px solid ${PIN}">${H.flat().map((x) => `<span ${how === 'box' ? `data-dn-key="${x}"` : ''} style="box-sizing:border-box;width:${s}px;height:${s}px;border:1px solid ${PIN};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:19px;background:#fff">${how === 'box' ? '' : x}</span>`).join('')}</div>`, text('forfra', { fs: 14, st: 'text-align:center' })], 2, 'align-items:center');
const raekker = (H) => H.map((r) => r.join(' ')).join(' / ');
const byggetegning = {
  mode: 'byggetegning', title: 'Byg efter en byggetegning',
  how: {
    1: 'Byg det samme med rigtige klodser, og se på det oppefra. Tallet på tegningen fortæller, hvor mange klodser der står oven på hinanden i feltet.',
    2: 'Barnet udfylder et felt ad gangen og tjekker til sidst, at tallene lagt sammen giver det rigtige antal klodser.',
    3: 'Når man ser bygningen forfra, kan man kun se det højeste tårn i hver stribe. Byg den, og tjek svaret.',
  },
  know: 'En byggetegning er set oppefra. Den nederste række er tættest på dig. Et nul betyder, at feltet er tomt.',
  fn(level) {
    if (level === 1) {
      const B = many(4, () => byg(2, ri(2, 3), 3, 4, 8), (H) => [avain(H), 'n' + klodser(H)]);
      const p1 = part('Hvor mange klodser er der? Tallet viser, hvor mange der står oven på hinanden.', () => cols(B.map((H, i) => { page().printed.push(raekker(H)); const s = klodser(H); return card(col([row([lab(i), bygning(H, 27), plan(H, '')], 16), row([eq(`[${s}] klodser`, { plain: 1, w: 48, why: `${H.flat().join(' + ')} = ${s}` })], 0)], 10, 'align-items:center;width:100%'), { h: 196, st: 'padding:9px 8px' }); }), 2));
      const P = many(1, () => byg(2, 3, 3, 5, 8), avain)[0], W = many(2, () => { const H = byg(2, 3, 3, 5, 8); return avain(H) === avain(P) ? null : H; }, avain), O = seat(P, W, spot(0, 3, 'p'));
      const p2 = part('Hvilken byggetegning passer til bygningen? Sæt ring om bogstavet.', () => card([bygning(P, 27), ...O.map((H, i) => col([text('ABC'[i], { st: 'text-align:center' }), plan(H, '', 32)], 2, 'align-items:center')), choice(['A', 'B', 'C'], 'ABC'[O.indexOf(P)], { gap: 6, w: 44, stack: 1, fact: { rakennus: P, plan: O } })], { st: 'padding:9px 14px;justify-content:space-between' }));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const B = many(4, (i) => byg(i < 2 ? 2 : 3, 3, 3, 6, 12), (H) => [avain(H), 'n' + klodser(H)]);
      const p1 = part('Skriv i hvert felt, hvor mange klodser der står oven på hinanden. Skriv 0 i et tomt felt.', () => cols(B.map((H, i) => { const s = klodser(H); const l = lab(i); note(raekker(H)); return card(col([row([l, bygning(H, 27), plan(H, 'box', 40)], 16), row([text('I alt'), eq(`[${s}] klodser`, { plain: 1, w: 48, why: `${H.flat().join(' + ')} = ${s}` })], 8)], 8, 'align-items:center;width:100%'), { h: 210, st: 'padding:9px 8px' }); }), 2));
      const H = many(1, () => byg(2, 3, 3, 5, 8), avain)[0], n = ri(2, 4), s = klodser(H), p2 = part('Se på byggetegningen. Læs, og regn.', () => { page().printed.push(raekker(H)); return card([plan(H, ''), col([row([text('Så mange klodser er der:', { w: 330 }), eq(`[${s}]`, { plain: 1, w: 48, key: `${s} klodser`, why: `${H.flat().join(' + ')} = ${s}` })], 8), row([text(`${nimi(0).n} tager ${n} klodser væk. Så mange er der tilbage:`, { w: 330 }), eq(`[${s - n}]`, { plain: 1, w: 48, key: `${s - n} tilbage`, why: `${s} − ${n} = ${s - n}` })], 8)], 8)], { st: 'padding:10px 14px;gap:26px' }); });
      return { html: [p1, p2] };
    }
    const H = many(1, () => byg(3, 3, 3, 8, 13), avain)[0], fr = H[0].map((_, c) => Math.max(...H.map((r) => r[c])));
    const front = (h) => svg(h.length * 26 + 4, 82, h.map((k, c) => Array.from({ length: k }, (_, z) => G.rect(2 + c * 26, 80 - (z + 1) * 26, 26, 26, { f: '#E3A85C', w: 1.8 })).join('')).join(''), { attr: ' data-lcs-prim="sk-art"' });
    const W = many(2, () => { const q = fr.slice(), i = ri(0, 2); q[i] = Math.max(1, Math.min(3, q[i] + pick([-1, 1]))); return q.join() === fr.join() ? null : q; }, (x) => x.join()), O = seat(fr, W, spot(0, 3, 'e'));
    const p1 = part('Hvordan ser bygningen ud forfra? Sæt ring om bogstavet.', () => { page().printed.push(raekker(H)); return card([plan(H, ''), ...O.map((h, i) => col([text('ABC'[i], { st: 'text-align:center' }), shows(front(h), { edesta: h })], 4, 'align-items:center')), choice(['A', 'B', 'C'], 'ABC'[O.indexOf(fr)], { w: 44, stack: 1, fact: { plan1: H, edesta: O } })], { st: 'padding:9px 14px;justify-content:space-between' }); });
    const k = kopio([8, 7, 9, 10, 6]), B = kopio([[[3, 2, 1], [1, 1, 0]], [[2, 1, 2], [1, 0, 1]], [[1, 2, 0], [2, 0, 1]], [[3, 1, 2], [2, 1, 0]], [[2, 2, 1], [1, 2, 0]]]), sB = klodser(B);
    const p2 = part(`Lav to forskellige byggetegninger. Der skal være ${k} klodser i hver.`, () => { note(`tallene giver ${k} i alt, for eksempel ${k - 5} 2 0 / 1 1 1`); return card(cols([0, 1].map((i) => row([lab(i), `<div data-dn-box ${F({ oma: k })} style="display:grid;grid-template-columns:repeat(3,46px);border:1px solid ${PIN}">${'x'.repeat(6).split('').map(() => `<span style="box-sizing:border-box;width:46px;height:46px;border:1px solid ${PIN};background:#fff"></span>`).join('')}</div>`], 12)), 2).replace(`width:${K.W}px`, 'width:640px'), { st: 'padding:10px 12px' }); });
    const x = nimi(0), cap = B.flat().every((q) => q <= 2), t = cap ? 2 : 3;
    const TK = K.yksi([`${x.n} vil have ${t} klodser i hvert felt. Hvor mange klodser skal der mere til?`, `Alle felter skal være lige høje med ${t} klodser i hvert. Hvor mange klodser mangler der?`, `${x.n} laver et tårn på ${t} klodser i hvert felt. Hvor mange klodser skal ${x.n} hente?`, `Bygningen er færdig, når der er ${t} klodser i hvert felt. Hvor mange klodser mangler der?`, `${x.n} fylder op, så der er ${t} klodser i hvert felt. Hvor mange klodser skal der mere til?`], 'fyld');
    const p3 = part('Tænk, og regn.', () => { page().printed.push(raekker(B)); return card([plan(B, ''), col([text(TK, { w: 420 }), row([text('Svar:'), eq(`[${6 * t - sB}] klodser`, { plain: 1, w: 50, why: `6 · ${t} − ${sB} = ${6 * t - sB}` })], 8)], 9)], { st: 'padding:10px 14px;gap:26px' }); });
    const [cl, cr, cw] = [['Man kan se på byggetegningen, hvordan bygningen ser ud bagfra.', 'ja', 'ja: tallene fortæller, hvor højt hvert tårn er'], ['Hvis der er lige mange klodser, er bygningerne ens.', 'nej', 'nej: de samme klodser kan stables på mange måder'], ['To forskellige bygninger kan se ens ud forfra.', 'ja', 'ja: forfra ser man kun det højeste tårn i hver stribe'], ['Antallet af felter fortæller, hvor mange klodser der er i bygningen.', 'nej', 'nej: der kan stå flere klodser i et felt, og et felt kan være tomt'], ['Der kan være klodser i en bygning, som man ikke kan se forfra.', 'ja', 'ja: der kan stå et lavere tårn bag et højt tårn']][page().v % 5];
    const p4 = part(`${nimi(1).n} siger: »${cl}« Er det rigtigt? Forklar.`, () => col([choice(['ja', 'nej'], cr, { w: 88, fact: { vaite: cl } }), lines(2, '', cw)], 5));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G2-964 */
const S5 = 19; // px of one square on this page
const sider = (p) => p.map(([x, y], i) => { const q = p[(i + 1) % p.length]; return Math.hypot(q[0] - x, q[1] - y); });
const KV = (a) => [[0, 0], [a, 0], [a, a], [0, a]], RE = (a, b) => [[0, 0], [a, 0], [a, b], [0, b]], TR = (a, b) => [[0, 0], [0, b], [a, b]];
const at = (P, x, y) => P.map(([a, b]) => [a + x, b + y]);
const papir = (c, r, o, s = S5) => shows(A.paper(c, r, s, o), { paperi: [c, r], figs: (o.figs || []).map((f) => f[0]) });
const former = {
  mode: 'former', title: 'Tegn former på kvadreret papir',
  how: {
    1: 'Barnet tæller, hvor mange tern en side er lang, og sætter først en prik i hvert hjørne. Siderne tegnes med lineal.',
    2: 'Barnet tegner først den nederste side og tæller så tern opad. Det er lige meget, hvor på papiret formen står.',
    3: 'Lad barnet tælle ternene langs hver side og tjekke, at siderne over for hinanden er lige lange.',
  },
  know: 'Et kvadrat og et rektangel har fire rette vinkler. I et kvadrat er alle sider lige lange. En trekant har tre hjørner.',
  fn(level) {
    const blue = { c: C.blueD, w: 3 };
    if (level === 1) {
      const a = kopio([4, 3, 5, 2, 5]), b = kopio([[5, 2], [7, 3], [6, 4], [8, 3], [7, 4]]), c = kopio([[6, 4], [5, 3], [7, 4], [6, 3], [4, 3]]), L = shuffle([['kvadrat', KV(a)], ['rektangel', RE(...b)], ['trekant', TR(...c)]]);
      const p1 = part('Tegn den samme form ved siden af. Begynd ved krydset.', () => col(L.map(([n, P], i) => { const l = lab(i); note(`${n}, siderne er som på tegningen`); return card([l, papir(32, 6, { figs: [[at(P, 1, 1), blue]], marks: [[18, 1, '']] })], { st: 'padding:8px 10px' }); }), 7));
      const [nn, ns, nk] = kopio([[2, [5, 3], [4, 3]], [3, [4, 2], [5, 2]], [2, [5, 2], [3, 3]], [3, [3, 2], [5, 3]], [2, [4, 3], [4, 2]]]), N = shuffle([[KV(nn), 'kvadrat'], [RE(...ns), 'rektangel'], [TR(...nk), 'trekant']]);
      const p2 = part('Hvilket navn passer bedst til formen? Sæt ring.', () => cols(N.map(([P, n], i) => card([lab(i), papir(P[1][0] || P[2][0], 3, { figs: [[P, blue]], m: 2 }, 13), choice(['kvadrat', 'rektangel', 'trekant'], n, { stack: 1, w: 94, fs: 15, fact: { kuvio: P } })], { st: 'padding:8px 6px;gap:6px' })), 3));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const [a, b, c] = kopio([[5, [8, 3], [4, 6]], [4, [7, 5], [6, 3]], [6, [9, 2], [5, 4]], [3, [6, 5], [7, 4]], [7, [5, 3], [4, 5]]]);
      const T = shuffle([[`et kvadrat med sider på ${a} tern`, `kvadrat ${a} × ${a} tern`], [`et rektangel, der er ${b[0]} tern bredt og ${b[1]} tern højt`, `rektangel ${b[0]} × ${b[1]} tern`], [`en trekant, hvor siderne ved den rette vinkel er ${c[0]} og ${c[1]} tern`, `retvinklet trekant, sider ${c[0]} og ${c[1]} tern`]]);
      const p1 = part('Tegn formerne med lineal.', () => card(col([...T.map(([t, k], i) => { const l = lab(i); note(k); return row([l, text(t)], 6); }), papir(33, 13, {})], 6), { st: 'padding:10px 12px' }));
      const P = shuffle(kopio([[KV(5), RE(7, 4), RE(4, 5)], [KV(3), RE(6, 3), RE(2, 5)], [KV(4), KV(2), RE(5, 4)], [KV(5), RE(7, 3), RE(3, 4)], [KV(4), RE(6, 5), RE(3, 5)]])).map((q, i) => [q, [[0, 1, 2], [3, 0, 1], [1, 2, 3], [2, 3, 0]][(i + page().v) % 4]]);
      const p2 = part('Der mangler en side. Tegn den, og skriv det navn, der passer bedst.', () => cols(P.map(([Q, k], i) => { const nm = new Set(sider(Q)).size === 1 ? 'kvadrat' : 'rektangel', q = at(Q, 1, 1), pts = [...k.map((j) => q[j]), q[(k[2] + 1) % 4]]; return card(col([row([lab(i)], 0, 'align-self:flex-start;height:18px;padding-left:4px'), papir(9, 7, { figs: [[pts, { ...blue, open: 1 }]] }), box(nm, { w: 150, h: 34, why: `${nm} = ${nm}` }), (note(nm), '')], 7, 'align-items:center;width:100%').replace('data-dn-key=', `${K.fact({ kuvio: Q })} data-dn-key=`), { st: 'padding:9px 6px' }); }), 3));
      return { html: [p1, p2] };
    }
    const n = kopio([18, 16, 24, 12, 20]), D = { 20: '20 × 1, 10 × 2, 5 × 4', 12: '12 × 1, 6 × 2, 4 × 3', 16: '16 × 1, 8 × 2, 4 × 4', 18: '18 × 1, 9 × 2, 6 × 3', 24: '24 × 1, 12 × 2, 8 × 3, 6 × 4' }[n];
    const p1 = part(`Tegn to forskellige rektangler. Der skal være ${n} tern inden i hvert rektangel.`, () => { note(`to af disse: ${D}`); return card(shows(papir(33, 9, {}), { ala: n }), { st: 'padding:9px 12px' }); });
    const [x, y] = kopio([[5, 3], [6, 2], [4, 6], [3, 5], [6, 4]]), P = [[1, 2], [1 + x, 2], [1 + x, 2 + y]];
    const p2 = part('Du kan se tre hjørner. Sæt en prik i det fjerde hjørne, og tegn rektanglet.', () => { note(`det fjerde hjørne er ${y} tern lige under A`); return card([papir(14, 9, { marks: P.map((p, i) => [p[0], p[1], 'ABC'[i], i === 2 ? 14 : 0, i === 2 ? 4 : -14]) }), col([row([text('Side AB', { w: 80 }), eq(`[${x}] tern`, { plain: 1, w: 46, key: `AB = ${x} tern`, why: `${x} = ${x}` })], 6), row([text('Side BC', { w: 80 }), eq(`[${y}] tern`, { plain: 1, w: 46, key: `BC = ${y} tern`, why: `${y} = ${y}` })], 6), row([text('Hele vejen rundt', { w: 142 }), eq(`[${2 * (x + y)}] tern`, { plain: 1, w: 46, key: `hele vejen rundt ${2 * (x + y)} tern`, why: `2 · (${x} + ${y}) = ${2 * (x + y)}` })], 6)], 8)], { st: 'padding:9px 12px;gap:28px' }); });
    const a = nimi(0), V = [['Et kvadrat er også et rektangel.', 'ja', 'ja: et kvadrat har fire rette vinkler, og det er nok til at være et rektangel'], ['Alle rektangler er kvadrater.', 'nej', 'nej: i et kvadrat skal alle sider være lige lange, og det behøver de ikke i et rektangel'], ['I et kvadrat er alle sider lige lange.', 'ja', 'ja: et kvadrat har fire lige lange sider og fire rette vinkler'], ['En form med fire sider er altid et rektangel.', 'nej', 'nej: i et rektangel skal alle vinkler være rette'], ['Alle vinkler i et rektangel er rette.', 'ja', 'ja: sådan kender man et rektangel fra andre firkanter']][page().v % 5], p3 = part(`${a.n} siger: »${V[0]}« Er det rigtigt? Forklar.`, () => col([choice(['ja', 'nej'], V[1], { w: 88, fact: { vaite: V[0] } }), lines(3, '', V[2])], 6));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G2-963 */
/** a point, a linjestykke with end points, a linje that runs past the frame; w px, slope a */
function streg(k, o = {}) {
  const w = o.w || 196, h = o.h || 62, a = o.a === undefined ? 0 : o.a, L = o.labs || [], y = (x) => h / 2 + 4 - (x - w / 2) * a, P = (x, l) => G.circ(x, y(x), 4, { f: PIN, c: PIN }) + (l ? G.txt(x, y(x) - 15, l, 16) : ''), x1 = 34, x2 = w - 34; let b = '';
  if (k === 'punkt') b = P(w / 2, L[0]);
  if (k === 'linjestykke') b = G.line(x1, y(x1), x2, y(x2), { w: 2.6 }) + P(x1, L[0]) + P(x2, L[1]);
  if (k === 'linje') b = G.line(3, y(3), w - 3, y(w - 3), { w: 2.6, cap: 'butt' }) + (o.nimi ? G.txt(w - 16, y(w - 16) - 15, o.nimi, 17) : '');
  return shows(svg(w, h, b, { attr: ' data-lcs-prim="sk-art"' }), { viiva: k });
}
/** two lines (direction in degrees each): parallel, at right angles, or neither */
function toLinjer(d1, d2, w = 176, h = 116) {
  const cx = w / 2, cy = h / 2, par = d1 === d2, R = 200, u = (d) => [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)], cl = 'dnl' + d1 + '_' + d2, off = par ? 19 : 0, n = u(d1 + 90);
  const ln = (d, s) => { const [x, y] = u(d); return G.line(cx + n[0] * s - x * R, cy + n[1] * s - y * R, cx + n[0] * s + x * R, cy + n[1] * s + y * R, { w: 2.6, cap: 'butt' }); };
  return shows(svg(w, h, `<defs><clipPath id="${cl}"><rect x="3" y="3" width="${w - 6}" height="${h - 6}"/></clipPath></defs><g clip-path="url(#${cl})">${ln(d1, off)}${ln(d2, -off)}</g>`, { attr: ' data-lcs-prim="sk-art"' }), { linjer: [d1, d2] });
}
const PAR = [['A', 'B'], ['C', 'D'], ['E', 'F'], ['P', 'R'], ['K', 'L'], ['M', 'N']];
const PV = ['parallelle', 'vinkelrette', 'ingen af delene'];
const linjestykke = {
  mode: 'linjestykke', title: 'Punkt, linjestykke og linje',
  how: {
    1: 'Spørg ved hver tegning: Stopper stregen ved to punkter, eller fortsætter den ud over papiret? Et linjestykke har to endepunkter, en linje har ingen.',
    2: 'En linje tegnes med lineal forbi punkterne og ud mod kanten af papiret. Et linjestykke stopper præcis i endepunkterne.',
    3: 'Parallelle linjer er som togskinner: De har samme afstand hele vejen og mødes aldrig. Vinkelrette linjer krydser hinanden som hjørnet på et stykke papir. Lad barnet tjekke med et papirhjørne.',
  },
  know: { 1: 'Et linjestykke har to endepunkter. En linje fortsætter uendeligt til begge sider, så man ser kun en del af den på tegningen.', 2: 'Et linjestykke får navn efter sine endepunkter, for eksempel linjestykket KL. Print siden uden at formindske den (100 %), så længderne passer.', 3: 'Linjestykket AB og linjestykket BA er det samme. I opgave 1 kan man lægge en lineal langs stregerne og forlænge dem i tankerne.' },
  fn(level) {
    if (level === 1) {
      const KIND = shuffle([...shuffle(['punkt', 'linjestykke', 'linje']), 'linjestykke', 'linje', pick(['linjestykke', 'linje', 'punkt'])]), jk = shuffle(PAR);
      const p1 = part('Er det et punkt, et linjestykke eller en linje? Sæt ring.', () => cols(KIND.map((k, i) => card(col([row([lab(i), streg(k, { w: 176, a: k === 'punkt' ? 0 : [0, 0.14, -0.16][ri(0, 2)], labs: k === 'linje' ? [] : jk[i], nimi: k === 'linje' ? 'lmnk'[i % 4] : '' })], 4), choice(['punkt', 'linjestykke', 'linje'], k, { gap: 8, w: 96, fs: 17, fact: { viiva: k } })], 8, 'align-items:center;width:100%'), { st: 'padding:4px 8px' })), 2, 7));
      const X = [0, 1, 2, 3, 4, 5].map((i) => [3 + i * 5 + ri(0, 2), ri(1, 5)]), nm = shuffle('ABCDEFGH'.split('')).slice(0, 6);
      const p2 = part(`Tegn linjestykket ${nm[0]}${nm[2]} og linjestykket ${nm[3]}${nm[5]} med lineal.`, () => { note(`linjestykket ${nm[0]}${nm[2]} går fra ${nm[0]} til ${nm[2]}, og linjestykket ${nm[3]}${nm[5]} går fra ${nm[3]} til ${nm[5]}`); return card(shows(A.paper(33, 7, 19.5, { marks: X.map((p, i) => [p[0], p[1], nm[i], 13, -7]) }), { janat: [nm[0] + nm[2], nm[3] + nm[5]] }), { st: 'padding:9px 12px' }); });
      const q = kopio([[['Et linjestykke har to endepunkter.', 1], ['En linje har to endepunkter.', 0]], [['En linje fortsætter uendeligt til begge sider.', 1], ['Man kan måle, hvor lang en linje er.', 0]], [['Man kan måle et linjestykke med en lineal.', 1], ['Et linjestykke fortsætter uendeligt.', 0]], [['Et linjestykke kan være 6 cm langt.', 1], ['Et punkt er en streg.', 0]], [['En linje har ingen endepunkter.', 1], ['Et linjestykke er altid kortere end 10 cm.', 0]]]), f = joo(0, 1, 'tf');
      const p3 = part('Er sætningen rigtig? Sæt ring.', () => col((f ? q : q.slice().reverse()).map(([t, k], i) => card([lab(i), text(t, { w: 400 }), choice(['ja', 'nej'], k ? 'ja' : 'nej', { w: 72, gap: 7, fact: { vaite: t } })], { h: 48, st: 'padding:6px 10px' })), 6));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const L = many(3, () => ri(4, 10), (x) => x), jk = shuffle(PAR);
      const p1 = part('Skriv linjestykkets navn, og mål det.', () => col(L.map((n, i) => { const l = lab(i), nm = jk[i].join(''); page().printed.push(...jk[i]); return card([l, `<div style="width:424px;flex-shrink:0">${shows(A.segment(n * 10, { labs: jk[i] }), { jana: n * 10 })}</div>`, box(nm, { w: 52, why: `${nm} = ${nm}` }), text('='), eq(`[${n}] cm`, { plain: 1, w: 46, gap: 4, key: `${nm} = ${n} cm (eller ${[...jk[i]].reverse().join('')})`, why: `${n} cm = ${n * 10} mm` })], { h: 56, st: 'padding:6px 8px;gap:6px' }); }), 7));
      const nm = shuffle('ABCDEFGH'.split('')).slice(0, 5), X = [[3, 2], [9, 6], [14, 1], [21, 5], [29, 2]].map(([x, y]) => [x + ri(0, 2), y + ri(0, 1)]);
      const p2 = part('Tegn med lineal.', () => { const st = [`linjestykket ${nm[0]}${nm[1]}`, `linjen gennem ${nm[2]} og ${nm[3]}`, `linjestykket ${nm[3]}${nm[4]}`]; return card(col([row(st.map((t, i) => { const l = lab(i); note(i === 1 ? 'linjen går forbi begge punkter' : t); return row([l, text(t)], 4); }), 18), shows(A.paper(33, 8, 19.5, { marks: X.map((p, i) => [p[0], p[1], nm[i], 13, -7]) }), { piirra3: st })], 8), { st: 'padding:10px 12px' }); });
      const S = shuffle(K.kopio([0, 1, 2, 3, 4]) % 2 ? [['En streg, der er præcis 7 cm lang', 'linjestykke'], ['En lige streg uden endepunkter', 'linje'], ['Det sted, hvor to linjer krydser hinanden', 'punkt']] : [['En lige streg med to endepunkter', 'linjestykke'], ['En lige streg, der fortsætter uendeligt til begge sider', 'linje'], ['Et sted, man viser med en prik og et bogstav', 'punkt']]);
      const p3 = part('Hvad er det? Sæt ring.', () => col(S.map(([t, k], i) => card([lab(i), text(t, { w: 306 }), choice(['punkt', 'linjestykke', 'linje'], k, { w: 98, gap: 5, fs: 17, fact: { maaritelma: t } })], { h: 50, st: 'padding:6px 10px' })), 6));
      return { html: [p1, p2, p3] };
    }
    const d = kopio([0, 25, -20, 90, 15]), e = kopio([-28, 0, 40, 12, -35]), g = kopio([[10, 55], [0, 60], [-15, 35], [20, 70], [90, 40]]);
    const KIND = shuffle([[d, d, PV[0]], [e, e + 90, PV[1]], [g[0], g[1], PV[2]]]);
    const p1 = part('Er de to linjer parallelle, vinkelrette eller ingen af delene? Sæt ring.', () => cols(KIND.map(([a, b, k], i) => card(col([row([lab(i), toLinjer(a, b)], 4), choice(PV, k, { stack: 1, w: 150, fs: 16, fact: { linjer: [a, b] } })], 8, 'align-items:center'), { st: 'padding:9px 5px' })), 3));
    const pts = kopio(['ABCD', 'ABC', 'KLMN', 'PRS', 'EFGH']).split(''), n4 = pts.length, all = []; pts.forEach((p, i) => pts.slice(i + 1).forEach((q) => all.push(p + q)));
    const p2 = part('Find alle linjestykkerne på tegningen, og skriv deres navne.', () => { page().printed.push(...pts); const X = n4 === 4 ? [40, 170, 330, 560] : [60, 250, 540]; note(all.join(', ')); return card(col([shows(svg(620, 50, G.line(X[0], 34, X[n4 - 1], 34, { w: 2.6 }) + pts.map((p, i) => G.circ(X[i], 34, 4.5, { f: PIN, c: PIN }) + G.txt(X[i], 13, p, 17)).join(''), { attr: ' data-lcs-prim="sk-art"' }), { janalla: pts }), row([`<div data-dn-box data-dn-free="1" style="width:410px;height:38px;border:2px solid ${PIN};border-radius:9px;background:#fff"></div>`, eq(`[${all.length}] linjestykker`, { plain: 1, w: 46, why: `${Array.from({ length: n4 - 1 }, (_, i) => n4 - 1 - i).join(' + ')} = ${all.length}` })], 10)], 8), { st: 'padding:10px 12px' }); });
    const p3x = kopio([['Punktet B ligger på linjestykket AC. AB er 8 cm, og BC er 3 cm. Hvor langt er AC?', 'AC', 11, '8 + 3 = 11'], ['Punktet B ligger på linjestykket AC. Hele AC er 13 cm, og AB er 8 cm. Hvor langt er BC?', 'BC', 5, '13 − 8 = 5'], ['Linjestykket AC er 14 cm langt. Punktet B ligger i midten. Hvor langt er AB?', 'AB', 7, '14 : 2 = 7'], ['Punkterne B og C ligger på linjestykket AD i den rækkefølge. AB er 3 cm, BC er 4 cm, og CD er 2 cm. Hvor langt er AD?', 'AD', 9, '3 + 4 + 2 = 9'], ['Punktet B ligger på linjestykket AC. AB er 5 cm. BC er 2 cm længere end AB. Hvor langt er AC?', 'AC', 12, '5 + 7 = 12']]);
    const p3 = part('Tænk, og regn. Tegn gerne først.', () => card([text(p3x[0], { w: 440 }), eq(`${p3x[1]} = [${p3x[2]}] cm`, { plain: 1, w: 50, key: `${p3x[1]} = ${p3x[2]} cm`, why: p3x[3] })], { h: 78, st: 'padding:10px 12px;justify-content:space-between' }));
    const a = nimi(0), V = [['Linjestykket AB og linjestykket BA er to forskellige linjestykker.', 'nej', 'nej: endepunkterne er de samme, så det er det samme linjestykke'], ['Jeg har målt en linje. Den er 9 cm lang.', 'nej', 'nej: en linje fortsætter uendeligt, så man kan ikke måle den; det må være et linjestykke'], ['To parallelle linjer mødes aldrig.', 'ja', 'ja: der er lige langt mellem dem hele vejen'], ['Et kvadrat har sider, der er vinkelrette på hinanden.', 'ja', 'ja: siderne mødes i hjørnerne i rette vinkler'], ['To linjer, der krydser hinanden, er altid vinkelrette.', 'nej', 'nej: de er kun vinkelrette, når de krydser hinanden i rette vinkler']][page().v % 5], p4 = part(`${a.n} siger: »${V[0]}« Er det rigtigt? Forklar.`, () => col([choice(['ja', 'nej'], V[1], { w: 88, fact: { vaite: V[0] } }), lines(2, '', V[2])], 6));
    return { html: [p1, p2, p3, p4] };
  },
};
module.exports = { PAGES: { 'G2-967': byggetegning, 'G2-964': former, 'G2-963': linjestykke } };
