/**
 * _da-math-23-program.js: routes and programs of 2. klasse (batch da-math-23, 2026-12-28).
 *   vejen G2-962 · robot G2-167
 * Commands: numbers = « gå n felter frem », 'O' = drej til højre, 'V' = drej til venstre: a quarter turn on the spot. The square
 * of the start is not counted. Every program, model answer and wrong program is run by aja(); the gate runs them again.
 */
'use strict';
const K = require('./_da-math-23-kit.js'), G = require('./_da-math-23-art.js');
const { part, lab, card, cols, col, row, text, box, eq, choice, lines, svg, shows, nimi, ri, pick, shuffle, many, kopio, spot, joo, seat, note, page, esc } = K;
const { kentta, aja, komento, lohko, ohjelma, C } = G, PIN = K.T.ink;
const ohi = (p, w, h) => p.path.every(([c, r]) => c >= 0 && r >= 0 && c < w && r < h);
const eka = (p) => new Set(p.path.map((x) => x.join())).size === p.path.length;
/** a program of n moves with turns between them that stays on the field and never crosses itself */
function arvo(w, h, n, o = {}) {
  return many(1, () => { const st = o.start || [ri(0, w - 1), ri(0, h - 1), pick(['N', 'E', 'S', 'O'])], pr = []; for (let i = 0; i < n; i++) { if (i) pr.push(pick(['O', 'V'])); pr.push(ri(o.lo || 1, o.hi || 4)); } const a = aja(st, pr); return ohi(a, w, h) && eka(a) && (!o.ok || o.ok(pr, a, st)) ? { st, pr, a } : null; }, (x) => x.st.join() + x.pr.join())[0];
}
const muut = (w, h, not, n) => many(n, () => { const x = [ri(0, w - 1), ri(0, h - 1)]; return not.some((y) => y[0] === x[0] && y[1] === x[1]) ? null : x; }, (x) => x.join());
/** the walls matter: both routes with a single turn run into one, and the model is a shortest way round them */
const kulma = (a, b) => [[...Array.from({ length: Math.abs(b[0] - a[0]) + 1 }, (_, i) => [a[0] + Math.sign(b[0] - a[0]) * i, a[1]]), ...Array.from({ length: Math.abs(b[1] - a[1]) + 1 }, (_, i) => [b[0], a[1] + Math.sign(b[1] - a[1]) * i])], [...Array.from({ length: Math.abs(b[1] - a[1]) + 1 }, (_, i) => [a[0], a[1] + Math.sign(b[1] - a[1]) * i]), ...Array.from({ length: Math.abs(b[0] - a[0]) + 1 }, (_, i) => [a[0] + Math.sign(b[0] - a[0]) * i, b[1]])]];
function bfs(W, H, walls, a, b) { const no = new Set(walls.map((x) => x.join())), D = new Map([[`${a[0]},${a[1]}`, 0]]), Q = [[a[0], a[1]]]; while (Q.length) { const [x, y] = Q.shift(), d = D.get(`${x},${y}`); if (x === b[0] && y === b[1]) return d; for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = [x + i, y + j], k = q.join(); if (q[0] < 0 || q[1] < 0 || q[0] >= W || q[1] >= H || no.has(k) || D.has(k)) continue; D.set(k, d + 1); Q.push(q); } } return -1; }
const kierto = (y, en, w, W, H) => kulma(y.st, en).every((L) => L.some((p) => w.some((q) => q.join() === p.join()))) && bfs(W, H, w, y.st, en) === y.a.path.length - 1;

/* ------------------------------------------------------------------ G2-962 */
const STED = [['skole', 'skolen', '#F6D9A8'], ['bibliotek', 'biblioteket', '#CFE3EA'], ['bager', 'bageren', '#D9EBCB'], ['museum', 'museet', '#D6DBF3'], ['legeplads', 'legepladsen', '#CDE8D2'], ['park', 'parken', '#F3D0CB']];
const pil = (x, y, k, d) => `<g transform="translate(${x} ${y}) rotate(${{ N: 0, E: 90, S: 180, O: 270 }[d]})"><path d="M0 ${-k} L${k * 0.8} ${k * 0.8} L0 ${k * 0.35} L${-k * 0.8} ${k * 0.8} Z" fill="${C.red}" stroke="${PIN}" stroke-width="1.8" stroke-linejoin="round"/></g>`;
/** a map of squares: places are coloured squares with their names, the walker an arrow that shows where he looks */
function kort(w, h, s, o) {
  const sw = o.sw || s; let b = ''; const X = (c) => 2 + (c + 0.5) * sw, Y = (r) => 2 + (r + 0.5) * s;
  for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) b += G.rect(2 + c * sw, 2 + r * s, sw, s, { c: '#B9B1A4', w: 1.3 });
  for (const [c, r, i] of o.paikat) b += G.rect(4.5 + c * sw, 5 + r * s, sw - 5, s - 6, { f: STED[i][2], c: '#8A857D', w: 1.4, r: 5 }) + G.txt(X(c), Y(r) + 0.5, STED[i][0], STED[i][0].length > 8 ? 10.8 : 11.5);
  if (o.reitti) { const p = o.reitti.map((q) => q.slice()), [e, d] = [p[p.length - 1], p[p.length - 2]]; if (o.paikat.some((q) => q[0] === e[0] && q[1] === e[1])) p[p.length - 1] = [(e[0] + d[0]) / 2, (e[1] + d[1]) / 2]; b += `<polyline points="${p.map(([c, r]) => `${X(c)},${Y(r)}`).join(' ')}" fill="none" stroke="${C.red}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 8"/>`; }
  const [c, r, d] = o.mig; b += pil(X(c), Y(r), s * 0.3, d);
  return shows(svg(w * sw + 4, h * s + 4, b, { attr: ' data-lcs-prim="sk-art"' }), { kartta: [w, h], minä: o.mig, paikat: o.paikat.map((p) => [p[0], p[1], STED[p[2]][0]]), reitti: o.reitti || null });
}
/** a small town: one long street with side roads on both sides, each to a place; side 'l'/'r' as the map shows it, from the top */
function by(S, d) {
  const w = 640, h = 206, mx = 320, b0 = '#D9D3C7'; let b = G.rect(2, 2, w - 4, h - 4, { f: '#EEF4E6', c: '#8A857D', w: 1.4, r: 8 }), y = (i) => 26 + i * 30;
  const road = (x1, y1, x2, y2) => G.line(x1, y1, x2, y2, { c: b0, w: 19, cap: 'butt' });
  b += road(mx, 6, mx, h - 6); S.forEach(([side, i], k) => { b += side === 'l' ? road(mx, y(k), 118, y(k)) : road(mx, y(k), w - 118, y(k)); });
  S.forEach(([side, i], k) => { const x = side === 'l' ? 18 : w - 118; b += G.rect(x, y(k) - 13.5, 100, 27, { f: STED[i][2], c: '#8A857D', w: 1.4, r: 6 }) + G.txt(x + 50, y(k) + 0.5, STED[i][0], 16); });
  b += pil(mx, d === 'N' ? h - 16 : 17, 12, d);
  return shows(svg(w, h, b, { attr: ' data-lcs-prim="sk-art"' }), { by: S.map(([s, i]) => [s, STED[i][0]]), mig: d });
}
const ORD = ['første', 'anden', 'tredje'];
/** where the place k lies for the walker: [højre|venstre, number] */
const vejtil = (S, d, k) => { const side = S[k][0], L = S.map((q, i) => [q[0], i]).filter((q) => q[0] === side).map((q) => q[1]); if (d === 'N') L.reverse(); return [(side === 'r') === (d === 'N') ? 'højre' : 'venstre', L.indexOf(k)]; };
const gaa = (p) => (p === 'O' ? 'Drej til højre.' : p === 'V' ? 'Drej til venstre.' : `Gå ${p} ${p === 1 ? 'felt' : 'felter'} ligeud.`);
const vejen = {
  mode: 'vejen', title: 'Vejen på kortet: gå den, og forklar den',
  how: {
    1: 'Barnet flytter en finger på kortet. Er det svært med retningen, så drej papiret, så pilen peger væk fra barnet. Man tæller ikke det felt med, hvor man begynder.',
    2: 'Stå i den samme retning som pilen, og prøv at dreje. Højre og venstre afhænger af, hvilken vej man kigger.',
    3: 'Barnet tæller kun de veje, der går ud til den rigtige side. En anden vejbeskrivelse kan også være rigtig, hvis man kommer frem.',
  },
  know: 'Den røde pil viser, hvor du står, og hvilken vej du kigger. Når du drejer, bliver du på det samme sted.',
  fn(level) {
    if (level === 1) {
      const M = many(2, (i) => arvo(5, 5, i ? 3 : 2, { hi: 4 }), (z) => z.st.join() + z.pr.join());
      const p1 = part('Følg vejen. Hvor kommer du hen? Sæt ring.', () => cols(M.map((z, i) => { const e = z.a.path[z.a.path.length - 1], P = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 3), oth = muut(5, 5, z.a.path, 2), L = [[...e, P[0]], [...oth[0], P[1]], [...oth[1], P[2]]], O = seat(STED[P[0]][0], [STED[P[1]][0], STED[P[2]][0]], spot(i, 3, 'm')); return card(col([row([lab(i), col(z.pr.map((p, j) => text(`${j + 1}. ${gaa(p)}`, { fs: 16 })), 1, 'min-height:112px')], 8, 'align-items:flex-start'), kort(5, 5, 46, { sw: 61, paikat: L, mig: z.st }), choice(O, STED[P[0]][0], { gap: 6, fs: 16, w: 94, fact: { aja: [z.st, z.pr], perilla: L.map((x) => [x[0], x[1], STED[x[2]][0]]) } })], 7), { st: 'padding:9px 9px' }); }), 2));
      const T = kopio([['O', 'V', 'O'], ['V', 'O', 'V'], ['O', 'O', 'V'], ['V', 'V', 'O'], ['O', 'V', 'V']]), R = kopio(['NES', 'NES', 'ONE', 'NOS', 'ESO']).split('');
      const p2 = part('Hvilken vej drejer personen? Sæt ring.', () => cols(T.map((t, i) => { const d = R[i], a = aja([1, 1, d], [1, t, 1]), sx = Math.min(...a.path.map((q) => q[0])), sy = Math.min(...a.path.map((q) => q[1])), st = [1 - sx, 1 - sy, d]; return card([lab(i), kort(2, 2, 37, { paikat: [], mig: st, reitti: a.path.map(([c, r]) => [c - sx, r - sy]) }), choice(['til højre', 'til venstre'], t === 'O' ? 'til højre' : 'til venstre', { stack: 1, w: 96, fs: 15, fact: { kaannos: [d, a.path] } })], { st: 'padding:8px 4px;gap:4px' }); }), 3));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const len = (z) => z.a.path.length - 1, tav = spot(0, 3, 'pit'), M = many(1, () => { const p = [0, 1].map((i) => arvo(6, 5, i ? 3 : 2, { hi: 5, lo: 2, ok: (pr) => !i || pr[4] === kopio([2, 3, 2, 3, 2]) })), d = len(p[0]) - len(p[1]); return (tav === 0 ? d > 0 : tav === 1 ? d < 0 : d === 0) ? p : null; }, () => 'm')[0];
      const mk = (z, i) => { const e = z.a.path[z.a.path.length - 1], P = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 4), oth = muut(6, 5, z.a.path, 3); page().printed.push(STED[P[0]][0]); return card([kort(6, 5, 47, { sw: 61, paikat: [[...e, P[0]], ...oth.map((x, k) => [...x, P[k + 1]])], mig: z.st, reitti: z.a.path }), col([row([lab(i), text(`Vejen til ${STED[P[0]][1]}`)], 6), shows(col(z.pr.map((p, j) => (p === 'O' || p === 'V' ? row([text(`${j + 1}. Drej`, { w: 56, fs: 16, st: 'white-space:nowrap' }), choice(['til højre', 'til venstre'], p === 'O' ? 'til højre' : 'til venstre', { gap: 4, w: 96, fs: 15, fact: { askel: [z.st, z.pr, j] } })], 4) : row([text(`${j + 1}. Gå`, { w: 42, fs: 16 }), eq(`[${p}]`, { plain: 1, w: 42, h: 32, key: `${p} felter`, why: `${p} = ${p}` }), text('felter ligeud.', { fs: 16 })], 5))), 5), { reittiohje: [z.st, z.pr] })], 7)], { st: 'padding:9px 9px;gap:12px;align-items:flex-start' }); };
      const p1 = part('Se på den prikkede vej. Skriv det, der mangler, og sæt ring.', () => col(M.map(mk), 9));
      const n = M.map(len), p2 = part('Hvilken vej er længst? Tæl felterne.', () => card([lab(0), eq(`[${n[0]}] felter`, { plain: 1, w: 46, key: `${n[0]} felter`, why: `${M[0].pr.filter((x) => +x).join(' + ')} = ${n[0]}` }), '<span style="width:14px"></span>', lab(1), eq(`[${n[1]}] felter`, { plain: 1, w: 46, key: `${n[1]} felter`, why: `${M[1].pr.filter((x) => +x).join(' + ')} = ${n[1]}` }), '<span style="width:14px"></span>', text('Længst:'), choice(['a', 'b', 'lige lange'], n[0] > n[1] ? 'a' : n[1] > n[0] ? 'b' : 'lige lange', { gap: 5, fs: 16, fact: { pidempi: n } })], { h: 58, st: 'padding:8px 9px;gap:8px' }));
      return { html: [p1, p2] };
    }
    const d = kopio(['N', 'S', 'N', 'S', 'N']), sides = kopio(['lrlrrl', 'rlrllr', 'llrrlr', 'rrllrl', 'lrrllr']).split(''), P = shuffle([0, 1, 2, 3, 4, 5]), S = sides.map((s, i) => [s, P[i]]), T = shuffle([0, 1, 2, 3, 4, 5]), n = nimi(0);
    const ask = many(3, () => ri(0, 5), (k) => [k, vejtil(S, d, k).join()]), nxt = [0, 1, 2, 3, 4, 5].filter((k) => !ask.includes(k));
    const p1 = part('Du står ved den røde pil. Hvor kommer du hen? Skriv stedet.', () => col([card(by(S, d), { st: 'padding:8px 8px;justify-content:center' }), ...ask.map((k, i) => { const [s, m] = vejtil(S, d, k), w = STED[S[k][1]]; return card([lab(i), text(`Gå ligeud. Tag den ${ORD[m]} vej til ${s}.`, { w: 340 }), text('til'), box(w[1], { w: 150, h: 34, why: `${w[1]} = ${w[1]}` }).replace('data-dn-key=', `${K.fact({ vejtil: [s, m] })} data-dn-key=`), (note(w[1]), '')], { h: 40, st: 'padding:2px 10px' }); })], 6));
    const g = shuffle(nxt)[0], [gs, gm] = vejtil(S, d, g), p2 = part(`${n.n} står ved den røde pil og vil til ${STED[S[g][1]][1]}. Skriv, hvordan man går.`, () => shows(lines(2, '', `Gå ligeud. Tag den ${ORD[gm]} vej til ${gs}.`), { fortaeld: [g, gs, gm] }));
    // from one place back to the long street and on to another: two turns
    const [a, b] = many(1, () => { const x = ri(0, 5), y = ri(0, 5); return x !== y && x !== g ? [x, y] : null; }, () => 'ab')[0], up = b < a, t1 = (S[a][0] === 'l') === up ? 'til venstre' : 'til højre', t2 = (S[b][0] === 'r') === up ? 'til højre' : 'til venstre';
    const p3 = part(`Gå fra ${STED[S[a][1]][1]} til ${STED[S[b][1]][1]}. Hvilken vej drejer man? Sæt ring.`, () => cols([['Først ud på den lange vej:', t1, 1], [`Så mod ${STED[S[b][1]][1]}:`, t2, 2]].map(([t, r, q], i) => card(col([row([lab(i), text(t)], 6), choice(['til højre', 'til venstre'], r, { w: 108, fact: { drej: [a, b, q] } })], 6), { st: 'padding:8px 10px' })), 2));
    const M3 = [['To venner står over for hinanden. Hvorfor er den enes højre den andens venstre? Forklar.', 'de kigger hver sin vej, så højre og venstre er på hver sin side'], [`${n.n} går den samme vej tilbage. Hvad sker der med højre og venstre? Forklar.`, 'man møder svingene i omvendt rækkefølge, og højre bliver til venstre'], ['Hvorfor skal man vide, hvilken vej man kigger, når man begynder? Forklar.', 'man kommer et andet sted hen, hvis man kigger en anden vej, når man drejer'], [`${n.n} drejer til højre to gange. Hvilken vej kigger ${n.n} så? Forklar.`, 'den modsatte vej: to kvarte drejninger er en halv omgang'], ['Kan man gå to forskellige veje til det samme sted? Forklar.', 'ja, man kan for eksempel dreje før eller senere og alligevel komme frem']][page().v % 5], p4 = part(M3[0], () => lines(1, '', M3[1]));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G2-167 */
const nk = (w, h, s, o) => shows(kentta(w, h, s, o), {});
/** a program in blocks with one block empty */
const aukko = (pr, k, o = {}) => { pr.forEach((p, i) => i !== k && page().printed.push(komento(p))); return `<div data-dn-box style="display:flex;flex-direction:column;gap:3px;flex-shrink:0">${pr.map((p, i) => (i === k ? lohko('<span style="height:20px"></span>', { ...o, f: '#FFFFFF' }).replace('border:2px solid', 'border:2px dashed') : lohko(esc(komento(p)), o))).join('')}</div>`; };
/** empty blocks for the child's own program; the model runs in the gate */
const omat = (n, z, target, walls = [], o = {}) => { note(`for eksempel: ${z.pr.map(komento).join(', ')}`); return shows(`<div style="display:flex;flex-direction:column;gap:4px">${Array.from({ length: n }, (_, i) => `<div style="display:flex;align-items:center;gap:6px"><span style="width:20px;font-weight:800;font-size:15px">${i + 1}.</span><span style="box-sizing:border-box;width:${o.w || 190}px;height:${o.h || 31}px;border:2px solid #2C5A99;border-radius:9px;background:#fff"></span></div>`).join('')}</div>`, { kirjoita: [z.st, target, z.pr], esteet: walls, koko: o.koko, rivit: n }); };
const TING = ['toys/ball', 'toys/teddy_bear', 'fruits/apple', 'classroom/book', 'toys/kite'], TN = { 'toys/ball': 'bolden', 'toys/teddy_bear': 'bamsen', 'fruits/apple': 'æblet', 'classroom/book': 'bogen', 'toys/kite': 'dragen' };
/** only the command at place j can be the wrong one, and only one command mends it: every other single change is tried (another
 *  number, a turn for a number, a number for a turn, the command struck out) and none on the field brings the robot to e */
function single(st, bad, e, j) { let n = 0; for (let i = 0; i < bad.length; i++) for (const x of [1, 2, 3, 4, 5, 6, 'O', 'V', null]) { if (x === bad[i]) continue; const q = bad.slice(); if (x === null) q.splice(i, 1); else q[i] = x; const a = aja(st, q); if (ohi(a, 6, 5) && a.path[a.path.length - 1].join() === e.join()) { if (i !== j) return false; n++; } } return n === 1; }
const forkert = (p) => (p === 'O' ? 'V' : p === 'V' ? 'O' : p === 1 ? 2 : p + pick([-1, 1]));
const robot = {
  mode: 'robot', title: 'Skriv en rute til robotten',
  how: {
    1: 'Leg robot: Den ene siger en kommando, den anden gør det på gulvet. Man gør kun en ting for hver kommando.',
    2: 'Der er tit flere rigtige programmer. Tjek ved at køre programmet: Fingeren er robotten og gør præcis det, der står.',
    3: 'Man finder fejlen ved at køre en kommando ad gangen. Spørg efter hver: Hvor er robotten nu, og hvilken vej kigger den?',
  },
  know: 'Et program er en liste med kommandoer, som robotten følger i rækkefølge. Når robotten drejer, bliver den på sit felt. Man tæller ikke startfeltet med.',
  fn(level) {
    if (level === 1) {
      const M = many(2, (i) => arvo(6, 5, i ? 3 : 2, { hi: 4 }), (z) => z.st.join() + z.pr.join());
      const p1 = part('Kør programmet. Hvor stopper robotten? Sæt ring om bogstavet.', () => cols(M.map((z, i) => { const e = z.a.path[z.a.path.length - 1], at = kopio([[0, 1], [2, 0], [1, 2], [0, 2], [2, 1]])[i], oth = muut(6, 5, z.a.path, 2), L = seat(e, oth, at).map((x, k) => [x[0], x[1], 'ABC'[k]]); return card(col([row([lab(i), ohjelma(z.pr, { w: 190, h: 26, fs: 15, num: 1 })], 6, 'align-items:flex-start;height:146px'), nk(6, 5, 50, { robot: z.st, letters: L }), choice(['A', 'B', 'C'], 'ABC'[at], { w: 52, fact: { aja: [z.st, z.pr], kirjaimet: L } })], 8), { st: 'padding:9px 9px' }); }), 2));
      const z = arvo(6, 4, 2, { hi: 4, lo: 2 }), k = page().v % 3, p = z.pr[k], sd = spot(0, 3, 'cmd'), O = seat(komento(p), p === 'O' || p === 'V' ? [komento(p === 'O' ? 'V' : 'O'), komento(ri(1, 4))] : shuffle([1, 2, 3, 4].filter((x) => x !== p)).slice(0, 2).map(komento), sd), t = pick(TING), e = z.a.path[z.a.path.length - 1];
      const p2 = part(`Robotten skal hente ${TN[t]}. Hvilken kommando mangler? Sæt ring.`, () => card([nk(6, 4, 42, { robot: z.st, pics: [[...e, t]] }), aukko(z.pr, k, { w: 164, fs: 15 }), choice(O, komento(p), { stack: 1, w: 160, fs: 16, fact: { puuttuu: [z.st, z.pr, k, e] } })], { st: 'padding:9px 10px;justify-content:space-between' }));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const M = many(2, (i) => arvo(6, 5, i ? 3 : 2, { hi: 4, lo: i ? 1 : 2, ok: (pr, a, st) => { const e = a.path[a.path.length - 1]; return Math.abs(e[0] - st[0]) + Math.abs(e[1] - st[1]) > 2; } }), (z) => z.st.join() + z.pr.join()), T4 = shuffle(TING);
      const p1 = part('Skriv et program, så robotten kommer hen til tingen.', () => cols(M.map((z, i) => { const e = z.a.path[z.a.path.length - 1]; return card(col([row([lab(i), text(`Robotten henter ${TN[T4[i]]}.`)], 6), nk(6, 5, 49, { robot: z.st, pics: [[...e, T4[i]]] }), omat(5, z, e, [], { w: 262, h: 28, koko: [6, 5] })], 9), { st: 'padding:10px 10px' }); }), 2));
      const z = arvo(6, 4, 3, { hi: 3 }), p2 = part('Kør programmet. Tegn robottens rute, og sæt kryds, hvor den stopper.', () => { const e = z.a.path[z.a.path.length - 1]; note(`robotten stopper i kolonne ${e[0] + 1} fra venstre og række ${e[1] + 1} fra oven`); return card([ohjelma(z.pr, { w: 208, h: 28, num: 1 }), shows(kentta(6, 4, 44, { robot: z.st }), { ajo: [z.st, z.pr] })], { st: 'padding:9px 12px;gap:40px' }); });
      return { html: [p1, p2] };
    }
    const j0 = kopio([3, 2, 1, 3, 2]), t = pick(TING), [z, e, k, bad] = many(1, () => { const z0 = arvo(6, 5, 3, { hi: 4, ok: (pr, a) => a.path.length > 5 }), e0 = z0.a.path[z0.a.path.length - 1], q = z0.pr.slice(); q[j0] = forkert(q[j0]); const a = aja(z0.st, q); return ohi(a, 6, 5) && a.path[a.path.length - 1].join() !== e0.join() && single(z0.st, q, e0, j0) ? [z0, e0, j0, q] : null; }, () => 'k')[0];
    const p1 = part(`Robotten skulle hente ${TN[t]}, men en kommando er forkert. Find fejlen.`, () => card([ohjelma(bad, { w: 196, num: 1 }), nk(6, 5, 42, { robot: z.st, pics: [[...e, t]] }), col([text('Fejlen er i kommando nummer', { w: 160 }), box(String(k + 1), { w: 48, why: `${k} + 1 = ${k + 1}` }), (note(`kommando ${k + 1} er forkert`), ''), text('Skriv den rigtigt:', { w: 160 }), shows(`<span style="display:block;box-sizing:border-box;width:160px;height:36px;border:2px solid #2C5A99;border-radius:9px;background:#fff"></span>`, { korjaa: [z.st, bad, k, z.pr[k], e] }), (note(komento(z.pr[k])), '')], 6)], { st: 'padding:10px 12px;justify-content:space-between' }));
    const Wl = many(1, () => { const y = arvo(7, 5, 3, { hi: 4, ok: (pr, a) => a.path.length > 5 }), en = y.a.path[y.a.path.length - 1], w = muut(7, 5, y.a.path, 4); return kierto(y, en, w, 7, 5) ? { y, en, w } : null; }, () => 'w')[0], u = pick(TING.filter((x) => x !== t));
    const p2 = part(`Skriv et program, så robotten henter ${TN[u]}. Den må ikke køre over de grå felter.`, () => card([nk(7, 5, 47, { robot: Wl.y.st, pics: [[...Wl.en, u]], walls: Wl.w }), omat(6, Wl.y, Wl.en, Wl.w, { w: 220, h: 32, koko: [7, 5] })], { st: 'padding:10px 12px;justify-content:space-between' }));
    const n = nimi(0), V = [['Det er lige meget, hvilken rækkefølge kommandoerne står i.', 'nej', 'nej: hvis man bytter om på dem, kommer robotten som regel et andet sted hen'], ['Robotten kan komme til det samme felt med to forskellige programmer.', 'ja', 'ja: der kan være flere ruter til det samme felt'], ['Når robotten drejer, kører den også et felt frem.', 'nej', 'nej: den drejer på stedet og kører først frem ved en gå-kommando'], ['Robotten følger kommandoerne i den rækkefølge, de står i.', 'ja', 'ja: programmet køres oppefra og ned, en kommando ad gangen'], ['Hvis robotten drejer til højre fire gange, kigger den samme vej som før.', 'ja', 'ja: fire kvarte drejninger er en hel omgang']][page().v % 5], p3 = part(`${n.n} siger: »${V[0]}« Er det rigtigt? Forklar.`, () => col([choice(['ja', 'nej'], V[1], { w: 88, fact: { vaite: V[0] } }), lines(2, '', V[2])], 6));
    return { html: [p1, p2, p3] };
  },
};
module.exports = { PAGES: { 'G2-962': vejen, 'G2-167': robot }, bfs, single, ohi, vejtil, STED };
