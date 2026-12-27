/** _fi-units-world-3-checks-data-yht.js: the questions of the 3. luokka units of yhteiskunta, historia and katsomusaineet (fi-units-world-3); see _fi-units-world-3-checks-data.js. Of faith is asked what people tell, celebrate and use, never what a pupil believes. */
'use strict';
module.exports = ({ V, Q, add }) => {
/* 1 Kivikausi lähellä kotia */
add('G3-735',
  Q('Mikä näistä on esinelähde?', 'savikupin pala | vanha kirje | isoäidin muistelu'),
  Q('Mikä näistä on kirjallinen lähde?', 'päiväkirja | kivikirves | nuotion jälki'),
  Q('Maasta löytyi palaneita kalanruotoja. Minkä tiedät varmasti?', 'täällä oli tulta ja kalaa | täällä asui kymmenen ihmistä | kala oli hyvää'),
  Q('Miksi Suomen kivikaudesta ei ole säilynyt kirjeitä?', 'täällä ei vielä kirjoitettu | kirjeet paloivat | posti kulki hitaasti'),
  V(true, 'Myös nuotion jälki maassa on lähde.'), V(true, 'Kaksi tutkijaa voi päätellä samasta esineestä eri asioita.'), V(true, 'Muistelu on lähde, vaikka siinä voi olla virheitä.'),
  V(false, 'Kivi tai luu ei voi olla lähde.'), V(false, 'Maasta löytyneen kivikauden esineen saa pitää itsellään.'), V(false, 'Kivikirveestä voi lukea, mikä sen tekijän nimi oli.'));
add('G3-231',
  Q('Mikä peitti Suomen jääkaudella?', 'paksu jää | syvä meri | tiheä metsä'),
  Q('Miksi ihmiset tulivat Suomeen jään sulettua?', 'täällä oli riistaa ja kalaa | täällä oli valmiita taloja | täällä oli peltoja'),
  Q('Mitä tapahtui ensin?', 'jää suli | metsä kasvoi | hirvet tulivat'),
  Q('Mitä jää jätti jälkeensä?', 'isoja siirtolohkareita | kivisiä taloja | vanhoja teitä'),
  V(true, 'Maa kohoaa yhä hitaasti, koska raskas jää painoi sen alas.'), V(true, 'Ensimmäiset ihmiset saivat ruokansa metsästä ja vesistä.'), V(true, 'Jään sulaminen kesti hyvin kauan.'),
  V(false, 'Jääkauden jää suli yhdessä kesässä.'), V(false, 'Ensimmäiset Suomeen tulleet ihmiset olivat maanviljelijöitä.'), V(false, 'Dinosaurukset elivät Suomessa vielä jääkaudella.'));
add('G3-734',
  Q('Mistä kivikaudella tehtiin ongenkoukkuja?', 'luusta | raudasta | lasista'),
  Q('Miksi kivikauden ihmiset muuttivat vuoden aikana paikasta toiseen?', 'ruoka oli eri aikaan eri paikoissa | he etsivät kaupunkeja | he kävivät koulua'),
  V(true, 'Kivikaudella hylkeitä pyydettiin rannikolla.'), V(true, 'Kivikaudella kala kuivattiin, jotta se säilyi.'),
  V(false, 'Kivikaudella Suomessa asuttiin enimmäkseen luolissa.'), V(false, 'Kivikaudella puusta ja luusta ei osattu tehdä mitään.'));
add('G3-232',
  Q('Mikä aika oli ensimmäisenä?', 'kivikausi | rautakausi | keskiaika'),
  Q('Montako vuotta on vuosisadassa?', '100 vuotta | 10 vuotta | 1000 vuotta'),
  Q('Mikä aika alkoi heti kivikauden jälkeen?', 'pronssikausi | rautakausi | keskiaika'),
  Q('Montako vuosisataa on 500 vuotta?', 'viisi | viisikymmentä | kaksi'),
  V(true, 'Kivikausi kesti Suomessa paljon pidempään kuin keskiaika.'), V(true, 'Pronssikausi oli ennen rautakautta.'), V(true, 'Tuhat vuotta on kymmenen vuosisataa.'),
  V(false, 'Kivikaudella osattiin jo sulattaa rautaa.'), V(false, 'Pronssikausi alkoi, koska kivet loppuivat.'), V(false, 'Keskiaika tarkoittaa meidän aikaamme.'));
add('G3-236',
  Q('Kuka oli vanhojen kertomusten mukaan veden haltija?', 'Ahti | Tapio | Ukko'),
  Q('Kuka jyrisi vanhojen uskomusten mukaan taivaalla?', 'Ukko | Tapio | Ahti'),
  V(true, 'Kalevala on koottu vanhoista runoista.'), V(true, 'Tapiolta toivottiin onnea metsästykseen.'),
  V(false, 'Eri puolilla Suomea uskottiin ennen samalla tavalla.'), V(false, 'Ahti asui kertomuksissa metsässä.'));
add('G3-417',
  Q('Minne vanhat kirjeet ja asiakirjat viedään talteen?', 'arkistoon | kirpputorille | paperinkeräykseen'),
  Q('Mitä museo kirjoittaa esineen korttiin?', 'mikä se on ja mistä se on saatu | kuka on käynyt museossa | paljonko pääsylippu maksaa'),
  V(true, 'Museossa vanhoja kankaita suojellaan valolta.'), V(true, 'Myös tavallinen lusikka voi päästä museoon.'),
  V(false, 'Museoon ei oteta tavallisia esineitä.'), V(false, 'Museon vanhoja esineitä saa kokeilla, jos on varovainen.'));

/* 2 Pohdimme yhdessä */
add('G3-192',
  Q('Mikä näistä on väite?', 'Välituntien pitäisi olla pidempiä. | Montako välituntia meillä on? | Hei, välitunti alkoi!'),
  Q('Väite: ”Pyöräillessä tarvitaan kypärä.” Mikä perustelee sen parhaiten?', 'Se suojaa päätä kaatuessa. | Niitä on monta väriä. | Kaverillakin on sellainen.'),
  Q('”Koska minä sanon niin.” Miksi tämä on heikko perustelu?', 'siinä ei ole syytä | se on liian lyhyt | siinä on väärä sana'),
  Q('Mikä sana aloittaa usein perustelun?', 'koska | missä | kuka'),
  V(true, 'Hyvän perustelun voi tarkistaa.'), V(true, 'Väitteestä voi olla eri mieltä.'), V(true, 'Eri puolilla voi olla hyviä perusteluja samasta asiasta.'),
  V(false, 'Se, joka puhuu kovimmin, on oikeassa.'), V(false, 'Perustelu on hyvä, jos kaveri on samaa mieltä.'), V(false, 'Mieltään ei saa muuttaa, vaikka kuulisi hyvän perustelun.'));
add('G3-612',
  Q('Lapsi löytää pihalta rahaa ja vie sen opettajalle. Mikä hyve näkyy?', 'rehellisyys | kärsivällisyys | huumori'),
  Q('Lapsi jakaa omenat niin, että jokainen saa yhtä monta. Mikä hyve näkyy?', 'oikeudenmukaisuus | rohkeus | ahkeruus'),
  V(true, 'Rohkea ihminen voi pelätä.'), V(true, 'Hyveitä voi harjoitella.'),
  V(false, 'Hyveet kuuluvat aikuisille, eivät lapsille.'), V(false, 'Rohkea tekee vaarallisia temppuja, kun muut pyytävät.'));
add('G3-043',
  Q('Kuka auttoi kertomuksessa haavoitettua miestä?', 'samarialainen | pappi | ryöväri'),
  Q('Mitä Jeesus halusi kertomuksellaan opettaa?', 'myös tuntematonta autetaan | matkalla pitää kiirehtiä | vain ystäviä autetaan'),
  V(true, 'Kertomus laupiaasta samarialaisesta on Raamatussa.'), V(true, 'Samarialainen vei miehen majataloon ja maksoi hoidosta.'),
  V(false, 'Samarialainen ja haavoitettu mies olivat vanhoja ystäviä.'), V(false, 'Ensimmäinen ohikulkija pysähtyi auttamaan.'));
add('G3-039',
  Q('Mikä näistä on mielipide?', '”Minusta kiekko on tylsää.” | ”Senkin tomppeli!” | ”Varo, tai saat selkääsi.”'),
  Q('Mikä näistä on uhkaus?', '”Odota vain, kun tulet ulos.” | ”En pidä tästä pelistä.” | ”Olen eri mieltä.”'),
  Q('Miten sanot asiallisesti, että olet eri mieltä?', '”Ajattelen toisin, koska …” | ”Olet ihan tyhmä.” | ”Hiljaa nyt!”'),
  Q('Kaveri pitää elokuvasta, josta sinä et pidä. Mitä se tarkoittaa?', 'meillä on eri mielipiteet | toinen meistä on väärässä | emme voi olla ystäviä'),
  V(true, 'Suomen laki suojaa mielipiteen vapautta.'), V(true, 'Uhkaaminen on kiellettyä myös netissä.'), V(true, 'Eri mieltä voi olla ystävällisesti.'),
  V(false, 'Mielipiteen vapaus tarkoittaa, että toista saa haukkua.'), V(false, 'Lapsi ei saa kertoa mielipidettään.'), V(false, 'Toista saa loukata, kun lisää loppuun ”vitsi vitsi”.'));
add('G3-193',
  Q('Kenen pitää hyväksyä sopimus?', 'kaikkien, jotka sopivat | vain vanhimman | vain kirjoittajan'),
  Q('Mitä kirjoitetun sopimuksen loppuun tulee?', 'allekirjoitukset | kysymysmerkki | hinta'),
  Q('Sopimus ei toimikaan. Mitä tehdään?', 'sovitaan yhdessä uudelleen | rikotaan se salaa | lakataan puhumasta'),
  Q('Kuka voi muuttaa sopimusta?', 'kaikki sopijat yhdessä | se, joka ehtii ensin | se, joka on eniten vihainen'),
  V(true, 'Sopimuksen voi tehdä myös puhumalla.'), V(true, 'Sopimuksessa sanotaan, mitä kumpikin tekee.'), V(true, 'Säännön voi antaa myös aikuinen yksin.'),
  V(false, 'Toisen puolesta voi sopia kysymättä häneltä.'), V(false, 'Sopimus sitoo sitä, joka kirjoitti sen, mutta ei muita.'), V(false, 'Lupaus on kirjoitettava paperille, muuten se ei ole lupaus.'));

/* 3 Itsenäinen Suomi ja yhteiset päätökset */
add('G3-189',
  Q('Minkä maan osa Suomi oli ennen vuotta 1809?', 'Ruotsin | Venäjän | Norjan'),
  Q('Mitä tapahtui vuonna 1917?', 'Suomi itsenäistyi | Suomi liitettiin Venäjään | naiset saivat äänioikeuden'),
  Q('Naiset saivat äänioikeuden vuonna 1906. Montako vuotta siitä oli vuoteen 1917?', '11 vuotta | 9 vuotta | 23 vuotta'),
  Q('Milloin on Suomen itsenäisyyspäivä?', '6. joulukuuta | 24. joulukuuta | 1. toukokuuta'),
  V(true, 'Suomi kuului Venäjään yli sata vuotta.'), V(true, 'Suomen naiset saivat äänestää ennen monen muun maan naisia.'), V(true, 'Suomi itsenäistyi yli sata vuotta sitten.'),
  V(false, 'Suomi oli itsenäinen jo 1800-luvulla.'), V(false, 'Vuonna 1809 Suomesta tuli itsenäinen maa.'), V(false, 'Naiset saivat äänioikeuden vasta itsenäisessä Suomessa.'));
add('G3-415',
  Q('Mistä näistä kunta päättää?', 'uudesta leikkipuistosta | Suomen laeista | Suomen presidentistä'),
  Q('Kuka valitsee kunnanvaltuuston?', 'kunnan asukkaat vaaleissa | tasavallan presidentti | koulujen rehtorit'),
  V(true, 'Kirjasto on tavallisesti kunnan palvelu.'), V(true, 'Lapsi voi ehdottaa parannusta omaan kuntaansa.'),
  V(false, 'Kunnanvaltuusto säätää koko Suomen lait.'), V(false, 'Kunnan palvelut eivät maksa kenellekään mitään.'));
add('G3-037',
  Q('Kuka säätää Suomen lait?', 'eduskunta | poliisi | kunnanvaltuusto'),
  Q('Montako kansanedustajaa eduskunnassa on?', '200 kansanedustajaa | 20 kansanedustajaa | 2000 kansanedustajaa'),
  Q('Kuka johtaa hallitusta?', 'pääministeri | presidentti | poliisi'),
  Q('Kuka valitsee Suomen presidentin?', 'kansa vaaleissa | hallitus | edellinen presidentti'),
  V(true, 'Presidentti vahvistaa uudet lait.'), V(true, 'Eduskuntavaalit pidetään tavallisesti neljän vuoden välein.'), V(true, 'Hallitus valmistelee lakeja.'),
  V(false, 'Suomen laeista päättää kuningas.'), V(false, 'Presidentti päättää yksin kaikista laeista.'), V(false, 'Eduskunta ja hallitus ovat sama asia.'));
add('G3-709',
  Q('Luokassa annettiin 20 ääntä. Montako ääntä on yli puolet?', '11 ääntä | 10 ääntä | 9 ääntä'),
  Q('Miksi äänestyslippu taitetaan?', 'kukaan ei näe, mitä äänestin | taitettu lippu on kauniimpi | lippu on muuten liian iso'),
  V(true, 'Luokan äänestyksessä kaikilla on yksi ääni.'), V(true, 'Tulosta noudatetaan, vaikka oma ehdotus hävisi.'),
  V(false, 'Suljettuun lippuun kirjoitetaan oma nimi.'), V(false, 'Se, joka on pettynyt tulokseen, saa äänestää toisen kerran.'));
add('G3-238',
  Q('Joku on pudonnut avantoon. Mihin soitat?', 'numeroon 112 | huoltoyhtiöön | kirjastoon'),
  Q('Lapsi haluaa jutella huolestaan luotettavan aikuisen kanssa puhelimessa. Mihin hän soittaa?', 'numeroon 116 111 | numeroon 112 | huoltoyhtiöön'),
  Q('Kaadut koulun pihalla, ja polveen tulee haava. Kuka auttaa?', 'terveydenhoitaja tai opettaja | poliisi | palokunta'),
  Q('Kotiavain on hukassa, ja kerrostalon ovi on lukossa. Kuka voi avata oven?', 'huoltoyhtiö | hätäkeskus | terveydenhoitaja'),
  V(true, 'Puhelimen 112-sovellus kertoo hätäkeskukselle, missä soittaja on.'), V(true, 'Hätäkeskus neuvoo, mitä soittaja tekee.'), V(true, 'Numeroon 112 soittaminen ei maksa mitään.'),
  V(false, 'Numeroon 112 soitetaan, kun lapanen on kadonnut.'), V(false, 'Hätäpuhelun saa lopettaa, kun osoite on sanottu.'), V(false, 'Poliisi ei voi auttaa eksynyttä lasta.'));
add('G3-038',
  Q('Mihin verorahoja käytetään?', 'kouluihin ja teihin | naapurin lomamatkaan | kaupan tarjouksiin'),
  Q('Kylällä on 100 euroa. Kirjasto maksaa 60 euroa ja tie 50 euroa. Riittävätkö rahat?', 'eivät, puuttuu 10 euroa | kyllä, jää 10 euroa | kyllä, jää 40 euroa'),
  V(true, 'Kaupan hinnoissa on mukana veroa.'), V(true, 'Aikuinen maksaa palkastaan veroa.'),
  V(false, 'Koululounas ei maksa kenellekään mitään.'), V(false, 'Verorahat kuuluvat presidentille.'));

/* 4 Uskontojen juuret ja juhlat Suomessa */
add('G3-190',
  Q('Miksi Mikael Agricola teki aapisen?', 'jotta suomalaiset oppisivat lukemaan | jotta kouluissa olisi kuvia | jotta ruotsi unohtuisi'),
  Q('Milloin Mikael Agricola eli?', '1500-luvulla | 1900-luvulla | kivikaudella'),
  V(true, 'Agricola käänsi Uuden testamentin suomeksi.'), V(true, 'Agricolan ajan suomea on nykyään vaikea lukea.'),
  V(false, 'Suomea alettiin puhua vasta Agricolan aikana.'), V(false, 'Agricolan aapinen oli ruotsinkielinen.'));
add('G3-191',
  Q('Mikä on juutalaisten pyhä rakennus?', 'synagoga | moskeija | kirkko'),
  Q('Mitä yhteistä on juutalaisuudella, kristinuskolla ja islamilla?', 'usko yhteen Jumalaan | sama viikoittainen pyhäpäivä | sama pyhä kirja'),
  Q('Miten vieras toimii moskeijassa?', 'riisuu kengät | tuo mukanaan eväät | soittaa musiikkia'),
  Q('Mikä kirja on pyhä muslimeille?', 'Koraani | Raamattu | Kalevala'),
  V(true, 'Juutalaiset, kristityt ja muslimit kertovat kaikki Abrahamista.'), V(true, 'Pyhässä paikassa vieras toimii niin kuin siellä on tapana.'), V(true, 'Toora on juutalaisten pyhä kirja.'),
  V(false, 'Vieras ei saa tulla moskeijaan.'), V(false, 'Kristityt ovat ainoita, jotka rukoilevat.'), V(false, 'Samassa talossa asuvat kuuluvat samaan uskontoon.'));
add('G2-031',
  Q('Missä kaupungissa Muhammad syntyi?', 'Mekassa | Jerusalemissa | Roomassa'),
  Q('Kenen muslimit kertovat puhuneen Muhammadille vuorella?', 'enkelin | kuninkaan | kauppiaan'),
  V(true, 'Muslimit kertovat, että Koraanissa ovat Jumalan sanat.'), V(true, 'Koraani on alun perin arabiaksi.'),
  V(false, 'Muslimit pitävät Muhammadia Jumalana.'), V(false, 'Muslimit kertovat, että Koraani oli valmis yhdessä päivässä.'));
add('G3-094',
  Q('Mihin uskontoon sana sapatti kuuluu?', 'juutalaisuuteen | islamiin | buddhalaisuuteen'),
  Q('Mihin uskontoon sana ehtoollinen kuuluu?', 'kristinuskoon | islamiin | juutalaisuuteen'),
  V(true, 'Ramadan kuuluu islamiin.'), V(true, 'Kaste kuuluu kristinuskoon.'),
  V(false, 'Rabbi on kirkon pappi.'), V(false, 'Minareetti on kynttilänjalka.'));
add('G3-710',
  Q('Mitä kristityt muistavat jouluna?', 'Jeesuksen syntymää | Jeesuksen kuolemaa | Mooseksen matkaa'),
  Q('Mitä hanukassa tehdään monena iltana peräkkäin?', 'sytytetään kynttilöitä | haetaan metsästä kuusi | maalataan munia'),
  Q('Milloin vietetään id al-fitriä?', 'ramadanin päätyttyä | 24. joulukuuta | juhannuksena'),
  Q('Miksi idin päivä vaihtuu joka vuosi?', 'se lasketaan kuun mukaan | siitä äänestetään | se riippuu säästä'),
  V(true, 'Suomessa on perheitä, jotka eivät vietä joulua.'), V(true, 'Hanukka kestää kahdeksan päivää.'), V(true, 'Moni juhla kokoaa ihmisiä yhteen syömään.'),
  V(false, 'Id on juutalainen juhla.'), V(false, 'Joulua, idiä ja hanukkaa vietetään samana päivänä.'), V(false, 'Hanukka on toinen nimi joululle.'));
add('G3-098',
  Q('Kuka Siddhartha oli buddhalaisten kertomuksen alussa?', 'prinssi | sotilas | kauppias'),
  Q('Mitä keskitie tarkoittaa?', 'ei liikaa eikä liian vähän | tie kaupungin keskellä | aina enemmän kuin muilla'),
  V(true, 'Buddhalaiset kertovat, että Siddhartha lähti palatsistaan.'), V(true, 'Buddha tarkoittaa herännyttä.'),
  V(false, 'Buddhalaiset kertovat, että Siddhartha löysi rauhan rikkaudesta.'), V(false, 'Buddha on kristittyjen nimi Jeesukselle.'));

/* 5 Lapsen oikeudet ja reilu yhteiselo */
add('G3-708',
  Q('Mikä näistä on lapsen oikeus?', 'päästä kouluun | saada uusi puhelin | syödä karkkia joka päivä'),
  Q('Lapsi on sairas. Mitä oikeutta hän tarvitsee nyt eniten?', 'oikeutta hoitoon | oikeutta nimeen | oikeutta leikkiin'),
  Q('Mikä näistä on toive eikä oikeus?', 'oma hevonen | lepo | opetus'),
  Q('Ketä lapsen oikeudet koskevat?', 'kaikkia alle 18-vuotiaita | vain alle kouluikäisiä | vain kilttejä lapsia'),
  V(true, 'Lapsella on oikeus sanoa mielipiteensä itseään koskevasta asiasta.'), V(true, 'Aikuisten tehtävä on huolehtia, että lapsen oikeudet toteutuvat.'), V(true, 'Kaikilla lapsilla on oikeus lepoon ja leikkiin.'),
  V(false, 'Oikeutensa voi menettää, jos käyttäytyy huonosti.'), V(false, 'Lapsen oikeudet eivät koske lapsia, jotka ovat muuttaneet Suomeen.'), V(false, 'Lapsella on oikeus saada, mitä hän pyytää.'));
add('G3-036',
  Q('Mitä oli tapahtunut juuri ennen kuin ihmisoikeuksista sovittiin vuonna 1948?', 'suuri maailmansota | jääkausi | ensimmäinen kuulento'),
  Q('Kenelle ihmisoikeudet kuuluvat?', 'kaikille ihmisille | vain aikuisille | vain kiltisti käyttäytyville'),
  V(true, 'Ihmisoikeuksista sovittiin monen maan kesken.'), V(true, 'Kaikilla on oikeus ajatella vapaasti.'),
  V(false, 'Ihmisoikeudet pitää ensin ansaita.'), V(false, 'Kun oikeudet kirjoitettiin, niitä ei enää missään rikottu.'));
add('G3-100',
  Q('Mikä näistä osoittaa kunnioitusta?', 'kuuntelen, vaikka olen eri mieltä | nauran toisen puheelle | puhun toisen päälle'),
  Q('Mitä ihmisarvo tarkoittaa?', 'jokainen on yhtä arvokas | taitavin on arvokkain | arvo lasketaan rahassa'),
  V(true, 'Ihmisarvo säilyy aina, vaikka tekisi virheen.'), V(true, 'Suvaitsevainen hyväksyy, että toinen elää eri tavalla.'),
  V(false, 'Suvaitsevainen hyväksyy myös kiusaamisen.'), V(false, 'Jos en pidä jostakusta, en voi kunnioittaa häntä.'));
add('G3-091',
  Q('Kolme lasta lakkaa puhumasta, kun neljäs tulee. Mikä auttaa neljättä pääsemään mukaan?', '”Tule, kerron, mistä puhuimme.” | ”Tämä ei kuulu sinulle.” | ”Puhutaan myöhemmin.”'),
  Q('Joku on ollut yksin monta välituntia. Mitä teet?', 'kysyn, haluaako hän mukaan | jatkan leikkiä ja unohdan asian | katson toiseen suuntaan'),
  V(true, 'Joskus ihminen haluaa olla hetken yksin.'), V(true, 'Toistuva ulos jättäminen satuttaa, vaikka kukaan ei lyö.'),
  V(false, 'Leikkiin pyytäminen on opettajan asia, ei lasten.'), V(false, 'Ulkopuolelle jääminen on oma vika.'));

/* 6 Kotiseudun tarina */
add('G3-416',
  Q('Kirkko valmistui vuonna 1850 ja koulu vuonna 1890. Montako vuotta oli välissä?', '40 vuotta | 60 vuotta | 140 vuotta'),
  Q('Mistä saat tietoa kotikunnan vanhoista ajoista?', 'kirjaston kotiseutukirjasta | sääennusteesta | bussin aikataulusta'),
  V(true, 'Aikajanalla tapahtumat ovat aikajärjestyksessä.'), V(true, 'Vanha valokuva voi kertoa kylän historiasta.'),
  V(false, 'Vuosi 1890 oli ennen vuotta 1850.'), V(false, 'Pienellä kylällä ei ole historiaa.'));
add('G3-201',
  Q('Kadun nimi on Satamakatu. Mitä nimestä voi päätellä?', 'lähellä on tai oli satama | kadulla asuu merikapteeni | katu on usein märkä'),
  Q('Miksi talon seinään kiinnitetään muistolaatta?', 'se kertoo, mitä täällä tapahtui | se pitää seinän pystyssä | se mainostaa kauppaa'),
  V(true, 'Patsas voi muistuttaa ihmisestä tai tapahtumasta.'), V(true, 'Kadunnimi voi kertoa paikasta, jota ei enää ole.'),
  V(false, 'Patsas tehdään kuninkaasta, ei muista ihmisistä.'), V(false, 'Kadunnimet arvotaan.'));
add('G3-626',
  Q('Miten huone valaistiin sata vuotta sitten monessa maalaistalossa?', 'öljylampulla | taskulampulla | kattovalaisimella'),
  Q('Mitä moni lapsi teki sata vuotta sitten koulun jälkeen?', 'auttoi kotitöissä | katsoi televisiota | pelasi tabletilla'),
  Q('Mikä on yhä samoin kuin sata vuotta sitten?', 'lapset leikkivät hippaa | kotona pestään pyykkiä koneella | koulussa on älytaulu'),
  Q('Mistä maalla haettiin vettä sata vuotta sitten?', 'kaivosta | hanasta | kaupasta'),
  V(true, 'Sata vuotta sitten moni lapsi hiihti talvella kouluun.'), V(true, 'Sata vuotta sitten vaatteet kulkivat usein lapselta toiselle.'), V(true, 'Sata vuotta sitten moni lapsi nukkui samassa sängyssä sisaruksen kanssa.'),
  V(false, 'Sata vuotta sitten lapsilla ei ollut mitään leluja.'), V(false, 'Sata vuotta sitten koulumatka kuljettiin yleensä autolla.'), V(false, 'Sata vuotta sitten maito säilytettiin jääkaapissa.'));
add('G3-205',
  Q('Miksi Suomenlinna rakennettiin?', 'puolustamaan maata | kuninkaan kesämökiksi | kouluksi', 'y:~suomenlinna'),
  Q('Mistä Vanhan Rauman talot on enimmäkseen rakennettu?', 'puusta | harmaakivestä | betonista', 'y:~puurauma'),
  V(true, 'Olavinlinna on rakennettu kivestä.', 'y:su/olavinlinna'), V(true, 'Suojeltua taloa ei saa purkaa omin päin.'),
  V(false, 'Suomenlinnassa ei asu enää ketään.'), V(false, 'Vanha paikka suojellaan, jotta sinne ei pääse vieraita.'));
add('G3-736',
  Q('Mihin tätä esinettä käytettiin?', 'kahvin jauhamiseen | veden lämmittämiseen | musiikin soittamiseen', 'y:~kahvimylly'),
  Q('Mikä tekee nyt saman työn kuin tämä esine?', 'sähkölamppu | sähköliesi | radio', 'y:~petroolilamppu'),
  V(true, 'Tällä esineellä kuljetettiin maitoa.', 'y:~maitotonkka'), V(true, 'Esineen muoto voi kertoa, mihin sitä käytettiin.'),
  V(false, 'Tällä laitteella ommeltiin vaatteita.', 'y:~rukki'), V(false, 'Ennen sähköä ei ollut koneita eikä työkaluja.'));
add('G3-426',
  Q('Mikä oli raskasta, kun pyykki pestiin käsin?', 'vaatteiden hankaaminen | vaatteiden taittaminen | pesuaineen haistelu'),
  Q('Mitä pesukone muutti kotona?', 'aikaa jäi muuhun | vaatteita ei enää pesty | vettä ei enää tarvittu'),
  V(true, 'Ennen pesukonetta vesi lämmitettiin padassa.'), V(true, 'Ennen pesukonetta pyykinpesuun kului usein koko päivä.'),
  V(false, 'Ennen pesukonetta vaatteita ei tarvinnut pestä.'), V(false, 'Pyykkilaudalla silitettiin vaatteita.', 'y:~pyykkilauta'));

/* 7 Uutiset, lähteet ja oma budjetti */
add('G3-241',
  Q('”Koulun piha sai maanantaina uuden kiipeilytelineen.” Mikä sana vastaa kysymykseen milloin?', 'maanantaina | piha | kiipeilytelineen'),
  Q('Mikä kerrotaan heti uutisen alussa?', 'tärkein asia | hauska vitsi | pienin yksityiskohta'),
  V(true, 'Uutisen otsikko kertoo lyhyesti, mistä on kyse.'), V(true, 'Toimittaja tarkistaa tiedot ennen kuin uutinen julkaistaan.'),
  V(false, 'Uutisen kirjoittaja saa keksiä, mitä tapahtui.'), V(false, 'Mitä pidempi uutinen on, sitä varmemmin se on totta.'));
add('G3-468',
  Q('”Osta heti! Maailman paras limsa!” Mikä teksti on?', 'mainos | uutinen | tietokirjan sivu'),
  Q('Mikä kysymys auttaa arvioimaan lähdettä?', 'Kuka on tehnyt tämän? | Onko sivu värikäs? | Onko teksti lyhyt?'),
  Q('Sivulla lukee: ”Päivitetty vuonna 2009.” Miksi se on hyvä huomata?', 'tieto voi olla vanhentunut | tieto on varmasti oikein | sivu on liian uusi'),
  Q('Luet netistä oudon väitteen. Miten tarkistat sen?', 'etsin asiaa toisesta lähteestä | jaan sen kavereille | luen sen kaksi kertaa'),
  V(true, 'Myös tuttu ihminen voi muistaa väärin.'), V(true, 'Tekoälyn vastaus pitää tarkistaa.'), V(true, 'Mainos yrittää saada ostamaan.'),
  V(false, 'Paljon tykkäyksiä saanut asia on totta.'), V(false, 'Haun ensimmäinen tulos on luotettavin.'), V(false, 'Jos asiasta on kuva, se on tapahtunut.'));
add('G3-902',
  Q('Videossa lukee: ”Kaupallinen yhteistyö.” Mitä se tarkoittaa?', 'joku maksaa mainoksesta | video on kuvattu kaupassa | video on maksullinen'),
  Q('Mitä kuvan muokkaaminen voi tehdä?', 'piilottaa näppylän kuvasta | parantaa oikean ihon | muuttaa ihmistä oikeasti'),
  V(true, 'Valo ja kuvakulma muuttavat sitä, miltä ihminen näyttää kuvassa.'), V(true, 'Mainoskuvan malli voi näyttää oikeasti erilaiselta.'),
  V(false, 'Kuvasta näkee, millainen ihminen oikeasti on.'), V(false, 'Lapsille ei näytetä netissä mainoksia.'));
add('G3-816',
  Q('Ryhmään tulee viesti: ”Kiva, että tulit.” Et tiedä, onko se vitsi. Mitä teet?', 'kysyn, mitä kirjoittaja tarkoittaa | vastaan ilkeästi | poistan kirjoittajan ryhmästä'),
  Q('Mikä viesti on selvin?', '”Tulen kello 15, odota ovella.” | ”No joo, ehkä.” | ”Ihan sama.”'),
  V(true, 'Viestistä ei kuulu äänensävy.'), V(true, 'Väärin ymmärretyn viestin voi selittää uudelleen.'),
  V(false, 'Kaikki ymmärtävät hymiön samalla tavalla.'), V(false, 'Vihaisena kannattaa vastata mahdollisimman nopeasti.'));
add('G3-894',
  Q('Lapsi saa 5 euroa ja säästää siitä 2 euroa. Paljonko hänellä on käyttää?', '3 euroa | 7 euroa | 2 euroa'),
  Q('Peli maksaa 24 euroa. Säästät 4 euroa viikossa. Montako viikkoa säästät?', '6 viikkoa | 20 viikkoa | 28 viikkoa'),
  Q('Mikä näistä on tulo?', 'palkka lehtien haravoinnista | jäätelön hinta | bussilippu'),
  Q('Sinulla on 10 euroa. Uimalippu maksaa 4 euroa ja välipala 3 euroa. Paljonko jää?', '3 euroa | 7 euroa | 6 euroa'),
  V(true, 'Budjetti tehdään ennen kuin rahat käytetään.'), V(true, 'Jos menot ovat suuremmat kuin tulot, raha ei riitä.'), V(true, 'Säästäjä odottaa, jotta voi ostaa myöhemmin.'),
  V(false, 'Kortilla maksaessa rahaa ei kulu.'), V(false, 'Budjettiin kirjoitetaan tulot mutta ei menoja.'), V(false, 'Suomessa lapselle pitää maksaa viikkorahaa.'));
};
