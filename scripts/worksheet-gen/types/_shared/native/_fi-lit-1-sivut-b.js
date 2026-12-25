/**
 * _fi-lit-1-sivut-b.js: Finnish 1. luokka pages on sounds and single words in winter and spring (Batch fi-lit-1, 2026-12-24): long and
 * short sounds, two vowels in one syllable, nk and ng, words read at a glance, the seam between vowels, dictation, B F G and the
 * letters of foreign names, b d p. Banks: data/literacy/fi-lit-1-aanteet.js.
 */
'use strict';
const D = require('./_fi-lit-1-osat.js'), S = require('./_fi-lit-1-sivut-a.js');
const { X, P, W, T, esc, H2, pc, rowCard, wpick, ppick, rinki, mix, arrow, start } = D;
const { sanelu, virkesanelu, jaljenna, kuuntele } = S;
const A = require('../../../data/literacy/fi-lit-1-aanteet.js');
const TV = X.TV, third = (W - 16) / 3;
/** the copies share a list in its own order: copy v takes the next n, so nothing stands in two copies */
const kpl = (l, v, n) => X.rot(l, (v - 1) * n).slice(0, n);
/** the next copy starts where this one ends, so an entry comes back as late as it can; k = the step when that would give the same set twice */
const step = (l, v, n, k, salt) => X.rot(X.deal(l, 99, 1, salt), (v - 1) * ([1, 2, 3, 4].some((j) => (n * j) % l.length === 0) ? k : n)).slice(0, n);
const rings = (n, s = 30) => Array.from({ length: n }, () => rinki(s)).join('');
const sanat = (s) => s.replace(/[.,!?]/g, '').split(' ');
const TUPLA = /([bdfgklmnprst])\1/;
/** a sentence as a row of word cells: circle the words that fit */
const virkeEtsi = (s, f, o = {}) => X.card(X.row(X.multi(sanat(s).map((w) => ({ text: w, right: f(w) })), { h: 40, minW: 38, fs: o.fs || 21, pad: 9, gap: 9, justify: 'center', wrap: false, calc: o.calc }) + X.t(s.slice(-1), 22, { read: false }), 6), o.w || W, o.h || 56, 'justify-content:center;');
const oma = (key, title, n = 1, h = 56) => { X.pushKey(`${X.page().sec + 1}a`, key); return X.sec(title, () => X.lines(n, { h }), { gap: 4 }); };

/* ================================================================ G1-806 two of the same consonant */
const ok11 = (w) => TV.osaa(w, 11), YKSI = ['kala', 'kana', 'muna', 'juna', 'talo', 'sika', 'mato', 'vene', 'käsi', 'lasi', 'kynä', 'nenä', 'pesä', 'käpy', 'pipo', 'hame'].filter((w) => P[w] && !P[w].x);
const tupla = (w) => TUPLA.exec(w)[0], KVAARA = (w) => (TUPLA.test(w) ? w.replace(TUPLA, '$1') : w.replace(/^(.*?[aeiouyäö])([kpstlmnr])(?=[aeiouyäö])/, '$1$2$2'));
function kaksi({ level, v }, rng) {
  let h = ''; const K = A.KAKSOIS.filter((w) => P[w] && !P[w].x && ok11(w)), L2 = K.filter((w) => TV.tavut(w).length === 2 && w.length <= 6), pool = X.rot(X.deal(L2, 99, 1, 'kk'), (v - 1) * 6);
  X.note('Kun sanassa on kaksi samaa konsonanttia, ääni pysähtyy tai jatkuu hetken: kuk-ka, pal-lo. Toinen kirjain kuuluu edelliseen tavuun ja toinen seuraavaan. Taputtakaa tavut, niin pitkä äänne kuuluu.');
  if (level === 1) {
    const it = pool.slice(0, 6); X.names(it); h += X.sec('Sano sana ja lue se. Väritä kaksi samaa kirjainta.', () => X.grid(it.map((w) => X.card(X.col(pc(w, 88) + X.open(`${tupla(w)} (${w})`, X.t(w, 36, { style: 'letter-spacing:4px;color:#8A857C' }), 'tupla:' + w), 6, 'align-items:center'), third, 154, 'justify-content:center;')), 3, 8));
    h += X.sec('Lue sanat vielä kerran. Taputa tavut.', () => X.cream(mix(rng, it).map((w) => X.t(X.tav(w), 21)).join(''), W, 48, 'justify-content:space-around;padding:0 8px;')); h += X.sec('Kirjoita sana ensin mallin päälle ja sitten itse.', () => it.slice(0, 2).map((w) => X.letterLane(w, { h: 58, plain: true })).join(''), { gap: 4 });
  } else if (level === 2) {
    const two = pool.slice(0, 4), one = X.rot(X.deal(YKSI.filter((w) => !['kana', 'mato'].includes(w)), 99, 1, 'y1'), (v - 1) * 2).slice(0, 2), it = X.unpat(rng, two.concat(one), (w) => one.includes(w)), pos = X.positions(rng, 6, 2); X.names(it);
    h += X.sec('Kumpi on oikein? Ympyröi sana ja kirjoita se.', () => X.grid(it.map((w, i) => X.card(X.col(X.row(pc(w, 68) + wpick(rng, w, [KVAARA(w)], pos[i], { fs: 22, h: 42, minW: 84, pad: 8, gap: 10, read: false, calc: 'pituus:' + w }), 14) + X.lines(1, { w: H2 - 26, h: 54, write: w }), 5), H2, 148, 'justify-content:center;padding:0 12px;')), 2, 8));
    const s = X.nth(A.KVIRKE, v); h += X.sec('Lue virke. Ympyröi sanat, joissa on kaksi samaa konsonanttia.', () => virkeEtsi(s, (w) => TUPLA.test(w), { calc: 'tuplat' })); X.note(`Sanoissa ${one.join(' ja ')} on vain yksi konsonantti samassa kohdassa. Joskus väärä vaihtoehto on toinen oikea sana; kuva näyttää, kumpaa tarkoitetaan.`);
  } else {
    const long = X.rot(X.deal(YKSI, 99, 1, 'y3'), (v - 1) * 3 + 4).slice(0, 2), it = X.unpat(rng, pool.slice(4, 10).concat(long), (w) => long.includes(w)); X.names(it);
    h += X.sec('Kirjoita sana: yksi kirjain joka ruutuun.', () => X.grid(it.map((w) => X.card(X.row(pc(w, 60) + X.sounds([...w], [], { h: 44, w: w.length > 5 ? 34 : 39, even: true, calc: 'kirjaimet:' + w }), 14), H2, 78, 'padding:0 12px;')), 2, 7)); X.note('Ruutujen määrä auttaa. Kysy: kuuletko lyhyen vai pitkän äänteen?');
    h += X.sec('Missä kahdessa sanassa ei ole kahta samaa konsonanttia? Kirjoita ne.', () => { X.pushKey(`${X.page().sec}a`, long.join(', ')); return X.row(X.lines(1, { w: H2, h: 56 }) + X.lines(1, { w: H2, h: 56 }), 10); });
    h += virkesanelu('Kuuntele virke ja kirjoita se.', X.rot(A.KVIRKE, v + 2).slice(0, 2), 56);
  }
  return h;
}

/* ================================================================ G1-005 tuli, tuuli, tulli */
const JANA = (long, s = 1) => `<svg width="${long ? 74 : 34}" height="22" viewBox="0 0 ${long ? 74 : 34} 22"><rect x="2" y="5" width="${long ? 70 : 30}" height="12" rx="6" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2"/></svg>`;
function kesto({ level, v }, rng) {
  let h = ''; const PA = A.PARIT, pics = PA.flatMap((p) => [0, 1].filter((k) => P[p[k]]).map((k) => [p[k], p[1 - k], k, p]));
  /** six pictures of six pairs: two or three of the words are the short one, so that «the longer word» never wins */
  const kuusi = (salt, more = 0) => { const sh = X.vuoro(pics.filter((x) => x[2] === 0), 2 + (v + more) % 2, v, salt + 's'), lo = X.vuoro(pics.filter((x) => x[2] === 1), 9, v, salt).filter((x) => !sh.some((y) => y[3] === x[3])), l5 = X.rot(X.deal(lo, 99, 1, salt), (v - 1) * 2 + more); return X.unpat(rng, sh.concat(l5.slice(0, 6 - sh.length)), (x) => x[2] === 1); };
  X.note('Suomessa äänteen pituus muuttaa sanan: tuli, tuuli, tulli. Pitkä äänne kirjoitetaan aina kahdella kirjaimella. Venyttäkää pitkää äännettä käsillä: lyhyt = yksi taputus, pitkä = kädet erilleen.');
  if (level === 1) {
    const six = kuusi('p1'), pos = X.positions(rng, 6, 2); X.names(six.map((x) => x[0]));
    h += X.sec('Sano kuvan nimi. Kumpi sana sopii siihen? Ympyröi.', () => X.grid(six.map((x, i) => X.card(X.row(pc(x[0], 78) + wpick(rng, x[0], [x[1]], pos[i], { fs: 23, h: 42, minW: 82, pad: 8, gap: 10, calc: 'kesto:' + x[0] }), 16), H2, 98, 'padding:0 14px;')), 2, 8));
    const l = step(PA, v, 6, 2, 'p1c'), pp = X.positions(rng, 6, 2), said = l.map((p, i) => p[pp[i]]); X.readAloud('Sano sanat', X.rows(said, ' · ')); X.names(['lyhyt viiva = lyhyt äänne', 'pitkä viiva = pitkä äänne']);
    h += X.sec('Kuuntele sana. Onko siinä pitkä äänne? Ympyröi lyhyt tai pitkä viiva.', () => X.grid(said.map((w, i) => X.card(X.row(X.num(i) + X.pick([{ html: JANA(false), text: 'lyhyt' }, { html: JANA(true), text: 'pitkä' }], pp[i], { h: 40, minW: 60, pad: 8, gap: 10, calc: 'pitkä:' + w }), 10), third, 58, 'padding:0 10px;')), 3, 7));
    h += X.sec('Lue sanaparit ääneen.', () => X.grid(l.slice(0, 4).map((p) => X.cream(X.row(X.t(p[0], 24) + X.small('–') + X.t(p[1], 24), 12), H2, 46, 'justify-content:center;')), 2, 7));
  } else if (level === 2) {
    const eight = kuusi('p2', 1), pos = X.positions(rng, eight.length, 2); X.names(eight.map((x) => x[0]));
    h += X.sec('Kumpi sana sopii kuvaan? Ympyröi ja kirjoita se.', () => X.grid(eight.map((x, i) => X.card(X.row(pc(x[0], 72) + X.col(wpick(rng, x[0], [x[1]], pos[i], { fs: 21, h: 36, minW: 78, pad: 7, gap: 8, calc: 'kesto:' + x[0] }) + X.lines(1, { w: 186, h: 46, write: x[0] }), 4), 14), H2, 104, 'padding:0 12px;')), 2, 7));
    const l = step(PA.filter((p) => !eight.some((x) => x[3] === p)), v, 4, 1, 'p2c'), pp = X.positions(rng, l.length, 2), k = l.length; X.readAloud('Lue vihje', X.rows(l.map((p, i) => p[2 + pp[i]])));
    h += X.sec('Kuuntele vihje. Mikä sana se on? Ympyröi.', () => X.grid(l.map((p, i) => X.card(X.row(X.num(i) + X.pick([p[0], p[1]], pp[i], { fs: 21, h: 38, minW: 92, pad: 8, gap: 10, calc: 'vihje:' + p[2 + pp[i]] }), 14), H2, 56, 'padding:0 14px;')), 2, 7));
    h += X.sec('Kirjoita sanapari.', () => X.row([X.nth(PA, v)[0], X.nth(PA, v)[1]].map((w) => X.word1(w, { w: H2, h: 58 })).join(''), 10));
  } else {
    const TU = X.nth(A.TULI, v), tu = mix(rng, TU); X.readAloud('Lue vihjeet (tehtävä 1)', X.rows(tu.map((x) => x[1]))); h += X.sec(`Kuuntele vihje. Kirjoita ${TU[0][0]}, ${TU[1][0]} tai ${TU[2][0]}.`, () => X.row(tu.map((x, i) => X.card(X.row(X.num(i) + X.open(x[0], X.lines(1, { w: third - 60, h: 52, write: x[0] }), 'tuli:' + x[1]), 8), third, 66, 'padding:0 10px;')).join(''), 8));
    const l = step(PA.filter((p) => p[0] !== 'tuli'), v, 6, 2, 'p3'), pp = X.positions(rng, 6, 2); const js = X.table(6, 2, 9)[(v - 1) % 5]; X.readAloud('Lue sanapari ja vihje (tehtävä 2)', X.rows(l.map((p, i) => `${p[js[i]]} vai ${p[1 - js[i]]}? ${p[2 + pp[i]]}`))); X.note('Tehtävässä 2 sano sanaparin molemmat sanat selvästi: vastaus on aina toinen niistä.');
    h += X.sec('Kuuntele sanapari ja vihje. Kirjoita sana, johon vihje sopii.', () => X.grid(l.map((p, i) => X.card(X.row(X.num(i) + X.open(p[pp[i]], X.lines(1, { w: H2 - 62, h: 54, write: p[pp[i]] }), 'vihje:' + p[2 + pp[i]]), 10), H2, 66, 'padding:0 12px;')), 2, 7));
    const s = X.nth(X.rot(PA, 3), v), lo = X.nth(A.LOPPU, v); X.pushKey('3a', `esimerkiksi: ${lo[0]} ${lo[1]}.`); X.pushKey('4a', 'oppilaan oma virke'); h += X.sec('Lue alku ja jatka virke loppuun.', () => start(lo[0], { h: 58 }) + X.lines(1, { h: 58 }), { gap: 4 });
    h += X.sec('Valitse sanapari ja kirjoita molemmista sanoista virke.', () => X.cream(X.row([s, X.nth(X.rot(PA, 7), v)].map((p) => X.t(`${p[0]} – ${p[1]}`, 22)).join(''), 50), W, 44, 'justify-content:center;') + X.lines(2, { h: 56 }), { gap: 5 });
  }
  return h;
}

/* ================================================================ G1-702 two vowels in one syllable */
const DW = Object.entries(A.DIFT).flatMap(([d, l]) => l.filter((w) => P[w] && !P[w].x && ok11(w) && w.indexOf(d) >= 0 && w !== 'avain').map((w) => [w, d])), NEAR = { ai: ['oi', 'au'], oi: ['ai', 'uo'], au: ['ai', 'uo'], uo: ['oi', 'au'], 'yö': ['ie', 'uo'], ie: ['ai', 'yö'] };
function vokaalipari({ level, v }, rng) {
  let h = ''; const pool = (salt, n, k) => { const l = [], seen = {}; for (const x of X.rot(X.deal(DW, 99, 1, salt), (v - 1) * k)) if ((seen[x[1]] = (seen[x[1]] || 0) + 1) <= (n > 6 ? 3 : 2)) l.push(x); return l.slice(0, n); };
  X.note('Kaksi eri vokaalia voi kuulua samaan tavuun: mai-to, tuo-li, pyö-rä. Sano tavu yhteen liukuen. Muita tällaisia pareja ovat esimerkiksi ei, ui, äi, öy ja eu.');
  if (level === 1) {
    const it = pool('d1', 6, 4), pos = X.positions(rng, 6, 3); X.names(it.map((x) => x[0])); h += X.sec('Sano sana. Mitkä kaksi vokaalia kuulet? Ympyröi.', () => X.grid(it.map(([w, d], i) => X.card(X.row(pc(w, 70) + wpick(rng, d, NEAR[d], pos[i], { fs: 23, h: 42, minW: 62, pad: 6, gap: 9, calc: 'dift:' + w }), 14), H2, 88, 'padding:0 14px;')), 2, 8));
    h += X.sec('Lue tavut. Liu’uta vokaalit yhteen.', () => X.grid(X.rot(['mai', 'tuo', 'pyö', 'koi', 'sie', 'rau', 'lai', 'suo', 'tie', 'syö', 'noi', 'hau'], v * 3).slice(0, 8).map((t) => X.cream(X.t(t, 26), (W - 24) / 4, 46, 'justify-content:center;')), 4, 7)); h += X.sec('Kirjoita sana ensin mallin päälle ja sitten itse.', () => it.slice(0, 2).map((x) => X.letterLane(x[0], { h: 58, plain: true })).join(''), { gap: 4 });
  } else if (level === 2) {
    const it = X.nth(A.DIFT2, v).map((w) => [w, Object.keys(A.DIFT).find((d) => w.includes(d))]); X.names(it.map((x) => x[0])); h += X.sec('Mitkä kaksi vokaalia puuttuvat? Kirjoita ne.', () => X.grid(it.map(([w, d]) => { const k = w.indexOf(d); return X.card(X.row(pc(w, 60) + X.sounds([...w], [...w].map((_, i) => i).filter((i) => i !== k && i !== k + 1), { h: 42, w: w.length > 5 ? 31 : 38, calc: 'dift:' + w, keyText: `${d} (${w})` }), 14), H2, 76, 'padding:0 12px;'); }), 2, 7));
    const l = X.unpat(rng, step(DW.map((x) => x[0]).filter((w) => !it.some((x) => x[0] === w)), v, 2, 1, 'd2b').concat(step(['kala', 'muna', 'vene', 'talo', 'kuu', 'puu'], v, 2, 1, 'd2c')), (w) => !/^(kala|muna|vene|talo|kuu|puu)$/.test(w)).concat(X.rot(['suo', 'tie', 'työ'], v).slice(0, 1)); h += X.sec('Ympyröi sanat, joissa on kaksi eri vokaalia vierekkäin.', () => X.multi(l.map((w) => ({ text: w, right: !/^(kala|muna|vene|talo|kuu|puu)$/.test(w) })), { h: 44, minW: 100, fs: 22, pad: 8, wrap: false, calc: 'eri vokaalit', style: `width:${W}px` })); X.note('Sanoissa kuu ja puu on kaksi samaa vokaalia, ei kahta eri vokaalia.');
    h += sanelu('Kuuntele ja kirjoita.', X.rot(['suo', 'laulu', 'tie', 'syö', 'poika', 'tuo', 'maito', 'pieni', 'työ', 'auto'], (v - 1) * 3).slice(0, 4), { h: 52 });
  } else {
    const it = X.nth(A.DIFT3, v), pos = X.positions(rng, 6, 2); X.names(it.map((x) => x[0])); h += X.sec('Kumpi on oikein? Ympyröi ja kirjoita sana.', () => X.grid(it.map(([w, x], i) => X.card(X.col(X.row(pc(w, 60) + wpick(rng, w, [x], pos[i], { fs: 21, h: 40, minW: 84, pad: 8, gap: 10, read: false, calc: 'dift:' + w }), 14) + X.lines(1, { w: H2 - 26, h: 50, write: w }), 4), H2, 132, 'justify-content:center;padding:0 12px;')), 2, 7));
    h += virkesanelu('Kuuntele virke ja kirjoita se.', X.rot(A.DIFTV, (v - 1) * 2).slice(0, 2), 54); h += oma('oppilaan omat sanat, esimerkiksi suo, yö, laiva', 'Kirjoita kolme omaa sanaa, joissa on kaksi eri vokaalia vierekkäin.', 1, 54);
  }
  return h;
}

/* ================================================================ G1-166 nk and ng */
function ang({ level, v }, rng) {
  let h = ''; const Q = A.NKNG, L = (w) => A.NKVIHJE[w] || '';
  X.note('Äng-äänteellä ei ole omaa kirjainta. Sanassa kenkä kirjoitetaan nk, sanassa kengät ng. Sanassa kengät äng-äänne on pitkä: pitäkää sitä hetki. Sano äänne, älä kirjainten nimiä.');
  if (level === 1) {
    const it = [['kenkä', 'kengät'], ['sänky', 'sängyt']].flatMap((q) => [[q[0], q[1], 1], [q[1], q[0], 2]]), r = X.unpat(rng, it, (x) => x[2] === 1), pos = X.positions(rng, 4, 2), tw = (v % 2) ? r : X.rot(r, 1); X.names(['kenkä', 'kengät', 'sänky', 'sängyt']);
    h += X.sec('Montako niitä on? Ympyröi sana, joka sopii kuvaan.', () => X.grid(tw.map((x, i) => { const b = x[2] === 1 ? x[0] : x[1]; return X.card(X.col(X.row(Array.from({ length: x[2] }, () => pc(b, 76)).join(''), 10, 'justify-content:center') + wpick(rng, x[0], [x[1]], pos[i], { fs: 22, h: 40, minW: 96, pad: 8, gap: 12, calc: 'montako:' + x[0] }), 8, 'align-items:center;width:100%'), H2, 142, 'justify-content:center;'); }), 2, 8));
    const w = X.unpat(rng, step(['kenkä', 'sänky', 'lanka', 'onki', 'hanki', 'kengät'], v, 3, 1, 'a1').concat(step(['kana', 'sana', 'nenä', 'lintu', 'kesä', 'muna'], v, 3, 1, 'a2')), (x) => /n[kg]/.test(x)); X.readAloud('Sano sanat', X.rows(w, ' · ')); h += X.sec('Kuuntele sana. Kuuluuko siinä äng-äänne niin kuin sanassa kenkä?', () => X.grid(w.map((x, i) => X.card(X.row(X.num(i) + D.kylla(/n[kg]/.test(x), { calc: 'ang:' + x }), 14), third, 54, 'padding:0 12px;')), 3, 7));
    h += X.sec('Kirjoita ensin mallin päälle ja sitten itse.', () => X.row(['nk', 'ng'].map((s) => X.letterLane(s, { h: 58, w: H2, plain: true })).join(''), 10) + X.letterLane(X.nth(['kenkä', 'kengät', 'sänky', 'sängyt', 'lanka'], v), { h: 58, plain: true }), { gap: 5 });
  } else if (level === 2) {
    const it = step(Q, v, 4, 2, 'b1'); h += X.sec('Yksi vai monta? Kirjoita nk tai ng.', () => it.map((q, i) => { const c = (w) => { const k = w.search(/n[kg]/); return X.sounds([...w], [...w].map((_, j) => j).filter((j) => j !== k && j !== k + 1), { h: 42, w: 36, calc: 'nkng:' + w, keyText: `${w.slice(k, k + 2)} (${w})` }); }; return rowCard(i, X.small('yksi') + c(q[0]) + `<span data-dk-box style="flex:1"></span>` + X.small('monta') + c(q[1]), 54); }).join(''), { gap: 6 });
    X.readAloud('Sanat tehtävässä 1', it.map((q) => q.join(' – ')).join(', ')); const l = step(Q.filter((q) => !it.includes(q)).concat(it.slice(0, 1)), v, 4, 1, 'b2'), said = l.map((q, i) => q[(v + i) % 2]); h += kuuntele(rng, 'Kuuntele. Kumman sanan kuulet? Ympyröi.', said, said, l.map((q, i) => [q[1 - (v + i) % 2]]), { minW: 100 });
    h += X.sec('Lue virke ja jäljennä se.', () => jaljenna([X.nth(A.NKVIRKE, v)], 56), { gap: 4 }); h += X.sec('Piirrä kaksi kenkää. Kirjoita alle sana.', () => D.X.drawRow([''], 90) + X.lines(1, { h: 54, write: 'kengät' }), { gap: 5 }); X.pushKey(`${X.page().sec}a`, 'kengät');
  } else {
    const it = step(Q, v, 5, 2, 'c1'); X.readAloud('Vihjeet tehtävään 1', X.rows(it.map((q) => L(q[0])))); h += X.sec('Kuuntele vihje ja kirjoita nk-sana. Kirjoita sitten, kun niitä on monta.', () => X.row(`<div style="width:26px"></div><div style="width:${(W - 70) / 2}px;text-align:center">${X.small('yksi')}</div><div style="width:${(W - 70) / 2}px;text-align:center">${X.small('monta')}</div>`, 6) + it.map((q, i) => X.row(X.num(i) + X.open(q[0], X.lines(1, { w: (W - 70) / 2, h: 52, write: q[0] }), 'vihje:' + L(q[0])) + X.open(q[1], X.lines(1, { w: (W - 70) / 2, h: 52, write: q[1] }), 'monta:' + q[0]), 12)).join(''), { gap: 4 });
    h += virkesanelu('Kuuntele virke ja kirjoita se.', X.rot(A.NKVIRKE, (v - 1) * 2 + 1).slice(0, 2), 56); h += oma('oppilaan oma virke', 'Kirjoita oma virke, jossa on sana kenkä tai kengät.', 1, 56);
  }
  return h;
}

/* ================================================================ G1-967 words at a glance */
function valahdys({ level, v }, rng) {
  let h = ''; const V = A.VALAHDYS.filter((w) => TV.osaa(w, 13)), big = Object.keys(A.VMUU), w8 = X.rot(X.deal(big, 99, 1, 'vs'), (v - 1) * 5), taulu = (l, cols, fs) => X.grid(l.map((w) => X.cream(X.t(w, fs), (W - (cols - 1) * 7) / cols, fs + 20, 'justify-content:center;')), cols, 7);
  const rivi = (w, i, n) => { const hits = 2 + ((v + i) % 3), cells = X.unpat(rng, Array.from({ length: hits }, () => ({ text: w, right: true })).concat(Array.from({ length: n - hits }, (_, q) => ({ text: A.VMUU[w][(q + v) % A.VMUU[w].length], right: false }))), (c) => c.right); return X.row(X.num(i) + `<div style="width:76px">${X.t(w, 22, { style: `color:${T.teal}` })}</div>` + X.multi(cells, { h: 38, minW: 82, fs: 20, pad: 4, gap: 8, wrap: false, read: false, calc: 'etsi:' + w, keyText: `${hits} kertaa ${w}` }), 8); };
  if (level === 1) {
    h += X.sec('Lue sanat. Osoita jokaista sanaa.', () => taulu(w8.slice(0, 8), 4, 26)); h += X.sec('Etsi sama sana riviltä. Ympyröi se joka kerta.', () => w8.slice(0, 5).map((w, i) => rivi(w, i, 6)).join(''), { gap: 6 }); h += X.sec('Kirjoita sana ensin mallin päälle ja sitten itse.', () => X.grid(w8.slice(0, 4).map((w) => X.letterLane(w, { h: 58, w: H2, plain: true })), 2, 4));
  } else if (level === 2) {
    const l = w8.slice(0, 8); h += X.sec('Lue sanat kolme kertaa. Väritä ympyrä joka kerrasta.', () => taulu(l.concat(X.rot(l.slice().reverse(), 3)), 4, 21) + X.row(rings(3), 18, 'justify-content:center'), { gap: 8 });
    const g = kpl(A.VAUKKO, v, 5), pos = X.positions(rng, 5, 3); h += X.sec('Mikä sana puuttuu? Ympyröi se.', () => g.map(([s, r, x], i) => rowCard(i, `<div style="width:318px">${X.p(s.replace('_', '____'), 318, 19, { lh: 23 })}</div>` + wpick(rng, r, x, pos[i], { fs: 19, minW: 74, calc: 'aukko:' + s }), 50)).join(''), { gap: 6 });
    h += X.sec('Jäljennä sanat.', () => X.grid(w8.slice(0, 2).map((w) => X.word1(w, { h: 52, w: H2 })), 2, 4));
  } else {
    h += X.sec('Lue sanat ääneen parille. Vaihtakaa sitten vuoroa.', () => taulu(mix(rng, V).slice(0, 20), 5, 19)); const g = kpl(A.VVIRKE, v, 4); h += X.sec('Lue virke. Ympyröi sanat, jotka löydät tehtävästä 1.', () => g.map((s, i) => rowCard(i, X.multi(sanat(s).map((w) => ({ text: w, right: V.includes(w.toLowerCase()) })), { h: 38, minW: 36, fs: 20, pad: 9, gap: 8, wrap: false, justify: 'flex-start', calc: 'valahdys' }) + X.t(s.slice(-1), 22, { read: false }), 50)).join(''), { gap: 6 });
    h += X.sec('Katso sanaa. Peitä se ja kirjoita.', () => X.grid(w8.slice(2, 6).map((w) => X.card(X.row(`<div style="width:76px">${X.t(w, 22)}</div>` + X.lines(1, { w: H2 - 112, h: 50 }), 12), H2, 56, 'padding:0 12px;')), 2, 6)); h += oma('oppilaan oma virke', 'Kirjoita virke, jossa on ainakin kaksi näistä sanoista.', 1, 54);
  }
  X.note('Nämä sanat tulevat vastaan melkein joka tekstissä. Tavoite on tunnistaa ne heti. Aikaa ei oteta: lukekaa samat sanat mieluummin vähän joka päivä.');
  return h;
}

/* ================================================================ G1-008 the seam between two vowels */
function raja({ level, v }, rng) {
  let h = ''; const SA = A.RAJA.sauma, YK = A.RAJA.yksi, n = (w) => TV.tavut(w).length; X.note('Kaksi eri vokaalia on samassa tavussa, jos ne sanotaan yhteen (tie, koi-ra). Muuten niiden väliin tulee tavuraja (lu-ke-a, ko-e). Sana koe on kaksi tavua, sana koira samoin. Lähde: Kielitoimiston ohjepankki, tavutus.');
  if (level === 1) {
    const pics = ['lapio', 'nuotio', 'piano', 'koala', 'naamio'], ot = ['koira', 'maito', 'laiva', 'pyörä', 'tuoli', 'leipä', 'sauna', 'pöytä'].filter((w) => P[w]), it = X.unpat(rng, step(pics, v, 3, 2, 'r1').concat(step(ot, v, 3, 2, 'r1b')), (w) => pics.includes(w)); X.names(it);
    h += X.sec('Taputa sanan tavut. Väritä yksi pallo joka tavusta.', () => X.grid(it.map((w) => X.card(X.col(pc(w, 72) + X.t(TV.viivat(w), 25) + X.open(`${n(w)} (${TV.viivat(w)})`, X.row(rings(4, 24), 8), 'tavuja:' + w), 7, 'align-items:center'), third, 158, 'justify-content:center;')), 3, 8));
    const two = step(SA.filter((w) => n(w) === 3 && !it.includes(w)), v, 3, 3, 'r1c'); h += X.sec('Lue sana. Väritä tavut kahdella värillä vuorotellen.', () => X.row(two.map((w) => X.card(X.open(TV.viivat(w), X.row(TV.tavut(w).map((t) => `<span class="no-cell" data-dk-box style="min-width:46px;height:46px;padding:0 6px;font-size:25px"><span data-no-read="1">${esc(t)}</span></span>`).join(''), 4), 'tavut:' + w), third, 66, 'justify-content:center;')).join(''), 8)); h += X.sec('Jäljennä sanat. Sano tavut, kun kirjoitat.', () => jaljenna(two.slice(0, 2), 56), { gap: 4 });
  } else if (level === 2) {
    const it = X.unpat(rng, step(SA, v, 5, 4, 'r2').concat(step(YK.filter((w) => w.length > 3), v, 3, 2, 'r2b')), (w) => SA.includes(w)); h += X.sec('Vedä sanoihin tavuviivat. Montako tavua sanassa on: 2 vai 3?', () => X.grid(it.map((w, i) => X.card(X.row(`<div style="width:172px">${X.open(TV.viivat(w), X.t(w, 28, { style: 'letter-spacing:6px' }), 'viivat:' + w)}</div>` + X.pick(['2', '3'], n(w) - 2, { fs: 20, h: 38, minW: 46, pad: 4, calc: 'tavuja:' + w }), 12), H2, 64, 'padding:0 14px;')), 2, 7));
    const l = step(SA.filter((w) => !it.includes(w)), v, 4, 3, 'r2c'); h += X.sec('Yhdistä tavut ja kirjoita sana.', () => X.grid(l.map((w) => X.card(X.row(`<div style="width:120px">${X.t(TV.viivat(w), 22)}</div>` + X.open(w, X.lines(1, { w: H2 - 156, h: 50, write: w }), 'yhdista:' + w), 10), H2, 60, 'padding:0 12px;')), 2, 6)); h += X.sec('Lue virke ja jäljennä se.', () => jaljenna([X.nth(A.RAJAV, v)], 56) + X.lines(1, { h: 56 }), { gap: 4 });
  } else {
    const it = X.unpat(rng, step(SA, v, 6, 5, 'r3').concat(step(YK, v, 4, 3, 'r3b')), (w) => SA.includes(w)); h += X.sec('Vedä kaikki tavuviivat. Kaikkiin sanoihin ei tule viivaa.', () => X.grid(it.map((w) => X.card(X.open(n(w) > 1 ? TV.viivat(w) : `${w} (yksi tavu)`, X.t(w, 24, { style: 'letter-spacing:4px' }), 'viivat:' + w), (W - 32) / 5, 58, 'justify-content:center;padding:0 4px;')), 5, 7));
    const t3 = X.unpat(rng, step(SA.filter((w) => !['naamio', 'nuotio'].includes(w)), v + 2, 3, 3, 'r3c').concat(step(YK.filter((w) => n(w) === 2), v, 3, 2, 'r3d')), (w) => SA.includes(w)); h += X.sec('Ovatko vierekkäiset vokaalit eri tavuissa? Ympyröi.', () => X.grid(t3.map((w, i) => X.card(X.row(X.num(i) + `<div style="width:104px">${X.t(w, 23)}</div>` + D.kylla(SA.includes(w), { calc: 'erit:' + w }), 12), H2, 54, 'padding:0 14px;')), 2, 6));
    h += virkesanelu('Kuuntele virke ja kirjoita se.', X.rot(A.RAJAV, v).slice(0, 2), 54); h += oma('oppilaan oma virke, esimerkiksi Haluan lukea satuja.', 'Kirjoita virke, joka alkaa: Haluan lukea …', 1, 54);
  }
  return h;
}

/* ================================================================ G1-723 dictation */
function kirjoitanSanat({ level, v }, rng) {
  let h = ''; X.note('Sano sana kerran luonnollisesti, sitten hitaasti ja vielä kerran luonnollisesti. Sanelu on harjoitus, ei koe. Tarkistakaa heti yhdessä: oppilas korjaa itse ja kertoo, mikä onnistui.');
  const tark = () => X.sec('Tarkista. Väritä ympyrä, kun olet katsonut sen.', () => D.lista(['joka äänteellä on kirjain', 'pitkä äänne: kaksi kirjainta', 'pisteet: ä ja ö'], 50));
  if (level === 1) {
    const it = mix(rng, step(A.SANELU1, v, 6, 5, 's1')); X.readAloud('Sanele sanat', X.rows(it, ' · ')); h += X.sec('Kuuntele sana. Kirjoita yksi kirjain joka ruutuun.', () => X.grid(it.map((w, i) => X.card(X.row(X.num(i) + X.sounds([...w], [], { h: 50, w: 50, even: true, calc: 'sanelu:' + w }), 18), H2, 76, 'padding:0 14px;')), 2, 8));
    const it2 = step(A.SANELU1.filter((w) => !it.includes(w)), v, 2, 1, 's1b'); h += X.sec('Kuuntele vielä kaksi sanaa. Kirjoita ne viivalle.', () => { X.readAloud('Sanele nämäkin', X.rows(it2, ' · ')); X.pushKey(`${X.page().sec}a`, it2.join(', ')); return X.row(it2.map((w) => X.lines(1, { w: H2, h: 58, write: w })).join(''), 10); }); h += tark(); h += X.sec('Valitse yksi sana ja piirrä se.', () => X.draw('', 110), { grow: true });
  } else if (level === 2) {
    const it = step(A.SANELU2, v, 8, 6, 's2'); h += sanelu('Kuuntele sana ja kirjoita se.', it, { h: 56 }); const l = it.slice(0, 4); X.pushKey(`${X.page().sec + 1}a`, 'sanat tehtävästä 1 tavuviivojen kanssa, esimerkiksi ' + l.map(TV.viivat).join(', ')); h += X.sec('Valitse kolme sanaa. Kirjoita ne tavuviivojen kanssa.', () => X.row([0, 1, 2].map(() => X.lines(1, { w: third, h: 56 })).join(''), 8)); h += tark(); h += virkesanelu('Kuuntele lyhyt virke ja kirjoita se.', [X.nth(['Kissa istuu.', 'Kala ui.', 'Tuoli on uusi.', 'Pallo on iso.', 'Metsä on hiljaa.'], v)], 58);
  } else {
    h += sanelu('Kuuntele sana ja kirjoita se.', step(A.SANELU3, v, 6, 5, 's3'), { h: 54 }); h += virkesanelu('Kuuntele virke ja kirjoita se. Muista iso alkukirjain ja piste.', X.rot(A.SVIRKE, (v - 1) * 2).slice(0, 2), 56); h += tark(); const pari = X.rot([['tyttö', 'tytö'], ['kissa', 'kisa'], ['tuoli', 'toli'], ['metsä', 'mesä'], ['kynä', 'kyna'], ['reppu', 'repu'], ['maito', 'mato'], ['silmä', 'simä']], (v - 1) * 2).slice(0, 2);
    h += X.sec('Kuuntele, mitä sanoja Leo tarkoitti. Kirjoita ne oikein.', () => { X.pushKey(`${X.page().sec}a`, pari.map((x) => x[0]).join(', ')); X.readAloud('Leo tarkoitti sanoja', pari.map((x) => x[0]).join(', ')); return X.row(pari.map((x) => X.card(X.row(X.t(x[1], 25, { read: false }) + arrow + X.lines(1, { w: H2 - 150, h: 54, write: x[0] }), 12), H2, 68, 'padding:0 12px;')).join(''), 10); }); h += oma('oppilaan oma virke', 'Kirjoita oma virke yhdestä sanasta.', 1, 58);
  }
  return h;
}

/* ================================================================ G1-727 B, F, G and the letters of foreign names */
const lav = (c, w) => X.letterLane(c, { w, h: 56, reps: 3, empty: 2 });
function vieraat({ level, v }, rng) {
  let h = ''; const F = A.VIERAS; X.note('B, f ja g ovat suomessa melkein aina lainasanoissa. Kirjaimia c, q, w, x, z ja å tarvitaan nimissä ja muiden kielten sanoissa. Kirjainten nimet: ' + F.map((x) => `${x[0]} = ${x[2]}`).join(', ') + '. Käytä luokan ja koulun nimiä, joista luvan saa.');
  if (level === 1) {
    const it = X.unpat(rng, Object.entries(A.BFGK).flatMap(([c, l]) => X.rot(l, v).slice(0, 2).map((w) => [w, c])).filter((x) => P[x[0]] && x[0][0] === x[1]), (x) => x[1] === 'b'), six = [['banaani', 'b'], ['farkut', 'f'], ['gorilla', 'g'], ['bussi', 'b'], ['flamingo', 'f'], ['biisoni', 'b'], ['grilli', 'g']].filter((x, i) => i !== [2, 0, 6, 5, 3][(v - 1) % 5]), r = mix(rng, six), pos = X.positions(rng, 6, 3); X.names(r.map((x) => x[0]));
    h += X.sec('Sano sana. Millä äänteellä se alkaa? Ympyröi kirjain.', () => X.grid(r.map(([w, c], i) => X.card(X.col(pc(w, 78) + wpick(rng, c, ['b', 'f', 'g'].filter((q) => q !== c), pos[i], { fs: 24, h: 40, minW: 48, pad: 4, gap: 9, calc: 'alku:' + w }), 7, 'align-items:center'), third, 138, 'justify-content:center;')), 3, 8));
    h += X.sec('Kirjoita kirjaimet.', () => [['B', 'b'], ['F', 'f'], ['G', 'g']].map((p) => X.row(p.map((c) => lav(c, H2)).join(''), 10)).join(''), { gap: 4 }); h += X.sec('Lue sanat.', () => X.cream(X.rot(['bussi', 'filmi', 'geeli', 'banaani', 'robotti', 'gorilla', 'farkut'].filter((w) => TV.osaa(w, 15)), v).slice(0, 4).map((w) => X.t(w, 23)).join(''), W, 50, 'justify-content:space-around;'));
  } else if (level === 2) {
    const nm = F.map((x, i) => [x, X.nth(A.VNIMI[i], v)]), r = mix(rng, nm); X.readAloud('Lue nimet', nm.map((x) => x[1]).join(', ')); X.readAloud('Kirjainten nimet', F.map((x) => `${x[1]}: ${x[2]}`).join(' · ')); h += X.sec('Lukekaa nimet yhdessä. Etsi nimestä vieras kirjain ja ympyröi se.', () => X.grid(r.map(([x, n]) => X.card(X.multi([...n].map((c) => ({ text: c, right: c.toLowerCase() === x[0] })), { h: 42, minW: 28, fs: 22, pad: 3, gap: 4, wrap: false, justify: 'center', read: false, calc: 'vieras:' + n, keyText: `${x[1]} (${n})` }), H2, 58, 'justify-content:center;')), 2, 7));
    h += X.sec('Kirjoita vieraat kirjaimet.', () => X.grid(F.map((x) => X.letterLane(X.nth([x[1], x[0]], v + F.indexOf(x)), { w: H2, h: 54, reps: 2, empty: 3 })), 2, 4)); const l = ['a', 'b', 'c', 'd', 'e', 'f', 'g']; const big = X.rot(['b', 'd', 'f', 'g', 'a', 'e'], v).slice(0, 4), pos = X.positions(rng, 4, 3); h += X.sec('Mikä on saman kirjaimen iso muoto? Ympyröi.', () => X.grid(big.map((c, i) => X.card(X.row(X.t(c, 28) + arrow + wpick(rng, c.toUpperCase(), X.rot(l.filter((q) => q !== c).map((q) => q.toUpperCase()), v + i).slice(0, 2), pos[i], { fs: 23, h: 40, minW: 48, pad: 4, gap: 9, calc: 'iso:' + c }), 14), H2, 56, 'justify-content:center;')), 2, 7));
  } else {
    const abc = [...A.ABC], miss = X.nth([['c', 'f', 'q', 'w', 'z', 'ö'], ['b', 'g', 'q', 'x', 'å', 'ä'], ['c', 'g', 'k', 'w', 'z', 'å'], ['b', 'f', 'n', 'q', 'x', 'ä'], ['c', 'h', 'q', 'w', 'å', 'ö']], v); h += X.sec('Täydennä aakkoset. Kirjoita puuttuvat kirjaimet.', () => { X.pushKey(`${X.page().sec}a`, miss.join(', ')); return X.card(`<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:7px;width:${W - 28}px">${abc.map((c) => `<div class="no-cell" data-dk-box${miss.includes(c) ? ' data-no-aukko="1" data-lc-open="1"' : ''} style="height:42px;font-size:22px${miss.includes(c) ? `;border-color:${T.ink}` : ''}">${miss.includes(c) ? '' : esc(c)}</div>`).join('')}</div>`, W, 172, 'justify-content:center;'); });
    const sets = mix(rng, Object.entries(A.BFG).flatMap(([c, l]) => X.rot(l, (v - 1) * 2).slice(0, 2).map((w) => [w, c]))); X.readAloud('Sanele sanat', X.rows(sets.map((x) => x[0]), ' · ')); h += X.sec('Kuuntele sana. Mikä kirjain puuttuu: b, f vai g? Kirjoita se.', () => X.grid(sets.map(([w, c], i) => { const k = w.indexOf(c); return X.card(X.row(X.num(i) + X.sounds([...w], [...w].map((_, j) => j).filter((j) => j !== k), { h: 40, w: w.length > 8 ? 25 : w.length > 7 ? 28 : 32, calc: 'bfg:' + w, keyText: `${c} (${w})` }), 12), H2, 58, 'padding:0 12px;'); }), 2, 6));
    h += X.sec('Kirjoita kolme nimeä, joissa on c, q, w, x, z tai å.', () => { X.pushKey(`${X.page().sec}a`, 'esimerkiksi ' + X.rot(A.VNIMI.map((l) => l[0]), v).slice(0, 3).join(', ')); return X.lines(3, { h: 54 }); }, { gap: 4 });
  }
  return h;
}

/* ================================================================ G1-726 b, d and p */
function bdp({ level, v }, rng) {
  let h = ''; const L3 = ['b', 'd', 'p'], B = A.BDP; X.note('Kirjaimet b, d ja p on helppo sekoittaa, ja se kuuluu asiaan vielä 1. luokalla. B: ensin viiva alas, sitten vatsa. D: ensin vatsa, sitten viiva. P: viiva jatkuu perusviivan alle. Harjoitelkaa yhtä kirjainta kerrallaan.');
  const rivi = (c, i, n) => { const hits = 3 + ((v + i) % 3), cells = X.unpat(rng, Array.from({ length: hits }, () => ({ text: c, right: true })).concat(Array.from({ length: n - hits }, (_, q) => ({ text: L3.filter((x) => x !== c)[(q + v) % 2], right: false }))), (x) => x.right); return X.row(X.num(i) + `<div style="width:34px">${X.t(c, 30, { style: `color:${T.teal}` })}</div>` + X.multi(cells, { h: 42, minW: 50, fs: 27, pad: 3, gap: 8, wrap: false, calc: 'etsi:' + c, keyText: `${hits} kertaa ${c}` }), 10); };
  const kuva = (n, lyhyt) => { const l = L3.flatMap((c) => X.rot(X.deal(B[c].filter((w) => (!lyhyt || w.length <= 8) && ( P[w] && w[0] === c && !P[w].x || (w[0] === c && P[w] && n > 3))), 99, 1, 'bd' + c), v).slice(0, n / 3).map((w) => [w, c])); return X.unpat(rng, l, (x) => x[1] === 'p'); };
  if (level === 1) {
    h += X.sec('Kirjoita kirjaimet. Aloita aina samasta kohdasta.', () => L3.map((c) => X.letterLane(c, { h: 58, reps: 5, empty: 3 })).join(''), { gap: 4 }); h += X.sec('Etsi sama kirjain riviltä. Ympyröi se joka kerta.', () => L3.map((c, i) => rivi(c, i, 9)).join(''), { gap: 7 }); const it = kuva(6), pos = X.positions(rng, it.length, 3); X.names(it.map((x) => x[0]));
    h += X.sec('Millä kirjaimella sana alkaa? Ympyröi.', () => X.grid(it.map(([w, c], i) => X.card(X.col(pc(w, 66) + wpick(rng, c, L3.filter((q) => q !== c), pos[i], { fs: 25, h: 40, minW: 48, pad: 3, gap: 9, calc: 'alku:' + w }), 5, 'align-items:center'), third, 120, 'justify-content:center;')), 3, 7));
  } else if (level === 2) {
    const it = kuva(6, 1); X.names(it.map((x) => x[0])); h += X.sec('Mikä kirjain puuttuu: b, d vai p? Kirjoita se.', () => X.grid(it.map(([w, c]) => X.card(X.row(pc(w, w.length > 7 ? 42 : 50) + X.sounds([...w], [...w].map((_, i) => i).filter((i) => w[i] !== c), { h: 40, w: w.length > 7 ? 27 : w.length > 6 ? 29 : 33, calc: 'bdp:' + w, keyText: `${c} (${w})` }), 10), H2, 74, 'padding:0 10px;')), 2, 7));
    const SA = [['bussi', 'dussi', 'pussi'], ['pipo', 'bibo', 'didi'], ['domino', 'bomino', 'pomino'], ['pilvi', 'bilvi', 'dilvi'], ['banaani', 'panaani', 'danaani'], ['delfiini', 'belfiini', 'pelfiini']], l = X.rot(SA.filter((x) => x[0] !== 'bussi'), v).slice(0, 4), pos = X.positions(rng, 4, 3); X.readAloud('Sano sanat', X.rows(l.map((x) => x[0]), ' · ')); h += X.sec('Kuuntele sana. Mikä on oikein? Ympyröi.', () => l.map((x, i) => rowCard(i, wpick(rng, x[0], x.slice(1), pos[i], { fs: 21, h: 36, minW: 110, pad: 8, gap: 20, read: false, calc: 'oikein:' + x[0] }), 48)).join(''), { gap: 6 }); h += X.sec('Jäljennä sanat.', () => X.row(['b', 'd'].map((c) => X.word1(X.nth(c === 'b' ? ['bussi', 'banaani', 'robotti'] : ['domino', 'sydän', 'delfiini'], v), { w: H2, h: 56 })).join(''), 10)); h += X.sec('Kirjoita kolme b:tä, kolme d:tä ja kolme p:tä.', () => X.lines(1, { h: 56, write: 'b d p' }));
  } else {
    const s = X.rot(A.BDPV, (v - 1) * 2); h += X.firstTogether(s.slice(0, 2)); h += X.sec('Lue virkkeet. Ympyröi sanat, joissa on b tai d.', () => s.slice(0, 2).map((q) => virkeEtsi(q, (w) => /[bd]/i.test(w), { calc: 'b tai d', fs: 20 })).join(''), { gap: 6 });
    const w8 = step([...B.b, ...B.d, ...B.p], v, 6, 5, 'bdps'); h += sanelu('Kuuntele sana ja kirjoita se.', w8, { h: 54 }); h += X.sec('Montako kertaa kirjain on tehtävän 1 virkkeissä? Laske mukaan myös isot kirjaimet.', () => X.row(L3.map((c) => X.card(X.row(X.t(c, 32) + X.ans((s.slice(0, 2).join('').toLowerCase().match(new RegExp(c, 'g')) || []).length, { w: 52, h: 42, calc: `laske:${c}` }), 16), third, 62, 'justify-content:center;')).join(''), 8)); h += virkesanelu('Kuuntele virke ja kirjoita se.', [s[2]], 58); h += oma('oppilaan oma virke', 'Kirjoita virke, jossa on b, d ja p.', 1, 56);
  }
  return h;
}

const PAGES = {
  'G1-806': { fn: kaksi, mode: 'kaksoiskonsonantti', short: 'kaksi samaa konsonanttia', stage: 11, aim: 'Oppilas kuulee pitkän konsonantin ja kirjoittaa sen kahdella kirjaimella: kukka, pallo, kissa.', hint: 'Kävelkää sanoja: kuk – pysähdys – ka. Sanassa kana ei pysähdytä.' },
  'G1-005': { fn: kesto, mode: 'kesto', short: 'tuli, tuuli ja tulli', stage: 11, aim: 'Oppilas kuulee, onko äänne lyhyt vai pitkä, ja kirjoittaa pitkän äänteen kahdella kirjaimella.', hint: 'Venyttäkää kuminauhaa, kun sanassa on pitkä äänne. Sanokaa tuli, tuuli ja tulli peräkkäin.' },
  'G1-702': { fn: vokaalipari, mode: 'vokaalit', short: 'kaksi vokaalia samassa tavussa', stage: 11, aim: 'Oppilas lukee ja kirjoittaa sanoja, joissa kaksi eri vokaalia kuuluu samaan tavuun: maito, tuoli, pyörä.', hint: 'Kaksi oppilasta pitää vokaalikortteja ja astuu yhteen, kun luokka liu’uttaa äänteet.' },
  'G1-166': { fn: ang, mode: 'ang', short: 'kenkä ja kengät', stage: 11, lisa: ['nk'], aim: 'Oppilas kuulee äng-äänteen ja kirjoittaa sen kahdella tavalla: kenkä nk:lla ja kengät ng:llä.', hint: 'Näytä yksi kenkä ja sitten kaksi: kenkä, kengät. Mikä sanassa muuttui?' },
  'G1-967': { fn: valahdys, mode: 'valahdys', short: 'välähdyssanat', stage: 13, aim: 'Oppilas lukee heti sanat, jotka tulevat vastaan melkein joka tekstissä, kuten ja, on, hän ja mutta.', hint: 'Kirjoita sanat korteille ja ota joka aamu viisi. Kun sana tunnistetaan heti, se vaihdetaan uuteen.' },
  'G1-008': { fn: raja, mode: 'tavuraja', short: 'tavuraja vokaalien välissä', stage: 13, aim: 'Oppilas jakaa tavuihin myös sanat, joissa tavuraja on kahden vokaalin välissä: lu-ke-a, ko-e.', hint: 'Laittakaa käsi leuan alle: leuka liikkuu kerran joka tavulla.' },
  'G1-723': { fn: kirjoitanSanat, mode: 'sanelu', short: 'sanelu', stage: 14, aim: 'Oppilas jakaa kuulemansa sanan äänteiksi ja kirjoittaa sanoja ja lyhyitä virkkeitä.', hint: 'Anna oppilaan sanoa sana itse ääneen, ennen kuin hän kirjoittaa sen.' },
  'G1-727': { fn: vieraat, mode: 'vieraat', short: 'B, F ja G sekä vieraat kirjaimet', stage: 15, aim: 'Oppilas lukee ja kirjoittaa kirjaimet b, f ja g ja tunnistaa nimissä kirjaimet c, q, w, x, z ja å.', hint: 'Etsikää kirjaimet luokan nimilistasta ja kaupan tuotteista.' },
  'G1-726': { fn: bdp, mode: 'bdp', short: 'b, d ja p', stage: 16, aim: 'Oppilas erottaa kirjaimet b, d ja p lukiessaan ja kirjoittaessaan.', hint: 'Kirjoittakaa kirjain isona ilmaan ja sanokaa: b – alas ja vatsa, d – vatsa ja ylös alas, p – pitkälle alas ja vatsa ylhäällä.' },
};
module.exports = { PAGES, build: D.builder(PAGES), virkeEtsi, oma, sanat };
