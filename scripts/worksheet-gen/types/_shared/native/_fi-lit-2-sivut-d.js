/**
 * _fi-lit-2-sivut-d.js: Finnish 2. luokka, «Puhun, kuuntelen ja pyydän»: G2-727, 657, 728, 656, 732, 731, 659, 181.
 * Texts: data/literacy/fi-lit-2-puhe.js.
 */
'use strict';
const D = require('./_fi-lit-2-osat.js');
const { X, W, T, esc, H2, pc, third, wpick, rowCard, tekst, kys, oikein, parit, valg, start, step, felt, ring, sjekk, nummer, linje, huskeliste, face, mix } = D;
const B = require('../../../data/literacy/fi-lit-2-puhe.js');
const vari = `color:${T.teal}`;
/** speech in a bubble: who says it is in the instruction or beside it */
const kupla = (s, w, h, o = {}) => X.cream(X.p(s, w - 36, o.fs || 18, { lh: 23, read: o.read }), w, h, 'padding:0 18px;border-radius:22px 22px 22px 4px;');
/** sentences that fit or do not: each with the same two words to circle */
const kaksi = (rng, items, sanat, o = {}) => oikein(rng, X.unpat(rng, items.map((x) => [x[0], !!x[1]]), (x) => x[1]), { sanat, w: 390, ...o });

/* ================================================================ G2-727 group talk */
/** what a sentence does in a talk: other sentences in every copy */
const TEKO727 = {
  'samaa mieltä': ['Niin minäkin ajattelen, koska siitä on apua.', 'Olen samaa mieltä, koska se on helppoa.', 'Juuri niin! Siitä olisi iloa kaikille.', 'Kannatan tuota, koska se onnistuu heti.', 'Ajattelen samoin, koska kokeilimme sitä jo.'],
  'eri mieltä': ['Minusta se ei onnistu, koska aikaa on vähän.', 'Olen eri mieltä, koska se maksaa paljon.', 'En kannata sitä, koska kaikki eivät ehdi.', 'Minusta toinen tapa olisi parempi.', 'Ajattelen toisin, koska se on vaikeaa.'],
  'kysyy lisää': ['Miten se käytännössä tehtäisiin?', 'Miksi ajattelet niin?', 'Voisitko kertoa jonkin esimerkin?', 'Mitä tavaroita siihen tarvitaan?', 'Kuinka kauan se kestää?'],
  'kutsuu mukaan': ['Sara, mitä sinä ajattelet?', 'Noel, haluatko sinäkin sanoa jotakin?', 'Mila, onko sinulla toinen ehdotus?', 'Eetu, miltä tämä sinusta kuulostaa?', 'Aino, kerro sinäkin ajatuksesi.'],
};
function ryhma({ level, v }, rng) {
  const F = X.nth(B.KESKUSTELU, v), A = B.ALOITUS; let h = '';
  const kysymys = () => X.cream(X.row(X.p(F.q, W - 130, 20, { lh: 26 }) + pc(F.p, 62), 14), W, 76, 'padding:0 18px;');
  if (level === 1) {
    h += X.sec('Lukekaa kysymys ryhmässä.', kysymys);
    h += X.sec('Mitä sanot? Kirjoita oikea numero.', () => parit(rng, step(A, v, 4, 1, 'a'), { lw: 236, fs: 17, fs2: 18, calc: 'aloitus' }));
    h += X.sec(`Omar sanoo: ”${F.a}” Mikä jatkaa keskustelua? Ympyröi se.`, () => valg(rng, F.jatka[0], F.jatka.slice(1), (v + 1) % 3, { calc: 'jatka:' + F.q }));
    h += X.sec('Mitä itse ajattelet kysymyksestä? Piirrä ja kerro.', () => X.draw('', 100));
  } else if (level === 2) {
    h += X.sec('Lukekaa kysymys ryhmässä.', kysymys);
    h += X.sec(`Omar sanoo: ”${F.a}” Jatkaako vastaus keskustelua?`, () => kaksi(rng, F.jatka2, ['jatkaa', 'ei jatka'], { calc: 'jatkaa' }), { gap: 5 });
    h += X.sec('Kirjoita, mitä itse ajattelet.', () => start('Minusta', { h: 54 }) + start('koska', { h: 54 }), { gap: 3 });
    h += X.sec('Keskustelkaa. Väritä ympyrä, kun teit sen.', () => X.grid(['Kerroin oman ajatukseni.', 'Kysyin lisää.', 'Vastasin kaverin ajatukseen.', 'Kuuntelin loppuun.'].map((s) => X.cream(X.row(ring(26) + X.small(s), 10), H2, 42, 'padding:0 14px;')), 2, 6));
  } else {
    h += X.sec('Lukekaa kysymys ryhmässä.', kysymys);
    h += X.sec('Mitä lause tekee keskustelussa? Kirjoita numero.', () => parit(rng, Object.entries(TEKO727).map(([a, l]) => [a, X.nth(l, v)]), { lw: 176, fs: 17, fs2: 17, calc: 'tehtava' }));
    h += X.sec('Kirjoita kaksi ajatusta: yksi puolesta, yksi vastaan.', () => X.row(['puolesta', 'vastaan'].map((s) => X.col(X.t(s, 17, { style: vari }) + X.lines(3, { w: H2, h: 50 }), 3)).join(''), 10));
    h += X.sec('Mihin ryhmä päätyi? Kirjoita se yhdellä virkkeellä.', () => X.lines(2, { h: 52 }));
  }
  X.note(`Hyviä jatkoja tähän kysymykseen ovat esimerkiksi ”${F.jatka[0]}” ja ”${F.jatka2.find((x) => x[1])[0]}”. Eri mieltä saa olla; tärkeää on, että ajatukselle on syy ja että se koskee asiaa eikä kaveria.`);
  return h;
}

/* ================================================================ G2-657 roles in a group */
function roolit({ level, v }, rng) {
  const R = B.ROOLI, nimi = R.map((x) => x[0]); let h = '';
  const kortit = () => X.grid(R.map(([n, s], i) => X.cream(X.row(X.shape(i, 22, T.coral) + X.col(X.t(n, 19, { style: vari }) + X.small(s), 0), 12), H2, 54, 'padding:0 14px;')), 2, 6);
  const rivit = (items, calc) => items.map(([s, r], i) => X.card(X.col(X.row(X.num(i) + X.t(s, 18), 10) + `<div style="padding-left:30px">${X.pick(nimi, nimi.indexOf(r), { fs: 16, h: 32, minW: 50, pad: 10, gap: 10, calc: calc + ':' + s })}</div>`, 5), W, 72, 'padding:0 12px;')).join('');
  if (level === 1) {
    h += X.sec('Lukekaa roolikortit. Jakakaa roolit ryhmässä.', kortit);
    h += X.sec('Kuka sanoo näin? Kirjoita roolin numero.', () => parit(rng, R.map(([n, , l]) => [n, l[(v - 1) % 4]]), { lw: 190, fs2: 17, calc: 'rooli' }));
    h += X.sec(`Tehkää yhdessä: ${X.nth(B.RYHMATYO, v)}`, () => X.draw('', 130));
    h += X.sec('Mikä rooli sinulla oli? Miten se sujui?', () => X.row(X.lines(1, { w: H2, h: 52 }) + X.cream(X.row([0, 1, 2].map((m) => face(m, 40)).join(''), 22), H2, 52, 'justify-content:center;'), 10));
  } else if (level === 2) {
    h += X.sec('Lukekaa roolikortit. Jakakaa roolit ryhmässä.', kortit);
    h += X.sec('Kuka auttaa? Ympyröi rooli.', () => rivit(X.rot(nimi, v - 1).map((r, i) => X.nth(X.deal(B.TILANNE.filter((x) => x[1] === r), 99, 1, 't'), v + (i > 1 ? 1 : 0))), 'tilanne'), { gap: 5 });
    h += X.sec(`${X.nth(B.RYHMATYO, v)} Kirjoita, mitä sanoit roolissasi.`, () => X.lines(3, { h: 52 }));
  } else {
    const it = [0, 1, 2, 3].map((i) => [R[i][2][(v + i) % 4], R[i][0]]);
    h += X.sec('Kuka sanoo näin? Ympyröi rooli.', () => rivit(mix(rng, it), 'sanoo'), { gap: 5 });
    h += X.sec('Valitse kaksi roolia. Mitä tapahtuu, jos ne puuttuvat?', () => X.row([0, 1].map(() => X.lines(3, { w: H2, h: 50 })).join(''), 10));
    h += X.sec('Keksi ryhmälle uusi rooli. Anna sille nimi ja tehtävä.', () => linje('nimi', { lw: 80 }) + linje('tehtävä', { lw: 80 }), { gap: 4 });
  }
  X.note('Roolit vaihtuvat joka kerta, niin että kaikki kokeilevat kaikkia. Rooli ei ole käsky: puheenjohtaja antaa vuorot, mutta päätökset tekee koko ryhmä.');
  return h;
}

/* ================================================================ G2-728 telling what happened */
const KYSYT = ['kuka', 'missä', 'milloin', 'mitä tapahtui', 'miten kävi'];
function tapahtui({ level, v }, rng) {
  const F = X.nth(B.TAPAHTUI, v); let h = '';
  if (level === 1) {
    h += X.sec('Lue, mitä tapahtui.', () => tekst(F.l, { t: F.t, p: F.p, sz: 88, fs: 18 }));
    h += X.sec('Mitä kuulija saa tietää? Ympyröi vastaus.', () => kys(rng, F.q));
    h += X.sec('Mitä sinulle on sattunut? Piirrä kuva ja kerro.', () => X.draw('', 100));
  } else if (level === 2) {
    h += X.sec('Lue, mitä tapahtui.', () => tekst(F.l, { t: F.t, p: F.p, sz: 84, fs: 18 }));
    h += X.sec('Missä järjestyksessä se tapahtui? Kirjoita numerot 1–4.', () => nummer(rng, F.nro, 'jarjestys', { cols: 2, fs: 17 }));
    h += X.sec('Muista jotakin, mitä sinulle tapahtui. Kirjoita tukisanat.', () => KYSYT.map((k) => linje(k, { lw: 132, h: 48 })).join(''), { gap: 3 });
    h += X.sec('Kerro kaverille. Väritä ympyrä joka kerran jälkeen.', () => sjekk(['Kerroin kerran.', 'Kerroin uudestaan tarkemmin.'], 44));
  } else {
    h += X.sec('Lue. Alleviivaa sanat, jotka kertovat, milloin.', () => X.open(aika(F.l).join(', '), tekst(F.l, { t: F.t, p: F.p, sz: 80, fs: 18 }), 'aikasanat'));
    h += X.sec('Mihin kysymykseen virke vastaa? Ympyröi se.', () => { const q = [[`Se oli ${F.q[2][1]}.`, 'milloin'], [`Se tapahtui ${F.q[1][1]}.`, 'missä'], [F.q[3][1], 'miten kävi']]; return mix(rng, q).map(([s, r], i) => rowCard(i, `<div style="margin-right:auto">${X.t(s, 18)}</div>` + X.pick(['missä', 'milloin', 'miten kävi'], ['missä', 'milloin', 'miten kävi'].indexOf(r), { fs: 16, h: 33, minW: 50, pad: 8, gap: 6, calc: 'kysymys:' + s }), 44)).join(''); }, { gap: 5 });
    h += X.sec('Kirjoita, mitä sinulle tapahtui. Käytä aikasanoja.', () => X.cream(B.AIKASANAT.map((s) => X.t(s, 18)).join(''), W, 38, 'justify-content:space-around;') + X.lines(5, { h: 50 }), { gap: 5 });
  }
  X.note('Kuulija ei ollut paikalla: hänen pitää saada tietää, kuka, missä, milloin, mitä tapahtui ja miten kävi. Oppilas valitsee itse, mitä haluaa kertoa. Myös pieni tapahtuma kelpaa.');
  return h;
}
const aika = (l) => { const m = l.join(' ').match(/(Eilen iltapäivällä|Lauantaina|Viime talvena|Perjantaina|Syksyllä|Yhtäkkiä|yhtäkkiä|Lopulta|Aamulla|Illalla|koko illan|melkein tunnin|loppuun asti)/g) || []; return [...new Set(m)]; };

/* ================================================================ G2-656 listening */
function kuuntele({ level, v }, rng) {
  const F = X.nth(B.KUUNTELU, v); let h = '';
  X.readAloud(`Lue ääneen kaksi kertaa: ${F.t}`, F.l.join('\n'));
  const ohje = () => X.row(['Lue kysymykset.', 'Kuuntele tarina.', 'Vastaa. Kuuntele uudestaan.'].map((s, i) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:21px;line-height:26px;color:${T.teal}">${i + 1}</span>` + X.small(s, third - 64), 10), third, 52, 'padding:0 14px;')).join(''), 8);
  if (level === 1) {
    h += X.sec('Näin kuuntelet tarkasti.', ohje);
    h += X.sec('Mitä kuulit? Ympyröi vastaus.', () => kys(rng, F.q));
    h += X.sec('Piirrä kohta, jonka muistat parhaiten.', () => X.draw('', 150));
  } else if (level === 2) {
    h += X.sec('Näin kuuntelet tarkasti.', ohje);
    h += X.sec('Mitä kuulit? Kirjoita O (oikein) tai V (väärin).', () => oikein(rng, X.unpat(rng, F.vaite, (x) => x[1]), { calc: 'kuulin' }), { gap: 5 });
    h += X.sec(F.numero[0] + ' Kirjoita luku.', () => X.row(X.ans(F.numero[1], { w: 60, h: 44, calc: 'luku' }) + X.small('Kuuntele luku toisella kerralla.'), 14));
    h += X.sec('Kirjoita kaksi asiaa, jotka kuulit tarinassa.', () => X.lines(3, { h: 54 }));
  } else {
    h += X.sec('Kirjoita kuunnellessa tukisanoja. Et ehdi kirjoittaa kaikkea.', () => X.row(['kuka tai mikä', 'mitä tapahtui'].map((s) => X.col(X.t(s, 17, { style: vari }) + X.lines(2, { w: H2, h: 50 }), 3)).join(''), 10));
    h += X.sec(F.miksi[0], () => valg(rng, F.miksi[1], F.miksi.slice(2), v % 3, { calc: 'miksi', h: 32, gap: 4 }));
    h += X.sec('Muistatko nämä? Ympyröi vastaus.', () => kys(rng, [F.q[v % 2], F.q[2 + (v % 2)]]));
    h += X.sec('Kerro tarina kolmella virkkeellä.', () => X.lines(3, { h: 50 }));
  }
  X.note('Oppilas lukee tehtävän ennen kuuntelua: silloin hän tietää, mitä etsii. Lue rauhallisesti ja luonnollisesti, noin minuutin ajan. Anna vastausaikaa ja lue sitten toisen kerran.');
  return h;
}

/* ================================================================ G2-732 draw what I say */
/** «takana»: the small thing is drawn first and the house over it; of the tree only the crown shows above the roof, of the horse only the head beside the house */
const TAKANA = { puu: [18, 1, 64, 12], hevonen: [25, 36, 64, 48] };
const kuva = (iso, pieni, paikka, nimi) => { const hid = iso === 'talo' && paikka === 'takana' ? TAKANA[pieni] : null; if (hid) return { html: `<span data-dk-box style="display:block;position:relative;width:146px;height:106px;overflow:hidden"><span style="position:absolute;left:${hid[0]}px;top:${hid[1]}px;z-index:1;line-height:0">${pc(pieni, hid[2]).replace(/ data-dk-box/g, '')}</span><span style="position:absolute;left:${hid[3]}px;top:28px;z-index:2;line-height:0">${pc(iso, 74).replace(/ data-dk-box/g, '')}</span></span>`, text: nimi }; const pos = { 'päällä': [38, 1, 3], 'alla': [38, 62, 3], 'vieressä': [102, 62, 3], 'takana': [40, 0, 1], 'edessä': [44, 50, 3] }[paikka], o = iso === 'pöytä'; return { html: `<span data-dk-box style="display:block;position:relative;width:146px;height:106px"><span style="position:absolute;left:${o ? 14 : 12}px;top:${o ? 28 : 28}px;z-index:2;line-height:0">${pc(iso, o ? 76 : 74).replace(/ data-dk-box/g, '')}</span><span style="position:absolute;left:${o ? pos[0] - 6 : paikka === 'vieressä' ? 88 : pos[0]}px;top:${o ? pos[1] : paikka === 'takana' ? 2 : paikka === 'edessä' ? 62 : 58}px;z-index:${pos[2]};line-height:0">${pc(pieni, o ? 40 : paikka === 'takana' ? 62 : 42).replace(/ data-dk-box/g, '')}</span></span>`, text: nimi }; };
function piirra({ level, v }, rng) {
  const L = X.nth(B.PIIRRA, v); let h = '';
  if (level === 1) {
    const q = [X.nth([['pöytä', 'pallo', ['päällä', 'alla', 'vieressä'], 'Pallo on pöydän'], ['pöytä', 'kissa', ['päällä', 'alla', 'vieressä'], 'Kissa on pöydän']], v), X.nth([['talo', 'puu', ['takana', 'edessä', 'vieressä'], 'Puu on talon'], ['talo', 'puu', ['takana', 'edessä', 'vieressä'], 'Puu on talon'], ['talo', 'hevonen', ['edessä', 'vieressä', 'takana'], 'Hevonen on talon']], v)];
    h += X.sec('Lue virke. Ympyröi kuva, joka sopii siihen.', () => q.map(([a, b, ps, s], i) => { const r = ps[(v + i) % 3], at = (v * 2 + i) % 3, wr = ps.filter((x) => x !== r), l = [...wr]; l.splice(at, 0, r); return rowCard(i, X.p(`${s} ${r}.`, 116, 19, { lh: 24 }) + X.pick(l.map((x) => kuva(a, b, x, `${s} ${x}`)), at, { h: 112, minW: 152, pad: 2, gap: 8, cls: 'no-pos', calc: 'paikka:' + s + r }), 122); }).join(''), { gap: 6 });
    X.readAloud('Lue ohjeet yksi kerrallaan', L.slice(0, 5).map((s, i) => `${i + 1}. ${s}`).join('\n'));
    h += X.sec('Kuuntele opettajaa ja piirrä, mitä hän sanoo.', () => X.draw('', 260));
  } else if (level === 2) {
    X.readAloud('Lue ohjeet yksi kerrallaan', L.map((s, i) => `${i + 1}. ${s}`).join('\n'));
    h += X.sec('Kuuntele opettajaa ja piirrä, mitä hän sanoo.', () => X.draw('', 300));
    h += X.sec('Vertaa kaverin kuvaan. Väritä ympyrä, kun kohta on kunnossa.', () => X.grid(tarkista().map((s) => X.cream(X.row(ring(24) + X.small(s), 10), H2, 40, 'padding:0 14px;')), 2, 6));
    h += X.sec(`Nyt sinä ohjaat kaveria. Kirjoita kaksi ohjetta. Aihe: ${X.nth(B.AIHE732, v + 2)}.`, () => X.lines(3, { h: 52 }));
  } else {
    h += X.sec('Kumpi ohje on selvempi? Ympyröi se.', () => { const q = step([['Piirrä vasemmalle iso kuusi.', 'Piirrä jotakin sinne.'], ['Piirrä pöydän alle kissa.', 'Piirrä kissa johonkin tuohon.'], ['Piirrä veneen yläpuolelle aurinko.', 'Piirrä se keltainen ylös.'], ['Piirrä oven viereen kaksi ikkunaa.', 'Piirrä ikkunoita, niin kuin aina.'], ['Piirrä katolle varis.', 'Piirrä tuo musta juttu katon lähelle.'], ['Piirrä oikealle kolme kukkaa.', 'Piirrä kukkia sinne tänne.'], ['Piirrä pilven alle lintu.', 'Piirrä lintu taivaalle tai jonnekin.'], ['Piirrä talon eteen aita.', 'Piirrä aita siihen yhteen kohtaan.'], ['Piirrä kiven päälle sammakko.', 'Piirrä jokin eläin.'], ['Piirrä lautaselle kaksi omenaa.', 'Piirrä ruokaa.'], ['Piirrä portaiden viereen pallo.', 'Piirrä se pyöreä juttu.'], ['Piirrä puuhun pieni pesä.', 'Piirrä puuhun jotakin kivaa.'], ['Piirrä auton taakse lammas.', 'Piirrä lammas, missä se nyt onkin.'], ['Piirrä vuoren huipulle lippu.', 'Piirrä lippu ylös.'], ['Piirrä sateenvarjon alle hiiri.', 'Piirrä hiiri suojaan.']], v, 3, 2, 'o'), pos = X.positions(rng, 3, 2); return q.map((x, i) => rowCard(i, wpick(rng, x[0], [x[1]], pos[i], { fs: 16, h: 34, pad: 10, gap: 10, calc: 'ohje:' + x[0] }), 46)).join(''); }, { gap: 5 });
    h += X.sec(`Kirjoita kaverille viisi ohjetta. Kuvan aihe: ${X.nth(B.AIHE732, v)}.`, () => X.lines(5, { h: 50 }));
    h += X.sec('Istukaa selät vastakkain. Kaveri piirtää, mitä luet.', () => X.draw('', 140));
  }
  X.note('Hyvä ohje kertoo, mitä piirretään, millainen se on ja missä se on: vasemmalla, oikealla, päällä, alla, vieressä, takana. Verratkaa kuvia lopuksi: ero ei ole virhe, vaan se näyttää, mikä ohje jäi epäselväksi.');
  return h;
}
const tarkista = () => ['Kuuntelin ohjeet loppuun.', 'Kaikki asiat ovat kuvassani.', 'Asiat ovat oikeilla paikoilla.', 'Kuvat ovat samanlaiset.'];

/* ================================================================ G2-731 feedback */
function palaute({ level, v }, rng) {
  const F = X.nth(B.ESITYS, v); let h = '';
  const teksti = () => tekst(F.l, { t: `${F.n}: ${F.t}`, p: F.p, sz: 78, fs: 18 });
  if (level === 1) {
    h += X.sec(`${F.n} pitää esityksen. Kuuntele ja lue mukana.`, teksti);
    h += X.sec('Auttaako palaute puhujaa? Ympyröi vastaus.', () => kaksi(rng, F.hyva, ['auttaa', 'ei auta'], { calc: 'palaute' }), { gap: 5 });
    h += X.sec('Mitä opimme esityksestä? Ympyröi vastaus.', () => valg(rng, 'Opin, ' + F.oppi[0] + '.', F.oppi.slice(1).map((s) => 'Opin, ' + s + '.'), (v + 1) % 3, { calc: 'oppi' }));
    h += X.sec('Kuuntele kaverin esitys. Kirjoita yksi asia, josta pidit.', () => start('Pidin siitä, että', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
  } else if (level === 2) {
    h += X.sec(`${F.n} pitää esityksen. Kuuntele ja lue mukana.`, teksti);
    h += X.sec('Mikä kysymys kertoo, että kuuntelit? Ympyröi se.', () => valg(rng, F.kysymys[0], F.kysymys.slice(1), v % 3, { calc: 'kysymys' }));
    h += X.sec(`Kirjoita palaute ${F.nlle}.`, () => ['Pidin siitä, että', 'Opin, että', 'Haluaisin tietää,'].map((s) => start(s, { h: 52 }) + X.lines(1, { h: 52 })).join(''), { gap: 2 });
  } else {
    h += X.sec('Mitä palaute kertoo puhujalle? Kirjoita numero.', () => parit(rng, [['mikä oli hyvää', F.hyva.filter((x) => x[1]).map((x) => x[0]).find((s) => /^Pidin/.test(s)) || F.hyva.find((x) => x[1])[0]], ['mitä kuulija oppi', 'Opin, ' + F.oppi[0] + '.'], ['mitä kuulija haluaa tietää', F.kysymys[0]]], { lw: 226, fs: 17, fs2: 17, h: 48, calc: 'kertoo' }));
    h += X.sec('Tästä palautteesta ei ole apua. Kirjoita se paremmin.', () => X.cream(X.t(`”${F.hyva.find((x) => !x[1])[0]}”`, 20), W, 44, 'padding:0 18px;') + X.lines(2, { h: 52 }), { gap: 5 });
    h += X.sec('Kuuntele kaksi esitystä. Kirjoita palaute kummallekin.', () => X.row([0, 1].map(() => X.col(X.word1('Pidin', { w: H2, h: 50 }) + X.lines(2, { w: H2, h: 50 }), 2)).join(''), 10));
    h += X.sec('Millainen palaute auttaa sinua itseäsi?', () => X.lines(1, { h: 52 }));
  }
  X.note('Hyvä palaute kertoo tarkasti yhden asian, joka onnistui, ja kysyy lisää. Palaute koskee esitystä, ei puhujan ääntä, vaatteita tai ulkonäköä. Harjoitelkaa ensin opettajan omalla lyhyellä esityksellä.');
  return h;
}

/* ================================================================ G2-659 asking */
function pyyda({ level, v }, rng) {
  const L = step(B.PYYDA, v, 5, 3, 'p'); let h = '';
  if (level === 1) {
    h += X.sec('Miten pyydät ystävällisesti ja selvästi? Ympyröi se.', () => { const pos = X.positions(rng, 3, 3); return L.slice(0, 3).map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[0], 18), 10) + `<div style="padding-left:30px">${wpick(rng, x[1], x.slice(2), pos[i], { fs: 16, h: 32, pad: 11, gap: 4, vertical: true, cls: 'no-pos', calc: 'pyyda:' + x[0] })}</div>`, 4), W, 146, 'padding:0 12px;')).join(''); }, { gap: 6 });
    h += X.sec('Harjoitelkaa pareittain. Väritä ympyrä.', () => sjekk(['Pyysin.', 'Katsoin kaveria.', 'Sanoin kiitos.'], 46));
  } else if (level === 2) {
    h += X.sec('Muuta käsky ystävälliseksi pyynnöksi.', () => X.cream(X.row(X.t('Anna sakset!', 19) + D.arrow + X.t('Antaisitko sakset?', 19, { style: vari }), 16), W, 42, 'justify-content:center;') + step(B.MUUTA.slice(1), v, 4, 2, 'm').map(([a, b], i) => X.row(X.num(i) + X.t(a, 19, { style: 'width:160px' }) + D.arrow + X.open(b, X.lines(1, { w: W - 240, h: 52, write: b }), 'muuta:' + a), 10)).join(''), { gap: 5 });
    h += X.sec('Onko lyhyt pyyntö ystävällinen? Ympyröi vastaus.', () => kaksi(rng, step(B.LYHYT.filter((x) => x[1]), v, 2, 1, 'l').concat(step(B.LYHYT.filter((x) => !x[1]), v, 2, 1, 'l')), ['ystävällinen', 'tyly'], { calc: 'lyhyt', w: 372, fs: 17 }), { gap: 5 });
    h += X.sec('Mitä pyydät kaverilta tänään? Kirjoita se.', () => X.lines(1, { h: 54 }));
  } else {
    h += X.sec('Kuka sanoo sen niin, että toinen haluaa auttaa? Ympyröi.', () => { const pos = X.positions(rng, 2, 3); return L.slice(3, 5).map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[0], 18), 10) + `<div style="padding-left:30px">${wpick(rng, x[1], x.slice(2), pos[i], { fs: 16, h: 32, pad: 11, gap: 4, vertical: true, cls: 'no-pos', calc: 'pyyda:' + x[0] })}</div>`, 4), W, 146, 'padding:0 12px;')).join(''); }, { gap: 6 });
    h += X.sec('Kirjoita pyyntö. Mieti, kenelle puhut.', () => [['Pyydä opettajalta lisää aikaa.', 'Saisinko'], ['Pyydä kaveria odottamaan.', 'Voisitko'], ['Pyydä pikkuveljeä olemaan hiljempaa.', 'Olisitko']].map(([s, a], i) => X.row(X.num(i) + X.t(s, 18), 10) + start(a, { h: 54 })).join(''), { gap: 3 });
    h += X.sec('Kaveri ei suostu pyyntöösi. Mitä sanot?', () => X.lines(2, { h: 52 }));
  }
  X.note('Suomessa ei ole omaa sanaa englannin sanalle please. Ystävällisyys kuuluu verbin muodosta (Antaisitko…?, Voisitko…?, Saisinko…?), äänensävystä ja kiitoksesta. Myös lyhyt pyyntö voi olla ystävällinen: ”Kynä, kiitos.”');
  return h;
}

/* ================================================================ G2-181 what words do */
function sama({ level, v }, rng) {
  const L = step(B.SAMA, v, 6, 3, 's'), K = X.nth(B.KAKSI, v), K2 = X.nth(B.KAKSI, v + 2); let h = '';
  if (level === 1) {
    h += X.sec('Sama asia, eri sanat. Etsi pari ja kirjoita numero.', () => parit(rng, L.slice(0, 4).map((x) => [x[0], x[1]]), { lw: 250, fs: 17, fs2: 17, h: 56, calc: 'sama' }));
    h += X.sec('Miltä sinusta tuntuu, kun kuulet tämän? Väritä kasvot.', () => X.row([L[4][0], L[4][1]].map((s) => X.card(X.col(X.p(`”${s}”`, H2 - 40, 17, { lh: 21, attrs: 'data-no-c="1"' }) + X.row([0, 1, 2].map((m) => face(m, 44)).join(''), 16), 8, 'align-items:center'), H2, 126, 'justify-content:center;text-align:center;')).join(''), 10));
    h += X.sec('Sano kaverille jotakin, mikä ilahduttaa. Kirjoita se.', () => X.lines(2, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Kumpi auttaa kaveria? Ympyröi se.', () => { const pos = X.positions(rng, 3, 2); return L.slice(0, 3).map((x, i) => X.card(X.row(X.num(i) + X.col(X.small(`Asia: ${x[2]}`) + wpick(rng, x[1], [x[0]], pos[i], { fs: 16, h: 33, pad: 11, gap: 10, calc: 'auttaa:' + x[2] }), 5), 12), W, 76, 'padding:0 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Sano sama asia ystävällisemmin. Kirjoita se.', () => L.slice(3, 6).map((x, i) => X.row(X.num(i) + X.t(`”${x[0]}”`, 18), 10) + X.open('esimerkiksi: ' + x[1], X.lines(1, { h: 54 }), 'toisin:' + x[0])).join(''), { gap: 3 });
    h += X.sec('Mitä huomaat? Puhukaa: Mikä sanoissa muuttui?', () => X.lines(1, { h: 52 }));
  } else {
    const kaks = (Q, i) => { const s = (v + i) % 2, o = s ? [Q[2], Q[1]] : [Q[1], Q[2]]; return X.card(X.col(X.row(X.num(i) + X.t(`”${Q[0]}”`, 20, { style: vari }), 10) + o.map((t, k) => X.row(`<div style="width:360px;padding-left:30px">${X.p(t, 330, 17, { lh: 21 })}</div>` + X.pick(['tarkoittaa sitä', 'ei tarkoita'], (s ? k === 1 : k === 0) ? 0 : 1, { fs: 15, h: 32, pad: 8, gap: 6, calc: 'kaksi:' + t }), 8)).join(''), 6), W, 128, 'padding:0 12px;'); };
    h += X.sec('Samat sanat, kaksi tilannetta. Tarkoittaako puhuja, mitä sanoo?', () => kaks(K, 0) + kaks(K2, 1), { gap: 6 });
    h += X.sec('Mistä huomaat, että puhuja ei tarkoita sitä?', () => X.lines(2, { h: 52 }));
    h += X.sec('Kirjoita uudestaan niin, että kaveri tietää, mitä toivot.', () => X.row(X.t(`”${L[5][0]}”`, 18), 10) + X.open('esimerkiksi: ' + L[5][1], X.lines(2, { h: 54 }), 'toisin:' + L[5][0]), { gap: 3 });
  }
  X.note('Sama asia kuulostaa erilaiselta eri sanoin. Sinä-lause syyttää (”Olet aina myöhässä”), minä-lause kertoo, mitä itse haluat tai tunnet (”Odotin sinua”). Kun puhuja sanoo päinvastoin kuin tarkoittaa (ironia), sen huomaa tilanteesta, ilmeestä ja äänestä; kaikki eivät huomaa sitä, ja silloin on reilua sanoa asia suoraan.');
  return h;
}

const PAGES = {
  'G2-727': { fn: ryhma, mode: 'ryhmakeskustelu', short: 'ryhmäkeskustelu', aim: 'Oppilas vastaa toisen ajatukseen, perustelee omansa ja kysyy lisää.', hint: 'Antakaa jokaiselle kolme nappia. Joka puheenvuorosta yksi nappi pöydälle: kaikki pääsevät ääneen.' },
  'G2-657': { fn: roolit, mode: 'roolit', short: 'ryhmän roolit', aim: 'Oppilas tietää, mitä puheenjohtaja, kirjuri, aikavahti ja kannustaja tekevät, ja hoitaa oman roolinsa.', hint: 'Leikatkaa roolikortit irti, niin jokainen pitää omaansa edessään.' },
  'G2-728': { fn: tapahtui, mode: 'tapahtui', short: 'kerron, mitä tapahtui', aim: 'Oppilas kertoo tapahtuman niin, että kuulija ymmärtää, kuka, missä, milloin ja mitä.', hint: 'Kuulija saa kysyä kaksi kysymystä. Kysymys näyttää, mikä kertomuksesta puuttui.' },
  'G2-656': { fn: kuuntele, mode: 'kuuntelu', short: 'kuuntelutehtävä', aim: 'Oppilas kuuntelee tarkasti ja etsii kuulemastaan vastaukset kysymyksiin.', hint: 'Kysy lopuksi: Mikä auttoi sinua kuuntelemaan?' },
  'G2-732': { fn: piirra, mode: 'piirra-sanon', short: 'piirrä, mitä sanon', aim: 'Oppilas piirtää kuulemansa ohjeen mukaan ja antaa itse tarkkoja ohjeita.', hint: 'Lue jokainen ohje kerran. Vasta kun kaikki ovat piirtäneet, seuraava.' },
  'G2-731': { fn: palaute, mode: 'palaute', short: 'palaute esityksestä', aim: 'Oppilas kuuntelee esityksen ja antaa palautteen, josta puhujalle on apua.', hint: 'Puhuja saa itse valita, keneltä kahdelta hän haluaa palautteen.' },
  'G2-659': { fn: pyyda, mode: 'pyyda', short: 'miten pyydän', aim: 'Oppilas pyytää asiaa selvästi ja ystävällisesti ja huomaa, mistä ystävällisyys kuuluu.', hint: 'Sanokaa ”Kynä, kiitos” kolmella äänensävyllä. Mikä niistä on ystävällinen?' },
  'G2-181': { fn: sama, mode: 'sama-asia', short: 'mitä sanat tekevät', aim: 'Oppilas huomaa, että saman asian voi sanoa monella tavalla ja että sanat vaikuttavat kuulijaan.', hint: 'Puhukaa hahmoista, älkää luokan omista riidoista.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
