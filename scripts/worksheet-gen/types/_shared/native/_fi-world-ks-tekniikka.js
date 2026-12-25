/**
 * _fi-world-ks-tekniikka.js: the Finnish esiopetus pages of batch fi-world-ks for the unit about things, electricity, repairing and
 * the care of nature (fik-ymp-tekniikka). The form of an entry stands in _fi-world-ks-syksy.js.
 */
'use strict';
const K = require('./_fi-world-ks-kit.js');
const { SV, T, V, cell, pic, kies, tabel, oordeel, klopt, lijn, teken, vrij, add } = K;
add(require('../../../data/sach/fi-world-ks.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });
const nr = (env) => SV.noOf(env.ctx);

/* ---------------------------------------------------------------- K-748 */
add({ tikkaat: ['tikkaat', 'tools/ladder'], ruukkukasvi: ['ruukkukasvi', 'x:potteplante'], lukko: ['munalukko', 'w:losenord'], liesi: ['liesi', 'around the house/stove'], naarmu: ['lapsi, jonka polveen sattuu', 's:genou'], tyhjapullo: ['tyhjä pullo', 'o:bouteillefermee~1'], lankakera: ['lankakerä', 'w:garn'] });
const KAYTTO = [['sakset', 'Leikkaamme paperista kalan.', ['vasara', 'lusikka', 'harja']], ['avain', 'Lukitsemme oven.', ['kampa', 'haarukka', 'liima']], ['sateenvarjo', 'Sataa, emmekä halua kastella hiuksia.', ['kynttila', 'vispila', 'tikkaat']], ['taskulamppu', 'Etsimme jotakin pimeästä.', ['kumi', 'lapio', 'lusikka']], ['vasara', 'Lyömme naulan lautaan yhdessä aikuisen kanssa.', ['kampa', 'pensseli', 'kastelukannu']], ['harja', 'Lattialla on murusia.', ['sakset', 'viivain', 'avain']], ['kastelukannu', 'Kasvit ovat janoisia.', ['harja', 'vasara', 'vispila']], ['vispila', 'Vatkaamme kermavaahtoa.', ['avain', 'ruuvimeisseli', 'kyna']], ['tikkaat', 'Aikuinen hakee jotakin korkealta.', ['ampari', 'sakset', 'kumi']], ['liima', 'Kiinnitämme paperin toiseen paperiin.', ['kastelukannu', 'haarukka', 'taskulamppu']]];
p('K-748', 'kayttaa', 'Mihin tätä käytetään?',
  ['Mitä tarvitsemme tähän työhön? Ympyröi yksi kuva joka riviltä.', 'Mitkä kaksi kuuluvat yhteen? Vedä viiva pisteestä pisteeseen.', 'Mitä voimme käyttää sen sijasta? Ympyröi se. Piirrä alas oma keksintösi.'],
  'Lapsi kertoo, mihin tuttuja työkaluja ja tavaroita käytetään, ja keksii, millä muulla saman työn voisi tehdä, kun jotakin puuttuu.', 'Kerron, mihin tavaroita käytetään, ja keksin itse.',
  {
    letop: 'Vasaraa, saksia ja muita teräviä välineitä lapsi käyttää yhdessä aikuisen kanssa.',
    lv: [
      { zo: 'Pankaa lattialle muutama oikea tavara. Kysy: Kuka on keksinyt tämän? Mihin? Lue sitten, mitä teemme, ja nimetkää kolme kuvaa. Lapsi ympyröi sen, mitä tarvitsemme.',
        b: [kies({ n: 4, h: 690, picMax: 138, free: true, bank: KAYTTO.map(([r, say, x]) => ({ say, r, x })) })], praat: 'Etsi huoneesta tavara, jonka käyttöä et tiedä.' },
      { zo: 'Nimetkää kaikki kuvat, ensin vasemmalta ja sitten oikealta. Mitä kahta käytämme yhdessä? Lapsi vetää viivan.',
        b: [lijn({ n: 5, h: 700, picMax: 120, noem: true, paren: [{ l: 'hammasharja', r: 'hammastahna' }, { l: 'vasara', r: 'naula' }, { l: 'kyna', r: 'paperi' }, { l: 'kastelukannu', r: 'ruukkukasvi' }, { l: 'saippua', r: 'pyyhe' }, { l: 'kaukosaadin', r: 'televisio' }, { l: 'kattila', r: 'liesi' }, { l: 'laastari', r: 'naarmu' }, { l: 'kypara', r: 'pyora' }, { l: 'lukko', r: 'avain' }] })], praat: 'Mitä näistä voi käyttää myös yksin?' },
      { zo: 'Lue, mikä on hukassa. Mikä kolmesta tavarasta tekee melkein saman työn? Antakaa lapsen selittää. Alhaalle hän piirtää tavaran, jonka hän on itse keksinyt.',
        b: [kies({ n: 4, k: 3, h: 480, picMax: 108, leadW: 130, free: true, bank: [{ say: 'Lapio on hukassa. Millä kaivamme hiekkaa?', lead: 'o:c-sable', r: 'muki', x: ['kampa', 'koysi', 'paperi'] }, { say: 'Pallo on hukassa. Mitä voimme heittää ja ottaa kiinni?', lead: 'a:mTunna', r: 'lankakera', x: ['lasi', 'sakset', 'tikkaat'] }, { say: 'Viivain on hukassa. Minkä reunaa pitkin piirrämme suoran viivan?', lead: 'x:rechtelijn', r: 'pahvilaatikko', x: ['omena', 'koysi', 'pallo'] }, { say: 'Kastelukannu on hukassa. Millä kastelemme kasvin?', lead: 'x:potteplante', r: 'muki', x: ['haarukka', 'harja', 'paperi'] }, { say: 'Rumpu on hukassa. Mistä lähtee kova ääni, kun rummutamme sitä?', lead: 'x:trommelkind', r: 'kattila', x: ['tyyny', 'sukat', 'lankakera'] }, { say: 'Kaulin on hukassa. Millä kaulimme taikinan?', lead: 'a:p1', r: 'tyhjapullo', x: ['haarukka', 'kampa', 'sakset'] }, { say: 'Tuoli on hukassa. Millä voimme istua?', lead: 'classroom/table', r: 'tyyny', x: ['kampa', 'vispila', 'kynttila'] }, { say: 'Laukku on hukassa. Missä kannamme käpyjä?', lead: 'su/grankotte', r: 'ampari', x: ['viivain', 'peili', 'haarukka'] }] }), teken({ h: 200 })], praat: 'Keksikää vielä toinen tapa. Hyviä tapoja on monta.' },
    ],
  });

/* ---------------------------------------------------------------- K-975 */
add({ heratyskello: ['herätyskello', 'around the house/alarm_clock'] });
const JOHTO = ['imuri', 'jaakaappi', 'pesukone', 'leivanpaahdin', 'televisio', 'silitysrauta'], PARISTO = ['taskulamppu', 'kaukosaadin', 'heratyskello', 'rannekello', 'robotti'], ILMAN = ['sakset', 'kirja', 'harja', 'huilu', 'pallo', 'vispila', 'kynttila', 'lusikka'];
p('K-975', 'sahko', 'Mikä tarvitsee sähköä?',
  ['Tarvitseeko se sähköä? Väritä oikea ympyrä.', 'Pistorasia, paristo vai ei sähköä? Väritä oikea ympyrä.', 'Onko se turvallista? Ympyröi peukalo. Piirrä alas jotakin, mikä tarvitsee sähköä.'],
  'Lapsi huomaa, mitkä laitteet toimivat sähköllä, mistä sähkö niihin tulee ja miten laitteiden kanssa toimitaan turvallisesti.', 'Tiedän, mikä toimii sähköllä ja mikä ilman.',
  {
    letop: 'Lapsi ei koske pistorasiaan eikä rikkinäiseen johtoon. Pienet nappiparistot ovat nieltyinä hengenvaarallisia: paristot vaihtaa aina aikuinen.',
    lv: [
      { zo: 'Etsikää ensin silmillä: mikä meillä toimii sähköllä? Lue kuvan nimi. Lapsi värittää yhden ympyrän.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 84, kop: [['sahko', 'tarvitsee sähköä', 'o:ampoule#1'], ['ilman', 'ei tarvitse sähköä', 'o:ampoule#0']], bak: [JOHTO.concat(['taskulamppu', 'kaukosaadin']), ILMAN] })], praat: 'Sähköt katkeavat. Mikä meillä ei silloin toimi?' },
      { zo: 'Näyttäkää paristoa ja osoittakaa pistorasiaa kauempaa. Lue kuvan nimi. Onko siinä johto ja pistoke, onko siinä paristo, vai toimiiko se ilman sähköä?',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 80, kop: [['pistorasia', 'pistorasia', 'k:pistorasia'], ['paristo', 'paristo', 'a:batteri'], ['ei', 'ei sähköä', 'o:ampoule#0']], bak: [JOHTO, PARISTO, ILMAN] })], weten: 'Joitakin laitteita on monenlaisia: on akkuimureita ja kelloja, jotka vedetään käsin. Jos lapsi kertoo sellaisesta, hän on oikeassa. Tässä katsotaan kuvaa.', praat: 'Miksi taskulampussa ei ole johtoa?' },
      { zo: 'Lue, mitä lapsi tekee. Peukalo ylös: se on turvallista. Peukalo alas: se on vaarallista. Miettikää yhdessä, mitä pitäisi tehdä.',
        b: [klopt({ n: 4, h: 440, bank: [
          { t: 'Pistorasia on rikki. En koske siihen vaan kutsun aikuisen.', ok: true }, { t: 'Lähdemme kaikki ulos. Sammutan valon.', ok: true }, { t: 'Taskulamppu ei toimi. Pyydän aikuista vaihtamaan pariston.', ok: true }, { t: 'Käteni ovat märät. Kuivaan ne, ennen kuin sytytän lampun.', ok: true }, { t: 'Leivänpaahdin savuaa. Kutsun heti aikuisen.', ok: true },
          { t: 'Avaan robotin ja leikin paristolla.', ok: false }, { t: 'Vedän johdosta, kun haluan pistokkeen irti.', ok: false }, { t: 'Panen vesilasin aivan tietokoneen viereen.', ok: false }, { t: 'Johdossa on reikä. Teippaan sen itse.', ok: false }, { t: 'Työnnän lusikan leivänpaahtimeen.', ok: false },
        ] }), teken({ h: 230 })], praat: 'Miten voisimme käyttää täällä vähemmän sähköä?' },
    ],
  });

/* ---------------------------------------------------------------- K-976 */
add({ neula: ['neula ja lanka', 'o:aiguillefil'], pumppu: ['pumppu', 'a:pump'], paristot: ['uudet paristot', 'a:batteri'] });
const RIKKI = [['o:chaussettetrou', 'neula', 'Sukassa on reikä.'], ['o:livredechire', 'teippi', 'Kirjan sivu on revennyt.'], ['o:manteaubouton', 'neula', 'Takista on irronnut nappi.'], ['o:chaisevis', 'ruuvimeisseli', 'Tuoli heiluu. Yksi ruuvi on löysällä.'], ['o:air#football.0', 'pumppu', 'Pallosta on päässyt ilmaa. Siinä ei ole reikää.'], ['o:tassecarton', 'liima', 'Mukista on irronnut korva.'], ['o:robotpile', 'paristot', 'Robotti ei liiku. Siitä on virta loppu.'], ['o:nichoircasse', 'vasara', 'Linnunpöntön katto on irronnut.']];
p('K-976', 'korjaan', 'Korjaan, en heitä pois',
  ['Millä korjaamme sen? Ympyröi yksi kuva joka riviltä.', 'Etsi sama tavara korjattuna. Vedä viiva pisteestä pisteeseen.', 'Onko se hyvä ajatus? Ympyröi peukalo. Piirrä alas, mitä teet tyhjästä laatikosta.'],
  'Lapsi miettii, millä rikkinäinen tavara korjataan, ja keksii, miten vanhaa tavaraa voi käyttää uudelleen, eikä kaikkea tarvitse ostaa.', 'Mietin, miten rikkinäisen tavaran voi korjata.',
  {
    letop: 'Neulaa, vasaraa ja liimaa lapsi käyttää yhdessä aikuisen kanssa. Paristot vaihtaa aikuinen.',
    weten: 'Monessa kunnassa on korjauspaja tai kirjasto, josta saa lainaksi työkaluja. Rikkinäinen laite viedään kierrätykseen, ei sekajätteeseen.',
    lv: [
      { zo: 'Etsikää yhdessä: onko meillä jotain rikki? Lue sitten, mitä rivin tavaralle on tapahtunut. Lapsi ympyröi sen, millä se korjataan.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 170, free: true, bank: RIKKI.map(([lead, r, say], i) => ({ say: say + ' Mitä tarvitsemme?', lead, r, g: r, x: ['neula', 'teippi', 'ruuvimeisseli', 'pumppu', 'liima', 'paristot', 'vasara', 'kastelukannu', 'lusikka', 'kampa'].filter((q) => q !== r && !(r === 'liima' && q === 'teippi') && !(r === 'teippi' && q === 'liima') && !(r === 'vasara' && /liima|ruuvi/.test(q)) && !(r === 'ruuvimeisseli' && /vasara|liima/.test(q)) && !(r === 'neula' && /teippi|liima/.test(q))).slice(i % 3, i % 3 + 4) })) })], praat: 'Kuka meillä on taitava korjaamaan?' },
      { zo: 'Vasemmalla tavara on rikki, oikealla se on korjattu. Lapsi etsii saman tavaran ja vetää viivan.',
        b: [lijn({ n: 4, h: 690, picMax: 140, paren: [{ l: ['sukka, jossa on reikä', 'o:chaussettetrou'], r: ['parsittu sukka', 'x:heel#sok'] }, { l: ['revennyt kirja', 'o:livredechire'], r: ['teipattu kirja', 'x:heel#boek'] }, { l: ['heiluva tuoli', 'o:chaisevis'], r: ['tukeva tuoli', 'x:heel#stoel'] }, { l: ['tyhjä pallo', 'o:air#football.0'], r: ['täysi pallo', 'o:air#football.1'] }, { l: ['muki, josta korva on irti', 'o:tassecarton'], r: ['liimattu muki', 'x:heel#mok'] }, { l: ['katkennut kynä', 'o:crayoncasse'], r: ['teroitettu kynä', 'x:heel#potlood'] }] })], praat: 'Kumpi on nopeampaa: korjata vai ostaa uusi? Kumpi on parempi luonnolle?' },
      { zo: 'Lue lause ja kysy: Onko se hyvä ajatus? Lapsi ympyröi peukalon. Alhaalle hän piirtää, mitä tyhjästä laatikosta voi tehdä.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Takki on jäänyt pieneksi. Annan sen serkulle.', ok: true }, { t: 'Paperin toinen puoli on tyhjä. Piirrän siihen.', ok: true }, { t: 'Olemme koonneet palapelin monta kertaa. Vaihdamme sen naapurin kanssa.', ok: true }, { t: 'Pyörän rengas on puhki. Paikkaamme sen.', ok: true }, { t: 'Teen tyhjästä laatikosta autotallin.', ok: true }, { t: 'Yksi tussi on hukassa. Heitän koko rasian pois.', ok: false }, { t: 'Housuissa on tahra. Heitän ne pois.', ok: false }, { t: 'Kirja on vähän revennyt. Revin sitä lisää.', ok: false }, { t: 'Paristo on tyhjä. Heitän koko lelun pois.', ok: false }, { t: 'Tuoli heiluu. Heitämme sen pois ja ostamme uuden.', ok: false }] }), teken({ h: 230 })], praat: 'Minkä tavaran voisimme korjata yhdessä tällä viikolla?' },
    ],
  });

/* ---------------------------------------------------------------- K-778 */
add({ kangaskassi: ['kangaskassi', 'o:sactissu'], muovikassi: ['uusi muovikassi', 'w:kasse'], talouspaperi: ['talouspaperi', 'o:essuietout'], evasrasia: ['eväsrasia', 'su/brotdose'], pikkupussi: ['uusi muovipussi', 'o:sachet'], tolkki: ['kertakäyttötölkki', 'n:chocomel'], vpullo2: ['oma vesipullo', 'su/trinkflasche'] });
p('K-778', 'luonnolle', 'Hyvä luonnolle: mitä me voimme tehdä?',
  ['Onko se hyvä luonnolle? Ympyröi peukalo.', 'Kumpi on parempi luonnolle? Ympyröi yksi kuva joka riviltä.', 'Mitä teimme tänään? Väritä päivän ympyrä. Piirrä alas, miten autamme luontoa.'],
  'Lapsi miettii, miten arjen pienet teot auttavat luontoa: hana kiinni, valo pois, roskat koriin ja matkalle jalan, kun matka on lyhyt.', 'Teen joka päivä jotain, mikä on hyvä luonnolle.',
  {
    letop: 'Luonnon tila ei ole lapsen vastuulla. Puhukaa vain teoista, joihin lapsi pystyy, ja iloitkaa siitä, mikä onnistuu.',
    weten: 'Lajittelu vaihtelee kunnittain. Katsokaa yhdessä, mitä astioita teidän pihallanne on. Metsästä kerätään roskat, mutta teräviin roskiin koskee vain aikuinen.',
    lv: [
      { zo: 'Kertokaa, mitä kuvassa tapahtuu. Kysy: Onko se hyvä luonnolle? Lapsi ympyröi peukalon ja miettii, mitä voisi tehdä toisin.',
        b: [oordeel({ n: 4, h: 690, bank: [{ p: 's:ferme-robinet#1', ok: true, say: 'Lapsi sulkee vesihanan.' }, { p: 's:eteint#5', ok: true, say: 'Kaikki lähtevät ulos. Lapsi sammuttaa valon.' }, { p: 's:deuxcotes#2', ok: true, say: 'Lapsi piirtää myös paperin toiselle puolelle.' }, { p: 'a:sorterar#4', ok: true, say: 'Lapset lajittelevat jätteitä.' }, { p: 's:jette#3', ok: true, say: 'Lapsi panee roskan roskikseen.' }, { p: 's:lumiereseule', ok: false, say: 'Huoneessa ei ole ketään. Lamppu palaa.' }, { p: 's:dechetparc#*', ok: false, say: 'Lapsi jättää tyhjän rasian maahan.' }, { p: 's:feuilleajetee#*', ok: false, say: 'Paperissa on vain yksi pieni ympyrä. Lapsi heittää sen pois.' }, { p: 's:fenetrechauffe', ok: false, say: 'Patteri on kuuma, ja ikkuna on auki koko päivän.' }, { p: 'a:kranrinner#*', ok: false, say: 'Lapsi lähtee. Vesi valuu.' }] })], praat: 'Mitä voimme tehdä täällä jo tänään?' },
      { zo: 'Lue lause ja nimetkää kaksi kuvaa. Lapsi ympyröi sen, joka on parempi luonnolle, ja kertoo, miksi.',
        b: [kies({ n: 5, k: 2, h: 690, picMax: 116, free: true, bank: [{ say: 'Otamme retkelle juotavaa. Mihin panemme sen?', r: 'vpullo2', x: ['tolkki'] }, { say: 'Kauppa on aivan lähellä. Miten menemme sinne?', r: 'pyora', x: [['auto', 'vehicles/car']] }, { say: 'Käymme kaupassa. Missä kannamme ruoat kotiin?', r: 'kangaskassi', x: ['muovikassi'] }, { say: 'Kädet ovat märät. Mihin kuivaat ne?', r: 'pyyhe', x: ['talouspaperi'] }, { say: 'Haluamme lukea uutta kirjaa. Mihin menemme?', r: ['kirjasto', 'm:bibliotek'], x: [['kauppa', 'w:affar']] }, { say: 'Otamme mukaan leipää. Mihin panemme sen?', r: 'evasrasia', x: ['pikkupussi'] }, { say: 'Limsapullo on tyhjä. Mihin viemme sen?', r: ['pullonpalautus', 'm:pantautomat'], x: [['roskis', 'around the house/trash_can']] }, { say: 'Et leiki lelulla enää. Mitä teet?', r: ['annan sen toiselle', 'o:ico-donne'], x: [['heitän sen pois', 'x:kaster']] }, { say: 'Huoneessa ei ole illalla ketään. Miten lamppu jätetään?', r: ['pois päältä', 'o:ampoule#0'], x: [['päälle', 'o:ampoule#1']] }] })], praat: 'Aina se ei onnistu, esimerkiksi kun matka on pitkä. Mitä silloin teemme?' },
      { zo: 'Valitkaa yksi teko, jonka ryhmä tekee joka päivä, esimerkiksi viiden minuutin roskaretki pihalla. Viisi ympyrää ovat maanantai, tiistai, keskiviikko, torstai ja perjantai. Lapsi värittää päivän ympyrän niiltä riveiltä, joilla onnistuitte.',
        b: [vrij((env) => { const l = [['s:jette#1', 'a:sorterar#2', 's:ferme-robinet#3'], ['s:deuxcotes#4', 's:eteint#6', 'a:sorterar#5'], ['s:ferme-robinet#2', 's:jette#5', 's:deuxcotes#0'], ['a:sorterar#7', 's:eteint#1', 's:jette#4'], ['s:eteint#3', 's:deuxcotes#5', 's:ferme-robinet#6']][(nr(env) - 1) % 5]; return { html: `<div data-vk-open="1" style="display:flex;flex-direction:column;gap:12px;width:${V}px">${l.map((q) => `<div style="display:flex;align-items:center;gap:12px;height:116px;width:${V}px">${cell(pic(q, 144, 106), 'width:156px;height:116px;padding:3px', 'data-vk-look="1"')}${[0, 1, 2, 3, 4].map((i) => cell(pic('x:weekdag#' + i, 44, 44, K.again) + K.RING(T.ink), 'flex:1 1 0;height:116px;flex-direction:column;gap:8px;padding:4px')).join('')}</div>`).join('')}</div>`, words: l }; }), teken({ h: 306 })], key: 'Kaikki vastaukset ovat oikein. Päivä voi myös jäädä väliin.', praat: 'Mikä onnistui tällä viikolla? Mitä kokeilemme ensi viikolla?' },
    ],
  });
module.exports = LIST;
