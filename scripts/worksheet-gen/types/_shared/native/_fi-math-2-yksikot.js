/**
 * _fi-math-2-yksikot.js: units of 3. luokka (batch fi-math-2, 2026-12-24).
 *   millimetri G3-638 · pituudet G3-176 · kilometri G3-639 · gramma G3-294 · desilitra G3-180
 * Lengths to measure are drawn at real size (1 cm = 96/2.54 px); the teacher page says: print at 100 %.
 */
'use strict';
const K = require('./_fi-math-2-kit.js'), G = require('./_fi-math-2-art.js');
const { part, lab, card, cols, col, row, text, box, eq, choice, lines, vast, mid, shows, pic, src, taulu, nimi, ri, pick, shuffle, many, deal, kopio, note, page, nf } = K;
const { A, kelloVaaka, dlmitat } = G;
const TULOSTA = 'Tulosta sivu ilman pienennystä (100 %), jotta pituudet ovat oikeita.';
/** value of « 2 m 30 cm » in the smallest unit of the list */
const U = { km: 1e6, m: 1000, dm: 100, cm: 10, mm: 1, kg: 1000, g: 1, l: 1000, dl: 100, cl: 10, ml: 1 };
const arvo = (s) => { let t = 0; s.replace(/\u00a0/g, ' ').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d+) (km|dm|cm|mm|kg|dl|cl|ml|m|g|l)\b/g, (_, n, u) => { t += n * U[u]; return ''; }); return t; };
const vert = (V, n = 2, h = 50) => cols(V.map(([a, b], i) => { const x = arvo(a), y = arvo(b); return card([lab(i), eq(`${a} [${x < y ? '<' : x > y ? '>' : '='}] ${b}`, { fs: 20 })], { h, st: 'padding:6px 9px;gap:6px' }); }), n);
const muunnokset = (L, o = {}) => cols(L.map((s, i) => card([lab(i), eq(s, (s.match(/\[/g) || []).length > 1 && s.length > 20 && !/dl \+/.test(s) ? { w: 50, fs: 19 } : s.length > 23 && !/= 1 k/.test(s) ? { w: 50, fs: 18 } : { w: o.w || 56, fs: 20 })], { h: o.h || 52, st: 'padding:6px 9px;gap:6px' })), o.n || 2);
const id = (s) => 'x' + s.replace(/[[\] ]/g, '');
const jarjesta = (L, w = 122) => card(col([row(['<span style="width:22px"></span>', ...L.map((x) => text(x, { fs: 20, w: w, st: 'text-align:center' }))], 14), row(['<span style="width:22px"></span>', eq(L.slice().sort((a, b) => arvo(a) - arvo(b)).map((x) => `[${x}]`).join(' < '), { w, fs: 20 })], 10)], 8));

/* ------------------------------------------------------------------ G3-638 */
/** a strip of n mm above a ruler with millimetres, real size */
const nauha = (n, N, f) => { const w = N * A.CM + 30; return shows(K.svg(w.toFixed(1), 60, `<rect x="8" y="3" width="${(n * A.MM).toFixed(2)}" height="16" fill="${f}" stroke="#5F584F" stroke-width="1.2"/><g transform="translate(0 23)">${G.viivain(N)}</g>`, { attr: ' data-lcs-prim="sk-art"' }), { mitta: [0, n / 10] }); };
const VARI = ['#F2C14E', '#7FB3E0', '#8CC98A', '#E9ABA5'];
const jana = (mm, labs) => shows(A.segment(mm, { labs, pad: labs ? 20 : 9 }), { jana: mm });
const millimetri = {
  mode: 'millimetri', title: 'Millimetri: mittaa ja piirrä tarkasti',
  how: {
    1: 'Lapsi lukee ensin täydet senttimetrit ja laskee sitten pienet viivat eteenpäin. Pidempi viiva auttaa: se on viiden millimetrin kohdalla.',
    2: 'Janan pää asetetaan viivaimen nollan kohdalle, ei viivaimen reunan kohdalle. Yhden millimetrin ero on hyväksyttävä.',
    3: 'Lapsi mittaa jokaisen sivun erikseen ja kirjoittaa mitat ennen yhteenlaskua. Yhden millimetrin ero sivua kohti on hyväksyttävä.',
  },
  know: `Yksi senttimetri on 10 millimetriä. ${TULOSTA}`,
  fn(level) {
    if (level === 1) {
      const L = many(3, (i) => ri(3, 11) * 10 + [5, ri(1, 4), ri(6, 9)][i], (x) => Math.floor(x / 10));
      const p1 = part('Kuinka pitkä nauha on? Lue viivaimesta.', () => col(shuffle(L).map((n, i) => card(col([row([lab(i), nauha(n, 13, VARI[i])], 8), row([eq(`[${Math.floor(n / 10)}] cm [${n % 10}] mm = [${n}] mm`, { w: 50, fs: 20 })], 0, 'padding-left:32px')], 6), { st: 'padding:8px 10px' })), 8));
      const M = many(6, (i) => { const c = ri(2, 14), m = ri(1, 9); return [`${c} cm = [${c * 10}] mm`, `${c * 10} mm = [${c}] cm`, `${c} cm ${m} mm = [${c * 10 + m}] mm`][i % 3]; }, id);
      const p2 = part('Muunna. 1 cm = 10 mm', () => muunnokset(shuffle(M)));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const L = many(4, () => { const n = ri(28, 128); return n % 10 === 0 ? null : n; }, (x) => Math.floor(x / 10)), O = [['A', 'B'], ['C', 'D'], ['E', 'F'], ['G', 'H']];
      const p1 = part('Mittaa jana viivaimella.', () => col(L.map((n, i) => card([lab(i), `<div style="width:514px;flex-shrink:0">${jana(n, O[i])}</div>`, eq(`[${n}] mm`, { plain: 1, w: 56, why: `${Math.floor(n / 10)} cm ${n % 10} mm = ${n} mm` })], { h: 52, st: 'padding:5px 9px;gap:6px' })), 6));
      const D = many(3, () => { const n = ri(35, 115); return n % 10 === 0 || L.includes(n) ? null : n; }, (x) => Math.floor(x / 10));
      const p2 = part('Piirrä jana. Aloita pisteestä.', () => col(D.map((n, i) => { const s = i === 1 ? `${n} mm` : i === 0 ? `${Math.floor(n / 10)} cm ${n % 10} mm` : `${n} mm`; const l = lab(i); note(`janan pituus on ${s}`); return card([l, text(s, { w: 112, fs: 20 }), shows(K.svg(480, 34, `<circle cx="8" cy="17" r="4" fill="${K.T.ink}"/>`, { attr: ' data-lcs-prim="sk-art"' }), { piirra: n })], { h: 54, st: 'padding:5px 9px' }); }), 6));
      const p3 = part('Kirjoita väliin <, > tai =.', () => vert(shuffle(many(4, (i) => { const c = ri(3, 9), m = ri(2, 9); return c === m ? null : [[`${c} cm ${m} mm`, `${c * 10 + m} mm`], [`${c} cm ${m} mm`, `${m * 10 + c} mm`], [`${c * 10 + m} mm`, `${c + 1} cm`], [`${c} cm`, `${c}${m} mm`]][i]; }, (x) => x[0])), 2, 46));
      return { html: [p1, p2, p3] };
    }
    // a triangle with sides of whole millimetres at real size (a right angle, so that the third side is exact enough)
    const [a, b, c] = [[45, 60, 75], [33, 56, 65], [39, 52, 65], [36, 77, 85], [48, 55, 73]][(page().v - 1) % 5], u = A.MM;
    const tri = shows(A.figure({ pts: [[0, 0], [0, a], [b, a]], names: ['A', 'B', 'C'], right: [1] }, u, { pad: 32 }), { kolmio: [a, b, c] });
    const p1 = part('Mittaa kolmion sivut. Laske, kuinka pitkä matka on kolmion ympäri.', () => card([tri, col([...[['Sivu AB', a], ['Sivu BC', b], ['Sivu CA', c]].map(([t, x]) => row([text(t, { w: 88 }), eq(`[${x}] mm`, { plain: 1, w: 54, key: `${t.replace('S', 's')} ${x} mm`, why: `${x} mm + 0 mm = ${x} mm` })], 6)), row([text('Yhteensä', { w: 88 }), eq(`[${a + b + c}] mm`, { plain: 1, w: 60, key: `yhteensä ${a + b + c} mm`, why: `${a} + ${b} + ${c} = ${a + b + c}` })], 6)], 6)], { st: 'padding:8px 12px;justify-content:space-between' }));
    const n = ri(56, 98), d = ri(12, 27), big = page().v % 2;
    const p2 = part(`Mittaa jana AB. Piirrä jana CD, joka on ${d} mm ${big ? 'pidempi' : 'lyhyempi'}.`, () => card(col([row([jana(n, ['A', 'B']), eq(`AB = [${n}] mm`, { plain: 1, w: 56, key: `AB = ${n} mm`, why: `${n} mm + 0 mm = ${n} mm` })], 14), row([shows(K.svg(500, 40, `<circle cx="20" cy="20" r="4" fill="${K.T.ink}"/>` + G.txt(9, 19, 'C', 15), { attr: ' data-lcs-prim="sk-art"' }), { piirra: big ? n + d : n - d }), eq(`CD = [${big ? n + d : n - d}] mm`, { plain: 1, w: 56, key: `CD = ${big ? n + d : n - d} mm`, why: `${n} ${big ? '+' : '−'} ${d} = ${big ? n + d : n - d}` })], 4)], 8), { st: 'padding:9px 10px' }));
    const q = nimi(0), k = ri(4, 9), m = ri(2, 8), p3 = part(`${q.n} sanoo: ”${k} cm ${m} mm on ${k + m} mm.” Mikä meni väärin?`, () => col([lines(3, '', `senttimetrit pitää ensin muuttaa millimetreiksi: ${k} cm on ${k * 10} mm`), row([text('Oikein:'), eq(`${k} cm ${m} mm = [${k * 10 + m}] mm`, { w: 56 })], 8)], 7));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-176 */
const pituudet = {
  mode: 'pituudet', title: 'Metri, desimetri, senttimetri ja millimetri',
  how: {
    1: 'Näyttäkää oikeita mittoja: metri on suunnilleen aikuisen pitkä askel, desimetri kämmenen leveys, senttimetri sormen leveys ja millimetri viivaimen pienin väli.',
    2: 'Lapsi kulkee mittaportaita: alaspäin mennessä yksikkö pienenee ja luku kasvaa, joka portaalla kymmenkertaiseksi.',
    3: 'Muuttakaa kaikki pituudet ensin samaan yksikköön. Kun yksiköitä on kaksi, lasketaan ne erikseen ja lopuksi yhteen.',
  },
  know: '1 m = 10 dm = 100 cm = 1 000 mm. Desimetri on hyvä mitta esimerkiksi laatikoille ja kirjoille.',
  fn(level) {
    const TA = [['kynän pituus', 'cm'], ['junan pituus', 'm'], ['muurahaisen pituus', 'mm'], ['luokkahuoneen pituus', 'm'], ['kynnen paksuus', 'mm'], ['kirjan leveys', 'cm'], ['bussin pituus', 'm'], ['riisinjyvän pituus', 'mm'], ['lautasen leveys', 'cm']];
    const S = [['m', 'dm', 10], ['dm', 'cm', 10], ['cm', 'mm', 10], ['m', 'cm', 100]];
    if (level === 1) {
      const D = shuffle(['m', 'cm', 'mm'].flatMap((u) => deal(TA.filter((t) => t[1] === u), 2, u)));
      const p1 = part('Millä yksiköllä mittaisit? Ympyröi.', () => cols(D.map(([t, u], i) => card(col([row([lab(i), text(t)], 6), choice(['mm', 'cm', 'm'], u, { w: 60, gap: 8, fact: { yksikko: t } })], 7), { st: 'padding:9px 10px' })), 2));
      const p2 = part('Täydennä mittaportaat.', () => card(row(['1 m', '[10] dm', '[100] cm', '[1 000] mm'].map((s, i) => (i ? text('=', { fs: 22 }) : '') + (i ? eq(s, { plain: 1, w: i === 3 ? 76 : 56, why: `1 m = ${s.replace(/[[\]]/g, '')}` }) : text(s, { fs: 21 }))), 14, 'justify-content:center;width:100%'), { h: 62 }));
      const M = many(8, (i) => { const [a, b, k] = S[i % 4], n = ri(2, 9); return i < 4 ? `${n} ${a} = [${n * k}] ${b}` : `${n * k} ${b} = [${n}] ${a}`; }, id);
      const p3 = part('Muunna.', () => muunnokset(shuffle(M)));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const f = [() => { const m = ri(1, 4), d = ri(1, 9); return `${m} m ${d} dm = [${m * 10 + d}] dm`; }, () => { const m = ri(1, 4), c = ri(3, 95); return `${m} m ${c} cm = [${m * 100 + c}] cm`; }, () => { const d = ri(1, 9), c = ri(1, 9); return `${d} dm ${c} cm = [${d * 10 + c}] cm`; }, () => { const c = ri(2, 12), m = ri(1, 9); return `${c} cm ${m} mm = [${c * 10 + m}] mm`; }, () => { const d = ri(2, 9), c = ri(1, 9); return `${d * 10 + c} cm = [${d}] dm [${c}] cm`; }, () => { const c = ri(2, 12), m = ri(1, 9); return `${c * 10 + m} mm = [${c}] cm [${m}] mm`; }, () => { const m = ri(2, 5), c = ri(12, 95); return `${m * 100 + c} cm = [${m}] m [${c}] cm`; }, () => { const n = ri(2, 7); return `${n} dm = [${n * 100}] mm`; }];
      const p1 = part('Muunna.', () => muunnokset(shuffle(many(8, (i) => f[i](), id)), { h: 50, w: 54 }));
      const V = many(6, (i) => { const n = ri(2, 8); return [[`${n} dm`, `${n * 10} cm`], [`${n} m`, `${n * 10 + pick([-5, 8])} dm`], [`${n} cm`, `${n * 10 + pick([-4, 6])} mm`], [`1 m ${n} cm`, `1${n} dm`], [`${n} dm ${n + 1} cm`, `${n}${n + 1} mm`], [`${n * 10} dm`, `${n} m`]][i]; }, (x) => x[0]);
      const p2 = part('Kirjoita väliin <, > tai =.', () => vert(shuffle(V), 2, 48));
      const n = nimi(0), [a, c, k, d3] = kopio([[3, 0, 4, 3], [2, 60, 0, 0], [5, 0, 2, 4], [3, 25, 0, 0], [4, 75, 0, 0]]), T = [[`Lauta on ${a} m pitkä. ${n.n} sahaa siitä pois ${c} cm. Kuinka pitkä laudasta tulee?`, a * 100 - c, `${a} m − ${c} cm = ${a * 100 - c} cm`], [`Hyllyyn tulee ${k} laatikkoa vierekkäin. Yhden laatikon leveys on ${d3} dm ${a} cm. Kuinka leveä rivi on?`, k * (d3 * 10 + a), `${k} · ${d3 * 10 + a} = ${k * (d3 * 10 + a)}`], [`Köysi on ${a} m pitkä. ${n.n} leikkaa siitä pois ${c} cm. Kuinka pitkä köydestä tulee?`, a * 100 - c, `${a} m − ${c} cm = ${a * 100 - c} cm`], [`Seinälle tulee ${k} taulua vierekkäin. Yhden taulun leveys on ${d3} dm ${a} cm. Kuinka leveä rivi on?`, k * (d3 * 10 + a), `${k} · ${d3 * 10 + a} = ${k * (d3 * 10 + a)}`], [`${n.n} hyppää pituutta ${a} m. Seuraava hyppy on ${c} cm lyhyempi. Kuinka pitkä se on?`, a * 100 - c, `${a} m − ${c} cm = ${a * 100 - c} cm`]][page().v % 5];
      const p3 = part('Lue, laske ja vastaa senttimetreinä.', () => card([text(T[0], { w: 460 }), vast(T[1], 'cm', T[2])], { h: 76, st: 'padding:9px 10px;justify-content:space-between' }));
      return { html: [p1, p2, p3] };
    }
    const k = ri(2, 5), O = many(1, () => { const L = [`${k} dm`, `${k * 10 + ri(2, 9)} cm`, `${k * 100 - ri(1, 9) * 10} mm`, `${k * 10 - ri(11, 15)} cm`]; return new Set(L.map(arvo)).size < 4 ? null : L; }, () => 'o')[0];
    const p1 = part('Järjestä lyhimmästä pisimpään.', () => jarjesta(K.sekoita(O, arvo)));
    const f = [() => { const m = ri(1, 3), c = ri(2, 9) * 10, d = ri(1, 9); return [`${m} m ${c} cm + ${d} dm`, m * 100 + c + d * 10, 'cm']; }, () => { const c = ri(4, 9), m = ri(1, 9), z = ri(11, 28); return [`${c} cm ${m} mm + ${z} mm`, c * 10 + m + z, 'mm']; }, () => { const m = ri(2, 4), d = ri(3, 9); return [`${m} m − ${d} dm`, m * 10 - d, 'dm']; }, () => { const d = ri(3, 8), c = ri(4, 19); return [`${d} dm − ${c} cm`, d * 10 - c, 'cm']; }];
    const p2 = part('Laske. Katso, missä yksikössä vastaus kirjoitetaan.', () => muunnokset(many(4, (i) => f[i](), (x) => x[0]).map(([t, v, u]) => `${t} = [${v}] ${u}`), { h: 56, w: 60 }));
    const r = ri(2, 4), s = ri(2, 6);
    const p3 = part('Ratkaise. Kirjoita kaikki laskut.', () => card([col([text(`${K.yksi(['Lanka', 'Nauha', 'Naru', 'Köysi', 'Paperisuikale'], 'lanka')} on ${r * 3} dm pitkä. Se leikataan kolmeen yhtä pitkään osaan. Yhdestä osasta leikataan vielä pois ${s} cm. Kuinka pitkä se osa on nyt?`, { w: 340 }), vast(r * 10 - s, 'cm', `${r * 3} dm : 3 − ${s} cm = ${r * 10 - s} cm`)], 8), K.grid(14, 6)], { st: 'padding:10px 12px;justify-content:space-between' }));
    const n = nimi(0), w = K.yksi([2, 3, 4, 5, 6], 'dm'), yes = page().v % 2 === 0, p4 = part(`${n.n} sanoo: ”${w} dm on ${w * (yes ? 100 : 10)} mm.” Onko se totta? Perustele.`, () => col([choice(['kyllä', 'ei'], yes ? 'kyllä' : 'ei', { w: 88, why: yes ? `${w} dm = ${w * 100} mm` : `${w} dm > ${w * 10} mm` }), lines(2, '', `${yes ? 'kyllä' : 'ei'}: ${w} dm on ${w * 10} cm eli ${w * 100} mm`)], 6));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-639 */
/** a straight road with places and the distances between them (not to scale) */
function tie3(P, d) { const n = P.length, w = 620, x = (i) => 50 + (i * (w - 100)) / (n - 1), y = 46; let b = G.line(x(0), y, x(n - 1), y, { c: '#8D8579', w: 9 }); P.forEach((p, i) => { b += G.circ(x(i), y, 9, { f: '#FFFFFF', w: 3 }) + G.txt(x(i), 16, p, 16); if (i) b += G.txt((x(i - 1) + x(i)) / 2, y + 24, `${nf(d[i - 1])}\u00a0m`, 16, { fill: K.T.teal }); }); return shows(K.svg(w, 84, b, { attr: ' data-lcs-prim="sk-art"' }), { tie: d, paikat: P }); }
const kilometri = {
  mode: 'kilometri', title: 'Kuinka pitkä on kilometri?',
  how: {
    1: 'Miettikää tuttu kilometrin matka, esimerkiksi kotoa kouluun tai kauppaan, ja kävelkää se yhdessä. Kuinka monta minuuttia siihen meni?',
    2: 'Kun metrejä tulee tuhat täyteen, niistä saadaan kilometri. Lapsi laskee ensin metrit yhteen ja vaihtaa sitten.',
    3: 'Lapsi piirtää reitistä pienen kuvan ja merkitsee siihen matkat. Vastaus kerrotaan kilometreinä ja metreinä.',
  },
  know: 'Yksi kilometri on 1 000 metriä. Rauhallisesti kävellen kilometriin menee noin vartti.',
  fn(level) {
    if (level === 1) {
      const E = [['koulun käytävän pituus', 'm'], ['matka Helsingistä Turkuun', 'km'], ['uima-altaan pituus', 'm'], ['laivamatka Helsingistä Tallinnaan', 'km'], ['jalkapallokentän pituus', 'm'], ['junamatka Tampereelta Ouluun', 'km'], ['kotipihan leveys', 'm'], ['automatka Kuopiosta Joensuuhun', 'km']];
      const D = shuffle([...deal(E.filter((x) => x[1] === 'm'), 2, 'm'), ...deal(E.filter((x) => x[1] === 'km'), 2, 'k')]);
      const p1 = part('Kerrotko matkan metreinä vai kilometreinä? Ympyröi.', () => col(D.map(([t, u], i) => card([lab(i), text(t, { w: 340 }), choice(['metreinä', 'kilometreinä'], u === 'm' ? 'metreinä' : 'kilometreinä', { w: 122, gap: 8, fact: { yksikko: t } })], { h: 50, st: 'padding:6px 10px' })), 7));
      const M = many(6, () => ri(1, 9) * 100, (x) => x);
      const p2 = part('Täydennä yhteen kilometriin.', () => muunnokset(M.map((x) => `${x} m + [${1000 - x}] m = 1 km`), { w: 62, h: 56 }));
      const p3 = part('Muunna. 1 km = 1 000 m', () => muunnokset(shuffle(many(4, (i) => { const n = ri(2, 9); return i % 2 ? `${nf(n * 1000)} m = [${n}] km` : `${n} km = [${nf(n * 1000)}] m`; }, id)), { w: 76, h: 56 }));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const f = (i) => { const k = ri(1, 7), m = i === 2 ? ri(1, 9) * 10 : ri(1, 19) * 50; if (m % 1000 === 0) return null; return i % 2 ? `${nf(k * 1000 + m)} m = [${k}] km [${m}] m` : `${k} km ${m} m = [${nf(k * 1000 + m)}] m`; };
      const p1 = part('Muunna. 1 km = 1 000 m', () => muunnokset(shuffle(many(6, f, id)), { w: 70, h: 50 }));
      const PL = shuffle(['Koti', 'Koulu', 'Kauppa', 'Kirjasto', 'Uimaranta', 'Kioski']).slice(0, 4), d = kopio([[300, 900, 400], [800, 700, 400], [500, 800, 900], [600, 500, 400], [700, 900, 500]]);
      const G1 = { Koti: 'kotoa', Koulu: 'koululta', Kauppa: 'kaupalta', Kirjasto: 'kirjastolta', Uimaranta: 'uimarannalta', Kioski: 'kioskilta' }, G2 = { Koti: 'kotiin', Koulu: 'koululle', Kauppa: 'kaupalle', Kirjasto: 'kirjastolle', Uimaranta: 'uimarannalle', Kioski: 'kioskille' }, s = d[0] + d[1] + d[2];
      const Km = (a, b, x, w, i) => card([lab(i), text(`Matka ${G1[PL[a]]} ${G2[PL[b]]}`, { w: 270 }), eq(`[${nf(x)}] m${x > 1000 ? ` = [${Math.floor(x / 1000)}] km [${x % 1000}] m` : ''}`, { plain: x < 1001 ? 1 : 0, w: 66, fs: 20, why: w }).replace('data-m2-plain="0"', '')], { h: 54 });
      const p2 = part('Katso karttaa. Kuinka pitkä matka on?', () => col([mid(tie3(PL, d)), Km(0, 2, d[0] + d[1], `${d[0]} + ${d[1]} = ${d[0] + d[1]}`, 0), Km(1, 3, d[1] + d[2], `${d[1]} + ${d[2]} = ${d[1] + d[2]}`, 1), Km(0, 3, s, `${d[0]} + ${d[1]} + ${d[2]} = ${s}`, 2)], 7));
      const V = many(4, (i) => { const k = ri(2, 6); return [[`${k} km`, `${k * 100} m`], [`${k} km 50 m`, `${nf(k * 1000 + 500)} m`], [`${nf(k * 1000 + 200)} m`, `${k} km 200 m`], [`${k * 100} m`, `1 km`]][i]; }, (x) => x[0]);
      const p3 = part('Kirjoita väliin <, > tai =.', () => vert(shuffle(V), 2, 48));
      return { html: [p1, p2, p3] };
    }
    const n = nimi(0), m = nimi(1), [L, k, w] = kopio([[1500, 3, 800], [2500, 2, 900], [1200, 3, 600], [2300, 2, 500], [1400, 2, 700]]), tot = L * k, km = (x) => `${Math.floor(x / 1000)} km${x % 1000 ? ` ${x % 1000} m` : ''}`;
    const days = 5, q = 2 * w * days;
    const p1 = part('Lue, laske ja vastaa.', () => col([
      card(col([row([lab(0), text(K.yksi([['Latu', 'hiihtää'], ['Pururata', 'juoksee'], ['Luontopolku', 'kävelee'], ['Pyöräreitti', 'ajaa'], ['Reitti järven ympäri', 'kulkee']].map((w) => `${w[0]} on ${km(L)} pitkä. ${n.n} ${w[1]} sen ${k} kertaa. Kuinka pitkän matkan ${n.n} ${w[1]}?`), 'reitti'), { w: 600 })]), row([eq(`[${nf(tot)}] m = [${Math.floor(tot / 1000)}] km [${tot % 1000}] m`, { w: 70, fs: 20, why: `${k} · ${L} = ${tot}` })], 0, 'padding-left:32px')], 7)),
      card(col([row([lab(1), text(`${K.yksi([`${m.g} koulumatka on ${w} m. ${m.n} kävelee kouluun`, `Kotoa kirjastoon on ${w} m. ${m.n} kävelee kirjastoon`, `Kotoa leikkipuistoon on ${w} m. ${m.n} kävelee leikkipuistoon`, `Kotoa uimarannalle on ${w} m. ${m.n} kävelee uimarannalle`, `Kotoa kentälle on ${w} m. ${m.n} kävelee kentälle`], 'matka')} ja takaisin viitenä päivänä. Kuinka pitkä matka siitä tulee?`, { w: 600 })]), row([eq(`[${nf(q)}] m = [${Math.floor(q / 1000)}] km [${q % 1000}] m`, { w: 70, fs: 20, why: `${days} · 2 · ${w} = ${q}` })], 0, 'padding-left:32px')], 7))], 8));
    const [sa, s, on = 'askelta', gen = 'askeleen'] = kopio([['Kun lapsi kävelee sata askelta', 50], ['Kun lapsi juoksee sata askelta', 100], ['Kun lapsi kävelee sata lyhyttä askelta', 40], ['Kun taapero kävelee sata askelta', 25], ['Kun lapsi luistelee sata potkua', 200, 'potkua', 'potkun']]), v = 1000 / s;
    const p2 = part(`Kuinka monta ${on} on kilometrissä?`, () => card(col([text(`${sa}, hän etenee noin ${s} metriä. Kuinka monta sadan ${gen} matkaa mahtuu kilometriin? Montako ${on} kilometrissä on?`, { w: 640 }), row([eq(`1 000 m : ${s} m = [${v}]`, { w: 54, fs: 20 }), eq(`[${v}] · 100 = [${nf(v * 100)}]`, { w: 70, fs: 20 }), text(on)], 20)], 8)));
    const x = nimi(2), a = K.yksi([2, 3, 4, 5, 6], 'km'), p3 = part(`${x.n} sanoo: ”${a} km 50 m on ${a}50 metriä.” Mikä meni väärin?`, () => col([lines(2, '', `yksi kilometri on 1 000 metriä, joten ${a} km on ${nf(a * 1000)} m`), row([text('Oikein:'), eq(`${a} km 50 m = [${nf(a * 1000 + 50)}] m`, { w: 74 })], 8)], 7));
    const O = [`${a} km`, `${nf(a * 1000 + 100)} m`, `${a * 100} m`, `${a} km 50 m`];
    const p4 = part('Järjestä lyhimmästä pisimpään.', () => jarjesta(K.sekoita(O, arvo)));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-294 */
const TAV = [['voipaketti', 500, 'g', 'At the Supermarket/butter'], ['jauhopussi', 2, 'kg'], ['omena', 150, 'g', 'fruits/apple'], ['polkupyörä', 14, 'kg', 'vehicles/bicycle'], ['kynä', 6, 'g', 'classroom/pencil'], ['mansikka', 15, 'g', 'fruits/strawberry'], ['kissa', 4, 'kg', 'animals/cat'], ['kurpitsa', 3, 'kg', 'vegetables/pumpkin'], ['banaani', 200, 'g', 'fruits/banana'], ['aikuinen ihminen', 70, 'kg'], ['kananmuna', 60, 'g'], ['pesukone', 65, 'kg']];
const gramma = {
  mode: 'gramma', title: 'Gramma ja kilogramma: arvioi ja punnitse',
  how: {
    1: 'Pitäkää voipakettia toisessa kädessä ja omenaa toisessa. Lapsi arvioi ensin ja punnitsee sitten keittiövaa’alla.',
    2: 'Lapsi lukee vaa’asta ensin merkityt luvut ja päättelee, paljonko yksi väli on. Tuhat grammaa vaihdetaan kilogrammaksi.',
    3: 'Muuttakaa painot ensin grammoiksi. Punnitkaa lopuksi kotona tai luokassa kolme esinettä ja verratkaa arvioihin.',
  },
  know: 'Yksi kilogramma on 1 000 grammaa. Kaksi 500 gramman voipakettia painaa yhteensä 1 kg. Sivun painot ovat tavallisia likiarvoja.',
  fn(level) {
    if (level === 1) {
      const W = deal(TAV.filter((t) => t[3]), 6, 'w');
      const p1 = part('Kumpi yksikkö sopii? Ympyröi.', () => cols(W.map(([t, k, u, p], i) => card(col([row([lab(i), pic(p, 48), text(t)], 6), row([text(`noin ${k}`, { fs: 19 }), choice(['g', 'kg'], u, { w: 48, gap: 6, fact: { paino: t, luku: k } })], 8)], 7), { st: 'padding:9px 9px' })), 3));
      const C = shuffle(kopio([[600, 700, 800], [100, 400, 700], [300, 600, 900], [200, 500, 900], [300, 400, 500]]));
      const p2 = part('Montako grammaa vaaka näyttää?', () => cols(C.map((v, i) => card(col([row([lab(i), kelloVaaka(v, 1000, { w: 158, unit: 'g', step: 100, every: 2 })], 2), eq(`[${v}] g`, { plain: 1, w: 62, why: `${v} g + 0 g = ${v} g` })], 7, 'align-items:center;width:100%'), { st: 'padding:8px 5px' })), 3));
      const p3 = part('Täydennä yhteen kilogrammaan.', () => muunnokset(many(4, () => { const x = ri(1, 9) * 100; return C.includes(1000 - x) ? null : x; }, (x) => x).map((x) => `${x} g + [${1000 - x}] g = 1 kg`), { w: 62, h: 50 }));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const f = (i) => { const k = ri(1, 6), g = i === 2 ? ri(2, 9) * 10 : ri(1, 19) * 50; return [`${k + 1} kg = [${nf((k + 1) * 1000)}] g`, `${nf(k * 1000 + g)} g = [${k}] kg [${g}] g`, `${k} kg ${g} g = [${nf(k * 1000 + g)}] g`][i % 3]; };
      const p1 = part('Muunna. 1 kg = 1 000 g', () => muunnokset(shuffle(many(6, f, id)), { w: 70, h: 54 }));
      // food that really weighs this: [picture, how many, the weights on the other pan]
      const Q = { omena: 'fruits/apple', rypaleet: 'At the Supermarket/grapes', kukkakaali: 'vegetables/cauliflower', juusto: 'At the Supermarket/cheese', banaani: 'fruits/banana', leipa: 'At the Supermarket/bread', ananas: 'fruits/pineapple', parsakaali: 'vegetables/broccoli', voi: 'At the Supermarket/butter', kaali: 'vegetables/cabbage', porkkana: 'vegetables/carrot' };
      const B = shuffle(kopio([
        [['omena', 2, [200, 100]], ['rypaleet', 1, [200, 200]], ['kukkakaali', 1, [500, 200]]], [['juusto', 1, [100, 100]], ['banaani', 3, [500, 100]], ['leipa', 1, [500, 200]]], [['ananas', 1, [500, 500]], ['parsakaali', 1, [200, 200]], ['omena', 3, [500, 100]]],
        [['voi', 1, [500]], ['juusto', 1, [200, 100]], ['kaali', 1, [500, 500]]], [['porkkana', 2, [100, 100]], ['leipa', 1, [500, 100]], ['banaani', 2, [200, 200]]],
      ])), summa = (w) => w.reduce((x, y) => x + y);
      const p2 = part('Vaaka on tasapainossa. Kuinka paljon ruoat painavat?', () => cols(B.map(([q, m, w], i) => card(col([row([lab(i), shows(A.roberval(Array(m).fill(Q[q]), w.map((g) => ({ g, s: w.length > 2 ? 25 : 31 })), 0, src, { w: 182, h: 136 }), { punnukset: w, ruoka: q, montako: m })], 0), eq(`[${nf(summa(w))}] g`, { plain: 1, w: 66, why: `${w.join(' + ')} = ${summa(w)}` })], 6, 'align-items:center;width:100%'), { st: 'padding:7px 4px' })), 3));
      const n = nimi(0), [a, b] = kopio([[350, 400], [250, 450], [300, 350], [400, 550], [200, 450]]), S = [[`${n.n} ostaa kaksi 500 g:n voipakettia ja 2 kg:n jauhopussin. Kuinka paljon ostokset painavat?`, 3, 'kg', '2 · 500 g + 2 kg = 3 kg'], [`Kulhossa on ${a} g mansikoita ja ${b} g banaaneja. Kuinka paljon hedelmiä ja marjoja on yhteensä?`, a + b, 'g', `${a} + ${b} = ${a + b}`], [`Jauhopussissa on 2 kg jauhoja. ${n.n} käyttää ${b} g. Kuinka monta grammaa jauhoja jää?`, 2000 - b, 'g', `2 kg − ${b} g = ${2000 - b} g`], [`Yksi kananmuna painaa noin 60 g. Kuinka paljon ${a / 50} munaa painaa?`, 60 * a / 50, 'g', `${a / 50} · 60 = ${60 * a / 50}`], [`Eväsrasia painaa ${a} g ja vesipullo ${b} g. Kuinka paljon ne painavat yhteensä?`, a + b, 'g', `${a} + ${b} = ${a + b}`], [`Pussissa on 1 kg perunoita. ${n.n} käyttää niistä ${b} g. Kuinka monta grammaa perunoita jää?`, 1000 - b, 'g', `1 kg − ${b} g = ${1000 - b} g`], [`Yksi suklaapatukka painaa 50 g. Kuinka paljon ${a / 50} patukkaa painaa?`, a, 'g', `${a / 50} · 50 = ${a}`], [`${n.n} ostaa 1 kg:n porkkanapussin ja kaksi 500 g:n pastapakettia. Kuinka paljon ostokset painavat?`, 2, 'kg', '1 kg + 2 · 500 g = 2 kg'], [`Säkissä on 2 kg kissanruokaa. Kissa syö viikossa ${b} g. Kuinka monta grammaa ruokaa jää?`, 2000 - b, 'g', `2 kg − ${b} g = ${2000 - b} g`], [`Juustopala painaa 1 kg. Siitä leikataan ${b} g. Kuinka monta grammaa juustoa jää?`, 1000 - b, 'g', `1 kg − ${b} g = ${1000 - b} g`], [`Purkissa on 1 kg hunajaa. ${n.n} käyttää siitä ${b} g. Kuinka monta grammaa hunajaa jää?`, 1000 - b, 'g', `1 kg − ${b} g = ${1000 - b} g`], [`Korissa on ${b} g mustikoita ja ${a - 50} g puolukoita. Kuinka paljon marjoja korissa on?`, a + b - 50, 'g', `${b} + ${a - 50} = ${a + b - 50}`]], v = page().v;
      const p3 = part('Lue, laske ja vastaa.', () => col(((A, B) => shuffle([K.yksi(A, 'pois'), K.yksi(B, 'lisaa')]))(S.filter((s) => /−/.test(s[s.length - 1])), S.filter((s) => !/−/.test(s[s.length - 1]))).map(([t, x, u, w], i) => card([lab(i), text(t, { w: 450 }), vast(nf(x), u, w)], { h: 74, st: 'padding:8px 10px;justify-content:space-between' })), 7));
      return { html: [p1, p2, p3] };
    }
    const n = nimi(0), k = ri(2, 4), T5 = [[`Repussa on ${k} kirjaa. Yksi kirja painaa 400 g. Lisäksi repussa on 1 kg:n vesipullo. Kuinka paljon repun sisältö painaa?`, k * 400 + 1000, `${k} · 400 g + 1 kg = ${k * 400 + 1000} g`], [`Laatikossa on ${k + 2} voipakettia. Yksi voipaketti painaa 500 g. Tyhjä laatikko painaa 100 g. Kuinka paljon täysi laatikko painaa?`, (k + 2) * 500 + 100, `${k + 2} · 500 + 100 = ${(k + 2) * 500 + 100}`], [`Kassissa on ${k} jauhopussia. Yksi jauhopussi painaa 2 kg. Tyhjä kassi painaa 100 g. Kuinka paljon täysi kassi painaa?`, k * 2000 + 100, `${k} · 2 kg + 100 g = ${k * 2000 + 100} g`], [`Laatikossa on ${k + 1} pakettia pastaa. Yksi paketti painaa 500 g. Tyhjä laatikko painaa 200 g. Kuinka paljon täysi laatikko painaa?`, (k + 1) * 500 + 200, `${k + 1} · 500 + 200 = ${(k + 1) * 500 + 200}`], [`Repussa on 1 kg omenoita ja ${k} pakettia keksejä. Yksi paketti painaa 300 g. Kuinka paljon eväät painavat yhteensä?`, k * 300 + 1000, `${k} · 300 g + 1 kg = ${k * 300 + 1000} g`]][page().v % 5];
    const p1 = part('Lue ja laske. Kirjoita kaikki laskut.', () => card([col([text(T5[0], { w: 340 }), eq(`[${nf(T5[1])}] g = [${Math.floor(T5[1] / 1000)}] kg [${T5[1] % 1000}] g`, { w: 64, fs: 20, why: T5[2] })], 9), K.grid(14, 6)], { st: 'padding:10px 12px;justify-content:space-between' }));
    const [a, a1, a2, a3] = kopio([[2, 200, 50, 200], [4, 700, 70, 400], [3, 200, 50, 300], [5, 200, 20, 520], [1, 600, 60, 160]]), O = [`${a} kg`, `${nf(a * 1000 + a1)} g`, `${a} kg ${a2} g`, `${a3} g`];
    const p2 = part('Järjestä kevyimmästä painavimpaan.', () => jarjesta(K.sekoita(O, arvo)));
    const own = kopio([['penaali', 'omena', 'vihko'], ['kuppi', 'sakset', 'leipäpaketti'], ['pyyhekumi', 'kirja', 'kenkä'], ['lautanen', 'banaani', 'pipo'], ['juomapullo', 'lusikka', 'peruna']]);
    const p3 = part('Arvioi ensin. Punnitse sitten keittiövaa’alla.', () => mid(taulu([['Esine', 'Arvio', 'Paino vaa’alla'], ...own.map((x) => [x, row([box(null, { w: 90, h: 30 }), text('g')], 6, 'justify-content:center'), row([box(null, { w: 90, h: 30 }), text('g')], 6, 'justify-content:center')])], { w: 640, h: 40 })));
    const m = nimi(1), kg = K.yksi([2, 3, 4, 5, 6], 'kg'), p4 = part(`${m.n} sanoo: ”900 g on enemmän kuin ${kg} kg, koska 900 on isompi luku.” Mikä meni väärin?`, () => lines(2, '', `yksiköt ovat eri: ${kg} kg on ${nf(kg * 1000)} g, ja se on enemmän kuin 900 g`));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-180 */
const desilitra = {
  mode: 'desilitra', title: 'Litra ja desilitra',
  how: {
    1: 'Mitatkaa vettä desilitran mitalla litran kannuun ja laskekaa mitalliset. Lapsi arvioi ennen mittaamista, montako mitallista astiaan mahtuu.',
    2: 'Lapsi miettii, montako täyttä litraa desilitroista saadaan, ja kirjoittaa loput desilitroina.',
    3: 'Keittiömitoista löytyvät nämä yksiköt: ruokalusikallinen on 15 millilitraa ja teelusikallinen 5 millilitraa. Kokeilkaa vedellä, pitääkö lapsen vastaus paikkansa.',
  },
  know: { 1: 'Litran lyhenne on l ja desilitran dl. Yksi litra on 10 desilitraa.', 2: 'Litran lyhenne on l ja desilitran dl. Yksi litra on 10 desilitraa.', 3: '1 l = 10 dl, 1 dl = 10 cl = 100 ml. Ruokalusikan lyhenne on rkl ja teelusikan tl.' },
  fn(level) {
    if (level === 1) {
      const B = [['pesuallas', 'l', 10], ['juomalasi', 'dl', 2, 'kitchen tools/glass'], ['ämpäri', 'l', 10, 'beach/bucket'], ['kahvikuppi', 'dl', 1, 'kitchen tools/cup'], ['kylpyamme', 'l', 150, 'around the house/bathtub'], ['muki', 'dl', 3, 'kitchen tools/mug'], ['kattila', 'l', 3, 'kitchen tools/saucepan'], ['vedenkeitin', 'l', 2, 'around the house/kettle'], ['jogurttipurkki', 'dl', 2, 'breakfast/yoghurt']].filter((x) => x[3]);
      const D = shuffle([...deal(B.filter((x) => x[1] === 'l'), 3, 'l'), ...deal(B.filter((x) => x[1] === 'dl'), 3, 'd')]);
      const p1 = part('Kumpi yksikkö sopii? Ympyröi.', () => cols(D.map(([t, u, k, p], i) => card(col([row([lab(i), pic(p, 50), text(t, { fs: 17 })], 6), row([text(`noin ${k}`, { fs: 19 }), choice(['dl', 'l'], u, { w: 48, gap: 6, fact: { tilavuus: t, luku: k } })], 8)], 7), { st: 'padding:9px 8px' })), 3));
      const S = many(4, () => ri(4, 9), (x) => x);
      const p2 = part('Montako desilitraa on yhteensä? Montako puuttuu litrasta?', () => cols(S.map((k, i) => card(col([row([lab(i), dlmitat(k, { u: 26 })], 6), eq(`[${k}] dl + [${10 - k}] dl = 1 l`, { w: 46, fs: 20 })], 7), { st: 'padding:9px 9px' })), 2));
      const p3 = part('Muunna. 1 l = 10 dl', () => muunnokset(shuffle(many(6, (i) => { const n = ri(2, 9); return i % 2 ? `${n * 10} dl = [${n}] l` : `${n} l = [${n * 10}] dl`; }, id)), { n: 3, w: 48, h: 50 }));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const f = (i) => { const l = ri(1, 7), d = ri(1, 9); return [`${l} l ${d} dl = [${l * 10 + d}] dl`, `${l * 10 + d} dl = [${l}] l [${d}] dl`][i % 2]; };
      const p1 = part('Muunna. 1 l = 10 dl', () => muunnokset(shuffle(many(6, f, id)), { h: 54, w: 50 }));
      const g = [() => { const a = ri(1, 3), b = ri(2, 8), c = ri(1, 9 - b); return `${a} l ${b} dl + ${c} dl = [${a}] l [${b + c}] dl`; }, () => { const a = ri(1, 3), b = ri(6, 9), c = ri(5, 9); return `${a} l ${b} dl + ${c} dl = [${a + 1}] l [${b + c - 10}] dl`; }, () => { const a = ri(1, 3), c = ri(2, 8); return `${a} l − ${c} dl = [${a * 10 - c}] dl`; }, () => { const k = ri(3, 6), c = pick([2, 3, 4]); return `${k} · ${c} dl = [${k * c}] dl`; }];
      const p2 = part('Laske.', () => muunnokset(many(4, (i) => { const s = g[i](); return /\[(0|10)\] dl/.test(s) ? null : s; }, id), { h: 54, w: 46 }));
      const R = [['mustikkakeitto', [['mustikoita', 6], ['vettä', 8], ['sokeria', 1]]], ['marjakiisseli', [['marjoja', 6], ['vettä', 9], ['sokeria', 1]]], ['smoothie', [['jogurttia', 6], ['marjoja', 8], ['mehua', 2]]], ['riisipuuro', [['maitoa', 9], ['vettä', 5], ['riisiä', 2]]], ['kasviskeitto', [['kasviksia', 8], ['vettä', 9], ['kermaa', 2]]]][page().v % 5], k = ri(2, 3), n = nimi(0), liq = R[1][1];
      const p3 = part('Lue lista ja laske.', () => card([shows(taulu([[R[0].charAt(0).toUpperCase() + R[0].slice(1), 'määrä'], ...R[1].map(([a, d]) => [a, `${d} dl`])], { w: 250, h: 36 }), { resepti: R[1].map((x) => x[1]) }), col([text(`${n.n} tekee listan aineista ${k === 2 ? 'kaksinkertaisen' : 'kolminkertaisen'} määrän.`, { w: 350 }), ...[liq, R[1][0]].map(([a, d]) => row([text(a, { w: 104 }), eq(`[${d * k}] dl = [${Math.floor(d * k / 10)}] l [${d * k % 10}] dl`, { w: 42, fs: 19, why: `${k} · ${d} = ${d * k}`, key: `${a} ${d * k} dl = ${Math.floor(d * k / 10)} l ${d * k % 10} dl` })], 4))], 8)], { st: 'padding:10px 10px;justify-content:space-between;align-items:center' }));
      const V = many(3, (i) => { const l = ri(1, 4), d = ri(2, 9); return [[`${l} l ${d} dl`, `${l}${d} dl`], [`${l * 10 + d} dl`, `${l + 1} l`], [`${l} l ${d} dl`, `${l * 10 + (d > 5 ? d - 3 : d + 3)} dl`]][i]; }, (x) => x[0] + x[1]);
      const p4 = part('Kirjoita väliin <, > tai =.', () => vert(shuffle(V), 3, 50));
      return { html: [p1, p2, p3, p4] };
    }
    const p1 = part('Muunna. 1 dl = 10 cl, 1 dl = 100 ml', () => muunnokset(shuffle([`${ri(2, 9)}`, `${ri(2, 9)}`, `${ri(2, 9)}`, `${ri(2, 9)}`].map((x, i) => [`${x} dl = [${x * 100}] ml`, `${x} dl = [${x * 10}] cl`, `${x * 100} ml = [${x}] dl`, `1 dl ${x * 10} ml = [${100 + x * 10}] ml`][i])), { w: 60, h: 50 }));
    const e = [['juomalasi', '2 dl', ['2 cl', '2 l']], ['lääkelusikka', '5 ml', ['5 dl', '5 cl']], ['limupullo', '33 cl', ['33 ml', '33 l']], ['ämpäri', '10 l', ['10 dl', '10 cl']], ['hammastahnaputki', '75 ml', ['75 l', '75 dl']]];
    const p2 = part('Paljonko näihin mahtuu? Ympyröi.', () => col(deal(e, 3, 'e').map(([t, r, w], i) => { const o = K.seat(r, w, K.spot(i, 3, 'mahtuu')); return card([lab(i), text(t, { w: 230 }), choice(o, r, { w: 84, gap: 9, fact: { tilavuus: t } })], { h: 48, st: 'padding:6px 10px' }); }), 6));
    const O = kopio([['3 dl', '35 cl', '250 ml', '1 l'], ['4 dl', '45 cl', '350 ml', '1 l'], ['6 dl', '65 cl', '550 ml', '2 l'], ['2 dl', '25 cl', '150 ml', '1 l'], ['8 dl', '90 cl', '750 ml', '1 l']]);
    const p3 = part('Järjestä pienimmästä suurimpaan.', () => jarjesta(K.sekoita(O, arvo)));
    const n = nimi(0), k = ri(2, 4), [r1, r2, r3, rk] = kopio([['Marinadiin', 'soijakastiketta', 'sokeria', 4], ['Muffinitaikinaan', 'kaakaota', 'vaniljasokeria', 3], ['Keittoon', 'kermaa', 'suolaa', 2], ['Leipätaikinaan', 'siirappia', 'suolaa', 5], ['Salaatinkastikkeeseen', 'öljyä', 'hunajaa', 6]]), T = [[`${r1} tulee ${rk} ruokalusikallista ${r2} ja 1 teelusikallinen ${r3}. Kuinka monta millilitraa se on yhteensä?`, rk * 15 + 5, `${rk} · 15 + 5 = ${rk * 15 + 5}`], [`${n.n} kaataa 1 l mehua laseihin. Yhteen lasiin tulee 250 ml. Kuinka monta lasia täyttyy?`, 4, '1 l : 250 ml = 4', 'lasia'], [`Pullossa on 5 dl vettä. ${n.n} juo siitä ${k * 50} ml. Kuinka monta millilitraa jää?`, 500 - k * 50, `5 dl − ${k * 50} ml = ${500 - k * 50} ml`], [`Kastelukannussa on 1 l vettä. ${n.n} kaataa siitä kukille ${k * 100} ml. Kuinka monta millilitraa jää?`, 1000 - k * 100, `1 l − ${k * 100} ml = ${1000 - k * 100} ml`], [`${n.n} jakaa 5 dl kiisseliä kulhoihin. Yhteen kulhoon tulee 100 ml. Kuinka monta kulhoa täyttyy?`, 5, '5 dl : 100 ml = 5', 'kulhoa'], [`${n.n} juo päivässä ${k} lasillista vettä. Yhteen lasiin mahtuu 200 ml. Kuinka monta millilitraa hän juo?`, k * 200, `${k} · 200 = ${k * 200}`]], v = page().v;
    const p4 = part('Lue, laske ja vastaa. 1 rkl = 15 ml, 1 tl = 5 ml', () => col([T[0], T[1 + v % 5]].map(([t, x, w, u], i) => card([lab(i), text(t, { w: 440 }), vast(x, u || 'ml', w)], { h: 72, st: 'padding:8px 10px;justify-content:space-between' })), 7));
    return { html: [p1, p2, p3, p4] };
  },
};
module.exports = { PAGES: { 'G3-638': millimetri, 'G3-176': pituudet, 'G3-639': kilometri, 'G3-294': gramma, 'G3-180': desilitra } };
