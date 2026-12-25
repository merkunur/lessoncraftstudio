/**
 * _fi-lit-2-sivut-h.js: Finnish 2. luokka, «Etsin tietoa ja kirjoitan tietotekstin» and «Ohje, kutsu, kirje ja viesti»:
 * G2-925, 738, G1-890, 739, 740, 741, 672, 673, 009, 661. Texts: data/literacy/fi-lit-2-tieto.js.
 */
'use strict';
const D = require('./_fi-lit-2-osat.js');
const { X, W, T, esc, H2, third, pc, wpick, rowCard, tekst, kys, oikein, parit, valg, step, ring, sjekk, nummer, linje, huskeliste, mix, hull, hullskriv, bank, svgBox } = D;
const B = require('../../../data/literacy/fi-lit-2-tieto.js');
const vari = `color:${T.teal}`;
const kaksi = (rng, items, sanat, o = {}) => oikein(rng, X.unpat(rng, items.map((x) => [x[0], !!x[1]]), (x) => x[1]), { sanat, ...o });
/** which of two is better: each pair on its own row or under one another */
const kumpi = (rng, items, calc, o = {}) => { const pos = X.positions(rng, items.length, 2); return items.map((x, i) => rowCard(i, wpick(rng, x[0], [x[1]], pos[i], { fs: o.fs || 17, h: 33, minW: 130, gap: o.vertical ? 5 : 12, vertical: !!o.vertical, calc: calc + ':' + x[0] }), o.h || (o.vertical ? 82 : 48))).join(''); };
/** a two column table on cream: entries and their pages */
const taulu = (nimi, rivit, w, o = {}) => X.cream(X.col(X.t(nimi, 18, { style: vari }) + rivit.map(([a, b]) => X.row(`<div style="width:${w - 84}px">${X.t(a, 17)}</div>` + X.t(String(b), 17), 8)).join(''), 2), w, 44 + rivit.length * 27, 'padding:0 16px;');

/* ================================================================ G2-925 four sources */
const lahteet = (F, o = {}) => X.grid(F.k.map((s, i) => X.cream(X.col(X.t(`${o.num ? i + 1 + ' ' : ''}${B.LAHTEET[i]}`, 18, { style: vari }) + X.p(s, H2 - 32, 16, { lh: 21 }), 2), H2, 92, 'padding:0 16px;')), 2, 6);
function lahde({ level, v }, rng) {
  const F = X.nth(B.LAHDE, v); let h = '';
  const L = B.LAHTEET;
  const q3 = (qs) => qs.map(([q, a], i) => X.card(X.col(X.row(X.num(i) + X.t(q, 18), 10) + `<div style="padding-left:28px">${X.pick(L, a, { fs: 16, h: 32, minW: 70, pad: 11, gap: 10, calc: 'lahde:' + q })}</div>`, 4), W, 72, 'padding:0 12px;')).join('');
  if (level === 1) {
    h += X.sec('Mikä lähde se on? Kirjoita oikea numero.', () => parit(rng, B.MIKA_LAHDE.map(([a, b]) => [b, a]), { lw: 176, fs2: 17, h: 42, calc: 'mika' }));
    h += X.sec(`Lue neljä lähdettä. Aiheena on ${F.e}.`, () => lahteet(F));
    h += X.sec('Mistä lähteestä löydät vastauksen? Ympyröi se.', () => q3(mix(rng, F.q).slice(0, 2)), { gap: 5 });
    h += X.sec(`Mitä haluat vielä tietää? Aiheena on ${F.e}.`, () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec(`Lue neljä lähdettä. Aiheena on ${F.e}.`, () => lahteet(F, { num: 1 }));
    const Q = mix(rng, F.q);
    h += X.sec('Mistä lähteestä löydät vastauksen? Kirjoita numero.', () => Q.map(([q, a], i) => rowCard(i, `<div style="flex:1">${X.t(q, 18)}</div>` + X.ans(a + 1, { w: 42, h: 34, calc: 'lahdenro:' + q }), 44)).join(''), { gap: 4 });
    h += X.sec('Kirjoita vastaus kahteen kysymykseen. Käytä omia sanoja.', () => X.lines(2, { h: 54 })); X.pushKey(`${X.page().sec}a`, 'oma vastaus lähteen pohjalta');
    h += X.sec('Mistä muualta voisit etsiä tietoa?', () => X.lines(1, { h: 54 }));
  } else {
    h += X.sec('Kumpaan luotat enemmän, kun haluat tietoa? Ympyröi se.', () => kumpi(rng, step(B.LUOTAN, v, 2, 1, 'l'), 'luotan', { vertical: true }), { gap: 5 });
    h += X.sec(`Lue lähteet. Kirjoita kaksi tietoa ja niiden lähde.`, () => lahteet(F) + X.row(`<div style="width:${W - third - 10}px">${X.small('tieto')}</div>` + X.small('lähde'), 10) + [0, 1].map(() => X.row(X.lines(1, { w: W - third - 10, h: 50 }) + X.lines(1, { w: third, h: 50 }), 10)).join(''), { gap: 4 }); X.pushKey(`${X.page().sec}a`, `esimerkiksi: ${F.q[0][0]} ${F.k[0]} Lähde: tietokirja.`);
    h += X.sec('Miksi samaa asiaa kannattaa etsiä kahdesta lähteestä?', () => X.lines(2, { h: 50 })); X.pushKey(`${X.page().sec}a`, 'esimerkiksi: Jos molemmat kertovat samaa, tieto on luultavasti oikein.');
  }
  X.note('Lähde on paikka, josta tieto on peräisin. Oppilas kertoo tiedon omin sanoin ja merkitsee lähteen: kirjan nimen, sivun nimen tai ihmisen, jolta kysyi. Hyvä asiantuntija voi olla vaikkapa kirjastonhoitaja, eläinlääkäri tai puutarhuri.');
  return h;
}

/* ================================================================ G2-738 finding your way in a nonfiction book */
function tietokirja({ level, v }, rng) {
  const F = X.nth(B.KIRJA, v); let h = '';
  const sis = (w) => taulu('Sisällysluettelo', F.s, w), hak = (w) => taulu('Hakemisto', F.h, w);
  if (level === 1) {
    h += X.sec(`Tutki kirjaa. Sen nimi on ${F.t}.`, () => X.row(sis(W - 170) + X.card(X.col(X.p(F.t, 130, 18, { lh: 22 }) + pc(F.p, 92), 6, 'align-items:center'), 160, 179, 'justify-content:center;'), 10));
    h += X.sec('Mille sivulle menet? Ympyröi sivu.', () => { const pos = X.positions(rng, 3, 3), all = F.s.map((x) => x[1]); return F.q.map(([q, s], i) => rowCard(i, `<div style="flex:1">${X.p(q, 380, 17, { lh: 21 })}</div>` + wpick(rng, String(s), X.rot(all.filter((p) => p !== s), v + i).slice(0, 2).map(String), pos[i], { fs: 18, h: 34, minW: 48, calc: 'sivu:' + q }), 50)).join(''); }, { gap: 5 });
    h += X.sec('Mitä osa tekee? Kirjoita oikea numero.', () => parit(rng, B.KIRJANOSA, { lw: 186, fs2: 16, h: 40, calc: 'osa' }));
    h += X.sec('Kirjoita kuvalle kuvateksti.', () => X.lines(1, { h: 52 }));
  } else if (level === 2) {
    h += X.sec(`Tutki kirjaa. Sen nimi on ${F.t}.`, () => X.row(sis(386) + hak(W - 396), 10, 'align-items:flex-start'));
    h += X.sec('Millä sivulla se on? Kirjoita sivun numero.', () => X.grid(mix(rng, [...F.h.slice(0, 3), F.s[(v + 1) % 5]]).map(([a, n], i) => X.card(X.row(X.num(i) + `<div style="flex:1">${X.t(a, 17)}</div>` + X.ans(n, { w: 48, h: 34, calc: 'sivunro:' + a }), 10, 'width:100%'), H2, 46, 'padding:0 10px;')), 2, 6));
    h += X.sec('Mistä etsit? Ympyröi oikea paikka.', () => { const L = step(B.MISTA.filter((x) => x[1] === 'hakemisto'), v, 2, 2, 'm').concat(step(B.MISTA.filter((x) => x[1] !== 'hakemisto'), v, 2, 2, 'm')); return kaksi(rng, L.map(([s, o]) => [s, o === 'hakemisto']), ['hakemisto', 'sisällysluettelo'], { w: 330, fs: 17, h: 46, calc: 'mista' }); }, { gap: 4 });
    h += X.sec('Mistä luvusta aloittaisit? Miksi?', () => X.lines(2, { h: 52 }));
  } else {
    const A = X.nth(B.AAKKOS, v), nro = X.rot([14, 6, 22, 9, 31], v), S = A.map((w, i) => [w, nro[i]]), R = S.slice().sort((a, b) => a[0].localeCompare(b[0], 'fi'));
    h += X.sec('Tee hakemisto: kirjoita sanat aakkosjärjestykseen.', () => bank(S.map(([w, n]) => `${w} ${n}`), { fs: 18 }) + X.grid(R.map(([w, n], i) => X.open(`${w} ${n}`, X.lines(1, { w: H2, h: 50, write: `${w} ${n}` }), 'aakkos:' + (i + 1))), 2, 4), { gap: 4 });
    h += X.sec('Pitääkö se paikkansa? Ympyröi vastaus.', () => kaksi(rng, step(B.VAITE.filter((x) => x[1]), v, 3, 2, 'v').slice(0, v % 2 ? 3 : 2).concat(step(B.VAITE.filter((x) => !x[1]), v, 2, 1, 'v').slice(0, v % 2 ? 1 : 2)), ['kyllä', 'ei'], { calc: 'vaite' }), { gap: 4 });
    h += X.sec('Suunnittele oma tietokirja. Keksi nimi ja kolme lukua.', () => linje('kirjan nimi', { lw: 130, h: 50 }) + [1, 2, 3].map((n) => linje(`luku ${n}`, { lw: 130, h: 50 })).join(''), { gap: 2 });
  }
  X.note('Tietokirjaa ei tarvitse lukea alusta loppuun. Sisällysluettelo näyttää luvut siinä järjestyksessä, jossa ne ovat; hakemisto on kirjan lopussa, ja sen sanat ovat aakkosissa. Ottakaa oikea tietokirja viereen ja etsikää samat osat siitä.');
  return h;
}

/* ================================================================ G1-890 a page on the net */
function sivu(F, o = {}) {
  const N = (n) => (o.num ? `<span class="no-t" data-dk-box style="flex-shrink:0;width:24px;height:24px;border-radius:50%;background:${T.coral};color:#FFFFFF;font-size:15px;line-height:24px;text-align:center">${n}</span>` : '');
  const ruutu = (inner, w, h, st = '') => `<div data-dk-box style="width:${w}px;height:${h}px;box-sizing:border-box;border:1.6px solid ${T.ink};border-radius:8px;background:#FFFFFF;display:flex;align-items:center;gap:8px;padding:0 10px;${st}">${inner}</div>`;
  const lasi = `<svg width="20" height="20" viewBox="0 0 20 20" style="display:block"><circle cx="8" cy="8" r="5.5" fill="none" stroke="${T.ink}" stroke-width="2"/><path d="M12 12 L18 18" stroke="${T.ink}" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  const play = `<svg width="26" height="26" viewBox="0 0 26 26" style="display:block"><circle cx="13" cy="13" r="12" fill="${T.teal}"/><path d="M10 7.5 L19 13 L10 18.5 Z" fill="#FFFFFF"/></svg>`;
  return X.card(X.col(
    X.row(N(1) + `<div style="flex:1">${X.t(F.t, 24, { style: vari })}</div>` + N(2) + ruutu(lasi + X.small('Hae'), 170, 34), 10, 'width:100%')
    + X.row(X.col(pc(F.p, 92) + X.row(N(3) + X.small(F.kt), 6), 4, 'width:236px;align-items:center') + X.col(F.x.slice(0, o.n || 3).map((s) => X.t(s, 16, { style: 'line-height:23px' })).join('') + X.row(N(4) + `<span class="no-t" data-dk-box style="font-size:16px;line-height:24px;color:${T.teal};text-decoration:underline">${esc(F.li)}</span>`, 6) + X.row(N(5) + play + X.small(F.vi), 6), 4), 14), 8), W, 60 + Math.max(136, 23 * (o.n || 3) + 68) + 16, 'padding:0 16px;', ' data-no-text="1"');
}
function verkko({ level, v }, rng) {
  const F = X.nth(B.SIVU, v); let h = '';
  const haku = (n, k) => { const L = step(B.HAKU, v + k, n, 1, 'h'), pos = X.positions(rng, n, 3); return L.map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[0], 18), 10) + `<div style="padding-left:28px">${wpick(rng, x[1], x.slice(2), pos[i], { fs: 16, h: 32, minW: 70, pad: 12, gap: 10, calc: 'haku:' + x[0] })}</div>`, 4), W, 72, 'padding:0 12px;')).join(''); };
  if (level === 1) {
    h += X.sec('Tutki tietosivua.', () => sivu(F, { num: 1 }));
    h += X.sec('Mikä osa se on? Kirjoita osan numero.', () => { let idx = mix(rng, [0, 1, 2, 3, 4]); const tags = ['otsikko', 'hakukenttä', 'kuvateksti', 'linkki', 'video']; return X.row(idx.map((k) => X.card(X.col(X.t(tags[k], 17) + X.ans(k + 1, { w: 40, h: 34, calc: 'osa:' + tags[k] }), 5, 'align-items:center'), (W - 32) / 5, 78, 'justify-content:center;')).join(''), 8); });
    h += X.sec('Mitä sivu kertoo? Ympyröi vastaus.', () => kys(rng, F.q));
    h += X.sec('Mitä osaa käyttäisit ensin? Miksi?', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Tutki tietosivua.', () => sivu(F));
    h += X.sec('Mitä osaa käytät? Ympyröi se.', () => { const L = step(B.NAPAUTA, v, 4, 1, 'n'), pos = X.positions(rng, 4, 3); return L.map((x, i) => rowCard(i, `<div style="flex:1">${X.p(x[0], 288, 16, { lh: 20 })}</div>` + wpick(rng, x[1], x.slice(2), pos[i], { fs: 15, h: 32, minW: 50, pad: 9, gap: 6, calc: 'kaytat:' + x[0] }), 46)).join(''); }, { gap: 4 });
    h += X.sec('Mitkä hakusanat ovat parhaat? Ympyröi ne.', () => haku(2, 0), { gap: 5 });
  } else {
    h += X.sec('Lue tietosivu.', () => sivu(F, { n: 6 }));
    h += X.sec('Mikä on viisasta verkossa? Ympyröi vastaus.', () => kaksi(rng, [...step(B.NETTI.filter((x) => x[1]), v, 2, 1, 'n'), ...step(B.NETTI.filter((x) => !x[1]), v, 1, 1, 'n')], ['viisasta', 'ei viisasta'], { w: 380, fs: 17, h: 44, calc: 'netti' }), { gap: 4 });
    h += X.sec('Keksi kysymys eläimestä. Kirjoita myös hakusanat.', () => linje('kysymys', { lw: 110, h: 50 }) + linje('hakusanat', { lw: 110, h: 50 }), { gap: 2 });
    h += X.sec(`Mitä uutta opit? Aiheena oli ${F.t.toLowerCase()}.`, () => X.lines(1, { h: 50 }));
  }
  X.note('Hyviä hakusanoja ovat ne kaksi sanaa, joista kysymyksessä on kyse. Kokonaista kysymystä ei tarvitse kirjoittaa. Sovi lapsen kanssa: jos sivu pyytää nimeä, osoitetta tai salasanaa tai näyttää jotakin outoa, hän kertoo siitä aikuiselle.');
  return h;
}

/* ================================================================ G2-739 a fact text with small headings */
function tietoteksti({ level, v }, rng) {
  const F = X.nth(B.TIETO, v), hd = F.o.map((x) => x[0]); let h = '';
  const otsikot = (items) => { const L = X.unpat(rng, items, (x) => x[1]); return L.map(([s, k], i) => rowCard(i, `<div style="flex:1">${X.p(s, 350, 17, { lh: 21 })}</div>` + X.pick(hd, k, { fs: 16, h: 33, minW: 54, pad: 10, gap: 7, calc: 'otsikko:' + s }), 46)).join(''); };
  if (level === 1) {
    h += X.sec('Minkä väliotsikon alle virke kuuluu? Ympyröi se.', () => X.cream(X.row(pc(F.p, 66) + X.t(F.e, 24, { style: vari }), 16), W, 76, 'justify-content:center;') + otsikot(F.o.flatMap(([, s], k) => [[s[(v + k) % 3], k], [s[(v + k + 1) % 3], k]]).filter((x, i) => i !== v % 6)), { gap: 4 });
    h += X.sec('Kirjoita yksi virke jokaisen väliotsikon alle.', () => hd.map((s) => X.t(s, 18, { style: vari }) + X.lines(1, { h: 50 })).join(''), { gap: 1 }); X.pushKey(`${X.page().sec}a`, F.o.map(([a, s]) => `${a}: ${s[0]}`).join(' '));
  } else if (level === 2) {
    h += X.sec('Mikä sopii tietotekstiin? Ympyröi vastaus.', () => kaksi(rng, [...step(B.FAKTA.filter((x) => x[1]), v, 2, 1, 'f'), ...step(B.FAKTA.filter((x) => !x[1]), v, 2, 1, 'e')], ['sopii', 'ei sovi'], { h: 44, calc: 'fakta' }), { gap: 4 });
    h += X.sec('Lue tukisanat ja virkkeet.', () => X.cream(X.row(pc(F.p, 76) + X.col(F.o.slice(0, 2).map(([a, s]) => X.t(`${a}: ${s[1]} ${s[2]}`, 16, { style: 'line-height:24px' })).join(''), 2), 14), W, 86, 'padding:0 16px;'));
    h += X.sec('Kirjoita tietoteksti. Muista otsikko ja väliotsikot.', () => X.word1(F.e, { h: 54 }) + F.o.slice(0, 2).map(([a]) => X.t(a, 18, { style: vari }) + X.lines(2, { h: 50 })).join(''), { gap: 1 });
  } else {
    const G = X.nth(B.VALI, v), names = [...G.o.map((x) => x[0]), G.v]; const shown = X.rot(names, v);
    h += X.sec('Valitse jokaiselle kohdalle väliotsikko.', () => X.cream(X.row(X.t(G.t, 22, { style: vari }) + pc(G.p, 40), 12), W, 48, 'justify-content:center;') + G.o.map(([a, s]) => X.card(X.col(X.pick(shown, shown.indexOf(a), { fs: 16, h: 31, minW: 62, pad: 11, gap: 9, calc: 'vali:' + a }) + X.p(s.join(' '), W - 34, 17, { lh: 23 }), 5), W, 102, 'padding:0 16px;')).join(''), { gap: 5 });
    h += X.sec('Valitse eläin ja kirjoita siitä oma tietoteksti.', () => X.row(X.small('eläin') + X.lines(1, { w: 240, h: 48 }), 10) + X.lines(4, { h: 50 }), { gap: 2 });
  }
  X.note('Tietotekstissä kerrotaan, mikä on totta kaikista tämän lajin eläimistä: Siili syö hyönteisiä. Väliotsikko kertoo, mistä seuraavat virkkeet kertovat. Samaan kohtaan kuuluvat vain ne virkkeet, jotka sopivat väliotsikkoon.');
  return h;
}

/* ================================================================ G2-740 following instructions */
function ohje({ level, v }, rng) {
  const F = X.nth(B.OHJE, v); let h = '';
  const tar = () => X.cream(X.row(X.t('Tarvitset:', 17, { style: vari }) + X.t(F.tar.join(', '), 18), 12), W, 42, 'padding:0 18px;');
  if (level === 1) {
    h += X.sec('Lue koko ohje, ennen kuin aloitat.', () => tar() + tekst(F.x, { t: F.t, p: F.p || undefined, sz: 96, fs: 18, numbers: true }), { gap: 5 });
    h += X.sec('Mitä ohje sanoo? Ympyröi vastaus.', () => kys(rng, F.q, { wide: true }));
    h += X.sec('Tee työ. Väritä ympyrä, kun vaihe on valmis.', () => sjekk(['1', '2', '3', '4', '5'].map((s) => `vaihe ${s}`), 46));
  } else if (level === 2) {
    h += X.sec('Missä järjestyksessä työ tehdään? Kirjoita numerot 1–5.', () => X.t(F.t, 21, { style: vari }) + tar() + nummer(rng, F.x, 'vaihe', { fs: 18 }), { gap: 5 });
    h += X.sec('Yksi näistä ei kuulu ohjeeseen. Ympyröi se.', () => valg(rng, F.ei, [F.x[(v + 1) % 5], F.x[(v + 3) % 5]], v % 3, { calc: 'ei' }));
    h += X.sec(F.lop, () => X.lines(1, { h: 54 }));
  } else {
    const k = 1 + (v % 3), others = X.rot(B.OHJE.filter((o) => o.t !== F.t).map((o) => o.x[2]), v).slice(0, 2);
    h += X.sec('Lue ohje. Yksi vaihe puuttuu.', () => tar() + tekst(F.x.map((s, i) => (i === k ? '____________________' : s)), { t: F.t, p: F.p || undefined, sz: 88, fs: 18, numbers: true, read: false }), { gap: 5 });
    h += X.sec('Mikä vaihe puuttuu? Ympyröi se.', () => valg(rng, F.x[k], others, (v + 1) % 3, { calc: 'puuttuu' }));
    h += X.sec('Kumpi ohje on tarkempi? Ympyröi se.', () => kumpi(rng, step(B.TARKKA, v, 2, 1, 't'), 'tarkka', { fs: 16 }), { gap: 4 });
    h += X.sec('Mikä vaihe oli vaikein? Anna neuvo kaverille.', () => X.lines(2, { h: 50 }));
  }
  X.note('Ohje luetaan ensin kokonaan. Sitten tehdään yksi vaihe kerrallaan, ja jokaisen vaiheen jälkeen katsotaan, näyttääkö työ siltä kuin ohje sanoo.' + (F.t === 'Rakenna lyhty' ? ' Lyhtyyn pannaan led-kynttilä, ei elävää tulta.' : F.tar.includes('sakset') ? ' Sovi lapsen kanssa, missä leikataan ja kuka auttaa.' : ''));
  return h;
}

/* ================================================================ G2-741 writing instructions */
const JARJ = ['ensin', 'sitten', 'lopuksi'];
function kirjoitaOhje({ level, v }, rng) {
  const F = X.nth(B.OMA, v); let h = '';
  if (level === 1) {
    h += X.sec('Ohje käskee. Ympyröi sana, joka sopii ohjeeseen.', () => hull(rng, step(B.KASKY, v, 4, 1, 'k').map(([a, b, s]) => [s, a, [b[0].toUpperCase() + b.slice(1)]]), { w: 330, fs: 18, ofs: 17, h: 50, calc: 'kasky' }), { gap: 5 });
    h += X.sec('Missä järjestyksessä se tehdään? Kirjoita numerot 1–4.', () => X.t(F[0], 20, { style: vari }) + nummer(rng, F[3], 'jarjestys', { cols: 2, fs: 17 }), { gap: 3 });
    h += X.sec('Piirrä ohje. Kirjoita kuvien alle ensin, sitten, lopuksi.', () => X.row([0, 1, 2].map(() => X.col(D.felt('', third, 96) + X.lines(1, { w: third, h: 50 }), 3)).join(''), 8)); X.pushKey(`${X.page().sec}a`, JARJ.join(', '));
  } else if (level === 2) {
    h += X.sec('Kirjoita sana käskynä.', () => hullskriv(step(B.KASKY, v + 1, 4, 1, 'k').map(([a, b, s]) => [`${s} (${b})`, a]), { fs: 18, lw: 170, h: 50, calc: 'kasky' }), { gap: 4 });
    h += X.sec('Kirjoita ohje. Käytä käskyjä.', () => X.cream(X.row(X.t(F[0], 20, { style: vari }) + X.small('Tarvitset: ' + F[2].join(', ')), 18), W, 44, 'padding:0 18px;') + ['Ensin', 'Sitten', 'Lopuksi'].map((s) => X.word1(s, { h: 54 })).join(''), { gap: 4 }); X.pushKey(`${X.page().sec}a`, `esimerkiksi: ${F[3].join(' ')}`);
    h += X.sec('Kaveri tekee ohjeesi mukaan. Väritä ympyrä.', () => sjekk(['Kaveri ymmärsi ohjeen.', 'Korjasin yhden kohdan.'], 46));
  } else {
    h += X.sec('Kumpi ohje on tarkempi? Ympyröi se.', () => kumpi(rng, step(B.TARKKA, v + 1, 3, 1, 't'), 'tarkka', { fs: 16 }), { gap: 4 });
    h += X.sec('Kirjoita ohje kaverille. Valitse itse aihe.', () => linje('otsikko', { lw: 110, h: 50 }) + linje('tarvitset', { lw: 110, h: 50 }), { gap: 2 });
    h += X.sec('Mitä tehdään? Kirjoita vaiheet järjestykseen.', () => ['Ensin', 'Sitten', 'Sen jälkeen', 'Lopuksi'].map((s) => X.word1(s, { h: 54 })).join(''), { gap: 2 });
    h += X.sec('Tarkista ohje. Väritä ympyrä.', () => sjekk(['Käytin käskyjä.', 'Järjestys on oikea.', 'Mitään ei puutu.'], 44));
  }
  X.note('Ohjeessa tekemisen sana on käskynä: ota, taita, leikkaa, liimaa. Sanat ensin, sitten, sen jälkeen ja lopuksi kertovat järjestyksen. Paras tarkistus on antaa ohje jollekulle, joka tekee täsmälleen niin kuin siinä lukee.');
  return h;
}

/* ================================================================ G2-672 an invitation */
const kentat = (F) => [['mitä', F.m], ['kenelle', F.k], ['milloin', F.a], ['missä', F.p], ['vastaa viimeistään', F.v]];
function kutsukortti(F, o = {}) {
  const L = [`Kutsu ${F.k}`, `Aika: ${F.a}`, `Paikka: ${F.p}`, F.x, `Vastaa viimeistään ${F.v}`];
  return X.cream(X.row(X.col(X.t(F.m, 25, { style: vari }) + L.filter((s, i) => i !== o.ilman).map((s) => X.t(s, 18, { style: 'line-height:28px' })).join(''), 1, `width:${W - 170}px`) + pc(F.pic, 96), 14), W, 198 - (o.ilman === undefined ? 0 : 28), 'padding:0 22px;', ' data-no-text="1"');
}
function kutsu({ level, v }, rng) {
  const F = X.nth(B.KUTSU, v), O = [1, 2, 3].map((k) => X.nth(B.KUTSU, v + k)); let h = '';
  if (level === 1) {
    h += X.sec('Lue kutsu.', () => kutsukortti(F));
    h += X.sec('Mitä kutsu kertoo? Ympyröi vastaus.', () => kys(rng, [['Mihin kutsutaan?', F.m.toLowerCase(), O[0].m.toLowerCase(), O[1].m.toLowerCase()], ['Missä se pidetään?', F.p, O[1].p, O[2].p], ['Milloin se on?', F.a.split(' kello')[0], O[2].a.split(' kello')[0], O[0].a.split(' kello')[0]], ['Milloin pitää vastata?', F.v, O[0].v, O[1].v]]));
    h += X.sec('Kirjoita vastaus kutsuun. Pääsetkö tulemaan?', () => X.lines(2, { h: 54 })); X.pushKey(`${X.page().sec}a`, 'esimerkiksi: Kiitos kutsusta! Tulen mielelläni.');
  } else if (level === 2) {
    h += X.sec('Mihin kysymykseen se vastaa? Kirjoita numero.', () => parit(rng, kentat(F), { lw: 206, fs: 18, fs2: 17, h: 42, calc: 'osa' }));
    h += X.sec('Kuuluuko tieto kutsuun? Ympyröi vastaus.', () => kaksi(rng, [...step(B.KUULUUKO.filter((x) => x[1]), v, 2, 1, 'k'), ...step(B.KUULUUKO.filter((x) => !x[1]), v, 1, 1, 'e')], ['kyllä', 'ei'], { h: 42, calc: 'kuuluu' }), { gap: 4 });
    h += X.sec('Kirjoita oma kutsu.', () => kentat(F).map(([a]) => linje(a, { lw: 180, h: 47 })).join(''), { gap: 1 });
  } else {
    const k = [1, 2, 4][v % 3], q = { 1: 'milloin', 2: 'missä', 4: 'vastaa viimeistään' }[k], val = { 1: F.a, 2: F.p, 4: F.v }[k];
    h += X.sec('Lue kutsu. Mikä tieto puuttuu? Ympyröi se.', () => kutsukortti(F, { ilman: k }) + X.pick(B.KUTSUOSA, B.KUTSUOSA.indexOf(q), { fs: 17, h: 34, minW: 64, pad: 11, gap: 10, calc: 'puuttuu' }), { gap: 6 });
    h += X.sec('Mitä kutsuun pitää lisätä? Kirjoita se.', () => X.lines(1, { h: 52 })); X.pushKey(`${X.page().sec}a`, `esimerkiksi: ${val}`);
    h += X.sec('Kirjoita kutsu koko luokalle. Vastaa kaikkiin kysymyksiin.', () => X.lines(5, { h: 50 }), { gap: 2 });
  }
  X.note('Kutsu vastaa viiteen kysymykseen: mitä, kenelle, milloin, missä ja mihin mennessä pitää vastata. Kun juhla koskee luokkaa, kutsutaan kaikki. Päivämäärässä on piste kummankin luvun jälkeen (8.5.), ja kellonajan voi merkitä 13–15 tai 12.30.');
  return h;
}

/* ================================================================ G2-673 a letter and an envelope */
const kirjekortti = (F, o = {}) => X.cream(X.col(X.t(F.a, 19) + F.l.map((s) => X.t(s, 18, { style: 'line-height:24px' })).join('') + X.t(F.z, 18) + X.t(F.n, 18), 1), W, 74 + F.l.length * 25 + 20, 'padding:0 24px;', ' data-no-text="1"');
/** an envelope from the front: a place for the stamp in the top right corner and lines for the address */
function kuori(F, o = {}) {
  const w = W - 80, h = 190;
  return `<div style="display:flex;justify-content:center">${X.card(`<div style="position:relative;width:${w - 4}px;height:${h - 8}px"><div data-dk-box${o.merkki ? '' : ' data-lc-open="1"'} style="position:absolute;right:14px;top:10px;width:58px;height:66px;border:2px dashed ${T.ink};border-radius:4px;box-sizing:border-box"></div><div style="position:absolute;left:${Math.round(w * 0.3)}px;top:${o.top || 42}px">${X.col(o.html ? o.html(Math.round(w * 0.52)) : X.lines(3, { w: Math.round(w * 0.52), h: 46 }), 0)}</div></div>`, w, h)}</div>`;
}
function kirje({ level, v }, rng) {
  const F = X.nth(B.KIRJE, v); let h = '';
  if (level === 1) {
    h += X.sec('Lue kirje.', () => kirjekortti(F));
    h += X.sec('Mitä kirje kertoo? Ympyröi vastaus.', () => kys(rng, F.q));
    h += X.sec('Tuleeko se kirjeen alkuun vai loppuun?', () => { const own = B.TERVEHDYS.filter((x) => !x[0].includes(F.n) && x[0] !== F.a); return kaksi(rng, [...step(own.filter((x) => x[1] === 'alkuun'), v, 2, 1, 'a'), ...step(own.filter((x) => x[1] !== 'alkuun'), v, 1, 1, 'l')].map(([s, w]) => [s, w === 'alkuun']), ['alkuun', 'loppuun'], { h: 42, calc: 'paikka' }); }, { gap: 4 });
    h += X.sec(`Kirjoita vastaus. Kirjeen lähetti ${F.n}.`, () => X.word1('Hei', { h: 52 }) + X.lines(1, { h: 52 }), { gap: 1 });
  } else if (level === 2) {
    h += X.sec('Mikä kirjeen osa se on? Kirjoita oikea numero.', () => parit(rng, [['tervehdys', F.a], ['asia', F.l[1]], ['kysymys, toive tai lupaus', F.l[3]], ['lopputervehdys', F.z], ['lähettäjä', F.n]], { lw: 240, fs: 16, fs2: 16, h: 38, calc: 'osa' }));
    h += X.sec('Kirjoita kirje. Kenelle kirjoitat?', () => X.word1('Hei', { h: 52 }) + X.lines(2, { h: 52 }) + X.word1('Terveisin', { h: 52 }), { gap: 1 });
    h += X.sec('Kirjoita osoite kuoreen. Piirrä postimerkki.', () => X.small(F.o.join(', ')) + kuori(F, { html: (w) => F.o.map((s) => X.open(s, X.lines(1, { w, h: 46, write: s }), 'osoite:' + s)).join('') }), { gap: 4 });
  } else {
    h += X.sec('Osoite on sekaisin. Kirjoita rivit järjestykseen.', () => bank([F.o[2], F.o[0], F.o[1]], { fs: 17 }) + kuori(F, { html: (w) => F.o.map((s, i) => X.open(s, X.lines(1, { w, h: 46, write: s }), 'osoite:' + (i + 1))).join('') }), { gap: 5 });
    h += X.sec('Mikä puuttuu kirjeestä? Ympyröi vastaus.', () => { const miss = v % 3, L = [miss === 0 ? null : F.a, ...F.l.slice(0, 2), miss === 1 ? null : F.z, miss === 2 ? null : F.n].filter(Boolean); return tekst(L, { fs: 17, read: false }) + X.pick(['tervehdys alusta', 'lopputervehdys', 'lähettäjän nimi'], miss, { fs: 17, h: 34, pad: 12, gap: 12, calc: 'puuttuu' }); }, { gap: 5 });
    h += X.sec('Kirjoita kirje. Kerro jotakin ja kysy jotakin.', () => X.lines(4, { h: 50 }));
  }
  X.note('Kirjeessä on tervehdys, asia, lopputervehdys ja lähettäjän nimi. Kuoreen kirjoitetaan omille riveilleen nimi, katuosoite sekä postinumero ja paikka isoilla kirjaimilla. Postimerkki tulee oikeaan yläkulmaan. Tehtävän osoitteet on keksitty; oikean osoitteen saa vastaanottajalta tai kotoa.');
  return h;
}

/* ================================================================ G2-009 a short message */
const kello = (n, s = 58) => { const a = ((n % 12) * 30 - 90) * Math.PI / 180, r = (k, t) => `${(30 + k * Math.cos(t)).toFixed(1)}`, q = (k, t) => `${(30 + k * Math.sin(t)).toFixed(1)}`; return svgBox(`<svg data-lcs-prim="clock" width="${s}" height="${s}" viewBox="0 0 60 60" style="display:block"><circle cx="30" cy="30" r="27" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.4"/>${Array.from({ length: 12 }, (_, i) => { const t = i * Math.PI / 6; return `<path d="M${r(22, t)} ${q(22, t)} L${r(25, t)} ${q(25, t)}" stroke="${T.ink}" stroke-width="${i % 3 ? 1.4 : 2.6}"/>`; }).join('')}<path d="M30 30 L30 10" stroke="${T.teal}" stroke-width="2.6" stroke-linecap="round"/><path d="M30 30 L${r(13, a)} ${q(13, a)}" stroke="${T.coral}" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="30" r="2.6" fill="${T.ink}"/></svg>`, s, s); };
const KMM = ['kuka', 'missä', 'milloin'];
const puuttuu = (rng, L) => { const M = X.unpat(rng, L, (x) => x[2]); return M.map(([s, , m], i) => rowCard(i, `<div style="flex:1">${X.p(`”${s}”`, 340, 17, { lh: 22, read: false })}</div>` + X.pick(KMM, KMM.indexOf(m), { fs: 17, h: 34, minW: 58, pad: 10, gap: 8, calc: 'puuttuu:' + s }), 48)).join(''); };
function viesti({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Viesti kertoo: kuka, missä ja milloin. Mikä puuttuu?', () => puuttuu(rng, step(B.VIESTI, v, 4, 1, 'v')), { gap: 5 });
    h += X.sec('Kumpi viesti auttaa lukijaa? Ympyröi se.', () => kumpi(rng, step(B.HYVA, v, 3, 1, 'h'), 'hyva', { fs: 17 }), { gap: 5 });
    h += X.sec('Kirjoita viesti: Missä olet nyt? Muista nimesi.', () => X.word1('Olen', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 2 }); X.pushKey(`${X.page().sec}a`, 'esimerkiksi: Olen koulussa kello 12. Aino');
  } else if (level === 2) {
    h += X.sec('Kirjoita viestistä puuttuva asia. Katso vihjettä.', () => step(B.VIESTI2, v, 5, 2, 'v').map(([a, b, r, k], i) => rowCard(i, (typeof k === 'number' ? kello(k, 50) : X.cream(X.t(k, 16, { style: vari }), 100, 40, 'justify-content:center;')) + X.t(a, 18, { read: false }) + X.open(r, X.row(X.lines(1, { w: typeof k === 'number' ? 76 : 160, h: 46, write: r }) + X.t('.', 20, { read: false }), 3), 'viesti:' + a + b) + X.t(b.replace(/^\. /, ''), 18, { read: false }), 60)).join(''), { gap: 5 });
    const S = X.nth(B.TILANNE, v);
    h += X.sec('Kirjoita viesti.', () => X.cream(X.p(S[0], W - 40, 18, { lh: 23 }), W, 46, 'padding:0 18px;') + X.lines(3, { h: 52 }), { gap: 4 }); X.pushKey(`${X.page().sec}a`, `esimerkiksi: ${S[1]}`);
  } else {
    h += X.sec('Mikä viestistä puuttuu? Ympyröi se.', () => puuttuu(rng, step(B.VIESTI, v + 2, 3, 1, 'v')), { gap: 4 });
    h += X.sec('Kirjoita viestit. Kerro kuka, missä ja milloin.', () => step(B.TILANNE, v + 1, 3, 1, 't').map(([s], i) => X.row(X.num(i) + X.t(s, 17), 8) + X.lines(2, { h: 48 })).join(''), { gap: 1 }); X.pushKey(`${X.page().sec}a`, step(B.TILANNE, v + 1, 3, 1, 't').map((x) => x[1]).join(' / '));
    h += X.sec('Kaveri lukee viestisi. Väritä, mitä hän sai tietää.', () => sjekk(KMM, 44));
  }
  X.note('Lyhyt viesti kertoo sen, mitä lukija tarvitsee: kuka kirjoittaa, missä hän on ja milloin jotakin tapahtuu. Kohtelias alku tai kiitos ei vie tilaa. Tehtävä sopii paperille ja mille tahansa laitteelle; sovi kotona, kenelle lapsi saa lähettää viestejä.');
  return h;
}

/* ================================================================ G2-661 a poster */
function juliste({ level, v }, rng) {
  const F = X.nth(B.JULISTE, v); let h = '';
  const pohja = (hh, o = {}) => X.card(X.col(X.row(X.small('otsikko') + X.lines(1, { w: W - 130, h: 54 }), 10) + (o.pic ? `<div style="display:flex;align-items:center;justify-content:space-between;width:${W - 40}px">${X.col([0, 1].map(() => X.lines(1, { w: 190, h: 50 })).join(''), 8)}${pc(F.p, hh - 90)}${X.col([0, 1].map(() => X.lines(1, { w: 190, h: 50 })).join(''), 8)}</div>` : `<div data-lc-open="1" style="height:${hh - 80}px"></div>`), 6), W, hh, 'padding:0 18px;');
  if (level === 1) {
    h += X.sec('Kuuluuko se julisteeseen? Ympyröi vastaus.', () => kaksi(rng, [...step(B.JULISTEEN.filter((x) => x[1]), v, 3, 1, 'k'), ...step(B.JULISTEEN.filter((x) => !x[1]), v, 2, 1, 'e')], ['kyllä', 'ei'], { h: 42, calc: 'juliste' }), { gap: 4 });
    h += X.sec('Kumpi on tukisana? Ympyröi lyhyempi.', () => kumpi(rng, F.s, 'tuki', { fs: 16 }), { gap: 4 });
    h += X.sec('Täydennä juliste: otsikko ja neljä sanaa kuvasta.', () => pohja(222, { pic: 1 }));
  } else if (level === 2) {
    h += X.sec('Lyhennä virke tukisanoiksi. Kirjoita 1–3 sanaa.', () => F.s.map(([a, b], i) => rowCard(i, `<div style="flex:1">${X.p(b, 330, 17, { lh: 21 })}</div>` + X.open(a, X.lines(1, { w: 230, h: 48, write: a }), 'tuki:' + b), 54)).join(''), { gap: 5 });
    h += X.sec('Tee juliste. Piirrä iso kuva ja kirjoita osien nimet.', () => pohja(270));
    h += X.sec('Tarkista juliste. Väritä ympyrä.', () => sjekk(['Otsikko näkyy kauas.', 'Kuva on iso.', 'Nimeni on mukana.'], 46));
  } else {
    const G = X.nth(B.VALI, v);
    h += X.sec('Lue teksti. Alleviivaa neljä tärkeää asiaa.', () => tekst([G.o[0][1].join(' '), G.o[1][1].join(' '), G.o[2][1].join(' ')], { t: G.t, p: G.p, sz: 84, fs: 17 }));
    h += X.sec('Mitä kirjoitat julisteeseen? Kirjoita neljä tukisanaa.', () => X.row([0, 1].map(() => X.lines(2, { w: H2, h: 50 })).join(''), 10)); X.pushKey(`${X.page().sec}a`, 'oma vastaus tekstin pohjalta');
    h += X.sec('Kuuluuko se julisteeseen? Ympyröi vastaus.', () => kaksi(rng, [...step(B.JULISTEEN.filter((x) => x[1]), v + 2, 2, 1, 'k'), ...step(B.JULISTEEN.filter((x) => !x[1]), v + 1, 1, 1, 'e')], ['kyllä', 'ei'], { h: 42, calc: 'juliste' }), { gap: 4 });
    h += X.sec('Esittele juliste. Mitä sanot ensin ja mitä lopuksi?', () => X.word1('Ensin', { h: 52 }) + X.word1('Lopuksi', { h: 52 }), { gap: 1 });
  }
  X.note('Juliste luetaan kaukaa: iso otsikko, yksi iso kuva ja muutama tukisana riittävät. Loput oppilas kertoo ääneen. Tehkää varsinainen juliste isolle paperille; tämä sivu on sen suunnitelma.');
  return h;
}

const PAGES = {
  'G2-925': { fn: lahde, mode: 'matching', short: 'tietolähteet', aim: 'Oppilas etsii vastausta eri lähteistä ja kertoo, mistä tieto on.', hint: 'Kysykää joka tiedon kohdalla: Kuka tämän kertoo? Mistä hän sen tietää?' },
  'G2-738': { fn: tietokirja, mode: 'matching', short: 'tietokirjan osat', aim: 'Oppilas löytää oikean sivun sisällysluettelon ja hakemiston avulla.', hint: 'Sanokaa ensin, mitä etsitte. Avatkaa kirja vasta sitten.' },
  'G1-890': { fn: verkko, mode: 'matching', short: 'tietosivu', aim: 'Oppilas tunnistaa tietosivun osat ja valitsee hyvät hakusanat.', hint: 'Valitkaa kysymyksestä kaksi tärkeintä sanaa. Ne ovat hakusanat.' },
  'G2-739': { fn: tietoteksti, mode: 'missing_word', short: 'tietoteksti', aim: 'Oppilas kirjoittaa tietotekstin, jossa väliotsikot jakavat asiat.', hint: 'Kysykää virkkeestä: Kertooko tämä ulkonäöstä, ruoasta vai jostakin muusta?' },
  'G2-740': { fn: ohje, mode: 'matching', short: 'ohjeen lukeminen', aim: 'Oppilas lukee ohjeen ja toimii sen mukaan vaihe vaiheelta.', hint: 'Peittäkää muut vaiheet paperilla ja tehkää yksi kerrallaan.' },
  'G2-741': { fn: kirjoitaOhje, mode: 'missing_word', short: 'ohjeen kirjoittaminen', aim: 'Oppilas kirjoittaa tarkan ohjeen, jossa on käskyt ja oikea järjestys.', hint: 'Tehkää työ ensin itse ja sanokaa ääneen, mitä kädet tekevät.' },
  'G2-672': { fn: kutsu, mode: 'matching', short: 'kutsu', aim: 'Oppilas lukee ja kirjoittaa kutsun, josta mikään tieto ei puutu.', hint: 'Laskekaa sormilla: mitä, kenelle, milloin, missä, vastaus.' },
  'G2-673': { fn: kirje, mode: 'missing_word', short: 'kirje', aim: 'Oppilas kirjoittaa kirjeen ja osoitteen kuoreen.', hint: 'Miettikää ensin: Kuka lukee kirjeen? Mitä hän haluaa tietää?' },
  'G2-009': { fn: viesti, mode: 'missing_word', short: 'lyhyt viesti', aim: 'Oppilas kirjoittaa lyhyen viestin, joka kertoo kuka, missä ja milloin.', hint: 'Lukekaa viesti kuin ette tietäisi mitään. Mitä jää kysyttäväksi?' },
  'G2-661': { fn: juliste, mode: 'missing_word', short: 'juliste', aim: 'Oppilas suunnittelee julisteen, jossa on otsikko, kuva ja tukisanat.', hint: 'Katsokaa julistetta kolmen askeleen päästä. Mitä vielä näkee?' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
