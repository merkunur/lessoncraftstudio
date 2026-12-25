/**
 * _fi-world-ks-tutkijat.js: the Finnish esiopetus pages of batch fi-world-ks for the unit of the small researchers (fik-ymp-tutkijat).
 * The form of an entry stands in _fi-world-ks-syksy.js.
 */
'use strict';
const K = require('./_fi-world-ks-kit.js');
const { SV, T, V, cell, num, pic, kies, tabel, oordeel, hoor, orde, alle, lijn, proef, teken, vrij, add, wOf } = K;
add(require('../../../data/sach/fi-world-ks.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });
const nr = (env) => SV.noOf(env.ctx);

/* ---------------------------------------------------------------- K-896 */
add({ vaaka: ['vaaka', 'kitchen tools/kitchen_scale'], dlmitta: ['mitta', 'kitchen tools/measuring_cup'] });
const VA = ['suurennuslasi', 'vaaka', 'viivain', 'dlmitta'];
const TUTKI = [['suurennuslasi', 'Katsomme läheltä leppäkertun pilkkuja.', 'su/nyckelpiga-ovan'], ['suurennuslasi', 'Katsomme läheltä lehden pieniä suonia.', 'o:dore#bouleau'], ['suurennuslasi', 'Katsomme, millaiset jalat muurahaisella on.', 'su/myra-ovan'], ['suurennuslasi', 'Katsomme, asuuko sammalessa jotain pientä.', 'su/mossa'], ['vaaka', 'Otamme selvää, miten painava kivi on.', 'o:caillou'], ['vaaka', 'Otamme selvää, miten painava peruna on.', 'vegetables/potato'], ['vaaka', 'Otamme selvää, kumpi painaa enemmän: omena vai appelsiini.', 'fruits/apple'], ['viivain', 'Otamme selvää, miten pitkä keppi on.', 'o:baton'], ['viivain', 'Otamme selvää, miten pitkä kastemato on.', 'su/daggmask'], ['viivain', 'Otamme selvää, miten pitkä käpy on.', 'su/grankotte'], ['dlmitta', 'Otamme selvää, montako desilitraa hiekkaa ämpäriin mahtuu.', 'toys/bucket'], ['dlmitta', 'Taikinaan tarvitaan kaksi desilitraa maitoa.', 'su/mjolkpaket-ensam'], ['dlmitta', 'Otamme selvää, montako desilitraa multaa ruukkuun mahtuu.', 'o:pot']];
/** level 2, below: from the result back to the instrument */
const TULOS = [['vaaka', 'Tutkija sanoo: Se painaa kaksi kiloa.'], ['viivain', 'Tutkija sanoo: Se on kymmenen senttiä pitkä.'], ['dlmitta', 'Tutkija sanoo: Vettä on viisi desilitraa.'], ['suurennuslasi', 'Tutkija sanoo: Näin, että kärpäsen jaloissa on karvoja.']];
p('K-896', 'valineet', 'Suurennuslasi, vaaka ja viivain',
  ['Mitä välinettä tutkija tarvitsee? Ympyröi yksi kuva joka riviltä.', 'Millä otamme siitä selvää? Väritä ympyrä. Ympyröi alhaalta, mitä tutkija käytti.', 'Kuuntele tutkijan kysymys. Ympyröi oikea väline. Piirrä alas, mitä haluat tutkia.'],
  'Lapsi käyttää suurennuslasia, vaakaa, viivainta ja mittaa, kertoo, mihin kutakin tarvitaan, ja valitsee välineen kysymykseen.', 'Valitsen oikean välineen, kun tutkin jotakin.',
  {
    letop: 'Suurennuslasilla ei katsota aurinkoon, eikä sitä jätetä aurinkoiselle ikkunalle.',
    weten: 'Jokaisella välineellä on oma tehtävänsä: suurennuslasi näyttää pienen isona, vaaka kertoo painon, viivain pituuden ja desilitran mitta sen, miten paljon jotakin on.',
    lv: [
      { zo: 'Ottakaa oikeat välineet esiin ja kokeilkaa jokaista. Lue sitten, mitä tutkijat tekevät. Lapsi ympyröi välineen, jota siihen tarvitaan.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 160, free: true, bank: TUTKI.map(([r, say, lead]) => ({ g: r, say, lead, r, x: VA.filter((q) => q !== r) })) })], praat: 'Mitä näistä olet käyttänyt? Mihin?' },
      { zo: 'Sarakkeet ovat: suurennuslasi, vaaka, viivain ja mitta. Lue rivin lause. Lapsi värittää yhden ympyrän. Alhaalla on uusi tehtävä: tutkija kertoo tuloksen, ja lapsi päättelee, mitä välinettä hän käytti.',
        b: [tabel({ n: 4, h: 470, headH: 112, colPx: 78, leadW: 120, kop: VA.map((q) => [q, wOf(q), K.pOf(q)]), bak: VA.map((q) => TUTKI.filter((r) => r[0] === q).map(([, say, l]) => ({ t: [say.replace(/\.$/, ''), l], say, key: wOf(q) }))) }), kies({ n: 2, h: 226, picMax: 84, free: true, bank: TULOS.map(([r, say]) => ({ g: r, say, r, x: VA.filter((q) => q !== r) })) })], praat: 'Miten mittaamme pöydän, jos viivain on liian lyhyt?' },
      { zo: 'Nyt tutkijalla on kysymys, ja lapsi päättää itse, millä siihen saa vastauksen. Alhaalle hän piirtää jotakin, mitä hän haluaisi itse tutkia. Kirjoita kysymys piirroksen viereen.',
        b: [kies({ n: 4, k: 4, h: 480, picMax: 100, leadW: 130, free: true, bank: [['suurennuslasi', 'Onko hämähäkin jaloissa karvoja?', 'su/spindel-ovan'], ['suurennuslasi', 'Mitä pienen kukan sisällä on?', 'su/pflanze-rotklee'], ['vaaka', 'Kumpi on painavampi, nalle vai pallo?', 'toys/teddy_bear'], ['vaaka', 'Miten painava leipä on?', 'At the Supermarket/bread'], ['viivain', 'Onko papu kasvanut maanantain jälkeen?', 'o:haricot#6'], ['viivain', 'Kumpi porkkana on pitempi, sinun vai minun?', 'vegetables/carrot'], ['dlmitta', 'Montako desilitraa vettä kastelukannuun mahtuu?', 'around the house/watering_can'], ['dlmitta', 'Montako desilitraa vettä kasvi juo viikossa?', 'x:potteplante']].map(([r, say, lead]) => ({ g: r, say, lead, r, x: VA.filter((z) => z !== r) })) }), teken({ h: 200 })], praat: 'Mitä te ihmettelette tänään? Mitä välinettä siihen tarvitaan?' },
    ],
  });

/* ---------------------------------------------------------------- K-694 */
const TYONTAA = [['ostoskärryt', 'a:k_kart'], ['painava laatikko', 'a:k_lada'], ['keinu', 'a:k_gunga'], ['iso lumipallo', 'a:k_snoboll'], ['lastenvaunut', 'a:k_barnvagn'], ['kottikärryt', 'a:k_skottkarra']], VETAA = [['pulkka', 'a:d_pulka'], ['vaunu', 'a:d_vagn'], ['köysi', 'a:d_rep'], ['laatikosto', 'a:d_lada']];
const TV = { t: ['työnnän', 'x:pijl#duw'], v: ['vedän', 'x:pijl#trek'] };
p('K-694', 'tyonna', 'Työnnänkö vai vedänkö?',
  ['Kuka työntää? Ympyröi yksi kuva joka riviltä.', 'Työntääkö vai vetääkö? Väritä oikea ympyrä.', 'Kuuntele. Työnnätkö vai vedätkö? Ympyröi nuoli. Piirrä alas oma esimerkki.'],
  'Lapsi työntää ja vetää leluja ja muita tavaroita, huomaa, että molempiin tarvitaan voimaa, ja käyttää sanoja työnnän ja vedän.', 'Kerron, milloin työnnän ja milloin vedän.',
  {
    weten: 'Kun työnnän, voima lähtee minusta poispäin. Kun vedän, tavara tulee minua kohti. Potkukelkkaa työnnetään ja potkitaan, pulkkaa vedetään narusta.',
    letop: 'Painavia tavaroita siirretään vain yhdessä aikuisen kanssa. Sormet pidetään pois ovenraosta.',
    lv: [
      { zo: 'Siirtäkää ensin tuolia: työntäkää sitä ja vetäkää sitä. Kysy joka rivillä: Kuka työntää? Lapsi ympyröi sen kuvan.',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 150, free: true, namen: false, bank: TYONTAA.map((r, i) => ({ say: 'Kuka työntää?', r, key: 'kuva, jossa on ' + r[0], x: [VETAA[i % 4], VETAA[(i + 1) % 4]] })) })], praat: 'Mitä tapahtuu, kun työnnät hellästi? Entä kun työnnät kovaa?' },
      { zo: 'Vasen sarake: kuvassa työnnetään. Oikea sarake: kuvassa vedetään. Lapsi näyttää ensin liikkeen itse ja värittää sitten ympyrän.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 96, leadW: 180, kop: [['tyontaa', 'työntää', 'x:pijl#duw'], ['vetaa', 'vetää', 'x:pijl#trek']], bak: [TYONTAA.map(([w, q]) => ({ t: [w, q], say: `Kuvassa on ${w}.` })), VETAA.map(([w, q]) => ({ t: [w, q], say: `Kuvassa on ${w}.` }))] })], praat: 'Etsikää huoneesta kolme asiaa, joita voi työntää, ja kolme, joita voi vetää.' },
      { zo: 'Lue lause. Lapsi tekee liikkeen ilmassa ja ympyröi sitten nuolen. Käsi, joka menee poispäin: työnnän. Käsi, joka tulee kohti: vedän.',
        b: [kies({ n: 4, k: 2, h: 480, picMax: 110, leadW: 150, free: true, dubbel: 2, namen: false, bank: [['Painat ovikelloa.', 'x:ding#bel', 't'], ['Saat sukan kantapään yli.', 'w:strumpor', 'v'], ['Nostat porkkanan maasta.', 'x:ding#wortel', 'v'], ['Kuljet kaupassa kärryjen takana.', 'At the Supermarket/cart', 't'], ['Seisot laiturilla ja saat köydellä veneen luoksesi.', 'x:ding#boot', 'v'], ['Saat sormella palapelin viimeisen palan paikalleen.', 'n:puzzel', 't'], ['Panet sormella kolikon säästöpossuun.', 'x:ding#spaarpot', 't'], ['Suljet vetoketjun leukaan asti.', 'x:ding#rits', 'v']].map(([say, lead, w]) => ({ say, lead, r: TV[w], x: [TV[w === 't' ? 'v' : 't']] })) }), teken({ h: 200 })], praat: 'Ovea voi sekä työntää että vetää. Mistä tiedät, kumpi on oikein?' },
    ],
  });

/* ---------------------------------------------------------------- K-099 */
add({ pJaa: ['järven jää', 'k:jaa'], pTarjotin: ['kiiltävä tarjotin', 'k:tarjotin'], pHiekka: ['hiekkapaperi', 'k:hiekkapaperi'], pMatto: ['räsymatto', 'su/rasymatto'], pViltti: ['viltti', 'k:viltti'], pPoyta: ['sileä pöytä', 'k:puupoyta'], pSaippua: ['märkä saippua', 'o:savon'], pLiuku: ['liukumäki', 's:toboggan'], pKivi: ['rosoinen kivi', 'o:caillou'], pKapy: ['käpy', 'su/grankotte'], pHiekka2: ['asfaltti', 'k:asfaltti'], pLatakko: ['jäätynyt lätäkkö', 'o:fontefl#1'], pLasi: ['lasipullo', 'o:bouteillefermee'], pUria: ['uritettu pohja', 'k:pohja-uria'], pSilea: ['kulunut pohja', 'k:pohja-silea'], pHiekoitus: ['hiekka', 'k:hiekoitus'] });
p('K-099', 'liukas', 'Liukas vai karhea?',
  ['Miltä se tuntuu käteen: liukas vai karhea? Väritä oikea ympyrä.', 'Liukuuko palikka pitkälle? Väritä ensin arvauksesi ja sitten se, mitä näit.', 'Mikä auttaa, kun on liukasta? Ympyröi se. Arvaa ja kokeile sitten kahta alustaa.'],
  'Lapsi tunnustelee pintoja, työntää palikkaa eri alustoilla ja huomaa, että se liukuu liukkaalla pitkälle ja pysähtyy karhealla pian.', 'Tutkin, mikä pinta on liukas ja mikä karhea.',
  {
    weten: 'Kun pinta on karhea, se jarruttaa liikettä. Sitä sanotaan kitkaksi. Lapsille riittävät sanat liukas ja karhea.',
    letop: 'Kerätkää tarjottimet lattialta heti kokeen jälkeen, ettei kukaan liukastu. Jäälle mennään vain aikuisen kanssa.',
    lv: [
      { zo: 'Tunnustelkaa ensin silmät kiinni oikeita pintoja: tarjotinta, käpyä, hiekkapaperia, kiveä. Lue sitten kuvan nimi. Lapsi värittää ympyrän ja näyttää kädellä, liukuiko käsi vai ei.',
        b: [tabel({ n: 5, h: 690, headH: 124, colPx: 96, leadW: 170, kop: [['liukas', 'liukas', 'k:luistelu'], ['karhea', 'karhea', 'k:hiekkapaperi']], bak: [['pJaa', 'pTarjotin', 'pSaippua', 'pLatakko', 'pLiuku'], ['pKivi', 'pKapy', 'pMatto', 'kuusiR', 'pHiekka2']] })], praat: 'Milloin on hyvä, että jokin on liukas? Milloin ei?' },
      { zo: 'Työntäkää samaa palikkaa yhtä kovaa jokaisella alustalla. Vasemmalle lapsi värittää, mitä hän arvaa, ja oikealle, mitä hän näkee. Arvaus saa olla väärä: siitä juuri oppii.',
        b: [proef({ n: 4, h: 690, headH: 96, leadW: 150, kop: [['liukuu pitkälle', 'k:pitkalle'], ['pysähtyy pian', 'k:pian']], bank: [['kiiltävä tarjotin', 'k:tarjotin'], ['viltti', 'k:viltti'], ['hiekkapaperi', 'k:hiekkapaperi'], ['sileä pöytä', 'k:puupoyta'], ['räsymatto', 'su/rasymatto'], ['pahvi', 'o:cartonplat']] })], key: 'Kokeessa ei ole yhtä oikeaa vastausta. Usein palikka liukuu pisimmälle tarjottimella ja lyhimmän matkan hiekkapaperilla tai matolla.', praat: 'Miten saisimme palikan liukumaan vielä pitemmälle?' },
      { zo: 'Lue rivin kysymys. Lapsi ympyröi kuvan ja kertoo, miksi. Alhaalla hän arvaa ja kokeilee kahta alustaa niin kuin tutkija: sama palikka, yhtä kova työntö.',
        b: [kies({ n: 3, h: 420, picMax: 116, free: true, bank: [{ say: 'Eskarin piha on jäässä. Mitä siihen levitetään?', r: 'pHiekoitus', x: ['pSaippua', 'jauho', 'oljyT'] }, { say: 'Kävelet jäisellä tiellä. Millainen kengänpohja pitää parhaiten?', r: 'pUria', x: ['pSilea', 'tohvelitT', 'villasukatT'] }, { say: 'Haluat, että palikka liukuu pitkälle. Mille alustalle panet sen?', r: 'pTarjotin', x: ['pViltti', 'pHiekka', 'pMatto'] }, { say: 'Haluat, että palikka pysähtyy pian. Mille alustalle panet sen?', r: 'pHiekka', x: ['pTarjotin', 'pJaa', 'pLasi'] }, { say: 'Suihkussa on liukasta. Mikä saa kädet puhtaiksi mutta tekee lattian liukkaaksi?', r: 'pSaippua', x: ['pyyhe', 'pKivi', 'kampa'] }, { say: 'Mikä näistä pinnoista on liukkain?', r: 'pJaa', x: ['pMatto', 'pKivi', 'pHiekka'] }, { say: 'Millä näistä on hyvä hioa puuta sileäksi?', r: 'pHiekka', x: ['pTarjotin', 'pyyhe', 'pLasi'] }, { say: 'Liukastut sukissa lattialla. Mitä panet jalkaan?', r: 'tohvelitT', x: ['pipo', 'rukkaset', 'pSaippua'] }] }), proef({ n: 2, h: 260, headH: 62, leadW: 130, kop: [['liukuu pitkälle', 'k:pitkalle'], ['pysähtyy pian', 'k:pian']], bank: [['kiiltävä tarjotin', 'k:tarjotin'], ['viltti', 'k:viltti'], ['hiekkapaperi', 'k:hiekkapaperi'], ['sileä pöytä', 'k:puupoyta'], ['pahvi', 'o:cartonplat']] })], praat: 'Mikä muu auttaa, kun jalkakäytävä on liukas? Kävelemme hitaasti ja lyhyin askelin.' },
    ],
  });
add({ kuusiR: ['kuusen oksa', 'su/fichtenzweig'], tohvelitT: ['tohvelit', 'clothing/slippers~1'], villasukatT: ['villasukat', 'w:strumpor~1'], oljyT: ['öljy', 'At the Supermarket/oil'] });

/* ---------------------------------------------------------------- K-697 */
const RAMPPI = (h, g = 'lisse') => [['', 'matala ramppi', 'keskikorkea ramppi', 'korkea ramppi'][h], `o:pente#${h}.${g}`];
p('K-697', 'ramppi', 'Auto alas ramppia',
  ['Kuuntele kysymys: pitempi vai lyhyempi matka? Ympyröi yksi ramppi joka riviltä.', 'Arvaa ja kokeile: montako palikkaa pitkälle pallo tai auto vierii? Väritä ruudut.', 'Kuuntele kysymys. Ympyröi oikea numero. Piirrä alas oma koeratasi.'],
  'Lapsi päästää auton tai pallon alas ramppia, vertaa matkoja ja huomaa, että rampin korkeus ja lattian pinta muuttavat tulosta.', 'Kokeilen, miltä rampilta auto kulkee pisimmälle.',
  {
    letop: 'Pyöreitä palloja ei jätetä lattialle: niihin voi kompastua.',
    weten: 'Vain yksi asia muuttuu: sama auto, sama lähtöpaikka, eri korkeus. Autoa ei työnnetä, se vain päästetään irti.',
    lv: [
      { zo: 'Rakentakaa ensin kaksi ramppia laudasta ja palikoista, toinen matalaksi ja toinen korkeaksi. Päästäkää pallo tai pikkuauto kummaltakin. Lue sitten rivin kysymys. Lapsi ympyröi rampin.',
        b: [kies({ n: 3, k: 2, h: 690, picMax: 200, free: true, namen: false, bank: [[3, 1], [2, 1], [3, 2]].flatMap(([a, b], i) => ['lisse', 'tapis'].map((s, j) => { const pitka = (i + j) % 2 === 0; return { g: s + a + b, say: (j ? 'Rampin alapäässä on matto.' : 'Lattia on sileä.') + (pitka ? ' Kummalta rampilta pallo vierii pitemmälle?' : ' Kummalta rampilta pallo vierii lyhyemmän matkan?'), r: RAMPPI(pitka ? a : b, s), x: [RAMPPI(pitka ? b : a, s)] }; })) })], key: 'Korkealta rampilta pallo vierii pitemmälle kuin matalalta.', praat: 'Miksi emme työnnä autoa, kun vertaamme ramppeja?' },
      { zo: 'Ensin lapsi arvaa: hän värittää yhtä monta ruutua kuin matkalle mahtuu palikoita (rivi, jossa on kysymysmerkki). Sitten kokeilette ja mittaatte palikoilla. Hän värittää, mitä hän näki (rivi, jossa on silmä).',
        b: [vrij((env) => { const o = [[1, 2, 3], [3, 1, 2], [2, 3, 1], [1, 3, 2], [3, 2, 1]][(nr(env) - 1) % 5]; return { html: `<div data-vk-open="1" style="display:flex;flex-direction:column;gap:14px;width:${V}px">${o.map((q) => `<div style="display:flex;gap:12px;align-items:stretch">${cell(pic(RAMPPI(q)[1], 190, 190), 'width:206px;height:214px;padding:4px')}<div style="flex:1 1 0;display:flex;flex-direction:column;gap:10px;justify-content:center">${['x:denk', 'x:kijk'].map((z) => `<div style="display:flex;gap:10px;align-items:center;height:98px">${pic(z, 60, 60, K.again)}<div style="display:flex;flex:1 1 0">${[1, 2, 3, 4, 5].map((n) => `<span data-dk-box style="flex:1 1 0;box-sizing:border-box;border:2.5px solid ${T.ink};${n > 1 ? 'border-left-width:0;' : ''}background:#fff;height:90px"></span>`).join('')}</div></div>`).join('')}</div></div>`).join('')}</div>`, words: o }; })], key: 'Lattia ja auto antavat vastauksen. Yleensä korkein ramppi vie pisimmälle.', praat: 'Kävikö niin kuin arvasitte? Mikä yllätti?' },
      { zo: 'Katsokaa kuvaa. Lue kysymys ja kolme vastausta. Nosta yksi sormi jokaiselle vastaukselle. Lapsi ympyröi numeron. Alhaalle hän piirtää radan, jonka hän haluaa rakentaa.',
        b: [hoor({ n: 3, k: 3, h: 420, leadW: 178, bank: [
          { v: 'Pallon pitää yltää kuppiin, mutta se pysähtyy ennen sitä. Mitä teemme rampille?', lead: 'o:pente#1.cible', r: 'nostamme rampin korkeammaksi', x: ['otamme palikan rampin alta pois', 'laskemme rampin lattialle'] }, { v: 'Pallon pitää pysähtyä kupin kohdalle, mutta se vierii pitemmälle. Mitä teemme rampille?', lead: 'o:pente#3.depasse', r: 'laskemme ramppia vähän', x: ['nostamme rampin vielä korkeammaksi', 'työnnämme pallolle lisää vauhtia'] },
          { v: 'Vertaamme kahta ramppia. Mitä palloa käytämme?', lead: 'o:pente#2.lisse', r: 'samaa palloa joka kerta', x: ['joka kerta uutta palloa', 'ensin isoa ja sitten pientä palloa'] }, { v: 'Rampin alapäässä on paksu matto. Mitä pallo tekee?', lead: 'o:pente#2.tapis', r: 'pysähtyy aiemmin', x: ['vierii tavallista pitemmälle', 'vierii takaisin ylös'] },
          { v: 'Lauta on suorassa lattialla. Mitä pallo tekee, kun päästämme sen irti?', lead: 'o:pente#0.lisse', r: 'jää paikalleen', x: ['vierii pitkälle', 'vierii edestakaisin'] }, { v: 'Panemme rampille pallon sijasta palikan. Mitä palikka tekee?', lead: 'o:pente#2.cube', r: 'liukuu tai jää paikalleen', x: ['vierii niin kuin pallo', 'vierii pitemmälle kuin pallo'] },
          { v: 'Miten saamme pallon vierimään hyvin pitkälle?', lead: 'o:pente#3.lisse', r: 'teemme rampista korkean', x: ['teemme rampista matalan', 'panemme maton rampin alapäähän'] }, { v: 'Matala ramppi on sileällä lattialla. Miten pallo pysähtyy nopeammin?', lead: 'o:pente#1.lisse', r: 'levitämme lattialle maton', x: ['nostamme ramppia', 'pyyhimme lattian sileäksi'] },
        ] }), teken({ h: 250 })], praat: 'Missä olet nähnyt oikean rampin? Kuka tarvitsee sitä?' },
    ],
  });

/* ---------------------------------------------------------------- K-897 */
const TARTTUU = ['naula', 'klemmari', 'ruuvi', 'mutteri', 'avainR', 'kuula'], EITARTU = ['puupala', 'korkki', 'muoviviivain', 'puuhelmi', 'kuminauha', 'paperi', 'kumi', 'lanka'];
add({ avainR: ['rauta-avain', 'o:clefer'], kuula: ['rautakuula', 'o:billeacier'] });
const VETO = ['ne vetävät toisiaan', 'x:magdoet#aan'], TYONTO = ['ne työntävät toisiaan', 'x:magdoet#weg'];
p('K-897', 'magneetti', 'Magneetti: mitä se vetää?',
  ['Tarttuuko se magneettiin? Kokeile ja väritä oikea ympyrä.', 'Mitkä neljä tavaraa tarttuvat magneettiin? Ympyröi ne.', 'Vetävätkö magneetit toisiaan? Ympyröi vastaus. Piirrä neljä koetta ja väritä ympyrät.'],
  'Lapsi kokeilee isolla magneetilla, mitkä tavarat tarttuvat siihen, ja huomaa, että rauta tarttuu mutta puu, muovi ja paperi eivät.', 'Kokeilen, mitkä tavarat magneetti vetää luokseen.',
  {
    letop: 'Käyttäkää isoja, ehjiä magneetteja. Pienet irtomagneetit ovat hengenvaarallisia nieltynä. Pitäkää magneetit kaukana puhelimista ja pankkikorteista ja ihmisistä, joilla on sydämentahdistin. Naulat ja ruuvit jaetaan aikuisen kanssa.',
    weten: 'Magneetti vetää rautaa. Kaikki metalli ei tartu: alumiinifolio, 10, 20 ja 50 sentin kolikot ja moni avain jäävät pöydälle. Viiden sentin kolikko tarttuu, sillä sen sisällä on terästä. Koe ratkaisee.',
    lv: [
      { zo: 'Antakaa lapsen viedä magneetti jokaisen oikean tavaran viereen. Hän arvaa ensin ääneen, kokeilee sitten ja värittää ympyrän.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 90, kop: [['tarttuu', 'tarttuu', 'o:aimant'], ['ei', 'ei tartu', 'x:magneetleeg']], bak: [TARTTUU.filter((q) => q !== 'kuula'), EITARTU] })], praat: 'Missä meillä on magneetteja? Miettikää jääkaapin ovea.' },
      { zo: 'Nimetkää kuvat. Lapsi ympyröi neljä tavaraa, jotka magneetti vetää luokseen. Tarkistakaa sitten oikealla magneetilla.',
        b: [alle({ need: 4, n: 9, cols: 3, h: 690, picMax: 146, say: 'Mitkä neljä tavaraa tarttuvat magneettiin?', ja: TARTTUU, nee: EITARTU.concat(['kivi', 'sulka']) })], praat: 'Kaikki, mikä tarttui, on rautaa. Miltä rauta tuntuu kädessä?' },
      { zo: 'Magneetin päät on väritetty. Samanväriset päät työntävät toisiaan, eriväriset vetävät. Kokeilkaa ensin kahdella magneetilla. Alhaalle lapsi piirtää neljä tavaraa, joita hän kokeili, ja värittää, tarttuiko tavara.',
        b: [kies({ n: 3, k: 2, h: 366, leadW: 230, picMax: 104, free: true, namen: false, dubbel: 2, bank: [['rb', 1], ['rr', 0], ['br', 1], ['bb', 0], ['rbv', 1], ['rrv', 0], ['brv', 1], ['bbv', 0]].map(([k, ok]) => ({ say: 'Mitä nämä kaksi magneettia tekevät?', lead: 'x:magneten#' + k, r: ok ? VETO : TYONTO, x: [ok ? TYONTO : VETO] })) }), vrij(() => ({ html: `<div style="display:flex;gap:12px;width:${V}px">${[0, 1, 2, 3].map(() => `<div style="flex:1 1 0;display:flex;flex-direction:column;gap:8px"><div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;height:200px"></div>${cell(`<div style="display:flex;gap:16px;align-items:center">${['o:aimant', 'x:magneetleeg'].map((q) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${pic(q, 52, 52, K.again)}${K.RING(T.ink)}</div>`).join('')}</div>`, 'height:104px;padding:4px')}</div>`).join('')}</div>` }))], key: 'Neljässä piirrosruudussa ei ole yhtä oikeaa vastausta: lapsi piirtää, mitä kokeilitte.', praat: 'Jaksaako magneetti vetää paperiliitintä paperin läpi?' },
    ],
  });

/* ---------------------------------------------------------------- K-974 */
const VORM = [[0, 1], [2, 0], [1, 2], [0, 2], [2, 1]], LUKU = ['', 'yksi', 'kaksi', 'kolme', 'neljä', 'viisi', 'kuusi', 'seitsemän', 'kahdeksan', 'yhdeksän'];
const LASTI = (b, n) => [`vene, jossa on ${LUKU[n]} ${n === 1 ? 'kuula' : 'kuulaa'}`, `x:laad#${b}-${n}`];
p('K-974', 'lasti', 'Kumpi vene kantaa enemmän?',
  ['Missä veneessä on eniten kuulia? Ympyröi yksi vene joka riviltä.', 'Vähiten kuulia on veneessä numero 1. Kirjoita 1, 2, 3 ja 4.', 'Montako kuulaa vene kantaa? Arvaa ja kokeile. Piirrä alas vahvin vene.'],
  'Lapsi muovailee foliosta kaksi venettä, lastaa niihin kuulia yksi kerrallaan, laskee ne ja vertaa, kumpi vene kantaa enemmän.', 'Kokeilen, millainen vene kantaa paljon lastia.',
  {
    letop: 'Kuulat eivät kuulu lapselle, joka panee tavaroita suuhun. Laskekaa kuulat yhdessä takaisin rasiaan. Aikuinen on veden vieressä koko ajan.',
    weten: 'Kun veneisiin käytetään yhtä paljon foliota, leveä vene, jossa on korkeat laidat, kantaa yleensä enemmän kuin kapea tai litteä vene.',
    lv: [
      { zo: 'Tehkää koe ensin: muovailkaa yhtä isoista folionpaloista kapea ja leveä vene ja pankaa niihin kuulia yksi kerrallaan. Monisteella lapsi laskee jokaisen veneen kuulat ja ympyröi veneen, jossa niitä on eniten.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 150, free: true, namen: false, bank: [[7, 4, 2], [6, 3, 5], [8, 5, 3], [5, 2, 4], [9, 6, 3], [7, 5, 6], [4, 1, 3], [8, 6, 7]].map(([r, ...x], i) => ({ say: 'Missä veneessä on eniten kuulia?', r: LASTI(i % 3, r), key: `vene, jossa on ${LUKU[r]} kuulaa`, x: x.map((q, j) => LASTI((i + j + 1) % 3, q)) })) })], praat: 'Mitä tapahtuu, kun veneeseen pannaan yksi kuula liikaa?' },
      { zo: 'Lapsi laskee jokaisen veneen kuulat. Vene, jossa niitä on vähiten, on numero 1. Sitten hän kirjoittaa 2, 3 ja 4.',
        b: [orde({ cols: 2, h: 690, namen: false, rijen: [[2, 4, 5, 8], [1, 3, 6, 7], [3, 4, 6, 9], [2, 5, 6, 7], [1, 4, 7, 8]].map((l, i) => l.map((n, j) => ({ w: LASTI(0, n)[0], p: LASTI((i + j) % 3, n)[1] }))) })], praat: 'Montako kuulaa on kahdessa ensimmäisessä veneessä yhteensä?' },
      { zo: 'Lapsi arvaa, montako kuulaa vene kantaa, ja piirtää yhtä monta viivaa kysymysmerkin ruutuun. Sitten hän lisää kuulia yksi kerrallaan, kunnes vene uppoaa. Silmän ruutuun hän piirtää viivan jokaisesta kuulasta, jonka vene kantoi.',
        b: [vrij((env) => ({ html: `<div style="display:flex;flex-direction:column;gap:12px;width:${V}px">${[0, 1].map((i) => `<div style="display:flex;gap:12px;align-items:center;height:160px;width:${V}px">${num(i + 1)}${cell(pic(`x:laad#${VORM[(nr(env) - 1) % 5][i]}-0`, 130, 130), 'width:150px;height:150px;padding:4px')}${['x:denk', 'x:kijk'].map((q) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;flex:1 1 0;height:156px"><div style="position:absolute;left:6px;top:6px">${pic(q, 56, 56, K.again)}</div></div>`).join('')}</div>`).join('')}</div>`, words: VORM[(nr(env) - 1) % 5] })), teken({ h: 340 })], key: 'Koe antaa vastauksen.', praat: 'Mitä muutitte veneessä? Kantoiko se sen jälkeen enemmän vai vähemmän?' },
    ],
  });

/* ---------------------------------------------------------------- K-749 */
const SEISOO = [['x:toren#breed', true, 'Torni on alhaalta leveä.'], ['x:toren#recht', true, 'Kolme palikkaa on suoraan päällekkäin.'], ['x:toren#brug', true, 'Silta lepää kahden palikan päällä.'], ['x:toren#huis', true, 'Leveän talon päällä on katto.'], ['x:toren#punt', false, 'Iso palikka on terävän huipun päällä.'], ['x:toren#scheef', false, 'Jokainen palikka on pitkällä alemman reunan yli.'], ['x:toren#brugkort', false, 'Lauta lepää vain toisesta päästä yhden palikan päällä.'], ['x:toren#bal', false, 'Lauta on pallon päällä, ja sen toisessa päässä on palikka.']];
const RAKENNA = [['silta, jonka alta pikkuauto mahtuu', 'o:defi-pont'], ['torni, joka on korkeampi kuin tuoli', 'o:defi-tour'], ['autotalli, johon auto mahtuu', 'x:opdracht#garage'], ['muuri, joka pysäyttää pallon', 'x:opdracht#muur'], ['talo, jonka katon alle nalle mahtuu', 'x:opdracht#huis']];
p('K-749', 'torni', 'Torni ja silta',
  ['Pysyykö se pystyssä? Ympyröi peukalo.', 'Laske palikat. Missä laatikossa on juuri tarpeeksi? Ympyröi laatikko.', 'Piirrä ensin suunnitelma. Rakenna sitten. Piirrä lopuksi, mitä rakensit.'],
  'Lapsi rakentaa palikoista tornin ja sillan, kokeilee, mikä pysyy pystyssä, ja kertoo, miten rakennelmasta tulee tukeva ja luja.', 'Rakennan tornin ja sillan, jotka pysyvät pystyssä.',
  {
    letop: 'Rakennelma saa olla korkeintaan lapsen korkuinen. Ennen kaatamista katsotaan, ettei kukaan ole lähellä.',
    weten: 'Torni pysyy pystyssä, kun se on alhaalta leveä ja palikat ovat suoraan päällekkäin. Silta tarvitsee tuen molempiin päihin.',
    lv: [
      { zo: 'Rakentakaa ensin kuvan mallin mukaan oikeilla palikoilla. Kysy sitten: Pysyykö tämä pystyssä, kun päästämme irti? Peukalo ylös: pysyy. Peukalo alas: kaatuu.',
        b: [oordeel({ n: 6, cols: 3, h: 690, bank: SEISOO.map(([q, ok, say]) => ({ p: q, ok, say })) })], praat: 'Mitä muutamme, jotta huojuva torni pysyy pystyssä?' },
      { zo: 'Lapsi laskee rakennelman palikat. Kysy: Missä laatikossa on juuri yhtä monta palikkaa? Hän ympyröi sen ja rakentaa mallin.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 140, leadW: 170, free: true, namen: false, bank: [['breed', 6], ['recht', 3], ['huis', 5], ['poort', 4], ['trap', 7], ['muur', 8]].map(([b, n]) => ({ say: 'Laske palikat. Missä laatikossa on juuri tarpeeksi?', lead: 'x:bouw#' + b, r: [`laatikko, jossa on ${LUKU[n]} palikkaa`, 'x:doos#' + n], x: [n - 1, n + 1, n + 2, n - 2].filter((q) => q > 1 && q < 10).map((q) => [`laatikko, jossa on ${LUKU[q]} palikkaa`, 'x:doos#' + q]) })) })], praat: 'Mitä muuta näistä samoista palikoista voi rakentaa?' },
      { zo: (v) => `Tänään rakennetaan ${RAKENNA[(v - 1) % 5][0]}. Vasemmalle lapsi piirtää suunnitelman ja oikealle sen, mitä syntyi. Kokeilkaa lopuksi: Onnistuiko se? Lapsi ympyröi peukalon.`,
        b: [vrij((env) => { const q = RAKENNA[(nr(env) - 1) % 5]; return { html: `<div style="display:flex;justify-content:center;width:${V}px;height:170px">${cell(pic(q[1], 236, 156), 'width:250px;height:170px;padding:4px')}</div>`, words: [q[0]], say: [`Rakenna ${q[0]}.`] }; }), teken({ n: 2, h: 400, bij: ['x:plan', 'x:klaar'] }), vrij(() => ({ html: `<div style="display:flex;justify-content:center;gap:30px;width:${V}px;height:90px">${[true, false].map((u) => cell(K.duim(u, 66), 'width:130px;height:88px;padding:4px')).join('')}</div>` }))], key: 'Sen voi rakentaa monella tavalla. Rakennelma itse antaa vastauksen.', praat: 'Mitä muutit matkan varrella? Miksi?' },
    ],
  });

/* ---------------------------------------------------------------- K-784 */
add({ sRumpu: ['kattilarumpu', 'kitchen tools/pot'], sKantele: ['laatikkokantele', 'a:gummilada'], sHelistin: ['helistin', 'a:skallra'], sKapulat: ['rytmikapulat', 'a:klangpinnar'], sSade: ['sadeputki', 'x:regenkoker'], riisit: ['riisinjyvät', 'a:ris'], kapulat: ['kaksi keppiä', 'a:pinnar2'], putki: ['pahvirulla', 'x:koker'], sieni2: ['pesusieni', 'kitchen tools/sponge'], marakassi: ['marakassi', 'x:sambabal'], kantele: ['kantele', 'su/kantele'], puukauha: ['puulusikka', 'o:cuillerebois'], rumpupenaali: ['kirja', 'classroom/book~2'], lasillinen: ['lasi vettä', 'o:verreeau~1'] });
const SOITIN = { lyon: ['lyön', 'o:g-frappe'], nappailen: ['näppäilen kieliä', 'o:g-pince'], puhallan: ['puhallan', 'o:g-souffle'], ravistan: ['ravistan', 'o:g-secoue'] };
p('K-784', 'soitin', 'Rakennamme soittimia',
  ['Mitä tarvitsemme tähän soittimeen? Ympyröi yksi kuva joka riviltä.', 'Mitä mihinkin soittimeen tarvitaan? Vedä viiva pisteestä pisteeseen.', 'Miten soittimesta tulee ääni? Ympyröi kuva. Piirrä alas oma soittimesi.'],
  'Lapsi rakentaa soittimen tavallisista tavaroista, kokeilee, miten siitä syntyy ääni, ja soittaa muiden kanssa samassa rytmissä.', 'Rakennan soittimen ja kokeilen, miltä se kuulostaa.',
  {
    letop: 'Riisinjyvät ja kuminauhat eivät kuulu suuhun. Teipatkaa helistimen kansi hyvin kiinni. Kuminauhaa ei venytetä kasvojen lähellä.',
    weten: 'Kantele on suomalainen soitin, jossa on ainakin viisi kieltä. Laatikkokantele syntyy, kun avonaisen laatikon ympärille venytetään viisi kuminauhaa. Kireä kuminauha soi korkealta.',
    lv: [
      { zo: 'Soittakaa ensin itse tehtyä soitinta. Mistä se on tehty? Lue rivin lause ja nimetkää kolme kuvaa. Lapsi ympyröi sen, mitä soittimeen tarvitaan.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 160, free: true, bank: [{ say: 'Kattilasta tulee rumpu. Millä lyömme sitä?', lead: 'kitchen tools/pot', r: 'puukauha', x: ['sulka', 'paperi', 'sieni2'] }, { say: 'Laatikosta tulee kantele. Mitä venytämme sen ympärille?', lead: 'a:gummilada', r: 'kuminauha', x: ['paperi', 'terho', 'sieni2'] }, { say: 'Purkista tulee helistin. Mitä panemme purkkiin?', lead: 'a:skallra', r: 'riisit', x: ['lanka', 'lasillinen', 'sulka'] }, { say: 'Teemme rytmikapulat. Mitä lyömme yhteen?', lead: 'a:klangpinnar', r: 'kapulat', x: ['sukat', 'tyyny', 'pipo'] }, { say: 'Teemme sadeputken. Minkä sisällä riisi valuu?', lead: 'x:regenkoker', r: 'putki', x: ['tyyny', 'kumi', 'omena'] }] })], praat: 'Kuulostaako iso kattila erilaiselta kuin pieni?' },
      { zo: 'Nimetkää ensin soittimet vasemmalla ja sitten tavarat oikealla. Mitä tarvitsemme, kun rakennamme soittimen? Lapsi vetää viivan.',
        b: [lijn({ n: 4, h: 690, picMax: 140, noem: true, paren: [{ l: 'sRumpu', r: 'puukauha' }, { l: 'sKantele', r: 'kuminauha' }, { l: 'sHelistin', r: 'riisit' }, { l: 'sKapulat', r: 'kapulat' }, { l: 'sSade', r: 'putki' }], niet: (x, o) => ['sHelistin', 'sSade'].includes(x.l) && ['sHelistin', 'sSade'].includes(o.l) })], praat: 'Mikä soitin osaa soittaa sekä hiljaa että kovaa? Kokeilkaa.' },
      { zo: 'Tehkää ensin neljä liikettä yhdessä: lyödään, näppäillään, puhalletaan ja ravistetaan. Lue soittimen nimi. Lapsi ympyröi liikkeen. Alhaalle hän piirtää soittimen, jonka hän rakentaa.',
        b: [kies({ n: 4, k: 3, h: 470, picMax: 104, leadW: 140, free: true, dubbel: 1, bank: [['rumpu', 'rummusta', 'lyon'], ['kitara', 'kitarasta', 'nappailen'], ['huilu', 'huilusta', 'puhallan'], ['trumpetti', 'trumpetista', 'puhallan'], ['sHelistin', 'helistimestä', 'ravistan'], ['ksylofoni', 'ksylofonista', 'lyon'], ['kantele', 'kanteleesta', 'nappailen'], ['marakassi', 'marakassista', 'ravistan'], ['sRumpu', 'kattilarummusta', 'lyon'], ['sKantele', 'laatikkokanteleesta', 'nappailen']].map(([d, w, r]) => ({ say: `Miten ${w} tulee ääni?`, lead: K.pOf(d), g: r, r: SOITIN[r], x: Object.keys(SOITIN).filter((q) => q !== r).map((q) => SOITIN[q]) })) }), teken({ h: 210 })], praat: 'Soittakaa yhdessä jokin laulu. Kuka aloittaa, ja kuka pitää rytmin?' },
    ],
  });
module.exports = LIST;
