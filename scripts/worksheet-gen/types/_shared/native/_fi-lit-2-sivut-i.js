/**
 * _fi-lit-2-sivut-i.js: Finnish 2. luokka, «Kieltä ja esitystä tutkimassa» and «Elokuva, peli ja oma kirja»:
 * G2-729, 182, 011, 979, 658, 012, 013, 014, 730, 879. Texts: data/literacy/fi-lit-2-kieli.js.
 */
'use strict';
const D = require('./_fi-lit-2-osat.js');
const KA = require('../dk-social-k-art.js');
const { X, W, T, esc, H2, third, fourth, pc, wpick, rowCard, tekst, kys, oikein, parit, valg, step, ring, sjekk, nummer, linje, mix, hull, hullskriv, bank, svgBox, face, felt, fri } = D;
const B = require('../../../data/literacy/fi-lit-2-kieli.js');
const vari = `color:${T.teal}`;
const kaksi = (rng, items, sanat, o = {}) => oikein(rng, X.unpat(rng, items.map((x) => [x[0], !!x[1]]), (x) => x[1]), { sanat, ...o });
const kumpi = (rng, items, calc, o = {}) => { const pos = X.positions(rng, items.length, 2); return items.map((x, i) => rowCard(i, wpick(rng, x[0], [x[1]], pos[i], { fs: o.fs || 17, h: 33, minW: 130, gap: o.vertical ? 5 : 12, vertical: !!o.vertical, read: o.read, calc: calc + ':' + x[0] }), o.h || (o.vertical ? 82 : 48))).join(''); };
/** a question or situation and options on one row to the right */
const rivi = (rng, items, calc, o = {}) => { const n = items[0].length - 1, pos = X.positions(rng, items.length, n); return items.map((x, i) => rowCard(i, `<div style="flex:1">${X.p(x[0], o.w || 330, o.qs || 17, { lh: 21 })}</div>` + wpick(rng, x[1], x.slice(2), pos[i], { fs: o.fs || 16, h: 33, minW: 50, pad: 10, gap: 7, calc: calc + ':' + x[0] }), o.h || 48)).join(''); };
/** half true and half false entries of a bank, moved on for each copy */
const puolet = (L, v, a, b) => [...step(L.filter((x) => x[1]), v, a, 1, 'k'), ...step(L.filter((x) => !x[1]), v, b, 1, 'e')];

const LAPSET = { Aino: { skin: 's2', hair: 'pony', hairColor: 'brown', top: 'yellow' }, Leo: { skin: 's1', hair: 'short', hairColor: 'blond', top: 'blue' }, Sara: { skin: 's4', hair: 'curly', hairColor: 'dark', top: 'coral' }, Eetu: { skin: 's2', hair: 'spiky', hairColor: 'red', top: 'green', glasses: true }, Omar: { skin: 's4', hair: 'short', hairColor: 'black', top: 'orange' }, Venla: { skin: 's1', hair: 'braids', hairColor: 'dark', top: 'teal' } };
const lapsi = (n, sz = 74) => svgBox(`<svg data-lcs-prim="sk-art" width="${sz}" height="${sz}" viewBox="0 0 80 80" style="display:block;overflow:hidden">${KA.person({ age: 'child', x: 40, y: 128, s: 1.75, mood: 'smile', bottom: 'pants', bottomColor: 'denim', id: 'fi' + n, ...LAPSET[n] }).svg}</svg>`, sz, sz);
/** a child from the waist up, with the arms in a pose */
const ASENTO = { vilkuttaa: { ra: [9, -6, 14, -20] }, viittaa: { ra: [3, -10, 1, -25] }, 'kohauttaa olkapäitä': { la: [-7, 6, -16, 0], ra: [7, 6, 16, 0], mood: 'calm' }, 'panee sormen huulille': {} };
const hahmo = (e, n, sz = 118) => e === 'panee sormen huulille' ? pc('sormi huulilla', sz) : svgBox(`<svg data-lcs-prim="sk-art" width="${sz}" height="${sz}" viewBox="0 0 110 110" style="display:block;overflow:hidden">${KA.person({ age: 'child', x: 55, y: 142, s: 1.7, mood: 'smile', bottom: 'pants', bottomColor: 'denim', id: 'as' + n, ...LAPSET[n], ...ASENTO[e] }).svg}</svg>`, sz, sz);
const kupla = (s, w, h = 48, o = {}) => X.cream(X.t(`”${s}”`, o.fs || 20, { read: false }), w, h, 'padding:0 16px;border-radius:20px 20px 20px 4px;');

/* ================================================================ G2-729 as we say it, as we write it */
function puhe({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Etsi sama asia kirjoitettuna. Kirjoita numero.', () => parit(rng, step(B.PUHE, v, 4, 2, 'p'), { lw: 250, fs2: 18, calc: 'sama' }));
    h += X.sec('Miten sana kirjoitetaan kirjaan? Ympyröi se.', () => { const L = step(B.SANAT, v, 4, 2, 's'), all = B.SANAT.map((x) => x[1]); const pos = X.positions(rng, 4, 3); return X.grid(L.map(([a, b], i) => X.card(X.row(X.num(i) + `<div style="width:46px">${X.t(a, 19, { read: false })}</div>` + wpick(rng, b, X.rot(all.filter((w) => w !== b), v + i * 2).slice(0, 2), pos[i], { fs: 16, h: 33, minW: 50, pad: 9, gap: 6, calc: 'sana:' + a }), 8), H2, 50, 'padding:0 10px;')), 2, 6); });
    h += X.sec('Kirjoita, mitä sanoit tänään välitunnilla.', () => X.lines(1, { h: 54 }));
    h += X.sec('Kirjoita sama niin kuin se kirjoitetaan kirjaan.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Näin sanotaan. Kirjoita sama kirjakielellä.', () => step(B.PUHE, v, 3, 1, 'p').map(([a, b]) => kupla(a, 300, 40, { fs: 18 }) + X.open(b, X.lines(1, { h: 50, write: b }), 'kirjaksi:' + a)).join(''), { gap: 3 });
    h += X.sec('Mihin puhekieli sopii? Ympyröi vastaus.', () => kaksi(rng, puolet(B.MISSA, v, 2, 2), ['puhekieli', 'kirjakieli'], { w: 340, calc: 'missa' }), { gap: 5 });
    h += X.sec('Miten sinä sanot sanan minä?', () => X.lines(1, { h: 52 }));
  } else {
    const F = X.nth(B.JUTTU, v);
    h += X.sec('Lukekaa ääneen parin kanssa.', () => tekst(F.l.map(([w, s]) => `${w}: ”${s}”`), { t: F.t, fs: 18, read: false }));
    h += X.sec('Mitä repliikki on kirjakielellä? Kirjoita se.', () => F.n.map((i) => X.t(`”${F.l[i][1]}”`, 18, { read: false }) + X.open(F.l[i][2], X.lines(1, { h: 50, write: F.l[i][2] }), 'repliikki:' + F.l[i][1])).join(''), { gap: 2 });
    h += X.sec('Kumpaa kieltä käytät? Ympyröi vastaus.', () => kaksi(rng, puolet(B.MISSA, v + 1, 1, 2), ['puhekieli', 'kirjakieli'], { w: 340, h: 44, calc: 'missa' }), { gap: 4 });
    h += X.sec('Miksi kirjoissa ei käytetä aina puhekieltä?', () => X.lines(2, { h: 50 })); X.pushKey(`${X.page().sec}a`, 'esimerkiksi: Puhumme eri tavoin, mutta kaikki osaavat lukea samaa kirjakieltä.');
  }
  X.note('Puhekieli ei ole väärin: sillä jutellaan. Kirjakieltä käytetään, kun kirjoitetaan kaikille. Sivun puhekieli on yhdenlaista; vaihda lauseet niihin, joita omassa luokassa sanotaan. Myös kirjan henkilö saa puhua puhekieltä.');
  return h;
}

/* ================================================================ G2-182 the same thing in several ways of speaking */
function murre({ level, v }, rng) {
  const M = X.nth(B.MURRE, v), L = X.rot(B.MINA, v - 1); let h = '';
  const lause = (x, m = M) => x[2][0].toUpperCase() + x[2].slice(1) + ' ' + m[1];
  if (level === 1) {
    const pos = X.positions(rng, 3, 3);
    h += X.sec('Mikä sana tarkoittaa samaa kuin minä? Ympyröi se.', () => L.slice(0, 3).map((x, i) => X.card(X.row(lapsi(x[0]) + X.col(X.small(`${x[0]}, ${x[1]}`) + kupla(lause(x), 226), 3) + '<span style="flex:1"></span>' + wpick(rng, x[2], M[2], pos[i], { fs: 18, h: 36, minW: 50, gap: 7, read: false, calc: 'mina:' + x[0] }), 12, 'width:100%'), W, 92, 'padding:0 12px;')).join(''), { gap: 7 });
    h += X.sec('Kaikki sanoivat saman asian. Kirjoita se kirjakielellä.', () => X.open(M[0], X.lines(1, { h: 54, write: M[0] }), 'kirja'));
    h += X.sec('Miten sinä sanot sen? Kirjoita niin kuin puhut.', () => X.lines(1, { h: 54 }));
    h += X.sec('Kysy kahdelta kaverilta. Väritä ympyrä.', () => sjekk(['Kuulin saman tavan.', 'Kuulin uuden tavan.'], 46));
  } else if (level === 2) {
    h += X.sec('Lukekaa ääneen. Kuka puhuu melkein kuin sinä?', () => X.grid(B.MINA.map((x) => X.cream(X.row(lapsi(x[0], 62) + X.col(X.small(`${x[0]}, ${x[1]}`) + X.t(`”${lause(x)}”`, 18, { read: false }), 1), 10), H2, 72, 'padding:0 10px;')), 2, 6));
    h += X.sec('Mitkä sanat kuuluvat yhteen? Kirjoita numero.', () => parit(rng, X.rot([['minä', 'sinä'], ['mie', 'sie'], ['mää', 'sää'], ['mä', 'sä']], v), { lw: 200, fs: 18, fs2: 18, h: 42, calc: 'pari' }));
    const S = X.nth([['Ootko', 'valmis'], ['Tuutko', 'mukaan'], ['Autatko', 'minua'], ['Kuuletko', 'sen'], ['Haluatko', 'pelata']], v);
    h += X.sec('Mikä sana tarkoittaa samaa kuin sinä? Ympyröi se.', () => rivi(rng, X.rot(['sie', 'sää'], v).map((w) => [`”${S[0]} ${w} ${S[1]}?”`, w, S[0].toLowerCase(), S[1]]), 'sina', { qs: 18, h: 48 }), { gap: 5 });
    h += X.sec('Kirjoita lause kahdella tavalla.', () => linje('kirjakielellä', { lw: 140, h: 52 }) + linje('omalla tavalla', { lw: 140, h: 52 }), { gap: 2 }); X.pushKey(`${X.page().sec}a`, M[0]);
  } else {
    const kol = [120, (W - 120 - 24) / 3];
    h += X.sec('Sama asia, monta tapaa. Lue ääneen.', () => X.grid(B.MINA.map((x) => X.cream(X.row(lapsi(x[0], 56) + X.col(X.small(`${x[0]}, ${x[1]}`) + X.t(`”${lause(x)}”`, 18, { read: false }), 1), 10), H2, 66, 'padding:0 10px;')), 2, 6));
    h += X.sec('Kuka puhuisi näin? Ympyröi vastaus.', () => { const Q = [['”Tuutko sie mukaan?”', 'Aino', 'Leo', 'Sara'], ['”Lähetkö sää jo?”', 'Leo', 'Aino', 'Eetu'], ['”Autaksä mua?”', 'Sara', 'Eetu', 'Leo'], ['”Näitkö sie revontulet?”', 'Eetu', 'Leo', 'Sara']]; return rivi(rng, X.rot(Q, v - 1).slice(0, 2), 'kuka', { h: 46 }); }, { gap: 5 });
    h += X.sec('Tutki: miten kolme ihmistä sanoo nämä sanat?', () => X.row(['nimi', 'minä', 'sinä', 'minulla'].map((s, i) => `<div style="width:${kol[i ? 1 : 0]}px">${X.t(s, 17, { style: vari })}</div>`).join(''), 8) + [1, 2, 3].map(() => X.row([0, 1, 2, 3].map((i) => X.lines(1, { w: kol[i ? 1 : 0], h: 50 })).join(''), 8)).join(''), { gap: 1 });
    h += X.sec(X.nth(['Mitä huomasit? Kirjoita.', 'Mikä yllätti sinut? Kirjoita.', 'Mistä sanasta kuulit eniten tapoja?', 'Kuka puhui melkein kuin sinä?', 'Oliko jokin sana kaikilla sama?'], v), () => X.lines(1, { h: 52 }));
  }
  X.note('Samassa kaupungissa kuulee monta tapaa puhua, eikä kukaan puhu aina samalla tavalla. Mie on tavallinen Lappeenrannan ja Rovaniemen seudulla, mää Tampereen seudulla ja mä monessa kaupungissa. Mikään tapa ei ole väärä eikä toista parempi.');
  return h;
}

/* ================================================================ G2-011 languages around us (sensitive: minority languages) */
function kielet({ level, v }, rng) {
  let h = '';
  const F = X.nth(B.KIELITEKSTI, v);
  if (level === 1) {
    h += X.sec('Onko teksti suomea? Ympyröi vastaus.', () => { const L = X.unpat(rng, [...step(B.SUOMEA, v, 3, 1, 's').map((s) => [s, 0]), ...step(B.MUUTA, v, 3, 1, 'm').map((s) => [s, 1])], (x) => x[1]); return X.grid(L.map(([s, k]) => X.card(X.col(X.cream(X.t(s, 20, { read: false }), H2 - 40, 44, 'justify-content:center;') + X.pick(['suomea', 'muuta kieltä'], k, { fs: 16, h: 32, minW: 70, pad: 12, gap: 10, calc: 'suomea:' + s }), 6, 'align-items:center'), H2, 104, 'justify-content:center;')), 2, 7); });
    h += X.sec('Näillä sanoilla tervehditään. Harjoittele kahta.', () => X.row(step(B.HEI, v, 3, 1, 'h').map(([s, k]) => X.cream(X.col(X.t(s, 22, { read: false }) + X.small(k), 1, 'align-items:center'), third, 66, 'justify-content:center;')).join(''), 8));
    h += X.sec('Miten sinä tervehdit? Kirjoita yksi tai useampi tapa.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Sama kyltti kahdella kielellä. Kirjoita oikea numero.', () => parit(rng, step(B.KYLTTI, v, 5, 2, 'k'), { lw: 220, fs: 18, fs2: 18, h: 44, calc: 'kyltti' }));
    h += X.sec('Mitä kieltä tervehdys on? Ympyröi vastaus.', () => { const L = step(B.HEI, v, 3, 1, 'h'), all = B.HEI.map((x) => x[1]); return rivi(rng, L.map(([s, k], i) => [`”${s}”`, k, ...X.rot(all.filter((y) => y !== k), v + 2 * i).slice(0, 2)]), 'hei', { qs: 17, w: 200, h: 48 }); }, { gap: 5 });
    h += X.sec('Missä olet nähnyt kahden kielen kyltin? Piirrä se.', () => X.draw('', 104));
  } else {
    h += X.sec('Lue teksti.', () => tekst(F.x, { t: F.t, fs: 17 }));
    h += X.sec('Vastaa tekstistä. Ympyröi vastaus.', () => kys(rng, F.q, { wide: F.q.some((q) => q.slice(1).some((s) => s.length > 22)) }));
    h += X.sec('Tee kysely: Mitä kieliä osaat tai kuulet?', () => X.row(['nimi', 'kielet'].map((s, i) => `<div style="width:${i ? W - 170 : 160}px">${X.t(s, 17, { style: vari })}</div>`).join(''), 10) + [1, 2, 3].map(() => X.row(X.lines(1, { w: 160, h: 50 }) + X.lines(1, { w: W - 170, h: 50 }), 10)).join(''), { gap: 1 });
    h += X.sec('Montako eri kieltä löysit? Mikä yllätti?', () => X.lines(1, { h: 52 }));
  }
  X.note('Suomessa käytetään suomen ja ruotsin lisäksi muun muassa saamen kieliä, karjalaa, romanikieltä ja viittomakieliä sekä monia muita kotikieliä. Kotikielestä kertominen on lapselle vapaaehtoista: älä pyydä ketään edustamaan ryhmäänsä. Tervehdysten ääntämisen kuulee parhaiten kielen puhujalta.');
  return h;
}

/* ================================================================ G2-979 the body speaks */
function ele({ level, v }, rng) {
  const E = step(B.ELE, v, 4, 2, 'e'); let h = '';
  if (level === 1) {
    const names = ['Aino', 'Leo', 'Sara', 'Eetu', 'Omar', 'Venla'], K = X.rot(Object.keys(ASENTO), v - 1).slice(0, 3), pos = X.positions(rng, 3, 2);
    h += X.sec('Mitä ele kertoo? Ympyröi vastaus.', () => X.row(K.map((e, i) => { const x = B.ELE.find((y) => y[0] === e); return X.card(X.col(hahmo(e, names[(v + i) % 6]) + wpick(rng, x[1], [x[2]], pos[i], { fs: 16, h: 32, minW: 130, vertical: true, gap: 5, calc: 'ele:' + e }), 6, 'align-items:center'), third, 212, 'justify-content:center;'); }).join(''), 8));
    h += X.sec('Mitä ele tavallisesti kertoo? Kirjoita numero.', () => parit(rng, B.ELE.filter((x) => !K.includes(x[0])).slice(0, 4).filter((x, i, a) => a.findIndex((y) => y[1] === x[1]) === i).map((x) => [x[0], x[1]]), { lw: 270, fs2: 18, h: 42, calc: 'merkitys' }));
    h += X.sec('Esitä ele. Kaveri arvaa. Piirrä yksi eleistänne.', () => X.draw('', 96));
  } else if (level === 2) {
    h += X.sec('Mitä keho kertoo? Ympyröi tunne.', () => { const L = step(B.VARTALO, v, 4, 1, 'v'), pos = X.positions(rng, 4, 3); return L.map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[0], 18), 10) + `<div style="padding-left:28px">${wpick(rng, x[1], x.slice(2), pos[i], { fs: 17, h: 33, minW: 80, gap: 10, calc: 'tunne:' + x[0] })}</div>`, 5), W, 76, 'padding:0 12px;')).join(''); }, { gap: 5 });
    h += X.sec('Mitä ele kertoo? Kirjoita se.', () => hullskriv(step(B.ELE, v, 3, 1, 'e').map((x) => [`Hän ${x[0]}.`, x[1]]), { fs: 18, lw: 230, h: 50, calc: 'ele' }), { gap: 5 });
    h += X.sec('Miltä sinusta tuntuu nyt? Miten kehosi näyttää sen?', () => X.lines(1, { h: 54 }));
  } else {
    const L = [X.nth(B.RISTIIN, v), X.nth(B.RISTIIN, v + 2)];
    h += X.sec('Sanat ja keho kertovat eri asiaa. Mitä kysyt?', () => { const pos = X.positions(rng, 2, 3); return L.map((x, i) => X.card(X.col(X.row(X.num(i) + X.col(X.t(x[0], 18) + X.t(x[1], 18), 1), 10) + `<div style="padding-left:28px">${wpick(rng, x[2], x.slice(3), pos[i], { fs: 16, h: 32, vertical: true, gap: 5, cls: 'no-pos', calc: 'kysyt:' + i })}</div>`, 6), W, 184, 'padding:0 12px;')).join(''); }, { gap: 6 });
    h += X.sec(`Miltä tästä lapsesta tuntuu: ${L[0][0].split(' ')[0]}? Mistä huomaat sen?`, () => X.lines(2, { h: 52 }));
    h += X.sec('Keksi kaksi elettä, joilla voi auttaa ilman sanoja.', () => X.lines(2, { h: 52 })); X.pushKey(`${X.page().sec}a`, 'esimerkiksi: ojennan käden, hymyilen, istun viereen');
  }
  X.note('Sivun merkitykset ovat tavallisia Suomessa. Muualla sama ele voi tarkoittaa muuta, ja kaikki eivät katso silmiin tai käytä eleitä samalla tavalla. Siksi eleestä voi arvata, mutta varmasti sen tietää kysymällä.');
  return h;
}

/* ================================================================ G2-658 loud, quiet, fast, slow */
function aani({ level, v }, rng) {
  let h = ''; const A = B.TAVAT;
  if (level === 1) {
    h += X.sec('Miten sanot sen? Ympyröi paras tapa.', () => X.unpat(rng, [0, 1, 2, 3].map((k) => X.nth(B.AANI.filter((x) => x[2] === A[k]), v + k)), (x) => x[2]).map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[0], 17) + X.t(`”${x[1]}”`, 17, { style: vari, read: false }), 10) + `<div style="padding-left:28px">${X.pick(A, A.indexOf(x[2]), { fs: 16, h: 32, minW: 70, pad: 12, gap: 10, calc: 'tapa:' + x[0] })}</div>`, 5), W, 74, 'padding:0 12px;')).join(''), { gap: 5 });
    h += X.sec('Sano sama lause neljällä tavalla. Väritä ympyrä.', () => X.cream(X.t(`”${X.nth(B.LAUSUN, v)}”`, 24, { read: false }), W, 52, 'justify-content:center;') + sjekk(A, 46), { gap: 6 });
    h += X.sec('Mikä tapa oli hauskin? Piirrä, kuka puhuu niin.', () => X.draw('', 104));
  } else if (level === 2) {
    h += X.sec('Mikä sana sanotaan vahvimmin? Ympyröi se.', () => { const L = step(B.PAINO, v, 4, 1, 'p'); return L.map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[0], 18), 10) + `<div style="padding-left:28px">${X.pick(x[1], x[2], { fs: 18, h: 34, minW: 40, pad: 11, gap: 8, calc: 'paino:' + x[0] })}</div>`, 5), W, 78, 'padding:0 12px;')).join(''); }, { gap: 5 });
    h += X.sec('Kysykää ja vastatkaa ääneen. Väritä ympyrä.', () => sjekk(['Kysyin.', 'Vastasin.', 'Vahva sana kuului.'], 46));
    h += X.sec('Keksi kysymys ja vastaus. Alleviivaa vahvin sana.', () => linje('kysymys', { lw: 100, h: 52 }) + linje('vastaus', { lw: 100, h: 52 }), { gap: 2 });
  } else {
    h += X.sec('Mikä sana sanotaan vahvimmin? Ympyröi se.', () => { const L = step(B.PAINO, v + 1, 3, 1, 'p'); return L.map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[0], 17), 10) + `<div style="padding-left:28px">${X.pick(x[1], x[2], { fs: 17, h: 32, minW: 40, pad: 11, gap: 8, calc: 'paino:' + x[0] })}</div>`, 4), W, 72, 'padding:0 12px;')).join(''); }, { gap: 5 });
    h += X.sec('Mihin tilanteeseen lause sopii? Kirjoita kaksi tilannetta.', () => X.cream(X.t(`”${X.nth(B.LAUSUN, v + 1)}”`, 22, { read: false }), W, 46, 'justify-content:center;') + ['Sanon sen hiljaa, kun', 'Sanon sen kovaa, kun'].map((s) => X.t(s, 18) + X.lines(1, { h: 52 })).join(''), { gap: 3 });
    h += X.sec('Valitse kirjasta kolme virkettä. Harjoittele ja esitä.', () => sjekk(['Merkitsin tauot.', 'Valitsin vahvat sanat.', 'Esitin kaverille.'], 46));
    h += X.sec('Mitä kuulija huomasi?', () => X.lines(1, { h: 52 }));
  }
  X.note('Sama lause muuttuu, kun ääni muuttuu. Vahvin sana vastaa kysymykseen: Kenen? Minun. Useampi tapa voi sopia tilanteeseen, jos oppilas osaa sanoa, miksi. Kovaa sanominen ei ole huutamista kenenkään korvaan.');
  return h;
}

/* ================================================================ G2-012 a digital story */
const ruudut = (n, w, hKuva, labs) => Array.from({ length: n }, (_, i) => X.col(X.row(X.t(String(i + 1), 17, { style: vari }) + X.small(labs[i] || ''), 6) + felt('', w, hKuva), 2));
function digi({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Mikä ääni sopii kuvaan? Ympyröi se.', () => { const L = step(B.AANET, v, 4, 2, 'a'), pos = X.positions(rng, 4, 3); return X.grid(L.map((x, i) => X.card(X.row(pc(x[0], 56) + wpick(rng, x[1], x.slice(2), pos[i], { fs: 16, h: 31, minW: 100, vertical: true, gap: 4, calc: 'aani:' + x[0] }), 16), H2, 112, 'padding:0 14px;')), 2, 6); });
    h += X.sec('Saako näin tehdä? Ympyröi vastaus.', () => kaksi(rng, puolet(B.LUPA, v, 2, 1), ['kyllä', 'ei'], { calc: 'lupa' }), { gap: 5 });
    h += X.sec(`Suunnittele kolmen kuvan tarina: ${X.nth(B.IDEA, v)}.`, () => X.row(ruudut(3, third, 104, ['alku', 'keskikohta', 'loppu']).join(''), 8));
    h += X.sec('Mitä sanot ensimmäisessä kuvassa?', () => X.lines(1, { h: 52 }));
  } else if (level === 2) {
    h += X.sec('Mistä kuva on otettu? Ympyröi vastaus.', () => kaksi(rng, step(B.KUVAKOKO, v, 4, 1, 'k').map(([s, k]) => [s, k === 'kaukaa']), ['kaukaa', 'läheltä'], { w: 360, h: 44, calc: 'koko' }), { gap: 4 });
    h += X.sec(`Suunnittele neljän kuvan tarina: ${X.nth(B.IDEA, v + 1)}.`, () => X.row(ruudut(4, fourth, 104, []).join(''), 8));
    h += X.sec('Mitä kuvassa sanotaan? Mikä ääni kuuluu?', () => [1, 2, 3, 4].map((n) => X.row(X.t(String(n), 18, { style: vari }) + X.lines(1, { w: W - 230, h: 50 }) + X.lines(1, { w: 190, h: 50 }), 10)).join(''), { gap: 1 });
    h += X.sec('Tarkista ennen kuvaamista.', () => sjekk(['Kysyin luvan.', 'Ääni kuuluu.', 'Järjestys on selvä.'], 44));
  } else {
    h += X.sec('Saako näin tehdä? Ympyröi vastaus.', () => kaksi(rng, puolet(B.LUPA, v + 1, 1, 2), ['kyllä', 'ei'], { h: 42, calc: 'lupa' }), { gap: 4 });
    h += X.sec('Suunnittele kuuden kuvan tarina. Anna sille nimi.', () => linje('nimi', { lw: 60, h: 50 }) + X.grid(ruudut(6, third, 78, []), 3, 6), { gap: 3 });
    h += X.sec('Missä kuvissa puhutaan? Kirjoita kaksi repliikkiä.', () => X.lines(2, { h: 50 }));
    h += X.sec('Mitä ääniä tarvitset? Miten teet ne itse?', () => X.lines(1, { h: 50 }));
  }
  X.note('Tarinan voi tehdä millä tahansa laitteella, jolla saa otettua kuvia ja nauhoitettua ääntä, tai paperille ja esittää sen itse. Kun kuvassa on ihminen, häneltä kysytään lupa kuvaamiseen ja erikseen näyttämiseen. Lapsen kuvan julkaisemisesta päättää huoltaja.');
  return h;
}

/* ================================================================ G2-013 before and after a film */
function elokuva({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Ennen elokuvaa: Mitä luulet, mistä se kertoo?', () => X.lines(1, { h: 54 }));
    h += X.sec('Mitä sana tarkoittaa? Kirjoita oikea numero.', () => parit(rng, X.rot(B.FILMISANA, v).slice(0, 3), { lw: 200, fs2: 17, h: 44, calc: 'sana' }));
    h += X.sec('Elokuvan jälkeen: Piirrä päähenkilö ja hänen ilmeensä.', () => X.row(felt('', W - 210, 190) + X.col(B.ILMEET.map((s) => X.row(ring(24) + X.t(s, 18), 10)).join(''), 10, 'width:190px'), 20));
    h += X.sec('Mitä päähenkilö halusi?', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Kumpi kertoo syyn? Ympyröi se.', () => kumpi(rng, step(B.MIELIPIDE, v, 3, 1, 'm'), 'syy', { fs: 16, vertical: true }), { gap: 5 });
    h += X.sec('Kerro elokuvasta. Kirjoita tukisanoja.', () => X.grid(['kuka', 'missä', 'mikä meni pieleen', 'mitä tapahtui', 'miten päättyi', 'mikä oli parasta'].map((s) => X.col(X.t(s, 17, { style: vari }) + X.lines(1, { w: H2, h: 52 }), 0)), 2, 4));
    h += X.sec('Mitä mieltä olet? Kerro myös syy.', () => X.lines(2, { h: 52 })); X.pushKey(`${X.page().sec}a`, 'oma mielipide ja sana koska');
  } else {
    h += X.sec('Kirja vai elokuva? Ympyröi vastaus.', () => kaksi(rng, X.rot(B.VERTAA, v).slice(0, 5).map(([s, k]) => [s, k === 'kirja']), ['kirja', 'elokuva'], { w: 380, fs: 17, h: 44, calc: 'vertaa' }), { gap: 4 });
    h += X.sec('Vertaa elokuvaa ja kirjaa. Mitä samaa, mitä eri tavalla?', () => X.row(['samaa', 'eri tavalla'].map((s) => X.col(X.t(s, 17, { style: vari }) + X.lines(2, { w: H2, h: 52 }), 1)).join(''), 10));
    h += X.sec('Kummasta pidit enemmän? Aloita: Pidin enemmän …', () => X.lines(2, { h: 52 })); X.pushKey(`${X.page().sec}a`, 'oma mielipide ja sana koska');
    h += X.sec('Mitä kysyisit elokuvan tekijältä?', () => X.lines(1, { h: 52 }));
  }
  X.note('Sivu sopii mihin tahansa lasten elokuvaan. Tarkista ikäraja ja katso elokuva itse ennen luokkaa. Kirja ja elokuva voivat kertoa saman tarinan eri tavoin; mielipiteitä on monta, mutta jokaiselle kerrotaan syy.');
  return h;
}

/* ================================================================ G2-014 the rules of a game */
/** a board of 16 squares in two rows; a = jump on by two, b = wait. blank = the child decides what the squares do */
function lauta(F, o = {}) {
  const g = 6, c = Math.floor((W - 10 - 7 * g) / 8), H = 2 * c + 34, sq = [];
  for (let i = 0; i < 16; i++) {
    const r = i < 8 ? 0 : 1, k = i < 8 ? i : 15 - i, x = 5 + k * (c + g), y = 4 + r * (c + 26), a = !o.tyhja && i === F.a, b = !o.tyhja && i === F.b, end = i === 0 || i === 15;
    sq.push(`<rect x="${x}" y="${y}" width="${c}" height="${c}" rx="10" fill="${a ? T.tealSoft : b ? T.coralSoft : end ? T.cream : '#FFFFFF'}" stroke="${T.ink}" stroke-width="2"/><text x="${x + c / 2}" y="${y + (end ? 44 : a || b ? 30 : 46)}" text-anchor="middle" font-size="${end ? 17 : 24}" font-weight="800" fill="${T.ink}">${i === 0 ? 'lähtö' : i === 15 ? 'maali' : i}</text>`);
    if (a) sq.push(`<text x="${x + c / 2}" y="${y + 58}" text-anchor="middle" font-size="18" font-weight="800" fill="${T.teal}">+ 2</text>`);
    if (b) sq.push(`<text x="${x + c / 2}" y="${y + 58}" text-anchor="middle" font-size="17" font-weight="800" fill="${T.ink}">odota</text>`);
  }
  const x7 = 5 + 7 * (c + g) + c / 2;
  return svgBox(`<svg data-lcs-prim="game-board" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block"><path d="M${x7} ${4 + c + 2} V${c + 25}" stroke="${T.teal}" stroke-width="4"/>${sq.join('')}</svg>`, W, H);
}
function peli({ level, v }, rng) {
  const F = X.nth(B.PELI, v), S = B.SAANNOT; let h = '';
  const sel = () => X.small('Ruutu + 2: siirry kaksi ruutua eteenpäin. Ruutu odota: jää yhdeksi kierrokseksi paikallesi.');
  if (level === 1) {
    h += X.sec(`Tutki pelilautaa. Pelin nimi on ${F.t}.`, () => lauta(F) + sel(), { gap: 5 });
    h += X.sec('Missä järjestyksessä vuoro etenee? Kirjoita numerot 1–4.', () => nummer(rng, [S[0], S[1], 'Siirrä nappulaa.', S[4]], 'jarjestys', { cols: 2, fs: 18 }));
    h += X.sec('Kuka voittaa? Ympyröi vastaus.', () => valg(rng, 'Se, joka on ensin maalissa.', X.rot(['Se, joka heittää ensin.', 'Se, joka odottaa eniten.', 'Se, jolla on suurin nappula.'], v).slice(0, 2), v % 3, { calc: 'voittaa' }));
    h += X.sec('Pelatkaa. Väritä ympyrä.', () => sjekk(['Odotin vuoroani.', 'Noudatin sääntöjä.', 'Kiitin pelistä.'], 46));
  } else if (level === 2) {
    const puuttuu = [1, 2, 4, 5, 2][(v - 1) % 5], y = F.a - 2 > 0 ? F.a - 2 : F.a - 1;
    h += X.sec(`Tutki pelilautaa. Pelin nimi on ${F.t}.`, () => lauta(F) + sel(), { gap: 5 });
    h += X.sec('Mihin ruutuun pääset? Kirjoita ruudun numero.', () => X.grid([[y, F.a - y, F.a + 2], [F.a + 2, 1, F.a + 3]].map(([p, n, r], i) => X.card(X.row(X.num(i) + `<div style="flex:1">${X.p(`Olet ruudussa ${p}. Heität ${n}.`, 226, 16, { lh: 21 })}</div>` + X.ans(r, { w: 46, h: 38, calc: 'ruutu:' + p + '+' + n }), 8, 'width:100%'), H2, 54, 'padding:0 10px;')), 2, 6));
    h += X.sec('Yksi sääntö puuttuu. Mikä? Ympyröi se.', () => tekst(S.map((s, i) => (i === puuttuu ? '__________' : s)).map((s) => (s === S[2] ? 'Siirrä nappulaa.' : s)), { fs: 16, numbers: true, read: false }) + valg(rng, puuttuu === 2 ? 'Siirrä nappulaa.' : S[puuttuu], X.rot(['Lue satu ääneen.', 'Pese kädet.', 'Piirrä uusi noppa.', 'Laula laulu.'], v).slice(0, 2), (v + 1) % 3, { calc: 'puuttuu' }), { gap: 5 });
  } else {
    h += X.sec('Kumpi sääntö on selvä? Ympyröi se.', () => kumpi(rng, step(B.SELVA, v, 2, 1, 's'), 'selva', { fs: 16, vertical: true }), { gap: 4 });
    h += X.sec('Tee oma peli. Piirrä kahteen ruutuun merkki.', () => lauta(F, { tyhja: 1 }));
    h += X.sec('Mitä merkit tarkoittavat? Kirjoita kaksi sääntöä.', () => X.lines(2, { h: 46 })); X.pushKey(`${X.page().sec}a`, 'esimerkiksi: Heitä uudestaan. Palaa kaksi ruutua taaksepäin.');
    h += X.sec(X.nth(B.UUSI, v), () => X.lines(1, { h: 50 }));
  }
  X.note('Peliin tarvitaan yksi noppa ja jokaiselle nappula. Maaliin pääsee, vaikka heitto olisi liian suuri. Säännöt kirjoitetaan käskyinä: Heitä. Siirrä. Odota. Kun ryhmä muuttaa sääntöä, siitä sovitaan yhdessä ennen peliä.');
  return h;
}

/* ================================================================ G2-730 key word cards for a talk */
function kortti({ level, v }, rng) {
  const F = X.nth(B.KORTTI, v); let h = '';
  const teksti = () => tekst(F.x, { t: F.t, p: F.p, sz: 88, fs: 17 });
  if (level === 1) {
    h += X.sec('Lue teksti.', teksti);
    h += X.sec('Mihin korttiin tukisanat kuuluvat? Kirjoita numero.', () => parit(rng, F.k, { lw: 170, fs2: 17, h: 44, calc: 'kortti' }));
    h += X.sec('Tee oma kortti. Piirrä tai kirjoita 1–3 tukisanaa.', () => X.row(['Aluksi', 'Lopuksi'].map((s) => X.col(X.t(s, 18, { style: vari }) + felt('', H2, 84), 2)).join(''), 10));
    h += X.sec('Kerro eläimestä korttien avulla.', () => sjekk(['Kerroin kerran.', 'Kerroin toisen kerran.'], 44));
  } else if (level === 2) {
    h += X.sec('Lue teksti. Alleviivaa tärkeät sanat.', teksti);
    h += X.sec('Kirjoita tukisanat kortteihin. Ei kokonaisia virkkeitä.', () => F.k.map(([a, b]) => X.card(X.row(`<div style="width:110px">${X.t(a, 18, { style: vari })}</div>` + X.lines(1, { w: W - 160, h: 48 }), 10), W, 56, 'padding:0 14px;')).join(''), { gap: 5 }); X.pushKey(`${X.page().sec}a`, F.k.map(([a, b]) => `${a}: ${b}`).join('; '));
    h += X.sec('Miten aloitat? Ympyröi paras aloitus.', () => valg(rng, F.a, X.rot(['En nyt oikein tiedä, mitä sanoisin.', 'Tämä on varmaan aika tylsä aihe.', 'Loppu.'], v).slice(0, 2), v % 3, { calc: 'aloitus' }));
    h += X.sec('Kirjoita viimeinen virkkeesi kuulijoille.', () => X.lines(1, { h: 52 })); X.pushKey(`${X.page().sec}a`, 'esimerkiksi: Kiitos! Onko teillä kysyttävää?');
  } else {
    h += X.sec('Mikä auttaa kuulijoita? Ympyröi vastaus.', () => kaksi(rng, puolet(B.ESITYS, v, 2, 1), ['auttaa', 'ei auta'], { h: 44, calc: 'auttaa' }), { gap: 4 });
    h += X.sec('Valitse oma aihe. Tee neljä tukisanakorttia.', () => linje('aihe', { lw: 60, h: 50 }) + X.grid([1, 2, 3, 4].map((n) => X.card(X.row(X.t(String(n), 20, { style: vari }) + X.lines(2, { w: H2 - 60, h: 48 }), 10), H2, 106, 'padding:0 14px;')), 2, 6), { gap: 4 });
    h += X.sec('Kirjoita aloitus, joka saa kuulijat kiinnostumaan.', () => X.lines(2, { h: 52 })); X.pushKey(`${X.page().sec}a`, `esimerkiksi: ${F.a}`);
    h += X.sec('Harjoittele. Kaveri ottaa ajan ja kuuntelee.', () => sjekk(['Katsoin kuulijaa.', 'Puhuin rauhassa.', 'Käytin vain kortteja.'], 44));
  }
  X.note('Tukisana on muistilappu puhujalle, ei teksti luettavaksi: yhdestä kolmeen sanaa korttia kohti. Kahden minuutin esitys riittää. Pienessä ryhmässä tai videolla esittäminen on yhtä hyvä tapa, jos luokan edessä puhuminen jännittää.');
  return h;
}

/* ================================================================ G2-879 publishing one's own text */
const kansi = (w, hh) => X.card(X.col(X.small('kirjan nimi') + X.lines(1, { w: w - 40, h: 50 }) + `<div data-lc-open="1" style="height:${hh - 150}px"></div>` + X.small('kirjoittaja ja kuvittaja') + X.lines(1, { w: w - 40, h: 50 }), 2), w, hh, 'padding:0 20px;');
function julkaise({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Mitä kirjassa on? Kirjoita oikea numero.', () => parit(rng, step(B.KIRJANTEKO, v, 4, 1, 'k'), { lw: 190, fs2: 17, h: 42, calc: 'osa' }));
    h += X.sec('Tee kirjallesi kansi. Muista tekijän nimi.', () => `<div style="display:flex;justify-content:center">${kansi(420, 292)}</div>`);
    h += X.sec('Missä haluat näyttää tekstisi? Sinä päätät.', () => X.row(B.JULKAISU.map(([a]) => X.cream(X.row(ring(26) + X.t(a, 17), 8), third, 50, 'padding:0 12px;')).join(''), 8));
  } else if (level === 2) {
    h += X.sec('Kumpi on valmis julkaistavaksi? Ympyröi se.', () => kumpi(rng, step(B.VALMIS, v, 2, 1, 'v'), 'valmis', { fs: 17, vertical: true, read: false }), { gap: 5 });
    h += X.sec('Valmistele oma tekstisi. Väritä, kun kohta on tehty.', () => X.grid(['Luin tekstin ääneen.', 'Korjasin virheet.', 'Kirjoitin puhtaaksi.', 'Merkitsin nimeni.'].map((s) => X.cream(X.row(ring(26) + X.t(s, 17), 10), H2, 44, 'padding:0 14px;')), 2, 6));
    h += X.sec('Missä julkaiset tekstin? Miksi siellä?', () => X.small(B.JULKAISU.map((x) => x[0]).join(', ') + ' vai jokin muu paikka') + X.lines(2, { h: 54 }), { gap: 2 });
    h += X.sec('Kirjoita kyltti tekstisi viereen.', () => X.card(X.col([['tekstin nimi', 120], ['kirjoittaja', 120], ['kuvittaja', 120]].map(([s, w]) => linje(s, { lw: w, w: W - 60, h: 48 })).join(''), 0), W, 168, 'padding:0 22px;'));
  } else {
    const L = step(B.TEKIJAT, v, 4, 1, 't'), nro = [3, 5, 8, 11], R = L.slice().sort((a, b) => a[0].localeCompare(b[0], 'fi'));
    h += X.sec('Tee luokan kirjaan kirjoittajaluettelo. Kirjoita nimet aakkosjärjestykseen.', () => bank(L.map((x) => x[0]), { fs: 19, h: 40 }) + R.map((x, i) => X.row(X.open(x[0], X.lines(1, { w: 210, h: 48, write: x[0] }), 'jarjestys:' + (i + 1)) + X.t(x[1], 18) + '<span style="flex:1"></span>' + X.t(String(nro[i]), 18), 14, `width:${W - 20}px`)).join(''), { gap: 2 });
    h += X.sec('Mikä palaute auttaa kirjoittajaa? Ympyröi se.', () => kumpi(rng, step(B.PALAUTE, v, 3, 1, 'p'), 'palaute', { fs: 16, vertical: true }), { gap: 4 });
    h += X.sec('Esittele tekstisi. Kirjoita kaksi virkettä itsestäsi.', () => X.lines(2, { h: 52 })); X.pushKey(`${X.page().sec}a`, 'esimerkiksi: Olen Ilo ja asun rannalla. Kirjoitan mieluiten eläimistä.');
  }
  X.note('Kirjoittaja päättää, julkaistaanko teksti, missä ja millä nimellä. Teksti voi mennä luokan kirjaan, seinälle tai lukuhetkeen, tai se jää omaan vihkoon. Verkkoon lapsen teksti ja nimi viedään vain huoltajan luvalla.');
  return h;
}

const PAGES = {
  'G2-729': { fn: puhe, mode: 'matching', short: 'puhekieli ja kirjakieli', aim: 'Oppilas huomaa, miten puhe ja kirjoitettu kieli eroavat.', hint: 'Sanokaa lause ensin niin kuin kotona. Miltä se näyttäisi kirjassa?' },
  'G2-182': { fn: murre, mode: 'matching', short: 'murteet', aim: 'Oppilas kuuntelee, miten eri puolilla Suomea puhutaan.', hint: 'Lukekaa lauseet ääneen. Kuka teidän suvussanne sanoo näin?' },
  'G2-011': { fn: kielet, mode: 'matching', short: 'kieliä ympärilläni', aim: 'Oppilas huomaa, mitä kieliä ympärillä kuuluu ja näkyy.', hint: 'Etsikää kotoa pakkaus tai ohje, jossa on monta kieltä.' },
  'G2-979': { fn: ele, mode: 'matching', short: 'eleet ja ilmeet', aim: 'Oppilas kertoo, mitä eleet, ilmeet ja asento voivat viestiä.', hint: 'Esittäkää ele peilin edessä. Mitä kasvot tekevät samaan aikaan?' },
  'G2-658': { fn: aani, mode: 'matching', short: 'äänenkäyttö', aim: 'Oppilas valitsee tilanteeseen sopivan äänen ja painottaa oikeaa sanaa.', hint: 'Sanokaa sama lause niin kuin kuiskaisitte, ja niin kuin tuulisi kovasti.' },
  'G2-012': { fn: digi, mode: 'matching', short: 'digitarina', aim: 'Oppilas suunnittelee kuvista ja äänistä pienen tarinan.', hint: 'Kertokaa tarina ensin ääneen. Montako kuvaa se tarvitsee?' },
  'G2-013': { fn: elokuva, mode: 'matching', short: 'elokuva', aim: 'Oppilas kertoo elokuvasta ja perustelee mielipiteen.', hint: 'Pysäyttäkää elokuva kerran ja kysykää: Mitä nyt tapahtuu?' },
  'G2-014': { fn: peli, mode: 'matching', short: 'pelin säännöt', aim: 'Oppilas lukee, noudattaa ja kirjoittaa pelin sääntöjä.', hint: 'Lukekaa säännöt ääneen ennen peliä ja selittäkää ne toisillenne.' },
  'G2-730': { fn: kortti, mode: 'matching', short: 'esitys tukisanoilla', aim: 'Oppilas pitää lyhyen esityksen tukisanakorttien avulla.', hint: 'Kääntäkää kortti, kertokaa siitä ja kääntäkää seuraava. Älkää lukeko.' },
  'G2-879': { fn: julkaise, mode: 'matching', short: 'oma teksti esille', aim: 'Oppilas julkaisee oman tekstin ja merkitsee siihen tekijät.', hint: 'Kysykää kirjoittajalta: Kenen haluat lukevan tämän?' },
};
module.exports = { PAGES, build: D.builder(PAGES), lapsi };
