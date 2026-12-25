/**
 * _fi-world-ks-ruoka.js: the Finnish esiopetus pages of batch fi-world-ks for the unit about food (fik-ymp-ruoka). The form of an
 * entry stands in _fi-world-ks-syksy.js.
 */
'use strict';
const K = require('./_fi-world-ks-kit.js');
const { kies, tabel, klopt, hoor, orde, alle, lijn, teken, wissel, add, wOf } = K;
add(require('../../../data/sach/fi-world-ks.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ---------------------------------------------------------------- K-964 */
const MAASTA = ['porkkana', 'peruna', 'punajuuri', 'retiisi', 'lanttu', 'palsternakka'], KASVISTA = ['mansikka', 'herne', 'kurkku', 'kurpitsa', 'kaali', 'salaatti', 'parsakaali'], PUUSTA = ['omena', 'paaryna', 'luumu', 'kirsikka'];
/* the right side of level 3 is named without the plant: the name would give the answer */
add({ palsternakka: ['palsternakka', 'vegetables/parsnip'], tummaLeipa: ['tumma leipä', 'su/ruisleipa'], ruisP: ['ruis pellolla', 'su/roggen'], kauraP: ['kaura pellolla', 'su/hafer'], vehnaP: ['vehnä pellolla', 'su/weizen'], muusi: ['perunamuusi', 'o:puree'], muusiN: ['muusi', 'o:puree'], sose: ['sose', 'o:compote'], hillo: ['hillo', 'breakfast/jam'], keittoN: ['keitto', 'a:artsoppa'], puuroN: ['puuro', 'breakfast/oatmeal'], mAmpari: ['peruna', 'su/peruna-ampari'] });
p('K-964', 'sato', 'Sadonkorjuu: maasta, puusta ja pellolta',
  ['Kasvoiko se maan alla vai puussa? Väritä oikea ympyrä.', 'Maan alla, maan päällä vai puussa? Väritä oikea ympyrä.', 'Mitä sadosta tehdään? Vedä viiva pisteestä pisteeseen.'],
  'Lapsi oppii, missä sato kasvaa: maan alla, kasvimaalla, puussa tai pellolla, ja yhdistää viljan ja kasvikset valmiiseen ruokaan.', 'Tiedän, missä ruoka kasvoi ja mitä siitä tehdään.',
  {
    lv: [
      { zo: 'Näyttäkää oikea porkkana, jossa varret ovat tallella, jos saatte sellaisen. Lue kuvan nimi. Lapsi miettii, kaivetaanko se maasta vai poimitaanko se puusta, ja värittää oikean ympyrän.',
        b: [tabel({ n: 5, h: 690, headH: 130, colPx: 88, kop: [['alla', 'maan alla', 'o:sousterre'], ['puu', 'puussa', 'o:surarbre']], bak: [MAASTA, PUUSTA] })],
        praat: 'Miten porkkana nostetaan maasta? Entä miten omena saadaan puusta?' },
      { zo: 'Keskimmäinen sarake on matalille kasveille, joiden sato kasvaa maan päällä mutta ei puussa. Lue kuvan nimi. Lapsi värittää yhden ympyrän jokaiselta riviltä. Opetelkaa samalla sana sato: se on kaikki, mitä kasveista kerätään talteen.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 80, kop: [['alla', 'maan alla', 'o:sousterre'], ['kasvi', 'maan päällä', 'o:surplante'], ['puu', 'puussa', 'o:surarbre']], bak: [MAASTA.filter((x) => x !== 'palsternakka'), KASVISTA, PUUSTA] })],
        praat: 'Mitä olet itse poiminut tai nostanut maasta?' },
      { zo: 'Katsokaa ensin, mitä vasemmalla kasvaa. Pellolla kasvaa viljaa, josta jauhetaan jauhoja ja hiutaleita. Lapsi miettii, mikä ruoka siitä tehdään, ja vetää viivan.',
        b: [lijn({ n: 4, h: 690, picMax: 140, noem: true, niet: (a, b) => [['ruisP', 'vehnaP'], ['omena', 'mansikka'], ['omena', 'mAmpari']].some((q) => q.includes(a.l) && q.includes(b.l)), paren: [{ l: 'ruisP', r: 'tummaLeipa', say: 'Tämä on ruis. Mitä siitä leivotaan?' }, { l: 'kauraP', r: 'puuroN', say: 'Tämä on kaura. Mitä sen hiutaleista keitetään?' }, { l: 'vehnaP', r: 'sampyla', say: 'Tämä on vehnä. Mitä sen jauhoista leivotaan?' }, { l: 'mAmpari', r: 'muusiN', say: 'Perunat on nostettu maasta. Mitä niistä tehdään?' }, { l: 'omena', r: 'sose', say: 'Omenat on poimittu puusta. Mitä niistä keitetään?' }, { l: 'mansikka', r: 'hillo', say: 'Mansikat on poimittu. Mitä niistä keitetään talveksi?' }, { l: 'herne', r: 'keittoN', say: 'Herneet on kuivattu. Mitä niistä keitetään?' }] })],
        weten: 'Perunan syötävä osa on mukula: se kasvaa kokonaan mullassa.', praat: 'Miten ihmiset säilyttävät sadon talveksi? Kysykää, kuka on keittänyt hilloa tai pakastanut marjoja.' },
    ],
  });

/* ---------------------------------------------------------------- K-094 */
const M = { laidun: { w: 'lehmä syö ruohoa laitumella', p: 'x:koewei' }, lypsy: { w: 'lehmä lypsetään', p: 'm:melking' }, auto: { w: 'säiliöauto hakee maidon', p: 'm:melkebil' }, meijeri: { w: 'meijeri panee maidon tölkkeihin', p: 'm:meieri' }, kauppa: { w: 'maito on kaupassa', p: 'a:affar' }, kaappi: { w: 'maito viedään kotona jääkaappiin', p: 'o:fil#frigo' }, lasi: { w: 'lapsi juo lasin maitoa', p: 'x:melktafel' } };
const EIMAIDOSTA = ['omena', 'porkkana', 'kananmuna', 'ruisleipa', 'peruna', 'riisi', 'banaani', 'kurkku'];
add({ kananmuna: ['muna', 'At the Supermarket/egg~1'], kerma: ['jäätelö', 'At the Supermarket/ice_cream'] });
p('K-094', 'maito', 'Lehmästä lasiin: mistä maito tulee?',
  ['Mitä tapahtuu ensin? Kirjoita 1, 2 ja 3. Piirrä loppuun, mitä sinä juot.', 'Kirjoita 1, 2, 3 ja 4. Ympyröi kolme ruokaa, jotka on tehty maidosta.', 'Kirjoita 1, 2, 3, 4 ja 5. Piirrä alas jotain muuta, mitä maatilalta saadaan.'],
  'Lapsi seuraa maidon matkaa laitumelta lypsyn, säiliöauton ja meijerin kautta omaan lasiin ja etsii ruokia, jotka on tehty maidosta.', 'Tiedän, miten maito tulee lehmästä lasiin.',
  {
    weten: 'Lehmä alkaa antaa maitoa, kun se on saanut vasikan. Säiliöauto vie maidon meijeriin kylmänä. Meijerissä maito kuumennetaan hetkeksi, jotta se säilyy. Kaurajuoma ei tule lehmästä vaan pellolta, kaurasta.',
    lv: [
      { zo: 'Kertokaa yhdessä, mitä jokaisessa kuvassa tapahtuu. Lapsi etsii, mitä tapahtuu ensin, ja kirjoittaa ruutuihin 1, 2 ja 3. Viimeiseen ruutuun hän piirtää, mitä hän itse juo aterialla.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[M.laidun, M.lypsy, M.lasi], [M.lypsy, M.auto, M.lasi], [M.laidun, M.meijeri, M.lasi], [M.lypsy, M.kauppa, M.lasi], [M.auto, M.meijeri, M.lasi]] })], key: 'Viimeiseen ruutuun lapsi piirtää oman juomansa. Kaikki juomat käyvät.', praat: 'Kuka tekee töitä, jotta maito ehtii sinun lasiisi?' },
      { zo: 'Lapsi numeroi ensin neljä kuvaa. Nimetkää sitten alarivien ruoat. Lapsi ympyröi kolme ruokaa, jotka on tehty maidosta.',
        b: [orde({ cols: 2, h: 440, nr: true, rijen: [[M.laidun, M.lypsy, M.auto, M.lasi], [M.lypsy, M.auto, M.meijeri, M.lasi], [M.laidun, M.lypsy, M.meijeri, M.kauppa], [M.lypsy, M.meijeri, M.kauppa, M.lasi], [M.laidun, M.auto, M.meijeri, M.lasi]] }), alle({ need: 3, n: 6, cols: 3, h: 240, picMax: 100, say: 'Mitkä kolme ruokaa on tehty maidosta?', ja: ['juusto', 'jogurtti', 'voi', 'kerma'], nee: EIMAIDOSTA })], praat: 'Mitä ruokaa meillä oli tänään, jossa oli maitoa?' },
      { zo: 'Kysy: Miten maito tulee lehmästä meille? Nyt kuvia on viisi. Lapsi numeroi ne ja kertoo sitten koko matkan omin sanoin: ensin, sitten, sen jälkeen, lopuksi. Alhaalle hän piirtää, mitä muuta eläin tai pelto antaa meille ruoaksi.',
        b: [orde({ cols: 3, h: 440, rijen: [[M.laidun, M.lypsy, M.auto, M.meijeri, M.kauppa], [M.lypsy, M.auto, M.meijeri, M.kauppa, M.lasi], [M.laidun, M.lypsy, M.meijeri, M.kauppa, M.lasi], [M.laidun, M.auto, M.meijeri, M.kauppa, M.lasi], [M.lypsy, M.auto, M.meijeri, M.kauppa, M.kaappi]] }), teken({ h: 236 })], praat: 'Mitä muuta saamme maatilalta? Kuka antaa munan? Mistä tulee leipä?' },
    ],
  });

/* ---------------------------------------------------------------- K-969 */
add(Object.fromEntries([2, 3, 4, 5, 6, 7].map((n) => ['lautaset' + n, [`${['', '', 'kaksi', 'kolme', 'neljä', 'viisi', 'kuusi', 'seitsemän'][n]} lautasta`, `x:borden#${n}`]])));
const KAYTAN = [['lusikka', 'Syöt keittoa. Millä syöt sitä?', 'x:suppe', ['haarukka', 'sakset', 'viivain', 'kaulin']], ['veitsi', 'Levität voita leivälle. Mitä käytät?', 'x:smor', ['viivain', 'sakset', 'vispila', 'vasara']], ['lasi', 'Juot vettä. Mihin kaadat sen?', 'o:robinet', ['lautanen', 'haarukka', 'kattila', 'ampari']], ['saippua', 'Peset kädet ennen ruokaa. Mitä käytät?', 'o:rg-mains', ['hammastahna', 'lautanen', 'liima', 'kampa']], ['kulho', 'Syöt jogurttia ja marjoja. Mistä syöt?', 'breakfast/yoghurt', ['ampari', 'sakset', 'viivain', 'kattila']], ['haarukka', 'Syöt spagettia. Millä syöt sitä?', 'su/spaghetti', ['vispila', 'pensseli', 'kampa', 'kaulin']], ['reppu', 'Lähdette retkelle ja otat eväät mukaan. Mihin panet ne?', 'classroom/lunchbox', ['kattila', 'lautanen', 'kastelukannu']], ['pyyhe', 'Kädet ovat märät pesun jälkeen. Mihin kuivaat ne?', 'x:vask#4', ['tyyny', 'pipo', 'paperi1']], ['kauha', 'Otat itse keittoa kattilasta. Mitä käytät?', 'kitchen tools/pot', ['haarukka', 'lapio', 'veitsi']], ['harja', 'Murusia putosi lattialle. Mitä käytät?', 'breakfast/toast', ['kampa', 'hammasharja', 'vispila']]];
add({ kauha: ['kauha', 'kitchen tools/ladle'], paperi1: ['kirja', 'classroom/book~1'] });
p('K-969', 'kattaus', 'Katan pöydän ja syömme yhdessä',
  ['Mitä panemme pöytään syömistä varten? Ympyröi viisi kuvaa.', 'Mitä tarvitset? Ympyröi yksi kuva joka riviltä.', 'Montako lautasta tarvitaan? Ympyröi oikea pino. Piirrä alas oma paikkasi pöydässä.'],
  'Lapsi auttaa ruokahetkessä: hän pesee kädet, kattaa pöydän, valitsee oikean välineen ja laskee, että jokainen saa oman lautasen.', 'Katan pöydän niin, että jokaisella on oma paikka.',
  {
    letop: 'Kädet pestään juuri ennen ruokaa. Tarkistakaa ryhmän ruoka-allergiat, ennen kuin leivotte tai voitelette leipiä yhdessä.',
    weten: 'Tavallinen kattaus: haarukka lautasen vasemmalle puolelle, veitsi oikealle ja lasi oikealle ylös. Jossakin kodissa syödään puikoilla tai käsin, ja sekin on hyvä tapa. Sanomme ”Ole hyvä” ja ”Kiitos ruoasta”.',
    lv: [
      { zo: 'Kattakaa ensin oikea pöytä tai kotileikin pöytä: haarukka vasemmalle, veitsi oikealle. Nimetkää sitten kuvat. Lapsi ympyröi viisi kuvaa: kaiken, mitä panemme pöytään, jotta voimme syödä ja juoda.',
        b: [alle({ need: 5, n: 9, cols: 3, h: 690, picMax: 150, say: 'Mitkä viisi tavaraa panemme pöytään syömistä varten?', ja: ['lautanen', 'haarukka', 'lusikka', 'muki', 'lasi', 'kulho', 'veitsi'], nee: ['vasara', 'sakset', 'lapio', 'harja', 'hammasharja', 'taskulamppu', 'liima', 'kampa', 'pihdit'] })], praat: 'Missä haluat auttaa, kun syömme yhdessä?' },
      { zo: 'Lue rivin lauseet. Lapsi ympyröi sen, mitä hän tarvitsee, ja näyttää kädellä, miten sitä käytetään.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 150, free: true, bank: KAYTAN.map(([r, say, lead, x]) => ({ say, lead, r, x })) })], praat: 'Mitä ruokaa voi syödä käsin? Mitä puikoilla?' },
      { zo: 'Lapsi laskee lapset pöydän ympäriltä ja etsii pinon, jossa on yhtä monta lautasta. Alhaalle hän piirtää oman paikkansa: lautasen, haarukan vasemmalle, veitsen oikealle ja lasin.',
        b: [kies({ n: 3, h: 480, picMax: 130, leadW: 190, free: true, namen: false, bank: [3, 4, 5, 6].map((n) => ({ say: 'Montako lautasta tarvitaan, kun jokainen saa yhden?', lead: `s:assis-${n}`, r: 'lautaset' + n, x: [n - 1, n + 1, n === 3 ? 5 : n - 2, n === 6 ? 4 : n + 2 > 7 ? 3 : n + 2].filter((q, i, a) => q > 1 && q < 8 && q !== n && a.indexOf(q) === i).map((q) => 'lautaset' + q) })) }), teken({ h: 190 })], praat: 'Pöytään tulee vielä yksi lapsi. Montako lautasta tarvitaan silloin?' },
    ],
  });

/* ---------------------------------------------------------------- K-802 */
add({ pahkinaR: ['pähkinät', 'su/notter'], mapahkina: ['maapähkinälevite', 'At the Supermarket/peanut_butter'], munakas: ['munakas', 'o:omelette'], kokkeli: ['munakokkeli', 'm:eggerore'], letut: ['letut', 'su/lettu'], lohipala: ['lohi', 'x:laksestykke'], kalapuikot: ['kalapuikot', 'x:fiskepinner'], kalakeitto: ['kalakeitto', 'x:fiskesuppe'], herneP: ['herneet', 'At the Supermarket/peas~1'] });
p('K-802', 'ruokaallergia', 'Ruoka-allergia: pidän kaverista huolta',
  ['Missä on maitoa? Ympyröi neljä kuvaa.', 'Mitä tämä lapsi ei voi syödä? Ympyröi se.', 'Kuuntele. Toimivatko lapset oikein? Ympyröi peukalo.'],
  'Lapsi ymmärtää, että tavallinen ruoka voi tehdä jonkun sairaaksi, löytää ruoan, jota kaveri ei voi syödä, ja tietää, miten toimitaan.', 'Tiedän, miten pidän huolta kaverista, jolla on allergia.',
  {
    letop: 'Puhukaa allergiasta osoittamatta ketään ryhmän lasta. Eväitä ei vaihdeta. Jos lapsi saa vakavia oireita, antakaa lääke lapsen hoito-ohjeen mukaan ja soittakaa 112.',
    weten: 'Lapsilla oireita aiheuttavat eniten kananmuna, maito ja vehnä, myös pähkinät ja kala. Keliakiassa lapsi ei voi syödä vehnää, ruista eikä ohraa. Noudattakaa lapsen omaa ohjetta: kaikki syövät yhdessä.',
    lv: [
      { zo: 'Kerro: Joku lapsi tulee kipeäksi maidosta. Silloin täytyy tietää, mihin ruokiin maitoa on käytetty. Nimetkää kuvat. Lapsi ympyröi neljä ruokaa tai juomaa, joissa on maitoa.',
        b: [alle({ need: 4, n: 9, cols: 3, h: 690, picMax: 150, say: 'Missä neljässä kuvassa on maitoa tai maidosta tehtyä ruokaa?', ja: ['maito', 'juusto', 'jogurtti', 'voi', 'kerma'], nee: ['omena', 'porkkana', 'banaani', 'peruna', 'mansikka', 'luumu', 'kurkku', 'appelsiini', 'muna', 'paaryna'] })], praat: 'Mitä voimme tarjota synttäreillä niin, että kaikki voivat syödä samaa?' },
      { zo: 'Lue, mistä lapsi saa oireita, ja nimetkää kuvat. Yksi rivin kolmesta ruoasta on tehty juuri siitä. Lapsi ympyröi sen.',
        b: [kies({ n: 4, h: 664, picMax: 132, leadW: 130, bank: [
          { say: 'Eetu tulee kipeäksi maidosta. Mitä hän ei voi syödä?', lead: 'x:barn#0', r: 'juusto', x: ['omena', 'riisi', 'porkkana'] }, { say: 'Eetu tulee kipeäksi maidosta. Mitä hän ei voi syödä?', lead: 'x:barn#0', r: 'jogurtti', x: ['banaani', 'peruna', 'appelsiini'] },
          { say: 'Amina tulee kipeäksi kananmunasta. Mitä hän ei voi syödä?', lead: 'x:barn#3', r: 'munakas', x: ['kurkku', 'paaryna', 'riisi'] }, { say: 'Amina tulee kipeäksi kananmunasta. Mitä hän ei voi syödä?', lead: 'x:barn#3', r: 'letut', x: ['rypaleet', 'parsakaali', 'banaani'] },
          { say: 'Helmi tulee kipeäksi kalasta. Mitä hän ei voi syödä?', lead: 'x:barn#4', r: 'kalapuikot', x: ['porkkana', 'herne', 'luumu'] }, { say: 'Helmi tulee kipeäksi kalasta. Mitä hän ei voi syödä?', lead: 'x:barn#4', r: 'kalakeitto', x: ['omena', 'peruna', 'tomaatti'] },
          { say: 'Karim tulee kipeäksi pähkinöistä. Mitä hän ei voi syödä?', lead: 'x:barn#5', r: 'pahkinaR', x: ['mansikka', 'appelsiini', 'tomaatti'] }, { say: 'Karim tulee kipeäksi maapähkinöistä. Mitä hän ei voi panna leivälle?', lead: 'x:barn#5', r: 'mapahkina', x: ['kurkku', 'juusto', 'tomaatti'] },
        ] })], praat: 'Miten lapsi voi sanoa, että jokin ruoka ei sovi hänelle?' },
      { zo: 'Lue, mitä lapset tekevät. Peukalo ylös: he toimivat oikein. Peukalo alas: jotain pitäisi tehdä toisin. Lapsi ympyröi peukalon ja kertoo, mitä hän itse tekisi.',
        b: [klopt({ n: 5, h: 690, bank: [
          { t: 'Amina ei voi syödä munaa. Hän kysyy aikuiselta, ennen kuin maistaa kakkua.', ok: true }, { t: 'Pesemme kädet, kun olemme syöneet pähkinöitä.', ok: true }, { t: 'Mia ei voi juoda maitoa. Hän saa oman kakkupalan ja istuu samassa pöydässä.', ok: true }, { t: 'Kaverin suuta kutittaa ruoan jälkeen. Haet heti aikuisen.', ok: true }, { t: 'Kysymme perheiltä, mitä jokainen voi syödä, ennen kuin keitämme keittoa.', ok: true }, { t: 'Aada sanoo: Ei vaihdeta eväitä, niin kukaan ei tule kipeäksi.', ok: true },
          { t: 'Onni vaihtaa leipää lapsen kanssa, joka ei voi syödä juustoa.', ok: false, key: 'eväitä ei vaihdeta' }, { t: 'Pähkinää on vain pieni muru, joten sitä ei tarvitse sanoa.', ok: false, key: 'pienikin määrä voi tehdä kipeäksi' }, { t: 'Käytämme samaa lusikkaa pähkinälevitteessä ja hillossa.', ok: false, key: 'silloin hilloon jää pähkinää' }, { t: 'Kaveri sanoo, ettei hän voi syödä kalaa. Pyydät häntä silti maistamaan.', ok: false, key: 'uskomme, mitä kaveri sanoo' }, { t: 'Leevin vatsa tulee kipeäksi ruoan jälkeen. Hän ei kerro siitä kenellekään.', ok: false, key: 'aikuiselle kerrotaan heti' }, { t: 'Helmi ottaa kaverin lautaselta palan kysymättä, sopiiko se hänelle.', ok: false, key: 'kysyn ensin aikuiselta' }, { t: 'Lapset nauravat kaverille, jolla on eri ruoka.', ok: false, key: 'jokaisella saa olla oma ruoka' },
        ] })], praat: 'Mitä sanot kaverille, joka ei voi syödä samaa ruokaa kuin sinä?' },
    ],
  });

/* ---------------------------------------------------------------- K-987 */
const S = { pesu: { w: 'pesemme kädet', p: 'x:vask#3' }, seko: { w: 'sekoitamme ainekset kulhossa', p: 'w:smet' }, vaiv: { w: 'vaivaamme taikinan käsin', p: 'su/teig-kneten' }, uuni: { w: 'aikuinen paistaa sämpylät uunissa', p: 'k:uunisampylat' }, syon: { w: 'syömme lämpimiä sämpylöitä', p: 'k:syosampyla' } };
add({ oljy: ['öljy', 'At the Supermarket/oil'], patakinnas: ['patakinnas', 'kitchen tools/oven_mitt'], esiliina: ['esiliina', 'accessories/apron'], kellok: ['munakello', 'o:sablier~1'], siemenet: ['siemenet', 'o:graines-arbre'], dlmitta: ['mitta', 'kitchen tools/measuring_cup'], pelti: ['pelti', 'k:sampylapelti'], jaatelo2: ['jäätelö', 'At the Supermarket/ice_cream~1'] });
/* the ladder of copies (also used by the theme year of the 3 to 5 year olds): on every level the first copy bakes gingerbread (Christmas), the second Shrove buns, the third May Day doughnuts, the fourth rolls, the fifth barley flatbread */
const leipo = (l) => (v) => l[(v - 1) % 5];
const PI = { 1: { w: 'kaulimme taikinan', p: 'k:pipari1' }, 2: { w: 'otamme piparit muotilla', p: 'k:pipari2' }, 3: { w: 'panemme piparit pellille', p: 'k:pipari3' }, 4: { w: 'aikuinen paistaa piparit uunissa', p: 'k:pipari4' }, 5: { w: 'koristelemme jäähtyneet piparit', p: 'k:pipari5' } };
const LP = { 1: { w: 'pulla on paistettu ja jäähtynyt', p: 'k:laskiais1' }, 2: { w: 'aikuinen leikkaa pullasta hatun', p: 'k:laskiais2' }, 3: { w: 'panemme pullaan hilloa', p: 'k:laskiais3' }, 4: { w: 'panemme hillon päälle kermavaahtoa', p: 'k:laskiais4' }, 5: { w: 'panemme hatun päälle', p: 'k:laskiais5' } };
const MU = { rengas: { w: 'teemme taikinasta renkaita', p: 'k:munkkirenkaat' }, oljy: { w: 'aikuinen paistaa munkit kuumassa öljyssä', p: 'k:munkkipaisto' }, valmis: { w: 'munkki on valmis, ja päällä on sokeria', p: 'su/vappumunkki' } };
const RI = { ohut: { w: 'painelemme taikinan ohueksi', p: 'k:rieskalevyt' }, uuni: { w: 'aikuinen paistaa rieskan uunissa', p: 'k:uunirieska' }, syon: { w: 'panemme lämpimän rieskan päälle voita', p: 'k:rieskavoi' } };
add({ kaneli: ['kaneli', 'su/kanelitanko'], muotti: ['piparimuotti', 'kitchen tools/cookie_cutter'], uunipelti: ['uunipelti', 'k:uunipelti'] });
const AINE = [['pipareihin', ['jauho', 'voi', 'sokeri', 'kaneli']], ['laskiaispulliin', ['jauho', 'maito', 'voi', 'hillo']], ['munkkeihin', ['jauho', 'maito', 'muna', 'sokeri']], ['sämpylöihin', ['jauho', 'vesilasi', 'suola', 'oljy']], ['rieskaan', ['jauho', 'vesilasi', 'suola', 'maito']]];
const VALINE = [['leivomme pipareita', ['kaulin', 'muotti', 'uunipelti', 'patakinnas', 'esiliina']], ['täytämme pullat', ['kulho', 'vispila', 'lusikka', 'esiliina']], ['teemme munkkeja', ['kulho', 'dlmitta', 'kattila', 'esiliina']], ['leivomme sämpylöitä', ['kulho', 'patakinnas', 'esiliina', 'dlmitta', 'pelti']], ['leivomme rieskaa', ['kulho', 'dlmitta', 'uunipelti', 'patakinnas', 'esiliina']]];
p('K-987', 'leivomme', 'Leivomme yhdessä',
  ['Mitä teemme ensin? Kirjoita 1, 2 ja 3. Piirrä loppuun oma leipomuksesi.', 'Kirjoita 1, 2, 3 ja 4. Ympyröi kolme ainesta, joita tarvitsemme.', 'Kirjoita 1, 2, 3, 4 ja 5. Ympyröi neljä välinettä, joita käytämme.'],
  'Lapsi leipoo aikuisen kanssa, kertoo työvaiheet oikeassa järjestyksessä ja tietää, mitä aineksia ja välineitä leipoja tarvitsee.', 'Leivon aikuisen kanssa ja tiedän, mitä teemme ensin.',
  {
    letop: leipo([
      'Uuni ja kuuma pelti ovat aikuisen töitä. Tarkistakaa ennen leipomista ryhmän allergiat: pipareissa on vehnää ja voita, usein myös munaa.',
      'Aikuinen leikkaa pullat ja hoitaa uunin. Tarkistakaa ryhmän allergiat: laskiaispullassa on vehnää ja maitoa, ja mantelimassassa on mantelia.',
      'Kuuma öljy on vain aikuisen työtä. Lapset ovat poissa lieden luota, kun munkit paistuvat, eikä öljyä jätetä hetkeksikään yksin. Palavaan öljyyn ei koskaan kaadeta vettä: tuli tukahdutetaan kuivalla kannella. Munkeissa on vehnää, maitoa ja munaa.',
      'Uuni ja kuuma pelti ovat aikuisen töitä. Tarkistakaa ennen leipomista ryhmän allergiat: tavallisissa sämpylöissä on vehnää.',
      'Uuni ja kuuma pelti ovat aikuisen töitä. Tarkistakaa ennen leipomista ryhmän allergiat: ohrassa on gluteenia, ja voissa on maitoa.',
    ]),
    weten: leipo([
      'Pipareita leivotaan jouluksi. Tehkää taikina edellisenä päivänä, sillä se lepää yön yli jääkaapissa. Kylmä taikina on helppo kaulia. Ohuet piparit paistetaan 200 asteessa noin 6–8 minuuttia, ja ne koristellaan vasta, kun ne ovat jäähtyneet.',
      'Laskiaispullia syödään laskiaisena, helmi- tai maaliskuussa. Välissä on hilloa tai mantelimassaa ja päällä kermavaahtoa. Pullataikinassa on hiivaa, ja se kohoaa ennen paistamista. Täyttäkää pullat vasta, kun ne ovat jäähtyneet: lämpimässä pullassa kermavaahto sulaa.',
      'Munkkeja ja simaa tarjotaan vappuna, toukokuun 1. päivänä. Munkkitaikinassa on hiivaa. Renkaat kohoavat liinan alla, ennen kuin aikuinen paistaa ne 170–180-asteisessa öljyssä. Valmis munkki kieritetään sokerissa.',
      'Perusohje: 5 dl lämmintä vettä (42 °C), 1 pussi kuivahiivaa (sekoitetaan ensin jauhoihin), 2 tl suolaa, 1/2 dl öljyä ja noin 12 dl vehnä- ja kaurajauhoja. Taikina kohoaa liinan alla noin 30 minuuttia. Sämpylät paistetaan 225 asteessa 12–15 minuuttia. Hiiva tekee taikinaan pieniä kuplia, ja siksi taikina kohoaa.',
      'Rieska on ohut leipä, jota leivotaan ohrajauhoista. Siinä ei ole hiivaa, joten taikinan ei tarvitse kohota. Taikinaan tulee vettä tai maitoa, jauhoja ja vähän suolaa. Rieskat pistellään haarukalla ja paistetaan hyvin kuumassa uunissa, 250 asteessa, kunnes pinnassa on ruskeita täpliä.',
    ]),
    lv: [
      { zo: leipo([
        'Leipokaa ensin oikeasti: lapset kaulivat taikinan ja ottavat piparit muotilla, aikuinen hoitaa uunin. Kertokaa sitten kuvista, mitä tehtiin ensin. Lapsi kirjoittaa 1, 2 ja 3 ja piirtää viimeiseen ruutuun oman piparinsa.',
        'Täyttäkää ensin oikeita pullia: aikuinen leikkaa hatut, lapset panevat väliin hilloa ja kermavaahtoa. Kertokaa sitten kuvista, mitä tehtiin ensin. Lapsi kirjoittaa 1, 2 ja 3 ja piirtää viimeiseen ruutuun oman pullansa.',
        'Muotoilkaa ensin oikeaa taikinaa: jokainen lapsi tekee renkaan. Aikuinen paistaa munkit yksin. Kertokaa sitten kuvista, mitä tehtiin ensin. Lapsi kirjoittaa 1, 2 ja 3 ja piirtää viimeiseen ruutuun oman munkkinsa.',
        'Leipokaa ensin oikeasti: jokainen lapsi mittaa, sekoittaa ja pyörittää oman sämpylän. Kertokaa sitten kuvista, mitä tehtiin ensin. Lapsi kirjoittaa 1, 2 ja 3 ja piirtää viimeiseen ruutuun oman sämpylänsä.',
        'Leipokaa ensin oikeasti: lapset sekoittavat taikinan ja painelevat sen ohueksi pellille, aikuinen hoitaa uunin. Kertokaa sitten kuvista, mitä tehtiin ensin. Lapsi kirjoittaa 1, 2 ja 3 ja piirtää viimeiseen ruutuun oman rieskansa.',
      ]),
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[PI[1], PI[2], PI[4]], [LP[1], LP[4], LP[5]], [MU.rengas, MU.oljy, MU.valmis], [S.vaiv, S.uuni, S.syon], [S.seko, RI.uuni, RI.syon]] })], key: 'Viimeiseen ruutuun lapsi piirtää oman leipomuksensa.',
        praat: leipo(['Miltä taikina tuoksui? Minkä muotoisia pipareita teit?', 'Mitä kermavaahdolle käy, jos pulla on vielä lämmin?', 'Miltä taikina tuntui? Miksi vain aikuinen paistaa munkit?', 'Miltä taikina tuntui? Entä miltä keittiössä tuoksui?', 'Miltä taikina tuntui käsissä? Miltä lämmin rieska maistuu?']) },
      { zo: leipo(['pipareihin', 'laskiaispulliin', 'munkkeihin', 'sämpylöihin', 'rieskaan'].map((w) => `Lapsi numeroi ensin neljä kuvaa. Nimetkää sitten alarivien kuvat. Lapsi ympyröi kolme ainesta, joita tarvitaan ${w}.`)),
        b: [orde({ cols: 2, h: 440, nr: true, rijen: [[PI[1], PI[2], PI[4], PI[5]], [LP[1], LP[3], LP[4], LP[5]], [S.seko, MU.rengas, MU.oljy, MU.valmis], [S.pesu, S.seko, S.vaiv, S.uuni], [S.seko, RI.ohut, RI.uuni, RI.syon]] }), wissel(...AINE.map(([w, ja]) => alle({ need: 3, n: 6, cols: 3, h: 240, picMax: 100, say: `Mitä kolmea ainesta tarvitsemme ${w}?`, ja, nee: ['kurkku', 'kalapuikot', 'salaatti', 'tomaatti', 'parsakaali', 'jaatelo2'] })))],
        praat: leipo(['Mitä muita mausteita tunnette kuin kanelin? Haistelkaa niitä.', 'Kumpaa haluat pullaasi: hilloa vai mantelimassaa?', 'Mitä muuta meillä syödään vappuna?', 'Mitä muuta sämpylään voisi panna: siemeniä, porkkanaraastetta, kaurahiutaleita?', 'Rieskassa ei ole hiivaa. Miksi se on litteä ja sämpylä pyöreä?']) },
      { zo: leipo(['leipoja käyttää', 'tarvitaan pullien täyttämiseen', 'munkkien tekijä käyttää. Kattila on aikuisen väline', 'leipoja käyttää', 'leipoja käyttää'].map((w) => `Nyt kuvia on viisi. Lapsi numeroi ne ja kertoo koko työn omin sanoin. Alhaalta hän ympyröi neljä välinettä, joita ${w}.`)),
        b: [orde({ cols: 3, h: 440, nr: true, rijen: [[PI[1], PI[2], PI[3], PI[4], PI[5]], [LP[1], LP[2], LP[3], LP[4], LP[5]], [S.pesu, S.seko, MU.rengas, MU.oljy, MU.valmis], [S.pesu, S.seko, S.vaiv, S.uuni, S.syon], [S.pesu, S.seko, RI.ohut, RI.uuni, RI.syon]] }), wissel(...VALINE.map(([w, ja]) => alle({ need: 4, n: 8, cols: 4, h: 230, picMax: 96, say: `Mitä neljää välinettä käytämme, kun ${w}?`, ja, nee: ['vasara', 'sakset', 'kastelukannu', 'lapio', 'taskulamppu', 'kampa', 'pihdit'] })))],
        praat: leipo(['Mitä piparille tapahtuisi, jos se olisi uunissa liian kauan?', 'Mitä tapahtuisi, jos panisimme hatun päälle ennen kermavaahtoa?', 'Mitä taikinalle tapahtuu liinan alla, kun se kohoaa?', 'Mitä tapahtuisi, jos unohtaisimme hiivan? Mitä, jos unohtaisimme suolan?', 'Mitä muuta kuin voita panisit lämpimän rieskan päälle?']) },
    ],
  });

/* ---------------------------------------------------------------- K-801 */
add({ vpullo: ['vesipullo', 'su/trinkflasche~1'], hana: ['vesihana', 'o:robinet~1'], kannu: ['vesikannu', 'kitchen tools/pitcher'] });
const JANO = ['vesilasi', 'vpullo', 'hana', 'kannu'], NALKA = ['puuro', 'ruisleipa', 'voileipa', 'peruna', 'banaani', 'juusto', 'porkkana', 'muusi'];
const vesi = (l) => l.map((t) => ({ t, say: `Tässä on ${{ vesilasi: 'lasi vettä', vpullo: 'vesipullo', hana: 'vesihana', kannu: 'kannu vettä' }[t]}.`, key: 'janoon' })), ruoka = (l) => l.map((t) => ({ t, say: `Tässä on ${wOf(t)}.`, key: 'nälkään' }));
p('K-801', 'vatsa', 'Juon vettä ja kuuntelen vatsaani',
  ['Auttaako se janoon vai nälkään? Väritä oikea ympyrä.', 'Kuuntele. Onko se hyvä tapa? Ympyröi peukalo.', 'Kuuntele kysymys. Ympyröi oikea numero. Piirrä alas sinulle sopiva annos.'],
  'Lapsi erottaa janon ja nälän, juo janoon vettä ja opettelee ottamaan itse ruokaa sen verran, kuin hänen vatsansa jaksaa.', 'Juon janoon vettä ja kuuntelen, milloin vatsani on täynnä.',
  {
    letop: 'Ketään ei pakoteta maistamaan eikä syömään lautasta tyhjäksi, eikä annoksia verrata. Ruokaa ei jaeta hyviin ja huonoihin. Jos lapsi syö pitkään hyvin vähän tai hyvin paljon, puhukaa siitä hänen perheensä kanssa.',
    weten: 'Vesi on paras janojuoma. Suomen lapset saavat ottaa ruokansa itse, ja lisää saa hakea. Juokaa enemmän, kun on helle tai kun liikutte paljon.',
    lv: [
      { zo: 'Kokeilkaa ensin kehossa: Missä nälkä tuntuu? Missä jano tuntuu? Lue rivin lause. Lapsi miettii, kumpaan se auttaa, ja värittää yhden ympyrän.',
        b: [tabel({ n: 5, h: 690, headH: 140, colPx: 110, leadW: 160, kop: [['jano', 'janoon', 'a:torstig'], ['nalka', 'nälkään', 'a:hungrig']], bak: [vesi(JANO), ruoka(NALKA)] })], praat: 'Mistä huomaat, että sinulla on jano?' },
      { zo: 'Lue lause. Peukalo ylös: se on hyvä tapa. Peukalo alas: jotain voi tehdä toisin. Lapsi ympyröi peukalon ja kertoo, miksi.',
        b: [klopt({ n: 5, h: 690, bank: [
          { t: 'Aino juo vettä, kun hän on juossut pihalla.', ok: true }, { t: 'Eetu ottaa ensin vähän keittoa. Hän hakee lisää, koska on vielä nälkäinen.', ok: true }, { t: 'Sofian vatsa on täynnä. Hän sanoo: Kiitos, en jaksa enempää.', ok: true }, { t: 'Leevi syö rauhassa ja ehtii maistaa ruokaa.', ok: true }, { t: 'Amira ottaa vesipullon mukaan retkelle.', ok: true }, { t: 'Oliver maistaa uutta ruokaa ensin pienen palan.', ok: true }, { t: 'Helteellä juomme vettä monta kertaa päivässä.', ok: true },
          { t: 'Väinö ottaa lautasen aivan täyteen, vaikka ei ole nälkäinen.', ok: false, key: 'otan vähän ja haen lisää' }, { t: 'Ilonalla on kova jano. Hän ei kerro siitä kenellekään.', ok: false, key: 'pyydän vettä' }, { t: 'Onni syö niin nopeasti, että vatsaan sattuu.', ok: false, key: 'syön rauhassa' }, { t: 'Venla juo janoonsa vain limonadia, joka päivä.', ok: false, key: 'janoon juodaan vettä' }, { t: 'Lapset pakottavat kaverin syömään kaiken.', ok: false, key: 'jokainen kuuntelee omaa vatsaansa' }, { t: 'Samirilla on nälkä. Hän ei pyydä ruokaa, vaikka sitä on tarjolla.', ok: false, key: 'pyydän ruokaa' },
        ] })], praat: 'Miltä vatsassa tuntuu, kun se on sopivasti täynnä?' },
      { zo: 'Lue kysymys ja kolme vastausta. Nosta yksi sormi jokaiselle vastaukselle. Lapsi ympyröi numeron. Alhaalle hän piirtää lautasen ja siihen ruokaa sen verran, kuin hän uskoo jaksavansa.',
        b: [hoor({ n: 4, h: 500, bank: [
          { v: 'Olet juossut, ja sinulla on jano. Mitä juot?', r: 'vettä', x: ['suolavettä', 'hilloa'] }, { v: 'Otat ruokaa ensimmäisen kerran. Miten paljon otat?', r: 'sen verran, kuin uskon jaksavani', x: ['niin paljon, että ruokaa putoaa lautaselta', 'aina yhtä paljon kuin kaveri'] },
          { v: 'Söit kaiken ja olet vielä nälkäinen. Mitä teet?', r: 'pyydän lisää', x: ['otan ruokaa kaverin lautaselta', 'odotan huomiseen'] }, { v: 'Vatsasi on täynnä. Mitä teet?', r: 'sanon: Kiitos, en jaksa enempää', x: ['syön silti kaiken, vaikka vatsaan sattuu', 'piilotan ruoan tuolin alle'] },
          { v: 'Vatsasi kurnii. Mitä se kertoo?', r: 'minulla on nälkä', x: ['minulla on kuuma', 'minulla on kiire'] }, { v: 'Milloin tarvitset enemmän vettä kuin muulloin?', r: 'helteellä', x: ['kun luen kirjaa', 'kun nukun päiväunet'] },
          { v: 'Pöydässä on ruokaa, jota et tunne. Mitä voit tehdä?', r: 'maistan ensin aivan pienen palan', x: ['heitän ruoan roskiin', 'sanon, että ruoka on pahaa'] }, { v: 'Suu tuntuu kuivalta. Mitä se kertoo?', r: 'minulla on jano', x: ['minulla on nälkä', 'minua väsyttää'] },
          { v: 'Miksi syömme rauhassa?', r: 'silloin huomaan, milloin vatsa on täynnä', x: ['silloin saan syödä sormilla', 'silloin ehdin syödä muidenkin ruoat'] }, { v: 'Mitä otat mukaan pitkälle retkelle?', r: 'vesipullon ja evästä', x: ['vain karkkia', 'en mitään, juoksen kotiin syömään'] },
        ] }), teken({ h: 170 })], praat: 'Mitä ruokaa haluaisit maistaa uudelleen?' },
    ],
  });
module.exports = LIST;
