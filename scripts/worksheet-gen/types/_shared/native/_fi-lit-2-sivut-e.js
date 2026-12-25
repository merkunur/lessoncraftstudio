/**
 * _fi-lit-2-sivut-e.js: Finnish 2. luokka, «Kirjojen maailma» and «Satuja, runoja ja kieliä kiemuroilla»: G2-889, 663, 665, 716, 666, 982,
 * G2-007, 674, 768, 675, G2-008. Texts: data/literacy/fi-lit-2-kirjat.js and fi-lit-2-sadut.js.
 */
'use strict';
const D = require('./_fi-lit-2-osat.js');
const { X, W, T, esc, H2, pc, third, wpick, rowCard, tekst, kys, parit, valg, start, step, ring, sjekk, nummer, linje, face, mix, bryt, Z } = D;
const K = require('../../../data/literacy/fi-lit-2-kirjat.js'), S = require('../../../data/literacy/fi-lit-2-sadut.js');
const vari = `color:${T.teal}`;
const rivi = (i, s, sanat, r, calc, o = {}) => rowCard(i, `<div style="width:${o.w || 390}px;margin-right:auto">${X.p(s, o.w || 390, o.fs || 18, { lh: 22 })}</div>` + X.pick(sanat, r, { fs: 16, h: 33, minW: 44, pad: 10, gap: 7, calc: calc + ':' + s }), o.h || 46);

/* ================================================================ G2-889 two versions */
function versiot({ level, v }, rng) {
  const F = X.nth(K.VERSIOT, v); let h = '';
  const kortti = (k, l) => { const rows = bryt(l, 36), lh = 23 - Math.round(Z.t * 0.6); return X.cream(X.col(X.t(`Satu ${k}`, 20, { style: vari, read: false }) + rows.map((s) => X.t(s, 16, { style: `line-height:${lh}px` })).join(''), 0), H2, Math.max(bryt(F.a, 36).length, bryt(F.b, 36).length) * lh + 46, 'padding:0 14px;align-items:flex-start;padding-top:8px;', ' data-no-text="1"'); };
  const sadut = () => X.row(kortti('A', F.a) + kortti('B', F.b), 10, 'align-items:stretch');
  h += X.sec(`Lue sama satu kahdella tavalla: ${F.t}.`, sadut);
  if (level === 1) {
    h += X.sec('Kummassa sadussa näin on? Ympyröi A tai B.', () => mix(rng, F.vaite.filter((x) => x[1] !== 'molemmat')).map(([s, r], i) => rivi(i, s, ['A', 'B'], r === 'A' ? 0 : 1, 'kumpi')).join(''), { gap: 5 });
    h += X.sec('Piirrä kohta, joka on erilainen.', () => X.row(['A', 'B'].map((k) => D.felt(k, H2, 130)).join(''), 10));
  } else if (level === 2) {
    h += X.sec('Mikä on erilaista? Kirjoita taulukkoon.', () => X.row(`<div style="width:190px"></div>` + ['A', 'B'].map((k) => D.hode('Satu ' + k, 226, { h: 32, fs: 18 })).join(''), 10) + F.ero.map(([q, a, b]) => X.row(`<div style="width:190px">${X.p(q, 186, 17, { lh: 21 })}</div>` + X.open(a, X.lines(1, { w: 226, h: 52, write: a }), 'A:' + q) + X.open(b, X.lines(1, { w: 226, h: 52, write: b }), 'B:' + q), 10)).join(''), { gap: 4 });
    h += X.sec('Mikä on samaa? Kirjoita yksi asia.', () => X.open(F.samaa || F.vaite.filter((x) => x[1] === 'molemmat').map((x) => x[0]).join(' '), X.lines(2, { h: 52 }), 'samaa'));
  } else {
    h += X.sec('Kummassa näin on: A, B vai molemmat?', () => mix(rng, F.vaite).map(([s, r], i) => rivi(i, s, ['A', 'B', 'molemmat'], ['A', 'B', 'molemmat'].indexOf(r), 'kumpi', { h: 41, w: 330 })).join(''), { gap: 4 });
    h += X.sec('Kerro satu kolmannella tavalla. Muuta yksi asia.', () => X.lines(3, { h: 50 }));
  }
  X.note('Sama satu elää monena: jokainen kertoja muuttaa jotakin. Oppilas etsii, mikä muuttuu ja mikä pysyy. Sadut ovat suomalaista ja yleistä kansanperinnettä, kerrottu tähän uudestaan. Hölmöläiset ovat satuhahmoja, eivät oikeita ihmisiä.');
  return h;
}

/* ================================================================ G2-663 library */
function kirjasto({ level, v }, rng) {
  let h = '';
  const jarj = (l, calc) => { let idx; do { idx = mix(rng, [0, 1, 2, 3]); } while (idx.every((x, i) => x === i) || idx.every((x, i) => x === 3 - i)); return X.row(idx.map((k) => X.card(X.col(X.t(l[k], 19) + X.ans(k + 1, { w: 42, h: 36, calc: `${calc}:${l[k]}` }), 5, 'align-items:center'), (W - 24) / 4, 82, 'justify-content:center;')).join(''), 8); };
  if (level === 1) {
    h += X.sec('Mitä hyllyssä on? Kirjoita oikea numero.', () => parit(rng, step(K.HYLLY, v, 4, 2, 'h'), { lw: 200, fs: 18, fs2: 17, h: 48, calc: 'hylly' }));
    h += X.sec('Mistä hyllystä etsit? Ympyröi se.', () => { const L = step(K.TOIVE, v, 3, 2, 't'), pos = X.positions(rng, 3, 2); return L.map((x, i) => { const w = K.HYLLY.map((q) => q[0]).filter((q) => q !== x[1] && !/kuva|selko|ääni/.test(q + x[1]) || (q === 'sarjakuvat' && x[1] === 'tietokirjat') || (q === 'tietokirjat' && x[1] !== 'tietokirjat')); return X.card(X.col(X.row(X.num(i) + X.t(x[0], 18), 10) + `<div style="padding-left:30px">${wpick(rng, x[1], [rng.pick(w.filter((q) => q !== x[1]))], pos[i], { fs: 16, h: 33, pad: 11, gap: 10, calc: 'mista:' + x[0] })}</div>`, 4), W, 74, 'padding:0 12px;'); }).join(''); }, { gap: 6 });
    h += X.sec('Minkä kirjan haluat lainata? Piirrä kansi.', () => X.draw('', 140));
  } else if (level === 2) {
    const L = step(K.TOIVE.filter((x) => x[1] !== 'kuvakirjat' && x[1] !== 'selkokirjat'), v, 4, 2, 't');
    const n = [...new Set(L.map((x) => x[1]))], sanat = [...n, ...K.HYLLY.map((x) => x[0]).filter((x) => !n.includes(x) && !/kuvak|selko/.test(x))].slice(0, 4);
    h += X.sec('Mistä hyllystä etsit? Kirjoita kirjain.', () => X.cream(sanat.map((s, i) => X.t(`${'ABCD'[i]} ${s}`, 16)).join(''), W, 42, 'justify-content:space-around;padding:0 8px;') + L.map((x, i) => rowCard(i, `<div style="margin-right:auto">${X.t(x[0], 18)}</div>` + X.ans('ABCD'[sanat.indexOf(x[1])], { w: 48, h: 34, calc: 'hylly:' + x[0] }), 45)).join(''), { gap: 5 });
    h += X.sec('Kirjat ovat hyllyssä sukunimen mukaan. Numeroi kumpikin rivi 1–4.', () => jarj(X.nth(K.AAKKOSET, v), 'aakkoset') + jarj(X.nth(K.AAKKOSET, v + 2), 'aakkoset2'), { gap: 6 });
    h += X.sec('Mistä aiheesta etsit kirjaa? Kirjoita kaksi hakusanaa.', () => X.row([0, 1].map(() => X.lines(1, { w: H2, h: 54 })).join(''), 10));
  } else {
    h += X.sec('Sukunimet alkavat samalla kirjaimella. Numeroi 1–4.', () => jarj(X.nth(K.AAKKOSET, v + 5), 'aakkoset'));
    h += X.sec('Toimiiko tämä kirjastossa? Ympyröi vastaus.', () => D.oikein(rng, X.unpat(rng, step(K.TAVAT.filter((x) => x[1]), v, 2, 1, 'k').concat(step(K.TAVAT.filter((x) => !x[1]), v, 2, 1, 'k')).map((x) => [x[0], !!x[1]]), (x) => x[1]), { sanat: ['toimii', 'ei toimi'], w: 390, calc: 'tapa' }), { gap: 5 });
    h += X.sec('Et löydä kirjaa. Mitä kysyt kirjastossa?', () => X.lines(2, { h: 52 }));
    h += X.sec('Kirjoita kirjasta, jonka lainaat.', () => linje('kirjan nimi', { lw: 120 }) + linje('kirjailija', { lw: 120 }) + linje('palautan', { lw: 120 }), { gap: 3 });
  }
  X.note('Kaunokirjallisuus on hyllyssä kirjailijan sukunimen mukaan, tietokirjat aiheen mukaan numeroina. Eri kirjastoissa hyllyjen nimet voivat vaihdella. Selkokirja on kirjoitettu helposti luettavalla kielellä; se on hyvä valinta kenelle tahansa.');
  return h;
}

/* ================================================================ G2-665 reading diary */
function paivakirja({ level, v }, rng) {
  const F = X.nth(K.PAIVAKIRJA, v); let h = '';
  const malli = () => X.cream(X.col(X.t(`Lukupäiväkirja: ${F.n}`, 20, { style: vari, read: false }) + X.row([['päivä', F.pv, 90], ['kirja', F.k, 250], ['sivut', F.s, 90]].map(([a, b, w]) => `<div style="width:${w}px">${X.col(X.small(a) + X.t(b, 18), 1)}</div>`).join('') + face(F.m, 48), 14) + X.t(F.v, 18), 7), W, 134, 'padding:0 18px;');
  const kasvot = () => X.row([0, 1, 2].map((m) => face(m, 44)).join(''), 18);
  const oma = (n) => X.row(linje('päivä', { lw: 58, w: 230, h: 50 }) + linje('sivut', { lw: 58, w: 230, h: 50 }) + `<div style="margin-left:auto">${kasvot()}</div>`, 10) + linje('kirja', { lw: 58, h: 50 }) + (n ? X.lines(n, { h: 50 }) : '');
  if (level === 1) {
    h += X.sec('Lue sivu lukupäiväkirjasta.', malli);
    h += X.sec('Mitä sivulta selviää? Ympyröi vastaus.', () => kys(rng, F.q));
    h += X.sec('Täytä oma sivu. Väritä kasvot, jotka sopivat.', () => oma(0), { gap: 4 });
    h += X.sec('Piirrä kohta, jonka luit tänään.', () => X.draw('', 130));
  } else if (level === 2) {
    h += X.sec('Lue sivu lukupäiväkirjasta.', malli);
    h += X.sec('Täytä sivu, kun olet lukenut omaa kirjaasi.', () => oma(0), { gap: 4 });
    h += X.sec('Kirjoita yksi virke. Valitse alku.', () => X.cream(['Pidin siitä, kun…', 'Opin, että…', 'En ymmärtänyt…'].map((s) => X.t(s, 18)).join(''), W, 40, 'justify-content:space-around;') + X.lines(2, { h: 52 }), { gap: 5 });
    h += X.sec('Mitä luulet, että kirjassa tapahtuu seuraavaksi?', () => X.lines(2, { h: 52 }));
  } else {
    h += X.sec('Mielipide vai tosiasia? Ympyröi vastaus.', () => mix(rng, F.miel).map(([s, r], i) => rivi(i, s, ['mielipide', 'tosiasia'], r ? 0 : 1, 'miel', { w: 370 })).join(''), { gap: 5 });
    h += X.sec('Täytä sivu, kun olet lukenut omaa kirjaasi.', () => oma(0), { gap: 4 });
    h += X.sec('Kirjoita mielipiteesi kirjasta ja perustele se.', () => start('Minusta kirja', { h: 52 }) + start('koska', { h: 52 }) + X.lines(1, { h: 52 }), { gap: 3 });
    h += X.sec('Kenelle suosittelet kirjaa? Miksi?', () => X.lines(2, { h: 52 }));
  }
  X.note('Lukupäiväkirja on oppilaan oma: sitä ei korjata eikä arvostella. Kaikenlainen lukeminen kelpaa: tietokirja, sarjakuva, selkokirja, äänikirja ja kirja omalla äidinkielellä. Myös ”en pitänyt tästä” on hyvä vastaus, kun sen perustelee.');
  return h;
}

/* ================================================================ G2-716 author and illustrator */
function tekijat({ level, v }, rng) {
  const F = X.nth(K.KIRJA, v), G = X.nth(K.KIRJA, v + 2); let h = '';
  const kansi = (B, w, taka) => X.cream(X.col(X.t(B.t, 20, { style: vari }) + X.t(B.kirj, 17) + pc(B.p, 92) + X.small(`Kuvittanut ${B.kuv}`) + (taka ? '' : ''), 4, 'align-items:center'), w, 190, 'justify-content:center;border:2.5px solid ' + T.teal + ';');
  if (level === 1) {
    h += X.sec('Tutki kirjan kantta ja vastaa.', () => X.row(kansi(F, 300) + X.col([['Kuka kirjoitti kirjan?', F.kirj, F.kuv], ['Kuka teki kuvat?', F.kuv, F.kirj]].map((q, i) => X.card(X.col(X.row(X.num(i) + X.t(q[0], 18), 10) + wpick(rng, q[1], [q[2]], (v + i) % 2, { fs: 16, h: 33, pad: 9, gap: 6, calc: 'kuka:' + q[0] }), 6), W - 312, 91, 'padding:0 12px;')).join(''), 8), 12));
    h += X.sec('Mitä kukin tekee? Kirjoita oikea numero.', () => parit(rng, K.TEKIJA.map((x) => x.slice()), { lw: 180, fs: 18, fs2: 18, calc: 'tekija' }));
    h += X.sec('Ota lainakirja. Kuka sen teki? Kirjoita nimet.', () => linje('kirjailija', { lw: 110 }) + linje('kuvittaja', { lw: 110 }), { gap: 3 });
  } else if (level === 2) {
    h += X.sec('Tutki kantta. Kirjoita, kuka teki mitä.', () => X.row(kansi(F, 300) + X.col([['kirjailija', F.kirj], ['kuvittaja', F.kuv]].map(([s, a]) => X.col(X.t(s, 18, { style: vari }) + X.open(a, X.lines(1, { w: W - 312, h: 54, write: a }), s), 2)).join(''), 10), 12));
    h += X.sec('Kuka sanoo näin? Ympyröi vastaus.', () => mix(rng, step(K.TEKIJA2.filter((x) => x[1] !== 'kääntäjä'), v, 3, 2, 'k').concat([K.TEKIJA2.filter((x) => x[1] === 'kääntäjä')[v % 2]])).map(([s, r], i) => X.card(X.col(X.row(X.num(i) + X.t(s, 17), 10) + `<div style="padding-left:30px">${X.pick(['kirjailija', 'kuvittaja', 'kääntäjä'], ['kirjailija', 'kuvittaja', 'kääntäjä'].indexOf(r), { fs: 16, h: 32, minW: 50, pad: 11, gap: 10, calc: 'sanoo:' + s })}</div>`, 4), W, 71, 'padding:0 12px;')).join(''), { gap: 5 });
    h += X.sec('Ota lainakirja. Kirjoita sen tekijät.', () => linje('kirjan nimi', { lw: 120 }) + linje('kirjailija', { lw: 120 }), { gap: 3 });
  } else {
    h += X.sec('Lue kirjan tiedot ja vastaa.', () => X.row(X.cream(X.col(X.t(G.t, 20, { style: vari }) + [`Kirjoittanut ${G.kirj}`, `Kuvittanut ${G.kuv}`, `Suomentanut ${G.kaa}`, `Kustantaja ${G.kust}`].map((s) => X.t(s, 17)).join('') + X.p(G.teksti, 270, 16, { lh: 21 }), 4), 310, 196, 'padding:0 16px;') + X.col([['Kuka kirjoitti kirjan suomeksi?', G.kaa, G.kirj, G.kuv], ['Kuka keksi tarinan?', G.kirj, G.kaa, G.kuv]].map((q, i) => { const pos = (v + i * 2) % 3; return X.card(X.col(X.row(X.num(i) + X.t(q[0], 16), 8) + wpick(rng, q[1], [q[2]], pos % 2, { fs: 16, h: 32, pad: 8, gap: 6, calc: 'kuka:' + q[0] }), 6), W - 322, 94, 'padding:0 8px;'); }).join(''), 8), 12));
    h += X.sec('Mitä haluat kysyä? Kirjoita yksi kysymys kummallekin.', () => ['kirjailija', 'kuvittaja'].map((s) => linje(s, { lw: 100 }) + X.lines(1, { h: 52 })).join(''), { gap: 3 });
    h += X.sec(`Suunnittele kirjalle uusi kansi. Muista nimi ja tekijät.`, () => X.draw('', 210));
  }
  X.note(`Kirjat ja nimet tällä sivulla on keksitty. Kirjailija kirjoittaa, kuvittaja tekee kuvat, kääntäjä kirjoittaa kirjan toisella kielellä, ja kustantaja julkaisee sen. Joskus sama ihminen sekä kirjoittaa että kuvittaa.`);
  return h;
}

/* ================================================================ G2-666 marks of a tale */
function satu({ level, v }, rng) {
  const F = X.nth(S.SATU, v + (level - 1) * 2); let h = '';
  const drop = F.on.includes(2) ? 3 : 0;
  h += X.sec(level === 1 ? 'Lue satu.' : 'Lue satu. Alleviivaa kohdat, joista tunnistat sadun.', () => (level === 1 ? tekst(F.l, { t: F.t, p: F.p, sz: 80, fs: 18 }) : X.open(F.on.map((i) => S.MERKKI[i]).join(', '), tekst(F.l, { t: F.t, p: F.p, sz: 80, fs: 18 }), 'merkit')));
  if (level === 1) {
    h += X.sec('Löytyykö tämä sadusta? Ympyröi vastaus.', () => [0, 1, 2, 3, 4].filter((i) => i !== drop).map((m, i) => rivi(i, m === 0 ? 'alku ”Olipa kerran”' : m === 4 ? 'loppu ”Sen pituinen se”' : S.MERKKI[m], ['löytyy', 'ei löydy'], F.on.includes(m) ? 0 : 1, 'merkki:' + F.t, { h: 43 })).join(''), { gap: 5 });
    h += X.sec('Mitä sadussa tapahtui? Ympyröi vastaus.', () => kys(rng, F.q));
  } else if (level === 2) {
    h += X.sec('Mitä sadussa tapahtui? Ympyröi vastaus.', () => kys(rng, F.q));
    h += X.sec('Onko virke sadusta? Ympyröi vastaus.', () => X.unpat(rng, step(S.ONKO.filter((x) => x[1]), v, 2, 1, 'o').concat(step(S.ONKO.filter((x) => !x[1]), v, 2, 1, 'o')).map((x) => x), (x) => x[1]).map(([s, r], i) => rivi(i, s, ['satu', 'ei satu'], r ? 0 : 1, 'onko', { h: 41 })).join(''), { gap: 4 });
  } else {
    h += X.sec('Kirjoita kaksi asiaa, joista tunnistat sadun.', () => X.row([0, 1].map(() => X.open(F.on.map((i) => S.MERKKI[i]).join(', '), X.lines(1, { w: H2, h: 52 }), 'merkki')).join(''), 10));
    h += X.sec('Onko virke sadusta? Ympyröi vastaus.', () => X.unpat(rng, step(S.ONKO.filter((x) => x[1]), v + 2, 2, 1, 'o').concat(step(S.ONKO.filter((x) => !x[1]), v + 2, 1, 1, 'o')).map((x) => x), (x) => x[1]).map(([s, r], i) => rivi(i, s, ['satu', 'ei satu'], r ? 0 : 1, 'onko', { h: 42 })).join(''), { gap: 4 });
    h += X.sec('Minkä sadun sinä tunnet? Mitä siinä on samaa?', () => linje('sadun nimi', { lw: 110 }) + X.lines(2, { h: 50 }), { gap: 3 });
  }
  X.note(`Tästä sadusta löytyvät: ${F.on.map((i) => S.MERKKI[i]).join(', ')}. Kaikissa saduissa ei ole kaikkia tuntomerkkejä. Oppilaat voivat kertoa, miten sadut alkavat heidän kotikielillään.`);
  return h;
}

/* ================================================================ G2-982 acting a character */
function hahmo({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const L = step(S.HAHMO.filter((x) => !['lintu', 'lohikäärme'].includes(x.n)), v, 4, 1, 'h');
    h += X.sec('Kuka sanoo näin? Kirjoita oikea numero.', () => parit(rng, L.map((x) => [x.n, x.s]), { lw: 170, fs: 18, fs2: 18, h: 50, calc: 'kuka' }));
    h += X.sec('Lue repliikki neljällä äänellä. Väritä ympyrä.', () => X.grid(L.map((x, i) => X.card(X.row(pc(x.p, 58) + X.col(X.t(x.n, 19) + X.row(ring(24) + X.small(['matalasti', 'korkeasti', 'hitaasti', 'nopeasti'][i]), 8), 5), 16), H2, 82, 'padding:0 16px;')), 2, 8));
    h += X.sec('Valitse hahmo. Piirrä, miltä se näyttää, kun se puhuu.', () => X.draw('', 150));
  } else if (level === 2) {
    const L = step(S.HAHMO.filter((x) => x.n !== 'lohikäärme'), v, 4, 2, 'h');
    h += X.sec('Kuka liikkuu näin? Kirjoita oikea numero.', () => parit(rng, L.map((x) => [x.n, x.l]), { lw: 170, fs: 18, fs2: 18, h: 50, calc: 'liike' }));
    h += X.sec('Valitse hahmo ja suunnittele. Ympyröi sopivat sanat.', () => linje('hahmo', { lw: 90, h: 54 }) + [['ääni', ['matala', 'korkea', 'hiljainen', 'luja']], ['vauhti', ['hidas', 'nopea', 'vaihtelee']], ['liike', ['hiipii', 'hyppii', 'astuu raskaasti', 'seisoo']]].map(([a, l]) => X.card(X.row(`<div style="width:84px">${X.t(a, 18, { style: vari })}</div><div data-lc-open="1">` + X.row(l.map((s) => `<span data-dk-box style="display:inline-flex;align-items:center;height:34px;padding:0 14px;border:2px solid ${T.teal};border-radius:17px;font-size:17px;line-height:21px">${esc(s)}</span>`).join(''), 8) + '</div>', 8), W, 48, 'padding:0 14px;')).join(''), { gap: 6 });
    h += X.sec('Kirjoita hahmolle repliikki ja esitä se.', () => X.lines(2, { h: 54 }));
    h += X.sec('Arvasiko kaveri, kuka olit?', () => X.row(D.again(3, 'Kokeile kolme kertaa.'), 10));
  } else {
    const F = X.nth(S.KOHTAUS, v);
    h += X.sec('Lukekaa kohtaus kahdestaan.', () => X.cream(X.col(X.t(F.t, 21, { style: vari, read: false }) + F.l.map(([k, s]) => X.row(`<div style="width:120px">${X.t(k === 'A' ? F.a : F.b, 17, { style: vari })}</div>` + X.t(s, 18), 8)).join(''), 4), W, 188, 'padding:0 18px;', ' data-no-text="1"'));
    h += X.sec('Miten sanot sen? Ympyröi sana, joka sopii.', () => F.miten.map(([s, r, w], i) => { const flip = (v + i) % 2; return X.card(X.row(X.num(i) + `<div style="width:318px">${X.p(s, 312, 17, { lh: 21 })}</div>` + X.pick(flip ? [w, r] : [r, w], flip, { fs: 15, h: 33, minW: 50, pad: 8, gap: 7, calc: 'miten:' + s }), 10), W, 50, 'padding:0 12px;'); }).join(''), { gap: 5 });
    h += X.sec('Jatkakaa kohtausta. Kirjoita kaksi repliikkiä lisää.', () => linje(F.a, { lw: 120 }) + linje(F.b, { lw: 120 }), { gap: 3 });
    h += X.sec('Kirjoita ohje näyttelijälle: ääni, vauhti ja liike.', () => X.lines(2, { h: 52 }));
  }
  X.note('Hahmo syntyy kolmesta asiasta: äänestä (matala, korkea, hiljainen, luja), vauhdista (hidas, nopea) ja liikkeestä. Tytöt ja pojat voivat esittää mitä hahmoa tahansa. Kukaan ei esitä yksin, ellei halua.');
  return h;
}

/* ================================================================ G2-007 my own fairy tale */
function omasatu({ level, v }, rng) {
  let h = '';
  const korttirivi = (nimi, n, k, s = 0) => X.card(X.row(`<div style="width:130px">${X.t(nimi, 18, { style: vari })}</div>` + X.row(step(S.KORTTI[nimi], v + s, n, k, 'k').map((w) => `<div data-dk-box style="display:flex;flex-direction:column;align-items:center;width:104px;border:2px solid ${T.teal};border-radius:12px;padding:4px 0">${pc(w, 50)}${X.small(w)}</div>`).join(''), 12), 10), W, 92, 'padding:0 14px;');
  if (level === 1) {
    h += X.sec('Valitse joka riviltä yksi kortti. Ympyröi se.', () => `<div data-lc-open="1">${X.col(korttirivi('päähenkilö', 4, 3) + korttirivi('paikka', 4, 1) + korttirivi('taikaesine', 4, 1), 6)}</div>`);
    h += X.sec('Piirrä satusi kolmeen ruutuun. Kirjoita jokaisesta virke.', () => X.row(['Olipa kerran', 'Silloin', 'Lopulta'].map((s) => X.col(X.t(s, 18, { style: vari }) + `<div data-lc-open="1">${X.K.drawBox(third, 108, '')}</div>` + X.lines(2, { w: third, h: 50 }), 5)).join(''), 8));
  } else if (level === 2) {
    h += X.sec('Mihin kohtaan satua virkkeen alku sopii? Ympyröi vastaus.', () => mix(rng, step(S.OSAT.filter((x) => x[1] === 'alku'), v, 1, 1, 'o').concat(step(S.OSAT.filter((x) => x[1] === 'keskikohta'), v, 1, 1, 'o'), step(S.OSAT.filter((x) => x[1] === 'loppu'), v, 1, 1, 'o'))).map(([s, r], i) => rivi(i, s + '…', ['alku', 'keskikohta', 'loppu'], ['alku', 'keskikohta', 'loppu'].indexOf(r), 'osa', { w: 312, fs: 17, h: 50 })).join(''), { gap: 4 });
    h += X.sec('Valitse kortit ja pulma. Ympyröi ne.', () => `<div data-lc-open="1">${X.col(korttirivi('päähenkilö', 4, 3, 1) + korttirivi('taikaesine', 4, 1, 2) + X.card(X.row(step(S.PULMA, v, 2, 2, 'p').map((s) => `<span data-dk-box style="display:inline-flex;align-items:center;height:36px;padding:0 12px;border:2px solid ${T.teal};border-radius:18px;font-size:16px;line-height:20px">${esc(s)}</span>`).join(''), 10), W, 48, 'padding:0 14px;'), 5)}</div>`);
    h += X.sec('Kirjoita satusi. Jatka vihkoon.', () => ['Olipa kerran', 'Eräänä päivänä', 'Silloin', 'Lopulta'].map((s) => start(s, { h: 50 })).join(''), { gap: 2 });
  } else {
    h += X.sec('Kummassa vuorosana on oikein? Ympyröi se.', () => { const L = step(S.VUORO, v, 2, 2, 'v'), pos = X.positions(rng, 2, 2); return L.map((x, i) => rowCard(i, wpick(rng, x[0], [x[1]], pos[i], { fs: 16, h: 34, pad: 10, gap: 10, cls: 'no-pos', calc: 'vuoro:' + x[0] }), 46)).join(''); }, { gap: 5 });
    h += X.sec('Suunnittele tukisanoilla.', () => X.grid(['päähenkilö', 'paikka', 'taikaesine', 'pulma'].map((s) => linje(s, { lw: 96, w: H2, h: 50, fs: 17 })), 2, 4));
    h += X.sec('Kirjoita satu. Joku puhuu ainakin kerran.', () => start('Olipa kerran', { h: 50 }) + X.lines(6, { h: 50 }) + X.small('Jatka vihkoon. Lue satusi jollekin.'), { gap: 2 });
  }
  X.note('Satu on eri asia kuin kertomus arjesta: siinä voi olla taikaa, puhuvia eläimiä ja mahdottomia paikkoja. Kuka tahansa voi olla rohkea. Aloitus ”Olipa kerran” ja lopetus ”Sen pituinen se” kehystävät sadun. Älä korjaa ensimmäistä versiota, vaan kysy siitä.');
  return h;
}

/* ================================================================ poems */
const runo = (F, o = {}) => { const lh = 27 - Z.t, n = F.s.flat().length; return X.cream(X.row(X.col(X.t(F.t, 21, { style: vari, read: false }) + F.s.map((st) => X.col(st.map((l) => X.t(l, 18, { style: `line-height:${lh}px` })).join(''), 0)).join('<div style="height:8px"></div>'), 2, `width:${W - 160}px`) + pc(F.p, 92), 16), W, n * lh + 74, 'padding:0 20px;', ' data-no-text="1"'); };
function runosanat({ level, v }, rng) {
  const F = X.nth(S.RUNO, v), PARI = (n) => step(F.r, v, n, 1, 'r'); let h = '';
  if (level === 1) {
    h += X.sec('Lue runo ääneen.', () => runo(F));
    h += X.sec('Lue, mitä sanat tarkoittavat. Vastaa sitten.', () => X.row([['säe', 'runon yksi rivi'], ['säkeistö', 'säkeet, jotka ovat yhdessä'], ['riimi', 'sanojen loput soivat samalta']].map(([a, b]) => X.cream(X.col(X.t(a, 19, { style: vari }) + X.p(b, third - 30, 15, { lh: 19 }), 2), third, 72, 'padding:0 14px;')).join(''), 8) + X.row(((q) => (v % 2 ? q : q.reverse()))([['Montako säkeistöä?', 2, 'säkeistöt'], ['Montako säettä yhteensä?', 8, 'säkeet']]).map(([q, a, c]) => X.card(X.row(`<div style="margin-right:auto">${X.t(q, 18)}</div>` + X.ans(a, { w: 46, h: 36, calc: c }), 10), H2, 50, 'padding:0 14px;')).join(''), 10), { gap: 6 });
    h += X.sec('Mikä sana rimmaa? Ympyröi se.', () => { const L = PARI(3), pos = X.positions(rng, 3, 3); return L.map(([a, b], i) => rowCard(i, `<div style="width:150px">${X.t(a, 20)}</div>` + wpick(rng, b, F.r.filter((x) => x[0] !== a && x[1].slice(-2) !== b.slice(-2)).concat(F.r.filter((x) => x[0].slice(-2) !== b.slice(-2)).map((x) => [x[1], x[0]])).slice(0, 2).map((x) => x[1]), pos[i], { fs: 18, h: 34, minW: 70, pad: 10, gap: 10, calc: 'riimi:' + a }), 45)).join(''); }, { gap: 5 });
  } else if (level === 2) {
    h += X.sec('Lue runo. Alleviivaa sanat, jotka rimmaavat.', () => X.open(F.r.map((x) => x.join(' – ')).join(', '), runo(F), 'riimit'));
    h += X.sec('Kirjoita sana, joka rimmaa runossa.', () => X.grid(PARI(4).map(([a, b]) => X.row(`<div style="width:120px">${X.t(a, 18)}</div>` + X.open(b, X.lines(1, { w: H2 - 130, h: 50, write: b }), 'riimi:' + a), 8)), 2, 4));
    h += X.sec('Vastaa runosta.', () => { const m = [['Mikä on säkeistö?', 'monta säettä yhdessä', 'runon nimi', 'viimeinen sana'], ['Mikä on säe?', 'runon yksi rivi', 'koko runo', 'yksi sana'], ['Mikä on riimi?', 'sanojen loput soivat samalta', 'runo on pitkä', 'sanat ovat uusia']][v % 3]; return kys(rng, v % 2 ? [F.q, m] : [m, F.q]); });
    h += X.sec('Mikä kohta runossa on sinusta paras? Miksi?', () => X.lines(1, { h: 52 }));
  } else {
    h += X.sec('Lue runo kaksi kertaa.', () => runo(F));
    h += X.sec('Mitä runon sana tarkoittaa? Kirjoita numero.', () => parit(rng, [['säe', 'runon yksi rivi'], ['säkeistö', 'säkeitä, jotka ovat yhdessä'], ['riimi', PARI(1)[0].join(' – ')]], { lw: 160, fs: 18, fs2: 17, h: 38, calc: "sana" }));
    h += X.sec('Kirjoita oma säkeistö. Kaksi säettä rimmaa.', () => X.cream(X.row(step(['tuuli – kuuli', 'yö – syö', 'aamu – haamu', 'sataa – mataa', 'kukka – sukka', 'talo – valo', 'lunta – unta'], v, 3, 2, 'a').map((s) => X.t(s, 18)).join(''), 40), W, 40, 'justify-content:center;') + X.lines(4, { h: 49 }), { gap: 4 });
  }
  X.note(`Runossa on kaksi säkeistöä ja kahdeksan säettä. Riimiparit: ${F.r.map((x) => x.join(' – ')).join(', ')}. Riimi kuuluu korvalla: lukekaa sanat ääneen. Kaikki runot eivät rimmaa. Runo on uusi, kirjoitettu tätä sivua varten.`);
  return h;
}
/* ================================================================ G2-768 rhythm and repeat */
const RYTMI = [['juna', ['ju', 'na']], ['silta', ['sil', 'ta']], ['järvi', ['jär', 'vi']], ['valossa', ['va', 'los', 'sa']], ['ikkuna', ['ik', 'ku', 'na']], ['kuuntelen', ['kuun', 'te', 'len']], ['kissa', ['kis', 'sa']], ['aamulla', ['aa', 'mul', 'la']], ['metsä', ['met', 'sä']], ['hiljainen', ['hil', 'jai', 'nen']], ['keinu', ['kei', 'nu']], ['taivaalla', ['tai', 'vaal', 'la']]];
function soi({ level, v }, rng) {
  const F = X.nth(S.TOISTO, v); let h = '';
  h += X.sec(level === 1 ? 'Lue runo. Alleviivaa säe, joka palaa.' : level === 2 ? 'Lue runo. Taputa rytmi.' : 'Lue runo kahdestaan: toinen lukee säkeen, joka palaa.', () => (level === 1 ? X.open(F.k, runo(F), 'toisto') : runo(F)));
  if (level === 1) {
    h += X.sec('Montako kertaa säe palaa? Mikä ääni siinä kuuluu?', () => X.row(X.card(X.row(X.t('kertaa', 18) + X.ans(4, { w: 48, h: 38, calc: 'kertaa' }), 12), third, 54, 'padding:0 16px;') + X.card(X.row(wpick(rng, F.aani[0], F.aani.slice(1), v % 3, { fs: 18, h: 36, minW: 76, pad: 12, gap: 12, calc: 'ääni' }), 10), W - third - 10, 54, 'padding:0 16px;'), 10));
    h += X.sec('Lyö isolla pallolla kovaa ja pienellä hiljaa. Sano sana.', () => X.grid(step(RYTMI, v, 6, 5, 'r').map(([w, t]) => X.card(X.col(X.t(t.join('-'), 20) + X.row(t.map((_, i) => `<span data-dk-box style="display:block;width:${i ? 14 : 26}px;height:${i ? 14 : 26}px;border-radius:50%;background:${i ? T.gold || '#E7B65C' : T.teal}"></span>`).join(''), 22), 7, 'align-items:center'), third, 78, 'justify-content:center;')), 3, 8));
    h += X.sec('Piirrä, mitä runossa tapahtuu.', () => X.draw('', 100));
  } else if (level === 2) {
    h += X.sec('Kirjoita sana, joka rimmaa runossa.', () => X.grid(F.r.map(([a, b]) => X.row(`<div style="width:110px">${X.t(a, 18)}</div>` + X.open(b, X.lines(1, { w: H2 - 120, h: 52, write: b }), 'riimi:' + a), 8)), 2, 4));
    h += X.sec('Mikä tavu on vahvin? Ympyröi se.', () => X.grid(step(RYTMI, v, 6, 5, 'r').map(([w, t], i) => X.card(X.row(X.num(i) + X.pick(t, 0, { fs: 18, h: 36, minW: 44, pad: 8, gap: 5, calc: 'vahvin:' + w }), 10), third, 50, 'padding:0 10px;')), 3, 7));
    h += X.sec('Keksi runolle uusi säe, joka palaa. Kirjoita se.', () => X.lines(1, { h: 54 }));
    h += X.sec('Lue runo uudella säkeelläsi. Väritä ympyrä.', () => sjekk(['Luin hiljaa.', 'Luin kaverille.', 'Kaveri luki minulle.'], 46));
  } else {
    h += X.sec('Mikä tavu on vahvin? Ympyröi se.', () => X.grid(step(RYTMI, v + 1, 3, 5, 'r').map(([w, t], i) => X.card(X.row(X.num(i) + X.pick(t, 0, { fs: 18, h: 34, minW: 44, pad: 8, gap: 5, calc: 'vahvin:' + w }), 10), third, 46, 'padding:0 10px;')), 3, 7));
    h += X.sec('Kirjoita säe, joka sopii ääneen.', () => X.row(['tuuli', 'vasara', 'askeleet'].map((s) => X.col(X.t(s, 18, { style: vari }) + X.lines(1, { w: third, h: 52 }), 2)).join(''), 8));
    h += X.sec('Kirjoita oma runo. Joka toinen säe palaa.', () => X.lines(4, { h: 50 }));
  }
  X.note(`Säe ”${F.k}” palaa neljä kertaa. Suomessa sanan ensimmäinen tavu on aina vahvin, siksi rytmi alkaa sanan alusta. Riimit: ${F.r.map((x) => x.join(' – ')).join(', ')}. Runo on uusi, kirjoitettu tätä sivua varten.`);
  return h;
}
/* ================================================================ G2-675 by heart */
function lausun({ level, v }, rng) {
  const F = X.nth(S.TALVI, v), G = { ...F, s: [F.l] }; let h = '';
  if (level === 1) {
    h += X.sec('Lue talviruno monta kertaa. Väritä ympyrä joka kerralla.', () => runo(G) + X.row(D.again(5, 'Luin runon.'), 10));
    h += X.sec('Piirrä runon alku ja loppu. Kuva auttaa muistamaan.', () => X.row(['alku', 'loppu'].map((s) => D.felt(s, H2, 160)).join(''), 10));
    h += X.sec('Miten sanat rimmaavat? Kirjoita numero.', () => parit(rng, [[F.r[0], F.r[1]], [F.r[2], F.r[3]], X.nth(S.TALVI, v + 1).r.slice(0, 2)], { lw: 200, h: 48, fs: 18, fs2: 18, calc: 'riimi' }));
  } else if (level === 2) {
    h += X.sec('Lue runo kolme kertaa. Peitä se sitten.', () => runo(G));
    h += X.sec('Kirjoita puuttuva sana. Älä kurkista!', () => F.l.map((l, i) => { const r = F.r[i], cut = l.replace(new RegExp(r + '[.,:]?$'), '').trim(); return X.row(`<div style="width:360px;text-align:right">${X.t(cut, 18)}</div>` + X.open(r, X.lines(1, { w: W - 372, h: 50, write: r }), 'sana:' + r), 10); }).join(''), { gap: 2 });
    h += X.sec('Tarkista runosta. Lausu ulkoa jollekin.', () => sjekk(['Muistin alun.', 'Muistin puolet.', 'Muistin kaiken.'], 46));
  } else {
    h += X.sec('Lue runo. Peitä se. Numeroi säkeet oikein.', () => runo(G) + nummer(rng, F.l.slice(0, 4), 'säkeet', { cols: 2, h: 46, fs: 16 }));
    h += X.sec('Millä äänellä tämä runo sopii lausua?', () => valg(rng, F.miten[0], F.miten.slice(1), (v + 1) % 3, { calc: 'miten' }));
    h += X.sec('Tee suunnitelma: missä pidän tauon, mikä sana on tärkein?', () => linje('tauko', { lw: 110 }) + linje('tärkein sana', { lw: 110 }), { gap: 3 });
  }
  X.note('Runo opitaan pala kerrallaan: säe, sitten kaksi, sitten koko runo. Kuvat, liikkeet ja rytmi auttavat. Lausua saa yksin, parin kanssa tai pienelle ryhmälle. Runo on uusi, kirjoitettu tätä sivua varten.');
  return h;
}
/* ================================================================ G2-008 tongue twisters */
function kiemura({ level, v }, rng) {
  let h = '';
  const L = level === 1 ? step(S.KIEMURA, v, 2, 2, 'k') : step(S.KIEMURA, level === 3 ? v + 1 : v, 3, 2, 'k'), rivi1 = (x, i, inner, hh) => X.card(X.col(X.row(X.rowNum(i) + X.t(x[0], x[0].length > 44 ? 18 : 21) + (x[0].length > 48 ? '' : ''), 10) + inner, 7), W, hh, 'padding:0 16px;', ' data-no-text="1"');
  const kirj = 'sprklh'.split('');
  if (level === 1) {
    h += X.sec('Lue hitaasti, sitten nopeammin. Mikä kirjain palaa usein?', () => L.slice(0, 2).map((x, i) => { const w = kirj.filter((c) => c !== x[1] && [...x[0].toLowerCase()].filter((q) => q === c).length < 3).slice(0, 2), pos = (v + i) % 3; return rivi1(x, i, X.row((x[3] ? pc(x[3], 58) : '') + wpick(rng, x[1], w, pos, { fs: 21, h: 38, minW: 52, pad: 10, gap: 10, read: false, calc: 'palaa:' + x[0] }), 26, 'padding-left:28px'), 116); }).join(''), { gap: 8 });
    h += X.sec('Sano kaverille. Väritä ympyrä joka kerralla.', () => X.row([1, 2].map((i) => X.cream(X.row(X.t(String(i), 19, { style: vari }) + D.again(4, ''), 8), H2, 50, 'justify-content:center;')).join(''), 10));
    h += X.sec('Piirrä toinen niistä.', () => X.draw('', 220));
  } else if (level === 2) {
    h += X.sec('Ympyröi kirjain joka kerta. Montako niitä on?', () => L.map((x, i) => rivi1(x, i, X.row(X.t(`montako ${x[1]}-kirjainta?`, 17) + X.ans(x[2], { w: 50, h: 36, calc: 'montako:' + x[0] }) + `<div style="margin-left:auto">${D.again(3, '')}</div>`, 14, 'padding-left:28px;width:' + (W - 62) + 'px'), 92)).join(''), { gap: 7 });
    h += X.sec('Sana alkaa samalla äänteellä. Ympyröi se.', () => { const A = step(S.ALKU, v, 3, 3, 'a'), pos = X.positions(rng, 3, 3); return A.map((x, i) => rowCard(i, `<div style="width:240px">${X.t(x[0] + '…', 18)}</div>` + wpick(rng, x[1], x.slice(2), pos[i], { fs: 16, h: 34, pad: 9, gap: 8, calc: 'alku:' + x[0] }), 46)).join(''); }, { gap: 5 });
    h += X.sec('Kirjoita yksi kiusankappale muistista.', () => X.lines(2, { h: 54 }));
  } else {
    h += X.sec('Montako kirjainta? Laske ja sano kolme kertaa nopeasti.', () => L.map((x, i) => rivi1(x, i, X.row(X.t(`montako ${x[1]}-kirjainta?`, 17) + X.ans(x[2], { w: 50, h: 34, calc: 'montako:' + x[0] }), 14, 'padding-left:28px'), 84)).join(''), { gap: 6 });
    h += X.sec('Jatka samalla äänteellä. Kirjoita kaksi sanaa.', () => step(S.ALKU, v + 1, 2, 3, 'a').map((x, i) => X.row(X.num(i) + `<div style="width:226px">${X.t(x[0], 18)}</div>` + X.open('esimerkiksi: ' + x[1], X.lines(1, { w: W - 266, h: 54 }), 'jatka:' + x[0]), 10)).join(''), { gap: 3 });
    h += X.sec('Tee oma kiusankappale: vähintään neljä sanaa, sama alku.', () => X.lines(3, { h: 54 }));
  }
  X.note('Kiusankappaleet ovat kansanperinnettä: niillä on naurettu ja harjoiteltu puhumista. Virhe kuuluu asiaan. Kun sanat alkavat samalla äänteellä, se on alkusointu (Kaisan kissa kutoo kintaita). Perinteiset tekstit: Wikiaineisto, Kielivoimistelua.' + (L.some((x) => x[4]) ? ` Uutta tai lyhennettyä tällä sivulla: ${L.filter((x) => x[4]).map((x) => `”${x[0]}”`).join(' ja ')}` : ''));
  return h;
}

const PAGES = {
  'G2-889': { fn: versiot, mode: 'kaksi-versiota', short: 'sama satu kahdella tavalla', aim: 'Oppilas vertaa kahta kertomusta samasta sadusta ja löytää, mikä on samaa ja mikä erilaista.', hint: 'Kerro satu kolmannen kerran niin, että luokka huomaa muutoksen.' },
  'G2-663': { fn: kirjasto, mode: 'kirjasto', short: 'käymme kirjastossa', aim: 'Oppilas tietää, millaisia hyllyjä lastenosastolla on, ja löytää kirjan aiheen tai kirjailijan mukaan.', hint: 'Ota sivu mukaan kirjastoon ja etsikää hyllyt yhdessä.' },
  'G2-665': { fn: paivakirja, mode: 'lukupaivakirja', short: 'lukupäiväkirja', aim: 'Oppilas merkitsee muistiin, mitä hän luki, ja kirjoittaa siitä yhden ajatuksen.', hint: 'Viisi minuuttia lukutunnin lopussa riittää.' },
  'G2-716': { fn: tekijat, mode: 'kirjan-tekijat', short: 'kirjailija ja kuvittaja', aim: 'Oppilas tietää, mitä kirjailija, kuvittaja, kääntäjä ja kustantaja tekevät, ja löytää heidän nimensä kirjasta.', hint: 'Tuo luokkaan viisi kirjaa ja etsikää tekijöiden nimet.' },
  'G2-666': { fn: satu, mode: 'sadun-tuntomerkit', short: 'mistä tunnistan sadun', aim: 'Oppilas tunnistaa sadun aloituksesta, lopetuksesta, taiasta, puhuvista eläimistä ja luvusta kolme.', hint: 'Kerätkää taululle satujen aloituksia eri kielillä.' },
  'G2-982': { fn: hahmo, mode: 'nayttele', short: 'näyttele hahmoa', aim: 'Oppilas esittää satuhahmon äänellä, vauhdilla ja liikkeellä.', hint: 'Aloittakaa yhdessä: kaikki ovat hetken karhuja, sitten hiiriä.' },
  'G2-007': { fn: omasatu, mode: 'oma-satu', short: 'kirjoitan oman sadun', aim: 'Oppilas valitsee päähenkilön, paikan, taikaesineen ja pulman ja kirjoittaa oman sadun.', hint: 'Satua saa kertoa kaverille ennen kirjoittamista.' },
  'G2-674': { fn: runosanat, mode: 'runon-sanat', short: 'runo, säe, säkeistö ja riimi', aim: 'Oppilas käyttää sanoja säe, säkeistö ja riimi ja löytää ne runosta.', hint: 'Lukekaa runo niin, että puolet luokasta lukee aina riimisanan.' },
  'G2-768': { fn: soi, mode: 'runo-soi', short: 'riimi, rytmi ja toisto', aim: 'Oppilas kuulee runosta säkeen, joka palaa, riimit ja rytmin.', hint: 'Taputtakaa vahvat tavut polviin ja heikot sormenpäillä.' },
  'G2-675': { fn: lausun, mode: 'lausun-runon', short: 'lausun runon', aim: 'Oppilas opettelee lyhyen talvirunon ulkoa ja lausuu sen kuulijalle.', hint: 'Toista runo joka aamu viikon ajan. Useimmat osaavat sen silloin huomaamatta.' },
  'G2-008': { fn: kiemura, mode: 'kiusankappale', short: 'kiusankappaleet', aim: 'Oppilas lukee kiusankappaleen tarkasti, löytää äänteen, joka palaa, ja keksii alkusointuja.', hint: 'Kysykää kotona, mitä kiusankappaleita siellä osataan ja millä kielillä.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
