/**
 * _da-math-4-rum.js: 3. klasse (batch da-math-4, 2026-12-29): udfoldninger G2-478 · tid G3-475
 * A net is unfolded from the solid itself, or laid out as squares, and folded up again before it is printed: every open edge meets
 * exactly one other, and one of the two carries the tab.
 */
'use strict';
const K = require('./_da-math-23-kit.js'), G = require('./_da-math-23-art.js'), { fbox, sted } = require('./_da-math-4-tal.js');
const { T, part, lab, card, cols, col, row, text, mid, box, eq, choice, lines, vast, taulu, nimi, ri, pick, shuffle, many, deal, kopio, spot, seat, shows, fact, note, page } = K;

/* ------------------------------------------------------------------ geometry */
const add = (a, b) => a.map((x, i) => x + b[i]), sub = (a, b) => a.map((x, i) => x - b[i]), mul = (a, k) => a.map((x) => x * k), dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), len = (a) => Math.sqrt(dot(a, a)), unit = (a) => mul(a, 1 / len(a));
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const kasse = (a, b, c) => ({ V: [[0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0], [0, 0, c], [a, 0, c], [a, b, c], [0, b, c]], F: [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]] });
/** a point over the middle of the base; base counterclockwise seen from above */
const pyramide = (B, h) => { const n = B.length, m = B.reduce((s, p) => add(s, p), [0, 0]).map((x) => x / n); return { V: [...B.map((p) => [...p, 0]), [...m, h]], F: [B.map((_, i) => n - 1 - i), ...B.map((_, i) => [i, (i + 1) % n, n])] }; };
const prisme = (B, l) => { const n = B.length; return { V: [...B.map((p) => [...p, 0]), ...B.map((p) => [...p, l])], F: [B.map((_, i) => n - 1 - i), B.map((_, i) => n + i), ...B.map((_, i) => [i, (i + 1) % n, n + (i + 1) % n, n + i])] }; };
const normal = (S, f) => unit(cross(sub(S.V[f[1]], S.V[f[0]]), sub(S.V[f[2]], S.V[f[1]])));
/** the solid cut open along every edge that is not in the tree: { p: polygons, t: parent of each face, e: its edge in the parent, own: its own edge, a: how far it is folded } */
function unfold(S, rng) {
  const n = S.F.length, N = S.F.map((f) => normal(S, f)), P = [], t = Array(n).fill(-1), e = Array(n).fill(-1), own = Array(n).fill(-1), a = Array(n).fill(0), order = [];
  const most = Math.max(...S.F.map((f) => f.length)), root = S.F.findIndex((f) => f.length === most), f0 = S.F[root], x0 = unit(sub(S.V[f0[1]], S.V[f0[0]])), y0 = cross(N[root], x0); P[root] = f0.map((v) => [dot(sub(S.V[v], S.V[f0[0]]), x0), dot(sub(S.V[v], S.V[f0[0]]), y0)]); order.push(root);
  while (order.length < n) {
    const C = []; for (const i of order) S.F[i].forEach((u, k) => { const w = S.F[i][(k + 1) % S.F[i].length]; S.F.forEach((g, j) => { if (P[j]) return; const q = g.findIndex((x, z) => x === w && g[(z + 1) % g.length] === u); if (q >= 0) C.push([i, k, j, q]); }); });
    const [i, k, j, q] = C[rng.int(0, C.length - 1)], g = S.F[j], A = P[i][(k + 1) % P[i].length], B = P[i][k], ex = unit(sub(B, A)), ey = [-ex[1], ex[0]], O = S.V[g[q]], X = unit(sub(S.V[g[(q + 1) % g.length]], O)), Y = cross(N[j], X);
    P[j] = g.map((v) => { const d = sub(S.V[v], O), x = dot(d, X), y = dot(d, Y); return [A[0] + ex[0] * x + ey[0] * y, A[1] + ex[1] * x + ey[1] * y]; });
    t[j] = i; e[j] = k; own[j] = q; a[j] = Math.acos(Math.max(-1, Math.min(1, dot(N[i], N[j])))); order.push(j);
  }
  return { p: P, t, e, own, a, order };
}
/** squares on paper: a net of the cube when it folds up */
function felter(C) {
  const p = C.map(([x, y]) => [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]]), n = C.length, t = Array(n).fill(-1), e = Array(n).fill(-1), own = Array(n).fill(-1), order = [0], D = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  for (const i of order) D.forEach(([dx, dy], k) => { const j = C.findIndex(([x, y]) => x === C[i][0] + dx && y === C[i][1] + dy); if (j < 0 || order.includes(j)) return; t[j] = i; e[j] = k; own[j] = (k + 2) % 4; order.push(j); });
  return { p, t, e, own, a: t.map((x) => (x < 0 ? 0 : Math.PI / 2)), order };
}
/** folded up: the corners of every face in space */
function fold(net) {
  const n = net.p.length, M = Array(n), rot = (q, o, ax, w) => { const v = sub(q, o), c = Math.cos(w), s = Math.sin(w); return add(o, add(add(mul(v, c), mul(cross(ax, v), s)), mul(ax, dot(ax, v) * (1 - c)))); };
  for (const j of net.order) { const i = net.t[j]; let F = net.p.map((f) => f.map((q) => [...q, 0]))[j]; const chain = []; for (let k = j; net.t[k] >= 0; k = net.t[k]) chain.push(k); for (const k of chain) { const pa = net.p[net.t[k]], A = [...pa[net.e[k]], 0], B = [...pa[(net.e[k] + 1) % pa.length], 0], ax = unit(sub(B, A)); F = F.map((q) => rot(q, A, ax, net.a[k])); } M[j] = F; }
  return M;
}
/** the edges that are cut, in pairs that meet; null when the net does not close */
function pairs(net) {
  const M = fold(net), E = []; net.p.forEach((f, i) => f.forEach((_, k) => { if (net.own[i] === k || net.t.some((x, j) => x === i && net.e[j] === k)) return; E.push([i, k, M[i][k], M[i][(k + 1) % f.length]]); }));
  const near = (a, b) => len(sub(a, b)) < 1e-6, out = [], left = E.slice(); while (left.length) { const a = left.shift(), H = left.filter((b) => near(a[2], b[3]) && near(a[3], b[2])); if (H.length !== 1) return null; left.splice(left.indexOf(H[0]), 1); out.push([a.slice(0, 2), H[0].slice(0, 2)]); }
  const c = M.map((f) => mul(f.reduce(add), 1 / f.length)); if (c.some((x, i) => c.some((y, j) => j > i && near(x, y)))) return null; return out;
}
/** do two convex figures lie over each other? */
const over = (A, B) => ![A, B].some((Q) => Q.some((p, i) => { const q = Q[(i + 1) % Q.length], n = [p[1] - q[1], q[0] - p[0]], a = A.map((x) => dot(x, n)), b = B.map((x) => dot(x, n)), l = len(n); return Math.max(...a) <= Math.min(...b) + 0.6 * l || Math.max(...b) <= Math.min(...a) + 0.6 * l; }));
const ORD = 'ABCDEFGH';
/** the letters go over the paper in reading order */
const breve = (Q) => { const c = Q.map((f) => mul(f.reduce(add), 1 / f.length)), I = c.map((_, i) => i).sort((a, b) => (Math.abs(c[a][1] - c[b][1]) > 30 ? c[a][1] - c[b][1] : c[a][0] - c[b][0])), L = []; I.forEach((i, k) => { L[i] = ORD[k]; }); return L; };
/** the net at its size on paper with tabs; null when it does not fit. o = { w, h: the room, cap: longest unit, tab } */
function tegning(net, o) {
  const PR = pairs(net); if (!PR || net.p.some((a, i) => net.p.some((b, j) => j > i && over(a.map((q) => mul(q, 100)), b.map((q) => mul(q, 100)))))) return null;
  let best = null;
  for (const turn of [0, 1]) {
    const Q0 = net.p.map((f) => f.map(([x, y]) => (turn ? [-y, x] : [x, y]))), all = Q0.flat(), x0 = Math.min(...all.map((q) => q[0])), y0 = Math.min(...all.map((q) => q[1])), w = Math.max(...all.map((q) => q[0])) - x0, h = Math.max(...all.map((q) => q[1])) - y0, d = 25, s = Math.min((o.w - 2 * d - 8) / w, (o.h - 2 * d - 8) / h, o.cap || 1e9);
    if (best && best.s >= s) continue;
    const Q = Q0.map((f) => f.map(([x, y]) => [(x - x0) * s, (y - y0) * s])), area = (f) => f.reduce((q, p, i) => { const r = f[(i + 1) % f.length]; return q + p[0] * r[1] - r[0] * p[1]; }, 0), tabs = []; let good = true;
    for (const pr of PR) {
      const fit = pr.map(([i, k]) => { const f = Q[i], A = f[k], B = f[(k + 1) % f.length], L = len(sub(B, A)), u = unit(sub(B, A)), out = area(f) > 0 ? [u[1], -u[0]] : [-u[1], u[0]], dd = Math.min(d, L * 0.36), q = [A, add(add(A, mul(u, dd * 0.95)), mul(out, dd)), add(add(B, mul(u, -dd * 0.95)), mul(out, dd)), B]; return { i, k, q }; }).filter(({ i, q }) => !Q.some((f, j) => over(f, q)) && !tabs.some((z) => over(z.q, q)));
      if (!fit.length) { good = false; break; } tabs.push(fit[(tabs.length + pr[0][0]) % fit.length]);
    }
    if (good) best = { s, Q, tabs };
  }
  if (!best) return null;
  const P2 = [...best.Q.flat(), ...best.tabs.flatMap((z) => z.q)], x = Math.min(...P2.map((q) => q[0])) - 3, y = Math.min(...P2.map((q) => q[1])) - 3; const mv = (f) => f.map((q) => [Math.round((q[0] - x) * 100) / 100, Math.round((q[1] - y) * 100) / 100]);
  return { s: best.s, Q: best.Q.map(mv), tabs: best.tabs.map((z) => ({ ...z, q: mv(z.q) })), w: Math.ceil(Math.max(...P2.map((q) => q[0])) - x + 3), h: Math.ceil(Math.max(...P2.map((q) => q[1])) - y + 3) };
}
const pts = (f) => f.map((q) => q.join(',')).join(' ');
const PRIK = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
/** printed: tabs, faces, dashed folds, thick cuts; mark(i) = a letter, dots or nothing for face i */
function udfoldning(net, D, mark, meta) {
  const L = (a, b, o) => G.line(a[0], a[1], b[0], b[1], o), FOLD = { w: 1.9, dash: '7 5', cap: 'butt', c: '#4A453E' }, CUT = { w: 3 }; let b = '';
  D.tabs.forEach((z) => { b += `<polygon data-flig="${z.i},${z.k}" points="${pts(z.q)}" fill="#EFEAE0"/>` + L(z.q[0], z.q[1], CUT) + L(z.q[1], z.q[2], CUT) + L(z.q[2], z.q[3], CUT); });
  D.Q.forEach((f, i) => { b += `<polygon data-flade="${i}" points="${pts(f)}" fill="#FFFFFF"/>`; });
  D.Q.forEach((f, i) => f.forEach((q, k) => { const r = f[(k + 1) % f.length], child = net.t.some((x, j) => x === i && net.e[j] === k), own = net.own[i] === k; if (own) return; b += L(q, r, child || D.tabs.some((z) => z.i === i && z.k === k) ? FOLD : CUT); }));
  D.Q.forEach((f, i) => { const c = mul(f.reduce(add), 1 / f.length), m = mark(i), u = Math.min(...f.map((q, k) => len(sub(q, f[(k + 1) % f.length])))) * 0.24; if (typeof m === 'number') PRIK[m].forEach(([x, y]) => { b += G.circ(c[0] + x * u, c[1] + y * u, u * 0.34, { f: T.ink, c: T.ink, w: 1 }); }); else if (m) b += K.tx((m[1] ? Math.min(...f.map((q) => q[0])) + 15 : c[0]).toFixed(1), (m[1] ? Math.min(...f.map((q) => q[1])) + 25 : c[1] + 9).toFixed(1), m.slice(-1), m[1] ? 20 : 26, { f: 'Baloo 2', c: T.teal }); });
  return shows(G.S(D.w, D.h, b), { net: { p: D.Q, t: net.t, e: net.e, own: net.own, a: net.a.map((x) => Math.round(x * 1e9) / 1e9) }, ...meta });
}
/** the eleven nets of the cube */
const TERN = ['0,1 1,1 2,1 3,1 1,0 1,2', '0,1 1,1 2,1 3,1 0,0 0,2', '0,1 1,1 2,1 3,1 0,0 1,2', '0,1 1,1 2,1 3,1 0,0 2,2', '0,1 1,1 2,1 3,1 0,0 3,2', '0,1 1,1 2,1 3,1 1,0 2,2', '0,0 1,0 2,0 2,1 3,1 4,1', '0,1 1,1 2,1 2,0 3,0 1,2', '0,1 1,1 2,1 2,0 3,0 0,2', '0,1 1,1 2,1 2,0 3,0 2,2', '0,2 1,2 1,1 2,1 2,0 3,0'].map((s) => s.split(' ').map((c) => c.split(',').map(Number)));
/** six squares that do not make a cube: two squares would lie on the same side */
const IKKE = ['0,0 1,0 2,0 0,1 1,1 2,1', '0,0 1,0 2,0 3,0 4,0 4,1', '0,0 1,0 2,0 3,0 0,1 1,1', '0,1 1,1 2,1 3,1 1,0 2,0', '0,0 1,0 2,0 3,0 1,1 3,1', '0,0 0,1 0,2 1,2 2,2 2,1', '0,0 1,0 2,0 1,1 1,2 0,2', '0,0 1,0 2,0 3,0 4,0 2,1', '0,0 1,0 0,1 1,1 2,1 2,2', '0,0 1,0 2,0 3,0 0,1 3,1'].map((s) => s.split(' ').map((c) => c.split(',').map(Number)));
const lille = (C, u = 25) => { const w = Math.max(...C.map((c) => c[0])) + 1, h = Math.max(...C.map((c) => c[1])) + 1; return shows(G.S(w * u + 4, h * u + 4, C.map(([x, y]) => G.rect(2 + x * u, 2 + y * u, u, u, { f: '#FFF4D6', c: T.ink, w: 2 })).join('')), { felter: C }); };
/** the face on the other side */
const overfor = (net) => { const M = fold(net), N = M.map((f) => unit(cross(sub(f[1], f[0]), sub(f[2], f[1])))); return N.map((a) => N.findIndex((b) => dot(a, b) < -0.999)); };
const SOL = {
  1: [null, () => kasse(3, 3, 5), null, () => kasse(5, 3, 2), null],
  2: [() => pyramide([[0, 0], [4, 0], [4, 4], [0, 4]], 4), () => prisme([[0, 0], [3, 0], [1.5, 2.598]], 5), () => pyramide([[0, 0], [4, 0], [2, 3.4641]], 3.266), () => prisme([[0, 0], [4, 0], [0, 3]], 5), () => pyramide([[0, 0], [5, 0], [5, 3], [0, 3]], 4)],
};
const NAVNE = { 1: ['terning', 'kasse', 'terning', 'kasse', 'terning'], 2: ['pyramide', 'prisme', 'pyramide', 'prisme', 'pyramide'] };
const TAEL = { 1: [6, 2, 6, 0, 6], 2: [4, 2, 4, 2, 4] };
/** the largest drawing of forty ways to cut the solid open */
function bedst(S, o) { let b = null; for (let i = 0; i < 60; i++) { const net = unfold(S, page().rng), D = tegning(net, o); if (D && (!b || D.s > b.D.s * 1.001)) b = { net, D }; if (b && i > 14 + page().v % 5 * 3) break; } if (!b) throw new Error('da-math-23: no draw of a net'); return b; }
/** a part that keeps its own height; the net below takes the rest of the page */
const fast = (html) => html.replace(/class="dn-s"( style=")?/, (m, q) => (q ? `${m}flex:0 0 auto;` : `${m} style="flex:0 0 auto"`));
const KLIP = 'Klip langs de tykke linjer, fold langs de stiplede linjer, og lim fligene fast.';
const net = {
  mode: 'net', title: 'Klip og fold: fra udfoldning til rumfigur',
  how: {
    1: 'Print på karton eller tykt papir. Barnet svarer på spørgsmålene, før det klipper, og ser efter, når figuren er foldet. Fold alle linjer skarpt, før I limer, så bliver kanterne pæne. De små grå flige skal være inden i figuren.',
    2: 'Print på karton. Tæl flader, kanter og hjørner på den færdige figur, og sæt et lille mærke, hver gang I har talt en kant. Så bliver ingen talt to gange. Sammenlign med det, barnet skrev først.',
    3: 'Print på karton. Barnet tegner prikkerne, før det klipper. På en rigtig terning giver to flader over for hinanden altid 7. De små udfoldninger kan I tegne på ternet papir og klippe ud, hvis barnet er i tvivl.',
  },
  know: { 1: 'En udfoldning er rumfiguren klippet op og lagt fladt. En terning har seks ens kvadrater. En kasse har også seks flader, og de er ens to og to. Den samme figur kan klippes op på mange måder: Terningen har 11 forskellige udfoldninger.', 2: 'En pyramide har en bund, og alle de andre flader er trekanter, der mødes i et punkt. Et prisme har to ens flader over for hinanden, og her er de trekanter. En kant er der, hvor to flader mødes, og et hjørne er der, hvor kanterne mødes.', 3: 'Terningen har 11 forskellige udfoldninger. Seks kvadrater er altså ikke nok: De skal ligge sådan, at ingen af dem kommer til at dække hinanden. Ligger der fire på række, skal der være en på hver side af rækken.' },
  fn(level, v) {
    const i5 = (v - 1) % 5;
    if (level < 3) {
      const S = SOL[level][i5], O = { w: 650, h: level === 1 ? 470 : 480, cap: S ? 1e9 : 152 }, X = S ? bedst(S(), O) : (() => { const n = felter(deal(TERN, 1, 'terning')[0]); return { net: n, D: tegning(n, O) }; })(), nv = NAVNE[level][i5], L3 = level === 1 ? ['terning', 'kasse', 'pyramide'] : ['pyramide', 'prisme', 'terning'];
      const V3 = seat(nv, L3.filter((x) => x !== nv), spot(0, 3, 'navn')), n = X.net.p.length, of = level === 1 ? overfor(X.net) : [], k = ri(0, n - 1), B = breve(X.D.Q);
      const p1 = fast(part('Se på udfoldningen, og svar, før du klipper.', () => col([
        cols([card([lab(0), text('Hvad bliver det?', { fs: 17, st: 'white-space:nowrap' }), choice(V3, nv, { w: 80, gap: 3, fs: 16, fact: { bliver: 1 } })], { h: 50, st: 'padding:5px 6px;gap:7px' }),
          card([lab(1), text(level === 1 ? 'Antal kvadrater:' : 'Antal trekanter:', { fs: 17, st: 'white-space:nowrap' }), fbox(String(TAEL[level][i5]), level === 1 ? { kvadrater: 1 } : { trekanter: 1 })], { h: 50, st: 'padding:5px 6px;gap:7px' })], '2').replace('repeat(2,minmax(0,1fr))', '434px minmax(0,1fr)'),
        level === 1 ? card([lab(2), text(`Hvilken flade kommer til at ligge over for ${B[k]}?`), fbox(B[of[k]], { overfor: B[k] }), text('Fold, og se efter.')], { h: 50, st: 'padding:5px 9px' })
          : card([lab(2), text('Den foldede figur har', { st: 'white-space:nowrap' }), ...[['flader', 0], ['kanter', 1], ['hjørner', 2]].flatMap(([w, q]) => { const c = tael(X.net)[q]; return [fbox(String(c), { tael: q }, { key: `${c} ${w}` }), text(w + (q < 1 ? ',' : q < 2 ? '\u00a0og' : '.'))]; })], { h: 50, st: 'padding:5px 9px;gap:8px' })], 7)));
      const p2 = part(KLIP, () => mid(udfoldning(X.net, X.D, (i) => B[i], { figur: nv }), 'min-height:0'));
      return { html: [p1, p2] };
    }
    const f = felter(deal(TERN, 1, 'terning')[0]), of = overfor(f), D = tegning(f, { w: 650, h: 440, cap: 138 }), A = [1, 2, 3], num = {}; { const R = shuffle([0, 1, 2, 3, 4, 5]); for (const i of R) if (num[i] === undefined) { const x = A.shift(), y = page().rng.int(0, 1) ? x : 7 - x; num[i] = y; num[of[i]] = -(7 - y); } }
    const BR = breve(D.Q), yes = kopio([1, 2, 1, 2, 1]), N3 = shuffle([...deal(TERN, 2, 'smaa').slice(0, yes).map((c) => [c, 1]), ...deal(IKKE, 2, 'ikke').slice(0, 3 - yes).map((c) => [c, 0])]);
    const p1 = part('Kan de seks kvadrater foldes til en terning?', () => cols(N3.map(([c, y], i) => card([lab(i), mid(lille(c, 21), 'flex:1 1 auto'), choice(['ja', 'nej'], y ? 'ja' : 'nej', { stack: true, w: 54, fact: { tern: c } })], { h: 96, st: 'padding:7px 9px;gap:6px' })), 3));
    const F = kopio([
      ['Vælg en, du svarede nej til. Forklar, hvorfor den ikke kan foldes til en terning.', 'for eksempel: To af kvadraterne dækker hinanden, og så mangler der en flade'],
      ['Hvor mange kvadrater kan der højst ligge på en lige række i en udfoldning af en terning? Forklar.', '4; for eksempel: Den femte ville dække den første'],
      ['Kan man lave en hel terning af fem kvadrater? Forklar.', 'nej; for eksempel: En terning har seks flader, så der mangler et låg'],
      ['En terning har 12 kanter. Fem af dem er foldet. Hvor mange kanter skal limes? Forklar.', '7; for eksempel: 12 − 5 = 7'],
      ['Fire kvadrater ligger på række i en udfoldning af en terning. Hvor kan de to sidste ligge?', 'for eksempel: Der skal ligge en på hver side af rækken'],
    ]);
    const p2 = part(F[0], () => lines(1, '', F[1]));
    const p3 = part('To flader over for hinanden har 7 prikker i alt. Tegn de prikker, der mangler. Klip, fold, og lim så terningen.', () => { const L = f.p.map((_, i) => i).filter((i) => num[i] < 0); note(L.map((i) => [BR[i], -num[i]]).sort().map((x) => x.join(': ')).join(', ')); return mid(udfoldning(f, D, (i) => (num[i] > 0 ? num[i] : '.' + BR[i]), { figur: 'terning', prikker: f.p.map((_, i) => num[i]) })); });
    return { html: [p1, p2, p3] };
  },
};
/** faces, edges and corners of the folded figure */
function tael(n) { const E = pairs(n).length + n.p.length - 1, M = fold(n), V = []; M.flat().forEach((q) => { if (!V.some((x) => len(sub(x, q)) < 1e-6)) V.push(q); }); return [n.p.length, E, V.length]; }

/* ------------------------------------------------------------------ G3-475 */
const hm = (m) => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')}`, kl = (m) => 'kl. ' + hm(m);
const TM = (h) => (h === 1 ? 'time' : 'timer'), tid = (m) => { const h = Math.floor(m / 60), r = m % 60; return [h ? `${h} ${TM(h)}` : '', r ? `${r} minutter` : ''].filter(Boolean).join(' og '); };
/** the stops on the way from a to b: the next whole hour, whole hours, the end */
const stop = (a, b) => { const P = [a], n = Math.ceil(a / 60) * 60, m = Math.floor(b / 60) * 60; if (n > a && n < b) P.push(n); if (m > P[P.length - 1] && m < b) P.push(m); P.push(b); return P; };
/** a time line with the jumps drawn; a box on every jump */
function tidslinje(P, w = 610) {
  const x0 = 34, x1 = w - 34, y = 84, n = P.length - 1, tot = P[n] - P[0], min = 168; let W = P.slice(1).map((p, i) => (p - P[i]) / tot * (x1 - x0)); for (let q = 0; q < 6; q++) { const lo = W.map((z) => z <= min + 0.01), rest = (x1 - x0) - lo.filter(Boolean).length * min, s = W.filter((_, i) => !lo[i]).reduce((a, z) => a + z, 0) || 1; W = W.map((z, i) => (lo[i] ? min : z * rest / s)); }
  const X = [x0]; W.forEach((z) => X.push(X[X.length - 1] + z)); let b = G.line(8, y, w - 8, y, { w: 2.6 }), boxes = '';
  P.forEach((p, i) => { b += G.line(X[i], y - 9, X[i], y + 9, { w: 2.6, cap: 'butt' }) + K.tx(X[i].toFixed(1), y + 28, hm(p), 17); page().printed.push(hm(p)); });
  P.slice(1).forEach((p, i) => { const a = X[i] + 3, c = X[i + 1] - 3, d = p - P[i], h = d % 60 === 0, u = h ? TM(d / 60) : 'minutter'; b += `<path d="M${a.toFixed(1)} ${y - 11} Q${((a + c) / 2).toFixed(1)} ${y - 78} ${c.toFixed(1)} ${y - 11}" fill="none" stroke="${T.teal}" stroke-width="2.4"/><path d="M${(c - 11).toFixed(1)} ${y - 15} L${c.toFixed(1)} ${y - 10} L${(c - 3).toFixed(1)} ${y - 23}" fill="none" stroke="${T.teal}" stroke-width="2.4"/>`; boxes += `<span style="position:absolute;left:${((a + c) / 2 - 65).toFixed(0)}px;top:2px;width:130px;display:flex;align-items:center;justify-content:center;gap:5px;font-weight:700;font-size:17px;background:#FFFFFF">${fbox(String(h ? d / 60 : d), { hop: i }, { w: 46, h: 32, key: `fra ${hm(P[i])} til ${hm(p)}: ${h ? d / 60 : d} ${u}` })}<span>${u}</span></span>`; });
  return shows(`<div style="position:relative;width:${w}px">${G.S(w, y + 34, b).replace('data-dn-box ', '')}${boxes}</div>`, { linje: P });
}
const sum = (a, b) => { const d = b - a, h = Math.floor(d / 60), r = d % 60; note(`i alt ${tid(d)}`); return row([text('I alt'), ...(h ? [fbox(String(h), { ialt: 'h' }, { nokey: 1 }), text(TM(h) + (r ? ' og' : ''))] : []), ...(r ? [fbox(String(r), { ialt: 'm' }, { nokey: 1 }), text('minutter')] : [])], 7); };
const linje = (i, a, b) => card(col([row([row([lab(i), text(`Fra ${kl(a)} til ${kl(b)}`)], 6), sum(a, b)], 10, 'justify-content:space-between'), tidslinje(stop(a, b))], 5), { h: 176, st: 'padding:9px 14px' });
/** what happens, between which hours it starts, how long it lasts */
const TING = [['Svømning', 15, 17, 45, 75], ['Fodbold', 16, 17, 60, 90], ['Klaver', 14, 16, 25, 45], ['Teater', 18, 19, 70, 110], ['Film', 15, 18, 80, 120], ['Cykeltur', 10, 14, 40, 110], ['Madlavning', 16, 17, 35, 60], ['Lektier', 14, 16, 20, 45], ['Håndbold', 16, 18, 60, 90], ['Skovtur', 9, 12, 70, 140], ['Klassens tur', 9, 11, 70, 140], ['Brætspil', 14, 16, 35, 75], ['Togtur', 8, 16, 35, 130], ['Dans', 15, 17, 45, 60], ['Kor', 14, 16, 40, 60], ['Fødselsdag', 13, 14, 120, 175]];
const KORT = [
  ['Frikvarteret begynder {a} og slutter {b}. Hvor længe varer det?', 9, 11, 15, 30], ['Bussen kører {a} og er fremme {b}. Hvor længe kører den?', 8, 16, 20, 50], ['{n} sætter boller i ovnen {a} og tager dem ud {b}. Hvor længe bager de?', 13, 17, 15, 25], ['{n} går hjemmefra {a} og er i svømmehallen {b}. Hvor lang tid er {n} undervejs?', 15, 15, 10, 30],
  ['Musiktimen begynder {a} og slutter {b}. Hvor længe varer den?', 8, 12, 45, 45], ['{n} begynder at læse {a} og stopper {b}. Hvor længe læser {n}?', 15, 19, 20, 50], ['Færgen sejler {a} og er i havn {b}. Hvor længe sejler den?', 9, 17, 25, 55], ['{n} går i bad {a} og er færdig {b}. Hvor lang tid tager det?', 18, 19, 10, 20], ['Kampen begynder {a} og slutter {b}. Hvor længe varer den?', 15, 17, 40, 55], ['Klassen spiser frokost fra {a} til {b}. Hvor længe er det?', 11, 11, 20, 30],
];
const SLUT = [
  ['En film begynder {a} og varer {d}. Hvornår slutter den?', 1, 15, 18, 80, 120], ['Et tog kører {a}. Turen tager {d}. Hvornår er toget fremme?', 1, 8, 17, 65, 130], ['En kamp slutter {b}. Den har varet {d}. Hvornår begyndte den?', 0, 15, 17, 65, 90], ['En klasse kommer hjem fra tur {b}. Turen har varet {d}. Hvornår tog klassen af sted?', 0, 9, 11, 110, 170],
  ['En kage skal bages i {d}. Den kommer i ovnen {a}. Hvornår er den færdig?', 1, 13, 17, 65, 80], ['Et teaterstykke slutter {b}. Det har varet {d}. Hvornår begyndte det?', 0, 17, 19, 65, 100], ['En færge sejler {a}. Turen tager {d}. Hvornår er færgen i havn?', 1, 8, 17, 65, 100], ['En fest slutter {b}. Den har varet {d}. Hvornår begyndte den?', 0, 13, 15, 130, 175], ['En håndboldtræning begynder {a} og varer {d}. Hvornår slutter den?', 1, 15, 18, 65, 90], ['En bus kommer frem {b}. Turen har taget {d}. Hvornår kørte bussen?', 0, 8, 16, 65, 115],
];
const tider = (h0, h1, d0, d1, over1) => { const d = ri(Math.ceil(d0 / 5), Math.floor(d1 / 5)) * 5, a = ri(h0 * 12, h1 * 12 + 11) * 5; if (a % 60 === 0 || (a + d) % 60 === 0 || a % 60 === d || (a + d) % 60 === d) return null; const x = Math.floor((a + d) / 60) > Math.floor(a / 60); return over1 === undefined || x === over1 ? [a, a + d] : null; };
const tiden = {
  mode: 'tiden', title: 'Hvor lang tid er der gået?',
  how: {
    1: 'Vis på et ur, hvordan den store viser går fra 14.40 til 15.00 og videre til 15.20. Barnet hopper først op til den hele time og så videre. De to spring lægges sammen til sidst.',
    2: 'Lad barnet tegne sin egen tidslinje til skemaet: et spring op til den hele time og et spring videre. Når minutterne giver 60 eller mere, bliver de til en time.',
    3: 'Når man skal finde det tidspunkt, noget begyndte på, hopper man baglæns på tidslinjen. Tidslinjen er her en skitse: Springene er tegnet lige lange, også når de ikke varer lige længe. Regn først de hele timer og så minutterne. Lad barnet tjekke ved at hoppe den anden vej.',
  },
  know: 'Der er 60 minutter på en time, ikke 100. Derfor kan man ikke bare trække klokkeslættene fra hinanden som almindelige tal: Fra kl. 8.40 til kl. 9.20 er der 40 minutter. På en tidslinje går man i spring til den næste hele time og videre derfra.',
  fn(level) {
    if (level === 1) {
      const A = many(2, () => { const h = ri(8, 18), x = ri(1, 6) * 5, y = ri(1, 6) * 5; return x !== y && x + y < 60 && x + y > 20 ? [h * 60 - x, h * 60 + y] : null; }, ([a, b]) => ['a' + a, 'd' + (b - a)]);
      const p1 = part('Hvor lang tid er der gået? Skriv springene, og læg dem sammen.', () => col(A.map(([a, b], i) => linje(i, a, b)), 8));
      const B = many(3, () => { const h = ri(7, 19), x = ri(1, 7) * 5, d = ri(3, 8) * 5; return x + d < 60 && x !== d ? [h * 60 + x, d] : null; }, ([a, d]) => ['h' + Math.floor(a / 60), 'd' + d]);
      const p2 = part('Hvor mange minutter er der gået? Sæt ring.', () => cols(B.map(([a, d], i) => card(col([row([lab(i), text(`Fra ${kl(a)}\ntil ${kl(a + d)}`)], 8), choice(seat(String(d), shuffle([d - 10, d + 10, d + 5, d - 5].filter((x) => x > 0)).slice(0, 2).map(String), sted(i, 'min')), String(d), { w: 54, gap: 8, why: `${kl(a)} + ${d} minutter = ${kl(a + d)}`, key: `${d} minutter` })], 7), { h: 106 })), 3));
      const p3 = part('Læs, regn, og skriv svaret.', () => col(historie(2, true), 7));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const A = many(2, (i) => { const h = ri(8, 18), x = ri(2, 10) * 5, y = ri(2, 10) * 5; return i === 0 ? (x + y > 60 ? [h * 60 - x, h * 60 + y] : null) : x + y < 60 && x + y > 35 ? [h * 60 - x, h * 60 + y] : null; }, ([a, b]) => ['a' + a, 'd' + (b - a)]);
      if (page().v % 2) A.reverse();
      const p1 = part('Hvor lang tid er der gået? Skriv springene, og læg dem sammen.', () => col(A.map(([a, b], i) => linje(i, a, b)), 8));
      const LA = deal(TING.filter((x) => x[3] < 71 && x[4] > 70), 2, 'lang'), KO = deal(TING.filter((x) => x[3] < 50 && x[4] < 76), 3, 'kort').filter((x) => !LA.includes(x)), IO = [[LA[0], KO[0], LA[1], KO[1]], [KO[0], LA[0], LA[1], KO[1]], [LA[0], KO[0], KO[1], LA[1]], [KO[0], LA[0], KO[1], LA[1]], [LA[0], LA[1], KO[0], KO[1]]], D = IO[(page().v - 1) % 5], Z = many(4, (i) => { const [, h0, h1, d0, d1] = D[i], lang = LA.includes(D[i]), t = tider(h0, h1, d0, lang ? d1 : Math.min(d1, 55), true); return t && (!lang || t[1] - t[0] > 60) && (t[1] - t[0]) % 60 ? t : null; }, ([a, b]) => ['a' + a, 'd' + (b - a)]);
      const p2 = part('Udfyld skemaet. Hvor længe varer det?', () => mid(taulu([['Aktivitet', 'Begynder', 'Slutter', 'Varer'], ...D.map((x, i) => { const [a, b] = Z[i], d = b - a, h = Math.floor(d / 60), r = d % 60; note(`${x[0]}: ${tid(d)}`); return [x[0], kl(a), kl(b), `<div style="display:flex;align-items:center;justify-content:center;gap:5px">${h ? fbox(String(h), { varer: [a, b, 'h'] }, { nokey: 1, h: 32, w: 40 }) + `<span>${TM(h)} og</span>` : ''}${fbox(String(r), { varer: [a, b, 'm'] }, { nokey: 1, h: 32, w: 46 })}<span>minutter</span></div>`]; })], { fs: 17, h: 42, cw: [150, 116, 116, 270] })));
      return { html: [p1, p2] };
    }
    const A = many(1, () => { const h = ri(8, 15), n = ri(1, 3), x = ri(1, 11) * 5, y = ri(1, 11) * 5; return x + y !== 60 ? [h * 60 - x, (h + n) * 60 + y] : null; }, ([a]) => 'a' + a)[0];
    const p1 = part('Her er der gået mere end en time. Skriv springene, og læg dem sammen.', () => linje(0, A[0], A[1]).replace(/<span class="dn-l"[^>]*>a\)<\/span>/, ''));
    const S = deal(SLUT.filter((x) => x[1]), 2, 'slut'), S0 = deal(SLUT.filter((x) => !x[1]), 2, 'start'), Q = page().v % 2 ? [S[0], S0[0], S[1], S0[1]] : [S0[0], S[0], S0[1], S[1]];
    const U = many(4, (i) => { const q = Q[i], t = tider(q[2], q[3], q[4], q[5]); return t && (t[1] - t[0]) % 60 && t[1] < 22 * 60 ? t : null; }, ([a, b]) => ['a' + a, 'd' + (b - a)]);
    const p2 = part('Find klokkeslættet.', () => cols(U.map(([a, b], i) => { const q = Q[i], d = b - a, key = hm(q[1] ? b : a), L = lab(i), q0 = q[0].replace(/ (\S+\?)$/, '\u00a0$1'); return card(col([row([L, text(q0.replace('{a}', kl(a)).replace('{b}', kl(b)).replace('{d}', tid(d)), { w: 268, fs: 17 })], 6, 'align-items:flex-start'), row([text('kl.'), fbox(key, { ur: [q[1] ? a : b, q[1] ? d : -d] }, { w: 78 })], 7, 'padding-left:32px')], 6), { h: 130, st: 'padding:9px 10px' }); }), 2));
    const a = nimi(1).n, F = kopio([
      ['Fra kl. 10.50 til kl. 11.10 er der 60 minutter, for 110 − 50 = 60.', 'nej', 'Der er 60 minutter på en time, ikke 100. Der er 10 minutter til kl. 11.00 og 10 minutter mere, i alt 20 minutter'],
      ['Fra kl. 13.30 til kl. 15.15 er der 1 time og 45 minutter.', 'ja', '30 minutter til kl. 14.00, 1 time til kl. 15.00 og 15 minutter mere'],
      ['Fra kl. 8.45 til kl. 9.15 er der gået 1 time, for 9 kommer lige efter 8.', 'nej', 'Der er 15 minutter til kl. 9.00 og 15 minutter mere. Det er 30 minutter'],
      ['En film på 90 minutter begynder kl. 17.00 og slutter kl. 17.90.', 'nej', '90 minutter er 1 time og 30 minutter, så filmen slutter kl. 18.30. Klokken kan ikke være 17.90'],
      ['Fra kl. 9.55 til kl. 12.05 er der gået mere end 2 timer.', 'ja', '5 minutter til kl. 10.00, 2 timer til kl. 12.00 og 5 minutter mere er 2 timer og 10 minutter'],
    ]);
    const p3 = part(`${a} siger: »${F[0]}« Er det rigtigt? Forklar.`, () => col([choice(['ja', 'nej'], F[1], { w: 90, fact: { siger: F[0] } }), lines(2, '', `for eksempel: ${F[2]}`)], 6));
    return { html: [p1, p2, p3] };
  },
};
function historie(n, cross1) { const D = deal(KORT, n, 'kort'), U = many(n, (i) => tider(D[i][1], D[i][2], D[i][3], D[i][4], i === 0 ? true : undefined), ([a, b]) => ['a' + a, D.length > 1 ? 'd' + (b - a) : 'x']); return D.map((q, i) => { const L = lab(i), [a, b] = U[i], n1 = nimi(i * 2).n; return card([L, text(q[0].replace('{a}', kl(a)).replace('{b}', kl(b)).replace(/\{n\}/g, n1), { w: 418 }), vast(b - a, 'minutter', `${kl(a)} + ${b - a} minutter = ${kl(b)}`, { bare: 1 })], { h: 66, st: 'justify-content:space-between;padding:7px 12px' }); }); }

module.exports = { PAGES: { 'G2-478': net, 'G3-475': tiden }, TERN, IKKE, felter, pairs, fold, unfold };
