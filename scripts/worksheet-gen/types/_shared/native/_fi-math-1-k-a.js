/** _fi-math-1-k-a.js: esiopetus pages, part a (batch fi-math-1): K-157, K-088, K-129, K-161, K-822, K-153, K-154, K-958. Kit: _fi-math-1-kit.js. */
'use strict';
const K = require('./_fi-math-1-kit.js');
const { T, W, A, SK, SP, D, rows, look, num, nOpt, pic, pOpt, dOpt, spots, yesNo, near, numOpts, deal, ri, pick, mix, seat, many, until, THING, n1, NUMS, box, draw, flex, colm, svg, tx, fact, kid, up, note, say, page } = K;
const INK = T.ink, FA = require('./_fi-math-1-art.js');
const cap = (s) => `<div class="fy-t" data-fy-box style="text-align:left;width:${W}px;line-height:22px;font-size:17px">${s}</div>`;
const PAGES = {};

/* ------------------------------------------------------------------ K-157 */
const cushion = (px) => pic('furniture/cushion', px);
const seats = (kids, empty, px, order) => { const all = mix([...kids.map((k) => kid(k, px)), ...Array.from({ length: empty }, () => cushion(px))]); return `<div data-fy-kids="${kids.length}" data-fy-empty="${empty}" style="display:grid;grid-template-columns:repeat(${all.length > 5 ? Math.ceil(all.length / 2) : all.length},${px}px);gap:3px;line-height:0">${all.join('')}</div>`; };
const kidSet = (n) => mix([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, n);
const outlines = (n, per, h) => { const w = Math.floor(W / per); return `<div data-fy-draw="1" style="display:grid;grid-template-columns:repeat(${per},${w}px);width:${W}px;row-gap:6px;line-height:0;justify-items:center">${Array.from({ length: n }, (_, i) => SP.outlineKid((i + page().v) % 5, Math.min(w - 6, h * 0.62), h)).join('')}</div>`; };
PAGES['K-157'] = {
  mode: 'montako-meita', title: 'Montako meitä on tänään?',
  how: {
    1: 'Laskekaa ensin yhdessä ylhäällä olevat lapset. Laskekaa sitten oman pienryhmän lapset: jokainen sanoo vuorollaan yhden luvun ja istuu alas. Lapsi värittää yhden hahmon jokaista ryhmän lasta kohti. Hahmoja saa jäädä yli.',
    2: 'Tyhjä tyyny tarkoittaa, että yksi lapsi on poissa. Laskekaa sitten oma ryhmä yhdessä. Lapsi värittää yhden hahmon jokaista paikalla olevaa kohti ja kirjoittaa luvun tai piirtää yhtä monta viivaa.',
    3: 'Lapsi kirjoittaa ylhäällä luvut tai piirtää yhtä monta viivaa. Selvittäkää sitten, montako oman ryhmän lasta on paikalla ja montako poissa. Lapsi värittää yhden hahmon jokaista paikalla olevaa kohti. Poissa olevien kohdalle piirretään rasti, loput hahmot jätetään tyhjiksi. Alas kirjoitetaan molemmat luvut.',
  },
  need: 'Värikynät. Jos lapsia on enemmän kuin hahmoja, laskekaa yhden pöydän tai pienryhmän lapset.',
  talk: { 1: 'Muuttuuko luku, jos vaihdamme paikkoja? Miten voimme tarkistaa sen?', 2: 'Montako lautasta tarvitsemme tänään lounaalla? Mistä sen tietää?', 3: 'Miten saamme selville, montako on poissa, jos emme muista nimiä?' },
  fn(lv) {
    const at = spots(2, 3), N = lv === 1 ? many(2, () => ri(2, 5)) : many(2, () => ri(lv === 2 ? 3 : 4, lv === 2 ? 5 : 6)), gone = lv === 1 ? [0, 0] : many(2, () => ri(1, lv === 2 ? 2 : 3));
    const top = rows([0, 1].map((i) => ({
      say: lv === 1 ? 'Montako lasta kuvassa on? Ympyröi luku.' : lv === 2 ? 'Montako lasta on poissa? Ympyröi luku.' : 'Montako lasta on paikalla? Entä montako on poissa? Kirjoita luvut.',
      key: lv === 1 ? `${N[i]}` : lv === 2 ? `${gone[i]} poissa (${N[i]} paikalla)` : `${N[i]} paikalla, ${gone[i]} poissa`,
      fact: { t: ['kids', 'gone', 'both'][lv - 1] }, lead: () => seats(kidSet(N[i]), gone[i], lv === 1 ? 60 : N[i] + gone[i] > 5 ? 52 : 56),
      ...(lv < 3 ? { opts: lv === 1 ? seat(N[i], near(N[i], 2, 1, 6), at[i]).map((x) => ({ w: String(x), right: x === N[i], html: () => A.card(x, 58, { dots: 1 }) })) : numOpts(gone[i], 3, at[i], 0, 4) } : { tail: () => flex([kid(kidSet(1)[0], 44), box(String(N[i]), { w: 52, h: 56 }), cushion(44), box(String(gone[i]), { w: 52, h: 56 })], 8) }),
    })), { avail: lv === 1 ? 220 : 252, leadW: lv === 1 ? 320 : 300 });
    const n = [10, 15, 20][lv - 1], left = lv === 1 ? 450 : lv === 2 ? 370 : 366, r = n / 5;
    say(lv < 3 ? `Väritä yksi hahmo jokaista meidän ryhmämme lasta kohti.${lv === 2 ? ' Kirjoita, montako meitä on tänään.' : ''}` : 'Väritä yksi hahmo jokaista paikalla olevaa lasta kohti. Piirrä rasti yhteen hahmoon jokaista poissa olevaa kohti. Kirjoita luvut.'); page().lab = ''; note('Alaosa: oman ryhmän luku.');
    return { html: [top, outlines(n, 5, Math.floor((left - (r - 1) * 6) / r)), lv === 1 ? '' : `<div style="display:flex;gap:14px;align-items:center;justify-content:center;width:${W}px">${K.text(lv === 2 ? 'Meitä on tänään' : 'Paikalla')}${box(null, { w: 70, h: 50 })}${lv === 3 ? K.text('Poissa') + box(null, { w: 70, h: 50 }) : ''}</div>`] };
  },
};

/* ------------------------------------------------------------------ K-088 */
const IN = [['hoppa', 'Hyppää'], ['klappa', 'Taputa käsiä'], ['stampa', 'Tömistä jalkaa'], ['strack', 'Kurota ylös'], ['kna', 'Nosta polvi ylös'], ['boj', 'Kyykisty']];
const OUTS = [['lov', 'Hyppää lehtikasaan'], ['pol', 'Hyppää lätäkön yli'], ['gren', 'Hyppää kepin yli'], ['groda', 'Loiki kuin sammakko'], ['kasta', 'Heitä lehtiä ilmaan'], ['spring', 'Juokse puun ympäri']];
const emptyDie = (px) => svg(100, 100, `<rect x="5" y="5" width="90" height="90" rx="18" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`, { px });
const dots = (n, px, key) => `<div ${key === undefined ? 'data-fy-free="1"' : `data-fy-colour="${key}"`} style="display:grid;grid-template-columns:repeat(${n > 6 ? n / 2 : 3},${px}px);gap:7px">${Array.from({ length: n }, () => `<span class="fy-b" style="width:${px}px;height:${px}px"></span>`).join('')}</div>`;
PAGES['K-088'] = {
  mode: 'liiku-laske', title: 'Liiku ja laske',
  how: {
    1: 'Katsokaa ensin liike kuvasta. Lapsi laskee nopan pisteet ja tekee liikkeen niin monta kertaa. Kaikki laskevat ääneen: yksi, kaksi, kolme … Sitten hän värittää yhtä monta ruutua.',
    2: 'Ottakaa sivu ja noppa mukaan ulos. Lapsi heittää noppaa, piirtää pisteet tyhjään noppaan ja tekee liikkeen niin monta kertaa. Sitten hän värittää ruudut ja kirjoittaa luvun.',
    3: 'Kaksi noppaa näyttää yhdessä, montako kertaa liike tehdään. Lapsi jatkaa laskemista ensimmäisen nopan luvusta: neljä, ja sitten viisi, kuusi … Hän kirjoittaa, montako kertaa liike tehtiin.',
  },
  need: { 1: 'Värikynä ja tilaa liikkua.', 2: 'Iso noppa, kynä ja kirjoitusalusta. Jos jokin liike ei onnistu, keksikää yhdessä toinen.', 3: 'Kynä ja tilaa liikkua.' },
  talk: { 1: 'Mitä liikettä oli helpoin laskea? Miksi?', 2: 'Mitä liikettä teit eniten? Mistä sen näkee paperista?', 3: 'Täytyykö ensimmäisen nopan pisteet laskea uudelleen? Miten muuten sen tietää?' },
  fn(lv) {
    const L = deal(lv === 2 ? [...OUTS, ...IN.filter((x) => ['hoppa', 'stampa', 'kna', 'boj'].includes(x[0]))] : IN, lv === 1 ? 3 : 4, 'liike', false), N = lv === 1 ? many(3, () => ri(2, 6)) : [], two = lv === 3 ? many(4, () => { const a = ri(2, 6), b = ri(1, 4); return a + b <= 10 ? [a, b] : null; }, (x) => x[0] + x[1]) : [], px = lv === 1 ? 84 : 72, v = ri(0, 7);
    return { html: [rows(L.map(([id, w], i) => ({
      say: lv === 1 ? `${w} niin monta kertaa kuin nopassa on pisteitä.` : lv === 2 ? `${w} niin monta kertaa kuin noppa näyttää.` : `${w} niin monta kertaa kuin nopissa on yhteensä pisteitä.`,
      key: lv === 1 ? `${N[i]} kertaa, ${N[i]} ruutua` : lv === 2 ? '' : `${two[i][0] + two[i][1]} kertaa`,
      fact: lv === 1 ? { t: 'die', n: [N[i]] } : lv === 3 ? { t: 'die', n: two[i] } : { t: 'own' },
      lead: (w0, h) => (id === 'strack' ? FA.stretch : (...x) => SK.move(id, ...x))(w0, Math.min(h, 150), v + i),
      tail: () => (lv === 1 ? flex([D.die(N[i], px), dots(6, 40, N[i])], 26) : lv === 2 ? flex([emptyDie(px), dots(6, 38), box(null, { w: 54, h: 56 })], 18) : flex([D.die(two[i][0], px), D.die(two[i][1], px), box(String(two[i][0] + two[i][1]), { w: 66, h: 66 })], 22)),
    })), { avail: 704, leadW: 210 })], key: lv === 2 ? 'Oikein on se luku, jonka lapsen oma noppa näytti: liikkeitä, väritettyjä ruutuja ja kirjoitettu luku on yhtä monta.' : '' };
  },
};

/* ------------------------------------------------------------------ K-129 */
const FOODS = ['omena', 'keksi', 'mansikka', 'paaryna', 'porkkana', 'tomaatti', 'banaani'];
const zero = (px) => svg(100, 130, `<ellipse cx="50" cy="65" rx="33" ry="50" fill="none" stroke="#B9B2A4" stroke-width="7" stroke-dasharray="1 13" stroke-linecap="round"/><circle cx="50" cy="15" r="6.5" fill="#D9483B"/><path d="M41 9 L27 14 M27 14 l7 -7 M27 14 l9 4" fill="none" stroke="#D9483B" stroke-width="3.4" stroke-linecap="round"/>`, { px });
const plate = (k, n, w) => A.plate(THING[k][0], n, w).replace('<svg', `<svg data-fy-n="${n}"`);
const crossed = (p, n, out) => { const z = n > 4 ? 42 : 50, q = z + 4; return svg(n * q, z + 6, Array.from({ length: n }, (_, i) => `<image href="${K.src(p)}" x="${i * q + 2}" y="3" width="${z}" height="${z}"/>` + (i >= n - out ? `<path d="M${i * q + 5} ${z} L${i * q + z - 1} 6" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/><path d="M${i * q + 5} 6 L${i * q + z - 1} ${z}" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/><path d="M${i * q + 5} ${z} L${i * q + z - 1} 6 M${i * q + 5} 6 L${i * q + z - 1} ${z}" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>` : '')).join(''), { attr: ` data-fy-crossed="${n},${out}"` }); };
PAGES['K-129'] = {
  mode: 'nolla', title: 'Nolla: ei yhtään',
  how: {
    1: 'Lapsi etsii joka riviltä lautasen, joka on tyhjä. Sanokaa yhdessä: ei yhtään, nolla. Lopuksi lapsi kulkee sormella nollaa pitkin oranssista pisteestä nuolen suuntaan ja kirjoittaa nollat kynällä.',
    2: 'Lapsi laskee, montako lautasella on, ja ympyröi luvun. Kun lautanen on tyhjä, luku on nolla.',
    3: 'Lapsi kuuntelee, mitä tapahtuu. Se, minkä päällä on rasti, on syöty. Montako jäi? Lopuksi lasketaan taaksepäin, kunnes raketti lähtee: kolme, kaksi, yksi, nolla!',
  },
  need: 'Kynä. Alkuun kulho ja muutama käpy: ota kävyt pois yksi kerrallaan, kunnes ei ole yhtään.',
  talk: { 1: 'Mitä meidän ryhmässämme on nolla? Onko täällä yhtään norsua?', 2: 'Mitä on enemmän: nolla keksiä vai yksi keksi?', 3: 'Mitä tapahtuu lähtölaskennassa nollan kohdalla?' },
  fn(lv) {
    if (lv === 1) {
      const F = deal(FOODS, 3, 'ruoka'), at = spots(3, 3);
      const tr = `<div data-fy-task="1" style="display:flex;justify-content:space-between;width:${W - 40}px;margin:0 20px">${[0, 1, 2, 3, 4].map(() => zero(104)).join('')}</div>`;
      const r = rows(F.map((k, i) => { const o = many(2, () => ri(1, 5)); return { say: `Millä lautasella ei ole yhtään ${THING[k][2]}? Ympyröi.`, key: `${['ensimmäinen', 'keskimmäinen', 'viimeinen'][at[i]]} lautanen`, fact: { t: 'empty' }, opts: seat(0, o, at[i]).map((n) => dOpt(`${n}`, n === 0, () => plate(k, n, 158))) }; }), { avail: 545 });
      say('Kirjoita nollat. Aloita oranssista pisteestä.'); return { html: [r, tr] };
    }
    if (lv === 2) {
      const F = deal(FOODS, 5, 'ruoka'), z = deal([[1, 3], [0, 3], [2, 4], [0, 2], [1, 4]], 1, 'nollat')[0], at = spots(5, 3), rest = many(3, () => ri(1, 5)), N = [0, 1, 2, 3, 4].map((i) => (z.includes(i) ? 0 : rest.pop()));
      return { html: [rows(F.map((k, i) => ({ say: `Montako ${THING[k][2]} lautasella on?`, key: N[i] ? String(N[i]) : '0, ei yhtään', fact: { t: 'plate' }, lead: () => plate(k, N[i], 164), opts: numOptsZ(N[i], at[i]) })), { avail: 704, leadW: 214 })] };
    }
    const F = deal(FOODS, 4, 'ruoka'), at = spots(4, 3), z = deal([[0, 2], [1, 3], [0, 3], [1, 2], [0, 1]], 1, 'nollat')[0];
    const S = F.map((k, i) => { const a = 2 + ((i * 2 + ri(0, 1) + page().v) % 4), out = z.includes(i) ? a : ri(1, a - 1); return { k, a, out }; });
    const from = [5, 6, 8, 9, 10][(page().v - 1) % 5], seq = Array.from({ length: from + 1 }, (_, i) => from - i), open = [0, ...mix(seq.slice(2, -1)).slice(0, 2)];
    const r = rows(S.map((s, i) => { const x = s.a - s.out; return { say: `Lautasella oli ${n1(s.k, s.a)}. ${s.out === s.a ? 'Kaikki syötiin.' : `${up(NUMS[s.out])} syötiin.`} Montako lautaselle jäi?`, key: x ? String(x) : '0, ei yhtään', fact: { t: 'left', a: s.a, out: s.out }, lead: () => crossed(THING[s.k][0], s.a, s.out), opts: numOptsZ(x, at[i]) }; }), { avail: 560, leadW: 246 });
    page().lab = 'Raketti'; say('Laske taaksepäin nollaan asti. Kirjoita puuttuvat luvut.'); note(seq.join(', ')); page().lab = '';
    const bw = Math.min(56, Math.floor((W - 130) / seq.length) - 6);
    const line = `<div data-fy-task="1" data-fy-count="${seq.join(',')}" style="display:flex;gap:6px;align-items:center;width:${W}px;justify-content:center">${seq.map((x) => (open.includes(x) ? box(String(x), { w: bw, h: 58 }) : `<span class="fy-o" style="width:${bw}px;height:58px">${num(x, bw - 8, { k: x > 9 ? 0.6 : 0.72 })}</span>`)).join('')}${pic('vehicles/rocket', 100)}</div>`;
    return { html: [r, line] };
  },
};
const numOptsZ = (v, at) => { const o = v === 0 ? mix([1, 2, 3]).slice(0, 2) : [0, v === 1 ? 2 : pick([v - 1, v + 1])]; return seat(nOpt(v, true), mix(o).map((x) => nOpt(x, false)), at); };

/* ------------------------------------------------------------------ K-161 */
const frame = (html, w, h) => `<div style="box-sizing:border-box;width:${w}px;height:${h}px;border:2px solid ${T.creamDeep};border-radius:12px;background:#FFFDF6;display:flex;align-items:center;justify-content:center;line-height:0;flex-shrink:0">${html}</div>`;
const arr = svg(34, 30, `<path d="M3 11 H18 V4 L31 15 L18 26 V19 H3 Z" fill="${T.teal}"/>`);
const ESK = ['classroom/book', 'toys/car', 'toys/ball', 'toys/teddy bear', 'classroom/scissors', 'toys/blocks', 'classroom/crayon', 'toys/puzzle'];
const E1 = { 'classroom/book': ['kirja', 'kirjaa', 'kirjoja'], 'toys/car': ['auto', 'autoa', 'autoja'], 'toys/ball': ['pallo', 'palloa', 'palloja'], 'toys/teddy_bear': ['nalle', 'nallea', 'nalleja'], 'classroom/scissors': ['sakset', 'saksia', 'saksia'], 'classroom/crayon': ['väriliitu', 'väriliitua', 'väriliituja'], 'toys/dice': ['noppa', 'noppaa', 'noppia'], 'toys/train': ['juna', 'junaa', 'junia'], 'kitchen tools/mug': ['muki', 'mukia', 'mukeja'] };
const E1K = Object.keys(E1).filter((k) => !/scissors/.test(k));
const grid = (list, px, per) => `<div style="display:grid;grid-template-columns:repeat(${Math.min(per, list.length || 1)},${px}px);gap:4px;line-height:0" data-fy-things="${list.length}">${list.map((p) => pic(p, px)).join('')}</div>`;
PAGES['K-161'] = {
  mode: 'mika-muuttui', title: 'Mikä muuttui? Ennen ja jälkeen',
  how: {
    1: 'Vasemmalla näkyy, mitä oli ennen, ja oikealla, mitä on nyt. Lapsi miettii, montako tuli lisää, ja ympyröi luvun.',
    2: 'Joillakin riveillä tulee lisää, joillakin otetaan pois. Lapsi kertoo ensin, kumpi tapahtui, ja ympyröi sitten, montako.',
    3: 'Hyllyllä on kolmea eri tavaraa, ja vain yhden määrä muuttuu. Lapsi ympyröi tavaran, jonka määrä muuttui, ja kirjoittaa, montako tuli lisää tai lähti pois.',
  },
  need: 'Leikkikää ensin oikeilla tavaroilla: pöydällä on kolme kirjaa, lapset sulkevat silmänsä, ja sinä lisäät yhden tai otat yhden pois.',
  talk: { 1: 'Miten näet, mitkä ovat uusia?', 2: 'Mistä tietää, tuliko lisää vai lähtikö pois?', 3: 'Miten voit tarkistaa, etteivät muut tavarat muuttuneet?' },
  fn(lv) {
    if (lv < 3) {
      const n = lv === 1 ? 4 : 5, L = deal(E1K, n, 'tavara'), at = spots(n, 3), plus = lv === 1 ? L.map(() => true) : yesNo(5, 'lisaa');
      const S = many(n, () => { const d = ri(1, lv === 1 ? 3 : 4), a = ri(1, lv === 1 ? 4 : 6); return a + d <= (lv === 1 ? 6 : 8) ? [a, d] : null; }, (x) => x.join('+'));
      return { html: [rows(L.map((p, i) => { const [a, d] = S[i], from = plus[i] ? a : a + d, to = plus[i] ? a + d : a, w = E1[p]; return {
        say: lv === 1 ? `Montako ${w[1]} tuli lisää?` : `Katso ${w[2]}. Tuliko niitä lisää vai otettiinko pois? Montako? Ympyröi luku.`, key: `${d} ${plus[i] ? 'lisää' : 'pois'} (ennen ${from}, nyt ${to})`, fact: { t: 'change', from, to },
        lead: (w0, h) => flex([frame(grid(Array(from).fill(p), lv === 1 ? 44 : 32, lv === 1 ? 3 : 4), 164, h), arr, frame(grid(Array(to).fill(p), lv === 1 ? 44 : 32, lv === 1 ? 3 : 4), 164, h)], 6),
        opts: numOpts(d, 3, at[i], 1, 6) }; }), { avail: 704, leadW: 380 })] };
    }
    const at = spots(3, 3), Q = [0, 1, 2].map((i) => { const H8 = deal(E1K, 8, 'hylly'), T3 = [0, 1, 2].map((j) => H8[(i * 3 + j) % 8]), d = ri(1, 2), pl = yesNo(3, 'pm')[i], n = T3.map((_, j) => (j === at[i] && !pl ? ri(d, 3) : ri(1, 3))); return { T3, n, d, pl, j: at[i] }; });
    return { html: [rows(Q.map((q) => { const a = q.T3.flatMap((p, j) => Array(q.n[j]).fill(p)), after = q.n.map((x, j) => (j === q.j ? x + (q.pl ? q.d : -q.d) : x)), b = q.T3.flatMap((p, j) => Array(after[j]).fill(p)); return {
      say: 'Minkä tavaran määrä muuttui? Ympyröi se. Montako tuli lisää tai lähti pois? Kirjoita.', key: `${E1[q.T3[q.j]][0]}, ${q.d} ${q.pl ? 'lisää' : 'pois'}`, fact: { t: 'shelf', a: q.n, b: after, w: q.T3.map((p) => E1[p][0]) },
      lead: (w0, h) => flex([frame(grid(mix(a), 37, 3), 128, h), arr, frame(grid(mix(b), 37, 3), 128, h)], 6), opts: q.T3.map((p, j) => pOpt(p, E1[p][0], j === q.j, 60)), tail: () => box(String(q.d), { w: 58, h: 62 }) }; }), { avail: 704, leadW: 306, optW: 64, optH: 120 })] };
  },
};

/* ------------------------------------------------------------------ K-822 */
const FLAT = {
  'ympyrä': (px) => svg(100, 100, `<circle cx="50" cy="50" r="38" fill="#BFD8F2" stroke="#2F67A8" stroke-width="4"/>`, { px }), 'neliö': (px) => svg(100, 100, `<rect x="15" y="15" width="70" height="70" fill="#BFD8F2" stroke="#2F67A8" stroke-width="4"/>`, { px }),
  'suorakulmio': (px) => svg(100, 100, `<rect x="5" y="28" width="90" height="44" fill="#BFD8F2" stroke="#2F67A8" stroke-width="4"/>`, { px }), 'kolmio': (px) => svg(100, 100, `<path d="M50 14 L90 84 H10 Z" fill="#BFD8F2" stroke="#2F67A8" stroke-width="4" stroke-linejoin="round"/>`, { px }),
};
const solid = (k, px) => { const s = D.solid(k, 70), m = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(s); if (!m) return s; const f = Math.min(px / m[1], px / m[2]); return s.replace(/width="[\d.]+" height="[\d.]+"/, `width="${(m[1] * f).toFixed(1)}" height="${(m[2] * f).toFixed(1)}"`); };
/** thing: [word, genitive, base, drawing, the print of any flat side] */
const BASEOF = [['purkki', 'purkin', 'ympyrä', (px) => canister(px)], ['noppa', 'nopan', 'neliö', (px) => pic('toys/dice', px)], ['juhlahattu', 'juhlahatun', 'ympyrä', (px) => pic('accessories/party_hat', px)], ['rumpu', 'rummun', 'ympyrä', (px) => pic('music/drum', px)], ['säilyketölkki', 'säilyketölkin', 'ympyrä', (px) => pic('At the Supermarket/can', px)],
  ['tiili', 'tiilen', 'suorakulmio', (px) => brick(px)], ['pyramidi', 'pyramidin', 'neliö', (px) => solid('pyramide', px)], ['maitotölkki', 'maitotölkin', 'neliö', (px) => pic('sachunterricht/mjolkpaket-ensam', px)]];
const brick = (px) => svg(100, 100, `<path d="M6 46 L30 24 H96 L72 46 Z" fill="#E08A66" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M72 46 L96 24 V54 L72 78 Z" fill="#A84F33" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M6 46 H72 V78 H6 Z" fill="#C9674A" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`, { px });
const canister = (px) => svg(100, 100, `<path d="M26 16 V84 A24 9 0 0 0 74 84 V16 Z" fill="#D9B27C" stroke="${INK}" stroke-width="2.6"/><ellipse cx="50" cy="16" rx="24" ry="9" fill="#F3DDB4" stroke="${INK}" stroke-width="2.6"/><path d="M26 38 A24 9 0 0 0 74 38 V62 A24 9 0 0 1 26 62 Z" fill="#5FA35A" stroke="${INK}" stroke-width="2"/>`, { px });
const byW = (w) => BASEOF.find((x) => x[0] === w);
PAGES['K-822'] = {
  mode: 'leimaa', title: 'Leimaa kappaleella: mikä muoto tulee?',
  how: {
    1: 'Lapsi kuvittelee, että esineen pohja painetaan maaliin ja sitten paperille. Hän ympyröi muodon, joka paperille jää. Kokeilkaa samaa oikealla maalilla.',
    2: 'Nyt jälki näkyy ensin. Lapsi miettii, minkä esineen pohja jättää sellaisen jäljen, ja ympyröi esineen.',
    3: 'Lapsi kuuntelee arvoituksen, katsoo kappaleita joka puolelta ja ympyröi oikean. Antakaa hänen pitää kappaleita kädessä samalla.',
  },
  need: 'Oikeita esineitä: purkki, noppa, juhlahattu ja puupalikoita. Lautaselle sormiväriä ja iso paperi.',
  talk: { 1: 'Mikä muoto tulee, jos leimaat kyljellä etkä pohjalla?', 2: 'Millä esineellä saat sekä pyöreän että kulmikkaan jäljen?', 3: 'Miksi pallolla ei voi leimata kunnon muotoa?' },
  fn(lv) {
    if (lv === 1) {
      const sets = [['purkki', 'noppa', 'juhlahattu', 'tiili'], ['noppa', 'rumpu', 'tiili', 'säilyketölkki'], ['juhlahattu', 'tiili', 'noppa', 'rumpu'], ['tiili', 'purkki', 'rumpu', 'noppa'], ['säilyketölkki', 'noppa', 'tiili', 'juhlahattu']], L = mix(deal(sets, 1, 'sarja')[0]).map(byW), at = spots(4, 3);
      return { html: [rows(L.map((x, i) => ({ say: `Katso esineen pohjaa. Kun sillä leimataan, mikä muoto tulee? (${x[0]})`, key: `${x[0]}: ${x[2]}`, fact: { t: 'base', w: x[0] }, lead: (w, h) => x[3](Math.min(118, h)), opts: seat(x[2], x[2] === 'ympyrä' ? mix(['neliö', 'kolmio', 'suorakulmio']).slice(0, 2) : ['ympyrä', 'kolmio'], at[i]).map((s) => dOpt(s, s === x[2], (w, h) => FLAT[s](Math.min(w, h, 96)))) })), { avail: 704, leadW: 170 })] };
    }
    if (lv === 2) {
      const ask = mix(deal([['ympyrä', 'neliö', 'suorakulmio', 'ympyrä'], ['neliö', 'ympyrä', 'neliö', 'suorakulmio'], ['suorakulmio', 'neliö', 'ympyrä', 'neliö']], 1, 'jälki')[0]), at = spots(4, 3), used = new Set();
      const RIGHT = { 'ympyrä': ['purkki', 'juhlahattu', 'rumpu', 'säilyketölkki'], 'neliö': ['noppa', 'pyramidi'], 'suorakulmio': ['tiili'] }, WRONG = { 'ympyrä': ['noppa', 'tiili', 'pyramidi'], 'neliö': ['juhlahattu', 'rumpu', 'purkki', 'säilyketölkki'], 'suorakulmio': ['juhlahattu', 'pyramidi', 'noppa'] };
      return { html: [rows(ask.map((s, i) => { const r = pick(RIGHT[s].filter((x) => !used.has(x)).length ? RIGHT[s].filter((x) => !used.has(x)) : RIGHT[s]); used.add(r); const w = mix(WRONG[s]).slice(0, 2); return { say: `Paperilla on ${s}. Minkä esineen pohja jättää tämän jäljen?`, key: `${s}: ${r}`, fact: { t: 'print', s }, lead: (w0, h) => FLAT[s](Math.min(110, h)), opts: seat(r, w, at[i]).map((x) => dOpt(x, x === r, (w1, h) => byW(x)[3](Math.min(w1, h, 110)))) }; }), { avail: 704, leadW: 160 })] };
    }
    const S3 = { kuutio: 'wuerfel', pallo: 'kugel', 'lieriö': 'zylinder', kartio: 'kegel', 'särmiö': 'quader', pyramidi: 'pyramide' };
    const R3 = [['Minussa ei ole yhtään tasaista pintaa. Vierin joka suuntaan.', 'pallo'], ['Minulla on yksi pyöreä pohja ja yksi terävä kärki.', 'kartio'], ['Olen joka puolelta neliö. Kaikki leimani ovat samanlaisia.', 'kuutio'], ['Minulla on kaksi ympyrää, yksi ylhäällä ja yksi alhaalla. Osaan myös vieriä.', 'lieriö'], ['Pohjani on neliö. Kylkeni ovat kolmioita, ja ne kohtaavat huipulla.', 'pyramidi'], ['Leimaan suorakulmion. Minussa ei ole kolmioita eikä ympyröitä.', 'särmiö']];
    const L = deal(R3, 4, 'arvoitus'), at = spots(4, 3);
    return { html: [rows(L.map(([q, r], i) => ({ say: q + ' Mikä minä olen?', key: r, fact: { t: 'riddle' }, opts: seat(r, mix(Object.keys(S3).filter((x) => x !== r && !(r === 'särmiö' && x === 'kuutio'))).slice(0, 2), at[i]).map((x) => dOpt(x, x === r, (w, h) => solid(S3[x], Math.min(w, h, 112)))) })), { avail: 704 })] };
  },
};

/* ------------------------------------------------------------------ K-153: blocks k kuutio (punainen), b pitkä (sininen), l lauta (vihreä), p pylväs (keltainen), d katto (oranssi) */
const BN = { k: ['punainen kuutio', 'punaista kuutiota'], b: ['sininen palikka', 'sinistä palikkaa'], l: ['vihreä lauta', 'vihreää lautaa'], p: ['keltainen pylväs', 'keltaista pylvästä'], d: ['oranssi katto', 'oranssia kattoa'] };
const B1 = [[['k', 0, 0], ['k', 2, 0], ['l', 0, 1]], [['b', 0, 0], ['k', 0, 1], ['k', 1, 1]], [['k', 0, 0], ['k', 0, 1], ['k', 0, 2]], [['b', 0, 0], ['d', 0, 1], ['k', 2, 0]], [['l', 0, 0], ['k', 1, 1], ['k', 1, 2]], [['p', 0, 0], ['p', 2, 0], ['l', 0, 2]], [['k', 0, 0], ['k', 1, 0], ['d', 0, 1]], [['b', 0, 0], ['b', 0, 1], ['k', 2, 0]], [['p', 0, 0], ['k', 1, 0], ['k', 2, 0]], [['l', 0, 0], ['b', 0, 1], ['k', 2, 1]]];
const B2 = [[['k', 0, 0], ['k', 2, 0], ['l', 0, 1], ['k', 1, 2]], [['p', 0, 0], ['p', 2, 0], ['l', 0, 2], ['d', 0.5, 3]], [['b', 0, 0], ['k', 2, 0], ['b', 0, 1], ['k', 2, 1], ['k', 0, 2]], [['l', 0, 0], ['k', 0, 1], ['k', 2, 1], ['l', 0, 2], ['k', 1, 3]], [['k', 0, 0], ['k', 1, 0], ['d', 0, 1], ['p', 2, 0], ['k', 3, 0]], [['b', 0, 0], ['b', 2, 0], ['k', 0, 1], ['k', 3, 1], ['b', 1, 1]], [['p', 0, 0], ['k', 1, 0], ['k', 1, 1], ['b', 0, 2], ['k', 2, 0]], [['l', 0, 0], ['p', 0, 1], ['p', 2, 1], ['l', 0, 3], ['k', 1, 1]]];
const cnt = (B, k) => B.filter((b) => b[0] === k).length;
const bpic = (B, w, h) => { const bw = Math.max(...B.map((b) => b[1] + A.KL[b[0]][0])), bh = Math.max(...B.map((b) => b[2] + A.KL[b[0]][1])); return A.bouw(B, Math.floor(Math.min((w - 18) / bw, (h - 14) / bh)), {}); };
const sameB = (a, b) => JSON.stringify(a.slice().sort()) === JSON.stringify(b.slice().sort());
PAGES['K-153'] = {
  mode: 'rakenna', title: 'Rakenna kuvan mukaan',
  how: {
    1: 'Lapsi rakentaa samanlaisen oikeilla palikoilla. Kerro paikat ääneen: palikka on toisen päällä, vieressä, alla. Etsikää sitten alhaalta kuva, joka on samanlainen kuin iso kuva. Jos teillä ei ole samanvärisiä palikoita, riittää sama muoto.',
    2: 'Lapsi katsoo isoa kuvaa ja laskee, montako palikkaa kutakin tarvitaan. Hän ympyröi luvun, hakee palikat ja rakentaa.',
    3: 'Rakennelmasta puuttuu yksi palikka, katkoviivan kohdalta. Lapsi ympyröi palikan, joka sopii aukkoon, ja rakentaa sitten koko rakennelman.',
  },
  need: 'Puupalikoita: kuutioita, pitkiä palikoita, lautoja, pylväitä ja kattopaloja.',
  talk: { 1: 'Mikä palikka laitettiin ensin? Voiko aloittaa ylimmästä?', 2: 'Laita yksi palikka rakennelman eteen ja toinen taakse. Kumman näet?', 3: 'Kerro kaverille, miten rakensit: mikä on alla, mikä päällä ja mikä vieressä?' },
  fn(lv) {
    if (lv === 1) {
      const [m, x, y, z] = deal(B1, 4, 'talo'), at = spots(1, 3)[0];
      const top = look(`<div data-fy-model='${JSON.stringify(m)}'>${bpic(m, 420, 325)}</div>`, 355); say('Rakenna samanlainen kuin isossa kuvassa.');
      const o = seat(m, [x, y, z].filter((b) => !sameB(b, m)).slice(0, 2), at);
      return { html: [top, rows([{ say: 'Mikä kuva on samanlainen kuin iso kuva? Ympyröi.', key: ['ensimmäinen', 'keskimmäinen', 'viimeinen'][at] + ' kuva', fact: { t: 'same' }, opts: o.map((b) => dOpt(JSON.stringify(b), b === m, (w, h) => bpic(b, w, h))) }], { avail: 180 }), flex(m.map((b) => A.los(b[0], 40)), 26, `width:${W}px;height:110px;background:#F7F1E3;border-radius:14px`)] };
    }
    if (lv === 2) {
      const m = deal(B2, 1, 'talo')[0], kinds = mix([...new Set(m.map((b) => b[0]))]).slice(0, 2), at = spots(2, 3);
      say('Rakenna samanlainen.'); return { html: [look(`<div data-fy-model='${JSON.stringify(m)}'>${bpic(m, 460, 350)}</div>`, 380), rows(kinds.map((k, i) => ({ say: `Montako ${BN[k][1]} tarvitset?`, key: `${cnt(m, k)} (${BN[k][0]})`, fact: { t: 'blocks', k }, lead: () => A.los(k, k === 'l' ? 40 : 46), opts: numOpts(cnt(m, k), 3, at[i], 1, 5) })), { avail: 290, leadW: 170 })] };
    }
    const L = deal(B2, 3, 'talo'), at = spots(3, 3);
    return { html: [rows(L.map((m, i) => { const g = ri(0, m.length - 1), r = m[g][0], w = mix(['k', 'b', 'l', 'p', 'd'].filter((k) => k !== r)).slice(0, 2); return { say: 'Mikä palikka puuttuu? Ympyröi se ja rakenna.', key: BN[r][0], fact: { t: 'gap', r, h: A.KL[r] }, lead: (w0, h) => A.bouw(m, Math.floor(Math.min((w0 - 18) / Math.max(...m.map((b) => b[1] + A.KL[b[0]][0])), (h - 14) / Math.max(...m.map((b) => b[2] + A.KL[b[0]][1])))), { gap: g }), opts: seat(r, w, at[i]).map((k) => dOpt(BN[k][0], k === r, () => A.los(k, 32))) }; }), { avail: 704, leadW: 234 })] };
  },
};

/* ------------------------------------------------------------------ K-154 */
const stick = (px) => svg(100, 100, `<path d="M22 84 L74 20 M50 50 L72 52 M60 38 L58 20" stroke="#5E3E26" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M22 84 L74 20 M50 50 L72 52 M60 38 L58 20" stroke="#9A6A3E" stroke-width="7.5" stroke-linecap="round" fill="none"/>`, { px });
const NAT = { k: ['käpy', (px) => pic('miscellaneous/pinecone', px)], l: ['lehti', (px) => pic('spring/leaf', px)], s: ['kivi', (px) => SP.obj('ensten', px)], t: ['tikku', stick], a: ['tammenterho', (px) => pic('miscellaneous/acorn', px)] };
const PATT = { 1: ['ab'], 2: ['aab', 'abb'], 3: ['abc', 'abcb', 'aabc'] };
const strip = (seq, open, h, key) => { const n = seq.length, w = Math.floor((W - (n - 1) * 7) / n); return `<div data-fy-task="1" data-fy-pattern="${seq.join('')}" data-fy-hidden="${open}" style="display:flex;gap:7px;width:${W}px">${seq.map((c, i) => (i >= n - open ? `<div class="fy-draw" data-fy-draw="1" style="width:${w}px;height:${h}px"></div>` : `<div class="fy-o" style="width:${w}px;height:${h}px">${NAT[c][1](Math.min(w - 10, h - 10, 86))}</div>`)).join('')}</div>`; };
PAGES['K-154'] = {
  mode: 'luontojono', title: 'Säännönmukainen jono luonnon tavaroista',
  how: {
    1: 'Lapsi asettaa oikean kävyn, lehden, kiven tai tikun jokaisen kuvan päälle ja sanoo niiden nimet ääneen. Sitten hän jatkaa jonoa tyhjiin ruutuihin. Ilman tavaroita jonon voi piirtää.',
    2: 'Lapsi sanoo jonon ääneen ja etsii kohdan, josta se alkaa alusta. Sitten hän jatkaa jonoa tyhjiin ruutuihin.',
    3: 'Kolme eri tavaraa toistuu. Lapsi etsii osan, joka toistuu, ja jatkaa jonoa. Lopuksi hän tekee oman jonon, ja kaveri jatkaa sitä.',
  },
  need: 'Metsästä tai pihalta kerättyjä käpyjä, lehtiä, kiviä, tikkuja ja tammenterhoja.',
  talk: { 1: 'Mitkä kaksi vuorottelevat? Mistä tietää, mitä tulee seuraavaksi?', 2: 'Muuta jono ääniksi: yksi tavara on taputus, toinen on tömistys. Kuuluuko jonossa sama osa uudelleen?', 3: 'Miltä jono näyttää, jos vaihdat yhden tavaran toiseen joka kohdassa?' },
  fn(lv) {
    const open = lv === 1 ? 2 : 3, m = 3, h = lv === 1 ? 134 : 130, S = many(m, (i) => { const f = PATT[lv][(i + page().v) % PATT[lv].length], q = mix(Object.keys(NAT)).slice(0, new Set(f).size), s = Array.from({ length: 2 * f.length + open }, (_, j) => q['abc'.indexOf(f[j % f.length])]); return { s, f }; }, (x) => x.s.join(''));
    const L = S.map((x, i) => { page().lab = ['Ylin jono', 'Toinen jono', 'Kolmas jono'][i]; say(x.s.slice(0, -open).map((c) => NAT[c][0]).join(', ') + ' … Mitä tulee seuraavaksi?'); note(x.s.slice(-open).map((c) => NAT[c][0]).join(', ')); return strip(x.s, open, h); }); page().lab = '';
    say('Tee alimpaan riviin oma jono.'); const own = lv === 1 ? 6 : 8, w = Math.floor((W - (own - 1) * 7) / own);
    return { html: [...L, cap('Oma jono'), `<div style="display:flex;gap:7px;width:${W}px;margin-top:-6px">${Array.from({ length: own }, () => `<div class="fy-draw" data-fy-draw="1" style="width:${w}px;height:${lv === 1 ? 168 : 170}px;border-color:${T.teal}"></div>`).join('')}</div>`], key: 'Oma jono on oikein, kun sama osa toistuu ainakin kaksi kertaa.' };
  },
};

/* ------------------------------------------------------------------ K-958 */
const DIR = { R: [1, 0, 'oikealle'], L: [-1, 0, 'vasemmalle'], U: [0, -1, 'ylös'], D: [0, 1, 'alas'] };
const gridPic = (n, s, items, o = {}) => { let b = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) b += `<rect x="${3 + c * s}" y="${3 + r * s}" width="${s}" height="${s}" fill="${o.start && o.start[0] === c && o.start[1] === r ? '#FFF0B8' : '#FFFFFF'}" stroke="#A9B4BC" stroke-width="2"/>`; for (const [c, r, p] of items) b += p === 'kivi' ? `<path d="M${3 + c * s + s * 0.16} ${3 + r * s + s * 0.78} Q${3 + c * s + s * 0.2} ${3 + r * s + s * 0.24} ${3 + c * s + s * 0.55} ${3 + r * s + s * 0.24} Q${3 + c * s + s * 0.88} ${3 + r * s + s * 0.3} ${3 + c * s + s * 0.86} ${3 + r * s + s * 0.78} Z" fill="#9AA3AB" stroke="${INK}" stroke-width="2"/>` : `<image href="${K.src(p)}" x="${3 + c * s + 4}" y="${3 + r * s + 4}" width="${s - 8}" height="${s - 8}"/>`; return svg(n * s + 6, n * s + 6, b + `<rect x="3" y="3" width="${n * s}" height="${n * s}" fill="none" stroke="${INK}" stroke-width="3"/>`, { fact: o.fact }); };
const arrow = (d, px) => A.pijl(d, px).replace('<svg', `<svg data-fy-arrow="${d}"`);
const go = (s, w) => w.reduce(([c, r], d) => [c + DIR[d][0], r + DIR[d][1]], s);
const walk = (n, k, tries) => until(() => { const s = [ri(0, n - 1), ri(0, n - 1)], w = [], seen = [s.join()]; let p = s; for (let i = 0; i < k; i++) { const o = mix(Object.keys(DIR)).find((d) => { const q = go(p, [d]); return q[0] >= 0 && q[1] >= 0 && q[0] < n && q[1] < n && !seen.includes(q.join()); }); if (!o) return null; w.push(o); p = go(p, [o]); seen.push(p.join()); } if (new Set(w).size < 2) return null; return { s, w, e: p, seen }; });
const HERO = [['forest creatures/hedgehog', 'siili', 'siilin'], ['forest creatures/squirrel', 'orava', 'oravan'], ['forest creatures/fox', 'kettu', 'ketun'], ['forest creatures/rabbit', 'jänis', 'jäniksen'], ['forest creatures/ant', 'muurahainen', 'muurahaisen']];
const GOAL = [['sachunterricht/karljohan', 'sieni', 'sienelle'], ['miscellaneous/pinecone', 'käpy', 'kävylle'], ['spring/leaf', 'lehti', 'lehdelle'], ['fruits/raspberry', 'vadelma', 'vadelmalle'], ['miscellaneous/acorn', 'tammenterho', 'tammenterholle'], ['sachunterricht/blabarsris', 'mustikka', 'mustikalle']];
PAGES['K-958'] = {
  mode: 'nuolireitti', title: 'Nuolireitti: anna ohje ja testaa se',
  how: {
    1: 'Lapsi asettaa sormen eläimen kohdalle ja siirtyy yhden ruudun jokaista nuolta kohti. Sanokaa suunnat ääneen: ylös, alas, vasemmalle, oikealle. Hän ympyröi sen, minkä luo eläin tulee.',
    2: 'Ohjeesta puuttuu yksi nuoli. Lapsi kulkee reitin sormella, huomaa, mihin suuntaan vielä pitää mennä, ja ympyröi oikean nuolen.',
    3: 'Lapsi keksii reitin, kiertää kivet ja piirtää ohjeen nuolina ruutuihin. Kaveri testaa ohjeen: hän kulkee sormella vain nuolten mukaan. Jos hän ei päädy perille, ohje korjataan yhdessä.',
  },
  need: { 1: 'Kynä. Leikkikää samaa ensin lattialla: yksi lapsi antaa ohjeita, toinen kulkee ruuduilla.', 2: 'Kynä ja halutessanne pieni nappula, jota siirretään.', 3: 'Kynä ja kumi. Pari, joka testaa ohjeen.' },
  talk: { 1: 'Mitä tapahtuu, jos kaksi nuolta vaihtaa paikkaa?', 2: 'Mistä huomasit, mikä nuoli puuttui?', 3: 'Toimiko ohje heti? Mitä korjasitte?' },
  fn(lv) {
    const n = 4, H = deal(HERO, lv === 1 ? 3 : lv === 2 ? 3 : 2, 'elain', false);
    if (lv < 3) {
      const at = spots(3, 3), k = lv === 1 ? 3 : 4, s = 46;
      return { html: [rows(H.map((h, i) => {
        const R = walk(n, k), free = []; for (let c = 0; c < n; c++) for (let r = 0; r < n; r++) if (!R.seen.includes([c, r].join())) free.push([c, r]);
        const G = deal(GOAL, 3, 'maali' + i), gone = lv === 2 ? ri(1, k - 1) : -1;
        if (lv === 1) { const wr = mix(free).slice(0, 2), its = [[...R.s, h[0]], [...R.e, G[0][0]], [...wr[0], G[1][0]], [...wr[1], G[2][0]]]; return { say: `Kulje nuolten mukaan. Minkä luo ${h[1]} tulee?`, key: G[0][1], fact: { t: 'route', s: R.s, w: R.w, at: [[...R.e, G[0][1]], [...wr[0], G[1][1]], [...wr[1], G[2][1]]] }, lead: () => colm([flex(R.w.map((d) => arrow(d, 34)), 5), gridPic(n, s - 6, its, { start: R.s })], 8), opts: seat(G[0], [G[1], G[2]], at[i]).map((g) => pOpt(g[0], g[1], g === G[0], 84)) }; }
        const right = R.w[gone], wr = mix(Object.keys(DIR).filter((d) => d !== right)).slice(0, 2);
        return { say: `Mikä nuoli puuttuu, jotta ${h[1]} pääsee perille ${G[0][2]}?`, key: DIR[right][2], fact: { t: 'missing', s: R.s, w: R.w.map((d, j) => (j === gone ? '?' : d)), e: R.e }, lead: () => colm([flex(R.w.map((d, j) => (j === gone ? `<span class="fy-b" style="width:36px;height:36px;border-style:dashed"></span>` : arrow(d, 34))), 5), gridPic(n, s - 6, [[...R.s, h[0]], [...R.e, G[0][0]]], { start: R.s })], 8), opts: seat(right, wr, at[i]).map((d) => dOpt(DIR[d][2], d === right, () => arrow(d, 62))) };
      }), { avail: 700, leadW: 220 })] };
    }
    const G = deal(GOAL, 2, 'maali'), m = 5;
    const Q = [0, 1].map((i) => { const R = walk(m, i ? 6 : 5), dist = Math.abs(R.s[0] - R.e[0]) + Math.abs(R.s[1] - R.e[1]); if (dist < 3) return null; return R; });
    for (const i of [0, 1]) while (!Q[i]) { const R = walk(m, i ? 6 : 5); if (Math.abs(R.s[0] - R.e[0]) + Math.abs(R.s[1] - R.e[1]) >= 3) Q[i] = R; }
    return { html: Q.map((R, i) => { const stones = until(() => { const L = []; for (let c = 0; c < m; c++) for (let r = 0; r < m; r++) if (!R.seen.includes([c, r].join())) L.push([c, r]); return mix(L).slice(0, 3 + i); });
      page().lab = ['Ylempi ruudukko', 'Alempi ruudukko'][i]; say(`Vie ${H[i][1]} ${G[i][2]}. Kierrä kivet. Piirrä nuolet ruutuihin.`); note('esimerkiksi ' + R.w.map((d) => DIR[d][2]).join(', '));
      return `<div class="fy-row" data-fy-task="1"${fact({ t: 'own', s: R.s, e: R.e, w: R.w, stones, m })} style="height:345px;align-items:center;gap:18px;padding:10px">${gridPic(m, 58, [[...R.s, H[i][0]], [...R.e, G[i][0]], ...stones.map((x) => [...x, 'kivi'])], { start: R.s })}<div style="flex:1 1 0;display:grid;grid-template-columns:repeat(4,64px);gap:12px;justify-content:center">${Array.from({ length: 12 }, () => `<span class="fy-b" data-fy-free="1" style="width:64px;height:64px"></span>`).join('')}</div></div>`; }), key: 'Muukin reitti on oikein, jos se kiertää kivet ja vie perille. Ruutuja saa jäädä tyhjiksi.' };
  },
};
module.exports = { PAGES, FLAT, solid, gridPic, arrow, frame, arr };
