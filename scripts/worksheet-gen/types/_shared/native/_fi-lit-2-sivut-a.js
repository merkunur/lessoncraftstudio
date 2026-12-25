/**
 * _fi-lit-2-sivut-a.js: Finnish 2. luokka, «Lukemisen keinot»: G2-710 to G2-715 and G2-654. Texts: data/literacy/fi-lit-2-tekstit.js.
 */
'use strict';
const D = require('./_fi-lit-2-osat.js');
const { X, W, T, esc, H2, pc, third, tekst, spm2, kys, valg, runder, nummer, felt, huskeliste, rowCard, wpick, ring, sjekk, start, RM } = D;
const B = require('../../../data/literacy/fi-lit-2-tekstit.js');
const LET = 'a-zäöåA-ZÄÖÅ';

/* ================================================================ G2-710 reading arcs */
const kaari = (s, on, fs) => `<span data-dk-box data-no-bue="${on ? 1 : 0}" style="display:inline-flex;flex-direction:column;align-items:stretch;margin-right:7px"><span class="no-t" data-no-read="1" style="font-size:${fs}px;line-height:${fs + 5}px">${esc(s)}</span><span style="display:block;height:9px;${on ? `border:2.5px solid ${T.coral};border-top:none;border-radius:0 0 50% 50%/0 0 100% 100%;` : ''}"></span></span>`;
function kaaret({ level, v }, rng) {
  const F = X.nth(B.KAARET, v), n = F.l.length, on = (i) => level === 1 || (level === 2 && i < n / 2); let h = '';
  const lh = level === 3 ? 34 : 38, card = X.cream(X.row(X.col(`<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:21px;line-height:30px;color:${T.teal}">${esc(F.t)}</span>` + F.l.map((l, i) => `<div style="display:flex;height:${lh}px;align-items:flex-end">${l.split('|').map((s) => kaari(s, on(i), 20)).join('')}</div>`).join(''), 0, `width:${W - 150}px`) + pc(F.p, 92), 14), W, n * lh + 54, 'padding:0 18px;', ' data-no-text="1"');
  if (level === 1) {
    h += X.sec('Lue yksi kaari kerrallaan. Vedä sormea kaaren alla.', () => card);
    h += X.sec('Lue kolme kertaa. Väritä yksi ympyrä joka kerran jälkeen.', () => runder(['Luen kaari kaarelta.', 'Luen rivin alusta loppuun.', 'Luen toiselle ääneen.']));
    h += X.sec('Mitä tekstissä kerrotaan? Ympyröi vastaus.', () => kys(rng, F.q));
  } else if (level === 2) {
    h += X.sec('Lue. Piirrä itse kaaret neljän viimeisen rivin alle.', () => X.open('katso ”Tekstin ryhmät”', card, 'kaaret'));
    h += X.sec('Lue kaksi kertaa. Väritä yksi ympyrä joka kerran jälkeen.', () => X.cream(X.row(X.small('kaarien avulla') + ring(30) + X.small('toiselle ääneen', null, 'margin-left:40px') + ring(30), 12), W, 48, 'justify-content:center;'));
    h += X.sec('Mitkä sanat kuuluvat yhteen? Ympyröi paras jako.', () => valg(rng, F.jako[0], F.jako.slice(1), (v + 1) % 3, { calc: 'jako:' + F.t }));
  } else {
    h += X.sec('Lue. Piirrä kaaret niiden sanojen alle, jotka kuuluvat yhteen.', () => X.open('katso ”Tekstin ryhmät”', card, 'kaaret'));
    h += X.sec('Mieti tekstiä. Ympyröi vastaus.', () => kys(rng, [F.q3[v % 2]], { wide: true }));
    h += X.sec('Mikä on paras jako? Ympyröi se.', () => valg(rng, F.jako2[0], F.jako2.slice(1), v % 3, { calc: 'jako:' + F.t, h: 32, gap: 4 }));
  }
  X.readAloud('Tekstin ryhmät', F.l.filter((l) => l.includes('|')).map((l) => l.replace(/\|/g, ' / ')).join('\n'));
  X.note('Kaari yhdistää sanat, jotka kuuluvat merkitykseltään yhteen: kuka, mitä tekee, missä tai milloin. Muutkin jaot voivat olla hyviä, kun kaaren sanat pysyvät yhdessä ääneen luettaessa.');
  return h;
}

/* ================================================================ G2-711 predicting */
function arvaa({ level, v }, rng) {
  const F = X.nth(B.ARVAA, v); let h = '';
  if (level === 1) {
    h += X.sec('Peitä tehtävä 3 paperilla. Lue tarinan alku.', () => tekst(F.a, { t: F.t, p: F.p, sz: 88 }));
    h += X.sec('Mikä sopii tarinaan parhaiten? Ympyröi se.', () => valg(rng, F.luulen[0], F.luulen.slice(1), (v + 1) % 3, { calc: 'luulen:' + F.t }));
    h += X.sec('Ota paperi pois ja lue loput.', () => tekst(F.b, { white: true }));
    h += X.sec('Arvasitko oikein? Väritä ympyrä ja piirrä loppu.', () => X.row(X.cream(X.col(['Arvasin oikein.', 'Kävikin toisin.'].map((s) => X.row(ring(24) + X.small(s), 8)).join(''), 10), 180, 96, 'justify-content:center;') + felt('', W - 190, 96), 10));
  } else if (level === 2) {
    h += X.sec('Peitä tehtävä 4 paperilla. Lue tarinan alku.', () => tekst(F.a, { t: F.t, p: F.p, sz: 88 }));
    h += X.sec('Kirjoita, mitä luulet.', () => start('Luulen, että', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
    h += X.sec('Mikä kohta antaa parhaan vihjeen? Ympyröi se.', () => valg(rng, F.miksi[0], F.miksi.slice(1), (v + 2) % 3, { calc: 'miksi:' + F.t, h: 32, gap: 4 }));
    h += X.sec('Lue loput. Mikä yllätti sinut?', () => tekst(F.b, { white: true }) + X.lines(1, { h: 52 }), { gap: 5 });
  } else {
    h += X.sec('Lue tarinan alku. Loppu puuttuu!', () => tekst(F.a, { t: F.t, p: F.p, sz: 88 }));
    h += X.sec('Mitkä kaksi sanaa ovat vihjeitä? Ympyröi ne.', () => X.multi(X.unpat(rng, F.vihje[0].map((s) => ({ text: s, right: true })).concat(F.vihje[1].map((s) => ({ text: s, right: false }))), (c) => c.right), { h: 38, fs: 19, pad: 16, justify: 'space-around', calc: 'vihje' }));
    h += X.sec('Mitä voisi tapahtua heti seuraavaksi? Ympyröi se.', () => valg(rng, F.seuraa[0], F.seuraa.slice(1), v % 3, { calc: 'seuraa:' + F.t, h: 32, gap: 4 }));
    h += X.sec('Kirjoita oma loppu.', () => start('Luulen, että', { h: 54 }) + X.lines(1, { h: 54 }) + start('koska', { h: 54 }), { gap: 3 });
    X.readAloud('Meidän loppumme (lukekaa se vasta sitten)', F.b.join('\n'));
  }
  X.note(`Hyvä arvaus nojaa tekstin vihjeisiin. Tässä niitä ovat esimerkiksi ”${F.vihje[0].join('” ja ”')}”. Arvaus on hyvä, kun oppilas osaa näyttää vihjeen, vaikka tarina jatkuisi toisin.`);
  return h;
}

/* ================================================================ G2-712 a hard word */
const MUOTO = { aitta: 'aitta', pitkospuut: 'pitkospuita', kuksa: 'kuksaan', poukama: 'poukamaan', kampela: 'kampelan', suutari: 'suutarille' };
function vaikea({ level, v }, rng) {
  const F = X.nth(B.VAIKEAT, v), re = new RegExp(`(^|[^${LET}])(${F.sana.map((o) => MUOTO[o[0]] || o[0]).join('|')})(?![${LET}])`, 'gi'), sterk = (s) => esc(s).replace(re, (m, a, b) => `${a}<span style="${RM}">${b}</span>`); let h = '';
  h += X.sec(level === 1 ? 'Lue. Kolme vaikeaa sanaa on alleviivattu.' : 'Lue. Pysähdy, kun sana on vaikea.', () => tekst(F.l, { t: F.t, p: F.p, sz: 88, fs: level === 2 ? 17 : 18, html: level === 1 ? sterk : undefined }));
  if (level === 1) {
    h += X.sec('Mitä sana tarkoittaa? Teksti auttaa. Ympyröi vastaus.', () => { const pos = X.positions(rng, 3, 2); return F.sana.map((o, i) => rowCard(i, `<div style="width:112px">${X.t(o[0], 20, { style: `color:${T.teal}` })}</div>` + wpick(rng, o[1], [o[2]], pos[i], { fs: 15, h: 36, pad: 9, calc: 'merkitys:' + o[0], cls: 'no-pos' }), 54)).join(''); });
    h += X.sec('Valitse yksi sanoista. Piirrä se ja kirjoita sana.', () => X.row(felt('', H2, 118) + X.lines(2, { w: H2, h: 56 }), 10));
  } else if (level === 2) {
    h += X.sec('Mitä sana tarkoittaa? Ympyröi vastaus.', () => { const pos = X.positions(rng, 3, 3); return F.sana.map((o, i) => X.card(X.row(X.num(i) + `<div style="width:104px">${X.t(o[0], 20, { style: `color:${T.teal}` })}</div>` + wpick(rng, o[1], [o[2], o[3]], pos[i], { fs: 15, h: 30, pad: 10, gap: 4, vertical: true, calc: 'merkitys:' + o[0], cls: 'no-pos' }), 12), W, 108, 'padding:4px 12px;')).join(''); }, { gap: 6 });
    h += X.sec('Alleviivaa tekstistä ne kohdat, jotka selittävät sanat.', () => X.open(F.sana.map((o) => `${o[0]}: ”${o[4]}”`).join(' · '), sjekk(['Löysin kaikki kolme.'], 40), 'selitys'));
  } else {
    h += X.sec('Mikä sana sopii? Kirjoita se viivalle.', () => X.cream(X.rot(F.sana, v).map((o) => X.t(o[6], 19)).join(''), W, 42, 'justify-content:space-around;') + X.rot(F.sana, v + 1).map((o, i) => rowCard(i, `<div style="width:${W - 36 - 34 - 190}px;margin-right:auto">${X.p(o[5].replace('_', '____'), W - 260, 18, { lh: 23 })}</div>` + X.open(o[6], X.lines(1, { w: 176, h: 46, write: o[6] }), 'aukko:' + o[5]), 56, W, 'justify-content:space-between')).join(''), { gap: 6 });
    h += X.sec(`Selitä omin sanoin, mitä ”${F.sana[(v + 1) % 3][0]}” tarkoittaa.`, () => { X.pushKey(`${X.page().sec}a`, F.sana[(v + 1) % 3][1] + ' (omin sanoin)'); return X.lines(2, { h: 54 }); });
  }
  X.note('Näin vaikea sana selviää: lue virke uudestaan, lue seuraava virke, katso, onko sanassa tuttu osa, ja kysy vasta sitten. Ratkaisujen selitykset ovat lyhyitä. Hyväksy oppilaan omat sanat.');
  return h;
}

/* ================================================================ G2-713 pictures in the mind */
function mielikuva({ level, v }, rng) {
  const F = X.nth(B.MIELIKUVA, v), re = new RegExp(`(^|[^${LET}])(${F.sanat.slice().sort((a, b) => b.length - a.length).join('|')})(?![${LET}])`, 'gi'), under = (s) => esc(s).replace(re, (m, a, b) => `${a}<span style="border-bottom:3px solid ${T.coral}">${b}</span>`); let h = '';
  if (level === 1) {
    h += X.sec('Lue. Alleviivatut sanat kertovat, millainen ja missä.', () => tekst(F.l, { t: F.t, fs: 20, lh: 32, html: under }));
    h += X.sec('Piirrä kuva, jonka näet mielessäsi.', () => X.draw('', 250), { grow: true });
    h += X.sec('Mitkä asiat ovat kuvassasi? Väritä ruutu.', () => huskeliste(F.kuva));
  } else if (level === 2) {
    h += X.sec('Lue. Alleviivaa sanat, jotka kertovat, millainen ja missä.', () => X.open(F.sanat.join(', '), tekst(F.l, { t: F.t, fs: 20, lh: 32 }), 'kuvasanat'));
    h += X.sec('Ympyröi vastaus.', () => kys(rng, F.q));
    h += X.sec('Piirrä kuva, jonka näet mielessäsi.', () => X.draw('', 200), { grow: true });
  } else {
    h += X.sec('Lue kerran. Käännä paperi ja kerro, mitä näit. Lue uudestaan.', () => tekst(F.l, { t: F.t, fs: 19, lh: 27 }));
    h += X.sec('Aapo piirsi kuvan. Sopiiko se tekstiin? Ympyröi.', () => { const it = X.unpat(rng, [...X.rot(F.vaarin, v).slice(0, 2).map((x) => [x[0], false]), ...X.rot(F.totta.concat([F.vaarin[(v + 2) % 3][1]]), v).slice(0, 2).map((s) => [s, true])], (x) => x[1]); return D.oikein(rng, it, { sanat: ['sopii', 'ei sovi'], h: 40, calc: 'sopii' }); }, { gap: 5 });
    h += X.sec('Kuvaile toinen paikka. Kerro, millainen se on ja mitä siellä on missäkin.', () => X.lines(3, { h: 50 }));
    h += X.sec('Lue teksti kaverille. Hän piirtää tähän.', () => X.draw('', 120), { grow: true });
  }
  X.readAloud('Nämä kuuluvat piirrokseen', F.kuva.join('\n'));
  X.note('Tekstissä ei ole kuvaa, joten oppilas tekee sen itse. Kaksi piirrosta voi olla erilaisia ja molemmat hyviä, kun tekstin asiat ovat mukana.');
  return h;
}

/* ================================================================ G2-714 in the text or between the lines */
const merkki = (k) => `<svg data-lc-open="1" width="54" height="30" viewBox="0 0 54 30"><path d="M4 8 H50 M4 22 H50" stroke="${T.ink}" stroke-width="2.4" stroke-linecap="round"/><circle cx="27" cy="${k ? 15 : 8}" r="4.6" fill="${T.coral}"/></svg>`;
function vastaus({ level, v }, rng) {
  const F = X.nth(B.VASTAUS, v); let h = '';
  const selitys = X.row([['tekstissä: Vastaus lukee rivillä.', 0], ['rivien välissä: Päättele se itse.', 1]].map(([s, k]) => X.cream(X.row(merkki(k) + X.small(s), 12), H2, 44, 'padding:0 12px;')).join(''), 10);
  h += X.sec('Lue teksti.', () => tekst(F.l, { t: F.t, p: F.p, fs: 19, lh: level === 1 ? 27 : 26, sz: 88, numbers: true }));
  if (level === 1) {
    h += X.sec('Vastaus on tekstissä. Ympyröi se ja kirjoita rivin numero.', () => { const pos = X.positions(rng, 3, 3); return F.teksti.map((q, i) => X.card(X.row(X.col(X.row(X.num(i) + X.t(q[0], 18), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], [q[2], q[3]], pos[i], { fs: 17, h: 32, calc: 'spm:' + q[0] })}</div>`, 5) + X.row(X.small('rivi') + X.ans(q[4], { w: 42, h: 38, calc: 'rivi:' + q[0] }), 8), 10, 'width:100%;justify-content:space-between'), W, 73, 'padding:0 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Tämä vastaus on rivien välissä. Mitä päättelet? Ympyröi.', () => kys(rng, [F.valissa[0]], { wide: true }));
  } else if (level === 2) {
    const it = X.unpat(rng, [F.teksti[v % 3], F.teksti[(v + 1) % 3], F.valissa[0], F.valissa[1]], (q) => F.valissa.includes(q)), pos = X.positions(rng, 4, 3);
    h += X.sec('Mistä vastaus löytyy? Ympyröi vastaus ja oikea merkki.', () => selitys + it.map((q, i) => { const k = F.valissa.includes(q) ? 1 : 0; return X.card(X.row(X.col(X.row(X.num(i) + X.t(q[0], 17), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], [q[2], q[3]], pos[i], { fs: 15, h: 30, pad: 7, gap: 3, vertical: q.slice(1, 4).join('').length > 56, cls: 'no-pos', calc: 'spm:' + q[0] })}</div>`, 4) + X.pick([{ html: merkki(0), text: 'tekstissä' }, { html: merkki(1), text: 'rivien välissä' }], k, { h: 38, minW: 56, pad: 1, gap: 4, cls: 'no-pos', calc: 'mista:' + q[0] }), 6, 'width:100%;justify-content:space-between'), W, q.slice(1, 4).join('').length > 56 ? 130 : 66, 'padding:3px 10px;'); }).join(''), { gap: 5 });
  } else {
    h += X.sec('Päättele vastaus. Kirjoita rivi, joka auttoi sinua.', () => { const pos = X.positions(rng, 2, 3); return F.valissa3.map((q, i) => X.card(X.row(X.col(X.row(X.num(i) + X.t(q[0], 18), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], [q[2], q[3]], pos[i], { fs: 15, h: 31, pad: 8, gap: 4, vertical: q.slice(1, 4).join('').length > 62, cls: 'no-pos', calc: 'spm:' + q[0] })}</div>`, 4) + X.row(X.small('rivi') + X.ans(q[4], { w: 42, h: 38, calc: 'rivi:' + q[0] }), 8), 10, 'width:100%;justify-content:space-between'), W, q.slice(1, 4).join('').length > 62 ? 138 : 72, 'padding:4px 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Mistä päättelit sen? Selitä toinen vastauksesi.', () => start('Päättelin sen, koska', { h: 52 }) + X.lines(1, { h: 52 }), { gap: 3 });
    h += X.sec('Keksi tekstistä kysymys. Kysy se kaverilta.', () => X.lines(1, { h: 52 }));
  }
  if (level === 3 && F.valissa3.some((q) => /Mikä numero Iidan/.test(q[0]))) X.note('Iidan numero: rivi 5 auttaa, mutta myös rivi 3 käy, sillä siinä numero sanotaan ääneen.');
  X.note('Tekstissä: vastaus lukee rivillä. Rivien välissä: lukija yhdistää sen, mitä lukee, siihen, mitä hän jo tietää. Esimerkki: ”Oona ravistaa sateenvarjoa” kertoo rivien välissä, että ulkona sataa. Pyydä oppilasta aina näyttämään rivi, joka auttoi. Myös viereinen rivi käy, jos oppilas osaa perustella sen.');
  return h;
}

/* ================================================================ G2-715 tell what matters */
const KOLME = ['Kuka tarinassa on ja mitä hän haluaa?', 'Mikä on vaikeaa?', 'Miten käy?'];
function tarkein({ level, v }, rng) {
  const F = X.nth(B.TARKEIN, v); let h = X.sec('Lue tarina.', () => tekst(F.l, { t: F.t, p: F.p, sz: 88, lh: level > 1 ? 26 : 28 }));
  if (level === 1) {
    h += X.sec('Mihin kysymykseen virke vastaa? Kirjoita 1, 2 tai 3.', () => X.row(KOLME.map((s, i) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:20px;line-height:25px;color:${T.teal}">${i + 1}</span>` + X.p(s, third - 50, 16, { lh: 20 }), 8), third, 56, 'padding:0 10px;')).join(''), 8) + nummer(rng, F.kolme, 'kolme', { h: 48 }), { gap: 8 });
    h += X.sec('Kerro tarina kaverille kolmella virkkeellä. Piirrä tärkein kohta.', () => X.draw('', 130), { grow: true });
  } else if (level === 2) {
    h += X.sec('Kirjoita numerot 1, 2 ja 3 oikeaan järjestykseen.', () => nummer(rng, F.kolme, 'kolme', { h: 46 }));
    h += X.sec('Mikä virke kertoo koko tarinan tärkeimmän asian? Ympyröi se.', () => valg(rng, F.paras[0], F.paras.slice(1), (v + 2) % 3, { calc: 'paras:' + F.t, fs: 16, h: 32, gap: 4 }));
  } else {
    h += X.sec('Mitkä kaksi asiaa ovat tärkeitä? Muut ovat yksityiskohtia. Ympyröi ne kaksi.', () => X.multi(X.unpat(rng, F.tarkea.map((s) => ({ text: s, right: true })).concat(F.pikku.map((s) => ({ text: s, right: false }))), (c) => c.right), { h: 34, fs: 16, pad: 10, gap: 6, calc: 'tarkea' }));
    h += X.sec('Mikä otsikko sopisi tarinaan myös? Ympyröi se.', () => valg(rng, F.otsikko[0], F.otsikko.slice(1), v % 3, { calc: 'otsikko:' + F.t, h: 32, gap: 4 }));
    h += X.sec('Kerro tärkein kolmella virkkeellä: kuka, mitä tapahtuu, miten käy.', () => { F.kolme.forEach((s, i) => X.pushKey(`${X.page().sec}${'abc'[i]}`, s + ' (omin sanoin)')); return X.lines(3, { h: 52 }); }, { gap: 3 });
  }
  X.note('Kokeile jättää virke pois. Jos tarinan ymmärtää yhä, virke oli yksityiskohta. Yksityiskohta voi olla hauska, vaikka se ei ole tärkeä.');
  return h;
}

/* ================================================================ G2-654 reading in pairs */
const OHJE = [['Istumme vierekkäin.', 'Näemme molemmat tekstin.'], ['Toinen lukee, toinen seuraa.', 'Kuljetamme sormea rivin alla.'], ['Odotamme, ennen kuin autamme.', 'Kaveri saa yrittää ensin.'], ['Kerromme, mikä onnistui.', 'Sanomme sen ystävällisesti.']];
function pari({ level, v }, rng) {
  const F = X.nth(B.PARI, v), ab = (i) => (level === 1 ? Math.floor(i / 2) % 2 : i % 2); let h = '';
  const mrk = (k) => `<span class="no-t" data-dk-box style="font-size:16px;line-height:24px;width:26px;height:24px;text-align:center;border-radius:12px;background:${k ? T.coral : T.teal};color:#FFFFFF">${k ? 'B' : 'A'}</span>`;
  const rivit = () => X.cream(X.col(`<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:21px;line-height:30px;color:${T.teal}">${esc(F.t)}</span>` + F.l.map((s, i) => X.row((level === 3 ? '' : mrk(ab(i))) + X.t(s, 20, { style: 'line-height:30px' }), 10)).join(''), 0), W, F.l.length * 30 + 52, 'padding:0 18px;', ' data-no-text="1"');
  if (level === 1) {
    X.page().signText = 'Ohjekorteissa on merkki: tähti, salmiakki, kuu, pisara.';
    h += X.sec('Näin luemme yhdessä. Osoittakaa jokaista ohjetta.', () => X.grid(OHJE.map(([a, b], i) => X.cream(X.row(X.shape(i + 3, 26, T.coral) + X.col(X.small(a, H2 - 62, 'font-weight:800') + X.small(b, H2 - 62), 0), 10), H2, 56, 'padding:0 12px;')), 2, 6));
    h += X.sec('Lukekaa kaksi riviä kumpikin ja vaihtakaa. Toinen on A, toinen B.', rivit);
    h += X.sec('Vaihtakaa: A on nyt B. Miten toinen kerta sujui? Väritä ympyrä.', () => sjekk(['helpommin', 'yhtä helposti', 'vaikeammin'], 48));
  } else if (level === 2) {
    h += X.sec('Lukekaa joka toinen rivi. Toinen on A, toinen B.', rivit);
    h += X.sec('Vaihtakaa ja lukekaa uudestaan. Ympyröikää sitten vastaukset yhdessä.', () => kys(rng, F.q));
    h += X.sec('Kirjoita kaksi sanaa, joita haluat harjoitella.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10));
  } else {
    h += X.sec('A lukee alun, B lopun. Piirtäkää viiva kohtaan, jossa vaihdatte.', rivit);
    h += X.sec('Miettikää yhdessä. Ympyröikää vastaus.', () => kys(rng, F.q3));
    h += X.sec('Mikä kaverin lukemisessa oli hyvää?', () => start('Hyvää oli, että', { h: 52 }), { gap: 3 });
  }
  X.note(`Keskustelkaa lopuksi: ${F.h}`);
  X.note('Valitse parit, jotka viihtyvät yhdessä. Kukaan ei laske sanoja eikä ota aikaa: tavoite on, että teksti kuulostaa puheelta. Kun kaveri pysähtyy, odotetaan ensin, sanotaan sitten sanan ensimmäinen tavu ja vasta lopuksi koko sana.');
  return h;
}

const PAGES = {
  'G2-710': { fn: kaaret, mode: 'kaaret', short: 'lukukaaret', aim: ['', 'Oppilas lukee yhteen kuuluvat sanat yhdellä kaarella eikä sana kerrallaan.', 'Oppilas huomaa itse, mitkä sanat kuuluvat yhteen, ja lukee ne yhtenä ryhmänä.', 'Oppilas jakaa tekstin ryhmiin merkityksen mukaan ja lukee sen sujuvasti.'], hint: 'Lue yksi rivi ensin kahdella tavalla: sana kerrallaan ja kaarina. Kumpaa on helpompi ymmärtää?' },
  'G2-711': { fn: arvaa, mode: 'arvaa', short: 'mitä luulen, että tapahtuu', aim: 'Oppilas etsii tekstistä vihjeitä, arvaa niiden avulla, mitä tapahtuu, ja vertaa arvausta loppuun.', hint: 'Kysy aina: Mikä kohta tekstissä sai sinut luulemaan niin?' },
  'G2-712': { fn: vaikea, mode: 'vaikea', short: 'vaikean sanan selvittäminen', aim: 'Oppilas pysähtyy vieraan sanan kohdalla ja päättelee sen merkityksen ympärillä olevasta tekstistä.', hint: 'Kootkaa seinälle selvitetyt sanat, piirros ja selitys jokaisesta.' },
  'G2-713': { fn: mielikuva, mode: 'mielikuva', short: 'kuvia mielessä', aim: 'Oppilas muodostaa mielessään kuvan lukemastaan ja näyttää sen piirtämällä.', hint: 'Lue teksti kerran ääneen, kun oppilaat pitävät silmät kiinni.' },
  'G2-714': { fn: vastaus, mode: 'vastaus', short: 'tekstissä vai rivien välissä', aim: 'Oppilas löytää vastaukset, jotka lukevat tekstissä, ja päättelee ne, jotka ovat rivien välissä.', hint: 'Aloita riveistä: pyydä oppilasta laittamaan sormi sen rivin kohdalle, joka auttaa.' },
  'G2-715': { fn: tarkein, mode: 'tarkein', short: 'kerro tärkein', aim: 'Oppilas erottaa tarinan tärkeimmän asian yksityiskohdista ja kertoo sen lyhyesti.', hint: 'Kerro tarina kolmella sormella: kuka, mitä tapahtuu, miten käy.' },
  'G2-654': { fn: pari, mode: 'pari', short: 'lukupari', aim: 'Oppilas lukee ääneen parin kanssa, auttaa ystävällisesti ja lukee tekstin uudestaan, kunnes se sujuu helpommin.', hint: 'Näytä ensin yhden oppilaan kanssa, miltä odottaminen ennen auttamista näyttää.' },
};
for (const k in PAGES) { const a = PAGES[k].aim; if (Array.isArray(a)) PAGES[k].aim = (l) => a[l]; }
module.exports = { PAGES, build: D.builder(PAGES) };
