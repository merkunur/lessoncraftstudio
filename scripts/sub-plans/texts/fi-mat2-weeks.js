'use strict';
/**
 * Finnish sub lessons (sijaistunnit), matematiikka 2. luokka: the texts by worksheet type (2026-12-25). Every text is true of ALL pages of
 * its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as sinä, ” … ” is what is said to
 * the class. The types that 1. luokka also uses have their text in fi-mat1-weeks.js (one owner). Merged by apply-texts.js.
 */
const T = (say, first, stuck) => ({ say, first, stuck });
const P = {};
const add = (point, type, say, first, stuck) => { (P[point] = P[point] || { byType: {} }).byType[type] = T(say, first, stuck); };

// --- aamun lyhyet tehtävät
add('1:one-ten-more-less', 'G1-131',
  '”Keskellä on luku. Kirjoita vasemmalle luku, joka on yhden pienempi, ja oikealle luku, joka on yhden suurempi.”',
  'Kirjoita taululle 30 ja sen kummallekin puolelle tyhjä ruutu. ”Mikä luku tulee juuri ennen kolmeakymmentä?” Tasakymmenen kohdalla moni miettii hetken, joten sanokaa luvut 28–32 ääneen yhdessä.',
  'Oppilas laskee ääneen muutaman luvun edeltä keskimmäiseen lukuun asti ja vielä yhden eteenpäin. Naapurit kuulee silloin itse.');
add('1:one-ten-more-less', 'G1-132',
  '”Nyt luku muuttuu kymmenellä. Vasemmalle tulee luku, joka on kymmenen pienempi, oikealle luku, joka on kymmenen suurempi. Katso, mikä numero pysyy samana.”',
  'Kirjoita taululle 46 ja pyydä luokkaa sanomaan luvut 36, 46 ja 56 ääneen. ”Mikä muuttui? Mikä ei muuttunut?”',
  'Anna satataulu. Oppilas laittaa sormen luvun päälle ja siirtää sen yhden ruudun ylös tai alas.');
add('1:doubles-halves', 'G1-298',
  '”Tuplassa on kaksi kertaa sama luku. Kirjoita tupla.”',
  'Sano luku, ja luokka vastaa tuplalla yhteen ääneen: 3, 5, 6, 10. Kysy lopuksi toisin päin: ”Tupla on neljätoista. Mikä luku oli?”',
  'Oppilas näyttää luvun kaksi kertaa sormilla tai kirjoittaa sen kahdesti allekkain ja laskee yhteen. Kuudesta ylöspäin auttavat viitoset: 7 + 7 on 5 + 5 ja 2 + 2.');
add('1:doubles-halves', 'G1-299',
  '”Tänään puolitetaan. Luku jaetaan kahteen yhtä suureen osaan.”',
  'Pyydä kuusi oppilasta eteen ja jaa heidät kahteen yhtä suureen ryhmään. ”Puolet kuudesta on kolme.” Kysy sitten, mistä tuplasta 16 tulee.',
  'Oppilas siirtää kahteen kasaan yhden pyyhekumin tai napin kerrallaan, vuorotellen kumpaankin, kunnes määrä on jaettu.');
add('1:fluency-within-20', 'G1-561',
  '”Jokaisessa kohdassa on pieni lasku ja iso lasku. Laske pieni ensin. Mitä huomaat, kun lasket ison?”',
  'Kirjoita taululle 3 + 4 ja sen alle 13 + 4. ”Mikä näissä on samaa? Mitä uutta toisessa on?” Antakaa yhden oppilaan selittää, miksi ison laskun vastaus on kymmenen suurempi.',
  'Oppilas peittää ison laskun alusta numeron 1, joka tarkoittaa kymmentä. Hän laskee ensin sen, mikä näkyy, ja lisää lopuksi kymmenen.');
add('1:doubles-halves', 'G1-451',
  '”Arkilla on kaksi konetta. Tuplakone antaa luvun kahteen kertaan, puolituskone antaa siitä puolet. Täytä tyhjät ruudut. Joskus puuttuu se luku, joka meni sisään.”',
  'Ole itse tuplakone: oppilas sanoo luvun, sinä sanot tuplan. Vaihtakaa sitten: sinä sanot, mitä koneesta tuli ulos, ja luokka keksii, mitä sinne meni.',
  'Kahden numeron luvussa oppilas tuplaa tai puolittaa ensin kymmenet, sitten ykköset. Esimerkiksi 24: kaksikymmentä ja kaksikymmentä, neljä ja neljä.');
add('1:mental-math-to-100', 'G1-559',
  '”Arkilla on vain vähennyslaskuja. Vain ykköset muuttuvat, kymmenet pysyvät paikoillaan.”',
  'Kirjoita taululle 8 − 6, 28 − 6 ja 58 − 6 allekkain. ”Mitä huomaat vastauksista?”',
  'Oppilas alleviivaa laskusta ykköset ja laskee ne ensin. Kymmenet hän vain kirjoittaa vastauksen eteen.');
add('1:mental-math-to-100', 'G1-558',
  '”Nyt vähennetään kokonaisia kymmeniä. Ykköset eivät muutu lainkaan. Laske päässä.”',
  'Pyydä neljä oppilasta näyttämään kaikki sormensa ja yksi näyttämään kolme sormea: 43. Kun kaksi kymmenen sormen oppilasta istuutuu, jää 23. Kirjoita lasku 43 − 20 taululle.',
  'Oppilas piirtää jokaisesta kymmenestä viivan ja jokaisesta ykkösestä pisteen. Viivoja hän pyyhkii pois, pisteet jäävät.');
add('1:mental-math-to-100', 'G1-446',
  '”Arkilla on kaikenlaisia laskuja sataan asti. Mieti jokaisessa, kumpi muuttuu: kymmenet, ykköset vai molemmat. Laske sitten päässä.”',
  'Kirjoita taululle 47 + 6. ”Montako puuttuu viidestäkymmenestä? Kolme. Sitten vielä kolme.” Pyydä toista laskutapaa joltakulta, joka ajatteli toisin.',
  'Anna satataulu. Kymmenet ovat hyppyjä alas tai ylös, ykköset askelia oikealle tai vasemmalle.');
add('2:skip-count-3-4', 'G2-207',
  '”Rivillä luvut kasvavat aina kolmella. Osa luvuista puuttuu. Kirjoita ne.”',
  'Laskekaa kolmen välein taputtaen: yksi, kaksi, KOLME, neljä, viisi, KUUSI. Sanokaa sitten vain joka kolmas luku. Arkin rivit eivät ala kolmesta, mutta hyppy on silti kolme.',
  'Oppilas lisää edelliseen lukuun kolme sormilla. Jos puuttuva luku on rivin alussa, hän kulkee taaksepäin ja ottaa kolme pois.');
add('2:skip-count-3-4', 'G2-208',
  '”Tänään hypätään neljän välein. Etsi rivistä kaksi peräkkäistä lukua ja tarkista, että väli on neljä. Kirjoita sitten puuttuvat.”',
  'Kysy, montako jalkaa on yhdellä pulpetilla, kahdella, kolmella. Kirjoita 4, 8, 12 taululle ja jatkakaa yhdessä kahteenkymmeneen.',
  'Neljä on kaksi kakkosta. Oppilas lisää ensin kaksi ja sitten vielä kaksi.');
add('2:hundreds-chart-moves', 'G2-321',
  '”Aloita luvusta ja seuraa nuolia satataulussa. Alas on kymmenen enemmän, ylös kymmenen vähemmän. Oikealle on yksi enemmän, vasemmalle yksi vähemmän. Mihin lukuun päädyt?”',
  'Näyttäkää suunnat käsillä ja sanokaa samalla: alas plus kymmenen, ylös miinus kymmenen, oikealle plus yksi, vasemmalle miinus yksi. Kulkekaa yhdessä luvusta 34 yksi nuoli alas ja yksi oikealle: 44, 45.',
  'Oppilas kirjoittaa luvun jokaisen nuolen jälkeen paperin reunaan eikä yritä muistaa kaikkea kerralla.');
add('2:odd-even', 'G2-218',
  '”Etsitään parittomia lukuja. Katso jokaisesta luvusta vain viimeinen numero. Ympyröi luku, jos se on pariton.”',
  'Kerratkaa parittomat ykköset: 1, 3, 5, 7, 9. Kirjoita taululle 38 ja 83. ”Samat numerot, mutta vain toinen on pariton. Kumpi, ja mistä sen näkee?”',
  'Oppilas alleviivaa luvun viimeisen numeron ja miettii, jäisikö siitä määrästä joku ilman paria.');
add('2:odd-even', 'G2-352',
  '”Katso luvun ykkösiä. Onko luku parillinen vai pariton? Rastita ympyrä oikean sanan alta.”',
  'Pyydä seitsemän oppilasta menemään pareittain. Yksi jää ilman paria, joten seitsemän on pariton. Kirjoita taululle 27 ja 70 ja kysy kummastakin, mikä numero kertoo vastauksen.',
  'Oppilas peittää kymmenet sormella ja piirtää ykköset palloina kahteen riviin. Jos pallo jää yksin, luku on pariton.');
add('3:times-tables', 'G3-364',
  '”Arkilla on kahden kertotaulu. Laske kertolaskut ja kirjoita puuttuvat luvut. Muista: kaksi kertaa luku on sama kuin luvun tupla.”',
  'Laskekaa yhdessä kahden välein kahteenkymmeneen ja nostakaa joka luvulla yksi sormi. Kun sormia on kuusi, ollaan luvussa kaksitoista: 6 · 2 = 12.',
  'Oppilas miettii laskun tuplana. 2 · 8 on kahdeksan ja kahdeksan.');

// --- tunnin pääosa
add('1:fluency-within-20', 'G1-439',
  '”Tänään jokainen lasku tehdään kahdella hypyllä. Ensimmäinen hyppy vie täyteen kymmeneen, toinen hyppy on se, mitä jäi. Täytä ruudut.”',
  'Piirrä taululle lukusuora ja laskekaa 8 + 5. ”Kahdeksasta kymmeneen on kaksi. Viidestä jää kolme.” Piirrä hypyt kaarina. Tehkää sitten 14 − 6: ensin neljä pois, sitten kaksi.',
  'Kysy vain ensimmäistä hyppyä: ”Montako puuttuu kymmenestä?” Kun se on kirjoitettu, oppilas jakaa lisättävän luvun sormilla kahteen osaan.');
add('2:bundle-ten-ones', 'G1-560',
  '”Laske aina kymmenen ja ympyröi ne yhdeksi nipuksi. Kirjoita lopuksi, montako kymmentä tuli ja montako ykköstä jäi yli.”',
  'Pudota pöydälle kourallinen kyniä ja kysy, miten ne saisi laskettua nopeasti ja varmasti. Niputtakaa kymmenen yhteen kuminauhalla ja sanokaa määrä kymmeninä ja ykkösinä.',
  'Oppilas vetää viivan jokaisen laskemansa yli ja sanoo luvut ääneen. Kympin kohdalla hän pysähtyy ja piirtää ympyrän.');
add('2:number-line-not-from-zero', 'G2-305',
  '”Tämä lukusuora ei ala nollasta. Katso ensin merkityt luvut. Laske siitä lähimmästä luvusta, joka on jo kirjoitettu, ja kirjoita, minkä luvun kohdalla nuoli on.”',
  'Piirrä taululle lukusuora, jossa on luvut 70, 75 ja 80 ja välissä pienet viivat. Osoita viivaa heti luvun 75 jälkeen. ”Mikä luku on tässä? Mistä aloitit?”',
  'Oppilas laittaa sormen lähimmälle kirjoitetulle luvulle ja sanoo jokaisen pienen viivan kohdalla seuraavan luvun ääneen.');
add('1:open-number-line', 'G1-438',
  '”Viivalla ei ole vielä yhtään lukua. Kirjoita siihen luku, josta aloitat, ja piirrä sitten omat hyppysi. Kirjoita lopuksi vastaus.”',
  'Laskekaa taululla 36 + 27: aloitusluku 36, kaksi kymmenen hyppyä ja vielä seitsemän. Kysy, kuka hyppäisi toisin. Eri hypyt ovat hyviä, kun ne vievät samaan lukuun.',
  'Oppilas hyppää kymmenen kerrallaan ja kirjoittaa luvun jokaisen hypyn jälkeen viivan alle. Ykköset hän hyppää viimeiseksi.');
add('2:add-with-blocks', 'G1-573',
  '”Viiva on kymmenen ja piste on yksi. Kun pisteitä on kymmenen, ne vaihdetaan yhdeksi viivaksi. Laske lopuksi viivat ja pisteet.”',
  'Piirrä taululle taulukko ja siihen 26 + 17: kaksi viivaa ja kuusi pistettä, yksi viiva ja seitsemän pistettä. Yksi oppilas ympyröi kymmenen pistettä ja piirtää niiden tilalle viivan. ”Montako kymmentä on nyt? Montako ykköstä jäi?”',
  'Oppilas piirtää pisteet viiden ryhmiin. Silloin kymmenen on helppo nähdä eikä mitään tarvitse laskea uudelleen.');
add('2:subtract-with-blocks', 'G2-513',
  '”Katso ensin ykkösiä. Riittävätkö ne? Rastita kyllä tai ei. Jos ne eivät riitä, vaihda yksi viiva kymmeneksi pisteeksi ja ota vasta sitten pois.”',
  'Piirrä taululle luku 42: neljä viivaa ja kaksi pistettä. Pitäisi ottaa pois 15. ”Voinko ottaa viisi pistettä? En, on vain kaksi.” Pyyhi yksi viiva, piirrä tilalle kymmenen pistettä ja ota sitten pois.',
  'Oppilas sanoo ääneen kaksi lukua: montako pistettä on ja montako pitää ottaa. Vasta sen jälkeen hän päättää, vaihdetaanko.');
add('2:equal-groups-times', 'G2-209',
  '”Jokaisessa renkaassa on yhtä monta. Yhteenlaskussa on siksi monta kertaa sama luku. Laske yhteen ja kirjoita summa.”',
  'Pyydä kolme oppilasta nostamaan molemmat kätensä ylös: kaksi kättä, kolme kertaa. Kirjoita 2 + 2 + 2 = 6 ja sen viereen 3 · 2 = 6. Molemmat kertovat saman asian.',
  'Oppilas laskee ensimmäisen renkaan ja jatkaa siitä seuraavaan aloittamatta alusta. Välisumman hän kirjoittaa renkaan viereen.');
add('2:arrays', 'G2-211',
  '”Laske ensin, montako riviä on. Laske sitten, montako on yhdessä rivissä. Kirjoita tulo.”',
  'Piirrä taululle kolme riviä, joissa on neljä palloa. ”Rivejä on kolme, joka rivillä on neljä. Kolme kertaa neljä on kaksitoista.” Näytä kädellä, että rivi kulkee vaakasuoraan.',
  'Oppilas peittää kuvan paperilla ja paljastaa rivin kerrallaan. Joka rivin kohdalla hän sanoo, montako niitä on siihen mennessä.');
add('2:bar-graphs', 'G2-237',
  '”Laskuissa on kuvia lukujen paikalla. Lue pylväästä, montako kutakin on. Laske sitten luvuilla.”',
  'Lukekaa yhdestä pylväästä yhdessä: sormi pylvään yläreunaan ja siitä suoraan vasemmalle lukuun. Näytä, mihin kohtaan alareunassa pylvään kuva on piirretty.',
  'Oppilas kirjoittaa luvun jokaisen pylvään päälle ennen laskemista. Sitten hän kirjoittaa luvut myös laskun kuvien päälle.');
add('2:scaled-pictograph', 'G2-238',
  '”Huomaa: yksi kuva ei tarkoita yhtä vaan kahta! Laske rivin kuvat kahden välein ja kirjoita, montako niitä oikeasti on.”',
  'Piirrä taululle kolme tähteä ja kirjoita: tähti = 2. ”Montako tähdet tarkoittavat yhteensä?” Laskekaa osoittaen: kaksi, neljä, kuusi. Näytä arkilta, että rivin alussa kehyksessä oleva kuva on vain rivin nimi: sitä ei lasketa.',
  'Oppilas kirjoittaa jokaisen kuvan alle luvun 2 ja laskee kakkoset yhteen.');
add('3:muldiv-word-problems', 'G3-371',
  '”Lue tarina ja katso kuvaa. Montako ryhmää on? Montako on yhdessä ryhmässä? Laske, montako niitä on yhteensä.”',
  'Kerro oma tarina: neljällä pulpetilla on kullakin kolme kynää. Yksi oppilas piirtää sen taululle, toinen sanoo kertolaskun 4 · 3.',
  'Oppilas laskee kuvasta ryhmä kerrallaan ja sanoo, montako niitä on siihen mennessä. Sitten hän etsii tarinasta samat kaksi lukua.');
add('2:share-and-group', 'G2-216',
  '”Kasa jaetaan laatikoihin niin, että jokaiseen tulee yhtä monta. Kirjoita, montako yhteen laatikkoon tulee.”',
  'Jaa kahdeksan paperilappua neljälle oppilaalle yksi kerrallaan kiertäen. ”Montako kukin sai?” Kirjoita 8 : 4 = 2 ja lukekaa se: kahdeksan jaettuna neljällä on kaksi.',
  'Oppilas piirtää jokaiseen laatikkoon yhden viivan vuorotellen ja yliviivaa samalla yhden kuvan kasasta. Lopuksi hän laskee yhden laatikon viivat.');
add('3:mult-div-relationship', 'G3-312',
  '”Ruudukko kuuluu laskuun. Toinen luku on jo näkyvissä. Kirjoita se luku, joka puuttuu.”',
  'Piirrä taululle ruudukko, jossa on kaksi riviä ja viisi ruutua rivillä. Kirjoita sen alle ? · 5 = 10. ”Mitä puuttuva luku kertoo? Se kertoo, montako riviä on.”',
  'Oppilas vetää sormella jokaisen rivin yli ja laskee rivit. Tarkistukseksi hän laskee ruudut rivi riviltä.');
add('2:equal-shares-shapes', 'G2-229',
  '”Murtoluvun alempi numero kertoo, moneenko yhtä suureen osaan kuvio on jaettu. Ylempi kertoo, montako osaa väritetään.”',
  'Piirrä taululle suorakulmio ja jaa se neljään yhtä suureen osaan. Kirjoita 3/4 ja väritä kolme osaa. ”Montako osaa jäi värittämättä? Mikä murto-osa se on?”',
  'Oppilas laskee ensin kuvion kaikki osat ja vertaa määrää alempaan numeroon. Sitten hän lukee ylemmän numeron ja värittää niin monta.');
add('2:fraction-of-a-set', 'G2-233',
  '”Tällä kertaa otetaan murto-osa joukosta. Jos kysytään kolmasosaa, jaa kuvat kolmeen yhtä suureen ryhmään ja ympyröi yksi ryhmä.”',
  'Pyydä kahdeksan oppilasta seisomaan. ”Neljäsosa heistä saa istuutua. Miten selvitämme, montako?” Oppilaat menevät neljään yhtä suureen ryhmään, ja yksi ryhmä istuutuu.',
  'Oppilas merkitsee kuvat numeroilla vuorotellen, esimerkiksi 1, 2, 3, 1, 2, 3. Kaikki ykköset ovat yksi yhtä suuri osa.');
add('2:time-5-min-quarter', 'G2-249',
  '”Lue ensin lyhyt viisari: mikä tunti on menossa? Lue sitten pitkä viisari viiden minuutin hypyin. Ympyröi oikea aika.”',
  'Laskekaa kellotaulun ympäri viiden minuutin hypyin viiteenkymmeneenviiteen. Kerro, että kello 7.45 on varttia vaille kahdeksan.',
  'Oppilas kirjoittaa minuutit kellon ulkopuolelle: ykkösen kohdalle 5, kakkosen kohdalle 10 ja niin edelleen. Lyhyestä viisarista hän ottaa luvun, jonka viisari on jo ohittanut.');
add('3:time-12-24', 'G3-355',
  '”Sama aika voidaan sanoa kahdella tavalla: kello kolme iltapäivällä on 15.00. Lue aika ja ympyröi toinen tapa sanoa se.”',
  'Kysy, mitä kello on, kun koulu päättyy. Kirjoittakaa se kahdella tavalla. Sopikaa sääntö: iltapäivällä ja illalla lisätään kaksitoista tuntia, aamulla ei lisätä mitään.',
  'Oppilas päättää ensin, onko aamu vai ilta. Jos luku on suurempi kuin 12, siitä vähennetään 12, ja aika on iltapäivää tai iltaa.');
add('2:mass-grams', 'G2-261',
  '”Vaa’alla on esine ja sen toisella puolella punnuksia. Laske punnukset yhteen. Niin monta grammaa esine painaa.”',
  'Kirjoita taululle 200 g, 200 g ja 50 g. Laskekaa suurimmasta alkaen: kaksisataa, neljäsataa, neljäsataaviisikymmentä. Kysy, miten vaa’asta näkee, että se on tasapainossa.',
  'Oppilas yliviivaa punnuksen heti, kun on laskenut sen mukaan, ja kirjoittaa välisumman viereen.');
add('2:compare-lengths', 'G2-518',
  '”Tehtävissä on pituuksia. Kirjoita palkkiin kaksi pituutta, jotka tiedät, ja kysymysmerkki siihen, mitä etsit. Kirjoita sitten lasku ja vastaus.”',
  'Kerro, että naru on 40 cm ja siitä leikataan 15 cm. Piirrä taululle pitkä palkki ja sen alle kaksi osaa. ”Mikä pituus kuuluu ylös? Mikä alas? Mitä emme tiedä?”',
  'Oppilas piirtää tarinasta ensin viivan paperille ja merkitsee pituudet siihen. Koko pituus kuuluu ylempään palkkiin, osat alempaan.');

// --- luvut, kuviot, kello
add('1:shape-attributes', 'G1-383',
  '”Jokin kuvio kertoo itsestään arvoituksen. Lue se loppuun asti ja ympyröi kuvion nimi.”',
  'Lue arvoitus: ”Minulla on neljä yhtä pitkää sivua, ja kulmani ovat kuin kirjan kulma. Mikä olen?” Oppilaat piirtävät vastauksen ilmaan sormella. Näytä oikean kirjan kulmaa: juuri sellaista kulmaa arvoituksissa tarkoitetaan.',
  'Oppilas piirtää kuvion arvoituksen mukaan paperin reunaan lause lauseelta. Valmiista piirroksesta nimi on helpompi löytää.');
add('1:time-read', 'G1-149',
  '”Kaikissa kelloissa on puoli jotakin. Pitkä viisari on kuuden kohdalla. Katso, minkä kahden luvun välissä lyhyt viisari on, ja ympyröi oikea aika.”',
  'Piirrä taululle kello, joka on puoli viisi. Kysy ensin, miten aika sanotaan, ja kirjoita sitten 4.30. Kerro, että digitaalisessa näytössä samassa kohdassa on kaksoispiste: aika on sama.',
  'Oppilas sanoo luvun, jonka lyhyt viisari on viimeksi ohittanut. Se on ajan ensimmäinen numero, ja puolikas on 30.');
add('1:number-words', 'G1-226',
  '”Lue luku. Lue sitten jokainen sana loppuun asti, sillä sanat ovat melkein samanlaisia. Ympyröi oikea sana.”',
  'Kirjoita taululle kaksikymmentäkolme ja kolmekymmentäkaksi. Taputtakaa kummankin tavut. ”Mistä kohdasta kuulee kymmenet? Mistä ykköset?”',
  'Oppilas jakaa sanan pystyviivalla kahteen osaan kymmentä-osan jälkeen. Sitten hän vertaa kumpaakin osaa lukuun.');
add('1:number-words', 'G1-225',
  '”Vasemmalla on lukuja, oikealla niiden nimiä. Vedä viiva jokaisesta luvusta sen nimeen.”',
  'Kirjoita taululle 46 ja 64 ja sanokaa ne ääneen. ”Kumpi alkaa sanalla neljä?” Tehkää arkilta yhdessä se luku, josta luokka on varmin.',
  'Oppilas etsii ensin sanat, joissa on sama alku kuin luvun ensimmäinen numero. Vasta sitten hän katsoo sanan loppua. Valmiin parin hän merkitsee pienellä pisteellä.');
add('2:flat-or-solid', 'G2-244',
  '”Tasokuvion voi piirtää paperille, ja se on litteä. Kappaleen voi ottaa käteen. Vedä viiva jokaisesta muodosta oikeaan laatikkoon.”',
  'Näytä paperista repäisty neliö ja jokin luokan laatikko. ”Kumpi on tasokuvio? Kumpi on kappale?” Oppilaat etsivät katseellaan yhden kappaleen ja yhden tasokuvion luokasta.',
  'Oppilas kysyy jokaisen kohdalla: voisiko sen sisään laittaa jotakin? Jos voisi, se on kappale.');
add('2:grid-coordinates', 'G2-279',
  '”Jokaisella ruudulla on osoite: ensin kirjain, sitten numero. Etsi ruutu ja väritä se oikealla värillä. Lopuksi ruudukosta paljastuu kuva.”',
  'Piirrä taululle pieni ruudukko, jonka yläreunassa on A–C ja sivussa 1–3. Etsikää B3: toinen sormi B:stä alas, toinen kolmosesta oikealle. Ota esiin arkin värit ennen aloittamista.',
  'Oppilas liu’uttaa kahta sormea, kunnes ne kohtaavat, ja merkitsee ruudun ensin pisteellä. Valmiin osoitteen hän yliviivaa listasta.');
add('2:grid-coordinates', 'G2-302',
  '”Etsi ruutu osoitteen avulla: kirjain kertoo sarakkeen, numero rivin. Väritä jokainen ryhmä omalla värillään.”',
  'Leikkikää lyhyt laivanupotus taululla: piirrä ruudukko A–D ja 1–4 ja mieti yksi ruutu. Oppilaat arvaavat osoitteilla. Näin kaikki muistavat, että kirjain sanotaan ensin.',
  'Oppilas laittaa viivaimen numeron riville. Silloin hänen tarvitsee etsiä enää kirjain.');
add('2:equal-shares-shapes', 'G2-228',
  '”Väritä jokaisesta kuviosta puolet. Muista, että puolikkaat ovat yhtä suuret.”',
  'Taita paperi keskeltä ja avaa se. ”Tässä on kaksi yhtä suurta osaa. Kumpikin on puolet, ja se kirjoitetaan 1/2.” Taita toinen paperi vinosti ja kysy, tuliko nyt puolikkaita.',
  'Oppilas etsii kuviosta viivan, joka jakaa sen kahtia, ja kulkee sen sormella. Sitten hän valitsee toisen puolen ja värittää sen kokonaan.');
add('2:calendar', 'G2-296',
  '”Arkilla on yhden kuukauden kalenteri. Lue kysymys, etsi vastaus kalenterista ja kirjoita se.”',
  'Sanokaa viikonpäivät yhdessä ja näytä, että ma tarkoittaa maanantaita ja su sunnuntaita. Etsikää kalenterista yksi päivä ja kulkekaa siitä ylös viikonpäivän kohdalle.',
  'Oppilas laittaa viivaimen pystyyn sen viikonpäivän sarakkeen viereen, jota kysytään. Sarakkeessa on kaikki kuukauden samat päivät allekkain.');

add('3:times-tables', 'G3-365',
  '”Tänään on viiden kertotaulu. Laske kertolaskut ja kirjoita luvut, jotka puuttuvat. Vastaus päättyy aina nollaan tai viiteen.”',
  'Laskekaa kellotaululta viiden välein ykkösestä kymmeneen: 5, 10, 15 ja niin edelleen. ”Mikä luku on kuuden kohdalla? Siis kuusi kertaa viisi on kolmekymmentä.”',
  'Oppilas ottaa avuksi laskun, jonka osaa. 10 · 5 on viisikymmentä, joten 9 · 5 on viisi vähemmän.');
add('2:solids-in-real-life', 'G2-243',
  '”Vasemmalla on kappaleita, oikealla tavallisia esineitä. Mikä esine on samanmuotoinen? Vedä viiva.”',
  'Pidä kädessäsi liimapuikkoa tai muuta pyöreää tankoa. ”Mikä kappale tämä on? Mistä sen tuntee?” Oppilaat etsivät luokasta yhden särmiön, esimerkiksi laatikon.',
  'Oppilas miettii kaksi asiaa: vieriikö esine, ja onko siinä tasaisia pintoja? Sama kysytään vasemman puolen kappaleista.');

// --- sanalliset tehtävät
add('2:two-step-word-problems', 'G2-509',
  '”Lue tarina kaksi kertaa. Palkissa ylhäällä on kaikki yhteensä, alhaalla ovat osat. Kirjoita kaksi lukua, jotka tiedät, ja kysymysmerkki siihen, mitä etsit.”',
  'Kerro: ”Minulla on 20 kynää. Lainaan niistä osan. Jäljellä on 12.” Piirrä palkki ja kysy, mihin 20 kuuluu, mihin 12 ja mihin kysymysmerkki. Keksikää lasku vasta palkin jälkeen.',
  'Oppilas peittää luvut kädellään ja kertoo tarinan omin sanoin: mitä oli ensin, mitä tapahtui, mitä kysytään? Sitten hän täyttää palkin.');
add('2:two-step-word-problems', 'G2-510',
  '”Näissä tarinoissa kysytään usein, mitä oli aluksi. Mieti, kuuluuko etsitty luku palkin ylä- vai alaosaan, ja merkitse siihen kysymysmerkki.”',
  'Laita selän taakse penaali, jossa on neljä kynää, ja lisää siihen näkyvästi viisi. ”Nyt niitä on yhdeksän. Montako niitä oli aluksi?” Laskekaa takaperin: 9 − 5.',
  'Oppilas kertoo tarinan lopusta alkuun. Jos jotakin lisättiin, hän ottaa sen pois, ja jos jotakin otettiin, hän laittaa sen takaisin.');
add('2:two-step-word-problems', 'G2-512',
  '”Näissä tehtävissä verrataan kahta määrää. Pidempi palkki on suurempi määrä, lyhyempi pienempi. Väliin jää ero.”',
  'Piirrä taululle kaksi palkkia allekkain. ”Ellalla on 12 tarraa, Leolla 5 vähemmän.” Kirjoittakaa luvut paikoilleen ja näytä, missä kohdassa ero on.',
  'Kysy ensin vain yksi asia: kummalla on enemmän? Oppilas kirjoittaa sen pidemmän palkin viereen ja etsii vasta sitten luvut.');
add('2:two-step-word-problems', 'G2-511',
  '”Näissä tehtävissä lasketaan kaksi kertaa. Ensimmäisen laskun vastaus on toisen laskun alku. Älä lopeta liian aikaisin!”',
  'Kerro: ”Pihalla on 10 oppilasta. Kolme tulee lisää, sitten viisi lähtee.” Yksi oppilas laskee ensimmäisen osan, toinen jatkaa siitä. Kirjoita molemmat laskut taululle.',
  'Oppilas piirtää viivan tarinaan siihen kohtaan, jossa ensimmäinen asia on tapahtunut. Hän laskee ensin viivaan asti, kirjoittaa vastauksen ja lukee vasta sitten eteenpäin.');

// --- tunnin lopetus
add('1:mazes', 'G1-423',
  '”Narut ovat menneet ristiin. Seuraa jokaista narua eläimestä ylös asti ja kirjoita eläimen numero ruutuun.”',
  'Näytä arkilta yksi risteys. ”Naru jatkaa suoraan, se ei käänny risteyksessä.” Kulkekaa ensimmäinen naru yhdessä sormella ilmassa.',
  'Oppilas piirtää jokaisen narun päälle eri värillä. Silloin risteys ei sekoita.');
add('1:mazes', 'G1-424',
  '”Tällä kertaa pelkkä perille pääsy ei riitä. Matkalla pitää kerätä kaikki eikä samaa polkua saa kulkea kahdesti. Rastita ympyrä jokaisesta, jonka keräsit.”',
  'Laskekaa yhdessä, montako kerättävää arkilla on. Kysy, miksi kannattaa suunnitella reitti silmillä ennen kuin kynä koskee paperiin.',
  'Oppilas etsii ensin, mistä pääsee maaliin, ja merkitsee sen viimeisen polun. Sitten hän miettii, missä järjestyksessä kerättävät osuvat reitille.');
add('1:mazes', 'G1-425',
  '”Etsi turvallinen tie perille. Alareunassa näkyy, mitä pitää varoa. Jos sellainen on polulla, valitse toinen tie.”',
  'Katsokaa yhdessä alareunan kieltomerkit ja etsikää ne kuvasta. Yksi oppilas kertoo, mikä polku on heti suljettu.',
  'Oppilas vetää pienen viivan jokaisen vaarallisen polun poikki. Jäljelle jäävistä poluista reitti löytyy helpommin.');
add('2:skip-count-5-10-100', 'G2-314',
  '”Yhdistä pisteet kymmenen välein. Aloita kymmenestä ja etsi aina seuraava luku. Kun kuva on valmis, saat värittää sen.”',
  'Laskekaa yhdessä kymmenen välein sataan. Etsikää arkilta aloituspiste ja kaksi seuraavaa lukua ennen kuin kukaan piirtää.',
  'Oppilas sanoo seuraavan luvun ääneen ennen kuin etsii pisteen. Kun piste on löytynyt, hän vetää viivan ja sanoo taas seuraavan.');
add('2:skip-count-5-10-100', 'G2-304',
  '”Tässä kuvassa pisteet ovat viiden välein: viisi, kymmenen, viisitoista. Yhdistä ne järjestyksessä. Lopuksi saat värittää kuvan.”',
  'Laskekaa viiden välein viiteenkymmeneen niin, että joka toisella luvulla noustaan seisomaan. ”Mihin numeroon luvut päättyvät?” Etsikää arkin aloituspiste.',
  'Oppilas kirjoittaa paperin reunaan rivin 5, 10, 15, 20 ja jatkaa sitä. Kun piste on yhdistetty, hän yliviivaa luvun.');
add('2:skip-count-5-10-100', 'G2-392',
  '”Reitti kulkee viiden välein: viisi, kymmenen, viisitoista ja niin sataan asti. Jos seuraava luku ei ole viisi suurempi, tie on väärä.”',
  'Laskekaa viiden välein sataan niin, että puolet luokasta sanoo joka toisen luvun. Etsikää arkilta luku 5 ja miettikää, mihin siitä pääsee.',
  'Oppilas sanoo seuraavan luvun ennen kuin katsoo paperia. Väärään haaraan hän vetää pienen viivan ja palaa edelliseen oikeaan lukuun.');
add('2:add-sub-within-100-practice', 'G2-393',
  '”Aloita vihreän pallon luvusta. Joka ruudussa lisätään tai vähennetään, ja uusi luku kirjoitetaan ruutuun. Maalin luku on oranssissa pallossa. Mikä tie vie siihen?”',
  'Kirjoita taululle 30 ja nuolet +10, −1 ja +5. Laskekaa ketju yhdessä: 40, 39, 44. Kerro, että jos perillä on väärä luku, kokeillaan toista tietä. Se kuuluu tehtävään.',
  'Oppilas kokeilee yhtä tietä lyijykynällä kevyesti. Kun luku ei täsmää, hän palaa viimeiseen risteykseen eikä alkuun.');
add('2:find-differences', 'G2-388',
  '”Vertaa kuvaparin ylempää ja alempaa kuvaa. Kummassakin parissa on viisi virhettä. Ympyröi ne ja rastita ruutu jokaisesta.”',
  'Etsikää ensimmäinen virhe yhdessä. ”Mikä on muuttunut: määrä, koko, paikka vai jokin muu?” Sopikaa, että kuva käydään läpi vasemmalta oikealle ja ylhäältä alas.',
  'Oppilas peittää kuvista puolet paperilla ja vertaa vain sitä, mikä näkyy. Sitten hän siirtää paperia.');
module.exports = { loc: 'fi', points: P };
