/** _fi-lit-3a-sivut-b.js: Finnish 3. luokka, reading strategies (unit 2, lukustrategiat). Batch fi-lit-3a. */
'use strict';
const D = require('./_fi-lit-3a-osat.js'); const { kier } = D;
const { X, W, T, esc, H2, third, pc, K, C, tekstNr, valitse, avsnitt, linjer, regel, spm, gruppe, koble, orden, apen, tabell, par, plan, sjekk, start, ordrad, strek } = D;
const F = require('../../../data/literacy/fi-lit-3a-fakta.js');
const nth = X.nth, sec = X.sec, note = X.note, FA = F.TEKSTI;
const PAGES = {};
const teksti = (f, o = {}) => avsnitt(o.eiOts ? f.av.map((a) => a.t) : f.av, { t: f.t, p: f.p, sz: 74, fs: 17, ...o });
const pieni = (s) => s[0].toLowerCase() + s.slice(1);
/** the second sentence about the same subject says se or ne */
const hanSe = (s, ennen) => (s.split(' ')[0] === ennen.split(' ')[0] ? s.replace(/^\S+/, (w) => (/t$/.test(w) ? 'Ne' : 'Se')) : s);

PAGES['G3-670'] = { mode: 'ennakkotieto', short: 'Ennen lukemista: mitä jo tiedän?', aim: 'Oppilas palauttaa mieleen, mitä hän jo tietää aiheesta, ja tarkistaa lukemisen jälkeen, mikä piti paikkansa ja mitä uutta hän oppi.', hint: 'Peittäkää teksti ensimmäisen tehtävän ajaksi.',
  fn: ({ level, v }, rng) => { let h = ''; const f = tekstNr(FA, level, v, [0, 5, 2]);
    if (level === 1) { const it = D.unpat(rng, f.pst, (x) => (x[1] ? 0 : 1), { kuviot: ['1001', '0011', '1010', '1100', '0101'], sama: 1 });
      h += sec(`Mitä tiedät ${f.sta}? Kirjoita ensin arvauksesi: K tai E.`, () => X.row(`<div style="width:${W - 24 - 214}px"></div>` + X.small('arvaus', 60, 'text-align:center') + X.small('lukemisen jälkeen', 140, 'text-align:center'), 10) + it.map((x, i) => K(X.row(X.num(i) + X.p(x[0], W - 24 - 24 - 260, 17, { lh: 22 }) + '<div data-lc-open="1"><div class="no-ans" data-dk-box data-no-box="1" style="width:52px;height:32px"></div></div>' + X.pick(['kyllä', 'ei'], x[1] ? 0 : 1, { fs: 16, h: 32, minW: 54, gap: 8, calc: 'piti:' + x[0] }), 12, 'width:100%;justify-content:space-between'), W, 42, 'padding:3px 12px;')).join(''));
      h += sec('Lue teksti. Ympyröi sitten kyllä tai ei.', () => teksti(f, { eiOts: 1 })); h += sec('Mitä et tiennyt ennen lukemista?', () => X.lines(1)); }
    else if (level === 2) { h += sec(`Täytä ennen lukemista. Aihe: ${f.aihe}.`, () => par([plan('Tiedän', 2), plan('Haluan tietää', 2)])); h += sec('Lue teksti.', () => teksti(f)); h += sec('Täytä lukemisen jälkeen.', () => C(X.col(X.p('Opin', W - 24, 16, { lh: 20, style: `color:${T.teal};font-weight:800` }) + apen(`Esimerkiksi: ${f.hoved[0][0]} ${f.hoved[1][0]}`, X.lines(3, { w: W - 24, h: 44 }), 'opin'), 2), W, 60, 'padding:5px 12px;')); }
    else { const q = X.rot(f.kys, v).slice(0, 2), L = X.place(rng, f.auki, q, v % 3);
      h += sec(`Aihe on ${f.aihe}. Kirjoita kysymys, johon haluat vastauksen.`, () => X.lines(1)); h += sec('Lue teksti.', () => teksti(f, { eiOts: 1 }));
      h += sec('Mihin kysymykseen tekstissä ei ole vastausta? Ympyröi.', () => K(X.pick(L.opts, L.right, { fs: 16, h: 33, vertical: true, gap: 5, cls: 'no-pos', calc: 'auki:' + f.id }), W, 100)); h += sec('Mistä voisit löytää vastauksen siihen?', () => apen('Esimerkiksi kirjaston tietokirjasta, verkkotietosanakirjasta tai ihmiseltä, joka tuntee asian hyvin.', X.lines(1), 'mistä')); h += sec('Saitko vastauksen omaan kysymykseesi? Kirjoita, mitä opit.', () => X.lines(1)); }
    note(level === 1 ? 'Nämä eivät pidä paikkaansa: ' + f.pst.filter((x) => !x[1]).map((x) => `${x[0]} ${x[2]}`).join(' ') + ' K on kyllä, E on ei. Väärä arvaus ennen lukemista ei haittaa.' : 'Ennen lukemista saa olla väärässä. Tarkoitus on virittää ajatukset aiheeseen. Kysymys, johon teksti ei vastaa, on yhtä hyvä kuin muutkin.'); return h; } };

PAGES['G3-671'] = { mode: 'avainsanat', short: 'Lukiessa: alleviivaa avainsanat', aim: 'Oppilas löytää kappaleista avainsanat, joiden avulla hän muistaa asian ja vastaa kysymykseen.', hint: 'Pyyhi sana pois ajatuksissasi. Jos jotakin tärkeää katoaa, sana on avainsana. Alleviivaa enintään viisi sanaa kappaletta kohti.',
  fn: ({ level, v }, rng) => { let h = ''; const f = tekstNr(FA, level, v, [1, 6, 3]), M = 'ABCD';
    h += sec(level === 3 ? 'Lue teksti ja alleviivaa avainsanat.' : `Lue teksti ja etsi vastaus: ${f.mal[0]}`, () => teksti(f, { num: 'abc', eiOts: 1 }));
    if (level === 1) { h += sec('Mitkä kaksi sanaa ovat kappaleen avainsanat? Ympyröi.', () => f.sana.map((_, i) => K(X.row(D.nrBox(M[i]) + X.multi(F.RIVIT[f.id][i].split(' | ').map((s) => ({ text: s.replace('*', ''), right: s.endsWith('*') })), { fs: 17, h: 34, pad: 12, gap: 12, justify: 'flex-start', calc: `avain:${i}` }), 12), W, 44, 'padding:3px 12px;')).join(''));
      h += sec('Vastaa kysymykseen avainsanojen avulla.', () => apen(f.mal[1], X.lines(2), 'vastaus')); }
    else if (level === 2) { h += sec('Alleviivaa ja kirjoita jokaisesta kappaleesta 2–3 avainsanaa.', () => f.sana.map((k, i) => X.row(D.nrBox(M[i]) + apen('esimerkiksi ' + k.join(', '), X.lines(1, { w: W - 34 }), 'avainvapaa:' + i), 8)).join(''), { gap: 4 }); h += sec('Vastaa kysymykseen, jonka luit alussa.', () => apen(f.mal[1], X.lines(2), 'vastaus')); }
    else { h += sec('Kirjoita avainsanat. Kerro sitten teksti parille vain niiden avulla.', () => f.sana.map((k, i) => X.row(D.nrBox(M[i]) + apen('esimerkiksi ' + k.join(', '), X.lines(1, { w: W - 34 }), 'avainvapaa:' + i), 8)).join(''), { gap: 4 });
      h += sec('Tiivistä teksti kahteen tai kolmeen virkkeeseen.', () => apen('Esimerkiksi: ' + f.hoved.map((x) => x[0]).join(' '), X.lines(3), 'tiivis')); }
    note('Muutkin avainsanat voivat olla hyviä. Pyydä oppilasta kertomaan, miksi sana on tärkeä. Pikkusanat, kuten ”ja”, ”usein” ja ”sitten”, auttavat harvoin muistamaan.'); return h; } };

PAGES['G3-672'] = { mode: 'ydinasia', short: 'Mikä on kappaleen ydinasia?', aim: 'Oppilas löytää jokaisen kappaleen ydinasian ja erottaa sen yksityiskohdista.', hint: 'Ydinasia sopii koko kappaleeseen. Yksityiskohta kertoo vain yhdestä kohdasta.',
  fn: ({ level, v }, rng) => { let h = ''; const L3 = FA.filter((f) => f.av.length === 3), f = tekstNr(L3, level, v, [4, 1, 6]), pos = D.positions(rng, 3, 3);
    h += sec('Lue teksti.', () => teksti(f, { num: 'abc', eiOts: 1, sz: 66 }));
    if (level === 1) h += sec('Mikä on kappaleen ydinasia? Ympyröi.', () => f.hoved.map((q, i) => K(X.row(D.nrBox('ABC'[i]) + D.wpick(rng, q[0], q.slice(1), pos[i], { fs: 16, h: 30, pad: 10, vertical: true, gap: 3, cls: 'no-pos', calc: 'ydin:' + f.id + i }), 10, 'align-items:flex-start'), W, 98, 'padding:4px 12px;')).join(''));
    else if (level === 2) { const o = rng.shuffle(f.av.map((a) => a.o).concat(nth(L3.filter((g) => g !== f && g.id !== 'hirvi'), v + 2).av[1].o));
      h += sec('Mikä otsikko sopii mihinkin kappaleeseen? Kirjoita A, B tai C. Yksi jää yli: vedä siihen viiva.', () => X.grid(o.map((s) => { const i = f.av.findIndex((a) => a.o === s); return K(X.row(X.p(s, H2 - 84, 17) + X.ans(i < 0 ? '–' : 'ABC'[i], { w: 44, h: 34, calc: 'otsikko:' + s }), 8, 'width:100%;justify-content:space-between'), H2, 44, 'padding:3px 12px;'); }), 2, 6));
      h += sec('Kirjoita jokaisesta kappaleesta yksi yksityiskohta.', () => f.hoved.map((q, i) => X.row(D.nrBox('ABC'[i]) + apen('esimerkiksi: ' + q[1 + ((v + i) % 2)], X.lines(1, { w: W - 34 }), 'yksityiskohta:' + i), 8)).join(''), { gap: 4 }); }
    else { h += sec('Kirjoita jokaisen kappaleen ydinasia yhdellä virkkeellä.', () => f.hoved.map((q, i) => X.row(D.nrBox('ABC'[i]) + apen('esimerkiksi: ' + q[0], X.lines(1, { w: W - 34 }), 'ydinvapaa:' + i), 8)).join(''), { gap: 4 });
      h += sec('Keksi koko tekstille uusi otsikko.', () => X.lines(1)); h += sec('Mikä yksityiskohta yllätti sinut? Miksi se ei ole ydinasia?', () => apen('Yksityiskohta kertoo vain yhdestä kohdasta eikä koko kappaleesta.', X.lines(2), 'miksiei')); }
    note(level === 1 ? 'Muut vaihtoehdot pitävät paikkansa, mutta ne ovat yksityiskohtia. Kysy: sopiiko virke koko kappaleeseen?' : 'Ydinasian voi sanoa monella tavalla. Kysy: sopiiko virke koko kappaleeseen?'); return h; } };

/** a map with a middle and three branches */
const oksat = `<svg width="${W}" height="20" viewBox="0 0 ${W} 20" style="display:block"><path d="M${W / 2} 0L${third / 2} 20M${W / 2} 0V20M${W / 2} 0L${W - third / 2} 20" stroke="${T.teal}" stroke-width="3" fill="none"/></svg>`;
const kartta = (keski, haarat, n) => X.col(`<div style="display:flex;justify-content:center">${C(X.t(keski, 19, { style: `color:${T.teal}` }), 250, 40, 'justify-content:center;')}</div>${oksat}` + X.row(haarat.map(([lab, key], i) => K(X.col(X.p(lab, third - 22, 16, { lh: 20, style: `color:${T.teal};text-align:center;font-weight:800` }) + X.open(key, X.lines(n, { w: third - 22, h: 45 }), 'haara:' + i), 2), third, 100, 'padding:6px 9px;')).join(''), 8, 'align-items:stretch'), 0);
PAGES['G3-003'] = { mode: 'miellekartta', short: 'Miellekartta', aim: 'Oppilas kokoaa tekstin avainsanat miellekartan haaroihin ja kertoo aiheesta kartan avulla.', hint: 'Haaroihin kirjoitetaan sanoja, ei kokonaisia virkkeitä.',
  fn: ({ level, v }, rng) => { let h = ''; const L3 = FA.filter((f) => f.av.length === 3), f = tekstNr(L3, level, v, [1, 5, 2]);
    if (level === 1) { h += sec('Lue teksti.', () => teksti(f, { eiOts: 1 })); h += sec('Kirjoita sanat oikeisiin haaroihin.', () => ordrad(rng.shuffle((f.kart || f.sana).flat())) + kartta(f.aihe, f.av.map((a, i) => [a.o, (f.kart || f.sana)[i].join(', ')]), 3)); h += sec('Kerro aiheesta parille. Katso vain karttaa.', () => sjekk(['Käytin joka haaraa.', 'Puhuin kokonaisin virkkein.'])); }
    else if (level === 2) { h += sec('Lue teksti.', () => teksti(f, { eiOts: 1 })); h += sec('Etsi tekstistä sanoja jokaiseen haaraan.', () => kartta(f.aihe, f.av.map((a, i) => [a.o, 'esimerkiksi ' + (f.kart || f.sana)[i].join(', ')]), 3)); h += sec('Peitä teksti. Kirjoita kartan avulla kaksi virkettä.', () => apen('Esimerkiksi: ' + f.hoved.slice(0, 2).map((x) => x[0]).join(' '), X.lines(2), 'virkkeet')); }
    else { h += sec(`Tee miellekartta ${nth(F.OMA, v)}. Kirjoita aihe keskelle.`, () => X.col(`<div style="display:flex;justify-content:center">${K(X.lines(1, { w: 270, h: 48 }), 300, 56, 'justify-content:center;')}</div>${oksat}` + X.row([0, 1, 2].map(() => K(X.col(X.small('haaran otsikko', third - 22) + X.lines(1, { w: third - 22, h: 44 }) + X.small('sanoja', third - 22) + X.lines(4, { w: third - 22, h: 45 }), 1), third, 100, 'padding:6px 9px;')).join(''), 8), 0));
      h += sec('Mistä haarasta aloitat, kun kerrot aiheesta? Miksi?', () => X.lines(2)); h += sec('Kerro aiheesta parille. Mitä hän kysyi?', () => X.lines(1)); h += sec('Tarkista kartta.', () => sjekk(['Joka haarassa on oma asiansa.', 'Kirjoitin vain sanoja.', 'Kartta auttoi muistamaan.'])); }
    note('Miellekartalla kootaan, ryhmitellään ja muistetaan. Muutkin sanat kuin ratkaisun sanat voivat olla yhtä hyviä, kun ne kuuluvat haaran otsikkoon.'); return h; } };

PAGES['G3-973'] = { mode: 'vierassana', short: 'Vieras sana: päättele merkitys', aim: 'Oppilas päättelee vieraan sanan merkityksen lukemalla, mitä sen ympärillä sanotaan.', hint: 'Lue virke ennen sanaa ja virke sen jälkeen. Kokeile sitten, sopiiko selitys sanan paikalle.',
  fn: ({ level, v }, rng) => { let h = ''; const L = valitse(F.VIERAS, level, v, level === 3 ? 3 : 4, 'vieras', { fritt: true });
    if (level === 1) { const pos = D.positions(rng, 4, 3); h += sec('Lue. Mitä alleviivattu sana tarkoittaa? Ympyröi.', () => L.map((s, i) => K(X.row(X.num(i) + X.col(X.p(s[1], W - 58, 17, { lh: 22, html: strek([sanaT(s)])(s[1]) }) + D.wpick(rng, s[2], s.slice(3, 5), pos[i], { fs: 16, h: 32, pad: 10, gap: 8, wrap: true, calc: 'sana:' + s[0] }), 5), 8, 'align-items:flex-start'), W, 110, 'padding:7px 12px;')).join(''));
      h += sec('Mikä sana oli sinulle uusi? Selitä se omin sanoin.', () => X.lines(1)); }
    else if (level === 2) { h += sec('Lue. Alleviivaa kohta, joka auttaa ymmärtämään sanan.', () => L.map((s) => C(X.p(s[1], W - 30, 17, { lh: 23, html: korosta(s) }), W, 60, 'padding:6px 14px;')).join('')); D.fasit(L.map((s) => `${s[0]}: ”${s[5]}”`).join(' · '));
      h += sec('Mitä sana tarkoittaa? Kirjoita oikea kirjain. Yksi selitys jää yli.', () => koble(rng, L.map((s) => [s[0], s[2]]), { ekstra: [L[v % 4][3]], lw: 230, rfs: 17, h: 44 })); h += sec('Valitse yksi sanoista ja käytä sitä omassa virkkeessäsi.', () => X.lines(2)); }
    else { h += sec('Lue ja päättele, mitä värilliset sanat tarkoittavat.', () => L.map((s) => C(X.p(s[1], W - 30, 17, { lh: 23, html: korosta(s) }), W, 60, 'padding:6px 14px;')).join(''));
      h += sec('Selitä sana omin sanoin. Mikä kohta auttoi sinua?', () => tabell(['sana', 'se tarkoittaa', 'kohta, joka auttoi'], L.map((s) => [s[0], { k: `${s[0]}: ${s[2]}`, c: 'selitys', w: s[2] }, { k: `”${s[5]}”`, c: 'vihje', w: s[5] }]), [1.1, 2.2, 2.2], { h: 48 }));
      h += sec(`Käytä sanaa ”${L[v % 3][0]}” uudessa virkkeessä.`, () => X.lines(1)); h += sec('Etsi omasta kirjastasi vieras sana. Mitä päättelet siitä?', () => X.lines(1)); }
    note('Vihje voi olla ennen sanaa tai sen jälkeen. Jos merkitys jää epäselväksi, seuraava askel on sanakirja.'); return h; } };
/** the word as it stands in the text */
const MUOTO = { harju: 'harjulle', luoto: 'luodon', routa: 'Routa', railo: 'railon', karike: 'karikkeeseen', nuoska: 'nuoskaa', kari: 'karista', ulappa: 'ulapalle', louhikko: 'Louhikossa', kaisla: 'kaislojen', kaskas: 'Kaskas', notkelma: 'notkelmaan', tyvi: 'tyveen' };
const sanaT = (s) => MUOTO[s[0]] || s[0];
const korosta = (s) => esc(s[1]).replace(sanaT(s), (m) => `<b style="color:${T.teal};font-weight:900">${m}</b>`);

PAGES['G3-501'] = { mode: 'syyseuraus', short: 'Syy ja seuraus tietotekstissä', aim: 'Oppilas löytää tekstistä, miksi jotakin tapahtuu, ja yhdistää syyn ja seurauksen sanoilla koska ja siksi.', hint: 'Syy on ajassa ensin. Seuraus on se, mitä syystä tapahtuu.',
  fn: ({ level, v }, rng) => { let h = ''; const S = FA.filter((f) => f.syy), f = tekstNr([5, 4, 0, 3, 1, 2].map((i) => S[i]), level, v, [0, 2, 4]), A = X.rot(f.syy, v);
    h += sec('Lue teksti.', () => teksti(f, { eiOts: 1 }));
    if (level === 1) { h += sec('Miksi niin tapahtuu? Ympyröi syy.', () => spm(rng, A.slice(0, 2).map((a) => [a[0], a[1], a.slice(2, 4)]), { calc: 'miksi', fs: 16, qs: 17 })); h += sec('Jatka virkettä.', () => X.p(A[2][5].replace(/\.$/, ',') + ' koska', W, 18) + apen(pieni(hanSe(A[2][4], A[2][5])), X.lines(1), 'koska')); }
    else if (level === 2) { h += sec('Syy saa jotakin tapahtumaan, ja seuraus on se, mitä tapahtuu. Kirjoita puuttuva osa.', () => tabell(['syy', 'seuraus'], A.slice(0, 2).map((a, i) => ((i + v) % 2 ? [a[4], { k: a[5], c: 'seuraus' }] : [{ k: a[4], c: 'syy' }, a[5]])), [1, 1], { n: 2, h: 44, fs: 17, gap: 6 })); h += sec('Yhdistä syy ja seuraus sanalla siksi.', () => X.p(A[2][4], W, 18) + X.row(X.t('Siksi', 18) + apen(pieni(hanSe(A[2][5], A[2][4])), X.lines(1, { w: W - 60 }), 'siksi'), 10)); }
    else { h += sec('Mitä tapahtuu ensin, mitä sitten? Numeroi 1–5.', () => orden(rng, f.jono, { h: 32 })); h += sec('Kirjoita kaksi virkettä tapahtumista. Käytä sanoja koska ja siksi.', () => apen(`Esimerkiksi: ${A[0][5].replace(/\.$/, ',')} koska ${pieni(hanSe(A[0][4], A[0][5]))} ${A[1][4]} Siksi ${pieni(hanSe(A[1][5], A[1][4]))}`, X.lines(3), 'yhdistä')); }
    note('Sana koska aloittaa syyn, sana siksi aloittaa seurauksen: ”Jää pysyy pinnalla, koska se on kevyttä.” ”Jää on kevyttä. Siksi se pysyy pinnalla.” Pilkku tulee ennen sanaa koska, kun päälause on ensin.'); return h; } };

PAGES['G3-442'] = { mode: 'ylakasite', short: 'Yläkäsite ja alakäsitteet', aim: 'Oppilas ryhmittelee sanoja yläkäsitteen alle ja kulkee laajasta sanasta yhä tarkempaan.', hint: 'Leikkikää: sinä sanot yläkäsitteen, ja jokainen sanoo vuorollaan yhden alakäsitteen.',
  fn: ({ level, v }, rng) => { let h = ''; const R = F.RYHMA, P = F.PORRAS;
    h += regel('*Yläkäsite* kokoaa ryhmän: lelu. *Alakäsitteet* kuuluvat siihen: nukke, pallo, palapeli.');
    if (level === 1) { const L = kier(R, v, 5).slice(0, 5), pos = D.positions(rng, 5, 5);
      h += sec('Mikä sana ei kuulu joukkoon? Ympyröi.', () => L.map((g, i) => K(X.row(X.num(i) + D.wpick(rng, g[2], g[1], pos[i], { fs: 17, h: 34, pad: 9, gap: 8, calc: 'eikuulu:' + g[0] }), 8), W, 44)).join(''));
      const M = kier(R, v, 5, 6).slice(0, 4); h += sec('Mikä on ryhmän yläkäsite? Kirjoita kirjain.', () => koble(rng, M.map((g) => [g[1].slice(0, 3).join(', '), g[0]]), { lw: 380, h: 38, avaimet: ['BDAC', 'ADBC', 'CBDA', 'DACB', 'CADB'] }));
      const e = nth(['eläin', 'ruoka', 'esine', 'vaate', 'ammatti'], v); h += sec(`Kirjoita kolme alakäsitettä sanalle ${e}.`, () => X.lines(1)); }
    else if (level === 2) { const M = kier(R, v, 5, 2).slice(0, 3), L = kier(P, v, 5).filter((p) => !M.some((g) => p.includes(g[0]))).slice(0, 5);
      h += sec('Järjestä sanat laajimmasta tarkimpaan. Kirjoita numerot 1–3.', () => L.map((p, i) => { const o = D.bland(rng, p.slice(0, 3)); return K(X.row(X.num(i) + X.row(o.map((s) => X.row(X.ans(p.indexOf(s) + 1, { w: 38, h: 34, calc: `porras:${p.slice(0, 3).join('/')}:${s}` }) + X.p(s, 138, 17, { lh: 20 }), 7)).join(''), 10), 10), W, 44); }).join(''));
      h += sec('Kirjoita yläkäsite. Keksi vielä yksi alakäsite.', () => tabell(['alakäsitteitä', 'yläkäsite', 'yksi lisää'], M.map((g) => [g[1].slice(0, 3).join(', '), { k: g[0], c: 'yläkäsite' }, { k: `esimerkiksi ${g[1][3]}`, c: 'lisää', w: g[1][3] }]), [2.1, 1.4, 1.4], { h: 46, fs: 17 })); }
    else { const L = kier(P, v, 5, 2), a = L[0], b = L.find((x) => x[0] !== a[0]);
      h += sec('Täydennä portaat: laaja sana, tarkempi sana, tarkin sana.', () => tabell(['laaja', 'tarkempi', 'tarkin'], [[a[0], a[1], { k: `esimerkiksi ${a[2]}`, c: 'tarkin', w: a[2] }], [b[0], { k: `esimerkiksi ${b[1]}`, c: 'tarkempi', w: b[1] }, b[2]], [{ k: 'oma sana', c: 'oma' }, { k: 'oma sana', c: 'oma' }, { k: 'oma sana', c: 'oma' }]], [1, 1, 1], { h: 48 }));
      const S = L.filter((x) => x !== a && x !== b).slice(0, 3); h += sec('Selitä sana. Sano ensin yläkäsite ja sitten, millainen se on.', () => X.p('Malli: Nukke on lelu, joka näyttää ihmiseltä.', W, 16) + S.map((x) => X.row(X.p(`${x[2][0].toUpperCase()}${x[2].slice(1)} on`, 178, 17) + apen(`esimerkiksi ${x[2] === 'selkäuinti' ? 'uintitapa' : x[1]}, ${selitys(x)}`, X.lines(1, { w: W - 188 }), 'selitä:' + x[2]), 8)).join(''), { gap: 4 });
      const g = nth(R, v + 3); h += sec(`Miksi ${g[2]} ei kuulu samaan ryhmään kuin ${g[1].slice(0, 2).join(', ')} ja ${g[1][2]}?`, () => apen(`Ne ovat yläkäsitteen ${g[0]} alakäsitteitä, mutta ${g[2]} ei ole ${g[0]}.`, X.lines(1), 'miksi')); }
    note('Sama sana voi olla sekä yläkäsite että alakäsite: lintu on eläimen alakäsite ja tiaisen yläkäsite.'); return h; } };
/** how the exact word differs, with the pronoun its verb wants */
function selitys(x) { if (x[2] === 'selkäuinti') return 'jossa uidaan selällään'; const s = x[3], v = s.split(' ')[0]; if (/^on (pitkä|pienet|monta|terävät)/.test(s)) return 'jolla ' + s; if (['pidetään', 'heitetään', 'puristetaan', 'melotaan'].includes(v)) return ({ viulu: 'jota ', pipo: 'jota ', kajakki: 'jota ', omenamehu: 'joka ', koripallo: 'jossa pallo ' }[x[2]] || 'jota ') + s; return 'joka ' + s; }

PAGES['G3-548'] = { mode: 'faktamielipide', short: 'Fakta vai mielipide?', aim: 'Oppilas erottaa faktan, jonka voi tarkistaa, mielipiteestä, joka kertoo, mitä joku ajattelee.', hint: 'Kysy: voiko asian tarkistaa kirjasta, laskea tai mitata? Silloin virke on fakta.',
  fn: ({ level, v }, rng) => { let h = ''; const t = tekstNr(F.FMT, level, v, [0, 0, 3]);
    h += regel('*Faktan* voi tarkistaa tai mitata. *Mielipide* kertoo, mitä joku ajattelee.');
    if (level === 1) { const p = kier(F.FM, v, 8).slice(0, 8), it = p.map((x, i) => [x[i % 2], i % 2]);
      h += sec('Onko virke fakta vai mielipide? Ympyröi.', () => gruppe(rng, it, ['fakta', 'mielipide'], { calc: 'fm', h: 42 })); h += sec('Kirjoita yksi fakta ja yksi mielipide koulustasi.', () => start('Fakta:') + start('Mielipide:')); }
    else if (level === 2) { h += sec('Lue teksti.', () => linjer(t.s.map((s) => s[0]), { t: t.t, num: 1, fs: 17 })); h += sec('Kirjoita virkkeiden numerot oikeaan laatikkoon.', () => par([plan('Faktat', 1, H2, { k: 'Faktat: ' + t.s.map((s, i) => (s[1] === 1 ? i + 1 : 0)).filter(Boolean).join(', '), c: 'faktat' }), plan('Mielipiteet', 1, H2, { k: 'Mielipiteet: ' + t.s.map((s, i) => (s[1] === 0 ? i + 1 : 0)).filter(Boolean).join(', '), c: 'mielipiteet' })]));
      h += sec(t.q, () => apen(t.g, X.lines(1), 'tuki')); const p = kier(F.FM, v, 5, 3).slice(0, 4); h += sec('Mikä sana paljastaa mielipiteen? Alleviivaa se.', () => p.map((x, i) => X.row(X.num(i) + X.open(x[2], X.t(x[1], 18), 'paljastaa:' + x[1]), 8)).join('')); }
    else { h += sec('Lue teksti. Alleviivaa kaikki mielipiteet.', () => avsnitt([t.s.map((s) => s[0]).join(' ')], { t: t.t, fs: 18 })); D.fasit('Mielipiteet: ' + t.s.filter((s) => s[1] === 0).map((s) => s[0]).join(' '));
      const p = kier(F.FM, v, 5, 6).slice(0, 2); h += sec(t.q, () => apen(t.g, X.lines(1), 'tuki')); h += sec('Virke on mielipide. Kirjoita samasta aiheesta fakta.', () => p.map((x, i) => X.col(X.row(X.num(i) + X.t(x[1], 17), 8) + apen('esimerkiksi: ' + x[0], X.lines(1), 'faktavapaa:' + i), 0)).join(''), { gap: 3 }); h += sec('Oletko samaa mieltä kuin kirjoittaja? Perustele.', () => X.lines(2)); }
    note('Kaikki, mikä näyttää faktalta, ei ole totta: siksi väite tarkistetaan. Mielipide ei ole oikea tai väärä, mutta hyvä perustelu tekee siitä vahvemman.'); return h; } };

module.exports = { PAGES, build: D.builder(PAGES, undefined, { oma: true }) };
