/**
 * _fi-math-2-mitat.js: time, length, mass and volume of 2. luokka, and the bus timetable of 3. luokka (batch fi-math-2, 2026-12-24).
 *   kesto G2-633 · metri G2-637 · kilo G2-632 · litra G2-147 · bussi G3-850
 */
'use strict';
const K = require('./_fi-math-2-kit.js'), G = require('./_fi-math-2-art.js');
const { part, lab, card, cols, col, row, text, box, eq, choice, lines, vast, mid, shows, pic, src, taulu, nimi, ri, pick, shuffle, many, deal, kopio, joo, note, page } = K;
const { A, kelloVaaka, kannu } = G;
const kl = (m) => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')}`;
/** « Kello [10.15] » : a time to write; why = « klo 9.30 + 45 min = klo 10.15 » */
const klo = (m, why, w = 74) => eq(`[${kl(m)}]`, { plain: 1, w, key: `klo ${kl(m)}`, why });
const min = (n, why, o = {}) => eq(`[${n}] min`, { plain: 1, w: o.w || 54, why, fs: o.fs });

/* ------------------------------------------------------------------ G2-633 */
/** what lasts how long in each copy: [event, minutes, hour or hours, minute when it is fixed] */
const KESTOT = [
  [['Bussimatka', 25, 8, 11], ['Ruokailu', 30, 11, 11, 0], ['Leipominen', 50, 9, 10], ['Oppitunti', 45, 8, 10]],
  [['Bussimatka', 20, 9, 11], ['Aamupala', 15, 7, 7], ['Pyöräretki', 45, 9, 11], ['Uintikilpailu', 40, 9, 11]],
  [['Lumilinnan teko', 40, 9, 11], ['Välitunti', 15, 9, 10], ['Soittotunti', 30, 2, 4], ['Iltasatu', 20, 8, 8]],
  [['Kaupassakäynti', 35, 3, 5], ['Pulkkamäki', 55, 10, 11], ['Hammaslääkäri', 15, 9, 11], ['Jumppa', 40, 4, 5]],
  [['Kerho', 50, 4, 5], ['Siivous', 10, 3, 5], ['Luistelu', 35, 10, 11], ['Koiralenkki', 30, 7, 8]],
];
const kesto = {
  mode: 'kesto', title: 'Kellonajat: kuinka kauan se kestää?',
  how: {
    1: 'Lapsi laskee kellotaululta viiden minuutin hypyin alkamisajasta loppumisaikaan. Sanokaa hypyt yhdessä ääneen.',
    2: 'Hypätkää ensin seuraavaan tasatuntiin ja siitä eteenpäin. Aikajanan voi piirtää vihkoon.',
    3: 'Kun alkamisaika puuttuu, aikajanalla kuljetaan taaksepäin. Lapsi voi näyttää hypyt opetuskellolla.',
  },
  know: 'Yhdessä tunnissa on 60 minuuttia. Kellonajassa tuntien ja minuuttien väliin kirjoitetaan piste: 9.05.',
  fn(level) {
    if (level === 1) {
      const D = kopio(KESTOT).map(([n, d, a, b, m]) => [n, d, ri(a, b) * 60 + (m === undefined ? ri(0, (60 - d) / 5) * 5 : m)]);
      const p1 = part('Lue kellot. Montako minuuttia kului?', () => cols(D.map(([n, d, s], i) => card(col([row([lab(i), text(n, { fs: 18 })], 8), shows(row([col([text('Alkaa', { fs: 16 }), A.clock(Math.floor(s / 60) % 12 || 12, s % 60, 104)], 2, 'align-items:center'), text('→', { fs: 24 }), col([text('Loppuu', { fs: 16 }), A.clock(Math.floor((s + d) / 60) % 12 || 12, (s + d) % 60, 104)], 2, 'align-items:center')], 12), { kellot: [s, s + d] }), row([text('Kesto:'), min(d, `klo ${kl(s)} + ${d} min = klo ${kl(s + d)}`)], 8)], 7, 'align-items:center;width:100%'), { st: 'padding:9px 9px' })), 2));
      const E = [['Hampaiden pesu kestää noin 2', 'minuuttia'], ['Aivastus kestää noin 1', 'sekunnin'], ['Koulupäivä kestää noin 5', 'tuntia'], ['Yöuni kestää noin 10', 'tuntia'], ['Oppitunti kestää 45', 'minuuttia'], ['Kengännauhan solmiminen kestää noin 15', 'sekuntia'], ['Jalkapallo-ottelu kestää noin 90', 'minuuttia'], ['Kananmunan keittäminen kestää noin 8', 'minuuttia']];
      const FORM = { sekunnin: ['sekunnin', 'minuutin', 'tunnin'], tunnin: ['sekunnin', 'minuutin', 'tunnin'] };
      const p2 = part('Mikä sana sopii? Ympyröi.', () => col(deal(E, 3, 'e').map(([t, r], i) => card([lab(i), text(t, { w: 306 }), choice(FORM[r] || ['sekuntia', 'minuuttia', 'tuntia'], r, { w: 86, gap: 7, fs: 17, fact: { kesto: t } })], { h: 48, st: 'padding:6px 9px' })), 6));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const R = many(6, (i) => { const s = ri(8, 15) * 60 + ri(i < 3 ? 6 : 1, 11) * 5, d = ri(3, 11) * 5; return (s % 60) + d <= 60 && i < 4 ? null : (s % 60) + d === 60 ? null : [s, d]; }, ([s, d]) => ['s' + s, 'd' + d]);
      const p1 = part('Laske kesto.', () => mid(taulu([['Alkaa', 'Loppuu', 'Kesto'], ...R.slice(0, 5).map(([s, d]) => { page().lab = ''; return [`klo ${kl(s)}`, `klo ${kl(s + d)}`, min(d, `klo ${kl(s)} + ${d} min = klo ${kl(s + d)}`)]; })], { w: 600, h: 54, fact: { kestot: 1 } })));
      const S = [(n, s, d) => [`${n.n} lähtee kotoa kello ${kl(s)}. Koulumatka kestää ${d} minuuttia. Mihin aikaan ${n.n} on koulussa?`, 0], (n, s, d) => [`Bussi lähtee torilta kello ${kl(s)}. Matka uimahalliin kestää ${d} minuuttia. Mihin aikaan bussi on uimahallilla?`, 0], (n, s, d) => [`Välitunti alkaa kello ${kl(s)} ja loppuu kello ${kl(s + d)}. Kuinka kauan välitunti kestää?`, 1], (n, s, d) => [`${n.n} lukee kello ${kl(s)}–${kl(s + d)}. Kuinka monta minuuttia ${n.n} lukee?`, 1], (n, s, d) => [`Sukset laitettiin jalkaan kello ${kl(s)} ja otettiin pois kello ${kl(s + d)}. Kuinka kauan hiihto kesti?`, 1], (n, s, d) => [`Oppitunti alkaa kello ${kl(s)} ja kestää 45 minuuttia. Mihin aikaan se loppuu?`, 0], (n, s, d) => [`Juna lähtee asemalta kello ${kl(s)}. Matka kestää ${d} minuuttia. Mihin aikaan juna on perillä?`, 0], (n, s, d) => [`Harjoitukset alkavat kello ${kl(s)} ja loppuvat kello ${kl(s + d)}. Kuinka kauan harjoitukset kestävät?`, 1], (n, s, d) => [`Leipä laitetaan uuniin kello ${kl(s)}. Se paistuu ${d} minuuttia. Mihin aikaan leipä on valmis?`, 0], (n, s, d) => [`${n.n} soittaa pianoa kello ${kl(s)}–${kl(s + d)}. Kuinka monta minuuttia ${n.n} soittaa?`, 1]];
      const v = page().v, Q = [S[[0, 1, 5, 6, 8][v % 5]], S[[2, 3, 4, 7, 9][v % 5]]].map((f, i) => { const d = f === S[2] ? pick([15, 20, 30]) : f === S[5] ? 45 : pick([20, 25, 35, 40]), s = f === S[0] ? 7 * 60 + ri(5, 9) * 5 : f === S[2] ? 9 * 60 + ri(9, 11) * 5 : ri(10, 16) * 60 + ri(6, 11) * 5; return [f(nimi(i), s, d), s, d]; });
      const p2 = part('Lue, laske ja vastaa.', () => col(Q.map(([[t, k], s, d], i) => card([lab(i), text(t, { w: 440 }), row([text('Vastaus:'), k ? min(d, `klo ${kl(s)} + ${d} min = klo ${kl(s + d)}`) : klo(s + d, `klo ${kl(s)} + ${d} min = klo ${kl(s + d)}`)], 6)], { h: 78 })), 8));
      return { html: [p1, p2] };
    }
    const R = many(4, (i) => { const s = ri(8, 16) * 60 + ri(1, 11) * 5, d = i < 2 ? ri(5, 11) * 5 : ri(14, 26) * 5; return d % 60 === 0 || (s + d) % 60 === 0 ? null : [s, d]; }, ([s, d]) => ['s' + s, 'd' + d]);
    const du = (d) => (d < 60 ? `${d} min` : `${Math.floor(d / 60)} h ${d % 60} min`);
    const p1 = part('Laske alkamisaika.', () => mid(taulu([['Kesto', 'Loppui', 'Alkoi'], ...R.map(([s, d]) => { page().lab = ''; return [du(d), `klo ${kl(s + d)}`, klo(s, `klo ${kl(s)} + ${d} min = klo ${kl(s + d)}`)]; })], { w: 600, h: 44, fact: { kestot: 1 } })));
    const n = nimi(0), a = kopio([945, 990, 890, 925, 980]), [b1, b2, b3] = kopio([[25, 45, 20], [25, 55, 20], [20, 50, 25], [15, 50, 20], [20, 55, 30]]), tot = b1 + b2 + b3;
    const p2 = part('Lue, laske ja vastaa.', () => card(col([text(K.yksi([`${n.n} lähtee uimahalliin kello ${kl(a)}. Matka kestää ${b1} minuuttia. ${n.n} ui ${b2} minuuttia. Kotimatka kestää ${b3} minuuttia.`, `${n.n} lähtee kirjastoon kello ${kl(a)}. Matka kestää ${b1} minuuttia. ${n.n} on kirjastossa ${b2} minuuttia. Kotimatka kestää ${b3} minuuttia.`, `${n.n} lähtee harjoituksiin kello ${kl(a)}. Matka kestää ${b1} minuuttia. Harjoitukset kestävät ${b2} minuuttia. Kotimatka kestää ${b3} minuuttia.`, `${n.n} lähtee luistelemaan kello ${kl(a)}. Matka kestää ${b1} minuuttia. ${n.n} luistelee ${b2} minuuttia. Kotimatka kestää ${b3} minuuttia.`, `${n.n} lähtee mummolaan kello ${kl(a)}. Matka kestää ${b1} minuuttia. ${n.n} on mummolassa ${b2} minuuttia. Kotimatka kestää ${b3} minuuttia.`], 'retki'), { w: 640 }), row([text('Koko retki kestää', { w: 200 }), eq(`[${tot}] min = [${Math.floor(tot / 60)}] h [${tot % 60}] min`, { w: 50, fs: 20, why: `${b1} + ${b2} + ${b3} = ${tot}` })], 8), row([text(`${n.n} on kotona kello`, { w: 200 }), klo(a + tot, `klo ${kl(a)} + ${tot} min = klo ${kl(a + tot)}`)], 8)], 9)));
    const m = nimi(1), [q1, q2] = kopio([[10, 35], [10, 20], [20, 30], [15, 10], [5, 30]]), s = ri(9, 13) * 60 + 60 - q1, e = s + q1 + q2, wrong = 100 - (60 - q1) + q2;
    const p3 = part(`${m.n} sanoo: ”Kello ${kl(s)}–${kl(e)} on ${wrong} minuuttia.” Mikä meni väärin?`, () => col([lines(3, '', `tunnissa on 60 minuuttia, ei 100: tasatuntiin on ${q1} min ja siitä eteenpäin ${q2} min`), row([text('Oikea kesto:'), min(q1 + q2, `klo ${kl(s)} + ${q1 + q2} min = klo ${kl(e)}`)], 8)], 8));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G2-637 */
/** a strip of n cm above a ruler of N cm that starts at 0, the strip from x cm; real size */
const mittaus = (n, N, x = 0, f = '#F2C14E') => { const w = N * A.CM + 30; return shows(`<svg xmlns="http://www.w3.org/2000/svg" width="${w.toFixed(1)}" height="60" viewBox="0 0 ${w.toFixed(1)} 60" style="display:block" data-lcs-prim="sk-art"><rect x="${(8 + x * A.CM).toFixed(1)}" y="3" width="${(n * A.CM).toFixed(1)}" height="16" rx="2" fill="${f}" stroke="#8E5F31" stroke-width="1.4"/><g transform="translate(0 23)">${G.viivain(N, { mm: false })}</g></svg>`, { mitta: [x, x + n] }); };
const ESINEET = [['moottoripyörä', 'yli', 'vehicles/motorcycle'], ['sänky', 'yli', 'around the house/bed'], ['lusikka', 'alle', 'kitchen tools/spoon'], ['kynä', 'alle', 'classroom/pencil'], ['bussi', 'yli', 'vehicles/bus'], ['kirja', 'alle', 'classroom/book'], ['polkupyörä', 'yli', 'vehicles/bicycle'], ['sakset', 'alle', 'classroom/scissors'], ['banaani', 'alle', 'fruits/banana'], ['tikkaat', 'yli', 'tools/ladder'], ['sohva', 'yli', 'furniture/sofa'], ['haarukka', 'alle', 'kitchen tools/fork'], ['traktori', 'yli', 'vehicles/tractor'], ['hammasharja', 'alle', 'around the house/toothbrush'], ['kuorma-auto', 'yli', 'vehicles/truck'], ['viivain', 'alle', 'classroom/ruler'], ['lentokone', 'yli', 'vehicles/airplane'], ['liima', 'alle', 'classroom/glue'], ['ambulanssi', 'yli', 'vehicles/ambulance'], ['porkkana', 'alle', 'vegetables/carrot']];
const metriT = {
  mode: 'metri', title: 'Metri ja senttimetri: arvioi ja mittaa',
  how: {
    1: 'Näyttäkää ensin käsillä, kuinka pitkä metri on. Lapsi vertaa siihen jokaista esinettä. Oikean esineen pituus ratkaisee, ei kuvan koko.',
    2: 'Lapsi arvioi pituuden ennen kuin hän mittaa. Viivaimen nolla asetetaan tarkasti nauhan alkuun.',
    3: 'Mitatkaa yhdessä luokan tai kodin esineitä mittanauhalla. Arvion ei tarvitse osua kohdalleen: lapsi näkee mittaamalla, kuinka lähelle hän pääsi.',
  },
  know: 'Yksi metri on 100 senttimetriä. Tulosta sivu ilman pienennystä (100 %), jotta nauhat ovat oikean mittaisia.',
  fn(level) {
    if (level === 1) {
      const D = shuffle([...deal(ESINEET.filter((e) => e[1] === 'yli'), 3, 'y'), ...deal(ESINEET.filter((e) => e[1] === 'alle'), 3, 'a')]);
      const p1 = part('Kuinka pitkä esine on oikeasti? Ympyröi.', () => cols(D.map(([n, r, p], i) => card(col([row([lab(i), pic(p, 62), text(n, { fs: n.length > 10 ? 15 : 18 })], 8), choice(['alle 1 m', 'yli 1 m'], r === 'yli' ? 'yli 1 m' : 'alle 1 m', { w: 86, gap: 7, fact: { esine: n } })], 7), { st: 'padding:9px 9px' })), 3));
      const L = many(3, () => ri(4, 12), (x) => x);
      const p2 = part('Kuinka pitkä nauha on? Lue viivaimesta.', () => col(L.map((n, i) => card([lab(i), mittaus(n, 13, 0, ['#F2C14E', '#7FB3E0', '#8CC98A'][i]), eq(`[${n}] cm`, { plain: 1, w: 48, why: `${n} cm − 0 cm = ${n} cm` })], { st: 'padding:8px 9px;gap:7px;justify-content:space-between' })), 7));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const U = kopio([
        [['Oven korkeus on noin 2', 'm'], ['Lipputangon korkeus on noin 10', 'm'], ['Pikkusormen leveys on noin 1', 'cm'], ['Pöydän korkeus on noin 70', 'cm']],
        [['Luokkahuoneen pituus on noin 9', 'm'], ['Bussin pituus on noin 12', 'm'], ['Kynän pituus on noin 15', 'cm'], ['Kirjan leveys on noin 20', 'cm']],
        [['Jalkapallomaalin leveys on noin 7', 'm'], ['Kuusen korkeus on noin 15', 'm'], ['Hammasharjan pituus on noin 18', 'cm'], ['Mukin korkeus on noin 10', 'cm']],
        [['Uimahallin altaan pituus on noin 25', 'm'], ['Auton pituus on noin 4', 'm'], ['Postikortin pituus on noin 15', 'cm'], ['Ruokalusikan pituus on noin 20', 'cm']],
        [['Kerrostalon korkeus on noin 20', 'm'], ['Koripallokorin korkeus on noin 3', 'm'], ['Jääkiekon leveys on noin 8', 'cm'], ['Tuolin istuimen korkeus on noin 40', 'cm']],
      ]), mc = { m: U.filter((x) => x[1] === 'm'), cm: U.filter((x) => x[1] === 'cm') }, D = K.yksi(['m cm cm m', 'cm m cm m', 'm m cm cm', 'cm cm m m', 'cm m m cm'], 'mcm').split(' ').map((u) => mc[u].shift());
      const p1 = part('Kirjoita m tai cm.', () => cols(D.map(([t, u], i) => card([lab(i), text(t, { w: 248 }), box(u, { w: 48 }), (note(u), '')], { h: 50, st: 'padding:6px 9px;gap:6px', }).replace('data-m2-key=', `${K.fact({ yksikko: t })} data-m2-key=`)), 2));
      const M = many(6, (i) => { const m = ri(1, 3), c = i === 1 ? ri(3, 9) : ri(2, 18) * 5; return [`${m + 1} m = [${(m + 1) * 100}] cm`, `${m} m ${c} cm = [${m * 100 + c}] cm`, `${m * 100 + c} cm = [${m}] m [${c}] cm`][i % 3] || null; }, (s) => s);
      const p2 = part('Muunna. 1 m = 100 cm', () => cols(shuffle(M).map((s, i) => card([lab(i), eq(s, { w: /cm = \[/.test(s) ? 46 : 58, fs: 20 })], { h: 52 })), 2));
      const L = kopio([[8, 14, 11], [12, 7, 9], [6, 13, 10], [15, 5, 12], [9, 11, 7]]);
      const p3 = part('Arvioi ensin. Mittaa sitten viivaimella.', () => col(L.map((n, i) => card(col([row([lab(i), shows(A.strip(n * 10, { h: 13, f: ['#F2C14E', '#7FB3E0', '#8CC98A'][i], c: '#8E5F31' }), { nauha: n * 10 })], 8), row([text('Arvio: noin'), box(null, { w: 50, h: 32 }), text('cm', { w: 60 }), text('Mitta:'), eq(`[${n}] cm`, { plain: 1, w: 50, h: 32, why: `${n * 10} mm = ${n} cm` })], 7, 'padding-left:30px')], 5), { st: 'padding:7px 10px' })), 6));
      return { html: [p1, p2, p3] };
    }
    const own = kopio([['oven leveys', 'askeleen pituus', 'repun korkeus'], ['oma pituus', 'kirjan pituus', 'pöydän korkeus'], ['pöydän leveys', 'ikkunan leveys', 'tuolin korkeus'], ['penaalin pituus', 'taulun leveys', 'käsivarren pituus'], ['kengän pituus', 'kaapin korkeus', 'peukalon leveys']]);
    const p1 = part('Arvioi ja mittaa mittanauhalla.', () => mid(taulu([['Mitä mittaan?', 'Arvio', 'Mitta'], ...own.map((x) => [x, box(null, { w: 110, h: 28 }), box(null, { w: 110, h: 28 })])], { w: 640, h: 38 })));
    const V = many(4, (i) => { const m = ri(1, 3), c = ri(1, 9) * 10; return [[`${m} m ${c} cm`, `${m * 100 + c + pick([-20, 30, 40])} cm`], [`${m} m 5 cm`, `${m * 100 + 50} cm`], [`${m * 100 + c} cm`, `${m} m ${c} cm`], [`${m + 1} m`, `${m * 100 + c} cm`]][i]; }, (x) => x[0]);
    const cm = (s) => { const q = s.match(/\d+ c?m/g); return q.reduce((a, x) => a + parseInt(x, 10) * (/cm/.test(x) ? 1 : 100), 0); };
    const p2 = part('Kirjoita väliin <, > tai =.', () => cols(shuffle(V).map(([a, b], i) => { const x = cm(a), y = cm(b); return card([lab(i), eq(`${a} [${x < y ? '<' : x > y ? '>' : '='}] ${b}`, { fs: 20 })], { h: 50 }); }), 2));
    const n = nimi(0), [len, x0] = K.yksi([[6, 4], [7, 2], [8, 4], [9, 2], [9, 4]], 'alku');
    const p3 = part(`${n.n} sanoo: ”Nauha on ${x0 + len} cm pitkä.” Mikä meni väärin?`, () => card(col([mittaus(len, 15, x0), lines(2, '', `nauha ei ala nollan kohdalta: ${x0 + len} − ${x0} = ${len}`, 640), row([text('Nauhan oikea pituus:'), eq(`[${len}] cm`, { plain: 1, w: 50, why: `${x0 + len} − ${x0} = ${len}` })], 8)], 7)));
    const q = nimi(1), [k, c, L] = kopio([[4, 20, 2], [2, 30, 2], [3, 40, 2], [3, 50, 2], [4, 30, 3]]);
    const p4 = part('Lue, laske ja vastaa.', () => card([text(K.yksi([['lahjanauhaa', 'nauhaa'], ['narua', 'narua'], ['lankaa', 'lankaa'], ['köyttä', 'köyttä'], ['teippiä', 'teippiä']].map((w) => `${q.l} on ${L} metriä ${w[0]}. ${q.n} leikkaa siitä ${k} pätkää. Jokainen pätkä on ${c} cm pitkä. Kuinka paljon ${w[1]} jää?`), 'nauha'), { w: 450 }), vast(L * 100 - k * c, 'cm', `${L} m − ${k} · ${c} cm = ${L * 100 - k * c} cm`)], { st: 'padding:9px 10px;justify-content:space-between' }));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G2-632 */
const P2 = [['omena', 'höyhen', 'fruits/apple', 'easter/feather'], ['kirja', 'kynä', 'classroom/book', 'classroom/pencil'], ['kurpitsa', 'peruna', 'vegetables/pumpkin', 'At the Supermarket/potato'], ['kissa', 'omena', 'animals/cat', 'fruits/apple'], ['sipuli', 'mansikka', 'At the Supermarket/onion', 'fruits/strawberry'], ['nukke', 'pyyhekumi', 'toys/doll', 'classroom/eraser'], ['ananas', 'banaani', 'At the Supermarket/pineapple', 'fruits/banana'], ['koira', 'kissa', 'animals/dog', 'animals/cat'], ['kani', 'porkkana', 'animals/rabbit', 'vegetables/carrot'], ['kirja', 'pyyhekumi', 'classroom/book', 'classroom/eraser'], ['kurpitsa', 'omena', 'vegetables/pumpkin', 'fruits/apple'], ['ananas', 'peruna', 'At the Supermarket/pineapple', 'At the Supermarket/potato'], ['nukke', 'kynä', 'toys/doll', 'classroom/pencil'], ['banaani', 'mansikka', 'fruits/banana', 'fruits/strawberry'], ['sipuli', 'höyhen', 'At the Supermarket/onion', 'easter/feather']];
const kilo = {
  mode: 'kilo', title: 'Kilogramma: punnitse ja vertaa',
  how: {
    1: 'Pitäkää litran maitopurkkia kädessä: se painaa noin kilogramman. Painavampi puoli laskee vaa’assa alas.',
    2: 'Kun vaaka on tasapainossa, molemmilla puolilla on yhtä paljon kilogrammoja. Punnusten luvut lasketaan yhteen.',
    3: 'Lapsi päättelee ensin, kummalla puolella on enemmän, ja laskee vasta sitten. Antakaa lapsen nostaa oikeita esineitä: koko ei vielä kerro painoa.',
  },
  know: 'Kilogramman lyhenne on kg. Litra maitoa painaa noin 1 kg.',
  fn(level) {
    if (level === 1) {
      const D = kopio([[0, 7, 5], [4, 10, 1], [2, 8, 6], [3, 9, 14], [11, 12, 13]]).map((k) => P2[k]);
      const p1 = part('Kumpi painaa enemmän? Katso vaakaa ja ympyröi.', () => cols(D.map(([h, l, ph, pl], i) => { const left = joo(i, 3, 'l'); return card(col([row([lab(i), shows(A.roberval(left ? ph : pl, left ? pl : ph, left ? -1 : 1, src, { w: 182, h: 140, pic: 52 }), { vaaka2: left ? 'vasen' : 'oikea', painava: h })], 2), choice(left ? [h, l] : [l, h], h, { gap: 5, w: 98, fs: 15, fact: { painava: h } })], 6, 'align-items:center;width:100%'), { st: 'padding:8px 5px' }); }), 3));
      const V = many(3, () => ri(1, 9), (x) => x);
      const p2 = part('Montako kilogrammaa vaaka näyttää?', () => cols(V.map((v, i) => card(col([row([lab(i), kelloVaaka(v, 10, { w: 138 })], 4), eq(`[${v}] kg`, { plain: 1, w: 50, why: `${v} kg + 0 kg = ${v} kg` })], 8, 'align-items:center;width:100%'), { st: 'padding:9px 6px' })), 3));
      const E = kopio([[['litra maitoa', 'noin'], ['kynä', 'alle'], ['polkupyörä', 'yli']], [['omena', 'alle'], ['koira', 'yli'], ['litra mehua', 'noin']], [['sokeripaketti', 'noin'], ['sohva', 'yli'], ['lusikka', 'alle']], [['tuoli', 'yli'], ['litra vettä', 'noin'], ['pyyhekumi', 'alle']], [['banaani', 'alle'], ['litra limonadia', 'noin'], ['pesukone', 'yli']]]).map(([t, r]) => [t, r + ' 1 kg']);
      const p3 = part('Paljonko nämä painavat? Ympyröi.', () => col(deal(E, 3, 'e').map(([t, r], i) => card([lab(i), text(t, { w: 180 }), choice(['alle 1 kg', 'noin 1 kg', 'yli 1 kg'], r, { w: 108, fact: { paino: t } })], { h: 46, st: 'padding:5px 10px' })), 5));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const Wt = [[2, 1], [5, 1], [5, 2], [2, 2], [10, 5], [10, 2], [5, 5], [10, 1]], D = deal(Wt, 3, 'w'), obj = { 3: 'vesimeloni', 4: 'kassi', 6: 'reppu', 7: 'kurpitsa', 10: 'perunasäkki', 11: 'matkalaukku', 12: 'laatikko', 15: 'hiekkasäkki' };
      const p1 = part('Vaaka on tasapainossa. Montako kilogrammaa tavara painaa?', () => cols(D.map((w, i) => { const s = w.reduce((a, b) => a + b); return card(col([row([lab(i), shows(A.roberval({ s: 44, kg: '?' }, w.map((k) => ({ kg: k, s: 29 })), 0, src, { w: 182, h: 140 }), { punnukset: w })], 2), row([text(obj[s], { fs: 16 }), eq(`[${s}] kg`, { plain: 1, w: 46, fs: 19, why: `${w.join(' + ')} = ${s}` })], 7)], 6, 'align-items:center;width:100%'), { st: 'padding:8px 5px' }); }), 3));
      const M = many(4, (i) => { const a = ri(3, 28), b = ri(2, 15); return i % 2 ? [`${a + b} kg − ${b} kg = [${a}] kg`, a] : [`${a} kg + ${b} kg = [${a + b}] kg`, a + b]; }, (x) => x[1]);
      const p2 = part('Laske.', () => cols(M.map(([s], i) => card([lab(i), eq(s, { w: 52, fs: 20 })], { h: 50 })), 2));
      const n = nimi(0), S = kopio([[['Koira painaa 33 kg. Pentu painaa 4 kg. Kuinka paljon koira ja pentu painavat yhteensä?', 37, '33 + 4 = 37'], ['Laatikossa on omenoita 17 kg. Niistä myydään 5 kg. Kuinka paljon omenoita jää?', 12, '17 − 5 = 12']], [['Koira painoi keväällä 18 kg. Syksyllä se painaa 8 kg enemmän. Kuinka paljon koira painaa syksyllä?', 26, '18 + 8 = 26'], ['12 kg porkkanoita jaetaan tasan 3 laatikkoon. Kuinka paljon porkkanoita tulee yhteen laatikkoon?', 4, '12 : 3 = 4']], [['Säkissä on multaa 25 kg. Puutarhuri käyttää siitä 9 kg. Kuinka paljon multaa jää?', 16, '25 − 9 = 16'], [`${n.n} ostaa 4 pussia perunoita. Yksi pussi painaa 2 kg. Kuinka paljon pussit painavat yhteensä?`, 8, '4 · 2 = 8']], [['20 kg pähkinöitä jaetaan tasan 4 säkkiin. Kuinka paljon pähkinöitä tulee yhteen säkkiin?', 5, '20 : 4 = 5'], ['Matkalaukku painaa 23 kg. Reppu painaa 5 kg. Kuinka paljon matkalaukku ja reppu painavat yhteensä?', 28, '23 + 5 = 28']], [['Yhdessä laatikossa on 5 kg appelsiineja. Kuinka paljon appelsiineja on 3 laatikossa?', 15, '3 · 5 = 15'], ['Kurpitsa painoi elokuussa 3 kg. Syyskuussa se painaa 6 kg enemmän. Kuinka paljon kurpitsa painaa syyskuussa?', 9, '3 + 6 = 9']]]);
      const p3 = part('Lue, laske ja vastaa.', () => col(S.map(([t, k, w], i) => card([lab(i), text(t, { w: 460 }), vast(k, 'kg', w)], { h: 76, st: 'padding:8px 10px;justify-content:space-between' })), 7));
      return { html: [p1, p2, p3] };
    }
    const few = (k) => { const o = []; for (const p of [10, 5, 2, 2, 1]) if (k >= p) { o.push(p); k -= p; } return k ? null : o; };
    /** every choice of the weights 10, 5, 2, 2, 1 that makes k: all of them stand in the key */
    const kaikki = (k) => { const W5 = [10, 5, 2, 2, 1], out = new Map(); for (let b = 1; b < 32; b++) { const L = W5.filter((_, i) => b & (1 << i)); if (L.reduce((x, y) => x + y) === k) out.set(L.join(), L); } return [...out.values()].sort((x, y) => x.length - y.length); };
    const T3 = many(4, () => { const k = ri(3, 19), f = few(k); return f && f.length > 1 ? [k, f] : null; }, (x) => x[0]);
    const p1 = part('Sinulla on punnukset 10 kg, 5 kg, 2 kg, 2 kg ja 1 kg. Mitkä punnukset valitset?', () => cols(T3.map(([k, f], i) => { const l = lab(i), tavat = kaikki(k); note(tavat.map((t) => t.map((x) => x + ' kg').join(' + ')).join(' tai ')); return card([l, text(`${k} kg`, { fs: 20, w: 62 }), `<div data-m2-box data-m2-free="1" style="flex:1;height:34px;border:2px solid ${K.T.ink};border-radius:9px;background:#fff"${K.fact({ punnitse: k, kaytto: f, kaikki: tavat })}></div>`], { h: 58 }); }), 2));
    const [a, d, e] = kopio([[4, 2, 1], [5, 8, 3], [3, 6, 1], [6, 12, 4], [4, 16, 2]]), n = nimi(0);
    const p2 = part('Päättele ja kirjoita painot.', () => card(col([text(`Kissa painaa ${a} kg. Koira painaa ${d} kg enemmän kuin kissa. Kani painaa ${e} kg vähemmän kuin kissa.`.replace(/\d+ kg vähemmän kuin kissa/, `${Math.min(e, a - 1)} kg vähemmän kuin kissa`), { w: 640 }), row([pic('animals/dog', 60), eq(`koira [${a + d}] kg`, { plain: 1, w: 48, why: `${a} + ${d} = ${a + d}`, key: `koira ${a + d} kg` }), `<span style="width:20px"></span>`, pic('animals/rabbit', 56), eq(`kani [${a - Math.min(e, a - 1)}] kg`, { plain: 1, w: 48, why: `${a} − ${Math.min(e, a - 1)} = ${a - Math.min(e, a - 1)}`, key: `kani ${a - Math.min(e, a - 1)} kg` })], 10), row([text('Kuinka paljon kaikki kolme painavat yhteensä?'), eq(`[${3 * a + d - Math.min(e, a - 1)}] kg`, { plain: 1, w: 48, why: `${a} + ${a + d} + ${a - Math.min(e, a - 1)} = ${3 * a + d - Math.min(e, a - 1)}` })], 8)], 8)));
    const T4 = [['Iso esine painaa aina enemmän kuin pieni.', 'ei', 'ei: esimerkiksi iso ilmapallo painaa vähemmän kuin pieni kivi'], ['Kilo höyheniä painaa yhtä paljon kuin kilo kiviä.', 'kyllä', 'kyllä: molemmat painavat 1 kg, mutta höyhenistä tulee paljon isompi kasa'], ['Kaksi samankokoista laatikkoa painaa aina saman verran.', 'ei', 'ei: paino riippuu siitä, mitä laatikon sisällä on'], ['Täysi vesilasi painaa enemmän kuin sama lasi tyhjänä.', 'kyllä', 'kyllä: vesikin painaa'], ['Tyhjä reppu painaa yhtä paljon kuin sama reppu täynnä kirjoja.', 'ei', 'ei: kirjojen paino tulee repun painon päälle']][page().v % 5];
    const p3 = part(`${n.n} sanoo: ”${T4[0]}” Onko se totta? Perustele.`, () => col([choice(['kyllä', 'ei'], T4[1], { w: 88, fact: { vaite: T4[0] } }), lines(3, '', T4[2])], 6));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G2-147 (new) */
/** the 1 litre jug with a scale from 1 to 10 dl; v = null: empty, the child colours it */
const kannuT = (v, o = {}) => kannu(v === null ? 0 : v, { w: 96, h: 146, ...o });
const litra = {
  mode: 'litra', title: 'Litra ja desilitra keittiössä',
  how: {
    1: 'Kokeilkaa vedellä: montako desilitran mitallista litran kannuun mahtuu? Lapsi laskee mitalliset ääneen.',
    2: 'Lapsi ajattelee litran aina kymmenenä desilitrana. Epävarmassa kohdassa piirretään desilitran mittoja.',
    3: 'Kun taikinaa tehdään enemmän, jokainen määrä kerrotaan samalla luvulla. Listassa ovat vain maito ja jauhot. Oikeaan pannukakkuun tulee myös munia, suolaa ja voita.',
  },
  know: 'Litran lyhenne on l ja desilitran dl. Yksi litra on 10 desilitraa.',
  fn(level) {
    if (level === 1) {
      const D = kopio([[5, 3, 10], [10, 4, 9], [7, 1, 10], [2, 8, 5], [6, 2, 10]]);
      const p1 = part('Väritä kannuun vettä.', () => cols(D.map((v, i) => { page().printed.push(`${v} dl`); const l = lab(i); note(`vesi ${v} dl:n viivaan`); return card(col([row([l, text(`${v} dl`, { fs: 20 })], 8), shows(kannuT(null), { varita: v })], 5, 'align-items:center;width:100%'), { st: 'padding:8px 6px' }); }), 3));
      const R = many(3, () => { const x = ri(1, 9); return D.includes(x) ? null : x; }, (x) => x);
      const p2 = part('Montako desilitraa kannussa on?', () => cols(R.map((v, i) => card([lab(i), kannuT(v), eq(`[${v}] dl`, { plain: 1, w: 46, why: `${v} dl + 0 dl = ${v} dl` })], { st: 'padding:8px 7px;gap:7px' })), 3));
      const p3 = part('Täydennä.', () => cols([card([lab(0), eq('1 l = [10] dl', { w: 50 })], { h: 48 }), card([lab(1), eq(`${R[0]} dl + [${10 - R[0]}] dl = 1 l`, { w: 50 })], { h: 48 })], 2));
      const EK = kopio([
        [['kahvikuppi', '1 dl', 'kitchen tools/cup'], ['vesikannu', '1 l', 'kitchen tools/pitcher'], ['ämpäri', '10 l', 'beach/bucket']], [['juomalasi', '2 dl', 'kitchen tools/glass'], ['vedenkeitin', '2 l', 'around the house/kettle'], ['kylpyamme', '150 l', 'around the house/bathtub']],
        [['muki', '3 dl', 'kitchen tools/mug'], ['kattila', '3 l', 'kitchen tools/saucepan'], ['pesuallas', '15 l', 'around the house/sink']], [['kahvikuppi', '1 dl', 'kitchen tools/cup'], ['teekannu', '1 l', 'kitchen tools/teapot'], ['ämpäri', '10 l', 'beach/bucket']],
        [['muki', '3 dl', 'kitchen tools/mug'], ['kastelukannu', '5 l', 'around the house/watering_can'], ['kylpyamme', '150 l', 'around the house/bathtub']],
      ]), E = shuffle(EK);
      const p4 = part('Paljonko astiaan mahtuu? Ympyröi.', () => cols(E.map(([t, r, p], i) => card(col([row([lab(i), pic(p, 46), text(t, { fs: 17 })], 6), choice(EK.map((x) => x[1]), r, { w: 58, gap: 4, fact: { tilavuus: t } })], 6), { st: 'padding:7px 6px' })), 3));
      return { html: [p1, p2, p3, p4] };
    }
    if (level === 2) {
      const M = many(8, (i) => { const l = ri(1, 4), d = ri(1, 9); return [`${l + 1} l = [${(l + 1) * 10}] dl`, `${(l + 2) * 10} dl = [${l + 2}] l`, `${l * 10 + d} dl = [${l}] l [${d}] dl`, `${l} l ${d} dl = [${l * 10 + d}] dl`][i % 4]; }, (s) => 'x' + s.replace(/[[\]]/g, '').match(/\d+/g).join(''));
      const p1 = part('Muunna. 1 l = 10 dl', () => cols(shuffle(M).map((s, i) => card([lab(i), eq(s, { w: 48, fs: 20 })], { h: 54 })), 2));
      const V = many(6, (i) => { const l = ri(1, 3), d = ri(1, 9); return [[`${d} dl`, '1 l'], [`${(l + 1) * 10} dl`, `${l + 1} l`], [`${l * 10 + d} dl`, `${l} l`], [`${l} l ${d} dl`, `${l * 10 + (d > 5 ? d - 3 : d + 3)} dl`], [`${l + 1} l`, `${l + 1} dl`], [`${l * 10 + d} dl`, `${l} l ${d} dl`]][i]; }, (x) => x[0]);
      const dl = (s) => s.match(/\d+ d?l/g).reduce((a, x) => a + parseInt(x, 10) * (/dl/.test(x) ? 1 : 10), 0);
      const p2 = part('Kirjoita väliin <, > tai =.', () => cols(shuffle(V).map(([a, b], i) => { const x = dl(a), y = dl(b); return card([lab(i), eq(`${a} [${x < y ? '<' : x > y ? '>' : '='}] ${b}`, { fs: 20 })], { h: 50, st: 'padding:7px 8px;gap:6px' }); }), 3));
      const n = nimi(0), g = ri(3, 6), k = pick([2, 3]), S = [[`${n.n} kaataa ${g} lasiin mehua. Joka lasiin tulee ${k} dl. Kuinka paljon mehua ${n.n} kaataa?`, g * k, `${g} · ${k} = ${g * k}`], [`Kannussa on 1 l maitoa. ${n.n} juo siitä ${k} dl. Kuinka paljon maitoa jää?`, 10 - k, `1 l − ${k} dl = ${10 - k} dl`], [`Kattilassa on ${g + 6} dl vettä. ${n.n} lisää ${k} dl. Kuinka paljon vettä kattilassa on nyt?`, g + 6 + k, `${g + 6} + ${k} = ${g + 6 + k}`], [`Pullossa on 1 l mehua. ${n.n} kaataa siitä lasiin ${k} dl. Kuinka paljon mehua pulloon jää?`, 10 - k, `1 l − ${k} dl = ${10 - k} dl`], [`Ämpärissä on ${g + 6} dl vettä. ${n.n} kaataa siitä kukille ${k} dl. Kuinka paljon vettä ämpäriin jää?`, g + 6 - k, `${g + 6} − ${k} = ${g + 6 - k}`], [`${n.n} sekoittaa ${k} dl mehutiivistettä ja ${g + 6} dl vettä. Kuinka paljon mehua tulee?`, g + 6 + k, `${k} + ${g + 6} = ${g + 6 + k}`], [`Yhteen pulloon mahtuu 5 dl vettä. ${n.n} täyttää ${g} pulloa. Kuinka paljon vettä ${n.n} tarvitsee?`, g * 5, `${g} · 5 = ${g * 5}`], [`Kukat saavat ${k} dl vettä joka päivä. Kuinka paljon vettä ne saavat ${g} päivässä?`, g * k, `${g} · ${k} = ${g * k}`], [`Kulhossa on 1 l lettutaikinaa. ${n.n} paistaa lettuja ja käyttää ${k} dl. Kuinka paljon taikinaa jää?`, 10 - k, `1 l − ${k} dl = ${10 - k} dl`], [`Termospullossa on ${g + 6} dl kaakaota. Lapset juovat siitä ${k} dl. Kuinka paljon kaakaota jää?`, g + 6 - k, `${g + 6} − ${k} = ${g + 6 - k}`]], v = page().v;
      const p3 = part('Lue, laske ja vastaa.', () => col(((A, B) => shuffle([K.yksi(A, 'pois'), K.yksi(B, 'lisaa')]))(S.filter((s) => /−/.test(s[s.length - 1])), S.filter((s) => !/−/.test(s[s.length - 1]))).map(([t, x, w], i) => card([lab(i), text(t, { w: 456 }), vast(x, 'dl', w)], { h: 72, st: 'padding:8px 10px;justify-content:space-between' })), 7));
      return { html: [p1, p2, p3] };
    }
    const z = (page().v - 1) % 5, k = [2, 3, 2, 3, 3][z], [mi, ja] = [[8, 4], [7, 3], [6, 3], [5, 2], [9, 5]][z], n = nimi(0), tot = mi * k, room = [2, 2, 1, 2, 3][z], ok = room * 10 >= tot, diff = Math.abs(room * 10 - tot);
    const num = { 2: 'kaksi', 3: 'kolme', 4: 'neljä' }[k];
    const p1 = part(`Lue lista. ${n.n} tekee ${num} pannukakkua.`, () => col([row([shows(taulu([['Yhteen pannukakkuun', 'määrä'], ['maitoa', `${mi} dl`], ['vehnäjauhoja', `${ja} dl`]], { w: 330, h: 42 }), { resepti: [mi, ja] }), pic('bakery/whisk', 96)], 40, 'padding:2px 8px'),
      card([lab(0), text('Kuinka paljon maitoa tarvitaan?', { w: 270 }), eq(`[${tot}] dl = [${Math.floor(tot / 10)}] l [${tot % 10}] dl`, { w: 46, fs: 20, why: `${k} · ${mi} = ${tot}` })], { h: 54 }),
      card([lab(1), text('Kuinka paljon jauhoja tarvitaan?', { w: 270 }), eq(`[${ja * k}] dl`, { plain: 1, w: 46, fs: 20, why: `${k} · ${ja} = ${ja * k}` })], { h: 54 }),
      card(col([row([lab(2), text(`Kotona on maitoa ${room} l. Riittääkö se?`, { w: 330 }), choice(['kyllä', 'ei'], ok ? 'kyllä' : 'ei', { w: 66, gap: 6, why: `${room} l ${ok ? (diff ? '>' : '=') : '<'} ${tot} dl` }), ]), row([text('Kuinka paljon maitoa jää yli tai puuttuu?', { w: 330 }), eq(`[${diff}] dl`, { plain: 1, w: 46, fs: 20, key: `ero ${diff} dl`, why: ok ? `${room} l − ${tot} dl = ${diff} dl` : `${tot} dl − ${room} l = ${diff} dl` })], 10, 'padding-left:34px')], 7))], 8));
    const q = [[1, 2, 'mehua', 'lasillista'], [2, 4, 'vettä', 'pullollista'], [2, 5, 'maitoa', 'pullollista'], [1, 5, 'kaakaota', 'termospullollista'], [3, 3, 'limonadia', 'lasillista']][z], L = q[0] * 10, g = q[1];
    const p2 = part('Laske ja piirrä ratkaisusi.', () => card([col([text(`Kuinka monta ${g} dl:n ${q[3]} saat ${q[0] === 1 ? '1 litrasta' : `${q[0]} litrasta`} ${q[2]}?`, { w: 330 }), vast(L / g, q[3].replace('termos', ''), `${L} : ${g} = ${L / g}`)], 10), `<div style="width:288px;height:92px;border:2px dashed #C9BBA4;border-radius:9px"></div>`], { st: 'padding:10px 12px;justify-content:space-between' }));
    const m = nimi(1), x = K.yksi([2, 3, 4, 5, 6], 'litrat'), yes = page().v % 2 === 0, y = yes ? x * 10 - ri(2, 5) : x * 10, p3 = part(`${m.n} sanoo: ”${x} l on enemmän kuin ${y} dl.” Onko se totta? Perustele.`, () => col([choice(['kyllä', 'ei'], yes ? 'kyllä' : 'ei', { w: 88, why: `${x} l ${yes ? '>' : '='} ${y} dl` }), lines(2, '', yes ? `kyllä: ${x} l on ${x * 10} dl, ja se on enemmän kuin ${y} dl` : `ei: yhdessä litrassa on 10 dl, joten ${x} l on täsmälleen ${y} dl`)], 6));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-850 */
/** the stops of the five copies (the last one = where the hobby of level 3 is); of each: from, at, to, of */
const LINJAT = [['Kirjasto', 'Terveysasema', 'Satama', 'Koulu', 'Uimahalli'], ['Rautatieasema', 'Kauppatori', 'Museo', 'Sairaala', 'Jäähalli'], ['Linja-autoasema', 'Posti', 'Puisto', 'Eläintarha', 'Urheilukenttä'], ['Kylätalo', 'Kyläkauppa', 'Mylly', 'Leirintäalue', 'Uimaranta'], ['Hotelli', 'Kirkko', 'Paloasema', 'Tenniskentät', 'Musiikkiopisto']];
const PG = {}, PL = {}, PI = {}, PN = {};
for (const [n, a, b, c, d] of [['Satama', 'satamasta', 'satamassa', 'satamaan', 'sataman'], ['Puisto', 'puistosta', 'puistossa', 'puistoon', 'puiston'], ['Eläintarha', 'eläintarhasta', 'eläintarhassa', 'eläintarhaan', 'eläintarhan'], ['Tenniskentät', 'tenniskentiltä', 'tenniskentillä', 'tenniskentille', 'tenniskenttien'],
  ...[['Kirjasto', 'kirjasto', 'a'], ['Terveysasema', 'terveysasema', 'a'], ['Koulu', 'koulu', 'a'], ['Uimahalli', 'uimahalli', 'a'], ['Rautatieasema', 'rautatieasema', 'a'], ['Kauppatori', 'kauppatori', 'a'], ['Museo', 'museo', 'a'], ['Sairaala', 'sairaala', 'a'], ['Jäähalli', 'jäähalli', 'a'], ['Linja-autoasema', 'linja-autoasema', 'a'], ['Posti', 'posti', 'a'], ['Urheilukenttä', 'urheilukentä', 'ä'], ['Kylätalo', 'kylätalo', 'a'], ['Kyläkauppa', 'kyläkaupa', 'a'], ['Mylly', 'mylly', 'ä'], ['Leirintäalue', 'leirintäaluee', 'a'], ['Uimaranta', 'uimaranna', 'a'], ['Hotelli', 'hotelli', 'a'], ['Kirkko', 'kirko', 'a'], ['Paloasema', 'paloasema', 'a'], ['Musiikkiopisto', 'musiikkiopisto', 'a']].map(([n, s, v]) => [n, `${s}lt${v}`, `${s}ll${v}`, `${s}lle`, `${s}n`])]) { PG[n] = a; PL[n] = b; PI[n] = c; PN[n] = d; }
/** a timetable: stops, first departures, minutes between the stops */
function aikataulu(k, n) { const st = shuffle(kopio(LINJAT)).slice(0, k), gap = Array.from({ length: k - 1 }, () => ri(4, 14)), at = [0]; gap.forEach((g) => at.push(at[at.length - 1] + g)); const h0 = ri(13, 15), m0 = ri(1, 7) * 5, step = pick([25, 35, 40, 50]), dep = Array.from({ length: n }, (_, i) => h0 * 60 + m0 + i * step); return { st, gap, at, dep, t: (s, d) => dep[d] + at[s] }; }
const tauluA = (T, o = {}) => mid(taulu([['Pysäkki', ...T.dep.map((_, d) => `Bussi ${d + 1}`)], ...T.st.map((s, i) => [s, ...T.dep.map((_, d) => ((o.hole || []).some((h) => h[0] === i && h[1] === d) ? klo(T.t(i, d), `klo ${kl(T.t(i, d - 1))} + ${T.dep[d] - T.dep[d - 1]} min = klo ${kl(T.t(i, d))}`, 78) : kl(T.t(i, d))))])], { side: 1, w: 640, h: o.h || 40, fact: { aikataulu: T.st.map((s, i) => [s, ...T.dep.map((_, d) => T.t(i, d))]) } }));
const bussi = {
  mode: 'bussi', title: 'Bussin aikataulu',
  how: {
    1: 'Lapsi etsii ensin pysäkin rivin ja kulkee sitten rivillä oikean bussin kohdalle. Sormi tai viivain auttaa pysymään rivillä.',
    2: 'Matka-aika lasketaan saman bussin sarakkeesta: lähtöajasta perilletuloon. Hypätkää tarvittaessa ensin tasatuntiin.',
    3: 'Lapsi miettii ensin, milloin pitää olla perillä, ja etsii siitä taaksepäin sopivan bussin. Vertaillaan yhdessä, miksi seuraava bussi ei enää käy.',
  },
  know: 'Aikataulu ja pysäkit on keksitty tätä sivua varten. Iltapäivän ajat merkitään 24 tunnin kellolla: kello 14.20 on 20 minuuttia yli kaksi iltapäivällä.',
  fn(level) {
    if (level === 1) {
      const T = aikataulu(5, 3), DS = shuffle([0, 1, 2, ri(0, 2)]), Q = many(4, (i) => { const s = [0, 2, 4, 3][i], d = DS[i]; return i === 3 && s < 4 ? [`Mihin aikaan bussi ${d + 1} on ${PL[T.st[s]]}?`, T.t(s, d), 'k', s, d] : [`Mihin aikaan bussi ${d + 1} ${s === 4 ? 'saapuu ' + PI[T.st[s]] : 'lähtee ' + PG[T.st[s]]}?`, T.t(s, d), 'k', s, d]; }, (x) => x[0]);
      const p1 = part('Lue aikataulu.', () => tauluA(T, { h: 42 }));
      const p2 = part('Etsi vastaus aikataulusta.', () => col(shuffle(Q).map(([t, m], i) => card([lab(i), text(t, { w: 430 }), row([text('Kello'), klo(m, `klo ${kl(m)} + 0 min = klo ${kl(m)}`)], 7)], { h: 48, st: 'padding:6px 10px' })), 6));
      const C = many(3, () => { const h = ri(13, 21), m = ri(1, 11) * 5; return h * 60 + m; }, (x) => Math.floor(x / 60));
      const p3 = part('Mitä kello on iltapäivällä tai illalla? Kirjoita kuten aikataulussa.', () => cols(C.map((m, i) => card(col([shows(row([lab(i), A.clock(Math.floor(m / 60) % 12 || 12, m % 60, 104)], 6), { kellot: [m % 720] }), klo(m, `klo ${kl(m - 720)} + 720 min = klo ${kl(m)}`)], 6, 'align-items:center;width:100%'), { st: 'padding:8px 6px' })), 3));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const T = aikataulu(5, 4), J = many(3, () => { const a = ri(0, 3), b = ri(a + 1, 4), d = ri(0, 3); return [a, b, d]; }, ([a, b, d]) => [T.at[b] - T.at[a] + 'x', 'p' + a + b, 'd' + d]);
      const p1 = part('Lue aikataulu.', () => tauluA(T, { h: 40 }));
      const p2 = part('Kuinka kauan matka kestää?', () => col(J.map(([a, b, d], i) => { const k = T.at[b] - T.at[a]; return card([lab(i), text(`Bussi ${d + 1}: ${PG[T.st[a]]} ${PI[T.st[b]]}`, { w: 390 }), min(k, `klo ${kl(T.t(a, d))} + ${k} min = klo ${kl(T.t(b, d))}`)], { h: 48, st: 'padding:6px 10px' }); }), 6));
      const s1 = ri(0, 2), d1 = ri(1, 3), w1 = ri(4, 14), t1 = T.t(s1, d1) - w1, s2 = (s1 + 1) % 4, d2 = d1 === 1 ? 2 : 1, w2 = ri(3, 12), n = nimi(0), m = nimi(1), t2 = T.t(s2, d2) + w2;
      const p3 = part('Lue, laske ja vastaa.', () => col([card(col([row([lab(0), text(`${n.n} on ${PN[T.st[s1]]} pysäkillä kello ${kl(t1)}. Mihin aikaan seuraava bussi lähtee ja kuinka kauan ${n.n} odottaa?`, { w: 600 })]), row([text('Bussi lähtee kello'), klo(T.t(s1, d1), `klo ${kl(t1)} + ${w1} min = klo ${kl(T.t(s1, d1))}`), `<span style="width:14px"></span>`, text('Odotusaika:'), min(w1, `klo ${kl(t1)} + ${w1} min = klo ${kl(T.t(s1, d1))}`)], 7, 'padding-left:32px')], 6)),
        card(col([row([lab(1), text(`${m.n} myöhästyi: hän tuli ${PN[T.st[s2]]} pysäkille vasta kello ${kl(t2)}. Kuinka monta minuuttia sitten bussi ${d2 + 1} lähti?`, { w: 600 })]), row([min(w2, `klo ${kl(T.t(s2, d2))} + ${w2} min = klo ${kl(t2)}`)], 7, 'padding-left:32px')], 6))], 7));
      return { html: [p1, p2, p3] };
    }
    // first departure, minutes between the buses, minutes between the stops, the right bus, the hobby starts, the walk, the missing times
    const [alku, vali, gap, ds, dl, walk, holes] = kopio([
      [920, 25, [11, 10, 8, 5], 1, 984, 5, [[1, 2], [4, 2], [4, 3]]], [795, 35, [11, 5, 5, 7], 2, 900, 5, [[1, 2], [3, 2], [2, 3]]], [850, 30, [9, 14, 12, 5], 1, 930, 10, [[2, 2], [3, 2], [2, 3]]],
      [815, 25, [9, 5, 8, 9], 0, 850, 10, [[1, 2], [3, 2], [4, 3]]], [785, 50, [10, 7, 7, 9], 2, 925, 5, [[2, 2], [4, 2], [3, 3]]],
    ]), linja = kopio(LINJAT), T = { st: [...shuffle(linja.slice(0, 4)), linja[4]], at: gap.reduce((a, g) => [...a, a[a.length - 1] + g], [0]), dep: [0, 1, 2, 3].map((i) => alku + i * vali) }; T.t = (s, d) => T.dep[d] + T.at[s];
    const p1 = part('Joka bussi kulkee yhtä nopeasti. Täydennä puuttuvat ajat.', () => tauluA(T, { h: 42, hole: holes }));
    const n = nimi(0), goal = T.t(4, ds), tr = T.at[4] - T.at[0];
    const p2 = part('Suunnittele matka.', () => card(col([text(`${n.g} harrastus alkaa ${PL[T.st[4]]} kello ${kl(dl)}. ${n.n} lähtee ${PG[T.st[0]]}. Millä bussilla hänen pitää viimeistään mennä?`, { w: 640 }),
      row([text('Bussi'), eq(`[${ds + 1}]`, { plain: 1, w: 50, key: `bussi ${ds + 1}`, why: `${ds} + 1 = ${ds + 1}` }), text('Se lähtee kello'), klo(T.t(0, ds), `klo ${kl(T.t(0, ds))} + ${tr} min = klo ${kl(goal)}`)], 8),
      row([text(`Kävely pysäkille kestää ${walk} minuuttia. ${n.n} lähtee kotoa viimeistään kello`, { w: 470 }), klo(T.t(0, ds) - walk, `klo ${kl(T.t(0, ds) - walk)} + ${walk} min = klo ${kl(T.t(0, ds))}`)], 8)], 8)));
    const p3 = part('Miksi seuraava bussi ei käy? Selitä.', () => lines(2, '', `bussi ${ds + 2} on perillä vasta kello ${kl(T.t(4, ds + 1))}, ja harrastus alkaa kello ${kl(dl)}`));
    const H = kopio([[[855, 'varttia yli kaksi iltapäivällä'], [1185, 'varttia vaille kahdeksan illalla']], [[1170, 'puoli kahdeksan illalla'], [990, 'puoli viisi iltapäivällä']], [[945, 'varttia vaille neljä iltapäivällä'], [1095, 'varttia yli kuusi illalla']], [[1215, 'varttia yli kahdeksan illalla'], [810, 'puoli kaksi iltapäivällä']], [[1125, 'varttia vaille seitsemän illalla'], [870, 'puoli kolme iltapäivällä']]]);
    const p4 = part('Kirjoita aika numeroin.', () => cols(H.map(([m, t], i) => card([lab(i), text(t, { w: 212, fs: 17 }), klo(m, `klo ${kl(m)} + 0 min = klo ${kl(m)}`, 70)], { h: 50, st: 'padding:6px 8px;gap:6px' }).replace('data-m2-plain', `${K.fact({ sanoin: t, on: m })} data-m2-plain`)), 2));
    return { html: [p1, p2, p3, p4] };
  },
};
module.exports = { PAGES: { 'G2-633': kesto, 'G2-637': metriT, 'G2-632': kilo, 'G2-147': litra, 'G3-850': bussi }, kl, mittaus };
