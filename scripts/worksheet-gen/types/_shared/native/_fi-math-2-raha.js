/**
 * _fi-math-2-raha.js: euros and cents (batch fi-math-2, 2026-12-24).
 *   2. luokka: vaihtoraha G2-631 · muunna G2-970      3. luokka: pilkku G3-640 · hinnat G3-181 · riittaa G3-641
 * No coin of 1 or 2 cents is drawn or needed: every price ends in 0 or 5 cents (rounding of cash in Finland, SOURCES.md).
 */
'use strict';
const K = require('./_fi-math-2-kit.js'), G = require('./_fi-math-2-art.js');
const { T, part, lab, card, cols, col, row, text, box, eq, choice, lines, vast, svg, shows, pic, taulu, pysty, nimi, ri, pick, shuffle, many, deal, kopio, spot, joo, sekoita, seat, eu, note, page } = K;
const { rahat, seteli, vahiten, hintalappu } = G;
/** [name, price in whole euros, sentence case « pallon », picture] */
const TAVARAT = [['pallo', 9, 'pallon', 'toys/ball'], ['kirja', 16, 'kirjan', 'classroom/book'], ['palapeli', 8, 'palapelin', 'activities/puzzle'], ['pipo', 14, 'pipon', 'winter/hat'], ['reppu', 35, 'repun', 'classroom/backpack'], ['robotti', 28, 'robotin', 'toys/robot'], ['sateenvarjo', 17, 'sateenvarjon', 'accessories/umbrella'], ['pikkuauto', 6, 'pikkuauton', 'toys/car'], ['kelkka', 33, 'kelkan', 'winter/sled'], ['taskulamppu', 13, 'taskulampun', 'tools/flashlight'], ['leija', 11, 'leijan', 'toys/kite'], ['rullalauta', 38, 'rullalaudan', 'toys/skateboard'], ['nalle', 18, 'nallen', 'toys/teddy_bear'], ['nukke', 21, 'nuken', 'toys/doll'], ['kaulaliina', 12, 'kaulaliinan', 'accessories/scarf']];
/** [name, price in cents, « maidon », picture] */
const KAUPPA = [['maito', 115, 'maidon'], ['ruisleipä', 245, 'ruisleivän'], ['juusto', 595, 'juuston', 'At the Supermarket/cheese'], ['omenapussi', 285, 'omenapussin'], ['voi', 395, 'voin', 'At the Supermarket/butter'], ['banaanit', 165, 'banaanit'], ['mehu', 220, 'mehun', 'At the Supermarket/juice'], ['jogurtti', 270, 'jogurtin'], ['perunapussi', 310, 'perunapussin'], ['kaurahiutaleet', 190, 'kaurahiutaleet'], ['vihko', 135, 'vihkon'], ['saippua', 205, 'saippuan'], ['pähkinäpussi', 375, 'pähkinäpussin'], ['tomaattirasia', 295, 'tomaattirasian'], ['marjarasia', 480, 'marjarasian'], ['hunajapurkki', 620, 'hunajapurkin']];
const EUR = { fs: 20 };

/* ------------------------------------------------------------------ G2-631 */
const vaihtoraha = {
  mode: 'vaihtoraha', title: 'Setelit ja vaihtoraha',
  how: {
    1: 'Lapsi laskee ensin suurimman setelin ja jatkaa siitä eteenpäin pienempiin. Leikkirahalla voi laittaa saman summan pöydälle.',
    2: 'Leikkikää kauppaa: myyjä laskee vaihtorahan ääneen hinnasta eteenpäin siihen asti, mitä asiakas antoi. Saman voi laskea myös vähennyslaskuna.',
    3: 'Lapsi aloittaa suurimmasta setelistä, joka mahtuu summaan. Jos lapsi maksaa oikean summan eri rahoilla, summa on oikein: kysy silloin, saisiko saman vähemmillä.',
  },
  know: 'Euroseteleitä ovat muun muassa 5, 10, 20 ja 50 euron setelit, eurokolikoita 1 ja 2 euroa. Rahamerkki kirjoitetaan luvun jälkeen, ja väliin jätetään väli.',
  fn(level) {
    if (level === 1) {
      const A = many(4, (i) => { const n = shuffle([1000, 2000, 5000, 500]).slice(0, 2), c = shuffle([200, 200, 100, 200, 100]).slice(0, i < 2 ? 1 : 2); const L = [...n, ...c].sort((a, b) => b - a), s = L.reduce((a, b) => a + b) / 100; return [L, s]; }, ([, s]) => s);
      const p1 = part('Paljonko rahaa on? Laske.', () => cols(A.map(([L, s], i) => card(col([row([lab(i), rahat(L, { h: 42, d: 46, w: 286 })], 6), row([text('Yhteensä'), eq(`[${s}] €`, { plain: 1, w: 62, why: `${L.map((x) => x / 100).join(' + ')} = ${s}` })], 8, 'padding-left:30px')], 10), { h: 132, st: 'padding:9px 9px' })), 2));
      const B = deal(TAVARAT.filter((t) => t[1] > 7 && t[1] < 36), 3, 'h');
      const p2 = part('Riittääkö raha? Ympyröi.', () => col(B.map(([n, p, , q], i) => { const L = lab(i), ok = joo(i, 3, 'r'), s = ok ? p + ri(0, 4) : p - ri(1, 3), R = vahiten(s * 100, [2000, 1000, 500, 200, 100]); return card([L, pic(q, 48), text(n, { w: 114 }), hintalappu(`${p} €`), rahat(R, { h: 34, d: 38, w: 226, gap: 4 }), choice(['kyllä', 'ei'], ok ? 'kyllä' : 'ei', { w: 62, gap: 5, why: ok ? `${s} ${s === p ? '=' : '>'} ${p}` : `${s} < ${p}` })], { h: 78, st: 'padding:7px 9px;gap:9px' }); }), 8));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const OMA = kopio([null, null, null, [['palapeli', 20, 7], ['robotti', 50, 26], ['kirja', 50, 19], ['kelkka', 50, 36], ['pallo', 10, 4]], [['nalle', 50, 22], ['reppu', 50, 39], ['sateenvarjo', 20, 15], ['nukke', 50, 27], ['pikkuauto', 20, 5]]]);
      const D = OMA ? OMA.map(([n, , e]) => { const t = TAVARAT.find((x) => x[0] === n).slice(); t[1] = e; return t; }) : deal(TAVARAT, 5, 'v'), M = D.map(([, p], i) => [p, OMA ? OMA[i][1] : [10, 20, 50].find((x) => x > p)]);
      const p1 = part('Kuinka paljon saat rahaa takaisin?', () => col(D.map(([n, p, , q], i) => { const [, m] = M[i]; return card([lab(i), pic(q, 42), text(n, { w: 114 }), hintalappu(`${p} €`), text('Maksat:', { w: 70 }), seteli(m, 38), eq(`${m} € − ${p} € = [${m - p}] €`, { w: 50, fs: 19, gap: 4 })], { h: 58, st: 'padding:6px 9px;gap:8px' }); }), 7));
      const Z = many(2, (i) => { const [a, b] = shuffle(TAVARAT).slice(0, 2), s = a[1] + b[1], m = s < 20 ? 20 : 50; return s === m || s > 48 || D.some((x) => x[1] === s || x[0] === a[0] || x[0] === b[0]) ? null : [a, b, s, m]; }, ([a, b, s]) => [s, a[0], b[0]]);
      const p2 = part('Laske ensin, mitä ostokset maksavat. Laske sitten vaihtoraha.', () => col(Z.map(([a, b, s, m], i) => { const x = nimi(i); return card(col([row([lab(i), text(`${x.n} ostaa ${a[2]} (${a[1]} €) ja ${b[2]} (${b[1]} €). Hän maksaa ${m} euron setelillä.`, { w: 600 })]), row([eq(`${a[1]} € + ${b[1]} € = [${s}] €`, { w: 50, ...EUR }), eq(`${m} € − [${s}] € = [${m - s}] €`, { w: 50, ...EUR })], 34, 'padding-left:34px')], 7)); }), 8));
      return { html: [p1, p2] };
    }
    const [hinta, seteliE] = kopio([[33, 50], [28, 50], [14, 20], [29, 50], [37, 50]]), z = [hinta, seteliE, seteliE - hinta];
    const S = many(3, () => { const s = ri(23, 89); return s % 10 === 0 || s % 10 === 5 || s === hinta ? null : s; }, (s) => [s, 'k' + Math.floor(s / 10), 'y' + s % 10]), pcs = [50, 20, 10, 5, 2, 1];
    const p1 = part('Maksa tasan. Käytä mahdollisimman vähän seteleitä ja kolikoita.', () => K.mid(taulu([['summa', ...pcs.map((x) => `${x} €`)], ...S.map((s, i) => { page().lab = K.abc(i); const V = vahiten(s * 100).map((x) => x / 100), n = pcs.map((x) => V.filter((y) => y === x).length); note(`${s} € = ${V.join(' + ')}`); return [`${s} €`, ...n.map((k) => box(k ? String(k) : null, { w: 54, h: 36 }))]; })], { h: 50, w: 640, fact: { tasan: S } })));
    const a = nimi(0), b = nimi(1);
    const p2 = part('Lue, laske ja vastaa.', () => card(col([text(K.yksi([['ostoksensa', 'ostokset maksoivat'], ['pelin', 'peli maksoi'], ['paidan', 'paita maksoi'], ['repun', 'reppu maksoi'], ['kengät', 'kengät maksoivat']].map((w) => `${a.n} maksoi ${w[0]} ${z[1]} euron setelillä ja sai takaisin ${z[2]} €. Kuinka paljon ${w[1]}?`), 'osto'), { w: 640 }), row([eq(`[${z[1]}] [−] [${z[2]}] = [${z[1] - z[2]}]`, { w: 50 }), vast(z[1] - z[2], '€', `${z[1]} − ${z[2]} = ${z[1] - z[2]}`)], 26)], 8)));
    const Q = many(1, () => { const L = shuffle(TAVARAT).slice(0, 4), sums = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) sums.push([L[i][1] + L[j][1], L[i], L[j]]); const [s, x, y] = pick(sums); return sums.filter((q) => q[0] === s).length > 1 || sums.some((q) => q[0] !== s && Math.abs(q[0] - s) < 1) || new Set(L.map((l) => l[1])).size < 4 || L.some((l) => l[1] === s) ? null : [L, s, x, y]; })[0];
    const p3 = part(`${b.n} ostaa kaksi tavaraa ja maksaa tasan ${Q[1]} €. Mitkä tavarat?`, () => card(col([row(Q[0].map(([n, p, , q]) => col([pic(q, 52), text(n, { st: 'text-align:center' }), hintalappu(`${p} €`)], 5, 'align-items:center;width:150px')), 8), (note(`${Q[2][0]} ja ${Q[3][0]}`), ''), row([box(Q[2][0], { w: 190, h: 40, why: `${Q[2][1]} + ${Q[3][1]} = ${Q[1]}` }), text('ja'), box(Q[3][0], { w: 190, h: 40, why: `${Q[2][1]} + ${Q[3][1]} = ${Q[1]}` })], 12)], 12, 'align-items:center;width:100%')));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G2-970 */
const muunna = {
  mode: 'muunna', title: 'Eurot ja sentit, tunnit ja minuutit',
  how: {
    1: 'Laskekaa kolikoista yhdessä, montako senttiä tarvitaan yhteen euroon. Kellotaululta lapsi laskee viiden minuutin hypyin, montako minuuttia mahtuu yhteen tuntiin.',
    2: 'Kysy joka kerta: montako kokonaista euroa tai tuntia tästä tulee, ja mitä jää yli? Rahassa vaihtoluku on eri kuin ajassa.',
    3: 'Lapsi muuttaa ensin molemmat määrät samaan yksikköön ja vertaa vasta sitten. Aikatehtävissä kannattaa piirtää aikajana.',
  },
  know: 'Sentin lyhenne on snt, tunnin h, minuutin min ja vuorokauden vrk. Yksi vuorokausi kestää keskiyöstä seuraavaan keskiyöhön.',
  fn(level) {
    if (level === 1) {
      const H = many(3, () => { const L = shuffle([50, 20, 20, 10, 10, 5, 5]).slice(0, ri(2, 4)).sort((a, b) => b - a), s = L.reduce((a, b) => a + b); return s < 100 ? [L, s] : null; }, ([, s]) => s);
      const p1 = part('Montako senttiä?', () => cols(H.map(([L, s], i) => card(col([row([lab(i), rahat(L, { d: 50, w: 176, gap: 4 })], 4), row([eq(`[${s}] snt`, { plain: 1, w: 60, why: `${L.join(' + ')} = ${s}` })], 0, 'padding-left:28px')], 8), { h: 160, st: 'padding:9px 7px' })), 3));
      const p2 = part('Täydennä yhteen euroon.', () => cols(many(4, () => { const x = ri(1, 9) * 10; return x === 50 ? null : x; }, (x) => [Math.min(x, 100 - x)]).map((x, i) => card([lab(i), eq(`${x} snt + [${100 - x}] snt = 1 €`, { w: 54 })], { h: 54 })), 2));
      const F = shuffle([['Yksi tunti on', 60, 'min', '1 h = 60 min'], ['Puoli tuntia on', 30, 'min', '60 : 2 = 30'], ['Varttitunti on', 15, 'min', '60 : 4 = 15'], ['Yksi vuorokausi on', 24, 'h', '1 vrk = 24 h'], ['Kaksi tuntia on', 120, 'min', '2 h = 120 min'], ['Puoli vuorokautta on', 12, 'h', '24 : 2 = 12']]);
      const p3 = part('Mikä luku puuttuu?', () => cols(F.map(([t, n, u, w], i) => card([lab(i), text(t, { w: 180 }), eq(`[${n}] ${u}`, { plain: 1, w: 56, why: w })], { h: 54, st: 'padding:7px 9px;gap:6px' })), 2));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const sn = () => ri(1, 19) * 5, M = [() => { const e = ri(2, 9); return `${e} € = [${e * 100}] snt`; }, () => { const e = ri(1, 4), s = sn(); return `${e} € ${s} snt = [${e * 100 + s}] snt`; }, () => { const e = ri(1, 4), s = sn(); return `${e * 100 + s} snt = [${e}] € [${s}] snt`; }];
      const mk = (F) => many(6, (i) => F[i % 3](), (s) => [s, 'e' + s.replace(/[[\]]/g, '').match(/\d+/g).join('')]);
      const p1 = part('Muunna. 1 € = 100 snt', () => cols(shuffle(mk(M)).map((s, i) => card([lab(i), eq(s, { w: /snt = \[\d\]/.test(s) ? 46 : 58, fs: 20 })], { h: 58 })), 2));
      const A = [() => { const h = ri(2, 5); return `${h} h = [${h * 60}] min`; }, () => { const h = ri(1, 2), m = ri(1, 11) * 5; return `${h} h ${m} min = [${h * 60 + m}] min`; }, () => { const h = ri(1, 2), m = ri(1, 11) * 5; return `${h * 60 + m} min = [${h}] h [${m}] min`; }];
      const p2 = part('Muunna. 1 h = 60 min', () => cols(shuffle(mk(A)).map((s, i) => card([lab(i), eq(s, { w: /min = \[\d\]/.test(s) ? 46 : 58, fs: 20 })], { h: 58 })), 2));
      const V = many(3, (i) => { const k = [() => { const a = ri(11, 19) * 10, b = ri(1, 2); return a === b * 100 ? null : [`${a} snt`, `${b} €`, a - b * 100]; }, () => { const a = ri(9, 20) * 5, b = 1; return a === 60 ? null : [`${a} min`, `${b} h`, a - 60]; }, () => { const a = ri(20, 28), b = 1; return a === 24 ? null : [`${a} h`, `${b} vrk`, a - 24]; }][i](); return k; });
      const p3 = part('Kumpi on enemmän? Kirjoita väliin < tai >.', () => cols(shuffle(V).map(([a, b, d], i) => card([lab(i), eq(`${a} [${d > 0 ? '>' : '<'}] ${b}`)], { h: 58, st: 'padding:7px 9px;gap:6px' })), 3));
      return { html: [p1, p2, p3] };
    }
    const O = many(2, (i) => { const L = i ? [ri(2, 3) * 100 + ri(1, 9) * 10, ri(1, 3) * 100 + ri(1, 19) * 5, ri(31, 60) * 5] : [ri(13, 23) * 5, ri(13, 28) * 5, ri(6, 11) * 10]; return new Set(L).size < 3 ? null : L; }, (x) => ['i' + x]);
    const fE = [(c) => `${Math.floor(c / 100)} € ${c % 100} snt`, (c) => `${c} snt`], fT = [(m) => (m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m / 60} h`), (m) => `${m} min`];
    const jarj = (L, f, i) => { const T3 = L.map((x, j) => [x, (j === 0 ? f[1] : j === 1 ? f[0] : (i ? f[1] : f[0]))(x)]), S = T3.slice().sort((a, b) => a[0] - b[0]); return card(col([row([lab(i), ...sekoita(T3, (x) => x[0]).map((x) => text(x[1], { fs: 20, w: 150, st: 'text-align:center' }))], 14), row([`<span style="width:24px"></span>`, eq(S.map((x) => `[${x[1]}]`).join(' < '), { w: 150, fs: 20 })], 14)], 8)); };
    const p1 = part('Järjestä pienimmästä suurimpaan.', () => col([jarj(O[1], fE, 0), jarj(O[0], fT, 1)], 8));
    const a = nimi(0), b = nimi(1), [end, du] = kopio([[960, 80], [1125, 95], [900, 75], [1035, 110], [840, 65]]), fin = end + du, kl = (m) => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')}`;
    const [n5, n2] = kopio([[4, 6], [7, 4], [6, 3], [5, 2], [3, 4]]), sum = n5 * 50 + n2 * 20;
    const p2 = part('Lue, laske ja vastaa.', () => col([
      card(col([row([lab(0), text(`${K.yksi(['Elokuva', 'Konsertti', 'Teatteriesitys', 'Juniorien jalkapallo-ottelu', 'Kevätjuhla'], 'esitys')} alkaa kello ${kl(end)} ja kestää ${du} minuuttia. Kuinka monta tuntia ja minuuttia se kestää, ja mihin aikaan se loppuu?`, { w: 600 })]), row([eq(`${du} min = [${Math.floor(du / 60)}] h [${du % 60}] min`, { w: 48, ...EUR }), text('Se loppuu kello'), eq(`[${kl(fin)}]`, { plain: 1, w: 78, why: `klo ${kl(end)} + ${du} min = klo ${kl(fin)}`, key: 'kello ' + kl(fin) })], 14, 'padding-left:34px')], 8)),
      card(col([row([lab(1), text(K.yksi([['säästöpurkissa', 'purkissa'], ['kukkarossa', 'kukkarossa'], ['säästölippaassa', 'lippaassa'], ['taskussa', 'taskussa'], ['rasiassa', 'rasiassa']].map((w) => `${a.l} on ${w[0]} ${n5} viidenkymmenen sentin kolikkoa ja ${n2} kahdenkymmenen sentin kolikkoa. Kuinka paljon rahaa ${w[1]} on?`), 'missa'), { w: 600 })]), row([eq(`[${sum}] snt = [${Math.floor(sum / 100)}] € [${sum % 100}] snt`, { w: 54, ...EUR, why: `${n5} · 50 + ${n2} · 20 = ${sum}` })], 0, 'padding-left:34px')], 8))], 8));
    const [m, rest] = kopio([[3, 20], [2, 30], [3, 40], [2, 15], [4, 10]]), wr = `${m}${rest}`, p3 = part(`${b.n} sanoo: ”${m} h ${rest} min on ${wr} minuuttia.” Mikä meni väärin?`, () => col([lines(2, '', `yhdessä tunnissa on 60 minuuttia, ei 100: ${m} h on ${m * 60} min`), row([text('Oikein:'), eq(`${m} h ${rest} min = [${m * 60 + rest}] min`, { w: 60 })], 10)], 8));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-640 */
const metri = (c) => `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')}`;
const pilkku = {
  mode: 'pilkku', title: 'Desimaalipilkku hinnoissa ja pituuksissa',
  how: {
    1: 'Laskekaa ensin eurot ja sitten sentit. Pilkun vasemmalle puolelle kirjoitetaan eurot, oikealle sentit. Hinta luetaan ääneen: kolme euroa neljäkymmentäviisi senttiä.',
    2: 'Sentit merkitään pilkun jälkeen aina kahdella numerolla. Metreissä tehdään tällä sivulla samoin: 2 m 5 cm on 2,05 m. Mitatkaa samalla jokin oikea pituus ja kirjoittakaa se metreinä.',
    3: 'Vertailussa katsotaan ensin kokonaisia euroja tai metrejä, sitten pilkun jälkeisiä numeroita. Selitys voidaan sanoa ensin parille.',
  },
  know: 'Hinnassa pilkun jälkeen on kaksi numeroa: viisi senttiä on 0,05 €. Metreissä 1,20 m on 1 metri 20 senttimetriä.',
  fn(level) {
    if (level === 1) {
      const H = many(4, () => { const e = ri(1, 9), s = ri(2, 19) * 5; return vahiten(e * 100 + s).length > 5 ? null : [e, s]; }, ([e, s]) => ['e' + e, 's' + s]);
      const p1 = part('Paljonko rahaa on? Kirjoita euroina ja sentteinä ja sitten pilkun avulla.', () => cols(H.map(([e, s], i) => card(col([row([lab(i), rahat(vahiten(e * 100 + s), { h: 40, d: 50, w: 286, gap: 4 })], 5), row([eq(`[${e}] € [${s}] snt = [${eu(e * 100 + s)}] €`, { w: 44, fs: 19, gap: 4 }).replace(/width:44px;height:36px"><\/span><span>€<\/span><\/span>$/, 'width:66px;height:36px"></span><span>€</span></span>')], 0, 'padding-left:28px')], 9), { h: 156, st: 'padding:9px 6px' })), 2));
      const D = kopio([null, null, null, null, [['leipä', 245], ['kurkku', 105], ['omenat', 285], ['muropaketti', 395]]]) || deal(KAUPPA, 4, 'h');
      const p2 = part('Lue hinta. Kuinka monta euroa ja senttiä se on?', () => cols(D.map(([n, p], i) => { page().printed.push(eu(p)); return card([lab(i), col([text(n), hintalappu(`${eu(p)} €`, 92)], 4, 'width:128px'), eq(`[${Math.floor(p / 100)}] € [${p % 100}] snt`, { plain: 1, w: 44, fs: 20, key: `${eu(p)} € = ${Math.floor(p / 100)} € ${p % 100} snt`, why: `${eu(p)} € = ${Math.floor(p / 100)} € ${p % 100} snt` })], { h: 92, st: 'padding:7px 9px;gap:7px' }); }), 2));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const A = many(6, (i) => { const e = ri(1, 9), s = i === 2 ? 5 : ri(2, 19) * 5; return i === 5 ? [0, ri(2, 19) * 5] : [e, s]; }, ([e, s]) => e * 100 + s);
      const p1 = part('Kirjoita hinta pilkun avulla tai ilman pilkkua.', () => cols(A.map(([e, s], i) => { const x = e * 100 + s; return card([lab(i), i % 3 === 1 ? eq(`${eu(x)} € = [${e}] € [${s}] snt`, { w: 46, fs: 19 }) : eq(`${e ? e + ' € ' : ''}${s} snt = [${eu(x)}] €`, { w: 66, fs: 20 })], { h: 58 }); }), 2));
      const B = many(6, (i) => { const m = ri(1, 4), c = i === 3 ? 5 : i % 3 === 1 ? ri(2, 9) * 10 : ri(11, 99); return [m, c]; }, ([m, c]) => m * 100 + c);
      const p2 = part('Kirjoita pituus metreinä tai metreinä ja senttimetreinä.', () => cols(shuffle(B).map(([m, c], i) => { const x = m * 100 + c; return card([lab(i), i % 3 === 1 ? eq(`${metri(x)} m = [${m}] m [${c}] cm`, { w: 46, fs: 19 }) : i % 3 === 2 ? eq(`${x} cm = [${metri(x)}] m`, { w: 66, fs: 20 }) : eq(`${m} m ${c} cm = [${metri(x)}] m`, { w: 66, fs: 20 })], { h: 58 }); }), 2));
      const Q = [['Pyyhekumin hinta', '0,70 €', ['70 €', '7,00 €']], ['Sängyn pituus', '2,00 m', ['20 m', '0,20 m']], ['Jäätelötuutin hinta', '2,50 €', ['25 €', '0,25 €']], ['Polkupyörän pituus', '1,60 m', ['16 m', '0,16 m']], ['Oven korkeus', '2,05 m', ['0,25 m', '20,5 m']], ['Pöydän korkeus', '0,75 m', ['7,50 m', '0,07 m']], ['Lyijykynän hinta', '0,90 €', ['90 €', '9,00 €']], ['Auton pituus', '4,30 m', ['0,43 m', '43 m']], ['Ruisleivän hinta', '2,45 €', ['24,50 €', '0,25 €']], ['Lapsen pituus', '1,32 m', ['13,2 m', '0,13 m']]];
      const p3 = part('Mikä sopii? Ympyröi.', () => col(kopio([['Lyijykynän hinta', 'Lapsen pituus'], ['Pöydän korkeus', 'Oven korkeus'], ['Ruisleivän hinta', 'Auton pituus'], ['Pyyhekumin hinta', 'Sängyn pituus'], ['Jäätelötuutin hinta', 'Polkupyörän pituus']]).map((t) => Q.find((q) => q[0] === t)).map(([t, r, w], i) => card([lab(i), text(t, { w: 200 }), choice(seat(r, w, spot(i, 3, 's')), r, { w: 104, fact: { arvio: t } })], { h: 50 })), 7));
      return { html: [p1, p2, p3] };
    }
    const S = many(4, (i) => { const b = [ri(1, 4) * 100, 0][0]; return b + (i === 0 ? 5 : i === 1 ? 50 : ri(2, 19) * 5); }, (x) => x);
    const p1 = part('Järjestä hinnat halvimmasta kalleimpaan.', () => card(col([row(sekoita(S).map((x) => text(`${eu(x)} €`, { fs: 21 })), 46, 'justify-content:center'), eq(S.slice().sort((a, b) => a - b).map((x) => `[${eu(x)}] €`).join(' < '), { w: 76, fs: 19 })], 10, 'align-items:center;width:100%')));
    const V = many(6, (i) => { const m = ri(1, 3), c = ri(2, 9) * 10, x = m * 100 + c; return [() => [`${metri(x)} m`, `${x + pick([-15, 5, 20])} cm`], () => [`${metri(m * 100 + 5)} m`, `${m} m 50 cm`], () => [`${x} cm`, `${metri(x)} m`], () => [`${eu(m * 100 + 5)} €`, `${m} € 5 snt`], () => [`${eu(x)} €`, `${x - 25} snt`], () => [`${eu(50)} €`, `${ri(1, 9) * 5} snt`]][i](); }, (x) => x[0]);
    const val = (s) => { const t = s.replace(',', '.').match(/[\d.]+|[a-z€]+/g); let v = 0; for (let i = 0; i < t.length; i += 2) v += +t[i] * ({ m: 100, cm: 1, '€': 100, snt: 1 })[t[i + 1]]; return Math.round(v); };
    const p2 = part('Kirjoita väliin <, > tai =.', () => cols(shuffle(V).map(([a, b], i) => { const x = val(a), y = val(b); return card([lab(i), eq(`${a} [${x < y ? '<' : x > y ? '>' : '='}] ${b}`, { fs: 20 })], { h: 52 }); }), 2));
    const a = nimi(0), e = K.yksi([3, 4, 5, 6, 7], 'eurot'), s = 5;
    const p3 = part(`${a.n} kirjoittaa: ${e} € ${s} snt = ${e},${s} €. Mikä meni väärin?`, () => col([lines(2, '', `senteille tarvitaan kaksi numeroa; ${e},5 € tarkoittaa ${e} € 50 snt`), row([text('Oikein:'), eq(`${e} € ${s} snt = [${eu(e * 100 + s)}] €`, { w: 70 })], 10)], 8));
    const [c, d] = kopio([[420, 30], [360, 70], [270, 20], [380, 40], [510, 60]]);
    const p4 = part('Lue, laske ja vastaa.', () => card(col([text(K.yksi([['Lauta', 'sahaa', 'laudasta'], ['Köysi', 'leikkaa', 'köydestä'], ['Kangas', 'leikkaa', 'kankaasta'], ['Rima', 'sahaa', 'rimasta'], ['Naru', 'leikkaa', 'narusta']].map((w) => `${w[0]} on ${metri(c)} m pitkä. ${nimi(1).n} ${w[1]} siitä pois ${d} cm. Kuinka pitkä ${w[2]} tulee? Kirjoita vastaus metreinä.`), 'lauta'), { w: 640 }), vast(metri(c - d), 'm', `${metri(c)} m − ${d} cm = ${metri(c - d)} m`)], 8)));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-181 */
/** squares for the child's own reckoning with a line above the last row */
function ruudut(n, rows = 4, c = 32) { const w = n * c; let b = ''; for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) b += `<rect x="${1 + i * c}" y="${1 + r * c + (r === rows - 1 ? 5 : 0)}" width="${c}" height="${c}" fill="none" stroke="#BFD3DA" stroke-width="1.2"/>`; b += `<line x1="1" y1="${(rows - 1) * c + 3.5}" x2="${w + 1}" y2="${(rows - 1) * c + 3.5}" stroke="${T.ink}" stroke-width="2.4"/>`; return shows(svg(w + 2, rows * c + 8, b, { attr: ' data-lcs-prim="sk-art"' }), { tyhja: 1 }); }
const hinnat = {
  mode: 'hinnat', title: 'Hinnat allekkain: pilkku pilkun alle',
  how: {
    1: 'Tarkistakaa ensin, että pilkut ovat allekkain. Lasketaan oikealta: ensin sentit, sitten kymmenet sentit ja lopuksi eurot. Pilkku siirtyy suoraan alas vastaukseen.',
    2: 'Vähennyslaskussa voi joutua lainaamaan seuraavasta sarakkeesta. Numero, josta lainataan, viivataan yli, ja sen oikealla puolella olevan sarakkeen yläpuolelle kirjoitetaan 10.',
    3: 'Lapsi kirjoittaa hinnat itse allekkain. Kun summassa ei ole senttejä, kirjoitetaan pilkun jälkeen kaksi nollaa, niin sarakkeet pysyvät paikoillaan.',
  },
  know: 'Kun pilkut ovat allekkain, eurot tulevat eurojen alle ja sentit senttien alle. Arvio täysinä euroina kertoo, onko vastaus järkevä.',
  fn(level) {
    const plus = (k) => { const a = ri(21, 119) * 5, b = ri(21, 79) * 5, c = (a % 10) + (b % 10) > 9 ? 1 : 0, d = Math.floor(a / 10) % 10 + Math.floor(b / 10) % 10 + c > 9 ? 1 : 0; return a === b || a % 100 === 0 || b % 100 === 0 || a + b > 990 || (k ? d + c < 1 : d + c > 0) ? null : [a, b, a + b]; };
    const minus = (k) => { const a = ri(60, 199) * 5, b = ri(21, 119) * 5, z = (a % 100) < (b % 100); return a - b < 105 || a % 100 === 0 || b % 100 === 0 || z !== !!k || (a % 10) < (b % 10) ? null : [a, b, a - b]; };
    if (level === 1) {
      const A = many(3, () => plus(0), ([a, , s]) => [a, s]), B = many(3, () => plus(1), ([a, , s]) => [a, s]);
      const P = (L, t, m) => part(t, () => cols(L.map(([a, b, s], i) => card(col([row([lab(i), pysty(eu(a), '+', eu(b), eu(s), { mem: m, w: 32 })], 4), text('euroa', { fs: 16, st: 'text-align:right' })], 2), { st: 'padding:10px 8px;justify-content:center' })), 3));
      const pA = P(A, 'Laske yhteen. Pilkku tulee suoraan pilkun alle.', 0), pB = P(B, 'Nyt tarvitset muistinumeron.', 1);
      const D = many(1, () => { const q = shuffle(KAUPPA).slice(0, 2), s = q[0][1] + q[1][1]; return s > 990 || A.concat(B).some((x) => x[2] === s) ? null : [...q, s]; })[0], a = nimi(0);
      const p3 = part('Laske allekkain.', () => card([col([text(`${a.n} ostaa ${D[0][2]} (${eu(D[0][1])} €) ja ${D[1][2]} (${eu(D[1][1])} €). Kuinka paljon hän maksaa?`, { w: 400 }), vast(eu(D[2]), '€', `${eu(D[0][1])} € + ${eu(D[1][1])} € = ${eu(D[2])} €`)], 9), pysty(eu(D[0][1]), '+', eu(D[1][1]), eu(D[2]), { mem: 1, w: 32, nokey: 1 })], { st: 'padding:10px 14px;justify-content:space-between' }));
      return { html: [pA, pB, p3] };
    }
    if (level === 2) {
      const A = many(3, (i) => minus(i ? 1 : 0), ([a, , s]) => [a, s]), B = many(3, () => plus(1), ([a, , s]) => [a, s]), M = shuffle([...A.map((x) => [...x, '−']), ...B.map((x) => [...x, '+'])]);
      const p1 = part('Laske. Katso ensin merkki.', () => cols(M.map(([a, b, s, o], i) => card(col([row([lab(i), pysty(eu(a), o, eu(b), eu(s), { mem: 1, w: 32 })], 4), text('euroa', { fs: 16, st: 'text-align:right' })], 2), { st: 'padding:10px 8px;justify-content:center' })), 3));
      const D = many(1, () => { const L = shuffle(KAUPPA).slice(0, 3), s = L.reduce((q, x) => q + x[1], 0); return s > 1300 || M.some((x) => x[2] === s) ? null : [L, s]; })[0];
      const p2 = part('Laske kuitin loppusumma.', () => card([shows(taulu(D[0].map(([n, p]) => [n, `${eu(p)} €`]), { head: false, w: 270, h: 32 }), { kuitti: D[0].map((x) => x[1]) }), ruudut(5, 5, 28), vast(eu(D[1]), '€', `${D[0].map((x) => eu(x[1]) + ' €').join(' + ')} = ${eu(D[1])} €`, { lead: 'Yhteensä:', w: 78 })], { st: 'padding:10px 12px;justify-content:space-between' }));
      return { html: [p1, p2] };
    }
    const E = many(2, (i) => { const a = i ? ri(5, 9) * 100 + ri(1, 19) * 5 : ri(101, 159) * 10, b = ri(1, 4) * 100 + ri(2, 19) * 5; return a % 100 === 0 || (i && a % 100 >= b % 100) ? null : [a, i ? '−' : '+', b, i ? a - b : a + b]; }, ([a, , b, s]) => [a, b, s]);
    const p1 = part('Kirjoita luvut allekkain ja laske.', () => cols(E.map(([a, o, b, s], i) => card(col([row([lab(i), text(`${eu(a)} € ${o} ${eu(b)} €`, { fs: 20 })]), row([ruudut(6, 4, 29), vast(eu(s), '€', `${eu(a)} € ${o} ${eu(b)} € = ${eu(s)} €`, { bare: 1, w: 78 })], 10, 'padding-left:4px')], 8), { st: 'padding:10px 9px' })), 2));
    const x = many(1, () => { const e = ri(11, 19), s = ri(1, 9) * 10, b = ri(2, 8) * 100 + ri(1, 9) * 10 + 5; return (b % 100) + s > 95 || E.some((q) => q[2] === b) ? null : [e * 100 + s, b]; })[0], a = nimi(1);
    // the mistake: the lower price is written one place too far to the left
    const p2 = part(`${a.n} laski ${eu(x[0])} € + ${eu(x[1])} €. Etsi virhe ja laske oikein.`, () => card([shows(vino(eu(x[0]), eu(x[1])), { vino: [x[0], x[1]] }), col([lines(2, '', 'pilkut eivät ole allekkain, joten eurot ja sentit menivät sekaisin', 270), row([text('Oikein:'), eq(`[${eu(x[0] + x[1])}] €`, { plain: 1, w: 82, why: `${eu(x[0])} € + ${eu(x[1])} € = ${eu(x[0] + x[1])} €` })], 8)], 8), ruudut(6, 4, 26)], { st: 'padding:10px 12px;justify-content:space-between' }));
    const D = many(1, () => { const L = shuffle(KAUPPA).slice(0, 2), s = L[0][1] + L[1][1]; return s > 960 || s % 100 === 0 ? null : [L, s, s < 500 ? 500 : 1000]; })[0], b = nimi(2);
    const p3 = part('Laske vaihtoraha.', () => card([col([text(`${b.n} ostaa ${D[0][0][2]} (${eu(D[0][0][1])} €) ja ${D[0][1][2]} (${eu(D[0][1][1])} €). Hän maksaa ${D[2] / 100} euron setelillä.`, { w: 400 }), row([text('Ostokset:', { w: 100 }), eq(`[${eu(D[1])}] €`, { plain: 1, w: 74, key: `ostokset ${eu(D[1])} €`, why: `${eu(D[0][0][1])} € + ${eu(D[0][1][1])} € = ${eu(D[1])} €` })], 8), row([text('Vaihtoraha:', { w: 100 }), eq(`[${eu(D[2] - D[1])}] €`, { plain: 1, w: 74, key: `vaihtoraha ${eu(D[2] - D[1])} €`, why: `${eu(D[2])} € − ${eu(D[1])} € = ${eu(D[2] - D[1])} €` })], 8)], 7), ruudut(7, 5, 26)], { st: 'padding:10px 12px;justify-content:space-between' }));
    return { html: [p1, p2, p3] };
  },
};
/** two prices with the digits one place out of line (only the two numbers and the sign, no result) */
function vino(a, b) { const c = 26, w = c * 7, put = (s, x, y) => s.split('').map((ch, i) => `<text x="${x + i * c * 0.8}" y="${y}" font-family="Nunito" font-weight="700" font-size="24" text-anchor="middle" fill="${T.ink}">${ch}</text>`).join(''); page().printed.push(a, b); return svg(w, 84, put(a, 58, 28) + `<text x="16" y="62" font-family="Nunito" font-weight="700" font-size="24" text-anchor="middle" fill="${T.ink}">+</text>` + put(b, 58, 62) + `<line x1="6" y1="74" x2="${w - 6}" y2="74" stroke="${T.ink}" stroke-width="2.6"/>`); }

/* ------------------------------------------------------------------ G3-641 */
const pyor = (c) => Math.round(c / 100);
const riittaa = {
  mode: 'riittaa', title: 'Pyöristäminen euroihin: riittääkö raha?',
  how: {
    1: 'Lapsi miettii, kumpi täysi euro on lähempänä hintaa. Merkki ≈ luetaan ”on noin”. Arvio riittää, kun raha riittää selvästi tai ei selvästi riitä.',
    2: 'Pyöristäkää jokainen hinta täysiksi euroiksi ja laskekaa ne päässä yhteen. Tarkkaa summaa ei tarvitse laskea.',
    3: 'Kun arvio on hyvin lähellä rahamäärää, pitää laskea tarkasti. Kysy: onko hinnat pyöristetty ylöspäin vai alaspäin?',
  },
  know: 'Pyöristys täysiin euroihin: jos senttejä on alle 50, euromäärä pysyy, jos senttejä on 50 tai enemmän, se kasvaa yhdellä. Alle euron hinnatkin pyöristetään.',
  fn(level) {
    const ITEMS = KAUPPA.filter((x) => x[1] % 100 !== 50 && Math.abs((x[1] % 100) - 50) > 8);
    if (level === 1) {
      const D = deal(ITEMS, 6, 'p');
      const p1 = part('Pyöristä hinta lähimpään täyteen euroon.', () => cols(D.map(([n, p], i) => card([lab(i), text(n, { w: 126, fs: 17 }), eq(`${eu(p)} € ≈ [${pyor(p)}] €`, { w: 44, fs: 19, gap: 4 })], { h: 72, st: 'padding:7px 8px;gap:4px' })), 2));
      const Q = many(3, (i) => { const L = shuffle(ITEMS).slice(0, 2), s = L[0][1] + L[1][1], e = pyor(L[0][1]) + pyor(L[1][1]), ok = joo(i, 3, 'r'), m = pick([5, 10]); return Math.abs(s - m * 100) < 90 || Math.abs(e - m) < 1 || (s < m * 100) !== ok || pyor(L[0][1]) + 0 === m ? null : [L, m, e, ok, s]; }, ([L]) => [L[0][0], L[1][0]]);
      const p2 = part('Arvioi, mitä ostokset maksavat. Riittääkö raha? Ympyröi.', () => col(Q.map(([L, m, e, ok, s], i) => { const l = lab(i); return card([l, col([text(`${L[0][0]} ${eu(L[0][1])} €`), text(`${L[1][0]} ${eu(L[1][1])} €`)], 2, 'width:180px'), eq(`[${pyor(L[0][1])}] € + [${pyor(L[1][1])}] € = [${e}] €`, { w: 42, fs: 19, gap: 4 }), seteli(m, 38), choice(['kyllä', 'ei'], ok ? 'kyllä' : 'ei', { w: 60, gap: 5, why: `${eu(s)} ${ok ? '<' : '>'} ${m}` })], { h: 90, st: 'padding:8px 8px;gap:7px' }); }), 8));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const Q = many(4, (i) => { const L = shuffle(ITEMS).slice(0, 3), s = L.reduce((q, x) => q + x[1], 0), e = L.reduce((q, x) => q + pyor(x[1]), 0), ok = joo(i, 4, 'r'), m = pick([5, 10, 20]); return Math.abs(s - m * 100) < 110 || Math.abs(e - m) < 1 || Math.abs(s - m * 100) > 520 || (s < m * 100) !== ok ? null : [L, m, e, ok, s]; }, ([L]) => L[0][0] + L[1][0]);
      const p1 = part('Arvioi, mitä ostokset maksavat. Riittääkö raha? Ympyröi.', () => cols(Q.map(([L, m, e, ok, s], i) => { const l = lab(i); return card(col([row([l, shows(taulu(L.map(([n, p]) => [n, `${eu(p)} €`]), { head: false, fs: 16, w: 262 }), { kuitti: L.map((x) => x[1]) })], 4), eq(`[${pyor(L[0][1])}] + [${pyor(L[1][1])}] + [${pyor(L[2][1])}] = [${e}] €`, { w: 42, fs: 19, gap: 4, h: 34 }), row([text('Rahaa on'), seteli(m, 36), choice(['kyllä', 'ei'], ok ? 'kyllä' : 'ei', { w: 58, gap: 4, why: `${eu(s)} ${ok ? '<' : '>'} ${m}` })], 7)], 9), { st: 'padding:10px 8px' }); }), 2));
      const a = nimi(0), [mihin, k, tuote, par] = kopio([['viikonlopuksi', 4, 'perunapussi', 'perunapussia'], ['juhliin', 5, 'jogurtti', 'jogurttia'], ['leirille', 3, 'tomaattirasia', 'tomaattirasiaa'], ['mökille', 4, 'pähkinäpussi', 'pähkinäpussia'], ['retkelle', 6, 'mehu', 'mehua']]), x = KAUPPA.find((z) => z[0] === tuote);
      const p2 = part('Arvioi täysinä euroina.', () => card(col([text(`${a.n} ostaa ${mihin} ${k} ${par}. Yksi maksaa ${eu(x[1])} €. Kuinka paljon ne maksavat suunnilleen?`, { w: 640 }), row([eq(`[${k}] · [${pyor(x[1])}] € = [${k * pyor(x[1])}] €`, { w: 48 }), vast(k * pyor(x[1]), '€', `${k} · ${pyor(x[1])} = ${k * pyor(x[1])}`, { lead: 'Noin' })], 26)], 8)));
      return { html: [p1, p2] };
    }
    const Q = many(2, (i) => { const L = shuffle(KAUPPA).slice(0, 3), s = L.reduce((q, x) => q + x[1], 0), m = 1000, ok = joo(i, 2, 'r'); return Math.abs(s - m) > 60 || s === m || (s < m) !== ok || L.some((x) => x[1] % 100 === 50) ? null : [L, m, ok, s, L.reduce((q, x) => q + pyor(x[1]), 0)]; }, ([L, , , s]) => [s]);
    const p1 = part('Pelkkä arvio ei nyt riitä. Arvioi ensin ja laske sitten tarkasti. Ympyröi.', () => cols(Q.map(([L, m, ok, s, e], i) => { const l = lab(i); return card(col([row([l, shows(taulu(L.map(([n, p]) => [n, `${eu(p)} €`]), { head: false, fs: 16, w: 262 }), { kuitti: L.map((x) => x[1]) })], 4), row([text('Arvio:', { w: 82 }), eq(`[${e}] €`, { plain: 1, w: 56, key: `arvio ${e} €`, why: `${L.map((x) => pyor(x[1])).join(' + ')} = ${e}` })], 6), row([text('Tarkasti:', { w: 82 }), eq(`[${eu(s)}] €`, { plain: 1, w: 76, key: `tarkasti ${eu(s)} €`, why: `${L.map((x) => eu(x[1]) + ' €').join(' + ')} = ${eu(s)} €` })], 6), row([text(`Riittääkö ${m / 100} €?`), choice(['kyllä', 'ei'], ok ? 'kyllä' : 'ei', { w: 62, gap: 5, why: `${eu(s)} ${ok ? '<' : '>'} ${m / 100}` })], 8)], 8), { st: 'padding:10px 8px' }); }), 2));
    const a = nimi(0);
    const y = many(1, () => { const t = shuffle(ITEMS).slice(0, 3), up = t.every((x) => x[1] % 100 > 50), dn = t.every((x) => x[1] % 100 < 50); return (page().v % 2 ? up : dn) && t.reduce((q, x) => q + pyor(x[1]), 0) < 16 ? [t, up] : null; })[0], e2 = y[0].reduce((q, x) => q + pyor(x[1]), 0), s2 = y[0].reduce((q, x) => q + x[1], 0);
    const p2 = part(`${a.n} arvioi: ${y[0].map((x) => pyor(x[1]) + ' €').join(' + ')} = ${e2} €.`, () => card([shows(taulu(y[0].map(([n, p]) => [n, `${eu(p)} €`]), { head: false, w: 240, h: 34 }), { kuitti: y[0].map((x) => x[1]) }), col([text(`Onko oikea summa enemmän vai vähemmän kuin ${e2} €?`, { w: 360 }), choice(['enemmän', 'vähemmän'], y[1] ? 'vähemmän' : 'enemmän', { w: 116, why: `${eu(s2)} ${y[1] ? '<' : '>'} ${e2}` }), lines(2, 'Koska', y[1] ? 'kaikki hinnat pyöristettiin ylöspäin' : 'kaikki hinnat pyöristettiin alaspäin', 360)], 6)], { st: 'padding:10px 12px;gap:20px' }));
    const V = kopio([[['Luokka miettii, mitä retken eväät suunnilleen maksavat.', 'arvio'], ['Kassa tulostaa kuitin.', 'tarkka']], [['Vertaat nopeasti, kumpi ostoskori on selvästi kalliimpi.', 'arvio'], ['Myyjä antaa vaihtorahan takaisin.', 'tarkka']], [['Haluat tietää, riittääkö 20 euron seteli pieniin ostoksiin.', 'arvio'], ['Luokan retkikassan rahat lasketaan.', 'tarkka']], [['Mietit kotona, paljonko rahaa otat mukaan uimahalliin.', 'arvio'], ['Maksat jäätelön tasarahalla.', 'tarkka']], [['Isä miettii, paljonko viikon ruoat suunnilleen maksavat.', 'arvio'], ['Kaksi ystävää maksaa pizzasta yhtä paljon.', 'tarkka']]]), W3 = (joo(0, 1, 'ark') ? ['arvio', 'tarkka'] : ['tarkka', 'arvio']).map((k) => V.find((x) => x[1] === k));
    const p3 = part('Riittääkö arvio vai tarvitaanko tarkka summa? Ympyröi.', () => col(W3.map(([t, k], i) => card([lab(i), text(t, { w: 400 }), choice(['arvio', 'tarkka'], k, { w: 84, gap: 6, fact: { tarkkuus: t } })], { h: 50, st: 'padding:6px 10px' })), 6));
    return { html: [p1, p2, p3] };
  },
};
module.exports = { PAGES: { 'G2-631': vaihtoraha, 'G2-970': muunna, 'G3-640': pilkku, 'G3-181': hinnat, 'G3-641': riittaa } };
