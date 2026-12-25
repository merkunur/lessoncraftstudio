/**
 * _fi-lit-2-sivut-j.js: Finnish 2. luokka, «Luen sujuvasti ja arvioin oppimistani»: G2-930, 763, 924, 874, 917.
 * Texts: data/literacy/fi-lit-2-oppiminen.js.
 */
'use strict';
const D = require('./_fi-lit-2-osat.js');
const { X, W, T, H2, third, pc, wpick, rowCard, tekst, kys, oikein, parit, valg, step, ring, sjekk, linje, mix, hullskriv, felt, face, again } = D;
const B = require('../../../data/literacy/fi-lit-2-oppiminen.js');

const vari = `color:${T.teal}`;
const kaksi = (rng, items, sanat, o = {}) => oikein(rng, X.unpat(rng, items.map((x) => [x[0], !!x[1]]), (x) => x[1]), { sanat, ...o });
const puolet = (L, v, a, b) => [...step(L.filter((x) => x[1]), v, a, 1, 'k'), ...step(L.filter((x) => !x[1]), v, b, 1, 'e')];
/** what is said and three ways to say it */
const aanet = (rng, L, calc) => { const pos = X.positions(rng, L.length, 3); return L.map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(`”${x[0]}”`, 18, { read: false }), 10) + `<div style="padding-left:28px">${wpick(rng, x[1], x.slice(2), pos[i], { fs: 16, h: 32, minW: 70, pad: 11, gap: 9, calc: calc + ':' + x[0] })}</div>`, 4), W, 74, 'padding:0 12px;')).join(''); };
const kumpi = (rng, items, calc, o = {}) => { const pos = X.positions(rng, items.length, 2); return items.map((x, i) => rowCard(i, wpick(rng, x[0], [x[1]], pos[i], { fs: o.fs || 17, h: 33, minW: 130, gap: 5, vertical: true, calc: calc + ':' + x[0] }), 82)).join(''); };

/* ================================================================ G2-930 reading with expression */
function esita({ level, v }, rng) {
  const F = X.nth(B.ESITA, v + (level === 3 ? 2 : level - 1)); let h = '';
  if (level === 1) {
    h += X.sec('Lue teksti ensin hiljaa.', () => tekst(F.l, { t: F.t, fs: 18 }));
    h += X.sec('Miten se sanotaan? Ympyröi paras tapa.', () => aanet(rng, F.a, 'tapa'), { gap: 5 });
    h += X.sec('Lue ääneen kolme kertaa. Väritä ympyrä.', () => X.cream(again(3, 'Luin niin, että kuulija jännitti:'), W, 50, 'justify-content:center;'));
  } else if (level === 2) {
    h += X.sec('Mitä lukija tekee? Kirjoita oikea numero.', () => parit(rng, X.rot(B.MERKIT, v).slice(0, 4), { lw: 200, fs2: 18, h: 40, calc: 'merkki' }));
    h += X.sec('Merkitse tekstiin tauot ja vahvat sanat. Lue sitten ääneen.', () => tekst(F.l, { t: F.t, fs: 18, lh: 33 }));
    h += X.sec('Mikä virke on jännittävin? Kirjoita se.', () => X.lines(2, { h: 52 }));
  } else {
    h += X.sec('Lue teksti. Merkitse tauot ja vahvat sanat.', () => tekst(F.l, { t: F.t, fs: 17, lh: 26 }));
    h += X.sec('Miten se sanotaan? Ympyröi paras tapa.', () => aanet(rng, F.a, 'tapa'), { gap: 4 });
    h += X.sec('Keksi tekstiin yksi uusi repliikki. Miten se sanotaan?', () => linje('repliikki', { lw: 90, h: 42 }) + linje('ääni', { lw: 90, h: 42 }), { gap: 2 });
    h += X.sec('Esitä. Mitä kuulija kehui?', () => X.lines(1, { h: 52 }));
  }
  X.note('Merkit sovitaan yhdessä: yksi viiva on lyhyt tauko, kaksi pitkä, alleviivattu sana sanotaan vahvasti. Sama repliikki voi kuulostaa monelta, kunhan ääni sopii siihen, mitä tarinassa tapahtuu.');
  return h;
}

/* ================================================================ G2-763 reading the same text three times */
function sujuva({ level, v }, rng) {
  const F = X.nth(B.SUJUVA, v + level - 1), n = { 1: 5, 2: 8, 3: 12 }[level], x = F.x.slice(0, n); let h = '';
  const kerrat = () => X.row([1, 2, 3].map((k) => X.cream(X.row(X.t(`${k}. kerta`, 18, { style: vari }) + ring(30), 14), third, 50, 'justify-content:center;')).join(''), 8);
  h += X.sec(level === 1 ? 'Lue teksti kolme kertaa ääneen. Väritä ympyrä.' : 'Lue teksti kolme kertaa. Väritä ympyrä joka kerran jälkeen.', () => tekst(x, { t: F.t, p: level === 3 ? undefined : F.p, sz: 76, fs: level === 1 ? 18 : 17 }) + kerrat(), { gap: 6 });
  if (level === 1) {
    h += X.sec('Harjoittele pitkiä sanoja. Piirrä viivat tavurajoihin.', () => X.row(F.s.map((s) => X.card(X.open(s, X.t(s.replace(/-/g, ''), 21, { style: 'letter-spacing:3px' }), 'tavut:' + s), third, 54, 'justify-content:center;')).join(''), 8));
    h += X.sec('Mitä luit? Ympyröi vastaus.', () => kys(rng, [F.q[0]].concat([[`Kuka on mukana tarinassa?`, ...kuka(F, x)]]), { }));
    h += X.sec('Miten lukeminen sujui kolmannella kerralla?', () => X.row(X.cream(X.row([0, 1, 2].map((m) => face(m, 40)).join(''), 24), 220, 54, 'justify-content:center;') + X.lines(1, { w: W - 230, h: 54 }), 10));
  } else if (level === 2) {
    h += X.sec('Mitä luit? Ympyröi vastaus.', () => kys(rng, F.q.slice(0, 2)));
    h += X.sec('Mitä luulet, että tapahtuu seuraavaksi?', () => X.lines(1, { h: 48 }));
    h += X.sec('Mikä sana oli vaikea? Kirjoita se ja lue se uudestaan.', () => X.row(X.lines(1, { w: H2, h: 48 }) + X.lines(1, { w: H2, h: 48 }), 10));
  } else {
    h += X.sec('Mitä luit? Ympyröi vastaus.', () => kys(rng, F.q.slice(1)));
    h += X.sec('Mikä muuttui kolmannella kerralla? Kirjoita.', () => X.lines(1, { h: 50 })); X.pushKey(`${X.page().sec}a`, 'esimerkiksi: Pitkä sana sujui. Pidin tauon pisteen kohdalla.');
  }
  X.note(`Tavoite on ymmärtää ja lukea niin, että kuulija jaksaa kuunnella. Kelloa ei tarvita. Lue teksti ensin itse ääneen mallina; toinen kerta luetaan yhdessä ja kolmas yksin tai parille.`);
  return h;
}
/** who is in the story: the right name first, two names from other stories */
const NIMET = ['Sara', 'Leo', 'Eetu', 'Omar', 'Aino'];
const kuka = (F, x) => { const r = NIMET.find((n) => x[0].includes(n)) || NIMET.find((n) => x.join(' ').includes(n)); const i = NIMET.indexOf(r); return [r, NIMET[(i + 1) % 5], NIMET[(i + 3) % 5]]; };

/* ================================================================ G2-924 a small project: the Saimaa ringed seal */
function norppa({ level, v }, rng) {
  const N = B.NORPPA; let h = '';
  if (level === 1) {
    const S = [[0, 1, 4, 5, 6], [0, 2, 3, 4, 8], [0, 3, 5, 6, 7], [0, 5, 7, 8, 9], [2, 3, 4, 5, 6]][(v - 1) % 5], Q = [[0, 1], [5, 1], [2, 3], [4, 0], [2, 5]][(v - 1) % 5];
    h += X.sec('Lue, mitä norpasta tiedetään.', () => tekst(S.map((i) => N.x[i]), { t: 'Saimaannorppa', p: v % 2 ? 'saimaannorppa' : 'kuutti', sz: 108, fs: 18 }));
    h += X.sec('Mitä luit? Ympyröi vastaus.', () => kys(rng, Q.map((i) => N.k[i])));
    h += X.sec('Piirrä norppa ja sen talvi: jää, lumi, reikä ja kaloja.', () => X.draw('', 130));
    h += X.sec('Kirjoita yksi tieto, jonka kerrot kotona.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Mitä tiedät jo? Kirjoita O (oikein) tai V (väärin).', () => kaksi(rng, puolet(N.v, v, 2, 2), ['oikein', 'väärin'], { h: 41, calc: 'tieto' }), { gap: 4 });
    h += X.sec('Lue ja tarkista vastauksesi.', () => tekst([N.x[0] + ' ' + N.x[4], N.x[3], N.x[5] + ' ' + N.x[6], N.x[7] + ' ' + N.x[8], N.x[9] + ' ' + N.x[10]], { t: 'Saimaannorppa', p: 'kuutti', sz: 88, fs: 17 }));
    h += X.sec('Valitse kysymys. Vastaa kahdella virkkeellä.', () => X.small(N.ot.filter((x, i) => i !== v % 5).join(' ')) + X.lines(2, { h: 48 }), { gap: 2 });
    h += X.sec('Kerro kaverille. Väritä ympyrä.', () => sjekk(['Kerroin kaksi tietoa.', 'Kaveri kysyi jotakin.'], 44));
  } else {
    h += X.sec('Lue tietoteksti.', () => tekst([N.x[0], N.x[4], N.x[5] + ' ' + N.x[6], N.x[7], N.x[8], N.x[9] + ' ' + N.x[10], N.x[11]], { t: 'Saimaannorppa', p: 'saimaannorppa', sz: 88, fs: 17 }));
    h += X.sec('Mitä se merkitsee norpalle? Kirjoita oikea numero.', () => parit(rng, step(N.s, v, 3, 1, 'n'), { lw: 210, fs2: 17, h: 42, calc: 'merkitsee' }));
    h += X.sec('Tee norpasta tietokortti. Kirjoita otsikko ja kolme tietoa.', () => X.card(X.col(linje('otsikko', { lw: 80, w: W - 44, h: 46 }) + X.lines(3, { w: W - 44, h: 46 }), 1), W, 204, 'padding:0 20px;'));
  }
  X.note('Saimaannorppaa on vain Suomessa. Norppakannan koko arvioidaan joka vuosi: noin 530 norppaa vuonna 2025 (Metsähallitus). Jatkakaa kirjastossa tai Metsähallituksen sivuilla. Norppaa ei mennä katsomaan lähelle, varsinkaan keväällä, kun kuutti on pieni.');
  return h;
}

/* ================================================================ G2-874 reading strategies */
const HETKI = ['ennen', 'aikana', 'jälkeen'];
function keinot({ level, v }, rng) {
  const F = X.nth(B.STRATEGIA, v + (level === 3 ? 2 : level - 1)); let h = '';
  const keino = (n) => X.unpat(rng, step(B.KEINO, v, n, 1, 'k'), (x) => x[1]).map(([s, k], i) => rowCard(i, `<div style="flex:1">${X.p(s, 350, 17, { lh: 21 })}</div>` + X.pick(HETKI, HETKI.indexOf(k), { fs: 16, h: 33, minW: 60, pad: 10, gap: 7, calc: 'milloin:' + s }), 46)).join('');
  const ennen = () => X.cream(X.row(X.t(F.t, 24, { style: vari }) + pc(F.p, 44), 20), W, 54, 'justify-content:center;');
  if (level === 1) {
    h += X.sec('Ennen: Katso otsikko ja kuva. Mitä luulet?', () => ennen() + valg(rng, F.g[0], F.g.slice(1), v % 3, { calc: 'arvaus' }), { gap: 5 });
    h += X.sec('Aikana: Lue ja pysähdy viivan kohdalla.', () => tekst([...F.x.slice(0, 4), '– – – – – – – – – –', ...F.x.slice(4)], { fs: 17 }));
    h += X.sec('Mitä ajattelit, kun pysähdyit? Ympyröi vastaus.', () => kys(rng, [F.s], { wide: true }));
    h += X.sec('Jälkeen: Kerro teksti yhdellä virkkeellä.', () => X.lines(1, { h: 54 })); X.pushKey(`${X.page().sec}a`, `esimerkiksi: ${F.m[0]}`);
  } else if (level === 2) {
    h += X.sec('Milloin teet näin: ennen, aikana vai jälkeen?', () => keino(3), { gap: 4 });
    h += X.sec('Lue teksti. Pysähdy kerran ja kysy: Ymmärsinkö?', () => tekst(F.x, { t: F.t, p: F.p, sz: 76, fs: 17 }));
    h += X.sec('Mikä virke kertoo koko tekstin? Ympyröi se.', () => valg(rng, F.m[0], F.m.slice(1), (v + 1) % 3, { calc: 'tiivis' }));
    h += X.sec('Mikä keino auttoi sinua? Miten?', () => X.lines(1, { h: 50 }));
  } else {
    h += X.sec('Lue otsikko. Mistä teksti voisi kertoa?', () => ennen() + X.lines(1, { h: 42 }), { gap: 2 });
    h += X.sec('Lue teksti.', () => tekst(F.x, { fs: 17 }));
    h += X.sec('Oliko arvauksesi oikea? Mikä muuttui?', () => X.lines(1, { h: 42 }));
    h += X.sec('Mikä virke kertoo koko tekstin? Ympyröi se.', () => valg(rng, F.m[0], F.m.slice(1), v % 3, { calc: 'tiivis' }));
    h += X.sec('Milloin teet näin?', () => keino(2), { gap: 4 });
  }
  X.note('Hyvä lukija ei ole se, joka lukee nopeimmin, vaan se, joka huomaa, milloin ei ymmärtänyt. Kaikki arvaukset ovat hyviä, jos niille löytyy syy otsikosta tai kuvasta. Virkkeen lukeminen uudestaan on keino, ei virhe.');
  return h;
}

/* ================================================================ G2-917 a goal of one's own */
function tavoite({ level, v }, rng) {
  const L = step(B.TAVOITE, v, level === 1 ? 3 : 4, 2, 't'); let h = '';
  if (level === 1) {
    h += X.sec('Miten tavoitteeseen pääsee? Kirjoita oikea numero.', () => parit(rng, L.map((x) => [x[0], x[1]]), { lw: 290, fs: 17, fs2: 17, h: 52, calc: 'keino' }));
    h += X.sec('Missä olet hyvä? Väritä. Voit värittää monta.', () => X.grid(['lukeminen', 'kirjoittaminen', 'kuunteleminen', 'puhuminen'].map((s) => X.cream(X.row(ring(28) + X.t(s, 19), 12), H2, 48, 'padding:0 16px;')), 2, 6));
    h += X.sec('Mitä haluat oppia seuraavaksi? Kirjoita yksi tavoite.', () => X.lines(1, { h: 54 }));
    h += X.sec('Piirrä itsesi, kun osaat sen.', () => X.draw('', 130));
  } else if (level === 2) {
    h += X.sec('Kumpi tavoite on selvä? Ympyröi se.', () => kumpi(rng, step(B.TARKKATAV, v, 3, 1, 'k'), 'selva'), { gap: 5 });
    h += X.sec('Mistä huomaa, että se onnistui? Kirjoita numero.', () => parit(rng, L.slice(0, 3).map((x) => [x[0], x[2]]), { lw: 280, fs: 16, fs2: 16, h: 50, calc: 'merkki' }));
    h += X.sec('Kirjoita oma tavoitteesi.', () => ['tavoite', 'näin harjoittelen', 'näin huomaan sen'].map((s) => linje(s, { lw: 165, h: 52 })).join(''), { gap: 2 });
  } else {
    h += X.sec('Miten harjoittelet? Miten huomaat, että se onnistui?', () => { const M = L.slice(0, 2); return parit(rng, M.flatMap((x) => [[`keino: ${x[0]}`, x[1]], [`merkki: ${x[0]}`, x[2]]]), { lw: 340, fs: 15, fs2: 15, h: 46, calc: 'keinomerkki' }); });
    h += X.sec('Mitä opit tänä vuonna? Kirjoita kaksi asiaa.', () => X.lines(2, { h: 52 }));
    h += X.sec('Mikä auttoi sinua oppimaan?', () => X.lines(1, { h: 52 }));
    h += X.sec('Tee kesälle lukusuunnitelma.', () => ['mitä luen', 'missä luen', 'kenelle kerron'].map((s) => linje(s, { lw: 130, h: 52 })).join('') + X.small(`Esimerkiksi ${X.nth(B.LUKUPAIKKA, v)} tai ${X.nth(B.LUKUPAIKKA, v + 2)} on hyvä lukea.`), { gap: 2 });
  }
  X.note('Hyvä tavoite on niin pieni, että sen näkee: kaksi sivua illassa, viisi sanaa viikossa. Valitse lapsen kanssa yksi tavoite kerrallaan ja palatkaa siihen parin viikon päästä. Tavoite on oma, eikä sitä verrata muiden tavoitteisiin.');
  return h;
}

const PAGES = {
  'G2-930': { fn: esita, mode: 'matching', short: 'eläytyvä lukeminen', aim: 'Oppilas lukee ääneen niin, että tauot ja äänensävy sopivat tekstiin.', hint: 'Lukekaa sama repliikki kolmella eri äänellä. Mikä sopii tarinaan?' },
  'G2-763': { fn: sujuva, mode: 'matching', short: 'sujuva lukeminen', aim: 'Oppilas lukee saman tekstin kolmesti ja huomaa, että se sujuu paremmin.', hint: 'Lukekaa ensimmäinen kerta yhdessä samaan tahtiin.' },
  'G2-924': { fn: norppa, mode: 'matching', short: 'saimaannorppa', aim: 'Oppilas lukee, kirjoittaa ja kertoo saimaannorpasta.', hint: 'Etsikää kartalta Saimaa. Mitä muuta järvestä tiedätte?' },
  'G2-874': { fn: keinot, mode: 'matching', short: 'lukemisen keinot', aim: 'Oppilas käyttää lukemisen keinoja ennen tekstiä, sen aikana ja sen jälkeen.', hint: 'Pysähtykää sivun puolivälissä ja kysykää: Mitä nyt tiedämme?' },
  'G2-917': { fn: tavoite, mode: 'matching', short: 'oma tavoite', aim: 'Oppilas valitsee itselleen pienen tavoitteen ja kertoo, miten siihen pääsee.', hint: 'Kysykää: Mistä sinä itse huomaat, että osaat sen?' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
