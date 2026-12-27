'use strict';
/**
 * Finnish sub lessons (sijaistunnit), ympäristöoppi 2. luokka: the texts by worksheet type (fi-units-world-2, 2026-12-27). Every text is true of ALL
 * pages of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as sinä, ” … ” is what is said to
 * the class. Second-graders read the short sentences themselves. Nothing here asks a child about its home, its body or its family, and nothing needs
 * water, fire, tools, tasting or a walk. One owner per type: types with a text in another fi-*-weeks.js file are not repeated. Merged by apply-texts.js.
 */
const T = (say, first, stuck) => ({ say, first, stuck });
const P = {};
const add = (point, type, say, first, stuck) => { (P[point] = P[point] || { byType: {} }).byType[type] = T(say, first, stuck); };

// --- metsä ja suo
add('2:habitats-adaptations', 'G3-712',
  '”Metsä on kuin kerrostalo: joku asuu maan rajassa, joku latvassa. Selvitetään, mitä missäkin kerroksessa kasvaa.”',
  'Leikkikää metsää: kyykyssä ollaan sammalta, polvillaan varpua, seisten pensasta ja kädet ylhäällä puuta. Sano kerros, ja luokka vaihtaa asentoa. Lukekaa sitten arkin sanat yhteen ääneen.',
  'Oppilas aloittaa alimmasta kerroksesta ja kulkee ylöspäin. Missä kohdassa hän itse olisi, jos hän seisoisi metsässä?');
add('2:forest-berries', 'G2-016',
  '”Osa metsän marjoista on herkkua, osa on myrkkyä. Siksi marja näytetään aina aikuiselle ennen kuin se syödään.”',
  'Kerätkää taululle marjojen nimiä, joita luokka tietää. Mistä marjan tunnistaa väristä, mistä lehdistä? Lukekaa sen jälkeen arkin ohje, ja oppilaat alleviivaavat kuvauksista tärkeimmän sanan.',
  'Oppilas lukee yhden kuvauksen kerrallaan ja etsii siitä värin tai kasvupaikan. Ne kaksi asiaa rajaavat jo monta marjaa pois.');
add('2:habitats-adaptations', 'G2-380',
  '”Eläimen keho kertoo, millaisessa paikassa se elää. Nokka, jalat ja turkki ovat kuin työkaluja.”',
  'Kysy: ”Millaisen työkalun ottaisit, jos sinun pitäisi poimia siemen kapeasta raosta?” Pinsetit ja pihdit ovat hyviä vastauksia. Kenellä eläimellä on sellainen nokka? Katsokaa arkin eläimet läpi, ja sano oudot nimet ääneen.',
  'Oppilas etsii virkkeestä kehon osan, vaikka siiven tai nokan. Sitten hän katsoo, kenellä kuvien eläimistä se on sellainen.');
add('2:habitats-adaptations', 'G2-381',
  '”Tänään jokainen on tutkija, joka piirtää muistikirjaansa. Mitä kaikkea paikassa elää ja kasvaa?”',
  'Lue ääneen paikka, joka arkilla on. Oppilaat kertovat kaksi minuuttia parille, mitä siellä näkisi, kuulisi ja haistaisi. Sen jälkeen piirretään. Eläimestä riittää tarkka muoto, kuvan ei tarvitse olla kaunis.',
  'Kysy ensin: ”Kuka siellä lentää, kuka ui, kuka kävelee?” Kolmesta vastauksesta tulee kolme piirrosta.');
add('1:habitats-needs', 'G1-398',
  '”Kuka asuu missäkin? Jokaisella paikalla on oma kirjaimensa, ja eläimen alle kirjoitetaan sen kotipaikan kirjain.”',
  'Nimeä luokan neljä nurkkaa: metsä, niitty, järvi ja meri. Sano eläin, ja oppilaat osoittavat nurkkaa. Jos kädet osoittavat eri suuntiin, pyydä kahdelta perustelu. Katsokaa sitten, mikä kirjain kullakin paikalla on arkissa.',
  'Oppilas miettii, mitä eläin syö. Ruoka löytyy yleensä samasta paikasta kuin koti.');
add('1:habitats-needs', 'G1-406',
  '”Joku on eksynyt väärään paikkaan. Etsi jokaisesta kuvasta vieras, joka ei asu siellä.”',
  'Kerro lyhyt juttu: ”Metsässä kulki orava, kettu, hylje ja hirvi.” Luokka viheltää tai napsauttaa sormia, kun kuulee jotakin outoa. Mistä sen huomasi? Tehkää arkin ensimmäinen kohta yhdessä.',
  'Oppilas sanoo eläimet yksi kerrallaan ääneen: ”Asuuko tämä täällä?” Se, jonka kohdalla hän epäröi, tutkitaan viimeisenä.');
add('2:food-chains', 'G2-698',
  '”Metsässä jokainen on jonkun ruokaa. Ketjun alussa on kasvi, ja siitä edetään syöjä kerrallaan.”',
  'Kirjoita kolmelle lapulle heinä, heinäsirkka ja sammakko. Kolme oppilasta pitää lappuja taulun edessä, ja muut neuvovat heidät jonoon. Kuka syö kenet? Toinen kolmikko näyttää saman ketjun uudestaan. Lue sitten arkin ohje.',
  'Oppilas etsii ensin kasvin. Siitä hän kysyy aina saman kysymyksen: ”Kuka tätä syö?”');
add('2:moose-year', 'G2-045',
  '”Hirvi on metsän suurin eläin, ja sen vuosi on täynnä muutoksia. Mitä sille tapahtuu keväällä, kesällä, syksyllä ja talvella?”',
  'Sanokaa vuodenajat keväästä alkaen ja tehkää joka vuodenajasta yksi liike. Kysy: ”Mistä hirvi löytää ruokaa, kun maassa on lunta?” Kuuntele arvauksia, älä kerro vastausta. Lukekaa virkkeet pareittain.',
  'Oppilas etsii virkkeestä vuodenajan nimen ja ympyröi sen. Jos sitä ei ole, hän kysyy, onko silloin lunta vai lehtiä.');
add('2:bog-life', 'G2-046',
  '”Suolla maa on kuin märkä pesusieni. Siellä kasvaa ja asuu sellaisia, jotka viihtyvät kosteassa.”',
  'Kävelkää paikallanne suolla: jalka painuu, se nostetaan hitaasti, ja pitkospuilla kuljetaan peräkkäin. Kysy, miksi suolla on pitkospuut. Piirrä taululle suo sivulta katsottuna ja lukekaa arkin sanat.',
  'Kuvan oppilas lukee ylhäältä alas: mikä on aivan pinnalla, mikä sen alla? Asukkaita miettiessä auttaa kysymys, onko se kasvi vai eläin.');

// --- keho
add('2:healthy-habits-why', 'G2-379',
  '”Hyviä tapoja on helppo luetella. Tänään selvitetään, miksi niitä noudatetaan.”',
  'Pelatkaa miksi-peliä: ”Pesen kädet.” ”Miksi?” ”Jotta …” Luokka jatkaa virkkeen. Ottakaa kolme eri tapaa ja vaihtakaa joka kerta jatkajaa. Vetäkää sitten arkin ensimmäinen viiva yhdessä.',
  'Oppilas lukee tavan ja sanoo itse perään ”jotta”. Hän etsii syistä sen, joka sopii hänen omaan jatkoonsa.');
add('2:germs-and-vaccines', 'G2-800',
  '”Bakteerit ja virukset ovat niin pieniä, ettei niitä näe. Silti ne osaavat matkustaa. Tutkitaan, miten.”',
  'Leikkikää: paperilappu on näkymätön virus. Anna se yhdelle, ja hän ojentaa sen seuraavalle. Montako siirtoa ehditte puolessa minuutissa? Miten matkan olisi voinut katkaista? Lue sitten arkin ohje ja vaikeat sanat ääneen.',
  'Oppilas näyttää käsillään, mitä virkkeessä tehdään. Mitä kohtaa kosketaan, tai mihin pisarat lentävät?');
add('2:common-illnesses', 'G2-133',
  '”Taudeilla on erilaisia merkkejä. Lue kuin lääkäri: mikä kohta kehossa oireilee?”',
  'Sano vihjeitä kuten salapoliisi: ”Nenä vuotaa ja aivastuttaa.” Luokka miettii, mikä tauti sopisi. Kerro, että kenenkään ei tarvitse puhua omista sairauksistaan. Lue taudin nimet arkista ääneen.',
  'Oppilas alleviivaa kehon osan tai oireen. Sitten hän vertaa sitä jokaiseen vaihtoehtoon vuorotellen.');
add('2:protect-five-senses', 'G2-884',
  '”Silmät, korvat, iho, nenä ja kieli kertovat meille koko ajan asioita. Miten niistä pidetään huolta?”',
  'Näytä jokin suojain ilman tavaraa: laita päähäsi kuulosuojaimet, sitten aurinkolasit, sitten käsineet. Luokka arvaa, mitä suojasit. Lukekaa arkin väitteet hitaasti, ja oppilaat näyttävät mielipiteensä peukalolla ennen kuin kirjoittavat.',
  'Kysy: ”Mitä aistille voisi tapahtua, jos tekisit näin?” Oppilas vastaa ensin puhuen.');

// --- turvallisuus
add('2:road-signs', 'G2-360',
  '”Liikennemerkin väri ja muoto kertovat paljon jo kaukaa. Merkit kuuluvat ryhmiin, ja tänään ne lajitellaan.”',
  'Piirrä taululle kolmio ja kaksi ympyrää. Kysy: ”Mikä näistä voisi varoittaa, mikä kieltää, mikä määrätä?” Oppilaat perustelevat arvauksensa merkeillä, joita he muistavat kadulta. Lue arkin otsikot ääneen.',
  'Oppilas katsoo ensin vain muotoa ja väriä, vasta sitten kuvaa. Saman näköiset kuuluvat usein samaan ryhmään.');
add('2:road-signs', 'G2-361',
  '”Jokainen virke puhuu yhdestä merkistä. Lue, mitä tiellä tapahtuu, ja etsi merkki, joka sanoo saman ilman sanoja.”',
  'Esitä ilman ääntä kolme merkkiä: pysähdy, varo ja tästä saa mennä. Luokka sanoo ne ääneen. Lukekaa arkin ensimmäinen virke yhdessä, ja parit neuvottelevat ennen ympyröimistä.',
  'Oppilas etsii virkkeestä, kenestä siinä puhutaan: jalankulkijasta, pyöräilijästä vai autosta. Sama hahmo löytyy usein merkistä.');
add('2:safe-by-bus', 'G2-680',
  '”Bussi on iso ja raskas, ja sen ympärillä on paikkoja, joita kuljettaja ei näe. Mitä matkustajan kannattaa muistaa?”',
  'Tehkää tuoleista bussi: kaksi riviä ja käytävä. Kuusi oppilasta nousee kyytiin, istuu ja jää pois. Muut kertovat, mikä meni hyvin. Lukekaa sitten arkin väitteet yksi kerrallaan.',
  'Oppilas ottaa kaksi pyyhekumia: toinen on bussi, toinen on hän itse. Hän siirtää niitä ja miettii, mistä kuljettaja näkisi hänet.');
add('2:fire-useful-dangerous', 'G2-684',
  '”Tuli lämmittää ja valaisee, mutta se voi myös karata. Mietitään, mitä tuli tarvitsee ja milloin se on vaarallinen.”',
  'Piirrä taululle kaksi laatikkoa: hyötyä ja vaaraa. Oppilaat sanovat paikkoja, joissa he ovat nähneet tulen, ja luokka päättää, kumpaan ne kuuluvat. Osa sopii kumpaankin. Mitään ei sytytetä. Lue arkin ohje.',
  'Oppilas lukee alun ja kysyy: ”Saako tuli nyt lisää jotakin, vai viedäänkö siltä jotakin pois?” Siitä arvaa, mitä seuraa.');
add('2:fire-protection-school', 'G2-685',
  '”Kun hälytys soi, jokainen tietää, mitä tehdään. Siksi järjestystä harjoitellaan etukäteen, myös paperilla.”',
  'Pyydä luokkaa näyttämään, missä on ovi, josta poistutaan, ja missä lähin vihreä kyltti. Kulkekaa reitti silmät kiinni ajatuksissa. Hälytystä ei soiteta eikä luokasta lähdetä. Oppilaat lukevat sitten kaikki virkkeet, ennen kuin he numeroivat.',
  'Oppilas etsii virkkeen, josta kaikki alkaa. Sen jälkeen hän kysyy joka kerran: ”Mitä tehdään heti seuraavaksi?”');
add('2:stop-think-choose', 'G2-611',
  '”Ennen kuin teet jotakin jännittävää, on hetki aikaa. Pysähdy, mieti ja valitse vasta sitten.”',
  'Opettele kolme merkkiä: kämmen pystyssä on pysähdy, sormi ohimolla on mieti, peukku on valitse. Sano pulma: ”Löydät koulun pihalta avaimen.” Luokka tekee merkit ja kertoo valintansa vasta kolmannella. Ottakaa toinen pulma ennen arkkia.',
  'Oppilas miettii jokaisesta vaihtoehdosta, mitä minuutin päästä olisi tapahtunut. Jos jollekin kävisi huonosti, hän yliviivaa sen.');

// --- taivas ja sää
add('2:day-and-night', 'G2-368',
  '”Kun meillä on aamu, jossakin mennään nukkumaan. Se johtuu siitä, että maapallo pyörii.”',
  'Yksi oppilas on Aurinko ja seisoo paikallaan. Toinen on Maa ja pyörii hitaasti ympäri. Muut huutavat ”päivä”, kun Maan nenä osoittaa Aurinkoon, ja ”yö”, kun se osoittaa pois. Etsikää sitten arkilta Aurinko.',
  'Oppilas vetää kevyen viivan Auringosta kohti Maata. Kumpaan puoleen viiva osuu, ja kumpi jää varjoon?');
add('1:sun-earth-moon', 'G1-378',
  '”Aurinko, Maa ja Kuu ovat kaikki palloja avaruudessa, mutta ne ovat aivan erilaisia. Mikä virke sopii mihinkin?”',
  'Piirrä taululle kolme eri kokoista ympyrää. Mikä on suurin, mikä pienin? Kävelyttäkää sitten kolmea oppilasta: Maa kiertää Aurinkoa ja Kuu kiertää Maata. Lue arkin virkkeet ääneen, jos sanat ovat outoja.',
  'Oppilas lukee virkkeen kolme kertaa ja laittaa sen alkuun vuorotellen sanan Aurinko, Maa ja Kuu. Mikä kuulostaa todelta?');
add('2:polar-night-midnight-sun', 'G3-026',
  '”Suomi on pitkä maa. Pohjoisessa aurinko tekee temppuja, joita etelässä ei näe. Kaavio kertoo, milloin.”',
  'Oppilaat näyttävät käsillään auringon: joulukuussa se nousee matalalle, kesäkuussa korkealle. Kysy, miltä päivä tuntuisi ilman auringonnousua. Tutkikaa sitten kaavion värit ja kuukaudet. Mistä rivistä luet pohjoisen, mistä etelän?',
  'Oppilas panee sormen kuukauden kohdalle ja liu’uttaa sen alas oikealle riville. Väri kertoo loput.');
add('2:moon-phases', 'G2-367',
  '”Kuu on aina pyöreä, mutta näemme siitä vain sen osan, johon Aurinko paistaa. Siksi muodolla on monta nimeä.”',
  'Piirrä taululle neljä ympyrää ja väritä niistä eri osa. Lukekaa arkin sanat kuorossa. Mitä sana kasvava kertoo, mitä vähenevä? Tee käsillä kuu, joka täyttyy ja tyhjenee.',
  'Oppilas etsii helpoimmat ensin: kokonaan valoisa ja kokonaan pimeä. Lopuissa ratkaisee, kummalla puolella valo on.');
add('2:thermometer-celsius', 'G2-902',
  '”Lämpömittarissa nolla on kuin raja. Sen yläpuolella on lämmintä, alapuolella pakkasta.”',
  'Lattia on nolla. Sano ”viisi astetta pakkasta”, ja luokka kyykistyy. Sano ”kaksikymmentä astetta lämmintä”, ja kaikki kurottavat ylös. Piirrä taululle mittari ja näytä, että asteikko jatkuu nollasta alaspäin.',
  'Oppilas etsii mittarista nollan ja laskee viivat siitä alkaen, ylös tai alas. Paljonko yhdestä viivasta seuraavaan on?');

// --- vesi ja ilma
add('2:melt-freeze-back', 'G2-596',
  '”Jotkin asiat sulavat ja kovettuvat aina uudestaan. Toisista ei saa enää entistä takaisin. Kumpi on kumpi?”',
  'Olkaa voita: jääkaapissa seisotaan jäykkänä, lämpimässä valutaan hitaasti tuolille. Kylmä tulee takaisin, mitä tapahtuu? Kysy sitten: ”Voiko tuhkasta tulla taas halko?” Lukekaa arkin ensimmäinen kohta.',
  'Oppilas kertoo tapahtuman takaperin kuin elokuvan. Voisiko niin käydä oikeasti, kun lämpö vaihtuu?');
add('2:evaporation-diary', 'G2-744',
  '”Lätäkkö katoaa, vaikka kukaan ei juo sitä. Toinen luokka on mitannut, mihin vesi menee. Luetaan heidän päiväkirjaansa.”',
  'Kosketa taulua kostealla sienellä ja kirjoita viereen kellonaika. Milloin läikkä on poissa? Vilkaiskaa sitä tunnin aikana. Lukekaa sitten taulukko: mitä otsikot kertovat, mitä luvut?',
  'Oppilas lukee ensin kaksi lukua, jotka kysymys tarvitsee, ja ympyröi ne. Sitten hän miettii, kysytäänkö eroa.');
add('2:dissolving', 'G2-691',
  '”Joskus aine katoaa näkyvistä, kun sen sekoittaa veteen. Onko se todella poissa? Tätä luokka 2A on tutkinut.”',
  'Leikkikää ainetta: seisokaa ensin tiiviisti yhdessä ja hajaantukaa sitten hitaasti ympäri luokkaa. Erottaako kukaan ryhmää enää? Onko se silti huoneessa? Vettä ei tarvita. Lukekaa arkista, mitä laseihin laitettiin.',
  'Oppilas kuvittelee sekoittavansa ja odottavansa hetken. Mitä näkyisi pinnalla, mitä pohjalla, mitä keskellä?');
add('2:filter-water', 'G2-745',
  '”Likainen vesi voidaan valuttaa monen kerroksen läpi. Jokainen kerros ottaa kiinni jotakin.”',
  'Kolme oppilasta seisoo rivissä tiiviisti, kolme muuta väljästi. Pallo on kivi ja pyyhekumi on hiekanjyvä: kumpi pääsee läpi mistäkin välistä? Lukekaa sitten kuvan sanat ja muistuttakaa toisianne: suodatettua vettä ei juoda.',
  'Oppilas seuraa kuvassa sormella pisaran matkaa ylhäältä alas ja sanoo ääneen, minkä kerroksen läpi se kulkee.');
add('3:drinking-water', 'G3-067',
  '”Avaat hanan, ja vesi tulee. Matka on kuitenkin ollut pitkä. Kuvassa on koko reitti.”',
  'Kerätkää taululle kaikki, mihin koulussa tarvitaan vettä. Mistä se tulee, ja minne se menee? Lue ääneen sanat pohjavesi, vesilaitos, vesitorni ja viemäri. Jokaisesta kysytään, kuka on kuullut sen ennen.',
  'Oppilas aloittaa hanasta ja kulkee putkea taaksepäin. Pitkän sanan hän jakaa kahdeksi: vesi ja torni.');
add('2:air-takes-space', 'G2-682',
  '”Tyhjä lasi ei olekaan aivan tyhjä. Sen huomaa kokeesta, joka on piirretty arkille.”',
  'Ota käteen tyhjä muovipullo tai paperipussi ja purista. Mikä pistää vastaan? Jos kumpaakaan ei ole, puhaltakaa posket pulleiksi. Käykää sitten kokeen vaiheet läpi elein. Koe tehdään toisella kerralla oman opettajan kanssa.',
  'Oppilas tekee vaiheet ilman tavaroita: mikä otetaan ensin käteen? Numerot kirjoitetaan vasta, kun hän on päässyt loppuun asti.');
add('2:wind-is-moving-air', 'G2-071',
  '”Tuuli saa nimensä suunnasta, josta se tulee. Tuuliviiri näyttää sen.”',
  'Sopikaa, millä seinällä on pohjoinen, ja nimetkää muut kolme. Mene yhdelle seinälle ja puhalla: ”Mistä tuulee?” Luokka osoittaa sinua ja sanoo suunnan. Toistakaa kolmesti. Katsokaa sitten arkin tuuliviirin kirjaimia.',
  'Oppilas laittaa sormen nuolen kärkeen ja lukee lähimmän kirjaimen. Mikä ilmansuunta alkaa sillä?');
add('2:sink-float', 'G2-383',
  '”Kelluuko painava, uppoaako kevyt? Ei se ole niin yksinkertaista. Arvioi jokaista virkettä tarkasti.”',
  'Kysy: ”Kumpi kelluu, kolikko vai iso tukki?” Luokka äänestää peukulla. Kumpi on painavampi? Miettikää yhdessä, miksi paino ei kerro kaikkea. Lukekaa ensimmäinen virke ja sanokaa vastaus yhtä aikaa.',
  'Oppilas etsii esimerkin, joka sopii virkkeeseen, ja toisen, joka ei sovi. Yksi vastaesimerkki riittää näyttämään, että virke on tarua.');

// --- rakentaminen ja liike
add('2:pushes-change-shape-motion', 'G2-858',
  '”Kun työnnät, vedät tai törmäät, jotakin muuttuu. Vauhti, suunta tai muoto. Mikä niistä?”',
  'Vieritä palloa tai rullaa kynää pöydällä. Pysäytä se, tönäise sivulta, työnnä kovempaa. Luokka sanoo joka kerran, mitä muuttui. Rutista lopuksi paperi. Mitä sille kävi?',
  'Oppilas liikuttaa pyyhekumia niin kuin virkkeessä tehdään. Hän vertaa: millainen se oli ennen, millainen on nyt?');
add('2:describe-materials', 'G2-584',
  '”Miksi ikkuna on lasia eikä puuta? Jokaisella materiaalilla on ominaisuuksia, joita juuri siinä esineessä tarvitaan.”',
  'Pidä kädessä yhtä luokan esinettä. Luokka kerää siitä adjektiiveja: kova, sileä, taipuisa. Entä jos se olisi tehty paperista tai kumista? Lukekaa sitten arkin sanat ja selittäkää yhdessä läpinäkyvä ja jäykkä.',
  'Oppilas koskettaa luokassa jotakin samaa materiaalia. Mitä sormet huomaavat? Sen sanan hän etsii vaihtoehdoista.');
add('2:best-material', 'G2-585',
  '”Kun tarvitaan paras materiaali, arvaus ei riitä. Luokka 2B teki kokeen. Luetaan, mitä he saivat selville.”',
  'Kysy: ”Mistä huomaisit, että takki päästää sateen läpi?” Lukekaa taulukon otsikko ja yksi rivi yhdessä. Mitä luku kertoo: menikö vettä paljon vai vähän läpi? Oppilaat selittävät toisen rivin parilleen.',
  'Oppilas peittää muut rivit paperilla. Hän sanoo kokonaisen virkkeen: ”Tästä kankaasta meni läpi …”');
add('2:simple-machines', 'G2-746',
  '”Kone ei aina tarvitse sähköä. Vipu, pyörä ja kalteva taso ovat koneita, jotka auttavat meitä joka päivä.”',
  'Pane viivoitin kynän päälle keinulaudaksi ja nosta pyyhekumi painamalla toista päätä. Mikä keventyi? Etsikää luokasta jotakin, jossa on pyörät. Kirjoita taululle kolmen koneen nimet, ja lukekaa ne.',
  'Oppilas esittää liikkeen: vääntääkö, rullaako vai nouseeko hän ylös loivaa mäkeä?');
add('2:rolling-vehicles', 'G2-701',
  '”Hyvä keksijä mittaa, muuttaa yhtä asiaa ja mittaa uudestaan. Arkilla on yhden keksijän tulokset.”',
  'Vieritä kynää kaltevalta kirjalta. Mitä kannattaisi muuttaa, jotta se kulkisi pidemmälle? Muuta vain kirjan kaltevuutta ja kokeile taas. Lukekaa sitten arkin luvut yksiköineen, sentit mukaan.',
  'Oppilas kirjoittaa kaksi mittaa allekkain. Sana ”pidempi” kertoo, että luvut kuuluu vähentää toisistaan.');
add('2:take-apart-build', 'G2-586',
  '”Esineessä on monta osaa, ja jokaisella on oma työnsä. Kun sen tietää, rikkinäisestä voi tehdä vielä jotakin.”',
  'Katsokaa kuulakärkikynää, teroitinta tai penaalia, mutta älkää purkako sitä. Montako osaa näkyy? Mitä tapahtuisi, jos yksi puuttuisi? Oppilaat lukevat arkin osat ja miettivät, missä ovat nähneet ne.',
  'Oppilas liikuttaa kättään niin kuin osa liikkuu: kääntyykö se, painuuko se vai pitääkö se kiinni?');

// --- ruoka
add('2:where-it-comes-from', 'G3-718',
  '”Ruoka ei synny kaupassa. Se on kasvanut pellolla, puussa tai metsässä, joskus hyvin kaukana.”',
  'Sano ruoka, ja luokka näyttää kasvupaikan: puu on kädet ylhäällä, pelto on kädet vaakasuorassa, metsä on sormet puina. Kokeile kauraa, luumua ja sieniä. Lue sitten arkin ruoat ääneen.',
  'Oppilas kuvittelee korjaavansa satoa. Kumartuuko hän maahan vai kurottaako hän ylös?');
add('2:plant-parts', 'G2-363',
  '”Kun syömme kasvista, syömme siitä vain jonkin osan. Se voi olla juuri, varsi, lehti, kukka, hedelmä tai siemen.”',
  'Piirrä taululle kasvi maanpinnan kanssa ja nimetkää sen osat. Kysy: ”Mikä osa on maan alla?” Tehkää arkin ensimmäinen ruoka yhdessä. Tomaatti ja kurkku ovat kasvitieteessä hedelmiä, vaikka keittiössä puhutaan vihanneksista.',
  'Oppilas miettii, missä kohdassa kasvia ruoka on ollut. Jos sen sisällä on siemeniä, se on hedelmä.');
add('2:from-milk-to-cheese', 'G2-123',
  '”Samasta maidosta tehdään monta eri ruokaa. Ratkaisevaa on, mitä maidolle tehdään.”',
  'Esittäkää työvaiheet ilman tavaroita: lypsetään, sekoitetaan, puristetaan, odotetaan. Kuka tietää, mitä meijerissä tehdään? Selitä sanat kerma ja hera: kerma nousee maidon pinnalle, hera valuu juustosta pois.',
  'Oppilas etsii ensimmäisen ja viimeisen vaiheen. Välissä olevat hän lukee kahdessa järjestyksessä ja valitsee sen, joka onnistuisi.');
add('2:fish-of-the-lake', 'G2-047',
  '”Ahven, hauki ja muikku uivat samassa järvessä, mutta ne tunnistaa helposti, kun tietää, mitä katsoa.”',
  'Piirrä taululle kala, ja oppilaat neuvovat, mitä siitä vielä puuttuu: evät, pyrstö, suomut. Piirrä päähän kidus ja kerro, että kala hengittää kiduksilla. Lue kalojen nimet arkista.',
  'Oppilas valitsee yhden piirteen: raidat, kuono tai koko. Hän katsoo vain sitä jokaisesta kalasta.');
add('2:nutrients-and-healthier-choices', 'G2-803',
  '”Keho saa ruoasta monenlaista: energiaa, rakennusaineita ja vitamiineja. Siksi syödään monipuolisesti.”',
  'Lukekaa arkin tietolaatikko kahteen kertaan. Keksikää joka sanalle liike: energia juoksee paikallaan, rakennusaine näyttää pituutta, vitamiini on kilpi. Mikään ruoka ei ole kielletty eikä kenenkään eväistä puhuta.',
  'Oppilas palaa tietolaatikkoon ja etsii siitä saman sanan kuin otsikossa. Sitten hän päättää yhden ruoan kerrallaan.');

// --- kestävä arki
add('2:materials', 'G2-348',
  '”Joka rivillä yksi esine on eri ainetta kuin muut. Älä mieti, mihin esineitä käytetään, vaan mistä ne on tehty.”',
  'Nosta esiin kynä, vihko ja viivoitin tai muu kolmikko, jossa yksi on eri materiaalia. Luokka sanoo, mikä ei kuulu joukkoon. Minkä keräysastian kukin saisi? Nimetkää sitten arkin ensimmäisen rivin kuvat.',
  'Oppilas sanoo jokaisen kuvan kohdalla: ”Tämä on lasia, tämä on …” Kolme samaa löytyy korvalla.');
add('2:avoid-waste', 'G2-693',
  '”Luokka 2B laski roskansa kahdella retkellä. Mitä heille selvisi? Taulukko kertoo.”',
  'Kysy, mitä roskia eväistä tavallisesti jää. Mitä niistä ei syntyisi, jos eväät pakattaisiin toisin? Kenenkään eväitä ei arvioida. Lukekaa taulukon rivi yhdessä ja näyttäkää, mistä ensimmäisen retken luvut löytyvät.',
  'Oppilas seuraa riviä yhdellä sormella ja saraketta toisella. Sormet kohtaavat oikean luvun kohdalla.');
add('2:reduce-reuse-recycle-replant', 'G2-885',
  '”Paras roska on se, jota ei koskaan synny. Vähennän, käytän uudelleen, kierrätän: missä on ero?”',
  'Näytä käytetty paperi. Jos piirrät sen kääntöpuolelle, käytät sen uudelleen. Jos viet sen keräykseen, se kierrätetään. Jos et ota uutta paperia turhaan, vähennät. Oppilaat keksivät samat kolme asiaa kynästä.',
  'Kysy: ”Onko tavara vielä sama tavara?” Jos on, sitä käytetään uudelleen. Jos siitä tehdään uutta ainetta, se kierrätetään.');
add('2:what-rots', 'G2-023',
  '”Metsässä kukaan ei siivoa, ja silti lehdet häviävät. Maassa on pieniä auttajia töissä.”',
  'Kysy: ”Mitä omenankaralle tapahtuu, jos se jää syksyllä maahan? Entä muovipussille?” Parit miettivät minuutin. Kerro, että arvaukseksi kelpaa oma ajatus: tutkijakin arvaa ensin. Lue auttajien nimet ääneen.',
  'Oppilas pohtii, onko aine tullut luonnosta vai tehtaasta. Entä kuka voisi syödä sitä?');
add('2:save-water-energy', 'G2-694',
  '”Sähkö tulee pistorasiasta, mutta ei synny siellä. Seurataan sen matkaa.”',
  'Seisokaa rivissä. Ensimmäinen on tuuli, viimeinen on lamppu. Kun tuuli puhaltaa, liike kulkee kädestä käteen, ja lamppu syttyy. Mitä tapahtuu, jos yksi laskee kätensä? Lukekaa arkin virkkeet.',
  'Oppilas kysyy jokaisen virkkeen kohdalla: ”Mitä piti tapahtua juuri ennen tätä?”');

// --- kevät ja elämä
add('2:plants-light-water', 'G2-903',
  '”Mitä kasvi tarvitsee voidakseen hyvin? Sen saa selville, kun ottaa siltä yhden asian kerrallaan pois.”',
  'Olkaa krasseja: valossa ja kosteassa seistään suorana, kuivassa nuokutaan, pimeässä kurkotetaan pitkälle etsimään valoa. Kysy, miksi kokeessa on monta astiaa eikä vain yksi. Lukekaa arkin tehtävä.',
  'Oppilas muistelee, millaista jokainen asento oli äsken leikissä. Mitä siltä kasvilta puuttui?');
add('2:plant-parts', 'G2-364',
  '”Kasvi näyttää seisovan paikallaan, mutta sen osat tekevät koko ajan töitä. Kuka tekee mitäkin?”',
  'Viisi oppilasta on kasvi: yksi juuri, yksi varsi, yksi lehti, yksi kukka ja yksi siemen. Muut miettivät, mitä kasvilta puuttuisi, jos jokin osa istuutuisi. Etsikää sitten arkista ensimmäinen numero.',
  'Oppilas etsii lapusta verbin: ottaa, pitää, valmistaa. Missä kohdassa kasvia sellaista työtä voi tehdä?');
add('2:life-cycles', 'G2-365',
  '”Perhosella on neljä vaihetta, ja jokaisella on nimi. Sanapankissa on yksi nimi, joka kuuluu jollekin toiselle eläimelle.”',
  'Tehkää vaiheet sormilla puhumatta, ja luokka nimeää ne. Mikä sana sanapankissa kuulostaa vieraalta? Älkää vielä vastatko, vaan antakaa kaikkien etsiä. Muistuta kirjoittamaan sana kirjain kirjaimelta oikein.',
  'Oppilas aloittaa vaiheesta, jonka hän tunnistaa varmasti, ja etenee nuolen tai rivin suuntaan. Käytetyn sanan hän yliviivaa.');
add('2:be-a-pollinator', 'G2-601',
  '”Kimalainen hakee kukasta ruokaa ja tekee samalla kukalle palveluksen. Mikä se on?”',
  'Oppilaat pitävät kämmeniä kukkina. Lennätä sormea kukasta kukkaan ja surise. Mitä jalkoihin tarttui, mitä seuraavaan kukkaan putosi? Lukekaa sana siitepöly ja jakakaa se kahtia. Sitten jokainen lukee kaikki virkkeet hiljaa.',
  'Oppilas etsii virkkeen, jossa kimalainen saapuu ensimmäisen kerran. Hän siirtää sormeaan kukasta toiseen ja lukee, kunnes tarina etenee.');
add('2:small-animals-in-the-grass', 'G2-743',
  '”Ruohikossa on vilkasta liikennettä. Jalkojen määrä paljastaa, kuka on hyönteinen.”',
  'Lukekaa arkin tietolaatikko. Kolme oppilasta seisoo vierekkäin: montako jalkaa heillä on yhteensä? Entä jos he olisivat yksi hyönteinen? Miten sen voi laskea nopeasti?',
  'Laskussa auttaa piirros: iso soikio ja siihen jalat viivoina. Kuvauksessa oppilas alleviivaa sanan, joka kertoo, mitä eläin tekee.');
add('2:meadow-plants', 'G2-696',
  '”Niityn kukat erottaa toisistaan, kun katsoo tarkasti väriä, muotoa ja lehtiä. Kuvassa on kuusi kasvia nimineen.”',
  'Ajattele yhtä kasvia ja anna kaksi vihjettä: ensin väri, sitten muoto. Luokka osoittaa kuvaa ja sanoo nimen. Oppilas antaa seuraavan vihjeen. Sen jälkeen luetaan arkin kuvaukset itse.',
  'Oppilas etsii kuvauksesta värin ja peittää sormilla muun väriset kasvit. Jäljelle jääviä hän vertaa muotoon.');
add('2:seeds-on-the-move', 'G2-600',
  '”Kasvi ei voi kävellä, mutta sen siemen voi matkustaa. Yksi lentää, toinen kelluu, kolmas saa kyydin.”',
  'Pudota paperi rutattuna ja sitten sileänä. Kumpi leijui kauemmin? Taita kolmas niin, että se pyörii. Millaisella siemenellä olisi samanlainen muoto? Lukekaa sitten arkin siementen nimet ääneen.',
  'Oppilas katsoo siemenen muotoa: onko siinä siipi, haituvia vai kova kuori? Muoto vihjaa matkustustavasta.');

// --- kartta
add('2:cardinal-directions', 'G2-369',
  '”Kun tietää, missä pohjoinen on, löytää kaikki muutkin ilmansuunnat. Järjestys pysyy samana, vaikka ruusu kääntyisi.”',
  'Seisokaa. Yksi seinä on pohjoinen, ja sieltä kierretään myötäpäivään: itä, etelä, länsi. Kääntykää ja sanokaa suunta. Vaihda sitten pohjoisen paikkaa. Missä itä on nyt? Kirjoita taululle P, I, E ja L.',
  'Oppilas kääntää arkkia, kunnes oranssi kärki osoittaa ylös. Sitten hän kiertää sormella myötäpäivään.');
add('2:cardinal-directions', 'G2-371',
  '”Lähdetään kartalle. Aloita ensimmäisestä kuvasta, kulje annettuun suuntaan ja katso, mitä vastaan tulee.”',
  'Laittakaa sormi keskelle pulpettia. Sano ”pohjoiseen”, ”länteen”, ja sormi liikkuu. Lukekaa karttamerkit: mikä merkki on lampi, mikä talo? Etsikää yhdessä ensimmäisen tehtävän lähtöpaikka.',
  'Oppilas osoittaa lähtöpaikkaa toisella kädellä ja suuntaa toisella. Hän ei käännä karttaa, vaan sormeaan.');
add('2:map-key-route', 'G2-833',
  '”Suunnistaja lukee karttaa kuin kirjaa. Jokainen merkki on yksi sana.”',
  'Piirrä taululle kolme karttamerkkiä: pisteistä polku, sinisellä järvi ja neliönä talo. Luokka arvaa, mitä ne ovat. Tutkikaa sitten arkin kartalta lähtöpaikka ja rastien numerot. Tietolaatikon merkki luetaan yhdessä.',
  'Oppilas lukee paikan nimen ja etsii kartalta vain sen merkin. Vasta sitten hän katsoo, mikä numero on vieressä.');

module.exports = { loc: 'fi', points: P };
