/**
 * _fi-lit-2-sivut-f.js: Finnish 2. luokka, «Kirjoitan tarinan» and «Käsiala, näppäimet ja oikeinkirjoitus»: G2-733–737, 929, 642, 920,
 * G2-010, 180, 919. Texts: data/literacy/fi-lit-2-tarina.js and fi-lit-2-kasiala.js.
 */
'use strict';
const D = require('./_fi-lit-2-osat.js');
const LETTER = require('../../../data/tracing/letter-strokes.js');
const { X, W, T, esc, H2, pc, third, fourth, wpick, rowCard, tekst, kys, valg, start, step, ring, sjekk, linje, huskeliste, mix, parit, bank, svgBox } = D;
const K = require('../../../data/literacy/fi-lit-2-tarina.js'), S = require('../../../data/literacy/fi-lit-2-kasiala.js');
const vari = `color:${T.teal}`;
const rivi = (i, s, sanat, r, calc, o = {}) => rowCard(i, `<div style="width:${o.w || 390}px;margin-right:auto">${X.p(s, o.w || 390, o.fs || 18, { lh: 22 })}</div>` + X.pick(sanat, r, { fs: o.pfs || 16, h: 33, minW: 44, pad: o.pad || 10, gap: 7, calc: calc + ':' + s }), o.h || 46);
/** wrong spellings are printed on purpose: the word check of the page skips them */
const virhe = (s, w, fs = 18) => `<div style="width:${w}px;margin-right:auto">${X.p(s, w, fs, { lh: 23, read: false, attrs: 'data-no-err="1"' })}</div>`;

/* ================================================================ G2-733 three parts */
const OSAT = ['alku', 'tapahtuma', 'loppu'];
function osat({ level, v }, rng) {
  const F = X.nth(K.TARINA, v); let h = '';
  const ALL = [...F.a, ...F.k, ...F.l];
  if (level === 1) {
    h += X.sec('Lue tarina.', () => tekst(ALL, { t: F.t, p: F.p, sz: 76, fs: 18 }));
    h += X.sec('Mihin osaan virke kuuluu? Ympyröi vastaus.', () => mix(rng, [[F.a[0], 0], [F.k[1], 1], [F.l[1], 2]]).map(([s, r], i) => rivi(i, s, OSAT, r, 'osa', { w: 330, fs: 17, h: 50 })).join(''), { gap: 5 });
    h += X.sec('Piirrä tarinan kolme osaa.', () => X.row(OSAT.map((s) => D.felt(s, third, 120)).join(''), 8));
  } else if (level === 2) {
    let idx; do { idx = mix(rng, [0, 1, 2]); } while (idx.every((x, i) => x === i));
    h += X.sec(`Tarina ”${F.t}” on sekaisin. Numeroi osat 1–3.`, () => idx.map((k) => { const l = [F.a, F.k, F.l][k]; const n = D.bryt(l, 62).length; return X.card(X.row(X.ans(k + 1, { w: 44, h: 40, calc: 'osa:' + (k + 1) }) + X.col(D.bryt(l, 62).map((s) => X.t(s, 17, { style: 'line-height:24px' })).join(''), 0), 16), W, n * 24 + 18, 'padding:0 14px;', ' data-no-text="1"'); }).join(''), { gap: 6 });
    h += X.sec('Vastaa tarinasta.', () => kys(rng, F.q));
    h += X.sec('Kirjoita tarinalle toinen loppu.', () => X.lines(3, { h: 52 }));
  } else {
    h += X.sec('Lue alku ja tapahtuma. Loppu puuttuu.', () => tekst([...F.a, ...F.k], { t: F.t, p: F.p, sz: 76, fs: 18 }));
    h += X.sec('Kumpi loppu sopii tarinaan? Ympyröi se.', () => { const G = X.nth(K.TARINA, v + 1); return valg(rng, F.l[0], [G.l[0]], v % 2, { calc: 'loppu' }); });
    h += X.sec('Kirjoita oma loppu. Kerro, miten ongelma ratkeaa.', () => X.lines(3, { h: 50 }));
    h += X.sec('Suunnittele uusi tarina tukisanoilla.', () => OSAT.map((s) => linje(s, { lw: 110, h: 50 })).join(''), { gap: 3 });
  }
  X.note(`Alku kertoo, kuka, missä ja milloin. Tapahtumassa on ongelma tai yllätys. Loppu kertoo, miten kävi. Tässä tarinassa ongelma on: ${F.q[1][1].replace(/\.$/, '')}.`);
  return h;
}

/* ================================================================ G2-734 a person */
function henkilo({ level, v }, rng) {
  const F = X.nth(K.HENKILO, v); let h = '';
  if (level === 1) {
    h += X.sec(`Lue, millainen ${F.n.replace(/^Vaari /, 'vaari ')} on.`, () => tekst(F.l, { t: F.n, p: F.p, sz: 78, fs: 18 }));
    h += X.sec('Näkyykö se päältä vai onko se luonnetta? Ympyröi vastaus.', () => mix(rng, [...F.nakyy.map((s) => [s, 0]), ...F.luonne.map((s) => [s, 1])]).map(([s, r], i) => rivi(i, s, ['näkyy', 'luonne'], r, 'mita', { h: 40 })).join(''), { gap: 4 });
    h += X.sec('Vastaa tekstistä.', () => kys(rng, F.q));
    h += X.sec(`Piirrä ${F.n.replace('Vaari Veikko', 'vaari Veikko')}.`, () => X.draw('', 110));
  } else if (level === 2) {
    h += X.sec('Millainen hän on? Ympyröi sana, joka sopii.', () => { const L = step(K.TEKO, v, 4, 3, 't'), pos = X.positions(rng, 4, 3); return L.map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[0], 18), 10) + `<div style="padding-left:30px">${wpick(rng, x[1], x.slice(2), pos[i], { fs: 16, h: 32, pad: 11, gap: 10, calc: 'luonne:' + x[0] })}</div>`, 4), W, 71, 'padding:0 12px;')).join(''); }, { gap: 5 });
    h += X.sec('Keksi henkilö. Kirjoita hänestä.', () => ['nimi', 'näyttää', 'pitää', 'luonne'].map((s, i) => linje(['nimi', 'miltä hän näyttää', 'mitä hän osaa', 'millainen hän on'][i], { lw: 160, h: 52 })).join(''), { gap: 3 });
    h += X.sec('Mistä luonteen huomaa? Kirjoita, mitä hän tekee.', () => X.lines(2, { h: 52 }));
  } else {
    h += X.sec('Kumpi vertaus sopii? Ympyröi se.', () => { const L = step(K.KUIN, v, 3, 2, 'k'), pos = X.positions(rng, 3, 2); return L.map((x, i) => rowCard(i, `<div style="width:260px">${X.t(x[0], 18)}</div>` + wpick(rng, x[1], [x[2]], pos[i], { fs: 17, h: 34, minW: 80, pad: 12, gap: 10, calc: 'kuin:' + x[0] }), 45)).join(''); }, { gap: 5 });
    h += X.sec('Kirjoita arvoitus henkilöstä. Älä sano nimeä.', () => X.cream(['Hänellä on…', 'Hän on…', 'Hän sanoo aina…'].map((s) => X.t(s, 18)).join(''), W, 40, 'justify-content:space-around;') + X.lines(5, { h: 51 }), { gap: 5 });
    h += X.sec('Kirjoita teko, josta luonne näkyy.', () => X.cream(step(K.LUONNE, v, 4, 3, 'l').map((s) => X.t(s, 18)).join(''), W, 40, 'justify-content:space-around;') + X.lines(2, { h: 51 }), { gap: 5 });
  }
  X.note('Ulkonäkö näkyy heti, luonne näkyy teoista. Kuvaillaan keksittyjä henkilöitä, ei luokkakavereita. Puhutaan hiuksista, vaatteista ja esineistä, ei siitä, onko joku lihava, laiha tai ruma.');
  return h;
}

/* ================================================================ G2-735 story map */
const RUUDUT = ['kuka', 'missä', 'pulma', 'ratkaisu'];
const kartta = (F, o = {}) => { const box = (s, t, w) => X.cream(X.col(X.t(s, 16, { style: vari }) + (t ? X.p(t, w - 34, 17, { lh: 21 }) : ''), 2), w, 70, 'padding:0 16px;'); return X.row([['kuka', F.kuka], ['missä', F.missa], ['milloin', F.milloin]].map(([a, b]) => box(a, b, third)).join(''), 8) + X.row(box('pulma', F.pulma, H2) + box('ratkaisu', o.tyhja ? '?' : F.ratkaisu, H2), 10); };
function tarinakartta({ level, v }, rng) {
  const F = X.nth(K.KARTTA, v); let h = '';
  const ruutuun = (n) => { const L = RUUDUT.map((r) => step(K.RUUTU.filter((x) => x[1] === r), v + (level - 1), 1, 1, 'r')[0]); return mix(rng, L).slice(0, n).map(([s, r], i) => rivi(i, s, RUUDUT, RUUDUT.indexOf(r), 'ruutu', { w: 280, h: 45 })).join(''); };
  const oma = (h0) => X.grid(['kuka', 'missä', 'milloin'].map((s) => linje(s, { lw: 74, w: W, h: h0 })), 1, 3) + linje('pulma', { lw: 74, h: h0 }) + linje('ratkaisu', { lw: 74, h: h0 });
  if (level === 1) {
    h += X.sec(`Lue tarinakartta: ${F.t}.`, () => kartta(F), { gap: 7 });
    h += X.sec('Mihin ruutuun tämä kuuluu? Ympyröi vastaus.', () => ruutuun(4), { gap: 5 });
    h += X.sec('Piirrä oma kartta: kuka, missä ja mikä pulma.', () => X.row(['kuka', 'missä', 'pulma'].map((s) => D.felt(s, third, 150)).join(''), 8));
  } else if (level === 2) {
    h += X.sec('Mihin ruutuun tämä kuuluu? Ympyröi vastaus.', () => ruutuun(4), { gap: 5 });
    h += X.sec('Valitse aihe tai keksi oma.', () => X.row(step(K.KARTTA, v, 4, 1, 'a').map((x) => X.cream(X.col(pc(x.p, 50) + X.small(x.t), 3, 'align-items:center'), fourth, 86, 'justify-content:center;')).join(''), 8));
    h += X.sec('Täytä oma tarinakartta tukisanoilla.', () => oma(52), { gap: 3 });
  } else {
    h += X.sec('Ratkaisu puuttuu. Kirjoita kaksi erilaista ratkaisua.', () => kartta(F, { tyhja: true }) + X.lines(2, { h: 50 }), { gap: 6 });
    h += X.sec('Kumpi on pulma? Ympyröi se.', () => { const L = step(K.RUUTU.filter((x) => x[1] === 'pulma'), v, 2, 1, 'p'), M = step(K.RUUTU.filter((x) => x[1] === 'ratkaisu'), v + 1, 2, 1, 'm'), pos = X.positions(rng, 2, 2); return L.map((x, i) => rowCard(i, wpick(rng, x[0], [M[i][0]], pos[i], { fs: 17, h: 34, pad: 12, gap: 12, calc: 'pulma:' + x[0] }), 46)).join(''); }, { gap: 5 });
    h += X.sec('Täytä oma tarinakartta. Keksi pulma, jota kukaan ei arvaa.', () => oma(50), { gap: 3 });
  }
  X.note('Kartalle kirjoitetaan tukisanoja, ei kokonaista tarinaa. Hyvä pulma on sellainen, että lukija haluaa tietää, miten käy. Suunnitelmaa saa muuttaa kirjoittaessa.');
  return h;
}

/* ================================================================ G2-736 write a story */
function kirjoita({ level, v }, rng) {
  const F = X.nth(K.ALOITA, v); let h = '';
  const sanat = (n) => { const L = OSAT.map((r) => step(K.SANA.filter((x) => x[1] === r), v + level - 1, 1, 1, 's')[0]); return mix(rng, L).slice(0, n).map(([s, r], i) => rivi(i, s + '…', OSAT, OSAT.indexOf(r), 'alkaa', { w: 280, h: 43 })).join(''); };
  if (level === 1) {
    h += X.sec('Missä kohdassa tarinaa näin sanotaan? Ympyröi vastaus.', () => sanat(3), { gap: 5 });
    h += X.sec(`Lue tarinan aloitus: ${F.t}.`, () => X.cream(X.row(X.col(X.t(F.a, 18) + X.t(F.k, 18), 6, `width:${W - 130}px`) + pc(F.p, 70), 14), W, 84, 'padding:0 18px;', ' data-no-text="1"'));
    h += X.sec('Piirrä, mitä tapahtuu ja miten tarina loppuu.', () => X.row(['tapahtuma', 'loppu'].map((s) => D.felt(s, H2, 150)).join(''), 10));
    h += X.sec('Kirjoita tarinalle loppu.', () => start('Lopulta', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
  } else if (level === 2) {
    h += X.sec('Missä kohdassa tarinaa näin sanotaan? Ympyröi vastaus.', () => sanat(3), { gap: 5 });
    h += X.sec('Valitse aihe tai keksi oma.', () => X.row(step(K.ALOITA, v, 3, 1, 'a').map((x) => X.cream(X.row(pc(x.p, 46) + X.p(x.t, third - 90, 16, { lh: 20 }), 10), third, 60, 'padding:0 12px;')).join(''), 8));
    h += X.sec('Kirjoita tarina kolmessa osassa.', () => [['Eräänä päivänä', 2], ['Yhtäkkiä', 2], ['Lopulta', 1]].map(([s, n]) => start(s, { h: 50 }) + X.lines(n - 1, { h: 50 })).join(''), { gap: 2 });
    h += X.sec('Tarkista.', () => sjekk(['Alussa on kuka ja missä.', 'Jotakin tapahtuu.', 'Pulma ratkeaa.'], 44));
  } else {
    h += X.sec('Valitse alku tai keksi oma.', () => X.row(step(K.ALOITA, v + 2, 2, 1, 'a').map((x) => X.cream(X.row(pc(x.p, 46) + X.p(x.a, H2 - 90, 16, { lh: 20 }), 10), H2, 62, 'padding:0 12px;')).join(''), 10));
    h += X.sec('Kirjoita tarina kolmessa osassa. Anna sille nimi.', () => linje('nimi', { lw: 60, h: 50 }) + X.lines(7, { h: 50 }), { gap: 3 });
    h += X.sec('Tarkista tarinasi.', () => huskeliste(['Alku kertoo, kuka ja missä.', 'Keskellä on pulma.', 'Loppu kertoo, miten kävi.', 'Virkkeet alkavat eri sanoilla.'], { h: 40 }));
  }
  X.note(`Tarinassa on alku, tapahtuma ja loppu. Aikasanat auttavat lukijaa: eräänä päivänä, yhtäkkiä, lopulta. Kirjoita ensin, korjaa vasta sitten. Tarinan ”${F.t}” yksi loppu: ${F.l}`);
  return h;
}

/* ================================================================ G2-737 improve */
function paranna({ level, v }, rng) {
  const F = X.nth(K.KORJAA, v); let h = '';
  const lista = () => X.cream(X.row(K.LAJI.map((s, i) => X.t(`${i + 1} ${s}`, 16, { style: 'white-space:nowrap' })).join(''), 18), W, 40, 'justify-content:space-around;padding:0 8px;');
  if (level === 1) {
    h += X.sec('Kumpi on kirjoitettu oikein? Ympyröi se.', () => { const pos = X.positions(rng, 4, 2); return F.map((x, i) => rowCard(i, wpick(rng, x[1], [x[0]], pos[i], { fs: 16, h: 34, pad: 9, gap: 9, read: false, cls: 'no-pos', calc: 'oikein:' + x[1] }), 50)).join(''); }, { gap: 6 });
    h += X.sec('Lue oma tekstisi kaverille. Väritä ympyrä.', () => X.grid(['Luin ääneen.', 'Kaveri kuunteli.', 'Kaveri kysyi jotakin.', 'Korjasin yhden kohdan.'].map((s) => X.cream(X.row(ring(26) + X.small(s), 10), H2, 44, 'padding:0 14px;')), 2, 6));
    h += X.sec('Mistä kaveri piti? Mitä hän kysyi?', () => linje('hän piti', { lw: 90 }) + linje('hän kysyi', { lw: 90 }), { gap: 3 });
    h += X.sec('Kirjoita yksi virke uudestaan, vielä paremmin.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Mikä on väärin? Kirjoita numero ja oikea virke.', () => lista() + mix(rng, F).map((x, i) => X.col(X.row(X.num(i) + virhe(x[0], 420) + X.ans(x[2] + 1, { w: 42, h: 32, calc: 'laji:' + x[0] }), 10, `width:${W}px`) + X.open(x[1], X.lines(1, { h: 62, write: x[1] }), 'korjaa:' + x[1]), 4)).join(''), { gap: 9 });
    h += X.sec('Tarkista oma tekstisi. Väritä, kun kohta on kunnossa.', () => X.grid(K.LAJI.map((s) => X.cream(X.row(ring(24) + X.small(s), 10), H2, 40, 'padding:0 14px;')), 2, 6));
  } else {
    h += X.sec('Kumpi kertoo lukijalle enemmän? Ympyröi se.', () => { const L = step(K.LISAA, v, 3, 2, 'l'), pos = X.positions(rng, 3, 2); return L.map((x, i) => rowCard(i, wpick(rng, x[1], [x[2]], pos[i], { fs: 15, h: 33, pad: 8, gap: 8, cls: 'no-pos', calc: 'kertoo:' + x[1] }), 45)).join(''); }, { gap: 5 });
    h += X.sec('Auttaako kaverin palaute kirjoittajaa?', () => X.unpat(rng, step(K.KAVERI.filter((x) => x[1]), v, 2, 1, 'k').concat(step(K.KAVERI.filter((x) => !x[1]), v, 1, 1, 'k')).map((x) => x), (x) => x[1]).map(([s, r], i) => rivi(i, s, ['auttaa', 'ei auta'], r ? 0 : 1, 'auttaa', { h: 43 })).join(''), { gap: 5 });
    h += X.sec('Kirjoita virkkeet uudestaan. Kerro enemmän.', () => step(K.LISAA, v + 3, 2, 2, 'l').map((x, i) => X.row(X.num(i) + X.t(x[0], 18), 10) + X.open('esimerkiksi: ' + x[1], X.lines(1, { h: 52 }), 'lisaa:' + x[0])).join(''), { gap: 3 });
    h += X.sec('Mitä muutat omassa tekstissäsi? Kirjoita kaksi asiaa.', () => X.lines(2, { h: 52 }));
  }
  X.note('Ensin sisältö, sitten kirjoitusvirheet: kaveri kertoo, mistä piti, ja kysyy yhden kysymyksen. Kirjoittaja päättää itse, mitä muuttaa. Tarkistuslista: iso alkukirjain, lopetusmerkki, yksi vai kaksi kirjainta, sanaväli.');
  return h;
}

/* ================================================================ G2-929 pens and handwriting */
/** a word in tekstaus on school lines: kind = hyvä, koko (letters of any size), viiva (off the line), väli (the words run together) */
function kasiala(text, kind, w, h, seed = 0) {
  const t = kind === 'väli' ? text.replace(/ /g, '') : text, g = LETTER.textGlyphs(t), SZ = [1, 0.66, 1.18, 0.74, 1.12, 0.62, 1.1], sz = (i) => (kind === 'koko' ? SZ[(i + seed) % 7] : 1);
  // the letters stand one after the other with the same room between them also when their size changes; a space is as wide as before, and a little wider among letters of any size
  let pen = 0, pen0 = 0; const at = g.items.map((it, i) => { const s = it.ch === ' ' ? 1 : sz(i), x = pen + (it.x - pen0) * s; pen0 += it.adv; pen += it.adv * s + (it.ch === ' ' && kind === 'koko' ? 12 : 0); return x; });
  const k = Math.min((h * 0.6) / 70, (w - 26) / pen), oy = h * 0.153 + (h * 0.6 - 70 * k) * 0.45 - 14 * k, base = oy + 84 * k, mid = oy + 44 * k, top = oy + 14 * k;
  const line = (y, dash) => `<line x1="0" y1="${y.toFixed(1)}" x2="${w}" y2="${y.toFixed(1)}" stroke="#C8BFAE" stroke-width="${dash ? 1 : 1.5}"${dash ? ' stroke-dasharray="3 5"' : ''}/>`;
  const DY = [0, -9, 5, -12, 4, -7, 6];
  const body = g.items.map((it, i) => { const s = sz(i), dy = kind === 'viiva' ? Math.max(DY[(i + seed) % 7] * h / 54, 4 - oy - it.ink.y0 * k) : 0; return `<g transform="translate(${(12 + at[i] * k).toFixed(1)} ${(oy + dy + 84 * k * (1 - s)).toFixed(1)}) scale(${(k * s).toFixed(4)})">${it.strokes.map((q) => `<path d="${q.d}" fill="none" stroke="${T.ink}" stroke-width="${(3.4 / k / s).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`; }).join('');
  return svgBox(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${line(top)}${line(mid, 1)}${line(base)}${body}</svg>`, w, h, ` data-no-hand="${esc(text)}|${kind}"`);
}
const PARIT929 = ['iso kala', 'uusi kynä', 'oma sänky', 'pieni talo', 'kuuma tee', 'vanha puu', 'musta kissa', 'kova tuuli', 'pitkä tie', 'kylmä vesi', 'vihreä matto', 'hyvä ruoka', 'nopea auto', 'pieni lintu', 'uusi pallo', 'suuri järvi', 'märkä hattu', 'iso piha', 'kirkas tähti', 'oma reppu'];
function kynat({ level, v }, rng) {
  let h = ''; const L = step(PARIT929, v, 4, 3, 'p');
  if (level === 1) {
    h += X.sec('Kumpi on kirjoitettu siististi? Ympyröi se.', () => { const VK = mix(rng, ['koko', 'viiva', 'väli']); return VK.map((k, i) => { const good = { html: kasiala(L[i], 'hyvä', 236, 54), text: `${L[i]} siististi` }, bad = { html: kasiala(L[i], k, 236, 54, v), text: `${L[i]} epäselvästi` }, r = (v + i) % 2; return rowCard(i, X.pick(r ? [bad, good] : [good, bad], r, { h: 62, minW: 250, pad: 4, gap: 12, cls: 'no-pos', calc: 'siisti:' + L[i] }), 74); }).join(''); }, { gap: 6 });
    h += X.sec('Kokeile kolmea kynää. Kirjoita sama sana.', () => { const s = X.nth(S.SANA929, v); return X.row(X.t('sana:', 18) + X.t(s, 21, { style: vari }), 10) + step(S.KYNA, v, 3, 2, 'k').map((k) => X.row(`<div style="width:150px">${X.t(k, 18)}</div>` + X.open(s, X.lines(1, { w: W - 160, h: 54, write: s }), 'kynä:' + k), 10)).join(''); }, { gap: 3 });
    h += X.sec('Mikä kynä sopi sinulle parhaiten? Kirjoita se.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Mitä pitää korjata? Ympyröi vastaus.', () => mix(rng, ['koko', 'viiva', 'väli', ['koko', 'viiva', 'väli'][v % 3]]).map((k, i) => rowCard(i, `<div style="margin-right:auto">${kasiala(L[i], k, 214, 54, v + i)}</div>` + X.pick(['kirjainten koko', 'viivalla pysyminen', 'sanaväli'], ['koko', 'viiva', 'väli'].indexOf(k), { fs: 15, h: 33, minW: 50, pad: 9, gap: 6, calc: 'korjaa:' + L[i] }), 66)).join(''), { gap: 5 });
    h += X.sec('Kirjoita virke siististi.', () => { const s = X.nth(S.VIRKE929, v); return X.cream(X.t(s, 20), W, 42, 'padding:0 18px;') + X.open(s, X.lines(2, { h: 54, write: s }), 'virke'); }, { gap: 5 });
    h += X.sec('Tarkista käsialasi. Väritä, kun kohta on kunnossa.', () => sjekk(['Kirjaimet ovat samankokoisia.', 'Ne seisovat viivalla.', 'Sanavälit näkyvät.'], 46));
  } else {
    h += X.sec('Mitä pitää korjata? Kirjoita sanat siististi.', () => mix(rng, ['koko', 'viiva', 'väli']).map((k, i) => X.card(X.col(X.row(X.num(i) + kasiala(L[i], k, 220, 50, v + i) + X.pick(['koko', 'viiva', 'väli'], ['koko', 'viiva', 'väli'].indexOf(k), { fs: 15, h: 32, minW: 50, pad: 9, gap: 6, calc: 'korjaa:' + L[i] }), 12) + X.open(L[i], X.lines(1, { w: W - 30, h: 50, write: L[i] }), 'siisti:' + L[i]), 3), W, 116, 'padding:0 14px;')).join(''), { gap: 6 });
    h += X.sec('Kirjoita virke kahdella kynällä. Ympyröi paras sanasi.', () => { const s = X.nth(S.VIRKE929, v + 3); return X.cream(X.t(s, 20), W, 40, 'padding:0 18px;') + X.open(s, X.lines(2, { h: 54, write: s }), 'virke'); }, { gap: 5 });
    h += X.sec('Mitä harjoittelet seuraavaksi? Miksi?', () => X.lines(1, { h: 54 }));
  }
  X.note('Kolme asiaa ratkaisee: kirjaimet ovat samankokoisia, ne seisovat viivalla ja sanojen välissä on tyhjää. Kirjaimet ovat tekstausta. Vasenkätinen kääntää paperia oikealle; kaikki kokeilevat, miltä kynä kädessä tuntuu. Käsialasta ei anneta moitteita, vaan yksi ohje kerrallaan.');
  return h;
}

/* ================================================================ G2-642 copy without mistakes */
function jaljenna({ level, v }, rng) {
  let h = '';
  const viisi = () => X.row(['lue', 'muista', 'peitä', 'kirjoita', 'tarkista'].map((s, i) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:20px;line-height:25px;color:${T.teal}">${i + 1}</span>` + X.t(s, 17), 8), (W - 32) / 5, 44, 'justify-content:center;')).join(''), 8);
  const L = step(S.RYHMA, v, 4, 3, 'r');
  h += X.sec(level === 3 ? 'Muista viisi vaihetta.' : 'Näin jäljennät virheettä.', viisi);
  if (level === 1) h += X.sec('Lue, muista, peitä ja kirjoita. Tarkista sitten.', () => L.map((x, i) => X.row(X.num(i) + X.t(x[0], 20), 10) + X.open(x[0], X.lines(1, { h: 62, write: x[0] }), 'jalj:' + x[0])).join(''), { gap: 6 });
  if (level === 1) h += X.sec('Montako sinulla meni oikein? Väritä.', () => X.row(D.again(4, ''), 10));
  if (level === 2) {
    h += X.sec('Mikä on jäljennetty oikein? Vertaa malliin ja ympyröi.', () => { const pos = X.positions(rng, 3, 3); return L.slice(0, 3).map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[0], 18, { style: vari }), 10) + `<div style="padding-left:28px">${wpick(rng, x[0], x[1], pos[i], { fs: 15, h: 32, pad: 6, gap: 5, read: false, cls: 'no-pos', calc: 'malli:' + x[0] })}</div>`, 5), W, 76, 'padding:0 10px;')).join(''); }, { gap: 6 });
    h += X.sec('Lue, muista, peitä ja kirjoita. Tarkista sitten.', () => step(S.RYHMA, v + 2, 8, 3, 'r', 3).filter((x) => !L.slice(0, 3).includes(x)).slice(0, 3).map((x, i) => X.row(X.num(i) + X.t(x[0], 20), 10) + X.open(x[0], X.lines(1, { h: 54, write: x[0] }), 'jalj:' + x[0])).join(''), { gap: 4 });
  }
  if (level === 3) {
    const F = X.nth(S.KOPIO, v);
    h += X.sec('Vertaa jäljennöstä malliin. Alleviivaa kolme väärää sanaa.', () => tekst([F[0]], { t: 'Malli', fs: 18 }) + X.open(F[2].join(', '), tekst([F[1]], { t: 'Jäljennös', fs: 18, white: true, read: false }), 'virheet'), { gap: 6 });
    h += X.sec('Kirjoita ne kolme sanaa oikein.', () => X.row(F[3].map((w) => X.open(w, X.lines(1, { w: third, h: 54, write: w }), 'sana:' + w)).join(''), 8));
    const s = X.nth(S.VIRKE929, v) , t = X.nth(S.VIRKE929, v + 2);
    h += X.sec('Jäljennä virkkeet muistista. Peitä malli ensin.', () => [s, t].map((q, i) => X.row(X.num(i) + X.t(q, 20), 10) + X.open(q, X.lines(1, { h: 54, write: q }), 'jalj:' + q)).join(''), { gap: 4 });
  }
  X.note('Oppilas ei piirrä kirjain kerrallaan, vaan muistaa kokonaisen sanaryhmän. Peittäminen on tärkein vaihe. Suomen sana kirjoitetaan melkein aina niin kuin se kuuluu: pitkä äänne kahdella kirjaimella (matto, tuuli), lyhyt yhdellä.');
  return h;
}

/* ================================================================ G2-920 practice words */
const LAJIT = Object.keys(S.RYHMA920);
function harjoitussanat({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Mikä sana on kirjoitettu oikein? Ympyröi se.', () => { const L = step(S.VALITSE, v, 5, 3, 'v'), pos = X.positions(rng, 5, 3); return L.map((x, i) => rowCard(i, wpick(rng, x[0], x.slice(1), pos[i], { fs: 19, h: 35, minW: 100, pad: 12, gap: 14, read: false, calc: 'oikein:' + x[0] }), 47)).join(''); }, { gap: 5 });
    h += X.sec('Lue, peitä ja kirjoita.', () => X.grid(LAJIT.map((l) => step(S.RYHMA920[l], v, 1, 1, 'q')[0]).map((w) => X.row(`<div style="width:104px">${X.t(w, 20)}</div>` + X.open(w, X.lines(1, { w: H2 - 114, h: 54, write: w }), 'kirj:' + w), 8)), 2, 5));
    h += X.sec('Valitse kolme vaikeaa sanaa. Kirjoita ne uudestaan.', () => X.row([0, 1, 2].map(() => X.lines(1, { w: third, h: 54 })).join(''), 8));
  } else if (level === 2) {
    const G = [LAJIT[0], LAJIT[1], LAJIT[2]].map((l) => [l, step(S.RYHMA920[l], v + 1, 3, 3, 'q')]);
    h += X.sec('Mikä sanassa on vaikeaa? Kirjoita sana oikeaan sarakkeeseen.', () => { const w = mix(rng, G.flatMap((g) => g[1])); return X.cream(X.grid(w.map((s) => `<div style="width:${(W - 60) / 5 - 6}px;text-align:center">${X.t(s, 19)}</div>`), 5, 4), W, 74, 'justify-content:center;') + D.kolonner(G.map(([l, s]) => [l, s]), 3, { h: 56, fs: 17 }); }, { gap: 6 });
    h += X.sec('Parisanelu: kaveri lukee neljä sanaa sarakkeista.', () => X.row(X.lines(2, { w: H2, h: 54 }) + X.lines(2, { w: H2, h: 54 }), 10));
    h += X.sec('Kirjoita virke, jossa on kaksi harjoitussanaa.', () => X.lines(1, { h: 54 }));
  } else {
    const p = X.nth(S.PARI, v);
    h += X.sec('Mikä on vaikeaa? Ympyröi vastaus.', () => { const A = mix(rng, [0, 1, 2].map((i) => [step(S.RYHMA920[LAJIT[i]], v + 3, 1, 1, 'q')[0], i])); return A.map(([w, r], i) => rivi(i, w, ['pitkä äänne', 'äng-äänne', 'h ennen konsonanttia'], r, 'laji', { w: 130, h: 44 })).join(''); }, { gap: 5 });
    h += X.sec('Valitse kahdeksan omaa harjoitussanaa.', () => X.grid(Array.from({ length: 8 }, () => X.lines(1, { w: fourth, h: 52 })), 4, 5));
    h += X.sec('Taita paperi. Kaveri lukee sanasi, sinä kirjoitat.', () => X.grid(Array.from({ length: 8 }, () => X.lines(1, { w: fourth, h: 52 })), 4, 5));
    h += X.sec('Tarkista. Kirjoita väärin mennyt sana kolme kertaa.', () => X.row([0, 1, 2].map(() => X.lines(1, { w: third, h: 52 })).join(''), 8));
    X.readAloud('Sanoja oppilaalle, joka ei keksi omia', [...p[0], ...p[1]].join(', '));
  }
  X.note('Vaikeita paikkoja suomessa: pitkä äänne (matto, kuuma), äng-äänne (kenkä, kengät), h ennen konsonanttia (lahti, vihko) ja n sanan lopussa (minun, sitten), joka ei aina kuulu puheessa. Kahdeksan sanaa viikossa riittää, kun lapsi on valinnut ne itse.');
  return h;
}

/* ================================================================ G2-010 typing */
const RIVIT = [['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '+', '´'], ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'Å', '¨'], ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ö', 'Ä', "'"], ['<', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '-']];
function nappaimisto(o = {}) {
  const k = o.k || 42, g = 5, x0 = [0, 22, 32, 56], H = 5 * (k + g) + 6, home = 'ASDFJKLÖ', key = (x, y, w, s, on, fs = 17) => `<rect x="${x}" y="${y}" width="${w}" height="${k}" rx="7" fill="${on ? T.cream : '#FFFFFF'}" stroke="${on ? T.teal : T.ink}" stroke-width="${on ? 2.4 : 1}"/><text x="${x + w / 2}" y="${y + k / 2 + fs * 0.35}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="${fs}" fill="${T.ink}">${esc(s)}</text>`;
  let s = ''; const full = W;
  RIVIT.forEach((r, i) => { const y = 3 + i * (k + g), dx = i === 3 ? 78 : x0[i]; if (i === 3) s += key(1.5, y, 72, 'vaihto', o.merkit, 13); r.forEach((c, j) => { s += key(dx + 1.5 + j * (k + g), y, k, c, o.koti && home.includes(c) || (o.merkit && '+1,.'.includes(c) && c !== ''), 17); }); const e = dx + 1.5 + r.length * (k + g), name = ['pois', '', 'rivi', 'vaihto'][i]; if (name) s += key(e, y, full - e - 2, name, o.merkit, 13); });
  s += key(150, 3 + 4 * (k + g), 320, 'välilyönti', o.merkit, 14);
  return svgBox(`<svg xmlns="http://www.w3.org/2000/svg" width="${full}" height="${H}" viewBox="0 0 ${full} ${H}">${s}</svg>`, full, H, ' data-no-kb="1" data-lc-open="1"');
}
function nappaimet({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Väritä A S D F sinisellä ja J K L Ö punaisella.', () => nappaimisto({ koti: true }));
    h += X.sec('Mikä sormi painaa? Kirjoita oikea numero.', () => parit(rng, step(S.SORMI, v, 4, 1, 's'), { lw: 200, h: 42, fs: 18, fs2: 18, calc: 'sormi' }));
    h += X.sec('Naputa paperilla, sitten laitteella. Väritä ympyrä.', () => [...X.nth(S.PERUSRIVI, v), 'oma nimi'].map((s) => X.cream(`<div style="margin-right:auto">${X.t(s, 20, { read: false, style: 'letter-spacing:1.5px' })}</div>` + ring(24), W, 38, 'padding:0 18px;')).join(''), { gap: 5 });
  } else if (level === 2) {
    h += X.sec('Etsi väritetyt näppäimet. Miten saat nämä? Kirjoita numero.', () => nappaimisto({ merkit: true, k: 38 }) + parit(rng, step(S.ETSI, v, 5, 1, 'e'), { lw: 236, h: 40, fs: 17, fs2: 17, calc: 'nappain' }), { gap: 7 });
    h += X.sec('Kirjoita viesti laitteella. Väritä ympyrä, kun rivi on valmis.', () => X.nth(S.LAUSE, v).map((s) => X.cream(`<div style="margin-right:auto">${X.t(s, 18)}</div>` + ring(24), W, 36, 'padding:0 18px;')).join(''), { gap: 4 });
  } else {
    h += X.sec('Mitä kirjoittaja unohti painaa? Ympyröi vastaus.', () => mix(rng, step(S.VIRHE.filter((x) => x[1] === 'välilyönti'), v, 2, 1, 'v').concat(step(S.VIRHE.filter((x) => x[1] === 'vaihtonäppäin'), v, 2, 1, 'v'), step(S.VIRHE.filter((x) => x[1] === 'piste'), v, 1, 1, 'v'))).map(([s, r], i) => rowCard(i, virhe(s, 270) + X.pick(['välilyönti', 'vaihtonäppäin', 'piste'], ['välilyönti', 'vaihtonäppäin', 'piste'].indexOf(r), { fs: 15, h: 33, minW: 44, pad: 9, gap: 6, calc: 'unohti:' + s }), 45)).join(''), { gap: 5 });
    h += X.sec('Kirjoita virkkeet laitteella oikein. Väritä ympyrä.', () => X.row(['Virheet ovat poissa.', 'Luin virkkeet läpi.', 'Tallensin tekstin.'].map((s) => X.cream(X.row(ring(24) + X.small(s), 8), third, 42, 'justify-content:center;')).join(''), 8));
    h += X.sec('Suunnittele kolmen virkkeen viesti. Kirjoita se sitten laitteella.', () => X.lines(4, { h: 54 }));
    h += X.sec('Mikä näppäin oli vaikein löytää?', () => X.lines(1, { h: 54 }));
  }
  X.note('Etusormet löytävät paikkansa näppäinten F ja J kohoumista. Peukalo painaa välilyöntiä, pikkusormi vaihtonäppäintä. Nopeutta ei mitata: tärkeää on, että sama sormi painaa aina samaa näppäintä. Kuvassa on suomalainen näppäimistö; ”pois” on askelpalautin ja ”rivi” rivinvaihto. Tabletin näppäimistössä vaihtonäppäin on nuoli.');
  return h;
}

/* ================================================================ G2-180 dictation */
function sanelu({ level, v }, rng) {
  const F = X.nth(S.SANELU, v); let h = '';
  if (level === 1) {
    X.readAloud('Sanele virkkeet', F.v.join('\n'));
    h += X.sec('Kuuntele. Kirjoita sana, joka puuttuu.', () => D.hullskriv(F.v.map((s, i) => [s.replace(F.a[i], '_'), F.a[i]]), { lw: 210, fs: 19, h: 62, lh: 54, calc: 'aukko' }), { gap: 6 });
    const L = step(S.KUMPI, v, 3, 2, 'k');
    X.readAloud('Lue tehtävä 2', L.map((x) => x[0]).join('\n'));
    h += X.sec('Kuuntele. Ympyröi virke, joka on kirjoitettu oikein.', () => { const pos = X.positions(rng, 3, 2); return L.map((x, i) => rowCard(i, wpick(rng, x[0], [x[1]], pos[i], { fs: 17, h: 35, minW: 150, pad: 12, gap: 14, read: false, calc: 'kumpi:' + x[0] }), 48)).join(''); }, { gap: 5 });
    h += X.sec('Kirjoita yksi virke kokonaan.', () => X.lines(2, { h: 54 }));
  } else if (level === 2) {
    X.readAloud('Sanele virkkeet', F.v.join('\n'));
    h += X.sec('Kuuntele ja kirjoita neljä virkettä.', () => F.v.map((s, i) => X.row(X.num(i) + X.open(s, X.lines(1, { w: W - 34, h: 58, write: s }), 'sanelu:' + (i + 1)), 10)).join(''), { gap: 7 });
    h += X.sec('Tarkista. Väritä, kun kohta on kunnossa.', () => X.grid(S.VIRHELAJI.map((s) => X.cream(X.row(ring(24) + X.small(s), 10), H2, 42, 'padding:0 14px;')), 2, 6));
    const L = step(S.KUMPI, v + 2, 3, 2, 'k');
    h += X.sec('Kumpi on oikein? Ympyröi se.', () => { const pos = X.positions(rng, 3, 2); return L.map((x, i) => rowCard(i, wpick(rng, x[0], [x[1]], pos[i], { fs: 17, h: 35, minW: 150, pad: 12, gap: 14, read: false, calc: 'kumpi:' + x[0] }), 48)).join(''); }, { gap: 5 });
  } else {
    const P = X.nth(S.PITKA, v); X.readAloud('Sanele virkkeet', P.join('\n'));
    h += X.sec('Kuuntele ja kirjoita kolme virkettä.', () => P.map((s, i) => X.row(X.num(i) + X.open(s, X.lines(1, { w: W - 34, h: 56, write: s }), 'sanelu:' + (i + 1)), 10)).join(''), { gap: 6 });
    h += X.sec('Mikä virhe virkkeessä on? Kirjoita numero.', () => X.cream(X.row(S.VIRHELAJI.map((s, i) => X.t(`${i + 1} ${s}`, 16, { style: 'white-space:nowrap' })).join(''), 18), W, 40, 'justify-content:space-around;padding:0 8px;') + mix(rng, [0, 1, 2, 3].map((r) => step(S.MIKAVIRHE.filter((x) => x[1] === r), v, 1, 1, 'm')[0])).map(([s, r], i) => rowCard(i, virhe(s, 430) + X.ans(r + 1, { w: 44, h: 34, calc: 'virhe:' + s }), 45)).join(''), { gap: 5 });
    h += X.sec('Mitä virheitä sinulla oli? Kirjoita yksi sana oikein.', () => X.lines(1, { h: 56 }));
  }
  X.note('Lue virke ensin kokonaan, sitten osissa, lopuksi vielä kerran kokonaan. Oppilas tarkistaa itse, ennen kuin malli näytetään. Laskekaa mieluummin oikeat sanat kuin virheet.');
  return h;
}

/* ================================================================ G2-919 fair copy */
function paperi(kind, w = 190, h = 132) {
  const ln = (x1, y, x2, r = 0) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y + r}" stroke="${T.ink}" stroke-width="3.4" stroke-linecap="round"/>`;
  const ok = `<line x1="34" y1="0" x2="34" y2="${h}" stroke="${T.coral}" stroke-width="1.4"/><line x1="62" y1="22" x2="128" y2="22" stroke="${T.teal}" stroke-width="6" stroke-linecap="round"/>` + [46, 64, 82, 100, 118].map((y, i) => ln(44, y, [172, 166, 172, 160, 110][i])).join('');
  const reuna = `<line x1="34" y1="0" x2="34" y2="${h}" stroke="${T.coral}" stroke-width="1.4"/>` + [16, 36, 56, 76, 96, 116].map((y, i) => ln([6, 20, 4, 40, 10, 28][i], y, [184, 150, 186, 186, 120, 184][i], [3, -5, 6, -4, 5, 2][i])).join('');
  const sotku = `<line x1="34" y1="0" x2="34" y2="${h}" stroke="${T.coral}" stroke-width="1.4"/><line x1="62" y1="22" x2="128" y2="22" stroke="${T.teal}" stroke-width="6" stroke-linecap="round"/>` + [46, 64, 82, 100, 118].map((y, i) => ln(44, y, [172, 166, 172, 160, 110][i])).join('') + `<path d="M60 58 L104 74 M62 74 L108 58 M70 54 L96 80 M118 92 q14 -14 26 2 q8 18 -10 18 q-24 0 -16 -20" fill="${T.ink}" fill-opacity="0.55" stroke="${T.ink}" stroke-width="3"/>`;
  return svgBox(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 190 132"><rect x="1.5" y="1.5" width="187" height="129" rx="4" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1.2"/>${{ ok, reuna, sotku }[kind]}</svg>`, w, h, ` data-no-paper="${kind}"`);
}
/** a line with corrections: the struck word and the right one above it, or only the wrong word underlined */
const korjattu = (s, raw) => esc(s).replace(/\{([^|}]*)(?:\|([^}]*))?\}/g, (m, a, b) => (raw || b === undefined ? `<span data-no-err="1" style="text-decoration:underline wavy #C2161C 2px;text-underline-offset:5px">${a}</span>` : `<span style="position:relative;display:inline-block"><span data-no-err="1" style="text-decoration:line-through;text-decoration-color:#C2161C;text-decoration-thickness:2.5px">${a}</span><span style="position:absolute;left:0;top:-21px;font-size:17px;line-height:20px;color:#C2161C;white-space:nowrap">${b}</span></span>`));
function puhtaaksi({ level, v }, rng) {
  const F = X.nth(S.PUHTAAKSI, v); let h = '';
  const luonnos = (rows, raw) => X.cream(X.col(X.t(F.t, 21, { style: vari + (raw ? '' : ';margin-bottom:12px') }) + rows.map((s) => `<span class="no-t" data-dk-box data-no-read="1" style="font-size:20px;line-height:${raw ? 32 : 46}px;padding-top:${raw ? 0 : 6}px">${korjattu(s, raw)}</span>`).join(''), 0), W, rows.length * (raw ? 32 : 52) + (raw ? 48 : 58), 'padding:0 20px;', ' data-no-text="1"');
  const siisti = (n) => X.unpat(rng, step(S.SIISTI.filter((x) => x[1]), v, Math.ceil(n / 2), 1, 's').concat(step(S.SIISTI.filter((x) => !x[1]), v, Math.floor(n / 2), 1, 's')).map((x) => x), (x) => x[1]).map(([s, r], i) => rivi(i, s, ['siisti', 'sotkuinen'], r ? 0 : 1, 'siisti', { h: 43, w: 380 })).join('');
  if (level === 1) {
    h += X.sec('Mikä sivu on kirjoitettu puhtaaksi? Ympyröi se.', () => { const at = v % 3, l = v % 2 ? ['reuna', 'sotku'] : ['sotku', 'reuna']; l.splice(at, 0, 'ok'); return X.row(X.pick(l.map((k) => ({ html: paperi(k), text: { ok: 'siisti sivu', reuna: 'sivu ilman marginaalia', sotku: 'sivu, jossa on sotkua' }[k] })), at, { h: 144, minW: 200, pad: 4, gap: 12, cls: 'no-pos', calc: 'sivu' }), 0, `width:${W}px;justify-content:center`); });
    h += X.sec('Lue teksti. Virheet on jo korjattu punaisella.', () => luonnos(F.r));
    h += X.sec('Kirjoita teksti puhtaaksi. Aloita otsikosta.', () => X.open([F.t, ...F.l].join(' '), X.lines(1, { w: 360, h: 54, write: F.t }) + F.l.map((s) => X.lines(1, { h: 54, write: s })).join(''), 'puhtaaksi'), { gap: 3 });
  } else if (level === 2) {
    h += X.sec('Millainen sivu tämä on? Ympyröi vastaus.', () => siisti(4), { gap: 5 });
    h += X.sec('Lue teksti. Virheet on jo korjattu punaisella.', () => luonnos(F.r));
    h += X.sec('Kirjoita otsikko ja teksti puhtaaksi.', () => X.open([F.t, ...F.l].join(' '), X.lines(1, { w: 360, h: 54, write: F.t }) + F.l.map((s) => X.lines(1, { h: 54, write: s })).join(''), 'puhtaaksi'), { gap: 3 });
    h += X.sec('Tarkista sivusi.', () => sjekk(['otsikko', 'marginaali', 'sanavälit', 'luettava käsiala'], 44));
  } else {
    const R = [...F.r, ...F.r2], L = [...F.l, ...F.l2];
    h += X.sec('Neljä sanaa on väärin. Kirjoita teksti puhtaaksi.', () => luonnos(R, true) + X.open([F.t, ...L].join(' '), X.lines(1, { w: 360, h: 52, write: F.t }) + L.map((s) => X.lines(1, { h: 52, write: s })).join(''), 'puhtaaksi'), { gap: 5 });
    h += X.sec('Millainen sivu tämä on? Ympyröi vastaus.', () => siisti(3), { gap: 5 });
    h += X.sec('Mikä omassa sivussasi onnistui? Mitä vielä harjoittelet?', () => X.lines(1, { h: 52 }));
  }
  X.note(`Oikea teksti: ${F.t}. ${F.l.join(' ')}${level === 3 ? ' ' + F.l2.join(' ') : ''} Puhtaaksi kirjoitetaan vain tekstejä, joilla on lukija: kirje, juliste, luokan kirja. Yksi siisti yliviivaus on sallittu.`);
  return h;
}

const PAGES = {
  'G2-733': { fn: osat, mode: 'tarinan-osat', short: 'tarinan kolme osaa', aim: 'Oppilas löytää tarinasta alun, tapahtuman ja lopun ja kirjoittaa itse lopun.', hint: 'Kertokaa yhdessä tuttu tarina kolmella virkkeellä: yksi virke jokaiselle osalle.' },
  'G2-734': { fn: henkilo, mode: 'kuvaile-henkilo', short: 'kuvaile henkilö', aim: 'Oppilas kuvailee keksityn henkilön ulkonäköä ja luonnetta ja näyttää luonteen teoilla.', hint: 'Lukekaa arvoitukset ääneen. Kuulijat piirtävät henkilön.' },
  'G2-735': { fn: tarinakartta, mode: 'tarinakartta', short: 'tarinakartta', aim: 'Oppilas suunnittelee tarinan tukisanoilla: kuka, missä, milloin, pulma ja ratkaisu.', hint: 'Säilyttäkää kartta: samasta kartasta kirjoitetaan tarina seuraavalla tunnilla.' },
  'G2-736': { fn: kirjoita, mode: 'kirjoita-tarina', short: 'kirjoita tarina', aim: 'Oppilas kirjoittaa tarinan, jossa on alku, tapahtuma ja loppu.', hint: 'Tarinaa saa jatkaa vihkoon. Pituus ei ole tavoite.' },
  'G2-737': { fn: paranna, mode: 'paranna-tekstia', short: 'lue ystävälle ja paranna', aim: 'Oppilas lukee tekstinsä ystävälle, kuuntelee palautteen ja korjaa tekstiään tarkistuslistan avulla.', hint: 'Yksi asia kerrallaan riittää. Kirjoittaja itse pitää kynää kädessä.' },
  'G2-929': { fn: kynat, mode: 'kokeile-kynia', short: 'kynät ja käsiala', aim: 'Oppilas kokeilee erilaisia kyniä ja tarkistaa käsialastaan koon, sanavälin ja viivan.', hint: 'Tuo luokkaan viisi erilaista kynää ja kynänpidikkeitä kokeiltavaksi.' },
  'G2-642': { fn: jaljenna, mode: 'jaljenna', short: 'jäljennä virheettä', aim: 'Oppilas jäljentää sanaryhmiä ja virkkeitä muistista ja tarkistaa ne itse.', hint: 'Mallin voi kiinnittää oveen: oppilas kävelee katsomaan, muistaa ja kirjoittaa paikallaan.' },
  'G2-920': { fn: harjoitussanat, mode: 'harjoitussanat', short: 'harjoitussanat ja parisanelu', aim: 'Oppilas huomaa, mikä sanassa on vaikeaa, valitsee omat harjoitussanansa ja harjoittelee niitä parin kanssa.', hint: 'Jokaisella saa olla eri sanat. Vaihtakaa sanat vasta, kun ne sujuvat.' },
  'G2-010': { fn: nappaimet, mode: 'nappaimet', short: 'kymmenen sormea', aim: 'Oppilas tietää, mikä sormi painaa mitäkin näppäintä, ja löytää isot kirjaimet ja merkit.', hint: 'Viisi minuuttia päivässä on parempi kuin tunti viikossa.' },
  'G2-180': { fn: sanelu, mode: 'sanelu', short: 'virkesanelu', aim: 'Oppilas kirjoittaa kuulemansa virkkeen ja tarkistaa sen itse.', hint: 'Sanelussa saa pyytää toistoa. Se on hyvää kuuntelemista.' },
  'G2-919': { fn: puhtaaksi, mode: 'puhtaaksi', short: 'puhtaaksikirjoitus', aim: 'Oppilas kirjoittaa korjatun tekstin puhtaaksi siististi: otsikko, marginaali ja sanavälit.', hint: 'Ripustakaa valmiit tekstit seinälle: puhtaaksikirjoituksella on lukija.' },
};
module.exports = { PAGES, build: D.builder(PAGES), kasiala, nappaimisto };
