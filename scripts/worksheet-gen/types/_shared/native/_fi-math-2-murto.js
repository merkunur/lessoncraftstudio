/**
 * _fi-math-2-murto.js: fractions (batch fi-math-2, 2026-12-24).   osat G2-841 (2. luokka) · samannimiset G2-154 (3. luokka)
 */
'use strict';
const K = require('./_fi-math-2-kit.js'), G = require('./_fi-math-2-art.js');
const { part, lab, card, cols, col, row, text, box, eq, choice, lines, svg, shows, nimi, ri, pick, shuffle, many, kopio, spot, joo, seat, note, page } = K;
const { murtopalkki, ympyra } = G;
const NIMI = { 2: 'puolikas', 3: 'kolmasosa', 4: 'neljäsosa', 6: 'kuudesosa', 8: 'kahdeksasosa' }, ISO = { 2: 'Puolikas', 3: 'Kolmasosa', 4: 'Neljäsosa', 8: 'Kahdeksasosa' };
/** a bar without parts: the child divides it; marks for eighths below help */
const tyhja = (n, w = 480, marks = 8) => { let b = G.rect(2, 2, w - 4, 32, { f: '#FFFFFF', w: 1.8 }); for (let i = 1; i < marks; i++) b += G.line(2 + (w - 4) * i / marks, 34, 2 + (w - 4) * i / marks, 41, { c: '#8A857D', w: 1.6, cap: 'butt' }); return shows(svg(w, 44, b, { attr: ' data-lcs-prim="sk-art"' }), { jaa: n }); };

/* ------------------------------------------------------------------ G2-841 */
const osat = {
  mode: 'osat', title: 'Murtoluvut: enemmän osia, pienemmät osat',
  how: {
    1: 'Taitelkaa kaksi yhtä pitkää paperinauhaa: toinen kahteen, toinen neljään osaan. Lapsi vertaa, kumman osa on isompi.',
    2: 'Kaikki palkit ovat yhtä pitkiä. Kun samasta palkista tehdään enemmän osia, yhdestä osasta tulee pienempi.',
    3: 'Lapsi asettaa taitellut paperinauhat päällekkäin ja etsii kohdat, joissa osien reunat osuvat yhteen.',
  },
  know: 'Murtoluvussa alempi luku, nimittäjä, kertoo, moneenko yhtä suureen osaan kokonaisuus on jaettu. Osia voi verrata vain, kun kokonaisuudet ovat yhtä suuret.',
  fn(level) {
    if (level === 1) {
      const N = shuffle([2, 3, 4, 8]);
      const p1 = part('Väritä palkista yksi osa. Mikä osa se on? Ympyröi.', () => col(N.map((n, i) => { const w = shuffle([2, 3, 4, 8].filter((x) => x !== n)).slice(0, 2); const l = lab(i); note('yksi osa väritetty'); return card([l, shows(murtopalkki(n, 0, { w: 238, h: 36 }), { varita1: n }), choice(seat(NIMI[n], w.map((x) => NIMI[x]), spot(i, 3, 'n')), NIMI[n], { w: 116, gap: 6, fs: 16, fact: { osa: n } })], { h: 62, st: 'padding:7px 9px;gap:9px' }); }), 7));
      const P = many(3, () => { const [a, b] = shuffle([2, 3, 4, 8]).slice(0, 2); return [a, b]; }, ([a, b]) => Math.min(a, b) + '-' + Math.max(a, b));
      const p2 = part('Kumpi värillinen osa on suurempi? Ympyröi.', () => cols(P.map(([a, b], i) => card(col([row([lab(i), col([murtopalkki(a, 1, { w: 162, h: 32 }), murtopalkki(b, 1, { w: 162, h: 32 })], 5)], 6), choice([NIMI[a], NIMI[b]], NIMI[Math.min(a, b)], { w: 128, stack: 1, fs: 16, why: `1/${Math.min(a, b)} > 1/${Math.max(a, b)}` })], 8), { st: 'padding:9px 5px' })), 3));
      const k = kopio([2, 8, 4, 3, 6]);
      const p3 = part(`Jaa palkki ${k} yhtä suureen osaan. Väritä yksi ${NIMI[k]}.`, () => { note(k === 2 ? 'yksi viiva, yksi osa väritetty' : `${k - 1} viivaa, yksi osa väritetty`); return card(tyhja(k, 480, k % 3 ? 8 : 6), { st: 'padding:10px 12px;justify-content:center' }); });
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const p1 = part('Mikä osa palkista on väritetty? Kirjoita murtoluku.', () => cols(shuffle([2, 3, 4, 8]).map((n, i) => card([lab(i), murtopalkki(n, 1, { w: 226, h: 36 }), eq('{[1]/[' + n + ']}', { plain: 1, fw: 36, fh: 28, key: `1/${n}`, why: `1/${n} = 1/${n}` })], { h: 84, st: 'padding:7px 9px;gap:9px' })), 2));
      const V = shuffle([[2, 3], [2, 4], [2, 8], [3, 4], [3, 8], [4, 8]]);
      const bal = V.map(([a, b], i) => (i % 2 ? [b, a] : [a, b]));
      const p2 = part('Kumpi on enemmän? Kirjoita väliin < tai >.', () => cols(shuffle(bal).map(([a, b], i) => card([lab(i), eq(`{1/${a}} [${a < b ? '>' : '<'}] {1/${b}}`, { gap: 9 })], { h: 66, st: 'padding:6px 9px;justify-content:center' })), 3));
      const n = nimi(0), [a, b] = pick([[2, 4], [4, 8], [3, 8], [2, 8], [3, 4]]), q = K.yksi(['Pitsat', 'Omenapiirakat', 'Täytekakut', 'Mustikkapiirakat', 'Ruisleivät'], 'pyorea'), f = page().v % 2;
      const p3 = part('Lue ja ympyröi.', () => card([col([text(`${q} A ja B ovat yhtä suuret. A jaetaan ${f ? a : b} yhtä suureen osaan ja B ${f ? b : a} yhtä suureen osaan. ${n.n} haluaa suuren palan. Kumman palan ${n.n} valitsee?`, { w: 400 }), choice(['palan A', 'palan B'], f ? 'palan A' : 'palan B', { w: 92, why: `1/${a} > 1/${b}` })], 9), row([['A', f ? a : b], ['B', f ? b : a]].map(([t, k]) => col([ympyra(k, 0, 88), text(t, { st: 'text-align:center' })], 3)), 14)], { st: 'padding:10px 12px;justify-content:space-between' }));
      const us = page().v % 5 < 3;
      const p4 = part('Täydennä lause. Ympyröi oikea sana.', () => card([text(`Mitä ${us ? 'useampaan' : 'harvempaan'} osaan palkki jaetaan, sitä … osat ovat.`, { w: 440 }), choice(joo(0, 1, 'l') ? ['pienempiä', 'suurempia'] : ['suurempia', 'pienempiä'], us ? 'pienempiä' : 'suurempia', { w: 100, gap: 6, fs: 17, fact: { saanto: us ? 'useampaan' : 'harvempaan' } })], { h: 56, st: 'padding:8px 9px;gap:8px' }));
      return { html: [p1, p2, p3, p4] };
    }
    const E = shuffle(kopio([[[2, 4], [2, 8], [4, 8]], [[2, 6], [3, 6], [4, 8]], [[2, 10], [5, 10], [2, 4]], [[3, 9], [2, 6], [2, 8]], [[4, 8], [5, 10], [3, 6]]]));
    const p1 = part('Kuinka monta pientä osaa on yhtä paljon kuin iso osa?', () => col(E.map(([a, b], i) => card([lab(i), col([murtopalkki(a, 1, { w: 440, h: 30 }), murtopalkki(b, 0, { w: 440, h: 30 })], 5), eq(`{1/${a}} = {[${b / a}]/${b}}`, { fw: 38, fh: 28, gap: 9 })], { h: 86, st: 'padding:8px 9px;gap:22px' })), 7));
    const SARJA = K.yksi([[2, 3, 4, 8], [2, 3, 6, 8], [2, 4, 5, 10], [3, 4, 6, 8], [2, 3, 5, 10]], 'sarja'), O = K.sekoita(SARJA, (x) => -x);
    const p2 = part('Järjestä pienimmästä suurimpaan.', () => card(row([...O.map((n) => eq(`{1/${n}}`, { plain: 1, nokey: 1, why: `1/${n} = 1/${n}` })), `<span style="width:26px"></span>`, eq(SARJA.slice().reverse().map((n) => `{[1]/[${n}]}`).join(' < '), { fw: 34, fh: 28, gap: 8 })], 16), { h: 86, st: 'padding:7px 12px' }));
    const n = nimi(0), [a, b] = [[4, 8], [3, 8], [2, 4], [3, 4], [2, 8]][(page().v - 1) % 5];
    const p3 = part(`${n.n} sanoo: ”${ISO[b]} on suurempi kuin ${NIMI[a]}, koska ${b} on enemmän kuin ${a}.” Mikä meni väärin?`, () => lines(2, '', `kun osia on enemmän, yksi osa on pienempi: ${NIMI[b]} on pienempi kuin ${NIMI[a]}`));
    const p4 = part(`Todista piirtämällä: väritä palkeista ${NIMI[a]} ja ${NIMI[b]}.`, () => { note(`ylemmässä palkissa ${a} osaa, alemmassa ${b} osaa, kummastakin yksi väritetty`); return card(col([tyhja(a, 480, a === 3 ? 3 : 8), tyhja(b)], 6), { st: 'padding:9px 12px' }); });
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G2-154 */
const F = (a, n) => `{${a}/${n}}`;
const samat = {
  mode: 'samannimiset', title: 'Samannimisten murtolukujen yhteen- ja vähennyslasku',
  how: {
    1: 'Lapsi laskee värilliset osat. Osien koko ei muutu, vaikka niitä tulee lisää: siksi nimittäjä pysyy samana.',
    2: 'Sanokaa lasku ääneen sanoilla, esimerkiksi ”kaksi viidesosaa ja yksi viidesosa”. Silloin kuulee, että lasketaan vain osien määrää.',
    3: 'Lapsi päättelee, montako osaa puuttuu. Selityksessä kerrotaan, miksi nimittäjiä ei lasketa yhteen.',
  },
  know: 'Samannimisillä murtoluvuilla on sama nimittäjä. Osoittaja on viivan yläpuolella ja kertoo, montako osaa otetaan. Nimittäjä on viivan alapuolella ja kertoo osien koon.',
  fn(level) {
    if (level === 1) {
      const [p0k, p0n] = kopio([[1, 4], [5, 6], [3, 5], [7, 8], [4, 7]]);
      const p1 = part('Mikä osa palkista on väritetty? Kirjoita luvut.', () => card([murtopalkki(p0n, p0k, { w: 240, h: 38 }), eq(`{[${p0k}]/[${p0n}]}`, { plain: 1, fw: 38, key: `${p0k}/${p0n}`, why: `${p0k}/${p0n} = ${p0k}/${p0n}` }), col([row([text('Osoittaja on', { w: 112 }), box(String(p0k), { w: 46, h: 32, why: `${p0k} = ${p0k}` })], 6), row([text('Nimittäjä on', { w: 112 }), box(String(p0n), { w: 46, h: 32, why: `${p0n} = ${p0n}` })], 6)], 6)], { h: 92, st: 'padding:8px 12px;gap:20px' }));
      const A = many(4, () => { const n = pick([4, 5, 6, 7, 8]), a = ri(1, n - 2), b = ri(1, n - 1 - a); return a === b && n === 4 ? null : [n, a, b]; }, ([n, a, b]) => [`${n}-${a + b}`, 'q' + n + a]);
      const p2 = part('Laske yhteen. Katso palkkia.', () => cols(A.map(([n, a, b], i) => card(col([row([lab(i), murtopalkki(n, a, { w: 262, h: 34, k2: b })], 6), row([eq(`${F(a, n)} + ${F(b, n)} = ${F(`[${a + b}]`, n)}`, { fw: 38 })], 0, 'padding-left:32px')], 8), { st: 'padding:9px 9px' })), 2));
      const B = many(4, () => { const n = pick([4, 5, 6, 7, 8]), a = ri(2, n - 1), b = ri(1, a - 1); return [n, a, b]; }, ([n, a, b]) => [`${n}-${a - b}`, 'q' + n + a]);
      const p3 = part('Vähennä. Vedä yli osat, jotka otat pois.', () => cols(B.map(([n, a, b], i) => card(col([row([lab(i), murtopalkki(n, a, { w: 262, h: 34 })], 6), row([eq(`${F(a, n)} − ${F(b, n)} = ${F(`[${a - b}]`, n)}`, { fw: 38 })], 0, 'padding-left:32px')], 8), { st: 'padding:9px 9px' })), 2));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const M = many(8, (i) => { const n = ri(5, 12), a = ri(2, n - 2), b = i % 2 ? ri(1, a - 1) : ri(1, n - a - 1); return i % 2 ? [n, a, '−', b, a - b] : [n, a, '+', b, a + b]; }, ([n, a, o, b, s]) => ['s' + n + '-' + s, 'q' + n + a]);
      const p1 = part('Laske. Katso ensin merkki.', () => cols(shuffle(M).map(([n, a, o, b, s], i) => card([lab(i), eq(`${F(a, n)} ${o} ${F(b, n)} = ${F(`[${s}]`, `[${n}]`)}`, { fw: 40, fh: 28 })], { h: 78, st: 'padding:6px 10px' })), 2));
      const H = many(3, () => { const n = pick([3, 4, 5, 6, 8, 10]), a = ri(1, n - 1); return 2 * a === n ? null : [n, a]; }, ([n]) => n);
      const p2 = part('Täydennä yhdeksi kokonaiseksi.', () => cols(H.map(([n, a], i) => card([lab(i), eq(`${F(a, n)} + ${F(`[${n - a}]`, n)} = 1`, { fw: 38 })], { h: 74, st: 'padding:6px 8px;gap:6px' })), 3));
      const x = nimi(0), n = pick([6, 8, 10]), a = ri(2, n / 2 - 1), b = many(1, () => { const z = ri(1, n - a - 1); return z === a ? null : z; })[0], T = [[`Pitsa on jaettu ${n} yhtä suureen palaan. ${x.n} syö ${a} palaa ja Vilja syö ${b} ${b > 1 ? 'palaa' : 'palan'}. Mikä osa pitsasta on syöty?`, '+', a + b], [`Suklaalevystä on jäljellä ${a + b} ${n === 10 ? 'kymmenesosaa' : n === 8 ? 'kahdeksasosaa' : 'kuudesosaa'}. ${x.n} syö ${b > 1 ? b : 'yhden'} ${n === 10 ? 'kymmenesosa' : n === 8 ? 'kahdeksasosa' : 'kuudesosa'}${b > 1 ? 'a' : 'n'} koko levystä. Mikä osa levystä jää?`, '−', a], [`Kasvimaa on jaettu ${n} yhtä suureen osaan. Porkkanoita kasvaa ${a} osassa ja perunoita ${b} osassa. Mikä osa kasvimaasta on istutettu?`, '+', a + b], [`Paperi on jaettu ${n} yhtä suureen osaan. ${x.n} värittää ${a} osaa siniseksi ja ${b} ${b > 1 ? 'osaa' : 'osan'} keltaiseksi. Mikä osa paperista on väritetty?`, '+', a + b], [`Piirakasta on jäljellä ${a + b} ${n === 10 ? 'kymmenesosaa' : n === 8 ? 'kahdeksasosaa' : 'kuudesosaa'}. ${x.n} syö ${b > 1 ? b : 'yhden'} ${n === 10 ? 'kymmenesosa' : n === 8 ? 'kahdeksasosa' : 'kuudesosa'}${b > 1 ? 'a' : 'n'} koko piirakasta. Mikä osa piirakasta jää?`, '−', a]][page().v % 5];
      const p3 = part('Lue. Kirjoita lasku ja vastaus.', () => card(row([text(T[0], { w: 320 }), eq(T[1] === '+' ? `${F(`[${a}]`, `[${n}]`)} + ${F(`[${b}]`, `[${n}]`)} = ${F(`[${a + b}]`, `[${n}]`)}` : `${F(`[${a + b}]`, `[${n}]`)} − ${F(`[${b}]`, `[${n}]`)} = ${F(`[${a}]`, `[${n}]`)}`, { fw: 42, fh: 30, gap: 8 })], 16), { h: 96, st: 'padding:9px 12px' }));
      return { html: [p1, p2, p3] };
    }
    const M = many(6, (i) => { const n = ri(6, 12), a = ri(2, n - 3), b = ri(1, n - a - 1), s = a + b; if (a === b) return null; return [`${F(`[${a}]`, n)} + ${F(b, n)} = ${F(s, n)}`, `${F(s, n)} − ${F(`[${a}]`, n)} = ${F(b, n)}`, `${F(`[${s}]`, n)} − ${F(a, n)} = ${F(b, n)}`, `1 − ${F(a, n)} = ${F(`[${n - a}]`, n)}`, `${F(a, n)} + ${F(b, n)} + ${F(`[${n - s}]`, n)} = 1`, `${F(a, n)} + ${F(`[${b}]`, n)} = ${F(s, n)}`][i]; }, (s) => s);
    const p1 = part('Mikä osoittaja puuttuu?', () => cols(shuffle(M).map((s, i) => card([lab(i), eq(s, { fw: 38 })], { h: 73, st: 'padding:6px 10px' })), 2));
    const x = nimi(0), y = nimi(1), [a, b, n] = kopio([[2, 1, 7], [2, 3, 9], [2, 1, 5], [3, 2, 8], [1, 4, 6]]);
    const p2 = part(`${x.n} laskee väärin: ${a}/${n} + ${b}/${n} = ${a + b}/${2 * n}. Mikä meni väärin?`, () => col([lines(3, '', `nimittäjiä ei lasketa yhteen, osien koko pysyy samana`), row([text('Oikein:'), eq(`${F(a, n)} + ${F(b, n)} = ${F(`[${a + b}]`, `[${n}]`)}`, { fw: 40, fh: 28 })], 12)], 7));
    const m = pick([8, 10, 12]), c = ri(2, 3), d = ri(1, 2) + 3, r = m - c - d, W = { 8: 'kahdeksasosaa', 10: 'kymmenesosaa', 12: 'kahdestoistaosaa' }[m];
    const p3 = part('Ratkaise.', () => card(col([text(K.yksi([['maalaa aitaa', 'maalaa', 'aidasta', 'maalaamatta'], ['lukee kirjaa', 'lukee', 'kirjasta', 'lukematta'], ['leikkaa nurmikkoa', 'leikkaa', 'nurmikosta', 'leikkaamatta'], ['kitkee kasvimaata', 'kitkee', 'kasvimaasta', 'kitkemättä'], ['kokoaa palapeliä', 'kokoaa', 'palapelistä', 'kokoamatta']].map((w) => `${y.n} ${w[0]}. Lauantaina hän ${w[1]} ${c} ${W} ${w[2]} ja sunnuntaina ${d} ${W}. Mikä osa ${w[2]} on vielä ${w[3]}?`), 'tyo'), { w: 640 }), row([eq(`1 − ${F(`[${c}]`, `[${m}]`)} − ${F(`[${d}]`, `[${m}]`)} = ${F(`[${r}]`, `[${m}]`)}`, { fw: 42, fh: 30, gap: 8 })], 0)], 8), { st: 'padding:10px 12px' }));
    return { html: [p1, p2, p3] };
  },
};
module.exports = { PAGES: { 'G2-841': osat, 'G2-154': samat } };
