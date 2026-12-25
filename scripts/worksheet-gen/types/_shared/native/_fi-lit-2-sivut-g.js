/**
 * _fi-lit-2-sivut-g.js: Finnish 2. luokka, «Yhdyssanat» and «Sanat»: G3-449, G2-001, 724, 983.
 * Texts: data/literacy/fi-lit-2-sanat.js.
 */
'use strict';
const D = require('./_fi-lit-2-osat.js');
const { X, W, T, esc, H2, pc, ppick, wpick, rowCard, tekst, parit, step, linje, mix, hull, hullskriv, velg, rett, bank, RM, fri } = D;
const B = require('../../../data/literacy/fi-lit-2-sanat.js');
const vari = `color:${T.teal}`;
/** a card with a picture, a word and two words to circle */
const kuvaSana = (rng, items, calc, flip) => { const pos = X.positions(rng, items.length, 2).map((p) => (flip ? 1 - p : p)); return X.grid(items.map(([w, r, x], i) => X.card(X.row(pc(w, 62) + X.col(X.t(w, 20) + wpick(rng, r, [x], pos[i], { fs: 18, h: 34, minW: 60, pad: 9, gap: 8, calc: calc + ':' + w }), 5), 12), H2, 84, 'padding:0 12px;')), 2, 7); };
/** a short riddle or clue and its options on one row */
const vihje = (rng, items, calc, o = {}) => { const n = items[0].length - 1, pos = X.positions(rng, items.length, n).map((p) => (o.flip ? n - 1 - p : p)); return items.map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[0], 18), 10) + `<div style="padding-left:28px">${wpick(rng, x[1], x.slice(2), pos[i], { fs: 18, h: 34, minW: 90, gap: 12, calc: calc + ':' + x[0] })}</div>`, 5), W, o.h || 78, 'padding:0 12px;')).join(''); };

/* ================================================================ G3-449 the last part tells what it is */
function viimeinen({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Kysy: Mikä se on? Ympyröi sanan viimeinen osa.', () => kuvaSana(rng, step(B.OSA.filter((x) => D.P[x[0]]), v, 4, 2, 'o'), 'osa', [0, 2, 4].includes(v % 5)));
    h += X.sec('Ympyröi oikea sana.', () => vihje(rng, step(B.MIKA, v, 3, 1, 'm'), 'mika', { flip: [3, 4].includes(v % 5) }), { gap: 5 });
    h += X.sec('Kirjoita kaksi sanaa, joiden viimeinen osa on sama.', () => { const G = X.nth(B.PERHE, v); return X.small(`Esimerkiksi ${G[2][0]} ja ${G[2][1]} ovat molemmat ${G[0]}.`) + X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10); });
  } else if (level === 2) {
    const two = step(B.PARI, v, 2, 1, 'p');
    h += X.sec('Samat osat, eri sana. Kirjoita oikea numero.', () => parit(rng, two.flatMap(([a, b, c, d]) => [[a, b], [c, d]]), { lw: 190, fs2: 17, h: 42, calc: 'pari' }));
    h += X.sec('Yksi sana ei kuulu joukkoon. Ympyröi se.', () => { const L = step(B.JOUKKO, v, 3, 1, 'j'), pos = X.positions(rng, 3, 4); return L.map((x, i) => rowCard(i, wpick(rng, x[2], x[1], pos[i], { fs: 17, h: 36, pad: 10, gap: 10, calc: 'joukko:' + x[0] }), 50)).join(''); }, { gap: 5 });
    h += X.sec('Mikä sana se on? Kirjoita yhdyssana.', () => hullskriv(step(B.RAKENNA, v, 3, 1, 'r').map((x) => [x[0], x[3]]), { lw: 210, fs: 18, calc: 'rakenna' }), { gap: 5 });
  } else {
    h += X.sec('Kumpi sana sopii virkkeeseen? Ympyröi se.', () => hull(rng, step(B.PARILAUSE, v, 4, 1, 'l').map((x) => [x[0], x[1], [x[2]]]), { w: 262, fs: 17, ofs: 16, calc: 'lause' }), { gap: 5 });
    h += X.sec('Rakenna osista sana, joka sopii selitykseen.', () => step(B.RAKENNA, v + 2, 3, 1, 'r').map(([s, a, b, r], i) => rowCard(i, X.col(X.t(s, 17) + X.small(X.nth([`${a} + ${b}`, `${b} + ${a}`], v + i)), 1, 'width:300px;margin-right:auto') + X.open(r, X.lines(1, { w: 190, h: 48, write: r }), 'rakenna:' + s), 56)).join(''), { gap: 5 });
    h += X.sec('Keksi oma yhdyssana. Piirrä se ja selitä, mikä se on.', () => X.draw('', 118) + X.word1('Se on', { h: 54 }));
  }
  X.note('Yhdyssanan viimeinen osa kertoo tavallisesti, mikä se on, ja alku tarkentaa sitä: jalkapallo on pallo. Poikkeuksiakin on: pesukarhu ei ole karhu eikä sateenvarjo varjo. Siksi osien paikkaa ei voi vaihtaa niin, että merkitys säilyy: lautapeli on peli, mutta pelilauta on lauta.');
  return h;
}

/* ================================================================ G2-001 one word or two */
function yhteen({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Kumpi on kirjoitettu oikein? Ympyröi se.', () => { const L = step(B.ARKI, v, 6, 2, 'a'), pos = X.positions(rng, 6, 2); X.names(L.map((x) => x[2])); return X.grid(L.map(([a, b, p], i) => X.card(X.row(pc(p, 62) + wpick(rng, a, [b], pos[i], { fs: 17, h: 34, minW: 150, gap: 6, vertical: true, calc: 'arki:' + a }), 14), H2, 84, 'padding:0 14px;')), 2, 6); });
    const [a, b, c, d] = X.nth(B.ERO, v);
    h += X.sec('Mitä sana tarkoittaa? Kirjoita oikea numero.', () => parit(rng, [[a, b], [c, d]], { lw: 210, fs: 18, fs2: 18, calc: 'ero' }));
    h += X.sec('Sano sanat ääneen. Piirrä molemmat.', () => X.row([a, c].map((s) => X.col(X.small(s) + D.felt('', H2, 92), 3)).join(''), 10));
  } else if (level === 2) {
    const two = step(B.ERO, v, 2, 1, 'e');
    h += X.sec('Mitä sana tarkoittaa? Kirjoita oikea numero.', () => parit(rng, two.flatMap(([a, b, c, d]) => [[a, b], [c, d]]), { lw: 210, fs2: 17, h: 42, calc: 'ero' }));
    h += X.sec('Kumpi sopii? Ympyröi se.', () => vihje(rng, step(fri(B.VALITSE, two.map((x) => x[0])).length >= 3 ? fri(B.VALITSE, two.map((x) => x[0])) : B.VALITSE, v, 3, 1, 'v').map((x) => [x[0].replace('_', '____'), x[1], x[2]]), 'valitse', { h: 76 }), { gap: 5 });
    h += X.sec('Kirjoita oikein: yhteen tai erikseen.', () => X.grid(step(B.ARKI.filter((x) => x[1].length < 13), v, 4, 1, 'a').map(([a, b]) => X.card(X.row(`<div style="width:112px">${X.t(b, 17, { read: false, style: 'text-decoration:underline wavy #D9694F 2px;text-underline-offset:5px' })}</div>` + D.arrow + X.open(a, X.lines(1, { w: 150, h: 48, write: a }), 'rett:' + b), 8), H2, 58, 'padding:0 10px;')), 2, 6));
  } else {
    const [t, l, e] = X.nth(B.TEKSTI, v);
    h += X.sec('Kolmessa kohdassa on virhe: yhteen vai erikseen?', () => tekst(l, { t, fs: 18, read: false }));
    h += X.sec('Kirjoita kohdat oikein.', () => X.grid(e.map((x) => X.open(x[1], X.lines(1, { w: H2, h: 48, write: x[1] }), 'teksti:' + x[0])), 2, 6));
    h += X.sec('Kumpi sopii? Yhdyssanassa taipuu vain loppuosa.', () => hull(rng, step(B.TAIPUU, v, 4, 1, 't').map((x) => [x[1], x[2], [x[3]]]), { w: 230, fs: 17, ofs: 16, calc: 'taipuu' }), { gap: 5 });
    const [a, , c] = X.nth(B.ERO, v + 3);
    h += X.sec(`Mitä eroa on sanoilla ${a} ja ${c}?`, () => X.lines(2, { h: 50 })); X.pushKey(`${X.page().sec}a`, X.nth(B.ERO, v + 3).reduce((s, x, i) => s + ['', ': ', '; ', ': '][i] + x, ''));
  }
  X.note('Yhdyssanassa on yksi pääpaino: ISOäiti. Sanaliitossa kumpikin sana saa oman painonsa: ISO ÄIti. Sano siis sana ääneen. Yhdyssanasta taipuu yleensä vain viimeinen osa (isoäidin), sanaliitosta molemmat sanat (ison äidin).');
  return h;
}

/* ================================================================ G2-724 one word, two meanings */
function merkitys({ level, v }, rng) {
  const K = step(B.KAKSI, v, level === 1 ? 4 : 5, 2, 'k'); let h = '';
  const arvoitus = (list, calc) => { const pos = X.positions(rng, list.length, 3), all = B.KAKSI.map((x) => x[0]); return list.map((x, i) => rowCard(i, `<div style="width:340px;margin-right:auto">${X.p(`${x[1]} – ${x[3]}`, 340, 17, { lh: 22 })}</div>` + wpick(rng, x[0], X.rot(all.filter((w) => w !== x[0]), v + i * 3).slice(0, 2), pos[i], { fs: 17, h: 34, minW: 54, gap: 7, calc: calc + ':' + x[0] }), 50)).join(''); };
  if (level === 1) {
    h += X.sec('Mitä sana tarkoittaa virkkeessä? Ympyröi vastaus.', () => { const pos = X.positions(rng, 4, 2); return K.map((x, i) => { const s = (v + i) % 2; return X.card(X.col(X.row(X.num(i) + X.t(x[s ? 4 : 2], 19) + X.small(`(${x[0]})`), 10) + `<div style="padding-left:28px">${wpick(rng, x[s ? 3 : 1], [x[s ? 1 : 3]], pos[i], { fs: 17, h: 34, minW: 120, gap: 12, calc: 'merkitys:' + x[0] })}</div>`, 5), W, 78, 'padding:0 12px;'); }).join(''); }, { gap: 5 });
    const x = X.nth(fri(B.KAKSI, K.map((q) => q[0])), v);
    h += X.sec(`Sanalla ${x[0]} on kaksi merkitystä. Piirrä molemmat.`, () => X.row([x[1], x[3]].map((s) => X.col(X.small(s) + D.felt('', H2, 100), 3)).join(''), 10));
    h += X.sec(`Kirjoita virke, jossa on sana ${x[0]}.`, () => X.lines(1, { h: 54 })); X.pushKey(`${X.page().sec}a`, `esimerkiksi: ${x[2]}`);
  } else if (level === 2) {
    const two = K.slice(0, 2);
    h += X.sec(`Mitä sanat ${two[0][0]} ja ${two[1][0]} tarkoittavat? Kirjoita numero.`, () => { const it = two.flatMap((x) => [[x[1], x[2], x[0]], [x[3], x[4], x[0]]]); let q = parit(rng, it.map((x) => [x[0], x[1]]), { lw: 236, fs: 17, fs2: 18, h: 44, calc: 'sana' }); return q; });
    h += X.sec('Mikä sana sopii molempiin? Ympyröi se.', () => arvoitus(K.slice(2, 5), 'molemmat'), { gap: 5 });
    const x = X.nth(fri(B.KAKSI, K.map((q) => q[0])), v);
    h += X.sec(`Kirjoita kaksi virkettä sanasta ${x[0]}.`, () => [x[1], x[3]].map((s) => X.small(s) + X.lines(1, { h: 50 })).join(''), { gap: 2 }); X.pushKey(`${X.page().sec}a`, `esimerkiksi: ${x[2]} ${x[4]}`);
  } else {
    h += X.sec('Sana kuusi taipuu kahdella tavalla. Lue.', () => X.row([['puu', 'yksi kuusi, kaksi kuusta'], ['luku 6', 'kuusi euroa, ilman kuutta euroa']].map(([a, b]) => X.cream(X.col(X.t(a, 18, { style: vari }) + X.t(b, 16), 1), H2, 58, 'padding:0 14px;')).join(''), 10));
    h += X.sec('Kumpi sopii? Ympyröi se.', () => hull(rng, step(B.KUUSI, v, 4, 1, 'q').map((x) => [x[0], x[1], [x[2]]]), { w: 380, fs: 18, ofs: 18, h: 48, calc: 'kuusi' }), { gap: 5 });
    h += X.sec('Mikä sana sopii molempiin? Kirjoita se.', () => hullskriv(fri(K, 'kuusi').slice(0, 3).map((x) => [`${x[1]} – ${x[3]}`, x[0]]), { fs: 17, lw: 150, h: 52, calc: 'molemmat' }), { gap: 5 });
    h += X.sec('Valitse yksi sana. Kirjoita kaksi eri virkettä.', () => X.lines(2, { h: 52 }));
  }
  X.note('Samalta näyttävällä sanalla voi olla kaksi merkitystä. Muu virke kertoo, kummasta on kyse. Joskus taivutus paljastaa eron: puista sanotaan kaksi kuusta, luvusta 6 sanotaan ilman kuutta.');
  return h;
}

/* ================================================================ G2-983 exact describing words */
function kuvaile({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Mikä se on? Ympyröi oikea kuva.', () => { const L = step(B.ARVOITUS, v, 4, 1, 'a'), pos = X.positions(rng, 4, 3); return L.map((x, i) => rowCard(i, `<div style="width:270px;margin-right:auto">${X.p(x[0], 270, 18, { lh: 23 })}</div>` + ppick(rng, x[1], x.slice(2), pos[i], { sz: 52, calc: 'arvoitus:' + x[0] }), 68)).join(''); }, { gap: 5 });
    h += X.sec('Kumpi kertoo tarkemmin? Ympyröi se.', () => { const L = step(B.TARKKA, v, 3, 1, 't'), pos = X.positions(rng, 3, 2); return L.map((x, i) => rowCard(i, wpick(rng, x[0], [x[1]], pos[i], { fs: 18, h: 35, minW: 160, gap: 14, calc: 'tarkka:' + x[0] }), 48)).join(''); }, { gap: 5 });
    const k = X.nth(B.KUVAA, v);
    h += X.sec('Millainen se on? Kirjoita kaksi kuvailevaa sanaa.', () => X.row(pc(k, 84) + X.col(X.lines(1, { w: W - 100, h: 54 }) + X.lines(1, { w: W - 100, h: 54 }), 4), 14));
  } else if (level === 2) {
    h += X.sec('Kuvaileva sana saa saman päätteen. Ympyröi oikea.', () => hull(rng, step(B.PAATE, v, 5, 1, 'p').map((x) => [x[1], x[2], [x[3], x[4]]]), { w: 226, fs: 17, ofs: 16, h: 50, calc: 'paate' }), { gap: 5 });
    h += X.sec('Kerro tarkemmin. Kirjoita virke uudestaan.', () => step(B.TYLSA, v, 2, 1, 'y').map((x) => X.t(x[0], 19) + X.open('esimerkiksi: ' + x[1], X.lines(1, { h: 52 }), 'tylsa:' + x[0])).join(''), { gap: 2 });
    h += X.sec('Tee arvoitus. Käytä kolmea kuvailevaa sanaa.', () => bank(step(B.SANOJA, v, 5, 1, 's'), { fs: 17, h: 40 }) + X.word1('Se on', { h: 54 }) + X.word1('Mikä se on?', { h: 54 }), { gap: 4 });
  } else {
    h += X.sec('Kirjoita sana oikeassa muodossa.', () => hullskriv(step(B.PAATE, v + 2, 5, 1, 'p').map((x) => [`${x[1]} (${x[0]})`, x[2]]), { fs: 18, lw: 170, h: 52, calc: 'paate' }), { gap: 5 });
    h += X.sec('Vaihda tylsä sana tarkempaan. Kirjoita virke.', () => step(B.TYLSA, v + 2, 2, 1, 'y').map((x) => X.t(x[0], 19) + X.open('esimerkiksi: ' + x[1], X.lines(1, { h: 52 }), 'tylsa:' + x[0])).join(''), { gap: 2 });
    h += X.sec('Kuvaile esine. Älä kerro nimeä: kaveri arvaa.', () => X.lines(3, { h: 52 }));
  }
  X.note('Tarkka kuvaileva sana kertoo, miltä asia näyttää, tuntuu, kuulostaa tai maistuu. Kuvaileva sana taipuu samassa muodossa kuin sana, jota se kuvailee: punaisessa pallossa, punaisella pallolla.');
  return h;
}

const PAGES = {
  'G3-449': { fn: viimeinen, mode: 'missing_word', short: 'viimeinen osa', aim: 'Oppilas tietää, että yhdyssanan viimeinen osa kertoo, mikä asia on kyseessä.', hint: 'Kysykää ensin: Mikä se on? Vasta sitten: Millainen tai minkä?' },
  'G2-001': { fn: yhteen, mode: 'missing_word', short: 'yhteen vai erikseen', aim: 'Oppilas erottaa yhdyssanan kahdesta sanasta merkityksen ja painon avulla.', hint: 'Sanokaa sana ääneen ja taputtakaa paino. Yksi vahva kohta, yksi sana.' },
  'G2-724': { fn: merkitys, mode: 'matching', short: 'kaksi merkitystä', aim: 'Oppilas päättelee virkkeestä, kumpaa sana tarkoittaa.', hint: 'Lukekaa koko virke ja kysykää: Voiko tämä olla puu? Voiko tämä olla luku?' },
  'G2-983': { fn: kuvaile, mode: 'missing_word', short: 'kuvailevat sanat', aim: 'Oppilas kuvailee tarkoilla sanoilla ja taivuttaa ne oikein.', hint: 'Kysykää: Näkeekö lukija nyt saman kuin sinä? Mitä puuttuu?' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
