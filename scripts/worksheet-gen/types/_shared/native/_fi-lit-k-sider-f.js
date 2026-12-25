/**
 * _fi-lit-k-sider-f.js: the three new types of batch fi-lit-k: my name on the keyboard (K-169), a finger rhyme with the names of the
 * five fingers (K-170; the rhyme is written for this page) and whether what a small screen shows is true (K-171).
 * The letter keys of a Finnish and a Swedish keyboard stand in the same places (Å beside P; Ö and Ä beside L).
 */
'use strict';
const K = require('./_fi-lit-k-kit.js');
const { NA, D, SV, W, T } = K;
const { tabell, fast, tegn, tegnrad, felt, stripe, pickOf } = require('./_fi-lit-k-deler.js');
const { p, P } = D;
const KB = require('../sv-b-art.js');
const S = {};
const RIVI = ['ylärivi', 'keskirivi', 'alarivi'], rivilla = (b) => RIVI[KB.KB_ROWS.findIndex((r) => r.includes(b))];
const iso = (s) => s[0].toUpperCase() + s.slice(1);

/* ================================================================ K-169 */
const PX = 47, kbd = () => KB.keyboard(PX), KBH = Math.ceil(kbd().h) + 2;
const nappaimisto = fast(KBH, () => { const k = kbd(); return `<div data-svk-panel="1" data-fik-nappaimisto="1" style="width:${W}px;height:${KBH}px;display:flex;justify-content:center;flex-shrink:0;line-height:0">${k.svg}</div>`; });
/** one key as large as wanted; without a letter it is an empty key to write in */
const nappain = (b, s = 62, w = s) => `<div data-dk-box ${b ? '' : 'data-vk-draw="1"'} style="box-sizing:border-box;width:${w}px;height:${s}px;border:2.4px solid ${T.ink};border-radius:10px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-family:'Nunito',sans-serif;font-weight:800;font-size:${Math.round(s * 0.54)}px;line-height:1;color:${T.ink}">${b || ''}</div>`;
const tyhja = (s = 62, w = s) => nappain('', s, w);
const ruutu = (html, h) => `<div style="box-sizing:border-box;flex:1 1 0;min-width:0;height:${h}px;background:#FFFFFF;border:5px solid ${T.ink};border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:'Nunito',sans-serif;font-weight:700;font-size:44px;color:${T.ink}">${html}</div>`;
const rivi = (h, html, just = 'center') => `<div class="vk-row" style="width:${W}px;height:${h}px;flex-shrink:0;display:flex;align-items:center;justify-content:${just};gap:10px">${html}</div>`;
const lapsi = (n, px) => `<div data-svk-panel="1" style="line-height:0;flex-shrink:0">${NA.HODE(n, px)}</div>`;
/** the first letters stand in the three rows of the keyboard */
const ALKU = [['Aino', 'kissa', 'talo', 'vene'], ['Leo', 'omena', 'sieni', 'nalle'], ['Sofia', 'raketti', 'hiiri', 'muna'], ['Omar', 'ikkuna', 'lehti', 'banaani'], ['Venla', 'puu', 'juna', 'nukke']];
const PARI = [['Aino', 'Omar'], ['Leo', 'Venla'], ['Sofia', 'Amina'], ['Eetu', 'Leo'], ['Venla', 'Aino']];
const YHTEISET = (a, b) => [...new Set([...a.toUpperCase()])].filter((x) => b.toUpperCase().includes(x));
S['K-169'] = {
  mode: 'nappaimisto', title: 'Nimeni näppäimistöllä', full: 'Lapsi etsii oman nimensä kirjaimet suomalaiselta näppäimistöltä, värittää näppäimet ja kirjoittaa nimen laitteella. Hän oppii, mitä välilyönti tekee.', short: 'Löytää oman nimen kirjaimet näppäimistöltä',
  maal: 'Tutustua näppäimistöön ja löytää siltä oman nimen kirjaimet.', vite: 'Nopeudella ei ole väliä. Nimikortti on hyvä malli pöydällä. Näppäimissä on isot kirjaimet, mutta ruudulle tulee pieni kirjain, ellei pidä vaihtonäppäintä pohjassa. Å, Ä ja Ö ovat näppäimistön oikeassa reunassa.',
  l: [
    { i: 'Etsi näppäimet ja väritä ne. Etsi sitten nimesi ensimmäinen kirjain.', t: 'Nimeni näppäimistöllä: ensimmäinen kirjain', zo: 'Katsokaa kuvia: jokaisen vieressä on sanan ensimmäinen kirjain. Lapsi etsii samat kirjaimet näppäimistöltä ja värittää näppäimet. Sitten hän kirjoittaa oman alkukirjaimensa tyhjään näppäimeen, värittää sen eri värillä ja painaa sitä oikeassa näppäimistössä.', navn: false, svar: (e) => { const w = pickOf(ALKU, e.ctx).map((x) => x[0].toUpperCase()); return `Väritettävät kirjaimet: ${w.slice(0, 3).join(', ')} ja ${w[3]}. Lisäksi lapsen oma alkukirjain.`; }, etter: 'Mitä kirjaimia ryhmän nimien alussa on? Etsikää ne näppäimistöltä.',
      d: [fast(128, (e) => { const [n, ...w] = pickOf(ALKU, e.ctx); return rivi(128, [[lapsi(n, 92), n[0]], ...w.map((x) => [K.pic(P(x), 84), x[0].toUpperCase()])].map(([a, b]) => K.cell(`<div style="display:flex;align-items:center;gap:6px">${a}${nappain(b, 50)}</div>`, 'flex:1 1 0;height:120px;padding:4px')).join('')); }, {}),
        nappaimisto, fast(100, () => rivi(100, `${K.small('Nimeni alkaa tällä:', 'font-size:20px')}${tyhja(88)}`)), tegn('Minä', 200)] },
    { i: 'Kirjoita nimesi näppäimiin. Väritä samat kirjaimet näppäimistöltä.', t: 'Nimeni näppäimistöllä: koko nimi', zo: 'Katsokaa ensin mallia: nimen jokaiselle kirjaimelle on oma näppäin. Lapsi kirjoittaa nimensä nimikortista, yhden kirjaimen kuhunkin näppäimeen. Hän värittää samat näppäimet isosta kuvasta ja painaa niitä järjestyksessä. Lopuksi hän kirjoittaa nimensä oikealla laitteella.', svar: 'Nimi on oikein, kun siinä on samat kirjaimet samassa järjestyksessä kuin nimikortissa.', etter: 'Kuinka monta eri näppäintä nimessäsi on? Tuleeko jokin kirjain kahdesti?',
      d: [fast(124, (e) => { const n = pickOf(['Eetu', 'Amina', 'Venla', 'Sofia', 'Omar'], e.ctx); return rivi(124, `${lapsi(n, 104)}${[...n.toUpperCase()].map((b) => nappain(b, 56)).join('')}<span style="font-size:34px;font-weight:800;color:${T.ink}">→</span>${ruutu(n, 92)}`); }),
        fast(140, () => `<div style="width:${W}px;height:140px;flex-shrink:0;display:grid;grid-template-columns:repeat(9,64px);grid-auto-rows:64px;gap:12px;justify-content:space-between;align-content:center">${Array.from({ length: 18 }, () => tyhja(64)).join('')}</div>`), nappaimisto, fast(126, () => rivi(126, `${K.small('Näin se näyttää ruudulla:', 'width:118px;flex-shrink:0;white-space:normal;line-height:1.25;font-size:18px')}<div data-dk-box data-vk-draw="1" style="flex:1 1 0;height:118px;box-sizing:border-box;border:6px solid ${T.ink};border-radius:12px;background:#FFFFFF"></div>`))] },
    { i: 'Kirjoita nimesi ja kaverin nimi. Mitkä kirjaimet löytyvät molempien nimistä?', t: 'Nimeni näppäimistöllä: minä ja kaveri', zo: 'Nimien väliin tarvitaan välilyönti. Se on näppäimistön pitkä, tyhjä näppäin alhaalla. Lapsi kirjoittaa kaksi nimeä riveille, värittää omat kirjaimensa yhdellä värillä ja kaverin kirjaimet toisella. Näppäin, jossa on molemmat värit, on yhteinen.',
      svar: (e) => { const [a, b] = pickOf(PARI, e.ctx), y = YHTEISET(a, b); return `Mallin nimissä ${a} ja ${b} ${y.length > 1 ? `yhteisiä ovat ${y.join(' ja ')}.` : y.length ? `yhteinen on ${y[0]}.` : 'ei ole yhteisiä kirjaimia.'} Omista nimistä vastaus riippuu lapsista.`; }, etter: 'Kirjoittakaa nimet laitteella: ensin sinun nimesi, sitten välilyönti ja lopuksi kaverin nimi.',
      d: [fast(108, (e) => { const [a, b] = pickOf(PARI, e.ctx); return rivi(108, `${lapsi(a, 92)}${lapsi(b, 92)}<span style="font-size:34px;font-weight:800;color:${T.ink}">→</span>${ruutu(`${a}<span data-fik-vali="1" style="display:inline-block;width:26px;height:10px;border:3px solid #F0784A;border-top:0;margin:20px 7px 0"></span>${b}`, 84)}`); }),
        fast(176, () => `<div style="width:${W}px;height:176px;flex-shrink:0;display:flex;flex-direction:column;justify-content:space-between">${['Minä', 'Kaveri'].map((t) => `<div style="display:flex;align-items:center;gap:8px;height:80px"><div style="width:76px;flex-shrink:0">${K.small(t, 'font-size:20px')}</div>${Array.from({ length: 9 }, () => tyhja(56)).join('')}</div>`).join('')}</div>`), nappaimisto, tegn('Meidän yhteiset kirjaimemme', 130)] },
  ],
};

/* ================================================================ K-170 */
const SORMET = ['peukalo', 'etusormi', 'keskisormi', 'nimetön', 'pikkurilli'];
/** written for this page; rhymes: näin/päin, kattoon/mattoon, and pikkurilli/villi inside the last line */
const LORU = ['Peukalo heräsi, venytteli näin.', 'Etusormi osoitti kotiin päin.', 'Keskisormi kurotti korkealle kattoon.', 'Nimetön hyppäsi, kompastui mattoon.', 'Pikkurilli, pieni ja villi, huusi: hei, hei, hei!'];
/** the pairs of lines stay together, so the rhyme is still a rhyme when the fingers come in another order */
const JARJ = [[0, 1, 2, 3, 4], [2, 3, 0, 1, 4], [4, 0, 1, 2, 3], [4, 2, 3, 0, 1], [0, 1, 4, 2, 3]];
const VARIT = [['punainen', '#D12B2B'], ['sininen', '#3D8DB5'], ['keltainen', '#F4C542'], ['vihreä', '#5FAF5B'], ['oranssi', '#F0883A']], VARIKSI = { punainen: 'punaiseksi', sininen: 'siniseksi', keltainen: 'keltaiseksi', vihreä: 'vihreäksi', oranssi: 'oranssiksi' };
const VJARJ = [[0, 1, 2, 3, 4], [3, 4, 0, 2, 1], [2, 0, 4, 1, 3], [1, 3, 2, 4, 0], [4, 2, 1, 0, 3]];
const katisyys = (e) => (SV.noOf(e.ctx) % 2 ? 'v' : 'o'), nro = (e) => (SV.noOf(e.ctx) - 1) % 5;
const lorurivit = (j) => j.map((i) => LORU[i]).join('\n');
S['K-170'] = {
  mode: 'sormiloru', title: 'Sormiloru: peukalosta pikkurilliin', full: 'Lapsi kuulee uuden sormilorun, liikuttaa jokaista sormea vuorollaan ja oppii sormien nimet. Hän värittää ja numeroi sormet ja keksii lopulta oman lorun.', short: 'Lorutella sormilla ja oppia viiden sormen nimet',
  maal: 'Oppia sormien nimet ja yhdistää loru, rytmi ja käden liike.', vite: 'Loru on kirjoitettu tätä tehtävää varten. Lausukaa sitä monena päivänä, esimerkiksi ruokaa odotellessa. Jos sormien liikuttaminen yksitellen on vaikeaa, lapsi voi koskettaa sormea toisella kädellä tai näyttää sen aikuisen kädestä.',
  l: [
    { i: 'Kuuntele loru ja liikuta sormia. Väritä sormet.', zo: 'Lue loru hitaasti. Lapsi liikuttaa aina sitä sormea, josta kerrotaan. Lue sitten väritysohjeet yksi kerrallaan. Värit ovat myös paperin yläreunassa.', les: [['Sormiloru', lorurivit([0, 1, 2, 3, 4])]], lesL: 'Lue ääneen', etter: 'Lorutelkaa vielä kerran toisella kädellä.',
      d: [fast(92, (e) => rivi(92, VJARJ[nro(e)].map((c, i) => K.cell(`<div style="display:flex;align-items:center;gap:10px">${NA.zonder(`<div>${NA.kasi(66, { oikea: katisyys(e) === 'o', mista: i + 1 })}</div>`)}<span data-dk-box data-fik-vari="${VARIT[c][0]}" style="display:block;width:36px;height:36px;border-radius:50%;border:2.4px solid ${T.ink};background:${VARIT[c][1]}"></span></div>`, 'flex:1 1 0;height:88px;padding:3px')).join(''))),
        { h: 584, make: (e) => { const v = VJARJ[nro(e)]; return { html: `<div data-vk-draw="1" style="width:${W}px;height:584px;flex-shrink:0;display:flex;justify-content:center;line-height:0">${NA.kasi(584, { oikea: katisyys(e) === 'o' })}</div>`, say: v.map((c, i) => `Väritä ${{ peukalo: 'peukalo', etusormi: 'etusormi', keskisormi: 'keskisormi', nimetön: 'nimetön', pikkurilli: 'pikkurilli' }[SORMET[i]]} ${VARIKSI[VARIT[c][0]]}.`), key: v.map((c, i) => `${SORMET[i]}: ${VARIT[c][0]}`), namen: '', ord: ['varit' + nro(e)] }; } }] },
    { i: 'Kuuntele. Mikä sormi tulee ensin? Kirjoita ruutuihin 1–5.', zo: 'Lue loru. Sormet voivat tulla lorussa eri järjestyksessä kuin kädessä. Lapsi kuuntelee sormen nimen ja kirjoittaa numeron ruutuun, joka on sen sormen päässä. Lue uudelleen, ja lapset tekevät liikkeet ja sanovat mukana.', les: (e) => [['Sormiloru', lorurivit(JARJ[nro(e)])]], lesL: 'Lue ääneen', etter: 'Osaako joku lorun jo ulkoa? Hän voi olla lorunjohtaja.',
      d: [{ h: 690, make: (e) => { const j = JARJ[nro(e)], o = katisyys(e) === 'o', q = 600, paa = NA.SORMI.map(([x, y, a, l]) => [x + Math.sin(a * Math.PI / 180) * (l + 6.5), y - Math.cos(a * Math.PI / 180) * (l + 6.5)]), boxes = paa.map(([x, y], i) => `<div data-vk-opt="${i}" data-vk-w="${SORMET[i]}" data-vk-right="1" data-vk-order="${j.indexOf(i) + 1}" style="position:absolute;left:${Math.round((o ? 100 - x : x) / 100 * q - 24)}px;top:${Math.round(y / 100 * q - 24)}px">${K.box}</div>`).join('');
        return { html: `<div class="vk-row" data-vk-row="0" data-vk-need="5" style="width:${W}px;height:690px;flex-shrink:0;display:flex;justify-content:center;align-items:flex-start"><div style="position:relative;width:${q}px;height:${q}px;line-height:0;margin-top:48px">${NA.kasi(q, { oikea: o })}${boxes}</div></div>`, say: [], key: j.map((i, n) => `${n + 1}: ${SORMET[i]}`).join('\n'), namen: '', ord: ['loru' + nro(e)], rad: 1 }; } }] },
    { i: 'Keksikää oma sormiloru. Piirrä jokaiselle sormelle kuva.', t: 'Sormiloru: meidän oma lorumme', zo: 'Jokainen sormi saa kuvan ja sanan. Kahden sanan pitää rimmata. Ylhäällä on yksi riimipari avuksi, mutta keksikää mieluummin oma. Hassut sanat ovat sallittuja. Sinä kirjoitat sanat viivoille.', svar: (e) => { const [a, b] = pickOf([['kuu', 'puu'], ['sukka', 'kukka'], ['kana', 'hana'], ['juna', 'muna'], ['lukko', 'kukko']], e.ctx); return `Riimipari kuvissa: ${a} – ${b}. Kaikki omat lorut ovat oikein.`; }, etter: 'Esittäkää loru toiselle ryhmälle tai opettakaa se kotona.',
      d: [stripe([['kuu', 'puu'], ['sukka', 'kukka'], ['kana', 'hana'], ['juna', 'muna'], ['lukko', 'kukko']], 96),
        fast(582, (e) => `<div style="width:${W}px;height:582px;flex-shrink:0;display:flex;flex-direction:column;gap:10px">${[0, 1, 2, 3, 4].map((i) => `<div style="display:flex;align-items:center;gap:14px;height:108px;flex-shrink:0">${NA.zonder(`<div style="line-height:0">${NA.kasi(100, { oikea: katisyys(e) === 'o', mista: i + 1 })}</div>`)}<div class="vk-draw" data-dk-box data-vk-draw="1" style="width:210px;height:108px;flex-shrink:0"></div><div style="flex:1 1 0;min-width:0;border-bottom:2px solid #8B8479;height:78px"></div></div>`).join('')}</div>`)] },
  ],
};

/* ================================================================ K-171 */
const rr = (id, w, say, key) => ({ w, pic: 'd:ruutu-' + id, say, key: `${w}: ${key}` });
const TOSI = [['karhu', 'karhu', 'Karhu nukkuu talvella pesässään.'], ['kala', 'kala', 'Kala ui vedessä.'], ['vene', 'vene', 'Vene kelluu järvellä.'], ['hevonen', 'hevonen', 'Hevonen seisoo niityllä.'], ['lumiukko', 'lumiukko', 'Lapset ovat tehneet lumiukon.'], ['sieni', 'siili', 'Siili kulkee sienen ohi.']];
const TARU = [['kissa', 'lentävä kissa', 'Kissalla on siivet, ja se lentää.', 'Kissalla ei ole siipiä.'], ['orava', 'puhuva orava', 'Orava kertoo sanoilla, mitä sille kuuluu.', 'Orava ei osaa puhua.'], ['talo', 'kävelevä talo', 'Talo lähtee kävelylle.', 'Talolla ei ole jalkoja.'], ['pyora', 'pyöräilevä kala', 'Kala pyöräilee kadulla.', 'Kala elää vedessä.'], ['lehma', 'hyppäävä lehmä', 'Lehmä hyppää kuun yli.', 'Niin korkealle ei voi hypätä.'], ['hiiri', 'jättiläishiiri', 'Hiiri on paljon suurempi kuin norsu.', 'Hiiri on pieni.']];
const MAINOS = [['auto', 'leluauto', '”Leluauto on suurempi kuin talo!”'], ['keksi', 'keksi', '”Maailman paras keksi!”'], ['nalle', 'nalle', '”Tämän nallen haluavat kaikki!”'], ['kenka', 'kenkä', '”Näillä kengillä juokset nopeammin kuin kukaan!”'], ['mehu', 'mehu', '”Juo tätä, niin olet aina iloinen!”'], ['reppu', 'reppu', '”Osta heti, ennen kuin reput loppuvat!”']];
const tosi = TOSI.map(([id, w, s]) => rr(id, w, s, 'totta')), taru = TARU.map(([id, w, s, y]) => rr(id, w, s, `keksittyä. ${y}`)), mainos = MAINOS.map(([id, w, s]) => rr(id, w, s, 'mainos'));
const K3 = [{ id: 'totta', w: 'totta', p: 'd:media-totta' }, { id: 'keksittyä', w: 'keksittyä', p: 'd:media-keksitty' }, { id: 'mainos', w: 'mainos', p: 'd:media-mainos' }];
S['K-171'] = {
  mode: 'ontotta', title: 'Onko tämä totta? Kuva, video ja mainos', full: 'Lapsi katsoo pieniä ruutuja ja miettii: voiko näin tapahtua, onko joku keksinyt sen vai yrittääkö joku myydä jotakin? Hän kertoo, mistä sen huomasi.', short: 'Miettiä, onko ruudulla totta, keksittyä vai mainos',
  maal: 'Huomata, että kuvan, videon tai mainoksen on tehnyt joku ja että siitä voi kysyä.', vite: 'Kuvia ja videoita voi muokata ja keksiä koneella niin, että ne näyttävät oikeilta. Aikuinenkaan ei aina näe eroa. Tärkein kysymys on: ”Keneltä voin kysyä?” Keksityt tarinat ovat hauskoja: niissä ei ole mitään pahaa.',
  l: [
    { i: 'Voiko näin tapahtua oikeasti? Väritä ympyrä: kyllä tai ei.', zo: 'Katsokaa ruutua. Lue lause. Lapsi miettii, voiko niin tapahtua oikeassa elämässä, ja kertoo, mistä hän sen tietää.', etter: 'Keksikää hassu video, joka ei voi olla totta. Näytelkää se.', d: [tabell({ n: 4, leadW: 200, cols: K.tommel, pools: [tosi, taru] })] },
    { i: 'Onko se totta, keksittyä vai mainos? Väritä ympyrä.', zo: 'Lue, mitä ruudulla näytetään tai sanotaan. Mainos haluaa, että ostamme jotakin, ja siksi se kertoo vain hyviä asioita. Lapsi etsii vihjeen: hintalappu, tähdet tai jokin mahdoton.', svar: 'Jos lapsi perustelee jonkin muun vastauksen hyvin, jutelkaa siitä.', etter: 'Missä olette nähneet mainoksia tänään?', d: [tabell({ n: 6, leadW: 142, cols: K3, pools: [tosi, taru, mainos] })] },
    { i: 'Katso ruutua. Piirrä sama niin, ettei se enää ole totta.', t: 'Onko tämä totta? Muutan kuvaa', zo: 'Ylemmässä ruudussa on jotakin, mikä voi olla totta. Lapsi piirtää alempaan ruutuun saman kuvan mutta muuttaa siinä yhden asian. Kaveri etsii muutoksen. Lopuksi mietitte, keneltä voi kysyä, kun ei ole varma.', svar: 'Kaikki muutokset ovat oikein, kun lapsi osaa kertoa, mikä ei ole totta.', etter: 'Kysykää yhdessä kirjastosta tai tietokirjasta jotakin, mistä ette ole varmoja.',
      d: [fast(268, (e) => rivi(268, K.pic('d:ruutu-' + pickOf(['hevonen', 'vene', 'kala', 'lumiukko', 'sieni'], e.ctx), 356))), fast(360, () => rivi(360, `<div data-dk-box data-vk-draw="1" style="width:560px;height:356px;box-sizing:border-box;border:14px solid ${T.ink};border-radius:18px;background:#FFFFFF"></div>`)), felt('Voin kysyä')] },
  ],
};
void tegnrad; void p; void iso; void rivilla;
module.exports = S;
