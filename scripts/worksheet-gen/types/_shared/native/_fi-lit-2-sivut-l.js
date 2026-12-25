/**
 * _fi-lit-2-sivut-l.js: Finnish 2. luokka, the workshop: G1-501 whole sentences, G1-502 sentence halves, G1-504 read and answer, G1-505
 * true or not. The makers keep the types' own Finnish page; the copies of the year are these. Texts: data/literacy/fi-lit-2-paja.js.
 */
'use strict';
const D = require('./_fi-lit-2-osat.js');
const { X, W, T, rowCard, wpick, kys, oikein, parit, step, tekst } = D;
const B = require('../../../data/literacy/fi-lit-2-paja.js');
const kaksi = (rng, items, sanat, o = {}) => oikein(rng, X.unpat(rng, items.map((x) => [x[0], !!x[1]]), (x) => x[1]), { sanat, ...o });
/** a text whose sentences are numbered, so that a child can point to one */
const nroTeksti = (x, o = {}) => tekst(x.map((s, i) => `${i + 1}) ${s}`), o);
const kirjoita = (q, k, calc, o = {}) => X.col(X.p(q, W, 18, { lh: 23 }) + X.open(k, X.lines(1, { h: o.h || 50 }), calc + ':' + q), 1);

/* ================================================================ G1-501 is it a sentence */
const paljas = (s) => s.replace(/[.!?]$/, '').replace(/^./, (c) => c.toLowerCase());
function virke({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const K = step(B.KESKEN, v, 3, 2, 'k'), V = [...step(B.VALMIS, v, 2, 2, 'v'), ...step(B.HUUTO, v, 1, 1, 'h')];
    h += X.sec('Virke alkaa isolla kirjaimella ja päättyy merkkiin.', () => X.cream(X.row(X.t('Koira nukkuu sohvalla.', 22, { read: false }), 0), W, 50, 'justify-content:center;'));
    h += X.sec('Onko tämä virke? Ympyröi vastaus.', () => kaksi(rng, [...K.map((x) => [x[0], 0]), ...V.map((x) => [x, 1])], ['virke', 'ei virke'], { h: 48, calc: 'virke' }), { gap: 5 });
    h += X.sec('Tee tästä virke. Keksi, mitä tapahtuu.', () => { const F = K[0]; return X.t(F[0], 20, { read: false }) + X.open(`esimerkiksi: ${F[1]}`, X.lines(2, { h: 54 }), 'taydenna:' + F[0]); });
  } else if (level === 2) {
    const K = step(B.KESKEN, v + 2, 3, 2, 'k'), V = step(B.VALMIS, v + 1, 3, 2, 'v');
    h += X.sec('Isot kirjaimet ja merkit puuttuvat. Onko ajatus valmis?', () => kaksi(rng, [...K.map((x) => [x[0], 0]), ...V.map((x) => [paljas(x), 1])], ['valmis', 'kesken'], { h: 46, calc: 'valmis' }), { gap: 4 });
    h += X.sec('Kirjoita valmis ajatus oikein virkkeeksi.', () => X.t(paljas(V[1]), 20, { read: false }) + X.open(V[1], X.lines(1, { h: 54, write: V[1] }), 'virkkeeksi:' + paljas(V[1])));
    h += X.sec('Tee keskeneräisistä kokonaiset virkkeet.', () => K.slice(0, 2).map((x) => X.t(x[0], 18, { read: false }) + X.open(`esimerkiksi: ${x[1]}`, X.lines(1, { h: 54 }), 'taydenna:' + x[0])).join(''), { gap: 3 });
  } else {
    const a = step(B.PUTKI.filter((x) => x[1] === 2), v, 2, 1, 'p'), b = step(B.PUTKI.filter((x) => x[1] === 3), v, 2, 1, 'p'), L = X.unpat(rng, [...a, ...b], (x) => x[1] === 2), K = step(B.KESKEN, v + 4, 1, 1, 'k')[0];
    h += X.sec('Montako virkettä tässä on? Kirjoita luku.', () => L.map((x, i) => rowCard(i, `<div style="flex:1">${X.p(x[0], 520, 18, { lh: 23, read: false })}</div>` + X.ans(x[1], { w: 44, h: 36, calc: 'virkkeita:' + x[0] }), 48)).join(''));
    h += X.sec('Kirjoita kaksi riviä oikein. Muista isot kirjaimet ja pisteet.', () => X.lines(4, { h: 50 })); X.pushKey(`${X.page().sec}a`, L.map((x) => x[2]).join(' · '));
    h += X.sec('Tee tästä kokonainen virke.', () => X.t(K[0], 18, { read: false }) + X.open(`esimerkiksi: ${K[1]}`, X.lines(1, { h: 52 }), 'taydenna:' + K[0]));
  }
  X.note('Virke alkaa isolla alkukirjaimella ja päättyy pisteeseen, kysymysmerkkiin tai huutomerkkiin. Lyhytkin virke voi olla kokonainen: ”Vauva nauroi.” Lue sanat ääneen ja kysy: Kuulostaako ajatus valmiilta, vai jääkö jotakin odottamaan?');
  return h;
}

/* ================================================================ G1-502 halves */
function puolikkaat({ level, v }, rng) {
  const S = X.nth(B.PUOLET, v + (level === 1 ? 0 : level === 2 ? 2 : 4)), muu = X.nth(B.PUOLET, v + (level === 1 ? 1 : level === 2 ? 3 : 0)), alku = X.nth(B.ALUT, v + level * 2); let h = '';
  if (level === 1) {
    h += X.sec('Mikä loppu sopii alkuun? Kirjoita oikea numero.', () => parit(rng, S, { lw: 270, fs2: 18, h: 46, calc: 'loppu2' }));
    h += X.sec('Kirjoita yksi virke kokonaan.', () => X.lines(2, { h: 54 })); X.pushKey(`${X.page().sec}a`, `esimerkiksi: ${S[0].join(' ')}`);
    h += X.sec('Keksi loppu itse.', () => X.t(alku, 20, { read: false }) + X.lines(1, { h: 56 }));
    h += X.sec('Piirrä kuva omasta virkkeestäsi.', () => X.draw('', 84));
  } else if (level === 2) {
    const M = S.slice(0, 4), R = rng.shuffle([...M.map((x) => x[1]), muu[4][1]]);
    h += X.sec('Mikä loppu sopii alkuun? Yksi loppu jää yli.', () => X.row(X.col(M.map((x, i) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:19px;color:${T.teal}">${i + 1}</span>` + X.t(x[0], 18), 12), 268, 46, 'padding:0 14px;')).join(''), 8) + X.col(R.map((e) => { const i = M.findIndex((x) => x[1] === e); return X.card(X.row(X.ans(i < 0 ? '–' : i + 1, { w: 38, h: 34, calc: 'loppu2:' + e }) + X.t(e, 18), 12), W - 282, 40, 'padding:0 12px;'); }).join(''), 5), 14, 'align-items:center;'));
    h += X.sec('Kirjoita virkkeet kokonaan.', () => M.slice(0, 2).map((x) => X.open(x.join(' '), X.lines(1, { h: 52 }), 'kokonaan:' + x[0])).join(''), { gap: 2 });
    h += X.sec('Keksi alku lopulle, joka jäi yli.', () => X.lines(1, { h: 54 }) + X.t('… ' + muu[4][1], 18, { read: false }), { gap: 2 });
    h += X.sec('Keksi loppu itse.', () => X.t(alku, 18, { read: false }) + X.lines(1, { h: 54 }), { gap: 2 });
  } else {
    h += X.sec('Mikä loppu sopii alkuun? Ympyröi se.', () => { const pos = X.positions(rng, 3, 3); return S.slice(0, 3).map((x, i) => rowCard(i, X.col(X.t(x[0], 18) + wpick(rng, x[1], [S[(i + 1) % 5][1], S[(i + 3) % 5][1]], pos[i], { fs: 16, h: 31, minW: 80, pad: 11, gap: 4, vertical: true, calc: 'loppu2:' + x[0] }), 4), 132)).join(''); }, { gap: 5 });
    h += X.sec('Kirjoita alkuihin omat loput.', () => [S[3][0], S[4][0]].map((a) => X.t(a, 18, { read: false }) + X.lines(1, { h: 52 })).join(''), { gap: 1 });
    h += X.sec('Kirjoita oma virke, jossa on sana koska tai mutta.', () => X.lines(1, { h: 52 }));
  }
  X.note('Loppu sopii, kun virkkeessä on järkeä alusta loppuun. Pilkku kertoo, missä puolikkaat kohtaavat: se tulee sanojen kun, jos, koska, että ja joka edelle tai niiden lauseen jälkeen. Oma loppu voi olla hassu, kunhan virke on kokonainen.');
  return h;
}

/* ================================================================ G1-504 read and answer */
function lue({ level, v }, rng) {
  const F = X.nth(B.LUE, v + level - 1), x = F.x.slice(0, { 1: 5, 2: 7, 3: 9 }[level]); let h = '';
  if (level === 1) {
    h += X.sec('Lue teksti.', () => tekst(x, { t: F.t, p: F.p, sz: 80, fs: 18 }));
    h += X.sec('Mitä luit? Ympyröi vastaus.', () => kys(rng, F.q.slice(0, 2)));
    h += X.sec('Vastaa kokonaisella virkkeellä.', () => kirjoita(F.o[0][0], F.o[0][1], 'avoin', { h: 56 }));
    h += X.sec('Piirrä kohta, josta pidit.', () => X.draw('', 100));
  } else if (level === 2) {
    h += X.sec('Lue teksti. Virkkeet on numeroitu.', () => nroTeksti(x, { t: F.t, p: F.p, sz: 80, fs: 17 }));
    h += X.sec('Mikä virke kertoo sen? Kirjoita virkkeen numero.', () => [0, 1, 2].map((i) => rowCard(i, `<div style="flex:1">${X.p(F.q[i][0], 480, 18, { lh: 23 })}</div>` + X.ans(F.n[i], { w: 44, h: 36, calc: 'virkenro:' + F.q[i][0] }), 46)).join(''), { gap: 5 });
    h += X.sec('Vastaa kokonaisella virkkeellä.', () => F.o.map(([q, k]) => kirjoita(q, k, 'avoin')).join(''), { gap: 3 });
  } else {
    h += X.sec('Lue teksti.', () => tekst(x, { t: F.t, fs: 17 }), { gap: 4 });
    h += X.sec('Mitä luit? Ympyröi vastaus.', () => kys(rng, F.q.slice(2)), { gap: 4 });
    h += X.sec('Vastaus on rivien välissä. Päättele se.', () => kys(rng, [F.m], { wide: true }), { gap: 4 });
    h += X.sec('Kirjoita kysymys tekstistä. Kaveri vastaa ääneen.', () => X.lines(1, { h: 42 }));
  }
  X.note('Pyydä lasta näyttämään tekstistä kohta, josta vastaus löytyy. Kokonainen vastaus toistaa osan kysymyksestä: Missä takki oli? Takki oli naulakossa. Muunkinlainen virke kelpaa, jos asia on oikein.');
  return h;
}

/* ================================================================ G1-505 true, not true, not told */
function tosi({ level, v }, rng) {
  const F = X.nth(B.TOSI, v + level - 1), x = F.x.slice(0, { 1: 5, 2: 7, 3: 9 }[level]); let h = '';
  const korjaus = (s, hh = 54) => X.t(s[0], 18, { read: false }) + X.open(s[3], X.lines(1, { h: hh }), 'korjaus:' + s[0]);
  if (level === 1) {
    h += X.sec('Lue teksti.', () => tekst(x, { t: F.t, p: F.p, sz: 80, fs: 18 }));
    h += X.sec('Kirjoita O (oikein) tai V (väärin).', () => kaksi(rng, F.s.slice(0, 4), ['oikein', 'väärin'], { h: 48, calc: 'tosi' }), { gap: 5 });
    h += X.sec('Tämä on väärin. Kirjoita se oikein.', () => korjaus(F.s[1]));
    h += X.sec('Piirrä kuva yhdestä virkkeestä.', () => X.draw('', 90));
  } else if (level === 2) {
    const L = [F.s[4], F.s[1], F.s[2], F.s[5]];
    h += X.sec('Lue teksti. Virkkeet on numeroitu.', () => nroTeksti(x, { t: F.t, p: F.p, sz: 80, fs: 17 }));
    h += X.sec('Kirjoita O (oikein) tai V (väärin).', () => kaksi(rng, L, ['oikein', 'väärin'], { h: 44, calc: 'tosi' }), { gap: 4 });
    h += X.sec('Mikä virke todistaa sen? Kirjoita virkkeen numero.', () => X.grid([F.s[0], F.s[4]].map((s, i) => X.card(X.row(X.num(i) + X.p(s[0], X.gridW || 210, 16, { lh: 20 }) + X.ans(s[2], { w: 42, h: 36, calc: 'virkenro:' + s[0] }), 10, 'width:100%;justify-content:space-between'), (W - 8) / 2, 56, 'padding:0 12px;')), 2, 8));
    h += X.sec('Tämä on väärin. Kirjoita se oikein.', () => korjaus(F.s[5]));
  } else {
    const L = [[F.s[6][0], 0], [F.s[7][0], 1], [F.e[0], 2], [F.s[3][0], 1], [F.e[1], 2]];
    h += X.sec('Lue teksti.', () => tekst(x, { t: F.t, fs: 17 }));
    h += X.sec('Kirjoita O (oikein), V (väärin) tai E (ei kerrota tekstissä).', () => (() => { let u; for (let k = 0; k < 40; k++) { u = X.unpat(rng, L, (y) => y[1] === 2); if (u[4][1] === [2, 1, 0][v % 3]) break; } return u; })().map(([s, k], i) => rowCard(i, `<div style="flex:1">${X.p(s, 480, 17, { lh: 21 })}</div>` + X.ans('OVE'[k], { w: 52, h: 33, calc: 'tosi3:' + s }), 41)).join(''), { gap: 3 });
    h += X.sec('Tämä on väärin. Kirjoita se oikein.', () => korjaus(F.s[7], 48));
    h += X.sec('Keksi kaverille väite tekstistä. Onko se oikein vai väärin?', () => X.lines(1, { h: 46 }));
  }
  X.note(`Lapsi näyttää aina kohdan, joka todistaa vastauksen. ”Ei kerrota” tarkoittaa, että asia voi olla totta, mutta teksti ei kerro sitä. Se on eri asia kuin ”väärin”: silloin teksti kertoo jotakin muuta.`);
  return h;
}

const PAGES = {
  'G1-501': { fn: virke, mode: 'onko-virke', short: 'kokonainen virke', aim: 'Oppilas erottaa kokonaisen virkkeen keskeneräisestä ja kirjoittaa sen oikein.', hint: 'Lue sanat ääneen. Jääkö jotakin odottamaan?' },
  'G1-502': { fn: puolikkaat, mode: 'puolikkaat', short: 'virkkeen alku ja loppu', aim: 'Oppilas yhdistää virkkeen alun ja lopun niin, että virkkeessä on järkeä.', hint: 'Lue alku ja jokainen loppu ääneen peräkkäin.' },
  'G1-504': { fn: lue, mode: 'lue-vastaa', short: 'lue ja vastaa', aim: 'Oppilas löytää vastauksen tekstistä ja kirjoittaa sen kokonaisena virkkeenä.', hint: 'Lue ensin kysymys ja sitten teksti uudestaan.' },
  'G1-505': { fn: tosi, mode: 'oikein-vaarin', short: 'oikein vai väärin', aim: 'Oppilas tarkistaa väitteen tekstistä ja näyttää kohdan, joka todistaa sen.', hint: 'Laita sormi sen virkkeen kohdalle, joka kertoo asian.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
