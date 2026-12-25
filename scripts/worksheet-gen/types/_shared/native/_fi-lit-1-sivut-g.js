/**
 * _fi-lit-1-sivut-g.js: four types whose Finnish page stood in the source and was never published (Batch fi-lit-1, 2026-12-24): long or
 * short vowel, look cover write check, the right spelling, a postcard. The old pages asked for words with letters the class has not
 * met (robotti, shortsit), wrote mistakes no Finnish child makes (cissa) or gave the same copy five times; these are new pages under
 * the same title and instruction. Bank: data/literacy/fi-lit-1-oikein.js.
 */
'use strict';
const D = require('./_fi-lit-1-osat.js'), S = require('./_fi-lit-1-sivut-a.js'), E = require('./_fi-lit-1-sivut-e.js');
const { X, P, W, T, esc, H2, pc, rowCard, wpick, rinki, mix, start } = D;
const { sanelu, jaljenna } = S, { step, key, kirjoita, third } = E;
const O = require('../../../data/literacy/fi-lit-1-oikein.js');

/* ================================================================ G1-495 long or short vowel */
const eka = (w) => /^([^aeiouyäö]*)([aeiouyäö]+)(.*)$/.exec(w).slice(1), PITKA = (w) => eka(w)[1].length === 2;
const viiva = `<svg width="36" height="16" viewBox="0 0 36 16"><rect x="2" y="4" width="32" height="8" rx="4" fill="${T.ink}"/></svg>`, piste = `<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5" fill="${T.ink}"/></svg>`;
const VP = [{ html: viiva, text: 'pitkä' }, { html: piste, text: 'lyhyt' }], vari = (w, fs) => { const [a, b, c] = eka(w); return `<span class="no-t" data-dk-box style="font-size:${fs}px;line-height:${Math.round(fs * 1.35)}px;white-space:nowrap;color:${T.ink}">${esc(a)}<span style="color:${T.coral}">${esc(b)}</span>${esc(c)}</span>`; };
const vokaalisanat = (v, n, salt, two) => { const f = (l) => l.filter((w) => P[w] && !P[w].x && (!two || X.TV.tavut(w).length <= 2)), a = Math.floor(n / 2) + ((v + n) % 2 ? 0 : (v % 4 === 0 ? 1 : 0)), L = step(f(O.PITKA), v, a, a, salt + 'L'), l = step(f(O.LYHYT), v, n - a, n - a, salt + 'S'); return [L, l]; };
function pituus({ level, v }, rng) {
  let h = ''; X.note('Pitkä vokaali kirjoitetaan kahdella kirjaimella, lyhyt yhdellä. Venyttäkää sana käsillä: kaa-li, ka-la. Jos kuvan nimi on oppilaalle uusi, sano se ensin yhdessä.');
  if (level < 3) {
    const n = level === 1 ? 6 : 8, [L, l] = vokaalisanat(v, n, 'v' + level, level === 1), it = X.unpat(rng, L.concat(l), PITKA); X.names(it); X.names(['viiva = pitkä vokaali', 'piste = lyhyt vokaali']);
    h += X.sec('Sano sana. Ympyröi viiva, jos vokaali on pitkä, ja piste, jos se on lyhyt.', () => X.grid(it.map((w) => X.card(X.row(pc(w, level === 1 ? 74 : 60) + `<div style="width:${level === 1 ? 92 : 104}px">${vari(w, w.length > 6 ? 20 : level === 1 ? 26 : 23)}</div>` + X.pick(VP, PITKA(w) ? 0 : 1, { h: 42, minW: 52, pad: 4, gap: 8, calc: 'vokaali:' + w }), 10), H2, level === 1 ? 100 : 80, 'padding:0 10px;')), 2, 7));
    if (level === 1) {
      const m = X.unpat(rng, X.rot(O.PITKAT, (v - 1) * 4).slice(0, 4).concat(X.rot(O.LYHYTT, (v - 1) * 4).slice(0, 4)), PITKA);
      h += X.sec('Lue sanat. Ympyröi neljä sanaa, joissa on pitkä vokaali.', () => X.multi(m.map((w) => ({ text: w, right: PITKA(w) })), { h: 44, minW: 146, fs: 22, pad: 8, gap: 10, wrap: true, justify: 'center', calc: 'pitkät', style: `width:${W}px` }));
      h += X.sec('Kirjoita sanat.', () => X.row(jaljenna([L[0], l[0]], 54, H2), 10) + X.row(X.lines(1, { h: 54, w: H2 }) + X.lines(1, { h: 54, w: H2 }), 10), { gap: 6 });
    } else { const s = step(O.VPARI, v, 4, 1, 'vp').map((w, i) => w[(v + i) % 2]); h += sanelu('Kuuntele ja kirjoita sana. Onko vokaali pitkä vai lyhyt?', s, { h: 52 }); X.note('Sanelu: sano sana, venytä pitkää vokaalia vähän ja sano sana uudelleen tavallisesti.'); }
  } else {
    const [L, l] = vokaalisanat(v, 6, 'v3', false), it = X.unpat(rng, L.concat(l), PITKA); X.names(it);
    h += X.sec('Sano kuvan nimi. Kirjoita vokaali: yksi vai kaksi kirjainta?', () => X.grid(it.map((w) => { const [a, b, c] = eka(w); return X.card(X.row(pc(w, 64) + X.row((a ? X.t(a, 26, { read: false }) : '') + X.open(b, `<div data-dk-box data-no-write="${esc(b)}" style="width:78px;height:46px;border:2.5px dashed ${T.teal};border-radius:8px"></div>`, 'aukko:' + w) + (c ? X.t(c, 26, { read: false }) : ''), 4), 14), H2, 78, 'padding:0 12px;'); }), 2, 7));
    const e = X.rot(O.VVIRHE, (v - 1) * 3).slice(0, 3); h += X.sec('Yhden sanan vokaali on väärin. Kirjoita sana oikein.', () => e.map((x, i) => X.card(X.row(X.rowNum(i) + `<div style="width:300px">${X.t(x[0], 20, { read: false })}</div>` + X.open(x[1], X.lines(1, { w: 270, h: 54, write: x[1] }), 'korjaa:' + x[1]), 12), W, 64, 'padding:0 12px;')).join(''), { gap: 6 }); X.pushKey('3a', 'oppilaan oma virke');
    h += X.sec('Kirjoita virke. Käytä sanaa, jossa on pitkä vokaali.', () => X.lines(1, { h: 58 }), { gap: 4 });
  }
  return h;
}

/* ================================================================ G1-519 look, cover, write, check */
function katsoPeita({ level, v }, rng) {
  let h = ''; const Q = step(O.KATSO[level], v, [0, 5, 6, 5][level], [0, 5, 6, 5][level], 'k' + level), cw = [0, 206, 186, 206][level], lw = (W - cw - 60) / 2, rh = [0, 104, 82, 84][level];
  X.note('Oppilas taittaa sanat piiloon katkoviivaa pitkin, kirjoittaa muistista ja avaa taitoksen vasta sitten. Väärin mennyt sana ei haittaa: katsotaan, mikä kohta oli hankala, ja kirjoitetaan se uudelleen.');
  const pics = Q.filter((w) => P[w]); if (pics.length) X.names(pics);
  X.pushKey('1a', Q.join(', '));
  h += X.sec(level === 1 ? 'Katso sana, peitä se, kirjoita ja tarkista.' : level === 2 ? 'Missä on kaksi samaa kirjainta vierekkäin? Peitä, kirjoita, tarkista.' : 'Lue tavu kerrallaan. Peitä, kirjoita muistista ja tarkista.', () => `<div data-dk-box style="position:relative;width:${W}px">` + X.row(`<div style="width:${cw}px">${X.small('Katso')}</div><div style="width:${lw}px">${X.small('Kirjoita')}</div><div style="width:${lw}px">${X.small('Kirjoita uudelleen')}</div>${X.small('')}`, 10) + Q.map((w) => X.row(`<div style="width:${cw}px;height:${rh}px;display:flex;align-items:center;gap:10px">${level === 1 && P[w] ? pc(w, 70) : ''}${X.t(w, level === 1 ? 28 : 27)}</div>` + X.lines(1, { w: lw, h: 56 }) + X.lines(1, { w: lw, h: 56 }) + rinki(26), 10)).join('') + `<div data-lc-open="1" style="position:absolute;left:${cw + 3}px;top:0;bottom:0;border-left:2.5px dashed ${T.teal}"></div></div>`, { gap: 4 });
  if (level === 1) { h += X.sec('Mikä sana oli helpoin? Kirjoita se vielä kerran.', () => { key('oppilaan oma valinta'); return X.lines(1, { h: 58 }); }); }
  else if (level === 2) { const s = X.nth(O.KVIRKE, v); X.pushKey('2a', s); h += X.sec('Lue virke, peitä se ja kirjoita se muistista.', () => X.cream(X.t(s, 22), W, 46, 'justify-content:center;') + X.lines(1, { h: 58 }), { gap: 6 }); }
  else { X.pushKey('2a', 'oppilaan oma sana'); h += X.sec('Mikä kohta sanassa oli hankala? Kirjoita sana ja ympyröi se kohta.', () => X.lines(1, { h: 56 }), { gap: 4 }); X.pushKey('3a', 'oppilaan oma virke'); h += X.sec('Kirjoita kahdesta sanasta virke.', () => X.lines(1, { h: 56 }), { gap: 4 }); }
  return h;
}

/* ================================================================ G1-552 colour the word that is spelled right */
function oikein({ level, v }, rng) {
  let h = ''; X.note('Väärät sanat ovat virheitä, joita suomenkielinen lapsi oikeasti tekee: pitkä äänne yhdellä kirjaimella, lyhyt kahdella tai puuttuva kirjain. Pyydä oppilasta lukemaan jokainen vaihtoehto ääneen niin kuin se on kirjoitettu.');
  if (level < 3) {
    const n = 6, k = level === 1 ? 1 : 2, it = step(O.VAARIN.filter((x) => (level === 1 ? x[4] === 1 : x[4] === 2)), v, n, n, 'o' + level), pos = X.positions(rng, n, k + 1); X.names(it.map((x) => x[0]));
    h += X.sec('Katso kuva. Väritä sana, joka on kirjoitettu oikein.', () => (level === 1 ? X.grid(it.map((x, i) => X.card(X.row(pc(x[0], 86) + X.col(wpick(rng, x[0], [x[1 + (v + i) % 2]], pos[i], { vertical: true, fs: 24, h: 42, minW: 150, pad: 8, gap: 7, calc: 'oikein:' + x[0], read: false }), 0), 22), H2, 104, 'padding:0 16px;')), 2, 7) : it.map((x, i) => X.card(X.row(pc(x[0], 62) + wpick(rng, x[0], [x[1], x[2]], pos[i], { fs: 23, h: 42, minW: 150, pad: 8, gap: 14, calc: 'oikein:' + x[0], read: false }), 26), W, 70, 'padding:0 16px;')).join('')), { gap: 6 });
    if (level === 1) { X.pushKey('2a', it.slice(0, 4).map((x) => x[0]).join(', ')); h += X.sec('Kirjoita neljä sanaa oikein.', () => X.grid(it.slice(0, 4).map((x) => X.row(pc(x[0], 52) + X.lines(1, { w: H2 - 68, h: 56, write: x[0] }), 12)), 2, 9)); }
    else { const s = it.slice(0, 2).map((x) => x[0]); X.pushKey('2a', `oppilaan oma virke, jossa on ${s[0]} tai ${s[1]}`); h += X.sec(`Kirjoita virke, jossa on sana ${s[0]} tai ${s[1]}.`, () => X.lines(1, { h: 58 })); }
  } else {
    const it = step(O.VAARIN.filter((x) => x[4] === 3), v, 4, 4, 'o3'), pos = X.positions(rng, 4, 3); X.names(it.map((x) => x[0]));
    h += X.sec('Katso kuva. Väritä sana, joka on kirjoitettu oikein.', () => it.map((x, i) => X.card(X.row(pc(x[0], 58) + wpick(rng, x[0], [x[1], x[2]], pos[i], { fs: 21, h: 40, minW: 160, pad: 8, gap: 12, calc: 'oikein:' + x[0], read: false }), 22), W, 66, 'padding:0 16px;')).join(''), { gap: 6 });
    const e = X.rot(O.VIRHEET, (v - 1) * 3).slice(0, 3); h += X.sec('Etsi virkkeestä väärin kirjoitettu sana. Kirjoita sana oikein.', () => e.map((x, i) => X.card(X.row(X.rowNum(i) + `<div style="width:310px">${X.t(x[0], 19, { read: false })}</div>` + X.open(x[1], X.lines(1, { w: 260, h: 54, write: x[1] }), 'virhe:' + x[1]), 12), W, 64, 'padding:0 12px;')).join(''), { gap: 6 });
    X.pushKey('3a', 'esimerkiksi: Lue sana ääneen niin kuin se on kirjoitettu.'); h += X.sec('Mistä huomaat, että sana on väärin? Kirjoita neuvo kaverille.', () => X.lines(1, { h: 58 }));
  }
  return h;
}

/* ================================================================ G1-510 a postcard, a letter */
const merkki = (w = 58, hh = 68) => `<div data-dk-box data-lc-open="1" style="width:${w}px;height:${hh}px;border:2px dashed ${T.teal};border-radius:6px"></div>`;
const korttipohja = (n, hh) => X.card(X.row(X.col(X.row(start('Hei', { h: 52, w: 84 }) + X.lines(1, { w: 270, h: 52 }), 6) + X.lines(n, { w: 360, h: 52 }) + X.row(start('Terveisin', { h: 52, w: 186 }) + X.lines(1, { w: 168, h: 52 }), 6), 4) + `<div style="width:2px;height:${hh - 30}px;background:${T.grid}"></div>` + `<div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px;width:236px">${merkki()}${['nimi', 'katu ja numero', 'postinumero ja paikka'].map((s) => `<div style="width:236px">${X.lines(1, { w: 236, h: 44 })}${X.small(s)}</div>`).join('')}</div>`, 14), W, hh, 'justify-content:center;padding:0 12px;');
function postikortti({ level, v }, rng) {
  let h = ''; const M = X.nth(O.MATKA, v); X.note('Kortin voi kirjoittaa oikealle kortille ja postittaa. Osoitteen saa kotoa. Ruutuun tulee postimerkki. Oppilas valitsee itse, kenelle kortti menee: isovanhemmalle, kummille, ystävälle tai naapurille.');
  if (level === 1) {
    const it = O.MATKA.map((m) => m[0]), three = X.unpat(rng, X.rot(it, v).slice(0, 3), () => false); h += X.firstTogether(three); key('oppilaan oma valinta'); h += X.sec('Missä olet? Valitse yksi paikka ja väritä ympyrä.', () => X.row(three.map((s) => X.card(X.row(rinki(28) + X.t(s, 20), 12), third, 52, 'padding:0 14px;')).join(''), 8));
    key('esimerkiksi: Hei mummi! Olen järvellä. Terveisin Aino'); h += X.sec('Kirjoita sanan Hei perään nimi. Jatka seuraavalla rivillä: Olen …', () => korttipohja(2, 304)); h += X.sec('Piirrä kortin kuvapuoli.', () => X.draw('', 150), { grow: true });
  } else if (level === 2) {
    h += X.firstTogether([M[1], ...M[2]]); const q = [['Kenelle kortti on?', M[3], ...M[4]], ['Kuka kirjoitti kortin?', M[5], ...M[6]]], pos = X.positions(rng, 2, 3);
    h += X.sec(M[5] === 'Aino' ? 'Lue Ainon kortti.' : 'Lue Leon kortti.', () => X.cream(X.col([M[1], ...M[2]].map((s) => X.t(s, 19)).join(''), 2), W, 122, 'padding:0 20px;')); h += X.sec('Mitä kortti kertoo? Ympyröi.', () => X.grid(q.map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[0], 18), 8) + wpick(rng, x[1], [x[2], x[3]], pos[i], { fs: 17, h: 34, minW: 70, pad: 7, gap: 8, calc: 'kortti:' + x[0] }), 6), H2, 84, 'padding:0 10px;')), 2, 6));
    key('esimerkiksi: Hei ukki! Olen metsässä. Näin hirven. Meillä on hauskaa. Terveisin Leo'); h += X.sec('Kirjoita oma kortti. Kerro, missä olet ja mitä teet.', () => korttipohja(3, 304));
  } else {
    const a = X.nth(O.KIRJE, v); h += X.firstTogether([a[0]]); key('oppilaan oma suunnitelma'); h += X.sec(`${a[0]} Suunnittele ensin.`, () => X.row([['Kenelle?', 0], ['Mitä kerron?', 1], ['Mitä kysyn?', 2]].map(([s]) => X.card(X.col(X.small(s) + X.lines(1, { w: third - 26, h: 52 }), 4), third, 92, 'padding:0 12px;')).join(''), 8));
    key('esimerkiksi: Hei Noora! Meillä oli koulussa retki. Mitä sinä teit? Terveisin Aino'); h += X.sec('Kirjoita kirje.', () => X.card(X.col(X.row(start('Hei', { h: 53, w: 90 }) + X.lines(1, { w: W - 134, h: 53 }), 6) + X.lines(5, { w: W - 38, h: 53 }) + X.row(start('Terveisin', { h: 53, w: 200 }) + X.lines(1, { w: W - 244, h: 53 }), 6), 4), W, 412, 'justify-content:center;padding:0 18px;'));
    h += X.sec('Lue kirje ääneen. Väritä ympyrä, kun kohta on kunnossa.', () => D.lista(['tervehdys', 'kysymys ja ?', 'oma nimi'], 46)); X.note('Kirjeessä on viisi viivaa viestille. Kysymys on tärkeä: silloin toinen haluaa vastata.');
  }
  return h;
}

const PAGES = {
  'G1-495': { fn: pituus, mode: 'pituus', short: 'pitkä vai lyhyt vokaali', stage: 11, aim: 'Oppilas kuulee, onko vokaali pitkä vai lyhyt, ja tietää, että pitkä vokaali kirjoitetaan kahdella kirjaimella.', hint: 'Sanokaa sana ja vetäkää kädet erilleen, kun vokaali on pitkä.' },
  'G1-519': { fn: katsoPeita, mode: 'katsopeita', short: 'katso, peitä, kirjoita ja tarkista', stage: 13, aim: 'Oppilas painaa sanan mieleensä, kirjoittaa sen muistista ja tarkistaa itse kirjain kirjaimelta.', hint: 'Käyttäkää samaa tapaa viikon sanoihin: kaksi minuuttia päivässä riittää.' },
  'G1-552': { fn: oikein, mode: 'oikein', short: 'oikein kirjoitettu sana', stage: 13, aim: 'Oppilas vertaa kirjoitettuja sanoja ja huomaa, puuttuuko sanasta kirjain tai onko niitä liikaa.', hint: 'Kirjoita taululle sana väärin ja pyydä luokkaa lukemaan se niin kuin se on kirjoitettu.' },
  'G1-510': { fn: postikortti, mode: 'postikortti', short: 'kirjoitan postikortin', stage: 16, aim: 'Oppilas kirjoittaa kortin tai kirjeen, jossa on tervehdys, viesti ja oma nimi.', hint: 'Lukekaa luokassa oikea postikortti ja etsikää, missä on viesti ja missä osoite.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
