/**
 * _fi-math-2-luvut.js: 3. luokka, luvut (batch fi-math-2, 2026-12-24).
 *   tuhat G3-282 · luvut1000 G3-283 · paassa G3-633 · kymppitonni G3-171 · kymmenesosat G3-195 (new) · pakkanen G3-196 (new)
 */
'use strict';
const K = require('./_fi-math-2-kit.js'), G = require('./_fi-math-2-art.js');
const { part, lab, card, cols, col, row, text, read, mid, box, eq, choice, lines, vast, taulu, nimi, ri, pick, shuffle, many, deal, kopio, spot, joo, sekoita, seat, shows, nf, note, page } = K;
const YKS = ['', 'yksi', 'kaksi', 'kolme', 'neljä', 'viisi', 'kuusi', 'seitsemän', 'kahdeksan', 'yhdeksän'];
/** 345 → kolmesataaneljäkymmentäviisi (1-999) */
const sana = (n) => { const s = Math.floor(n / 100), k = Math.floor(n / 10) % 10, y = n % 10; return (s ? (s === 1 ? 'sata' : YKS[s] + 'sataa') : '') + (k === 1 ? (y === 0 ? 'kymmenen' : YKS[y] + 'toista') : (k ? YKS[k] + 'kymmentä' : '') + YKS[y]); };
const palikat = (n, u = 3.4, o = {}) => { const h = n >= 1000 ? undefined : 10 * u + 8; return shows(G.A.blocks(n, { u, h, ...o }), { palikat: n }); };
const digits = (n) => String(n).split('').map(Number);

/* ------------------------------------------------------------------ G3-282 */
const tuhat = {
  mode: 'tuhat', title: 'Tuhat: 10 sataa, 100 kymmentä',
  how: {
    1: 'Rakentakaa ensin tuhat yhdessä satalevyistä ja laskekaa ääneen sata kerrallaan. Sen jälkeen lapsi laskee kuvien satalevyt ja miettii, kuinka monta sataa tuhannesta puuttuu.',
    2: 'Vaihtakaa yksi satalevy kymmensauvoihin. Lapsi kertoo ääneen, montako sauvaa tarvitaan. Vertailutehtävässä muutetaan molemmat määrät samaan muotoon ennen kuin verrataan.',
    3: 'Tuhanteen täydennetään kahdessa vaiheessa: ensin seuraavaan täyteen kymmeneen tai sataan, sitten tuhanteen. Viimeisen tehtävän perustelut kuunnellaan yhdessä.',
  },
  know: 'Kymmenen samanlaista muodostaa aina seuraavan yksikön: ykkösistä tulee kymmenen, kymmenistä sata ja sadoista tuhat. Luvut tuhannesta alkaen kirjoitetaan välilyönnillä kolmen numeron ryhmiin, esimerkiksi 1 000.',
  fn(level) {
    if (level === 1) {
      const p1 = part('Laske satalevyt. Täydennä lasku.', () => cols(kopio([[4, 5, 8, 7], [3, 6, 4, 5], [8, 7, 3, 6], [2, 6, 9, 3], [7, 9, 2, 8]]).map((n, i, all) => card(col([row([lab(i), palikat(n * 100, Math.max(...all) > 7 ? 2.1 : 2.6)], 6), row([eq(`[${n}] · 100 = [${n * 100}]`)], 0, 'padding-left:30px')], 9), { st: 'padding:10px 9px' })), 2));
      const p2 = part('Kuinka paljon puuttuu tuhannesta? Täydennä.', () => cols(kopio([[600, 100, 400, 500, 800, 700], [200, 300, 900, 600, 100, 400], [500, 800, 700, 200, 300, 900], [200, 950, 700, 450, 500, 750], [600, 350, 100, 850, 250, 400]]).map((n, i) => card([lab(i), eq(`${n} + [${1000 - n}] = 1000`, { w: 62 })], { h: 48, st: 'padding:5px 12px' })), 2, 7));
      const a = nimi(0), [tarina, m, astia, tavara, minne] = kopio([
        [`Koulun varastossa on 1000 kynää. Yhdessä laatikossa on 100 kynää. ${a.n} vie luokkiin 7 laatikkoa.`, 7, 'laatikkoa', 'kynää', 'varastoon'],
        ['Koululla on 1000 paperiarkkia. Yhdessä paketissa on 100 arkkia. Luokka käyttää 6 pakettia.', 6, 'pakettia', 'arkkia', 'jäljelle'],
        ['Kaupassa on 1000 mandariinia, 100 joka laatikossa. Kauppias myy 2 laatikkoa.', 2, 'laatikkoa', 'mandariinia', 'kauppaan'],
        ['Postissa on 1000 kirjettä. Yhdessä säkissä on 100 kirjettä. Autoon viedään 3 säkkiä.', 3, 'säkkiä', 'kirjettä', 'postiin'],
        ['Leipomossa on 1000 sämpylää. Yhdessä korissa on 100 sämpylää. Kauppaan viedään 8 koria.', 8, 'koria', 'sämpylää', 'leipomoon'],
      ]);
      const p3 = part('Laske ja kirjoita vastaukset.', () => col([read(tarina), card(row([lab(0), text(`Montako ${astia} jää ${minne}?`, { w: 330 }), vast(10 - m, astia, `1000 : 100 − ${m} = ${10 - m}`, { bare: 1 })], 8), { h: 54 }), card(row([lab(1), text(`Montako ${tavara} jää ${minne}?`, { w: 330 }), vast((10 - m) * 100, tavara, `1000 − ${m} · 100 = ${(10 - m) * 100}`, { bare: 1 })], 8), { h: 54 })], 8));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const Q = kopio([[[8, 83], [5, 54], [4, 35]], [[6, 63], [10, 94], [7, 73]], [[4, 44], [8, 76], [6, 65]], [[7, 66], [4, 43], [5, 58]], [[6, 64], [7, 75], [3, 26]]]);
      const A = many(6, (i) => { const n = i % 2 ? ri(2, 9) * 10 : ri(21, 98); return Q.some((q) => q[1] === n) ? null : n; }, (n) => n);
      const p1 = part('Kuinka monta kymmentä? Yhdessä sadassa on 10 kymmentä.', () => cols(A.map((n, i) => card([lab(i), i < 3 ? eq(`${n * 10} = [${n}] · 10`, { w: 62 }) : eq(`${n} · 10 = [${n * 10}]`, { w: 66 })], { h: 62 })), 2));
      const p2 = part('Täydennä tuhanteen.', () => cols(many(4, () => { const x = ri(11, 89); return x % 10 === 0 || A.includes(x) || A.includes(100 - x) ? null : x * 10; }, (x) => [Math.floor(x / 100), x % 100]).map((x, i) => card([lab(i), eq(`${x} + [${1000 - x}] = 1000`, { w: 66 })], { h: 66 })), 2));
      const p3 = part('Kumpi on enemmän? Ympyröi.', () => cols(Q.map(([s, k], i) => { const L = lab(i), big = s * 10 > k, x = `${s} sataa`, y = `${k} kymmentä`; return card(row([L, choice(spot(i, 2, 'kumpi') ? [y, x] : [x, y], big ? x : y, { stack: true, w: 145, why: big ? `${s * 100} > ${k * 10}` : `${k * 10} > ${s * 100}` })], 8), { h: 104 }); }), 3));
      return { html: [p1, p2, p3] };
    }
    const p1 = part('Täydennä tuhanteen.', () => cols(many(6, (i) => { const x = i < 2 ? 1000 - ri(2, 9) : i < 4 ? ri(2, 8) * 100 + ri(91, 98) : ri(12, 88) * 10 + ri(1, 9); return x; }, (x) => [x, 'k' + (x % 100)]).map((x, i) => card([lab(i), eq(`${x} + [${1000 - x}] = 1000`, { w: 66 })], { h: 52 })), 2));
    const a = nimi(0), b = nimi(1), m = kopio([72, 63, 38, 45, 26]);
    const A2 = K.yksi([[`Myyjäisiin painettiin 1000 arpaa. Arvat ovat 10 arvan nipuissa. ${a.g} luokka on myynyt ${m} nippua.`, 'nippua', 'arpaa'], [`Kirpputorille tuodaan 1000 korttia. Kortit ovat 10 kortin pinoissa. ${a.n} myy ${m} pinoa.`, 'pinoa', 'korttia'], [`Juhliin tilattiin 1000 lautasta. Lautaset ovat 10 lautasen pakkauksissa. Vieraille avataan ${m} pakkausta.`, 'pakkausta', 'lautasta'], [`Puutarhassa on 1000 kukkasipulia. Sipulit ovat 10 sipulin pusseissa. Lapset istuttavat ${m} pussia.`, 'pussia', 'sipulia'], [`Askarteluvarastossa on 1000 helmeä. Helmet ovat 10 helmen rasioissa. ${a.g} luokka käyttää ${m} rasiaa.`, 'rasiaa', 'helmeä']], 'tuhat');
    const p2 = part('Lue, laske ja vastaa.', () => col([read(A2[0]), card(row([lab(0), text(`Montako ${A2[1]} on jäljellä?`, { w: 300 }), vast(100 - m, A2[1], `1000 : 10 − ${m} = ${100 - m}`, { bare: 1 })], 8), { h: 52 }), card(row([lab(1), text(`Montako ${A2[2]} on jäljellä?`, { w: 300 }), vast((100 - m) * 10, A2[2], `1000 − ${m} · 10 = ${(100 - m) * 10}`, { bare: 1 })], 8), { h: 52 })], 8));
    const L = [['99 kymmentä ja 10 ykköstä', 99, 10, 10, 1], ['9 sataa ja 9 kymmentä', 9, 100, 9, 10], ['8 sataa ja 20 kymmentä', 8, 100, 20, 10], ['90 kymmentä ja 10 ykköstä', 90, 10, 10, 1], ['5 sataa ja 50 kymmentä', 5, 100, 50, 10], ['7 sataa ja 40 kymmentä', 7, 100, 40, 10]], q = L[(page().v - 1) % 6], s = q[1] * q[2] + q[3] * q[4], ok = s === 1000;
    const p3 = part(`${b.n} sanoo: ”Tuhat on ${q[0]}.” Onko se totta? Perustele.`, () => col([choice(['kyllä', 'ei'], ok ? 'kyllä' : 'ei', { w: 100, why: `${q[1]} · ${q[2]} + ${q[3]} · ${q[4]} ${ok ? '=' : s > 1000 ? '>' : '<'} 1000` }), lines(3, '', `esimerkiksi: ${q[1]} · ${q[2]} = ${q[1] * q[2]} ja ${q[3]} · ${q[4]} = ${q[3] * q[4]}, yhteensä ${nf(s)}`)], 6));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-283 */
const luvut1000 = {
  mode: 'luvut1000', title: 'Lue, kirjoita ja näytä lukuja tuhanteen asti',
  how: {
    1: 'Lapsi sanoo ensin, montako sataa, kymmentä ja ykköstä kuvassa on, ja lukee sitten luvun ääneen. Pitkän lukusanan voi jakaa viivoilla osiin: sadat, kymmenet, ykköset.',
    2: 'Lukekaa lukusanat yhdessä ääneen ja taputtakaa jokaisesta osasta: sadat, kymmenet, ykköset. Lukusuoralla selvitetään ensin, kuinka suuri yksi väli on.',
    3: 'Lukusanat kirjoitetaan yhteen, ilman välilyöntejä. Korttitehtävässä lapsi voi kokeilla oikeilla numerokorteilla. Arvoituksen lukua kokeillaan jokaiseen vihjeeseen.',
  },
  know: 'Luvut kirjoitetaan sanoina yhteen: kolmesataaneljäkymmentäviisi. Nolla näyttää tyhjän paikan: jos kymmeniä ei ole, kymmenten paikalle kirjoitetaan nolla.',
  fn(level) {
    if (level === 1) {
      const N = many(3, (i) => { const s = ri(1, 4), k = i === 2 ? 0 : ri(1, 6), y = ri(2, 8); return s === k || k === y || s === y ? null : s * 100 + k * 10 + y; }, (n) => ['s' + digits(n)[0], 'y' + (n % 10), n]);
      const order = shuffle(N);
      const p1 = part('Mikä luku on kuvassa? Täytä ruudut.', () => col(order.map((n, i) => { const d = digits(n); return card([lab(i), `<div style="width:310px">${palikat(n, 4.4)}</div>`, col([row([eq(`${n} = [${d[0]}] · 100 + [${d[1]}] · 10 + [${d[2]}]`.replace(`${n} = `, ''), { plain: 1, fs: 18, w: 36, h: 34, gap: 4, why: `${n} = ${d[0]} · 100 + ${d[1]} · 10 + ${d[2]}` })]), row([text('Luku on'), eq(`[${n}]`, { plain: 1, w: 72, why: `${d[0]} · 100 + ${d[1]} · 10 + ${d[2]} = ${n}` })], 8)], 8)], { st: 'padding:9px 10px;gap:6px' }); }), 9));
      const p2 = part('Lue lukusana. Ympyröi sama luku numeroin.', () => col(many(4, () => { const [a, b, c] = [ri(2, 9), ri(2, 9), ri(1, 9)]; return new Set([a, b, c]).size < 3 ? null : a * 100 + b * 10 + c; }, (n) => ['a' + digits(n)[0], n]).map((n, i) => { const [a, b, c] = digits(n), w = [a * 100 + c * 10 + b, b * 100 + a * 10 + c]; return card([lab(i), text(sana(n), { w: 352 }), choice(seat(nf(n), w.map(String), spot(i, 3, 'sana')), nf(n), { w: 66, gap: 8, fact: { sana: sana(n), n } })], { h: 54 }); }), 7));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const W4 = many(4, (i) => { const n = i === 1 ? ri(2, 9) * 100 + ri(2, 9) : i === 2 ? ri(2, 9) * 100 + ri(1, 9) * 10 : i === 3 ? ri(2, 9) * 100 + ri(11, 19) : ri(2, 9) * 100 + ri(2, 9) * 10 + ri(1, 9); return n; }, (n) => ['a' + Math.floor(n / 100), n]);
      const p1 = part('Kirjoita luku numeroin.', () => col(shuffle(W4).map((n, i) => card([lab(i), text(sana(n), { w: 430 }), eq(`[${n}]`, { plain: 1, w: 80, key: `${n}`, why: `${n} = ${Math.floor(n / 100) * 100} + ${n % 100}` })], { h: 50 })), 7));
      const D = many(4, (i) => { const n = i === 1 ? ri(2, 9) * 100 + ri(2, 9) : ri(2, 9) * 100 + ri(1, 9) * 10 + (i === 3 ? 0 : ri(1, 9)); return W4.includes(n) ? null : n; }, (n) => ['a' + Math.floor(n / 100), n]);
      const p2 = part('Jaa luku osiin: sadat, kymmenet ja ykköset.', () => cols(D.map((n, i) => { const o = [Math.floor(n / 100) * 100, Math.floor(n / 10) % 10 * 10, n % 10].filter(Boolean); return card([lab(i), eq(`${n} = ${o.map((x) => `[${x}]`).join(' + ')}`, { fs: 19, w: 48 })], { h: 54, st: 'padding:8px 7px;gap:4px' }); }), 2));
      const pt = many(4, () => { const x = ri(1, 19) * 50; return x === 500 ? null : x; }, (x) => [x, 'n' + Math.floor(x / 150)]).sort((a, b) => a - b);
      const p3 = part('Mikä luku on nuolen kohdalla?', () => card(col([G.lukusuora({ min: 0, max: 1000, step: 50, nums: [0, 500, 1000], pts: pt.map((v, i) => ({ v, l: 'abcd'[i] })), w: 640 }), row(pt.map((v, i) => row([lab(i), eq(`[${v}]`, { plain: 1, w: 70 })], 4)), 40, 'justify-content:center')], 6), { st: 'padding:9px 6px' }));
      return { html: [p1, p2, p3] };
    }
    const W2 = many(2, (i) => (i ? ri(2, 9) * 100 + ri(11, 19) : ri(2, 9) * 100 + ri(2, 9) * 10 + ri(1, 9)), (n) => Math.floor(n / 100));
    const p1 = part('Kirjoita luku sanoin.', () => col(W2.map((n, i) => card([lab(i), text(String(n), { fs: 22, w: 50 }), lines(1, '', sana(n), 540)], { h: 45 })), 6));
    const D = many(2, (i) => { const d = many(3, () => ri(i ? 0 : 1, 9), (x) => x); return i && !d.includes(0) ? null : d; }, (d) => d.slice().sort().join('')).map((d) => {
      // the cards never lie in the order of an answer
      const [x, y, z] = d.slice().sort((a, b) => a - b), s = d.join(''); return x === 0 && [`${y}0${z}`, `0${y}${z}`].includes(s) ? [z, 0, y] : s === `${z}${y}${x}` || s === `${x}${y}${z}` ? [d[1], d[0], d[2]] : d;
    });
    const kortti = (d) => `<span style="box-sizing:border-box;width:44px;height:54px;border:2px solid ${K.T.teal};border-radius:8px;background:${K.T.tealSoft};font-family:'Baloo 2',cursive;font-weight:700;font-size:28px;line-height:52px;text-align:center;flex-shrink:0">${d}</span>`;
    const p2 = part('Tee kolmella kortilla kolminumeroisia lukuja. Käytä jokaista korttia.', () => col(D.map((d, i) => { const up = d.slice().sort((a, b) => b - a), lo = d.slice().sort((a, b) => a - b); if (lo[0] === 0) [lo[0], lo[1]] = [lo[1], 0]; page().printed.push(d.join(' ')); return card([lab(i), shows(row(d.map(kortti), 7), { kortit: d }), row([text('suurin luku:'), eq(`[${up.join('')}]`, { plain: 1, w: 68, key: 'suurin ' + up.join('') })], 6), row([text('pienin luku:'), eq(`[${lo.join('')}]`, { plain: 1, w: 68, key: 'pienin ' + lo.join('') })], 6)], { st: 'gap:14px' }); }), 7));
    const R = many(2, () => { const s = ri(3, 9), k = ri(1, s - 1), y = ri(0, 9); return s === y || k === y ? null : [s, k, y]; }, ([s]) => s);
    const p3 = part('Päättele luku vihjeistä.', () => cols(R.map(([s, k, y], i) => { const e = s - k; return card(col([row([lab(i), text(`Satoja on ${s}.`)]), text(`Kymmeniä on ${e} vähemmän kuin satoja.\n${y === 0 ? 'Ykkösiä ei ole yhtään.' : `Ykkösiä on ${y}.`}`), row([text('Luku on'), eq(`[${s * 100 + k * 10 + y}]`, { plain: 1, w: 74, why: `${s} · 100 + (${s} − ${e}) · 10 + ${y} = ${s * 100 + k * 10 + y}` })], 8)], 2)); }), 2));
    const a = ri(2, 7) * 100, pt = many(3, () => { const x = a + ri(1, 19) * 10; return x === a + 100 ? null : x; }, (x) => [x, 'n' + Math.floor((x - a) / 30)]).sort((x, y) => x - y);
    const p4 = part('Mikä luku on nuolen kohdalla?', () => card(col([G.lukusuora({ min: a, max: a + 200, step: 10, nums: [a, a + 100, a + 200], pts: pt.map((v, i) => ({ v, l: 'abc'[i] })), w: 640 }), row(pt.map((v, i) => row([lab(i), eq(`[${v}]`, { plain: 1, w: 70 })], 4)), 40, 'justify-content:center')], 2), { st: 'padding:4px 6px' }));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-633 */
const paassa = {
  mode: 'paassa', title: 'Päässälaskua täysillä sadoilla ja kymmenillä',
  how: {
    1: 'Sanokaa laskut ääneen: kolme kymmentä plus neljä kymmentä, kolme sataa plus neljä sataa. Lapsi huomaa, että sama pieni lasku auttaa joka kerta.',
    2: 'Kysy ennen laskemista: muuttuvatko sadat vai kymmenet? Kun summa menee yli täyden sadan, lapsi jakaa lisättävän luvun kahteen osaan niin, että tulee ensin täysi sata.',
    3: 'Puuttuvan luvun voi laskea vastakkaisella laskulla. Kuunnelkaa viimeisessä tehtävässä monta tapaa: kaikki tavat, jotka vievät oikeaan vastaukseen, kelpaavat.',
  },
  know: 'Päässälaskussa luvun arvo pidetään mielessä: kolmesataa on 3 sataa ja kolmekymmentä on 3 kymmentä. Siksi yhteenlaskut lukualueella 0–20 kannattaa osata ulkoa.',
  fn(level) {
    if (level === 1) {
      const S = many(6, (i) => { const a = ri(3, 9), b = ri(1, 8); if (i % 2) return a > b && a - b > 1 && b > 1 ? [a, '−', b, a - b] : null; return a + b < 10 && b > 1 ? [a, '+', b, a + b] : null; }, ([a, o, b]) => [[a, b].sort().join('-') + o, a + o + 'x']);
      const p1 = part('Laske ensin pieni lasku. Käytä sitä apuna.', () => cols(S.map(([a, o, b, s], i) => card(col([row([lab(i), eq(`${a} ${o} ${b} = [${s}]`, { w: 44 })]), eq(`${a * 10} ${o} ${b * 10} = [${s * 10}]`, { w: 52 }), eq(`${a * 100} ${o} ${b * 100} = [${s * 100}]`, { w: 58 })], 7, 'align-items:flex-end'), { st: 'justify-content:center;padding:10px 6px' })), 3));
      const M = many(6, (i) => { const s = ri(1, 9) * 100, k = ri(1, 9) * 10; return i % 2 ? [s + k, '−', i === 5 ? s : k, i === 5 ? k : s] : [s, '+', k, s + k]; }, ([a, , , s]) => [Math.floor(Math.max(a, s) / 100), 'k' + (Math.max(a, s) % 100)]);
      const p2 = part('Laske päässä.', () => cols(M.map(([a, o, b, s], i) => card([lab(i), eq(`${a} ${o} ${b} = [${s}]`, { w: 56, fs: 20 })], { h: 58, st: 'padding:8px 8px;gap:4px' })), 3));
      const a = nimi(0), [x, y, tarina, u] = kopio([
        [500, 300, `${a.n} kerää postikortteja. Punaisessa laatikossa on 500 korttia ja sinisessä 300 korttia. Montako korttia laatikoissa on yhteensä?`, 'korttia'],
        [400, 300, 'Koulun kirjastossa on 400 tietokirjaa ja 300 satukirjaa. Montako kirjaa siellä on yhteensä?', 'kirjaa'],
        [600, 200, 'Junassa on 600 matkustajaa. Asemalla nousee kyytiin 200. Montako matkustajaa junassa on sitten?', 'matkustajaa'],
        [200, 500, 'Konserttiin myydään maanantaina 200 lippua ja tiistaina 500 lippua. Montako lippua myydään yhteensä?', 'lippua'],
        [300, 600, 'Uimahallissa käy perjantaina 300 ihmistä ja lauantaina 600 ihmistä. Montako ihmistä siellä käy yhteensä?', 'ihmistä'],
      ]);
      const p3 = part('Laske ja kirjoita vastaus.', () => card(col([text(tarina, { w: 640 }), row([eq(`[${x}] + [${y}] = [${x + y}]`, { w: 62 }), vast(x + y, u, `${x} + ${y} = ${x + y}`)], 26)], 8)));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const A = many(4, (i) => { const n = ri(3, 6) * 100 + ri(3, 6) * 10, s = ri(2, 3), op = i % 2 ? '−' : '+'; if (op === '−' && (n / 100 - s < 1 || (n % 100) / 10 - s < 1)) return null; return [n, op, s]; }, ([n]) => [n, 'k' + n % 100]);
      const p1 = part('Muuttuvatko sadat vai kymmenet? Laske.', () => cols(A.map(([n, o, s], i) => { const f = (b) => (o === '+' ? n + b : n - b), sw = (page().v + i) % 2 ? [s * 100, s * 10] : [s * 10, s * 100]; return card(row([lab(i), col(sw.map((b) => eq(`${n} ${o} ${b} = [${f(b)}]`, { w: 66 })), 8)], 8), { h: 96, st: 'justify-content:center' }); }), 2));
      const B = many(3, (i) => { const a = ri(6, 9) * 10, b = ri(3, 8) * 10, h = i * ri(1, 4) * 100; return a + b <= 110 || a === b || a === 100 - (b - (100 - a)) ? null : [h + a, b, 100 - a]; }, ([a, b]) => ['a' + a % 100, 'b' + b, 'h' + Math.floor(a / 100)]);
      const p2 = part('Laske ensin täyteen sataan ja sitten loput.', () => col(B.map(([a, b, c], i) => card([lab(i), eq(`${a} + ${b} = ${a} + [${c}] + [${b - c}] = [${a + b}]`, { w: 62 })], { h: 56, st: 'padding:8px 12px' })), 7));
      const a = nimi(0), [x, y, tarina, u] = kopio([
        [660, 90, `Luokka 3A on lukenut lukuviikolla 660 sivua. ${a.n} lukee vielä 90 sivua lisää. Montako sivua luokka on silloin lukenut?`, 'sivua'],
        [470, 80, 'Kioskilla on 470 mehutölkkiä. Auto tuo sinne 80 tölkkiä lisää. Montako mehutölkkiä kioskilla on sitten?', 'mehutölkkiä'],
        [360, 50, `${a.n} näkee lintutornista aamulla 360 hanhea. Illalla hän näkee 50 hanhea lisää. Montako hanhea hän näkee päivän aikana?`, 'hanhea'],
        [280, 70, 'Juna on kulkenut 280 kilometriä. Perille on vielä 70 kilometriä. Kuinka monta kilometriä koko matka on?', 'kilometriä'],
        [570, 60, 'Rakentaja käyttää katokseen 570 naulaa ja portaisiin 60 naulaa. Montako naulaa hän käyttää yhteensä?', 'naulaa'],
      ]);
      const p3 = part('Laske ja kirjoita vastaus.', () => card(col([text(tarina, { w: 640 }), row([eq(`[${x}] + [${y}] = [${x + y}]`, { w: 66 }), vast(x + y, u, `${x} + ${y} = ${x + y}`)], 26)], 9)));
      return { html: [p1, p2, p3] };
    }
    const Q = many(6, (i) => { const a = ri(12, 48) * 10, b = ri(12, 48) * 10; if (a % 100 === 0 || b % 100 === 0 || a === b || a + b > 980) return null; const t = i % 3, bridge = (a % 100) + (b % 100) >= 100; if ((i < 3) === bridge) return null; return [t, a, b]; }, ([, a, b]) => [a, b, a + b]);
    const p1 = part('Mikä luku puuttuu? Laske päässä.', () => cols(Q.map(([t, a, b], i) => card([lab(i), eq(t === 0 ? `${a} + [${b}] = ${a + b}` : t === 1 ? `[${a + b}] − ${a} = ${b}` : `${a + b} − [${a}] = ${b}`, { w: 66 })], { h: 58 })), 2));
    const [h, o] = many(1, () => { const h = ri(3, 6) * 100 - 10, o = ri(12, 28) * 10; return o % 100 === 0 || o % 100 > 80 ? null : [h, o]; })[0], [h2, o2] = many(1, () => { const x = ri(3, 6) * 100 - 20, y = ri(12, 28) * 10; return y % 100 === 0 || y % 100 > 70 || x + 20 === h + 10 || y === o ? null : [x, y]; })[0], a = nimi(1);
    const p2 = part(`Lue, miten ${a.n} laskee. Laske samalla tavalla.`, () => col([read(`${a.n} laskee päässä ${h} + ${o}. ${a.n} siirtää ensin 10 luvusta ${o} lukuun ${h}. Lasku on nyt ${h + 10} + ${o - 10} = ${h + o}.`), card(row([eq(`${h2} + ${o2} = [${h2 + 20}] + [${o2 - 20}] = [${h2 + o2}]`, { w: 66 })], 0), { h: 60, st: 'justify-content:center' })], 8));
    const [c, d] = many(1, () => { const c = ri(5, 9) * 100 + ri(1, 4) * 10, d = ri(2, 4) * 100 - 10; return c - d < 100 || c - d === h || c === h + o ? null : [c, d]; })[0];
    const p3 = part(`Miten sinä lasket päässä ${c} − ${d}? Kirjoita vaiheet.`, () => col([lines(3, '', `esimerkiksi: ${c} − ${d + 10} = ${c - d - 10} ja ${c - d - 10} + 10 = ${c - d}`), vast(c - d, '', `${c} − ${d} = ${c - d}`)], 8));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-171 */
const PAIKKA = ['tuhannet', 'sadat', 'kymmenet', 'ykköset'];
const kymppitonni = {
  mode: 'kymppitonni', title: 'Tuhannet, sadat, kymmenet ja ykköset',
  how: {
    1: 'Lapsi sanoo ensin, montako tuhatkuutiota, satalevyä, kymmensauvaa ja ykköstä kuvassa on. Lukekaa valmis luku yhdessä ääneen.',
    2: 'Kun jokin osa puuttuu, sen paikalle tulee nolla. Vertailussa aloitetaan suurimmasta paikasta: ensin tuhannet, sitten sadat.',
    3: 'Lapsi miettii joka rivillä ensin, mikä paikka muuttuu. Kun yhdeksän kasvaa yhdellä, muuttuu myös seuraava paikka.',
  },
  know: 'Luvut tuhannesta alkaen kirjoitetaan niin, että lopusta lasketaan kolme numeroa ja niiden eteen jätetään väli: 1 000 ja 10 000. Väliin ei tule pilkkua eikä pistettä.',
  fn(level) {
    const taul = (n, k = 44) => { const d = digits(n); return taulu([PAIKKA, d.map((x) => box(String(x), { w: k, h: 34 }))], { fs: 15, fact: { paikat: n } }); };
    if (level === 1) {
      const N = many(3, () => { const d = [ri(1, 3), ri(1, 4), ri(1, 5), ri(2, 7)]; if (d[0] + d[1] > 6) return null; return new Set(d).size < 4 ? null : +d.join(''); }, (n) => [n, 'y' + n % 10, 't' + Math.floor(n / 1000)]);
      const p1 = part('Mikä luku on kuvassa? Täytä taulukko ja kirjoita luku.', () => col(N.map((n, i) => { const L = lab(i), t = taul(n, 38); return card([L, `<div style="width:296px">${palikat(n, 2.9)}</div>`, col([t, row([text('Luku on'), eq(`[${n}]`, { plain: 1, w: 84 })], 8)], 7)], { st: 'padding:8px 8px;gap:4px' }); }), 9));
      const p2 = part('Laske osat yhteen.', () => cols(many(4, () => { const d = [ri(2, 9), ri(1, 9), ri(1, 9), ri(1, 9)]; return new Set(d).size < 4 ? null : d; }, (d) => ['t' + d[0], 's' + d[1]]).map(([t, s, k, y], i) => card([lab(i), eq(`${nf(t * 1000)} + ${s * 100} + ${k * 10} + ${y} = [${nf(t * 1000 + s * 100 + k * 10 + y)}]`, { fs: 18, w: 72, gap: 4 })], { h: 56, st: 'padding:7px 6px;gap:2px' })), 2));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const N = many(6, (i) => { const d = [ri(2, 9), ri(1, 9), ri(1, 9), ri(1, 9)]; if (new Set(d).size < 4) return null; d[1 + (i % 3)] = 0; if (i === 5) d[1] = 0; return +d.join(''); }, (n) => [n, i2(n)]);
      const osat = (n) => digits(n).map((x, i) => x * [1000, 100, 10, 1][i]).filter(Boolean);
      const p1 = part('Kirjoita luku tai sen osat. Muista nollan paikka.', () => cols(N.map((n, i) => { const o = osat(n).map(nf); return card([lab(i), eq(i % 2 ? `${nf(n)} = ${o.map((x) => `[${x}]`).join(' + ')}` : `${o.join(' + ')} = [${nf(n)}]`, { fs: 18, gap: 4, w: i % 2 ? 58 : 74 })], { h: 56, st: 'padding:7px 7px;gap:3px' }); }), 2));
      const Q = many(4, (i) => { const d = [ri(1, 9), ri(1, 9), ri(1, 9), ri(1, 9)]; return new Set(d).size < 4 ? null : [+d.join(''), [1, 0, 2, 1][(i + page().v) % 4]]; }, ([n, p]) => [n, 'd' + digits(n)[p]]);
      const p2 = part('Mikä on lihavoidun numeron arvo? Ympyröi.', () => col(Q.map(([n, p], i) => { const L = lab(i), d = digits(n), val = d[p] * [1000, 100, 10, 1][p], s = String(n), html = `<span data-m2-box style="font-size:23px;font-weight:600;width:84px;flex-shrink:0">${[0, 1, 2, 3].map((k) => (k === 1 ? K.NB : '') + (k === p ? `<b style="color:${K.T.teal};font-weight:900;font-size:27px">${s[k]}</b>` : s[k])).join('')}</span>`; page().printed.push(nf(n)); const w = [[d[p], d[p] * 100], [d[p], d[p] * 10], [d[p], d[p] * 100]][p]; return card([L, html, choice(seat(nf(val), w.map(nf), spot(i, 3, 'arvo')), nf(val), { w: 96, fact: { luku: n, paikka: p } })], { h: 52, st: 'gap:18px' }); }), 7));
      const V = many(4, () => { const t = ri(2, 9) * 1000, a = t + ri(101, 989), b = t + ri(101, 989), k = pick([0, 1]); const x = k ? [a, t + Math.floor(a / 10) % 100 * 10 + (a % 10 === 0 ? 5 : 0)] : [a, b]; return x[0] === x[1] || Math.abs(x[0] - x[1]) < 9 ? null : x; }, ([a]) => Math.floor(a / 1000));
      const p3 = part('Kirjoita väliin < tai >.', () => cols(V.map(([a, b], i) => { const z = joo(i, 4, 'v') ? [Math.min(a, b), Math.max(a, b)] : [Math.max(a, b), Math.min(a, b)]; return card([lab(i), eq(`${nf(z[0])} [${z[0] < z[1] ? '<' : '>'}] ${nf(z[1])}`)], { h: 54 }); }), 2));
      return { html: [p1, p2, p3] };
    }
    const R = many(4, (i) => { const n = [ri(2, 8) * 1000 + ri(1, 8) * 100 + 90 + ri(1, 8), ri(2, 8) * 1000 + 900 + ri(11, 88), ri(2, 8) * 1000 + ri(1, 9) * 10 + ri(1, 9), ri(2, 9) * 1000 + ri(1, 8) * 100 + ri(1, 9)][i]; return n; }, (n) => Math.floor(n / 1000));
    const p1 = part('Täydennä taulukko.', () => mid(taulu([['luku', '10 suurempi', '100 suurempi', '100 pienempi', '1000 suurempi'], ...shuffle(R).map((n, i) => { const L = [n + 10, n + 100, n - 100, n + 1000]; page().lab = K.abc(i); note(`${n}: ${L.map((x) => nf(x)).join(', ')}`); return [nf(n), ...L.map((x) => box(nf(x), { w: 88, h: 34, why: `${n} ${x > n ? '+' : '−'} ${Math.abs(x - n)} = ${x}` }))]; })], { w: 660, h: 46 })));
    const base = ri(3, 8), [x, y] = many(1, () => { const x = ri(2, 8), y = ri(1, 9); return x === y || x === base || y === base ? null : [x, y]; })[0], S = [base * 1000 + x * 100 + y, base * 1000 + x * 10 + y, base * 1000 + x * 100 + y * 10, base * 1000 + y * 100 + x], SS = S.slice().sort((a, b) => a - b);
    const p2 = part('Järjestä luvut pienimmästä suurimpaan.', () => card(col([row(sekoita(S).map((n) => text(nf(n), { fs: 22 })), 44, 'justify-content:center'), eq(SS.map((n) => `[${nf(n)}]`).join(' < '), { w: 96 })], 10, 'align-items:center;width:100%'), { st: 'padding:11px' }));
    const a = nimi(0), q = ri(2, 8), wr = q * 1000 + ri(2, 9) * 10 + ri(1, 9);
    const p3 = part(`${a.n} kirjoittaa luvun ${osatSana(wr)} näin: ${nf(q * 100 + (wr % 100))}. Mikä meni väärin?`, () => col([lines(3, '', 'esimerkiksi: satoja ei ole, joten satojen paikalle kuuluu nolla'), row([text('Oikea luku:'), eq(`[${nf(wr)}]`, { plain: 1, w: 84, why: `${q} · 1000 + ${wr % 100} = ${wr}` })], 8)], 8));
    return { html: [p1, p2, p3] };
  },
};
function i2(n) { return 'x' + Math.floor(n / 1000); }
/** 4 036 as « 4 tuhatta 3 kymmentä 6 ykköstä » */
function osatSana(n) { const d = digits(n); return `”${d[0]} tuhatta, ${d[2] === 1 ? 'yksi kymmenen' : d[2] + ' kymmentä'} ja ${d[3] === 1 ? 'yksi ykkönen' : d[3] + ' ykköstä'}”`; }

/* ------------------------------------------------------------------ G3-195 */
const d1 = (n) => nf((n / 10).toFixed(1));   // 13 → 1,3
const kymmenesosat = {
  mode: 'kymmenesosat', title: 'Kymmenesosat: 3/10 on 0,3',
  how: {
    1: 'Laskekaa yhdessä, että palkissa on kymmenen yhtä suurta osaa. Lapsi laskee väritetyt osat, kirjoittaa ne murtolukuna ja sanoo desimaaliluvun ääneen: nolla pilkku kaksi.',
    2: 'Lukusuoralla väli nollasta yhteen on jaettu kymmeneen osaan, joten yksi väli on yksi kymmenesosa. Vertailussa lapsi voi katsoa, kumpi luku on lukusuoralla kauempana oikealla.',
    3: 'Kun kymmenesosia on kymmenen, tulee yksi kokonainen. Järjestystehtävässä katsotaan ensin kokonaisia ja vasta sitten kymmenesosia.',
  },
  know: 'Desimaalipilkun vasemmalla puolella ovat kokonaiset, oikealla puolella kymmenesosat. Luvut 1 ja 1,0 ovat yhtä suuria, joten molemmat vastaukset ovat oikein.',
  fn(level) {
    if (level === 1) {
      const N = kopio([[8, 1, 2, 7, 6, 4], [9, 5, 8, 1, 2, 7], [6, 4, 9, 5, 8, 1], [2, 7, 6, 4, 9, 5], [3, 9, 5, 1, 7, 2]]);
      const p1 = part('Kuinka suuri osa on väritetty? Kirjoita murtolukuna ja desimaalilukuna.', () => cols(N.map((n, i) => card(col([row([lab(i), G.murtopalkki(10, n, { w: 268, h: 40 })], 6), `<div style="padding-left:30px">${eq(`{[${n}]/[10]} = [${d1(n)}]`, { w: 62, fw: 42 })}</div>`], 8), { st: 'padding:9px 8px;justify-content:center' })), 2));
      const M = deal([2, 3, 4, 6, 7, 8, 9], 2, 'varita');
      const p2 = part('Väritä palkista yhtä suuri osa.', () => cols(M.map((n, i) => { const L = lab(i); page().printed.push(d1(n)); note(`${d1(n)}: ${n} osaa`); return card(row([L, text(d1(n), { fs: 24, w: 40 }), shows(G.murtopalkki(10, 0, { w: 232, h: 40 }), { varita: n })], 6), { h: 62, st: 'padding:9px 8px' }); }), 2));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const N = kopio([[1, 2, 7, 8, 9], [2, 3, 5, 6, 8], [1, 4, 6, 7, 9], [1, 2, 4, 8, 9], [2, 3, 4, 6, 7]]);
      const p1 = part('Mikä desimaaliluku on nuolen kohdalla?', () => card(col([G.lukusuora({ min: 0, max: 1, step: 0.1, nums: [0, 1], pts: N.map((v, i) => ({ v: v / 10, l: 'abcde'[i] })), w: 640 }), row(N.map((v, i) => row([lab(i), eq(`[${d1(v)}]`, { plain: 1, w: 58 })], 3)), 24, 'justify-content:center')], 8), { st: 'padding:12px 6px' }));
      const Q = many(6, (i) => { const a = ri(1, 9), b = ri(1, 9), t = i % 3; if (a === 5 || b === 5) return null; if (t === 2) return i === 2 ? [d1(a), '=', `{${a}/10}`, a, a] : a === b ? null : [`{${a}/10}`, a < b ? '<' : '>', d1(b), a, b]; return a === b ? null : [d1(a), a < b ? '<' : '>', d1(b), a, b]; }, ([, , , a, b]) => [a * 10 + b, b * 10 + a, 'a' + a]);
      const p2 = part('Kirjoita väliin <, > tai =.', () => cols(shuffle(Q).map(([a, s, b], i) => card([lab(i), eq(`${a} [${s}] ${b}`)], { h: 66 })), 3));
      const p3 = part('Puolet palkista on väritetty. Täydennä.', () => card(row([G.murtopalkki(10, 5, { w: 290, h: 44 }), eq('{1/2} = {[5]/10} = [0,5]', { w: 62, fw: 42 })], 22), { h: 78, st: 'justify-content:center' }));
      const a = nimi(0), [s, r, tarina] = kopio([
        [3, 3, `Suklaalevyssä on 10 yhtä suurta palaa. ${a.n} syö 3 palaa ja hänen veljensä 3 palaa. Kuinka suuri osa levystä on syöty?`],
        [1, 3, `Pizza on leikattu 10 yhtä suureen palaan. ${a.n} syö yhden palan ja hänen siskonsa 3 palaa. Kuinka suuri osa pizzasta on syöty?`],
        [2, 5, 'Kasvimaa on jaettu 10 yhtä suureen osaan. Porkkanoita on 2 osassa ja herneitä 5 osassa. Kuinka suuri osa kasvimaasta on käytössä?'],
        [4, 5, `Aidassa on 10 yhtä pitkää osaa. ${a.n} maalaa 4 osaa ja isä 5 osaa. Kuinka suuri osa aidasta on maalattu?`],
        [6, 2, `Paperinauha on jaettu 10 yhtä suureen osaan. ${a.n} värittää 6 osaa siniseksi ja 2 osaa punaiseksi. Kuinka suuri osa nauhasta on väritetty?`],
      ]), tot = s + r;
      const p4 = part('Lue ja vastaa.', () => card(col([text(`${tarina} Kirjoita desimaalilukuna.`, { w: 640 }), vast(d1(tot), '', `${s}/10 + ${r}/10 = ${d1(tot)}`)], 8)));
      return { html: [p1, p2, p3, p4] };
    }
    const N = many(4, (i) => (i < 2 ? ri(11, 19) : ri(2, 9)), (x) => [x, 'n' + Math.floor(x / 3)]).sort((a, b) => a - b);
    const p1 = part('Mikä luku on nuolen kohdalla? Kirjoita desimaalilukuna ja murtolukuna.', () => card(col([G.lukusuora({ min: 0, max: 2, step: 0.1, nums: [0, 1, 2], pts: N.map((v, i) => ({ v: v / 10, l: 'abcd'[i] })), w: 640 }), row(N.map((v, i) => row([lab(i), eq(`[${d1(v)}] = {[${v}]/10}`, { w: 54, fw: 40, fs: 20 })], 3)), 12, 'justify-content:center')], 8), { st: 'padding:10px 4px' }));
    const [m, o] = kopio([[3, 6], [2, 7], [1, 8], [4, 9], [2, 5]]), S = many(4, (i) => { const x = i === 0 ? 10 : i === 1 ? ri(11, 19) : ri(1, 9); return x === 10 + m ? null : x; }, (x) => x), SS = S.slice().sort((a, b) => a - b);
    const p2 = part('Järjestä luvut pienimmästä suurimpaan.', () => card(col([row(sekoita(S).map((n) => text(d1(n), { fs: 22 })), 50, 'justify-content:center'), eq(SS.map((n) => `[${d1(n)}]`).join(' < '), { w: 70 })], 9, 'align-items:center;width:100%')));
    const [q, r] = kopio([[15, 3], [14, 8], [12, 5], [18, 6], [16, 2]]);
    const p3 = part('Mikä luku?', () => col([[`0,1 suurempi kuin 0,9`, '0,9 + 0,1 = 1', '1'], [`0,1 pienempi kuin ${d1(q)}`, `${d1(q)} − 0,1 = ${d1(q - 1)}`, d1(q - 1)], [`${d1(r)} suurempi kuin 1`, `1 + ${d1(r)} = ${d1(10 + r)}`, d1(10 + r)]].map(([t, w, k], i) => card([lab(i), text(t, { w: 260 }), eq(`[${k}]`, { plain: 1, w: 66, why: w, key: k === '1' ? '1 (myös 1,0)' : k })], { h: 48, st: 'padding:5px 12px' })), 6));
    const a = nimi(0);
    const p4 = part(`${a.n} sanoo: ”${d1(10 + m)} on pienempi kuin ${d1(o)}, koska ${m} on pienempi kuin ${o}.” Mikä meni väärin?`, () => lines(2, '', `esimerkiksi: ensin verrataan kokonaisia, luvussa ${d1(10 + m)} on yksi kokonainen ja luvussa ${d1(o)} ei yhtään`));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-196 */
const ast = (n) => `${nf(n)} °C`;
const VKO = ['maanantai', 'tiistai', 'keskiviikko', 'torstai', 'perjantai'];
const pakkanen = {
  mode: 'pakkanen', title: 'Lämpömittari: pakkasta vai lämmintä?',
  how: {
    1: 'Etsikää mittarista ensin nolla. Sen yläpuolella on lämmintä, alapuolella pakkasta. Jokainen pieni viiva on yksi aste. Lapsi lukee lämpötilan ääneen: viisi astetta pakkasta eli miinus viisi astetta.',
    2: 'Laskekaa nollasta alaspäin viiva kerrallaan. Mitä kauempana nollan alapuolella ollaan, sitä kylmempää on. Vertailussa mittarin kuva auttaa.',
    3: 'Lapsi pitää sormea mittarin kuvassa ja laskee asteet yksi kerrallaan ylös tai alas. Miinuslukujen laskusääntöjä ei vielä tarvita.',
  },
  know: 'Vesi jäätyy nollassa asteessa. Pakkasasteiden eteen kirjoitetaan miinusmerkki, ja luvun ja merkin °C väliin jätetään väli: −5 °C. Sivun lämpötilat on keksitty tehtävää varten.',
  fn(level) {
    if (level === 1) {
      const neg = deal([-15, -10, -5], 2, 'n'), pos = deal([5, 10, 15], 2, 'p'), five = shuffle([...neg, ...pos, page().v % 2 ? -20 : 20]);
      const p1 = part('Lue lämpötila. Ympyröi: onko pakkasta vai lämmintä?', () => cols(five.map((v, i) => card(col([row([lab(i)]), G.mittari(v, { u: 4.4 }), row([eq(`[${nf(v)}] °C`, { plain: 1, w: 52, fs: 18 })], 0), choice(['pakkasta', 'lämmintä'], v < 0 ? 'pakkasta' : 'lämmintä', { stack: true, fs: 16, w: 106, why: v < 0 ? `${nf(v)} < 0` : `${v} > 0` })], 5, 'align-items:center;width:100%'), { st: 'padding:7px 4px' })), 5, 7));
      const T3 = kopio([[12, 0, -3], [0, 7, -13], [4, 0, -8], [-12, 13, 0], [3, -7, 0]]);
      const p2 = part('Väritä mittari oikeaan lämpötilaan.', () => cols(T3.map((v, i) => { const L = lab(i); note(ast(v)); return card([L, text(ast(v), { fs: 20, w: 78 }), shows(G.mittari(null, { u: 5 }), { varita: v })], { st: 'padding:7px 6px;gap:4px;justify-content:center' }); }), 3));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const f = (lo, hi) => { const x = ri(lo, hi); return x % 5 === 0 ? null : x; }, V = shuffle(many(5, (i) => (i < 3 ? f(-19, -1) : f(1, 19)), (x) => [x, 'a' + Math.abs(x)]));
      const p1 = part('Lue lämpötila mittarista. Yksi viiva on yksi aste.', () => cols(V.map((v, i) => card(col([row([lab(i)]), G.mittari(v, { u: 7.8 }), eq(`[${nf(v)}] °C`, { plain: 1, w: 56, fs: 19 })], 5, 'align-items:center;width:100%'), { st: 'padding:7px 4px' })), 5, 7));
      const Q = many(3, (i) => { const a = -ri(1, 18), b = i === 1 ? ri(1, 12) : -ri(1, 18); return a === b || Math.abs(a - b) < 3 || Math.abs(a) === Math.abs(b) || (i !== 1 && Math.min(a, b) > -5) ? null : [Math.min(a, b), Math.max(a, b)]; }, ([a, b]) => [a, b]);
      const p2 = part('Kumpi on kylmempi? Ympyröi.', () => cols(Q.map(([a, b], i) => { const L = lab(i), x = [ast(a), ast(b)]; return card([L, choice(spot(i, 2, 'kylm') ? x.reverse() : x, ast(a), { w: 78, gap: 6, why: `${nf(a)} < ${nf(b)}` })], { h: 60, st: 'padding:7px;gap:4px' }); }), 3));
      const S = many(4, (i) => (i === 0 ? 0 : i === 1 ? ri(2, 9) : -ri(2, 16)), (x) => [x, 'a' + Math.abs(x)]), SS = S.slice().sort((a, b) => a - b);
      const p3 = part('Järjestä kylmimmästä lämpimimpään.', () => card(col([row(sekoita(S).map((n) => text(ast(n), { fs: 21 })), 44, 'justify-content:center'), eq(SS.map((n) => `[${nf(n)}]`).join(' < '), { w: 72 })], 9, 'align-items:center;width:100%')));
      return { html: [p1, p2, p3] };
    }
    // from one morning to the next at most 11 degrees, as in a real week
    const [wk, i0] = kopio([[[2, -5, -11, -14, -6], 3], [[-10, -2, -8, -6, 4], 2], [[-17, -12, -10, -18, -9], 3], [[-5, 2, -9, -4, -7], 2], [[-4, -12, -6, 1, -3], 1]]), lo = Math.min(...wk), hi = Math.max(...wk), up = [i0, wk[i0 + 1] - wk[i0]];
    const p1 = part('Taulukossa ovat aamun lämpötilat. Lue ja vastaa.', () => col([mid(taulu([VKO, wk.map(ast)], { w: 640, h: 36, fact: { viikko: wk } })), cols([
      () => [text('Mikä aamu oli kylmin?'), eq(`[${VKO[wk.indexOf(lo)]}]`, { plain: 1, w: 150 })],
      () => [text('Mikä aamu oli lämpimin?'), eq(`[${VKO[wk.indexOf(hi)]}]`, { plain: 1, w: 150 })],
    ].map((f, i) => { const L = lab(i), [a, b] = f(); return card(col([row([L, a]), b], 6)); }), 2), card([lab(2), text(`Kuinka monta astetta ilma lämpeni ${VKO[up[0]]}aamusta ${VKO[up[0] + 1]}aamuun?`, { w: 440 }), eq(`[${up[1]}]`, { plain: 1, w: 56, why: `${nf(wk[up[0]])} + ${up[1]} = ${nf(wk[up[0] + 1])}` }), text('astetta')], { h: 54 })], 8));
    const LT = kopio([[-4, 9, 6, 10, -7, 5], [-3, 7, 2, 8, -9, 6], [-6, 8, 3, 10, -8, 6], [-2, 9, 4, 9, -3, 8], [-5, 8, 6, 7, -9, 8]]), Q = many(1, () => { const q = [() => { const [a, d] = LT; const w = K.yksi([['Aamulla', 'Päivällä', 'päivällä'], ['Maanantaina', 'Tiistaina', 'tiistaina'], ['Yöllä', 'Aamulla', 'aamulla'], ['Lauantaina', 'Sunnuntaina', 'sunnuntaina'], ['Aamulla', 'Iltapäivällä', 'iltapäivällä']], 'lampenee'); return [`${w[0]} on ${ast(a)}. ${w[1]} on ${d} astetta lämpimämpää. Mikä lämpötila on ${w[2]}?`, a + d, `${nf(a)} + ${d} = ${nf(a + d)}`]; }, () => { const [, , a, d] = LT; const w = K.yksi([['Iltapäivällä', 'Yöksi', 'yöllä'], ['Perjantaina', 'Lauantaiksi', 'lauantaina'], ['Päivällä', 'Illaksi', 'illalla'], ['Keskiviikkona', 'Torstaiksi', 'torstaina'], ['Illalla', 'Yöksi', 'yöllä']], 'kylmenee'); return [`${w[0]} on ${ast(a)}. ${w[1]} kylmenee ${d} astetta. Mikä lämpötila on ${w[2]}?`, a - d, `${a} − ${d} = ${nf(a - d)}`]; }, () => { const [, , , , a, b] = LT; const w = K.yksi(['eteisessä', 'autotallissa', 'kellarissa', 'vajassa', 'varastossa'], 'missa'); return a === -b ? null : [`Ulkona on ${ast(a)} ja ${w} ${ast(b)}. Kuinka monta astetta lämpimämpää ${w} on?`, b - a, `${nf(a)} + ${b - a} = ${b}`, 1]; }].map((f) => f()); return q.includes(null) || new Set(q.map((z) => z[1])).size < 3 ? null : q; })[0];
    const p2 = part('Laske asteita mittarin avulla.', () => `<div style="display:flex;gap:9px;width:675px">${card(G.mittari(null, { u: 5.4 }).replace(/data-m2-fact="[^"]*"/, 'data-m2-help="1"'), { w: 96, st: 'padding:6px 3px;justify-content:center' })}${col(Q.map(([t, k, w, plain], i) => card(col([row([lab(i), text(t, { w: 510 })], 6), row([text('Vastaus:'), eq(`[${nf(k)}] ${plain ? 'astetta' : '°C'}`, { plain: 1, w: 62, why: w })], 8, 'padding-left:30px')], 5), { w: 570 })), 8)}</div>`);
    return { html: [p1, p2] };
  },
};
module.exports = { PAGES: { 'G3-282': tuhat, 'G3-283': luvut1000, 'G3-633': paassa, 'G3-171': kymppitonni, 'G3-195': kymmenesosat, 'G3-196': pakkanen }, sana };
