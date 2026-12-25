/**
 * _fi-math-2-ohjelma.js: routes and programs (batch fi-math-2, 2026-12-24).
 *   reitti G2-962 · robotti G2-167 (2. luokka)      ruudukko G3-210 · toisto G3-197 (3. luokka)
 * Commands: numbers = « liiku n ruutua », 'O' = käänny oikealle, 'V' = käänny vasemmalle: a quarter turn on the spot. The square
 * of the start is not counted. Every program, model answer and wrong program is run by aja(); the gate runs them again.
 */
'use strict';
const K = require('./_fi-math-2-kit.js'), G = require('./_fi-math-2-art.js');
const { part, lab, card, cols, col, row, text, box, eq, choice, lines, svg, shows, nimi, ri, pick, shuffle, many, kopio, spot, seat, note, page, esc } = K;
const { kentta, aja, komento, lohko, ohjelma, toista, A, C } = G, PIN = K.T.ink;
const KAANNOS = 'Käännös on aina neljänneskierros paikallaan: robotti ei siirry kääntyessään. Lähtöruutua ei lasketa.';
const ohi = (p, w, h) => p.path.every(([c, r]) => c >= 0 && r >= 0 && c < w && r < h);
const eka = (p) => new Set(p.path.map((x) => x.join())).size === p.path.length;
/** a program of n moves with turns between them that stays on the field, never crosses itself and never hits a wall */
function arvo(w, h, n, o = {}) {
  return many(1, () => { const st = o.start || [ri(0, w - 1), ri(0, h - 1), pick(['N', 'E', 'S', 'O'])], pr = []; for (let i = 0; i < n; i++) { if (i) pr.push(pick(['O', 'V'])); pr.push(ri(o.lo || 1, o.hi || 4)); } const a = aja(st, pr); return ohi(a, w, h) && eka(a) && !(o.walls || []).some((x) => a.path.some((y) => y.join() === x.join())) && (!o.ok || o.ok(pr, a, st)) ? { st, pr, a } : null; }, (x) => x.st.join() + x.pr.join())[0];
}
const muut = (w, h, not, n) => many(n, () => { const x = [ri(0, w - 1), ri(0, h - 1)]; return not.some((y) => y[0] === x[0] && y[1] === x[1]) ? null : x; }, (x) => x.join());
/** the walls matter: both routes with a single turn run into one, and the model is a shortest way round them */
const kulma = (a, b) => [[...Array.from({ length: Math.abs(b[0] - a[0]) + 1 }, (_, i) => [a[0] + Math.sign(b[0] - a[0]) * i, a[1]]), ...Array.from({ length: Math.abs(b[1] - a[1]) + 1 }, (_, i) => [b[0], a[1] + Math.sign(b[1] - a[1]) * i])], [...Array.from({ length: Math.abs(b[1] - a[1]) + 1 }, (_, i) => [a[0], a[1] + Math.sign(b[1] - a[1]) * i]), ...Array.from({ length: Math.abs(b[0] - a[0]) + 1 }, (_, i) => [a[0] + Math.sign(b[0] - a[0]) * i, b[1]])]];
const kierto = (y, en, w, W, H) => kulma(y.st, en).every((L) => L.some((p) => w.some((q) => q.join() === p.join()))) && bfs(W, H, w, y.st, en) === y.a.path.length - 1;
const sanat = (pr) => pr.map(komento).join(', ');
const lkm = (pr) => pr.length;

/* ------------------------------------------------------------------ G2-962 */
const PAIKAT = [['koulu', 'koululle', 'koululta', '#F6D9A8'], ['kirjasto', 'kirjastolle', 'kirjastolta', '#CFE3EA'], ['kauppa', 'kaupalle', 'kaupalta', '#D9EBCB'], ['uimahalli', 'uimahallille', 'uimahallilta', '#D6DBF3'], ['puisto', 'puistoon', 'puistosta', '#CDE8D2'], ['koti', 'kotiin', 'kotoa', '#F3D0CB']];
/** a map of squares: places are coloured squares with their names, the walker an arrow that shows where he looks */
function kartta(w, h, s, o) {
  const sw = o.sw || s; let b = ''; const X = (c) => 2 + (c + 0.5) * sw, Y = (r) => 2 + (r + 0.5) * s;
  for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) b += G.rect(2 + c * sw, 2 + r * s, sw, s, { c: '#B9B1A4', w: 1.3 });
  for (const [c, r, i] of o.paikat) b += G.rect(4.5 + c * sw, 5 + r * s, sw - 5, s - 6, { f: PAIKAT[i][3], c: '#8A857D', w: 1.4, r: 5 }) + G.txt(X(c), Y(r) + 0.5, PAIKAT[i][0], 12);
  if (o.reitti) { const p = o.reitti.map((q) => q.slice()), [e, d] = [p[p.length - 1], p[p.length - 2]]; if (o.paikat.some((q) => q[0] === e[0] && q[1] === e[1])) p[p.length - 1] = [(e[0] + d[0]) / 2, (e[1] + d[1]) / 2]; b += `<polyline points="${p.map(([c, r]) => `${X(c)},${Y(r)}`).join(' ')}" fill="none" stroke="${C.red}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 8"/>`; }
  const [c, r, d] = o.minä, k = s * 0.3, R = { N: 0, E: 90, S: 180, O: 270 }[d]; b += `<g transform="translate(${X(c)} ${Y(r)}) rotate(${R})"><path d="M0 ${-k} L${k * 0.8} ${k * 0.8} L0 ${k * 0.35} L${-k * 0.8} ${k * 0.8} Z" fill="${C.red}" stroke="${PIN}" stroke-width="1.8" stroke-linejoin="round"/></g>`;
  return shows(svg(w * sw + 4, h * s + 4, b, { attr: ' data-lcs-prim="sk-art"' }), { kartta: [w, h], minä: o.minä, paikat: o.paikat.map((p) => [p[0], p[1], PAIKAT[p[2]][0]]), reitti: o.reitti || null });
}
const kulje = (p) => (p === 'O' ? 'Käänny oikealle.' : p === 'V' ? 'Käänny vasemmalle.' : `Kulje ${p} ${p === 1 ? 'ruutu' : 'ruutua'} eteenpäin.`);
const reitti = {
  mode: 'reitti', title: 'Reitti kartalla: kulje ja kerro',
  how: {
    1: 'Lapsi liikuttaa sormea ohjeen mukaan. Jos suunta on hankala, käännä paperi niin, että nuoli osoittaa lapsesta poispäin. Lähtöruutua ei lasketa.',
    2: 'Seisokaa samaan suuntaan kuin nuoli ja kokeilkaa käännökset. Oikea ja vasen riippuvat siitä, mihin päin kulkija katsoo.',
    3: 'Toinen oikea reitti kelpaa, kunhan ohjeella pääsee perille. Kokeilkaa ohjetta: pari kulkee sen mukaan kartalla.',
  },
  know: 'Punainen nuoli näyttää, missä kulkija on ja mihin suuntaan hän katsoo. Kääntyessä kulkija pysyy samassa ruudussa.',
  fn(level) {
    if (level === 1) {
      const M = many(2, (i) => { return arvo(5, 5, i ? 3 : 2, { hi: 4 }); }, (z) => z.st.join() + z.pr.join());
      const p1 = part('Kulje ohjeen mukaan. Mihin tulet? Ympyröi.', () => cols(M.map((z, i) => { const e = z.a.path[z.a.path.length - 1], P = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 3), oth = muut(5, 5, z.a.path, 2), L = [[...e, P[0]], [...oth[0], P[1]], [...oth[1], P[2]]], O = seat(PAIKAT[P[0]][0], [PAIKAT[P[1]][0], PAIKAT[P[2]][0]], spot(i, 3, 'm')); return card(col([row([lab(i), text('Ohje')], 6), col(z.pr.map((p, j) => text(`${j + 1}. ${kulje(p)}`, { fs: 16 })), 1, 'height:112px'), kartta(5, 5, 46, { sw: 60, paikat: L, minä: z.st }), choice(O, PAIKAT[P[0]][0], { gap: 6, fs: 16, w: 94, fact: { aja: [z.st, z.pr], perilla: L.map((x) => [x[0], x[1], PAIKAT[x[2]][0]]) } })], 7), { st: 'padding:9px 9px' }); }), 2));
      const D = many(3, () => [pick(['N', 'E', 'S', 'O']), pick(['O', 'V'])], (x) => x.join());
      const p2 = part('Kumpaan suuntaan kulkija kääntyy? Ympyröi.', () => cols(D.map(([d, t], i) => { const a = aja([1, 1, d], [1, t, 1]), sx = Math.min(...a.path.map((q) => q[0])), sy = Math.min(...a.path.map((q) => q[1])); const st = [1 - sx, 1 - sy, d]; return card([lab(i), kartta(2, 2, 37, { paikat: [], minä: st, reitti: a.path.map(([c, r]) => [c - sx, r - sy]) }), choice(['oikealle', 'vasemmalle'], t === 'O' ? 'oikealle' : 'vasemmalle', { stack: 1, w: 92, fs: 14, fact: { kaannos: [d, a.path] } })], { st: 'padding:8px 4px;gap:4px' }); }), 3));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const len = (z) => z.a.path.length - 1, tav = spot(0, 3, 'pit'), M = many(1, () => { const p = [0, 1].map((i) => arvo(6, 5, i ? 3 : 2, { hi: 5, lo: 2 })), d = len(p[0]) - len(p[1]); return (tav === 0 ? d > 0 : tav === 1 ? d < 0 : d === 0) ? p : null; }, () => 'm')[0];
      const mk = (z, i) => { const e = z.a.path[z.a.path.length - 1], P = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 4), oth = muut(6, 5, z.a.path, 3); page().printed.push(PAIKAT[P[0]][0]); return card([kartta(6, 5, 47, { sw: 60, paikat: [[...e, P[0]], ...oth.map((x, k) => [...x, P[k + 1]])], minä: z.st, reitti: z.a.path }), col([row([lab(i), text(`Reitti ${PAIKAT[P[0]][1]}`)], 6), shows(col(z.pr.map((p, j) => (p === 'O' || p === 'V' ? row([text(`${j + 1}. Käänny`, { w: 74, fs: 16, st: 'white-space:nowrap' }), choice(['oikealle', 'vasemmalle'], p === 'O' ? 'oikealle' : 'vasemmalle', { gap: 4, w: 92, fs: 14, fact: { askel: [z.st, z.pr, j] } })], 4) : row([text(`${j + 1}. Kulje`, { w: 62, fs: 16 }), eq(`[${p}]`, { plain: 1, w: 42, h: 32, key: `${p} ruutua`, why: `${p} = ${p}` }), text(p === 1 ? 'ruutu.' : 'ruutua.', { fs: 16 })], 5))), 5), { reittiohje: [z.st, z.pr] })], 7)], { st: 'padding:9px 9px;gap:12px;align-items:flex-start' }); };
      const p1 = part('Katso reittiä. Täydennä ohje.', () => col(M.map(mk), 9));
      const n = M.map((z) => z.a.path.length - 1), p2 = part('Kumpi reitti on pidempi? Laske ruudut.', () => card([lab(0), eq(`[${n[0]}] ruutua`, { plain: 1, w: 46, key: `${n[0]} ruutua`, why: `${M[0].pr.filter((x) => +x).join(' + ')} = ${n[0]}` }), lab(1), eq(`[${n[1]}] ruutua`, { plain: 1, w: 46, key: `${n[1]} ruutua`, why: `${M[1].pr.filter((x) => +x).join(' + ')} = ${n[1]}` }), text('Pidempi on'), choice(['a', 'b', 'yhtä pitkät'], n[0] > n[1] ? 'a' : n[1] > n[0] ? 'b' : 'yhtä pitkät', { gap: 5, fs: 16, fact: { pidempi: n } })], { h: 58, st: 'padding:8px 9px;gap:8px' }));
      return { html: [p1, p2] };
    }
    const W = 7, H = 5, z = arvo(W, H, 3, { hi: 5, ok: (pr, a, st) => a.path.length > 6 && a.path.length - 1 === Math.abs(a.path[a.path.length - 1][0] - st[0]) + Math.abs(a.path[a.path.length - 1][1] - st[1]) }), e = z.a.path[z.a.path.length - 1], P = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 4), ed = [z.st], pari = (p, q) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]), etsi = () => many(3, () => { const x = [ri(0, W - 1), ri(0, H - 1)], y0 = ed[ed.length - 1]; if (Math.abs(x[0] - y0[0]) + Math.abs(x[1] - y0[1]) < 2 || ed.some((y) => y.join() === x.join()) || z.a.path.some((y) => y.join() === x.join())) return null; ed.push(x); return x; }, (x) => x.join()), oth = (() => { for (;;) { ed.length = 1; const o = etsi(); if (pari(o[0], z.st) > 1 && pari(o[1], o[0]) > 1) return o; } })(), L = [[...e, P[0]], ...oth.map((x, k) => [...x, P[k + 1]])], n = nimi(0);
    const p1 = part(`${n.n} on punaisen nuolen kohdalla ja katsoo nuolen suuntaan. Kirjoita ohje, jolla pääsee ${PAIKAT[P[0]][1]}.`, () => { note(`esimerkiksi: ${z.pr.map(kulje).join(' ')}`); return card([kartta(W, H, 47, { sw: 60, paikat: L, minä: z.st }), shows(lines(6, '1.', null, 206), { kirjoita: [z.st, [...e], z.pr] })], { st: 'padding:10px 10px;gap:14px;align-items:flex-start' }); });
    const Q = L[1], d1 = Math.abs(Q[0] - z.st[0]) + Math.abs(Q[1] - z.st[1]), R = L[2], d2 = Math.abs(R[0] - Q[0]) + Math.abs(R[1] - Q[1]);
    const p2 = part('Etsi lyhin reitti. Montako ruutua kuljet?', () => col([[`Nuolen ruudusta ${PAIKAT[Q[2]][1]}`, d1, [z.st, Q]], [`${PAIKAT[Q[2]][2].charAt(0).toUpperCase() + PAIKAT[Q[2]][2].slice(1)} ${PAIKAT[R[2]][1]}`, d2, [Q, R]]].map(([t, k, f], i) => card([lab(i), text(t, { w: 360 }), eq(`[${k}] ${k === 1 ? 'ruutu' : 'ruutua'}`, { plain: 1, w: 48, why: `${Math.abs(f[0][0] - f[1][0])} + ${Math.abs(f[0][1] - f[1][1])} = ${k}` })], { h: 54 })), 7));
    const M3 = [['Kaksi ystävää seisoo vastakkain. Miksi toisen oikea on toisen vasen? Selitä.', 'he katsovat vastakkaisiin suuntiin, joten oikea ja vasen ovat eri puolilla'], [`${n.n} palaa samaa reittiä takaisin. Mitkä käännökset muuttuvat? Selitä.`, 'käännökset tulevat päinvastaisessa järjestyksessä, ja oikea vaihtuu vasemmaksi ja vasen oikeaksi'], ['Miksi pitää tietää, mihin suuntaan kulkija katsoo alussa? Selitä.', 'sama käännös vie eri suuntaan, jos kulkija katsoo alussa toiseen suuntaan'], [`${n.n} kääntyy kaksi kertaa oikealle. Mihin suuntaan hän katsoo nyt? Selitä.`, 'hän katsoo päinvastaiseen suuntaan kuin alussa: kaksi neljänneskäännöstä on puoli kierrosta'], ['Voiko samaan paikkaan kulkea kahta eri reittiä? Selitä.', 'voi: esimerkiksi voi kääntyä aikaisemmin tai myöhemmin ja päästä silti perille']][page().v % 5], p3 = part(M3[0], () => lines(3, '', M3[1]));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G2-167, G3-210: shared parts */
const nk = (w, h, s, o) => shows(kentta(w, h, s, o), {});
/** a program in blocks with one block empty */
const aukko = (pr, k, o = {}) => { pr.forEach((p, i) => i !== k && page().printed.push(komento(p))); return `<div data-m2-box style="display:flex;flex-direction:column;gap:3px;flex-shrink:0">${pr.map((p, i) => (i === k ? lohko('<span style="height:20px"></span>', { ...o, f: '#FFFFFF' }).replace('border:2px solid', 'border:2px dashed') : lohko(esc(komento(p)), o))).join('')}</div>`; };
/** empty blocks for the child's own program; the model runs in the gate */
const omat = (n, z, target, walls = [], o = {}) => { note(`esimerkiksi: ${sanat(z.pr)}`); return shows(`<div style="display:flex;flex-direction:column;gap:4px">${Array.from({ length: n }, (_, i) => `<div style="display:flex;align-items:center;gap:6px"><span style="width:20px;font-weight:800;font-size:15px">${i + 1}.</span><span style="box-sizing:border-box;width:${o.w || 190}px;height:${o.h || 31}px;border:2px solid #2C5A99;border-radius:9px;background:#fff"></span></div>`).join('')}</div>`, { kirjoita: [z.st, target, z.pr], esteet: walls, koko: o.koko, rivit: n, kautta: o.kautta }); };
const TARKIT = ['toys/ball', 'toys/teddy_bear', 'fruits/apple', 'classroom/book', 'toys/kite'], TN = { 'toys/ball': ['pallon', 'pallo'], 'toys/teddy_bear': ['nallen', 'nalle'], 'fruits/apple': ['omenan', 'omena'], 'classroom/book': ['kirjan', 'kirja'], 'toys/kite': ['leijan', 'leija'] };
const wrongCmd = (p) => (p === 'O' ? 'V' : p === 'V' ? 'O' : p > 1 ? p - 1 : p + 1);

const robotti = {
  mode: 'robotti', title: 'Kirjoita robotille ohjelma',
  how: {
    1: 'Leikkikää robottia: yksi antaa komennon, toinen tekee sen lattialla. Yhdellä komennolla tehdään vain yksi asia.',
    2: 'Moni ohjelma voi olla oikea. Tarkistakaa ohjelma ajamalla se: sormi on robotti ja tekee täsmälleen sen, mitä komennoissa lukee.',
    3: 'Virhe löytyy, kun ohjelma ajetaan komento kerrallaan. Kysy joka komennon jälkeen: missä robotti on ja mihin päin se katsoo?',
  },
  know: `Ohjelma on lista komentoja, jotka tehdään järjestyksessä. ${KAANNOS}`,
  fn(level) {
    if (level === 1) {
      const M = many(2, (i) => arvo(6, 5, i ? 3 : 2, { hi: 4 }), (z) => z.st.join() + z.pr.join());
      const p1 = part('Aja ohjelma. Mihin kirjaimeen robotti pysähtyy? Ympyröi.', () => cols(M.map((z, i) => { const e = z.a.path[z.a.path.length - 1], at = kopio([[0, 1], [2, 0], [1, 2], [0, 2], [2, 1]])[i], oth = muut(6, 5, z.a.path, 2), L = seat(e, oth, at).map((x, k) => [x[0], x[1], 'ABC'[k]]); return card(col([row([lab(i), ohjelma(z.pr, { w: 190, h: 26, fs: 15, num: 1 })], 6, 'align-items:flex-start;height:146px'), nk(6, 5, 50, { robot: z.st, letters: L }), choice(['A', 'B', 'C'], 'ABC'[at], { w: 52, fact: { aja: [z.st, z.pr], kirjaimet: L } })], 8), { st: 'padding:9px 9px' }); }), 2));
      const z = arvo(6, 4, 2, { hi: 4, lo: 2 }), k = page().v % 3, p = z.pr[k], O = p === 'O' || p === 'V' ? shuffle(['käänny oikealle', 'käänny vasemmalle', komento(ri(1, 4))]) : shuffle([komento(p), ...shuffle([1, 2, 3, 4].filter((x) => x !== p)).slice(0, 2).map(komento)]), t = pick(TARKIT), e = z.a.path[z.a.path.length - 1];
      const p2 = part(`Robotti hakee ${TN[t][0]}. Mikä komento puuttuu? Ympyröi.`, () => card([nk(6, 4, 42, { robot: z.st, pics: [[...e, t]] }), aukko(z.pr, k, { w: 164, fs: 15 }), choice(O, komento(p), { stack: 1, w: 168, fs: 16, fact: { puuttuu: [z.st, z.pr, k, e] } })], { st: 'padding:9px 10px;justify-content:space-between' }));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const M = many(2, (i) => arvo(6, 5, i ? 3 : 2, { hi: 4, lo: i ? 1 : 2, ok: (pr, a, st) => { const e = a.path[a.path.length - 1]; return Math.abs(e[0] - st[0]) + Math.abs(e[1] - st[1]) > 2; } }), (z) => z.st.join() + z.pr.join()), T4 = shuffle(TARKIT);
      const p1 = part('Kirjoita ohjelma, jolla robotti pääsee tavaran ruutuun.', () => cols(M.map((z, i) => { const e = z.a.path[z.a.path.length - 1]; return card(col([row([lab(i), text(`Robotti hakee ${TN[T4[i]][0]}.`)], 6), nk(6, 5, 49, { robot: z.st, pics: [[...e, T4[i]]] }), omat(5, z, e, [], { w: 262, h: 28, koko: [6, 5] })], 9), { st: 'padding:10px 10px' }); }), 2));
      const z = arvo(6, 4, 3, { hi: 3 }), p2 = part('Aja ohjelma. Piirrä robotin reitti ja merkitse X ruutuun, johon se pysähtyy.', () => { const e = z.a.path[z.a.path.length - 1]; note(`robotti pysähtyy ${e[0] + 1}. sarakkeeseen vasemmalta ja ${e[1] + 1}. riville ylhäältä`); return card([ohjelma(z.pr, { w: 208, h: 28, num: 1 }), shows(kentta(6, 4, 44, { robot: z.st }), { ajo: [z.st, z.pr] })], { st: 'padding:9px 12px;gap:40px' }); });
      return { html: [p1, p2] };
    }
    const vika = kopio([null, { t: 'classroom/book', st: [0, 4, 'N'], pr: [3, 'O', 2, 'V', 1], k: 3 }, { t: 'toys/teddy_bear', st: [5, 0, 'S'], pr: [3, 'O', 3, 'O', 2], k: 2 }, null, null]), t = vika ? vika.t : pick(TARKIT), [z, e, k] = vika ? [{ ...vika, a: aja(vika.st, vika.pr) }, aja(vika.st, vika.pr).path.slice(-1)[0], vika.k] : many(1, () => { const z0 = arvo(6, 5, 3, { hi: 4, ok: (pr, a) => a.path.length > 5 }), e0 = z0.a.path[z0.a.path.length - 1], j = ri(0, 4), q = z0.pr.slice(); q[j] = wrongCmd(q[j]); const a = aja(z0.st, q); return ohi(a, 6, 5) && a.path[a.path.length - 1].join() !== e0.join() && single(z0.st, q, e0, j) ? [z0, e0, j] : null; }, () => 'k')[0], bad = z.pr.slice(); bad[k] = wrongCmd(bad[k]);
    const p1 = part(`Robotin pitäisi hakea ${TN[t][0].replace(/n$/, '')}, mutta yksi komento on väärin. Etsi virhe.`, () => card([ohjelma(bad, { w: 196, num: 1 }), nk(6, 5, 42, { robot: z.st, pics: [[...e, t]] }), col([text('Väärä komento on numero', { w: 160 }), box(String(k + 1), { w: 48, why: `${k} + 1 = ${k + 1}` }), (note(`komento ${k + 1} on väärin`), ''), text('Kirjoita se oikein:', { w: 160 }), shows(`<span style="display:block;box-sizing:border-box;width:160px;height:36px;border:2px solid #2C5A99;border-radius:9px;background:#fff"></span>`, { korjaa: [z.st, bad, k, z.pr[k], e] }), (note(komento(z.pr[k])), '')], 6)], { st: 'padding:10px 12px;justify-content:space-between' }));
    const Wl = many(1, () => { const y = arvo(7, 5, 3, { hi: 4, ok: (pr, a) => a.path.length > 5 }), en = y.a.path[y.a.path.length - 1], w = muut(7, 5, y.a.path, 4); return kierto(y, en, w, 7, 5) ? { y, en, w } : null; }, () => 'w')[0], u = pick(TARKIT.filter((x) => x !== t));
    const p2 = part('Kirjoita ohjelma. Robotti ei saa ajaa harmaan ruudun yli.', () => card([nk(7, 5, 47, { robot: Wl.y.st, pics: [[...Wl.en, u]], walls: Wl.w }), omat(6, Wl.y, Wl.en, Wl.w, { w: 220, h: 32, koko: [7, 5] })], { st: 'padding:10px 12px;justify-content:space-between' }));
    const n = nimi(0), V = [['Komentojen järjestyksellä ei ole väliä.', 'ei', 'ei: jos järjestys vaihtuu, robotti päätyy yleensä eri paikkaan'], ['Robotti voi päästä samaan ruutuun kahdella eri ohjelmalla.', 'kyllä', 'kyllä: samaan ruutuun voi olla monta reittiä'], ['Kun robotti kääntyy, se siirtyy samalla seuraavaan ruutuun.', 'ei', 'ei: robotti kääntyy paikallaan ja siirtyy vasta liiku-komennolla'], ['Robotti tekee komennot siinä järjestyksessä, jossa ne on kirjoitettu.', 'kyllä', 'kyllä: ohjelma ajetaan ylhäältä alas, yksi komento kerrallaan'], ['Jos robotti kääntyy neljä kertaa oikealle, se katsoo taas samaan suuntaan kuin alussa.', 'kyllä', 'kyllä: neljä neljänneskäännöstä on koko kierros']][page().v % 5], p3 = part(`${n.n} sanoo: ”${V[0]}” Onko ${n.n} oikeassa? Perustele.`, () => col([choice(['kyllä', 'ei'], V[1], { w: 88, fact: { vaite: V[0] } }), lines(2, '', V[2])], 6));
    return { html: [p1, p2, p3] };
  },
};
/** only the command at place j can be the wrong one, and only one command mends it: every other single change is tried (another
 *  number, a turn for a number, a number for a turn, the command struck out) and none on the field brings the robot to e */
function single(st, bad, e, j) { let n = 0; for (let i = 0; i < bad.length; i++) for (const x of [1, 2, 3, 4, 5, 6, 'O', 'V', null]) { if (x === bad[i]) continue; const q = bad.slice(); if (x === null) q.splice(i, 1); else q[i] = x; const a = aja(st, q); if (ohi(a, 6, 5) && a.path[a.path.length - 1].join() === e.join()) { if (i !== j) return false; n++; } } return n === 1; }

/* ------------------------------------------------------------------ G3-210 */
const ruudukko = {
  mode: 'ruudukko', title: 'Ohjelmoi robotti ruudukossa',
  how: {
    1: 'Lapsi ajaa ohjelman sormella komento kerrallaan ja piirtää reitin samalla. Merkitkää reitin varrelle, mihin suuntaan robotti katsoo.',
    2: 'Suunnitellaan reitti ensin, kirjoitetaan komennot vasta sitten. Muukin ohjelma on oikea, jos robotti pääsee perille eikä osu esteeseen.',
    3: 'Kun kaksi ohjelmaa vie samaan paikkaan, vertailkaa komentojen määrää. Virhe etsitään ajamalla ohjelma alusta asti.',
  },
  know: `Ohjelman ajaminen tarkoittaa, että komennot tehdään yksi kerrallaan ylhäältä alas. ${KAANNOS}`,
  fn(level) {
    if (level === 1) {
      const mkW = (w, h) => many(1, () => { const y = arvo(w, h, 3, { hi: 5, ok: (pr, a) => a.path.length > 6 }); return { ...y, w: muut(w, h, y.a.path, 4) }; }, () => 'w')[0], M = [mkW(7, 5), mkW(7, 5)];
      const p1 = part('Aja ohjelma. Piirrä reitti ja merkitse X ruutuun, johon robotti pysähtyy.', () => col(M.map((z, i) => { const l = lab(i), e = z.a.path[z.a.path.length - 1]; note(`${e[0] + 1}. sarake vasemmalta, ${e[1] + 1}. rivi ylhäältä`); return card([l, ohjelma(z.pr, { w: 200, num: 1 }), shows(kentta(7, 5, 40, { robot: z.st, walls: z.w }), { ajo: [z.st, z.pr] })], { st: 'padding:9px 12px;gap:18px' }); }), 9));
      const z = arvo(7, 4, 3, { hi: 4 }), e = z.a.path[z.a.path.length - 1], t = pick(TARKIT), k = 1 + 2 * (page().v % 2);
      const p2 = part(`Robotti hakee ${TN[t][0]}. Mikä komento puuttuu? Ympyröi.`, () => card([aukko(z.pr, k, { w: 180, h: 26, fs: 15 }), nk(7, 4, 37, { robot: z.st, pics: [[...e, t]] }), choice(shuffle(['käänny oikealle', 'käänny vasemmalle']), komento(z.pr[k]), { stack: 1, w: 158, fs: 15, fact: { puuttuu: [z.st, z.pr, k, e] } })], { st: 'padding:9px 10px;justify-content:space-between' }));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const T4 = shuffle(TARKIT), M = [3, 4].map((n) => many(1, () => { const y = arvo(8, 6, n, { hi: 5, ok: (pr, a) => a.path.length > 6 }), en = y.a.path[y.a.path.length - 1], w = muut(8, 6, y.a.path, 6), d = Math.abs(en[0] - y.st[0]) + Math.abs(en[1] - y.st[1]); return d < 4 || !kierto(y, en, w, 8, 6) ? null : { ...y, w, en }; }, () => 'w')[0]);
      const p1 = part('Kirjoita ohjelma. Robotti ei saa osua harmaisiin esteisiin.', () => col(M.map((z, i) => card([lab(i), nk(8, 6, 41, { robot: z.st, pics: [[...z.en, T4[i]]], walls: z.w }), omat(7, z, z.en, z.w, { w: 206, h: 32, koko: [8, 6] })], { st: 'padding:9px 10px;justify-content:space-between' })), 9));
      const p2 = part('Montako ruutua on a-kohdan lyhin reitti?', () => { const z = M[0], d = bfs(8, 6, z.w, z.st, z.en); return card([eq(`[${d}] ruutua`, { plain: 1, w: 50, why: `${d} = ${d}` }), text('Reitti kiertää esteet.')], { h: 52 }).replace('data-m2-key=', `${K.fact({ lyhin: [8, 6, z.w, z.st, z.en] })} data-m2-key=`); });
      return { html: [p1, p2] };
    }
    const z = many(1, () => { const y = arvo(7, 5, 4, { hi: 4, ok: (pr, a) => a.path.length > 7 }), en = y.a.path[y.a.path.length - 1], at = y.pr[0] + y.pr[2], mid = y.a.path[at]; return mid.join() === en.join() ? null : { ...y, en, mid }; }, () => 'w')[0], T4 = shuffle(TARKIT);
    const p1 = part(`Kirjoita ohjelma. Robotti hakee ensin ${TN[T4[0]][0]}, sitten ${TN[T4[1]][0]}.`, () => card([nk(7, 5, 46, { robot: z.st, pics: [[...z.mid, T4[0]], [...z.en, T4[1]]] }), omat(8, z, z.en, [], { w: 226, h: 26, koko: [7, 5], kautta: z.mid })], { st: 'padding:9px 12px;justify-content:space-between' }));
    const q = many(1, () => { const y = arvo(6, 5, 2, { hi: 4, lo: 2 }), en = y.a.path[y.a.path.length - 1], a = y.pr[0], b = y.pr[2], x = ri(1, a - 1), alt = [x, y.pr[1], b, y.pr[1] === 'O' ? 'V' : 'O', a - x], r = aja(y.st, alt), badP = [a, y.pr[1] === 'O' ? 'V' : 'O', b], r3 = aja(y.st, badP); return r.path[r.path.length - 1].join() === en.join() && ohi(r, 6, 5) && ohi(r3, 6, 5) ? { ...y, en, alt, badP } : null; }, () => 'q')[0], PRG = seat(['h', q.pr], shuffle([['p', q.alt], ['v', q.badP]]), kopio([1, 2, 0, 2, 1])), who = (k) => 'ABC'[PRG.findIndex((x) => x[0] === k)];
    const p2 = part(`Mitkä kaksi ohjelmaa vievät robotin ${TN[T4[2]][0]} ruutuun?`, () => card([nk(6, 5, 26, { robot: q.st, pics: [[...q.en, T4[2]]] }), ...PRG.map(([, pr], i) => col([text('ABC'[i], { st: 'text-align:center' }), ohjelma(pr, { w: 154, h: 26, fs: 13 })], 3))], { st: 'padding:9px 7px;gap:6px;align-items:flex-start' }));
    const good = [who('h'), who('p')].sort();
    const p3 = part('Vastaa.', () => col([card([text('Perille vievät', { w: 116 }), box(good[0], { w: 44, why: `${good[0]} = ${good[0]}` }), text('ja'), box(good[1], { w: 44, why: `${good[1]} = ${good[1]}` }), (note(`${good[0]} ja ${good[1]}`), ''), text('Lyhyempi ohjelma on', { w: 196, st: 'margin-left:20px' }), box(who('h'), { w: 44, why: `${who('h')} = ${who('h')}` }), (note(`lyhyempi ${who('h')}`), '')], { h: 54, st: 'padding:7px 8px;gap:6px' }).replace('data-m2-key=', `${K.fact({ vertaa: [q.st, q.en, PRG.map((x) => x[1]), good, who('h')] })} data-m2-key=`), lines(2, 'Miksi yksi ohjelma ei vie perille?', `ohjelmassa ${who('v')} robotti kääntyy väärään suuntaan`)], 5));
    return { html: [p1, p2, p3] };
  },
};
function bfs(w, h, walls, a, b) { const W = new Set(walls.map((x) => x.join())), q = [[a[0], a[1], 0]], seen = new Set([a[0] + ',' + a[1]]); while (q.length) { const [c, r, d] = q.shift(); if (c === b[0] && r === b[1]) return d; for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = [c + i, r + j]; if (k[0] < 0 || k[1] < 0 || k[0] >= w || k[1] >= h || W.has(k.join()) || seen.has(k.join())) continue; seen.add(k.join()); q.push([...k, d + 1]); } } return -1; }

/* ------------------------------------------------------------------ G3-197 (new) */
/** the robot draws along the lines of the paper: the points of its trail */
const jalki = (st, pr) => { const a = aja(st, pr), out = [[st[0], st[1]]]; a.path.slice(1).forEach((q) => out.push(q)); return out; };
const kerta = (k, pr) => Array.from({ length: k }, () => pr).flat();
const kuva = (pts, s = 17, c = 0, r = 0) => { const x0 = Math.min(...pts.map((p) => p[0])), y0 = Math.min(...pts.map((p) => p[1])), w = Math.max(...pts.map((p) => p[0])) - x0, h = Math.max(...pts.map((p) => p[1])) - y0; return A.paper(Math.max(w, c) + 2, Math.max(h, r) + 2, s, { figs: [[pts.map(([a, b]) => [a - x0 + 1, b - y0 + 1]), { open: 1, c: C.red, w: 4 }]] }); };
const lohkot = (k, pr, o = {}) => { page().printed.push(`toista ${k} kertaa`, ...pr.map(komento)); return toista(k, pr.map((p) => lohko(esc(komento(p)), { w: 176, h: 25, fs: 15 })).join(''), o); };
const toisto = {
  mode: 'toisto', title: 'Lohko-ohjelma ja toisto',
  how: {
    1: 'Lapsi ajaa ohjelman sormella ylhäältä alas. Käänny-lohkossa robotti pysyy samassa ruudussa.',
    2: 'Toista-lohkon sisällä olevat lohkot tehdään alusta loppuun ja sitten uudelleen. Lapsi laskee kerrat tukkimiehen viivoin.',
    3: 'Rakentakaa sama ohjelma koulun graafisessa ohjelmointiympäristössä: liiku-, käänny- ja toista-lohkot ovat siellä tavallisia lohkoja. Muukin ohjelma on oikea, jos se piirtää saman kuvion.',
  },
  know: { 1: KAANNOS, 2: `Toisto lyhentää ohjelmaa. ${KAANNOS}`, 3: 'Toista-lohkon sisälle tulee se osa kuviosta, joka toistuu samanlaisena.' },
  fn(level) {
    if (level === 1) {
      const M = kopio([[[3, 'V', 3], [2, 'V', 3], [4, 'O', 2]], [[2, 'V', 4], [1, 'V', 2], [3, 'O', 3]], [[3, 'O', 2], [2, 'V', 2], [4, 'V', 3]], [[1, 'O', 4], [3, 'V', 2], [2, 'O', 2]], [[2, 'O', 4], [4, 'V', 1], [3, 'O', 1]]]).map((pr) => many(1, () => { const st = [ri(0, 5), ri(0, 4), pick(['N', 'E', 'S', 'O'])], a = aja(st, pr); return ohi(a, 6, 5) ? { st, pr, a } : null; }, () => 's')[0]);
      const p1 = part('Mihin robotti pysähtyy? Merkitse X ruutuun.', () => col(M.map((z, i) => { const l = lab(i), e = z.a.path[z.a.path.length - 1]; note(`${e[0] + 1}. sarake vasemmalta, ${e[1] + 1}. rivi ylhäältä`); return card([l, ohjelma(z.pr, { w: 200, num: 1 }), shows(kentta(6, 5, 39, { robot: z.st }), { ajo: [z.st, z.pr] })], { st: 'padding:8px 12px;gap:40px' }); }), 8));
      return { html: [p1] };
    }
    if (level === 2) {
      const s = kopio([4, 2, 5, 3, 1]), sq = kerta(4, [s, 'O']), st = [0, 0, 'E'], P0 = jalki(st, sq), O1 = [jalki(st, [s, 'O', s, 'O', s]), jalki(st, s === 1 ? [2, 'O', 1, 'O', 2, 'O', 1] : [s + 1, 'O', s - 1, 'O', s + 1, 'O', s - 1])], at = spot(0, 3, 'n'), L1 = seat(P0, O1, at);
      const [a, b, k, ask] = kopio([[4, 1, 3, 1], [3, 2, 4, 1], [5, 2, 5, 1], [6, 1, 3, 2], [5, 3, 4, 2]]), por = kerta(k, [ask, 'O', 1, 'V']), re = kerta(2, [a, 'O', b, 'O']);
      const PR = shuffle([[2, [a, 'O', b, 'O'], jalki(st, re)], [k, [ask, 'O', 1, 'V'], jalki(st, por)]]);
      const p1 = part('Robotti piirtää viivan, kun se liikkuu. Mikä kuva syntyy? Ympyröi kirjain.', () => card([lohkot(4, [s, 'O']), ...L1.map((q, i) => col([text('ABC'[i], { st: 'text-align:center' }), shows(kuva(q, 15, 5, 5), { jalki: q })], 2, 'align-items:center')), choice(['A', 'B', 'C'], 'ABC'[at], { stack: 1, w: 44, fact: { toistokuva: [4, [s, 'O'], L1] } })], { st: 'padding:9px 9px;justify-content:space-between;gap:6px' }));
      const p2 = part('Piirrä robotin viiva. Aloita rastista ja lähde oikealle.', () => cols(PR.map(([n, pr, q], i) => { const l = lab(i); note(`${pr[3] === 'V' ? 'portaat' : `suorakulmio ${a} × ${b} ruutua`}, ${lkm(kerta(n, pr))} komentoa`); return card(col([row([l, lohkot(n, pr)], 6), shows(A.paper(12, 6, 20, { marks: [[1, 1, '']] }), { piirra: q })], 9), { st: 'padding:9px 9px' }); }), 2));
      const z = kopio([3, 2, 4, 6, 5]), KA = page().v % 2 ? 'O' : 'V', bad = [z, KA, KA], p3 = part(`Ohjelman pitäisi piirtää neliö, mutta siinä on yksi lohko liikaa. Vedä se yli.`, () => { note(`toinen käänny ${KA === 'O' ? 'oikealle' : 'vasemmalle'} -lohkoista on liikaa`); return card([shows(lohkot(4, bad), { liikaa: [4, bad] }), col([text('Montako ruutua robotti kulkee, kun ohjelma on korjattu?', { w: 300 }), eq(`[${4 * z}] ruutua`, { plain: 1, w: 50, why: `4 · ${z} = ${4 * z}` })], 8)], { st: 'padding:9px 10px;gap:30px' }); });
      return { html: [p1, p2, p3] };
    }
    const [kt, kp, know] = kopio([[2, [4, 'O', 2, 'O'], 'Suorakulmiossa on kaksi samanlaista paria sivuja, siksi kaksi toistoa riittää.'], [4, [4, 'O'], 'Neliön kaikki sivut ovat yhtä pitkiä, siksi sama osa toistuu neljä kertaa.'], [3, [1, 'O', 1, 'V']], [4, [1, 'O', 1, 'V']], [5, [1, 'O', 1, 'V']]]), kl = kp.length, kj = jalki([1, 1, 'E'], kerta(kt, kp)), kw = Math.max(...kj.map((q) => q[0])) + 1, kh = Math.max(...kj.map((q) => q[1])) + 1, x = nimi(0);
    const p1 = part(`Kirjoita ohjelma, joka piirtää kuvan kuvion. Käytä toistoa.`, () => { note(`toista ${kt} kertaa: ${sanat(kp)}`); return card([shows(A.paper(kw, kh, 27, { figs: [[kj, { open: 1, c: C.red, w: 4 }]] }), { malli2: kj }), shows(toista('____', Array.from({ length: kl }, () => lohko('<span style="height:20px"></span>', { w: 230, h: 32, f: '#FFFFFF' })).join('')), { toistomalli: [kt, kp, kj] })], { st: 'padding:10px 14px;justify-content:space-between' }); });
    page().printed.push('toista ____ kertaa');
    const p2 = part('Montako lohkoa säästit? Laske mukaan toista-lohko ja viimeinen käännös.', () => card(row([col([text('Ilman toistoa'), eq(`[${kt * kl}] lohkoa`, { plain: 1, w: 46, key: `ilman toistoa ${kt * kl} lohkoa`, why: `${kt} · ${kl} = ${kt * kl}` })], 4), col([text('Toiston kanssa'), eq(`[${kl + 1}] lohkoa`, { plain: 1, w: 46, key: `toiston kanssa ${kl + 1} lohkoa`, why: `${kl} + 1 = ${kl + 1}` })], 4), col([text('Säästö'), eq(`[${kt * kl - kl - 1}] lohkoa`, { plain: 1, w: 46, key: `säästö ${kt * kl - kl - 1} lohkoa`, why: `${kt * kl} − ${kl + 1} = ${kt * kl - kl - 1}` })], 4)], 50), { st: 'padding:10px 14px' }));
    const [s, KS] = kopio([[6, 'O'], [3, 'O'], [5, 'O'], [2, 'V'], [4, 'V']]);
    const long = kerta(4, [s, KS]), p3 = part('Lyhennä ohjelma toiston avulla.', () => { note(`toista 4 kertaa: ${sanat([s, KS])}`); return card([`<div data-m2-prog="${esc(JSON.stringify(long))}" style="display:grid;grid-template-columns:repeat(2,168px);grid-auto-flow:column;grid-template-rows:repeat(4,auto);gap:4px">${long.map((p) => { page().printed.push(komento(p)); return lohko(esc(komento(p)), { w: 168, h: 28, fs: 15 }); }).join('')}</div>`, shows(toista('____', Array.from({ length: 2 }, () => lohko('<span style="height:20px"></span>', { w: 210, h: 32, f: '#FFFFFF' })).join('')), { lyhenna: [long, 4, [s, KS]] })], { st: 'padding:10px 14px;justify-content:space-between' }); });
    const V = [[`”Toista 3 kertaa: liiku 2 ruutua, käänny oikealle” piirtää neliön.`, 'ei', 'ei: kolmella toistolla piirtyy vain kolme sivua, neljäs puuttuu'], [`Jos liiku-lohkon jättää toiston ulkopuolelle, se tehdään vain kerran.`, 'kyllä', 'kyllä: vain toiston sisällä olevat lohkot tehdään uudelleen'], [`”Toista 4 kertaa: liiku 3 ruutua, käänny vasemmalle” piirtää neliön.`, 'kyllä', 'kyllä: neljä yhtä pitkää sivua ja neljä neljänneskäännöstä, suunta vain vaihtuu'], [`”Toista 4 kertaa: käänny oikealle” siirtää robotin neljä ruutua.`, 'ei', 'ei: robotti pyörähtää paikallaan koko kierroksen'], [`”Toista 5 kertaa: liiku 1 ruutu” vie robotin yhtä pitkälle kuin ”liiku 5 ruutua”.`, 'kyllä', 'kyllä: 5 · 1 = 5 ruutua']][page().v % 5];
    const p4 = part(`${x.n} sanoo: ${/^”/.test(V[0]) ? V[0].replace(/”/g, '’').replace(/^/, '”').replace(/$/, '”') : `”${V[0]}”`} Onko se totta? Perustele.`, () => col([choice(['kyllä', 'ei'], V[1], { w: 88, fact: { vaite: V[0] } }), lines(2, '', V[2])], 5));
    return { html: [p1, p2, p3, p4], know };
  },
};
module.exports = { PAGES: { 'G2-962': reitti, 'G2-167': robotti, 'G3-210': ruudukko, 'G3-197': toisto }, bfs, single, jalki, kerta, ohi };
