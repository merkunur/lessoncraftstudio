/**
 * _fi-math-2-geo.js: geometry (batch fi-math-2, 2026-12-24).
 *   rakennus G2-967 · ruutukuviot G2-964 (2. luokka)      jana G2-963 · piirto-ohje G3-182 (3. luokka)
 * The squares of the squared paper are 5 mm or 10 mm at real size where a page asks for a measure; other papers count squares.
 */
'use strict';
const K = require('./_fi-math-2-kit.js'), G = require('./_fi-math-2-art.js');
const { part, lab, card, cols, col, row, text, box, eq, choice, lines, svg, shows, nimi, ri, pick, shuffle, many, deal, kopio, spot, seat, note, page } = K;
const { A, C, F } = G;
const PIN = K.T.ink;

/* ------------------------------------------------------------------ G2-967 */
const kuutiot = (H) => H.flat().reduce((a, b) => a + b, 0), avain = (H) => H.map((r) => r.join('')).join('/');
/** every cube tower can be seen: heights never fall behind a higher front tower in the same column by hiding it wholly */
const nakyy = (H) => { for (let r = 0; r < H.length - 1; r++) for (let c = 0; c < H[0].length; c++) if ((H[r][c] && H[r][c] <= Math.max(0, H[r + 1][c])) || (!H[r][c] && H[r + 1][c] > 1)) return false; return true; }; // an empty square behind a tower of two could hide a cube
/** a building with r rows (the last is the front), c columns, heights 0 … top; the ground cells hang together */
function rakenna(r, c, top, lo, hi) {
  return many(1, () => { const H = Array.from({ length: r }, () => Array.from({ length: c }, () => ri(0, top))), n = kuutiot(H); if (n < lo || n > hi || !nakyy(H) || Math.max(...H.flat()) < 2 || H.some((q) => q.every((x) => !x)) || H[0].map((_, i) => H.some((q) => q[i])).includes(false)) return null; const cells = []; H.forEach((q, i) => q.forEach((x, j) => x && cells.push(i + ',' + j))); const seen = new Set([cells[0]]); let grow = true; while (grow) { grow = false; for (const z of cells) if (!seen.has(z)) { const [i, j] = z.split(',').map(Number); if ([[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]].some((q) => seen.has(q.join()))) { seen.add(z); grow = true; } } } return seen.size === cells.length ? H : null; })[0];
}
const rakennus = (H, s = 24) => shows(A.building(H, s).svg, { rakennus: H });
/** the plan as squares with boxes; the word « edestä » (front) below */
const suunnitelma = (H, how, s = 38) => col([`<div data-m2-box ${F({ plan: H, kysy: how === 'box' ? 1 : 0 })} style="display:grid;grid-template-columns:repeat(${H[0].length},${s}px);width:${H[0].length * s + 2}px;border:1px solid ${PIN}">${H.flat().map((x) => `<span ${how === 'box' ? `data-m2-key="${x}"` : ''} style="box-sizing:border-box;width:${s}px;height:${s}px;border:1px solid ${PIN};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:19px;background:#fff">${how === 'box' ? '' : x}</span>`).join('')}</div>`, text('edestä', { fs: 14, st: 'text-align:center' })], 2, 'align-items:center');
const riveina = (H) => H.map((r) => r.join(' ')).join(' / ');
const kuutioT = {
  mode: 'rakennus', title: 'Rakennussuunnitelma kuutioista',
  how: {
    1: 'Rakentakaa sama rakennus oikeista kuutioista ja katsokaa sitä ylhäältä. Suunnitelman luku kertoo, montako kuutiota siinä ruudussa on päällekkäin.',
    2: 'Lapsi täyttää suunnitelman ruutu kerrallaan ja tarkistaa lopuksi, että luvut antavat yhteensä oikean määrän kuutioita.',
    3: 'Kun rakennusta katsotaan edestä, jokaisesta pystyrivistä näkyy vain korkein torni. Tarkistakaa vastaus rakentamalla.',
  },
  know: 'Suunnitelma on piirretty ylhäältä. Alin rivi on se, joka on sinua lähinnä. Nolla tarkoittaa tyhjää ruutua.',
  fn(level) {
    if (level === 1) {
      const B = many(4, () => rakenna(2, ri(2, 3), 3, 4, 8), (H) => [avain(H), 'n' + kuutiot(H)]);
      const p1 = part('Montako kuutiota rakennuksessa on? Luku kertoo, montako on päällekkäin.', () => cols(B.map((H, i) => { page().printed.push(riveina(H)); const s = kuutiot(H); return card(col([row([lab(i), rakennus(H, 27), suunnitelma(H, '')], 16), row([eq(`[${s}] kuutiota`, { plain: 1, w: 48, why: `${H.flat().join(' + ')} = ${s}` })], 0)], 10, 'align-items:center;width:100%'), { h: 196, st: 'padding:9px 8px' }); }), 2));
      const P = many(1, () => rakenna(2, 3, 3, 5, 8), avain)[0], W = many(2, () => { const H = rakenna(2, 3, 3, 5, 8); return avain(H) === avain(P) ? null : H; }, avain), O = seat(P, W, spot(0, 3, 'p'));
      const p2 = part('Mikä suunnitelma sopii rakennukseen? Ympyröi kirjain.', () => card([rakennus(P, 27), ...O.map((H, i) => col([text('ABC'[i], { st: 'text-align:center' }), suunnitelma(H, '', 32)], 2, 'align-items:center')), choice(['A', 'B', 'C'], 'ABC'[O.indexOf(P)], { gap: 6, w: 44, stack: 1, fact: { rakennus: P, plan: O } })], { st: 'padding:9px 14px;justify-content:space-between' }));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const B = many(4, (i) => rakenna(i < 2 ? 2 : 3, 3, 3, 6, 12), (H) => [avain(H), 'n' + kuutiot(H)]);
      const p1 = part('Kirjoita joka ruutuun, montako kuutiota siinä on päällekkäin. Tyhjään ruutuun tulee 0.', () => cols(B.map((H, i) => { const s = kuutiot(H); const l = lab(i); note(riveina(H)); return card(col([row([l, rakennus(H, 27), suunnitelma(H, 'box', 40)], 16), row([text('Yhteensä'), eq(`[${s}] kuutiota`, { plain: 1, w: 48, why: `${H.flat().join(' + ')} = ${s}` })], 8)], 8, 'align-items:center;width:100%'), { h: 210, st: 'padding:9px 8px' }); }), 2));
      const H = many(1, () => rakenna(2, 3, 3, 5, 8), avain)[0], n = ri(2, 4), s = kuutiot(H), p2 = part('Katso suunnitelmaa. Lue ja laske.', () => { page().printed.push(riveina(H)); return card([suunnitelma(H, ''), col([row([text('Kuutioita on', { w: 330 }), eq(`[${s}]`, { plain: 1, w: 48, key: `${s} kuutiota`, why: `${H.flat().join(' + ')} = ${s}` })], 8), row([text(`${nimi(0).n} ottaa rakennuksesta pois ${n} kuutiota. Niitä jää`, { w: 330 }), eq(`[${s - n}]`, { plain: 1, w: 48, key: `jää ${s - n}`, why: `${s} − ${n} = ${s - n}` })], 8)], 8)], { st: 'padding:10px 14px;gap:26px' }); });
      return { html: [p1, p2] };
    }
    const H = many(1, () => rakenna(3, 3, 3, 8, 13), avain)[0], fr = H[0].map((_, c) => Math.max(...H.map((r) => r[c])));
    const front = (h) => svg(h.length * 26 + 4, 82, h.map((k, c) => Array.from({ length: k }, (_, z) => G.rect(2 + c * 26, 80 - (z + 1) * 26, 26, 26, { f: '#E3A85C', w: 1.8 })).join('')).join(''), { attr: ' data-lcs-prim="sk-art"' });
    const W = many(2, () => { const q = fr.slice(), i = ri(0, 2); q[i] = Math.max(1, Math.min(3, q[i] + pick([-1, 1]))); return q.join() === fr.join() ? null : q; }, (x) => x.join()), O = seat(fr, W, spot(0, 3, 'e'));
    const p1 = part('Luku kertoo, montako kuutiota on päällekkäin. Mitä näet edestä? Ympyröi kirjain.', () => { page().printed.push(riveina(H)); return card([suunnitelma(H, ''), ...O.map((h, i) => col([text('ABC'[i], { st: 'text-align:center' }), shows(front(h), { edesta: h })], 4, 'align-items:center')), choice(['A', 'B', 'C'], 'ABC'[O.indexOf(fr)], { w: 44, stack: 1, fact: { plan1: H, edesta: O } })], { st: 'padding:9px 14px;justify-content:space-between' }); });
    const k = kopio([8, 7, 9, 10, 6]), B = kopio([[[3, 2, 1], [1, 1, 0]], [[2, 1, 2], [1, 0, 1]], [[1, 2, 0], [2, 0, 1]], [[3, 1, 2], [2, 1, 0]], [[2, 2, 1], [1, 2, 0]]]), sB = kuutiot(B);
    const p2 = part(`Tee kaksi erilaista suunnitelmaa. Kummassakin on ${k} kuutiota.`, () => { note(`lukujen summa on ${k}, esimerkiksi ${k - 5} 2 0 / 1 1 1`); return card(cols([0, 1].map((i) => row([lab(i), `<div data-m2-box ${F({ oma: k })} style="display:grid;grid-template-columns:repeat(3,46px);border:1px solid ${PIN}">${'x'.repeat(6).split('').map(() => `<span style="box-sizing:border-box;width:46px;height:46px;border:1px solid ${PIN};background:#fff"></span>`).join('')}</div>`], 12)), 2).replace(`width:${K.W}px`, 'width:640px'), { st: 'padding:10px 12px' }); });
    const x = nimi(0), full = 3 * 2 * 2, need = 12 - Math.min(12, sB), cap = B.flat().every((q) => q <= 2);
    const TK = (k) => K.yksi([`${x.n} haluaa, että joka ruudussa on ${k} kuutiota. Montako kuutiota pitää lisätä?`, `Rakennuksesta tehdään tasakorkea: joka ruutuun tulee ${k} kuutiota. Montako kuutiota puuttuu?`, `${x.n} tekee joka ruutuun ${k} kuution tornin. Montako kuutiota hän lisää rakennukseen?`, `Kun joka ruudussa on ${k} kuutiota, rakennus on valmis. Montako kuutiota vielä tarvitaan?`, `${x.n} täyttää rakennuksen niin, että joka ruudussa on ${k} kuutiota. Montako kuutiota hän hakee lisää?`], 'taysi');
    const T = cap && need > 0 ? [TK(2), full - sB, `6 · 2 − ${sB} = ${full - sB}`] : [TK(3), 18 - sB, `6 · 3 − ${sB} = ${18 - sB}`];
    const p3 = part('Päättele ja laske.', () => { page().printed.push(riveina(B)); return card([suunnitelma(B, ''), col([text(T[0], { w: 420 }), row([text('Vastaus:'), eq(`[${T[1]}] kuutiota`, { plain: 1, w: 50, why: T[2] })], 8)], 9)], { st: 'padding:10px 14px;gap:26px' }); });
    const [cl, cr, cw] = [['Suunnitelmasta voi päätellä, miltä rakennus näyttää takaa.', 'kyllä', 'kyllä: luvut kertovat jokaisen tornin korkeuden'], ['Jos kuutioita on yhtä monta, rakennukset ovat samanlaisia.', 'ei', 'ei: samat kuutiot voi pinota monella tavalla'], ['Kaksi erilaista rakennusta voi näyttää edestä samalta.', 'kyllä', 'kyllä: edestä näkyy vain korkein torni jokaisesta pystyrivistä'], ['Ruutujen määrä kertoo, montako kuutiota rakennuksessa on.', 'ei', 'ei: ruudussa voi olla monta kuutiota tai ei yhtään'], ['Rakennuksessa voi olla kuutioita, jotka eivät näy edestä.', 'kyllä', 'kyllä: korkean tornin takana voi olla matalampi torni']][page().v % 5];
    const p4 = part(`${nimi(1).n} sanoo: ”${cl}” Pitääkö se paikkansa? Perustele.`, () => col([choice(['kyllä', 'ei'], cr, { w: 88, fact: { vaite: cl } }), lines(2, '', cw)], 5));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G2-964 */
const S5 = 19; // px of one square on this page
const vali = (p) => p.map(([x, y], i) => { const q = p[(i + 1) % p.length]; return Math.hypot(q[0] - x, q[1] - y); });
const NELIO = (a) => [[0, 0], [a, 0], [a, a], [0, a]], SK = (a, b) => [[0, 0], [a, 0], [a, b], [0, b]], KOLMIO = (a, b) => [[0, 0], [0, b], [a, b]];
const at = (P, x, y) => P.map(([a, b]) => [a + x, b + y]);
const paperi = (c, r, o, s = S5) => shows(A.paper(c, r, s, o), { paperi: [c, r], figs: (o.figs || []).map((f) => f[0]) });
const ruutuT = {
  mode: 'ruutukuviot', title: 'Piirrä kuviot ruutupaperille',
  how: {
    1: 'Lapsi laskee mallista, montako ruutua sivu on, ja merkitsee ensin kärjet pisteinä. Sivut piirretään viivaimella.',
    2: 'Lapsi piirtää ensin alimman sivun ja laskee siitä ruutuja ylöspäin. Piirustuksen paikka paperilla on vapaa.',
    3: 'Neliön kaikki sivut ovat yhtä pitkiä. Lapsi tarkistaa jokaisen kuvion laskemalla sivujen ruudut.',
  },
  know: 'Neliöllä ja suorakulmiolla on neljä suoraa kulmaa. Neliön kaikki sivut ovat yhtä pitkiä. Kolmiolla on kolme kärkeä.',
  fn(level) {
    const blue = { c: C.blueD, w: 3 };
    if (level === 1) {
      const a = kopio([4, 3, 5, 2, 5]), W5 = [[7, 4], [5, 2], [7, 3], [6, 4], [8, 3]], K5 = [[4, 3], [6, 4], [5, 3], [7, 4], [6, 3]], b = W5[(page().v - 1) % 5], c = K5[(page().v - 1) % 5], L = shuffle([['neliö', NELIO(a)], ['suorakulmio', SK(...b)], ['kolmio', KOLMIO(...c)]]);
      const p1 = part('Piirrä samanlainen kuvio viereen. Aloita rastista.', () => col(L.map(([n, P], i) => { const l = lab(i); note(`${n}, sivut kuten mallissa`); return card([l, paperi(32, 6, { figs: [[at(P, 1, 1), blue]], marks: [[18, 1, '']] })], { st: 'padding:8px 10px' }); }), 7));
      const [nn, ns, nk] = kopio([[2, [5, 3], [4, 3]], [3, [4, 2], [5, 2]], [2, [5, 2], [3, 3]], [3, [3, 2], [5, 3]], [2, [4, 3], [4, 2]]]), N = shuffle([[NELIO(nn), 'neliö'], [SK(...ns), 'suorakulmio'], [KOLMIO(...nk), 'kolmio']]);
      const p2 = part('Mikä nimi kertoo kuviosta tarkimmin? Ympyröi.', () => cols(N.map(([P, n], i) => card([lab(i), paperi(P[1][0] || P[2][0], 3, { figs: [[P, blue]], m: 2 }, 13), choice(['neliö', 'suorakulmio', 'kolmio'], n, { stack: 1, w: 98, fs: 14, fact: { kuvio: P } })], { st: 'padding:8px 6px;gap:6px' })), 3));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const [a, b, c] = kopio([[5, [8, 3], [4, 6]], [4, [7, 5], [6, 3]], [6, [9, 2], [5, 4]], [3, [6, 5], [7, 4]], [7, [5, 3], [4, 5]]]);
      const T = shuffle([[`neliö, jonka sivu on ${a} ruutua`, `neliö ${a} × ${a} ruutua`], [`suorakulmio: leveys ${b[0]} ruutua, korkeus ${b[1]} ruutua`, `suorakulmio ${b[0]} × ${b[1]} ruutua`], [`kolmio, jonka suoran kulman sivut ovat ${c[0]} ja ${c[1]} ruutua`, `suorakulmainen kolmio, sivut ${c[0]} ja ${c[1]} ruutua`]]);
      const p1 = part('Piirrä kuviot viivaimella.', () => card(col([...T.map(([t, k], i) => { const l = lab(i); note(k); return row([l, text(t)], 6); }), paperi(33, 13, {})], 6), { st: 'padding:10px 12px' }));
      const P = shuffle(kopio([[NELIO(5), SK(7, 4), SK(4, 5)], [NELIO(3), SK(6, 3), SK(2, 5)], [NELIO(4), NELIO(2), SK(5, 4)], [NELIO(5), SK(7, 3), SK(3, 4)], [NELIO(4), SK(6, 5), SK(3, 5)]])).map((q, i) => [q, [[0, 1, 2], [3, 0, 1], [1, 2, 3], [2, 3, 0]][(i + page().v) % 4]]);
      const p2 = part('Yksi sivu puuttuu. Piirrä se ja kirjoita kuvion tarkin nimi.', () => cols(P.map(([Q, k], i) => { const nm = new Set(vali(Q)).size === 1 ? 'neliö' : 'suorakulmio', q = at(Q, 1, 1), pts = [...k.map((j) => q[j]), q[(k[2] + 1) % 4]]; return card(col([row([lab(i), paperi(9, 7, { figs: [[pts, { ...blue, open: 1 }]] })], 6), box(nm, { w: 150, h: 34, why: `${nm} = ${nm}` }), (note(nm), '')], 7, 'align-items:center;width:100%').replace('data-m2-key=', `${K.fact({ kuvio: Q })} data-m2-key=`), { st: 'padding:9px 6px' }); }), 3));
      return { html: [p1, p2] };
    }
    const n = kopio([18, 16, 24, 12, 20]), D = { 20: '20 × 1, 10 × 2, 5 × 4', 12: '12 × 1, 6 × 2, 4 × 3', 16: '16 × 1, 8 × 2, 4 × 4', 18: '18 × 1, 9 × 2, 6 × 3', 24: '24 × 1, 12 × 2, 8 × 3, 6 × 4' }[n];
    const p1 = part(`Piirrä kaksi erilaista suorakulmiota. Kummankin sisällä on ${n} ruutua.`, () => { note(`kaksi näistä: ${D}`); return card(shows(paperi(33, 9, {}), { ala: n }), { st: 'padding:9px 12px' }); });
    const x = ri(3, 6), y = many(1, () => { const z = ri(2, 6); return z === x ? null : z; })[0], M = [1, 2], P = [[M[0], M[1]], [M[0] + x, M[1]], [M[0] + x, M[1] + y]];
    const p2 = part('Kuvasta näkyy kolme kärkeä. Merkitse neljäs kärki ja piirrä suorakulmio.', () => { note(`neljäs kärki: ${y} ruutua pisteestä A alaspäin`); return card([paperi(14, 9, { marks: P.map((p, i) => [p[0], p[1], 'ABC'[i], i === 2 ? 14 : 0, i === 2 ? 4 : -14]) }), col([row([text('Sivu AB', { w: 80 }), eq(`[${x}] ruutua`, { plain: 1, w: 46, key: `AB = ${x} ruutua`, why: `${x} = ${x}` })], 6), row([text('Sivu BC', { w: 80 }), eq(`[${y}] ruutua`, { plain: 1, w: 46, key: `BC = ${y} ruutua`, why: `${y} = ${y}` })], 6), row([text('Matka ympäri', { w: 118 }), eq(`[${2 * (x + y)}] ruutua`, { plain: 1, w: 46, key: `ympäri ${2 * (x + y)} ruutua`, why: `2 · (${x} + ${y}) = ${2 * (x + y)}` })], 6)], 8)], { st: 'padding:9px 12px;gap:28px' }); });
    const a = nimi(0), V = [['Neliö on myös suorakulmio.', 'kyllä', 'kyllä: neliössä on neljä suoraa kulmaa, ja se riittää suorakulmioon'], ['Jokainen suorakulmio on neliö.', 'ei', 'ei: neliön kaikkien sivujen pitää olla yhtä pitkiä, suorakulmion ei'], ['Neliön kaikki sivut ovat yhtä pitkät.', 'kyllä', 'kyllä: siitä neliön tunnistaa, kun kaikki kulmatkin ovat suoria'], ['Jos kuviossa on neljä sivua, se on aina suorakulmio.', 'ei', 'ei: suorakulmion kaikkien kulmien pitää olla suoria'], ['Suorakulmion kaikki kulmat ovat suoria.', 'kyllä', 'kyllä: siitä suorakulmio on saanut nimensä']][page().v % 5], p3 = part(`${a.n} sanoo: ”${V[0]}” Onko ${a.n} oikeassa? Perustele.`, () => col([choice(['kyllä', 'ei'], V[1], { w: 88, fact: { vaite: V[0] } }), lines(3, '', V[2])], 6));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G2-963 */
/** a point, a jana with end marks, a suora that runs past its points, a puolisuora; w px, slope a */
function viivaKuva(k, o = {}) {
  const w = o.w || 196, h = o.h || 62, a = o.a === undefined ? 0 : o.a, L = o.labs || [], y = (x) => h / 2 + 4 - (x - w / 2) * a, P = (x, l) => G.circ(x, y(x), 4, { f: PIN, c: PIN }) + (l ? G.txt(x, y(x) - 15, l, 16) : ''), x1 = o.x1 || 34, x2 = o.x2 || w - 34; let b = '';
  if (k === 'piste') b = P(w / 2, L[0]);
  if (k === 'jana') b = G.line(x1, y(x1), x2, y(x2), { w: 2.6 }) + P(x1, L[0]) + P(x2, L[1]);
  if (k === 'suora') b = G.line(3, y(3), w - 3, y(w - 3), { w: 2.6, cap: 'butt' }) + (L.length ? P(x1, L[0]) + P(x2, L[1]) : '') + (o.nimi ? G.txt(w - 16, y(w - 16) - 15, o.nimi, 17) : '');
  if (k === 'puolisuora') b = G.line(x1, y(x1), w - 3, y(w - 3), { w: 2.6, cap: 'butt' }) + P(x1, L[0]);
  return shows(svg(w, h, b, { attr: ' data-lcs-prim="sk-art"' }), { viiva: k });
}
const JK = [['A', 'B'], ['C', 'D'], ['E', 'F'], ['P', 'R'], ['K', 'L'], ['M', 'N']];
const janaT = {
  mode: 'jana', title: 'Piste, jana ja suora',
  how: {
    1: 'Kysy joka kuvasta: jatkuuko viiva päätepisteen yli? Janalla on kaksi päätepistettä, suoralla ei ole yhtään.',
    2: 'Suora piirretään viivaimella pisteiden yli paperin reunaa kohti. Jana loppuu tarkasti päätepisteisiin.',
    3: 'Lapsi luettelee janat järjestelmällisesti: ensin kaikki, jotka alkavat ensimmäisestä pisteestä, sitten seuraavasta. Puolisuoralla on alkupiste mutta ei loppupistettä.',
  },
  know: { 1: 'Janalla on kaksi päätepistettä. Suora jatkuu loputtomasti molempiin suuntiin, joten kuvassa siitä näkyy vain osa.', 2: 'Jana nimetään päätepisteiden mukaan, esimerkiksi jana KL. Tulosta sivu ilman pienennystä (100 %), jotta janat ovat oikean mittaisia.', 3: 'Puolisuora alkaa pisteestä ja jatkuu loputtomasti yhteen suuntaan. Jana AB ja jana BA ovat sama jana.' },
  fn(level) {
    if (level === 1) {
      const KIND = shuffle([...shuffle(['piste', 'jana', 'suora']), 'jana', 'suora', pick(['jana', 'suora', 'piste'])]), jk = shuffle(JK);
      const p1 = part('Onko kuvassa piste, jana vai suora? Ympyröi.', () => cols(KIND.map((k, i) => card(col([row([lab(i), viivaKuva(k, { w: 176, a: k === 'piste' ? 0 : [0, 0.14, -0.16][ri(0, 2)], labs: k === 'suora' ? [] : jk[i], nimi: k === 'suora' ? 'smnt'[i % 4] : '' })], 4), choice(['piste', 'jana', 'suora'], k, { gap: 5, w: 62, fs: 16, fact: { viiva: k } })], 8), { st: 'padding:9px 7px' })), 3));
      const X = [0, 1, 2, 3, 4, 5].map((i) => [3 + i * 5 + ri(0, 2), ri(1, 5)]), nm = shuffle('ABCDEFGH'.split('')).slice(0, 6);
      const p2 = part(`Piirrä viivaimella jana ${nm[0]}${nm[2]} ja jana ${nm[3]}${nm[5]}.`, () => { note(`jana ${nm[0]}${nm[2]} päättyy pisteisiin ${nm[0]} ja ${nm[2]}, jana ${nm[3]}${nm[5]} pisteisiin ${nm[3]} ja ${nm[5]}`); return card(shows(A.paper(33, 7, 19.5, { marks: X.map((p, i) => [p[0], p[1], nm[i], 13, -7]) }), { janat: [nm[0] + nm[2], nm[3] + nm[5]] }), { st: 'padding:9px 12px' }); });
      const TF = [['Janalla on kaksi päätepistettä.', 1], ['Suora jatkuu loputtomasti molempiin suuntiin.', 1], ['Suoralla on kaksi päätepistettä.', 0], ['Janan pituuden voi mitata viivaimella.', 1], ['Suoran pituuden voi mitata viivaimella.', 0], ['Jana jatkuu loputtomasti.', 0]], q = kopio([[TF[0], TF[2]], [TF[1], TF[4]], [TF[3], TF[5]], [['Janan pituus voi olla 6 cm.', 1], ['Piste on viiva.', 0]], [['Suoralla ei ole päätepisteitä.', 1], ['Jana on aina lyhyempi kuin 10 cm.', 0]]]);
      const p3 = part('Onko lause totta? Ympyröi.', () => col(shuffle(q).map(([t, k], i) => card([lab(i), text(t, { w: 400 }), choice(['kyllä', 'ei'], k ? 'kyllä' : 'ei', { w: 72, gap: 7, fact: { vaite: t } })], { h: 48, st: 'padding:6px 10px' })), 6));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const L = many(3, () => { const n = ri(4, 10); return n; }, (x) => x), jk = shuffle(JK);
      const p1 = part('Nimeä jana ja mittaa se.', () => col(L.map((n, i) => { const l = lab(i), nm = jk[i].join(''); page().printed.push(...jk[i]); return card([l, `<div style="width:424px;flex-shrink:0">${shows(A.segment(n * 10, { labs: jk[i] }), { jana: n * 10 })}</div>`, text('jana'), box(nm, { w: 52, why: `${nm} = ${nm}` }), eq(`[${n}] cm`, { plain: 1, w: 42, gap: 4, key: `${nm} = ${n} cm (tai ${[...jk[i]].reverse().join('')})`, why: `${n} cm = ${n * 10} mm` })], { h: 56, st: 'padding:6px 8px;gap:6px' }); }), 7));
      const nm = shuffle('ABCDEFGH'.split('')).slice(0, 5), X = [[3, 2], [9, 6], [14, 1], [21, 5], [29, 2]].map(([x, y]) => [x + ri(0, 2), y + ri(0, 1)]);
      const p2 = part('Piirrä viivaimella.', () => { const st = [`jana ${nm[0]}${nm[1]}`, `suora, joka kulkee pisteiden ${nm[2]} ja ${nm[3]} kautta`, `jana ${nm[3]}${nm[4]}`]; return card(col([row(st.map((t, i) => { const l = lab(i); note(i === 1 ? 'suora jatkuu molempien pisteiden yli' : t); return row([l, text(t)], 4); }), 18), shows(A.paper(33, 8, 19.5, { marks: X.map((p, i) => [p[0], p[1], nm[i], 13, -7]) }), { piirra3: st })], 8), { st: 'padding:10px 12px' }); });
      const S = many(4, (i) => { const n = ri(3, 9), z = pick('ABCDEFG'.split('')); return [[`Viiva, jonka pituus on ${n} cm`, 'jana'], ['Viiva, joka jatkuu loputtomasti molempiin suuntiin', 'suora'], [`Kohta ${z}, jossa kaksi viivaa leikkaa toisensa`, 'piste'], [`Viiva, jolla on kaksi päätepistettä`, 'jana']][i]; }, (x) => x[0]);
      const p3 = part('Mistä lause kertoo? Ympyröi.', () => col(shuffle(S.slice(0, 3)).map(([t, k], i) => card([lab(i), text(t, { w: 380 }), choice(['piste', 'jana', 'suora'], k, { w: 70, gap: 7, fact: { maaritelma: t } })], { h: 50, st: 'padding:6px 10px' })), 6));
      return { html: [p1, p2, p3] };
    }
    const KIND = shuffle(['jana', 'suora', 'puolisuora']), jk = shuffle(JK);
    const p1 = part('Puolisuora alkaa pisteestä ja jatkuu yhteen suuntaan. Mikä on kuvassa? Kirjoita nimi.', () => cols(KIND.map((k, i) => card(col([row([lab(i), viivaKuva(k, { w: 176, a: [0, 0.12, -0.12][i], labs: k === 'suora' ? [] : jk[i], nimi: k === 'suora' ? 's' : '' })], 4), box(k, { w: 140, h: 34, why: `${k} = ${k}` }), (note(k), '')], 8, 'align-items:center;width:100%').replace('data-m2-key=', `${K.fact({ viiva: k })} data-m2-key=`), { st: 'padding:9px 7px' })), 3));
    const pts = kopio(['ABCD', 'ABC', 'KLMN', 'PRS', 'EFGH']).split(''), n4 = pts.length, all = []; pts.forEach((p, i) => pts.slice(i + 1).forEach((q) => all.push(p + q)));
    const p2 = part('Etsi kuvasta kaikki janat ja luettele ne.', () => { page().printed.push(...pts); const X = n4 === 4 ? [40, 170, 330, 560] : [60, 250, 540]; note(all.join(', ')); return card(col([shows(svg(620, 56, G.line(X[0], 36, X[n4 - 1], 36, { w: 2.6 }) + pts.map((p, i) => G.circ(X[i], 36, 4.5, { f: PIN, c: PIN }) + G.txt(X[i], 14, p, 17)).join(''), { attr: ' data-lcs-prim="sk-art"' }), { janalla: pts }), row([text('Janat:'), `<div data-m2-box data-m2-free="1" style="width:410px;height:38px;border:2px solid ${PIN};border-radius:9px;background:#fff"></div>`, eq(`[${all.length}] janaa`, { plain: 1, w: 46, why: `${Array.from({ length: n4 - 1 }, (_, i) => n4 - 1 - i).join(' + ')} = ${all.length}` })], 8)], 8), { st: 'padding:10px 12px' }); });
    const a = nimi(0), JT = kopio([['Piste B on janalla AC. Jana AB on 8 cm ja jana BC on 3 cm. Kuinka pitkä jana AC on?', 'AC', 11, '8 + 3 = 11'], ['Piste B on janalla AC. Koko jana AC on 13 cm ja jana AB on 8 cm. Kuinka pitkä jana BC on?', 'BC', 5, '13 − 8 = 5'], ['Jana AC on 14 cm pitkä. Piste B on sen keskellä. Kuinka pitkä jana AB on?', 'AB', 7, '14 : 2 = 7'], ['Pisteet B ja C ovat janalla AD tässä järjestyksessä. Jana AB on 3 cm, jana BC 4 cm ja jana CD 2 cm. Kuinka pitkä jana AD on?', 'AD', 9, '3 + 4 + 2 = 9'], ['Piste B on janalla AC. Jana AB on 5 cm. Jana BC on 2 cm pidempi kuin jana AB. Kuinka pitkä jana AC on?', 'AC', 12, '5 + 7 = 12']]);
    const p3 = part('Päättele ja laske.', () => card([text(JT[0], { w: 440 }), eq(`${JT[1]} = [${JT[2]}] cm`, { plain: 1, w: 50, key: `${JT[1]} = ${JT[2]} cm`, why: JT[3] })], { st: 'padding:10px 12px;justify-content:space-between' }));
    const V = [['Jana AB ja jana BA ovat kaksi eri janaa.', 'ei', 'ei: päätepisteet ovat samat, joten kyseessä on sama jana'], ['Mittasin suoran. Sen pituus on 9 cm.', 'ei', 'ei: suora jatkuu loputtomasti, joten sen pituutta ei voi mitata; hän mittasi janan'], ['Kahden pisteen kautta voi piirtää vain yhden suoran.', 'kyllä', 'kyllä: jos viivain on molempien pisteiden kohdalla, sitä ei voi kääntää'], ['Janan pituuden voi mitata, mutta suoran pituutta ei.', 'kyllä', 'kyllä: janalla on kaksi päätepistettä, mutta suora jatkuu loputtomasti'], ['Kahden pisteen välille voi piirtää monta eri janaa.', 'ei', 'ei: jana kulkee suoraan pisteestä toiseen, joten niitä on vain yksi']][page().v % 5], p4 = part(`${a.n} sanoo: ”${V[0]}” Pitääkö se paikkansa? Perustele.`, () => col([choice(['kyllä', 'ei'], V[1], { w: 88, fact: { vaite: V[0] } }), lines(3, '', V[2])], 6));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-182 */
const SUUNTA = { o: ['oikealle', [1, 0]], v: ['vasemmalle', [-1, 0]], y: ['ylös', [0, -1]], a: ['alas', [0, 1]] };
/** steps [['o', 4], …] from a point → the corners */
const kulje = (p, st) => { const out = [p]; for (const [d, n] of st) { const [x, y] = out[out.length - 1]; out.push([x + SUUNTA[d][1][0] * n, y + SUUNTA[d][1][1] * n]); } return out; };
/** closed right-angled figures as steps, all inside 9 x 6 squares from the start at the top left */
const KUV = [() => { const a = ri(4, 8), b = ri(2, 5); return [['o', a], ['a', b], ['v', a], ['y', b]]; }, () => { const a = ri(5, 8), b = ri(2, 3), c = ri(2, 3), d = ri(2, a - 2); return [['o', a], ['a', b], ['v', a - d], ['a', c], ['v', d], ['y', b + c]]; }, () => { const a = ri(2, 3), b = ri(2, 3), c = ri(2, 4), d = ri(2, 3); return [['o', a], ['a', b], ['o', c], ['a', d], ['v', a + c], ['y', b + d]]; }];
const sano = ([d, n], i) => `${i ? 'Jatka siitä' : 'Piirrä pisteestä A jana'} ${n} ruutua ${SUUNTA[d][0]}.`;
const ohjeT = {
  mode: 'piirto-ohje', title: 'Piirrä ohjeen mukaan ja kirjoita oma ohje',
  how: {
    1: 'Yksi lukee ohjeen vaihe kerrallaan, toinen piirtää. Ruudut lasketaan viivaa pitkin, ei pisteitä.',
    2: 'Lapsi piirtää vaiheet järjestyksessä ja tarkistaa suoran kulman kolmioviivaimella tai paperin kulmalla. Yhden millimetrin ero on hyväksyttävä.',
    3: 'Hyvässä ohjeessa on alkupiste, suunta ja pituus joka vaiheessa. Kokeilkaa: antakaa ohje parille ja katsokaa, tuleeko sama kuvio.',
  },
  know: 'Ohje kirjoitetaan käskymuodossa: piirrä, merkitse, jatka, yhdistä. Vaiheet numeroidaan.',
  fn(level) {
    const blue = { c: C.blueD, w: 3 };
    if (level === 1) {
      const S = [((a, b) => [['o', a], ['a', b], ['v', a], ['y', b]])(...kopio([[5, 5], [5, 3], [7, 2], [6, 4], [8, 3]])), KUV[1 + (page().v % 2)]()];
      const p1 = part('Lue ohje ja piirrä. Aloita pisteestä A.', () => cols(S.map((st, i) => { const l = lab(i); note(`${st.length !== 4 ? 'kuusikulmio' : st[0][1] === st[1][1] ? 'neliö' : 'suorakulmio'}: ${st.map(([d, n]) => `${n} ${SUUNTA[d][0]}`).join(', ')}`); return card(col([row([l, text(st.length === 4 ? 'Kuvio 1' : 'Kuvio 2')], 6), ...st.map((q, j) => text(`${j + 1}. ${sano(q, j)}`, { fs: 16 })).slice(0, st.length), `<div style="flex:1"></div>`, shows(A.paper(10, 8, 26, { marks: [[1, 1, 'A', -9, -9]] }), { ohje: st })], 4, 'height:100%'), { st: 'padding:10px 10px;align-items:stretch' }); }), 2));
      const st = many(1, () => { const q = KUV[0](); return q[0][1] === q[1][1] ? null : q; }, (x) => x)[0], [d, n] = [st[0][1], st[1][1]], bad = [[['o', n], ['a', d], ['v', n], ['y', d]], [['o', d], ['a', n + 1], ['v', d], ['y', n + 1]]].filter((q) => q[0][1] !== d || q[1][1] !== n), O = seat(st, bad.slice(0, 2), spot(0, 3, 'k'));
      const p2 = part(`Mikä kuvio syntyy? ”Piirrä suorakulmio, jonka leveys on ${d} ruutua ja korkeus ${n} ruutua.” Ympyröi kirjain.`, () => card([...O.map((q, i) => col([text('ABC'[i], { st: 'text-align:center' }), shows(A.paper(9, 9, 15, { figs: [[at(kulje([0, 0], q).slice(0, 4), 0, 0), blue]] }), { kuvio: kulje([0, 0], q).slice(0, 4) })], 3, 'align-items:center')), choice(['A', 'B', 'C'], 'ABC'[O.indexOf(st)], { w: 44, stack: 1, fact: { mitat: [d, n], kuviot: O.map((q) => [q[0][1], q[1][1]]) } })], { st: 'padding:9px 16px;justify-content:space-between' }));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const v = page().v % 2, [x, y] = kopio([[8, 4], [7, 5], [6, 5], [8, 3], [9, 3]]);
      const steps = v ? [`Piirrä jana AB, jonka pituus on ${x} cm.`, 'Merkitse janan AB keskelle piste M.', `Piirrä pisteestä M ylöspäin jana MC, jonka pituus on ${y} cm. Kulma on suora.`, 'Yhdistä pisteet A ja C sekä B ja C.'] : [`Piirrä jana AB, jonka pituus on ${x} cm.`, `Piirrä pisteestä B ylöspäin jana BC, jonka pituus on ${y} cm. Kulma on suora.`, `Piirrä pisteestä A ylöspäin jana AD, jonka pituus on ${y} cm. Kulma on suora.`, 'Yhdistä pisteet C ja D.'];
      const p1 = part('Piirrä ohjeen mukaan viivaimella.', () => { note(v ? `kolmio ABC, kanta ${x} cm, korkeus ${y} cm` : `suorakulmio ABCD, ${x} cm × ${y} cm`); return card(col([...steps.map((t, i) => text(`${i + 1}. ${t}`)), shows(svg(640, 232, G.circ(60, 212, 4, { f: PIN, c: PIN }) + G.txt(44, 214, 'A', 16), { attr: ' data-lcs-prim="sk-art"' }), { piirra: [x, y] })], 3), { st: 'padding:10px 12px' }); });
      const p2 = part('Mikä kuvio syntyi? Ympyröi.', () => card(choice(seat(v ? 'kolmio' : 'suorakulmio', v ? ['neliö', 'suorakulmio'] : ['neliö', 'kolmio'], spot(0, 3, 'syntyi')), v ? 'kolmio' : 'suorakulmio', { w: 128, fact: { syntyi: v ? 'kolmio' : [x, y] } }), { h: 54 }));
      const Q = kopio([[['o', 6], ['a', 4]], [['o', 7], ['a', 3]], [['o', 5], ['a', 6]], [['a', 3], ['o', 8]], [['a', 5], ['o', 4]]]), ord = kopio([[2, 0, 3, 1], [1, 3, 0, 2], [3, 1, 0, 2], [2, 3, 1, 0], [1, 0, 3, 2]]);
      const p3 = part('Ohjeen vaiheet ovat sekaisin. Numeroi ne 1–4.', () => { const T4 = [`Merkitse piste A.`, `Piirrä pisteestä A jana ${Q[0][1]} ruutua ${SUUNTA[Q[0][0]][0]}.`, `Jatka janan päästä ${Q[1][1]} ruutua ${SUUNTA[Q[1][0]][0]}.`, 'Yhdistä viimeinen piste pisteeseen A.']; note(ord.map((k) => k + 1).join(', ')); return cols(ord.map((k) => card([box(String(k + 1), { w: 42, why: `${k} + 1 = ${k + 1}` }), text(T4[k], { w: 260 })], { h: 58, st: 'padding:7px 10px' })), 2); });
      return { html: [p1, p2, p3] };
    }
    const st = KUV[1 + (page().v % 2)](), P = kulje([1, 1], st).slice(0, -1);
    const p1 = part('Kirjoita ohje, jolla pari piirtää tämän kuvion. Aloita pisteestä A.', () => card([shows(A.paper(10, 8, 25, { figs: [[P, blue]], marks: [[1, 1, 'A', -9, -8]] }), { malli: st }), lines(6, '1.', st.map(([d, n]) => `${n} ruutua ${SUUNTA[d][0]}`).join(', '), 376)], { st: 'padding:10px 12px;justify-content:space-between;align-items:flex-start' }));
    const Q = KUV[0](), miss = ri(1, 2), x = nimi(0);
    const p2 = part(`${x.g} ohjeesta puuttuu yksi tieto. Mikä? Kirjoita vaihe oikein.`, () => card(col([row([col(Q.map((q, j) => text(j === miss ? `${j + 1}. Jatka siitä ${SUUNTA[q[0]][0]}.` : `${j + 1}. ${sano(q, j)}`)), 3), shows(A.paper(10, 6, 19, { figs: [[kulje([1, 0], Q).slice(0, -1).map(([a, b]) => [a, b]), blue]], marks: [[1, 0, 'A', -11, 6]] }), { malli: Q })], 26), lines(1, `${miss + 1}.`, `Jatka siitä ${Q[miss][1]} ruutua ${SUUNTA[Q[miss][0]][0]}.`, 640)], 8), { st: 'padding:10px 12px' }));
    const p3 = part('Keksi oma kuvio. Piirrä se ja kirjoita sen ohje toiselle paperille.', () => card(shows(A.paper(33, 5, 19.5, {}), { oma: 1 }), { st: 'padding:9px 12px' }));
    return { html: [p1, p2, p3] };
  },
};
module.exports = { PAGES: { 'G2-967': kuutioT, 'G2-964': ruutuT, 'G2-963': janaT, 'G3-182': ohjeT }, KUV, kulje, SUUNTA };
