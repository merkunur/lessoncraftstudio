'use strict';
/**
 * Finnish substitute sessions (sijaistuokiot), minä ja yhteisö, esiopetus (fi-units-world-k, 2026-12-27): the texts by worksheet type. Every
 * text is true of ALL pages of its type; no answer and no picture of one page. The substitute is spoken to as sinä; ” … ” is what is said to
 * the children. Nobody tells about home, family, faith or feelings, no child of the group is named as an example, and whoever wants to watch
 * may watch. Bullying, the body, the net, strong feelings and the way to school with real traffic stay with the adults the children know.
 * The spare sheets of these sessions have their texts in fi-ympe-weeks.js. Merged by apply-texts.js.
 */
const fs = require('fs'), path = require('path');
const T = {}, add = (type, say, first, stuck) => { T[type] = { say, first, stuck }; };

add('K-149', '”Eteisessä jokaisella on oma paikkansa. Mistä sen tunnistaa, kun ei vielä lue?”',
  'Käykää katsomassa ryhmän naulakkoa tai muistelkaa sitä: mitä on ylhäällä, mitä koukussa, mitä alhaalla? Lue sitten Aikuiselle-sivun ohje rauhallisesti.',
  'Lapsi vie sormensa ensin naulakon oikeaan kohtaan ja hakee vasta sitten sinne tavaran.');
add('K-750', '”Tällä arkilla ei ole oikeita eikä vääriä vastauksia. Mistä sinä pidät?”',
  'Sano kaksi asiaa, vaikka hyppiminen ja piirtäminen. Lapset siirtyvät sen puolelle, josta pitävät enemmän, ja keskellekin saa jäädä. Katsotaan sitten arkin ensimmäinen rivi.',
  'Jos valinta on vaikea, peitä kuvista yksi: ”Kumpi näistä kahdesta?” Lapsi saa myös jättää rivin väliin.');
add('K-887', '”Kahdessa lapsessa on aina jotakin samaa ja jotakin erilaista. Nyt etsitään kumpaakin.”',
  'Lapset istuvat pareittain. ”Pidättekö molemmat lumesta? Nostakaa kädet yhtä aikaa.” Kysy kolme asiaa leikistä ja leluista. Erilaiset vastaukset ovat yhtä hyviä kuin samanlaiset. Jaa sen jälkeen arkit.',
  'Vastataan vuorotellen: toinen näyttää kuvaa, toinen kuuntelee, ja sitten vaihdetaan. Yksin jäänyt lapsi tekee arkin sinun kanssasi.');
add('K-807', '”Leikki on jo alkanut, ja joku haluaisi mukaan. Mitä hän voi tehdä, ja mitä toiset voivat sanoa?”',
  'Esitä kahden nuken tai palikan kanssa: toinen rakentaa, toinen tulee viereen. Lapset ehdottavat, mitä se sanoo. Kokeilkaa kahta ehdotusta ja katsokaa sitten kuvat.',
  'Kysy: ”Näkevätkö leikkijät, että joku odottaa?” Anna lapsen kokeilla sanat ääneen.');
add('K-960', '”Ryhmässä on sovittu tapoja, joista on kaikille hyötyä. Mitä tässä kuvassa on sovittu?”',
  'Pyydä lapsia opettamaan sinulle yksi teidän sääntönne: ”Miten täällä haetaan leluja? Miten siirrytään syömään?” Kiitä neuvosta. Jatkakaa sitten arkin ensimmäiseen kuvaan.',
  '”Mitä tapahtuisi, jos kaikki tekisivät näin yhtä aikaa?”');
add('K-713', '”Kaksi haluaa samaa. Miten siitä selvitään niin, että leikki jatkuu?”',
  'Ota yksi hieno palikka. Kaksi lasta esittää, että molemmat haluavat sen. Toiset keksivät ratkaisuja: vuorotellen, yhdessä, toinen samanlainen. Kokeillaan jokaista. Sitten avataan arkki.',
  'Lapsi laskee, montako haluajaa ja montako tavaraa kuvassa on. Mitä he voisivat tehdä?');
add('K-709', '”Sanat ja kädet voivat tuntua hyvältä tai pahalta. Millaiset nämä ovat?”',
  'Sano ”Anna se tänne!” ja sitten ”Saisinko sen, kun olet valmis?” Lapset näyttävät peukalolla, kumpaa kuuntelisivat mieluummin. Käytä koko ajan rauhallista ääntä. Seuraavaksi arkin ensimmäinen kohta.',
  'Lue lause vielä kerran ja pysähdy. ”Haluaisitko sinä, että sinulle sanotaan näin?”');
add('K-100', '”Tänään leikkiä ei anneta valmiina. Te keksitte sen.”',
  'Arpokaa liike, paikka ja väline: hypitään, matolla, huivi kädessä. Kokeilkaa, tuleeko siitä leikki. Jokainen pari valitsee sitten arkilta omat kuvansa ja sopii, mistä leikki alkaa.',
  'Jos idea ei synny, lainataan tuttua leikkiä ja muutetaan siitä yksi asia.');
add('K-871', '”Siivous on nopeaa, kun jokaisella tavaralla on oma kotinsa. Missä tämän koti on?”',
  'Vie pipo kirjahyllyyn ja kysy, löytyykö se sieltä huomenna. Lapset ohjaavat sinut oikeaan paikkaan. Kaksi muuta tavaraa vievät lapset itse. Katsokaa sitten arkin kuvat.',
  '”Mistä etsisit tätä, jos tarvitsisit sen nyt?”');
add('K-870', '”Kukaan ei osaa kaikkea heti. Mitä voi tehdä, kun jokin ei vielä onnistu?”',
  'Yritä itse pinota palikoita pää kenollaan ja anna tornin kaatua. ”En osaa vielä. Mitä kokeilisin?” Lapset neuvovat, ja yrität uudelleen. Kertokaa sitten kuvista, mitä niissä tapahtuu.',
  'Lapsi etsii kuvan, jossa asia on ensimmäistä kertaa edessä. Loppu löytyy sen jälkeen askel askeleelta.');
add('K-105', '”Kuvittele, että olet täällä kauan ennen kuin mummot ja papat olivat lapsia. Mitä näkisit, mitä et?”',
  'Luettele asioita: hevonen, bussi, metsä, puhelin. Lapset nousevat, jos sellaisen saattoi nähdä jo hyvin kauan sitten. Metsä on voinut olla aina. Avatkaa arkki ja etsikää vanhin kuva.',
  '”Tarvitaanko tähän sähköä tai moottoria?” Silloin se on yleensä nykyajasta.');
add('K-471', '”Jokainen aikuinen on ollut vauva. Kuka näistä on elänyt vasta vähän aikaa ja kuka kauimmin?”',
  'Liikkukaa ajassa: vauva konttaa, lapsi hyppii, aikuinen kävelee reippaasti, vanhus astelee rauhassa. Vaihda sanaa yllättäen. Etsikää sitten kuvista nuorin.',
  'Verratkaa kahta kuvaa: ”Kumpi heistä on nuorempi?” Ottakaa nuoremman viereen seuraava kuva ja verratkaa uudelleen.');
add('K-966', '”Kun ryhmä ei ole yhtä mieltä, voidaan äänestää. Jokaisella on yksi ääni. Mistä näkee, mikä voitti?”',
  'Äänestäkää, kumpi laulu lauletaan. Jokainen panee palikkansa valitsemansa laulun viereen. Laskekaa pinot ja laulakaa voittaja. Toinen laulu jää odottamaan vuoroaan.',
  'Pisteitä kosketaan yksitellen, ja sinä sanot luvut mukana. Verratkaa rivejä vasta, kun molemmat on laskettu.');
add('K-103', '”Lelut ja värit kuuluvat kaikille. Jokainen valitsee itse, eikä kukaan voi valita väärin. Mitä sinä otat?”',
  'Levitä lattialle erivärisiä kyniä. Jokainen ottaa sen, jonka haluaa juuri tänään, ja kertoo yhden asian, jonka sillä piirtäisi. Katsotaan sitten, mistä arkilla valitaan.',
  'Lapsi panee sormen ensin sen kuvan päälle, joka kiinnostaa. Valintaa ei tarvitse selittää kenellekään.');
add('K-852', '”Toinen oppii katsomalla, toinen tekemällä, kolmas tarvitsee hiljaisen paikan. Mikä tässä auttaa?”',
  'Opeta yksi uusi käsimerkki kolmella tavalla: kerro se, näytä se ja tehkää se yhdessä. ”Mikä tapa auttoi sinua?” Kaikki tavat kelpaavat. Sen jälkeen katsotaan arkin ensimmäinen lapsi.',
  'Kuvasta etsitään, mitä lapsi tekee ja mikä hänellä on hankalaa. Apu liittyy juuri siihen.');
add('K-786', '”Joku voisi tarvita apua. Mistä sen huomaa, ja mitä hänelle voi sanoa?”',
  'Esitä, että kannat isoa pinoa kirjoja. Odota. Kun joku tarjoutuu, vastaa: ”Kiitos, voisitko avata oven?” Kerro, että joskus vastaus on ”osaan itse”, ja sekin on hyvä. Sitten arkin ensimmäinen kuva.',
  'Lapsi kertoo, mikä kuvan ihmiseltä ei juuri nyt onnistu. Siitä avun arvaa.');
add('K-156', '”Suomen lipussa on kaksi väriä. Missä kohdassa lippua kumpikin on?”',
  'Etsikää huoneesta jotakin valkoista ja jotakin sinistä. Piirtäkää sitten sormella ilmaan iso suorakulmio ja siihen risti. Kerro, että Suomen itsenäisyyspäivä on joulukuun kuudes.',
  'Näytä, missä risti kulkee: yksi raita pystyssä, toinen vaakatasossa. Risti tehdään ensin, ja muu jää valkoiseksi.');
add('K-213', '”Jokaisella ammatilla on omat välineensä. Kenelle tämä kuuluu?”',
  'Esitä jokin ammatti: ajat bussia, leikkaat hiuksia, sammutat tulta. Lapset arvaavat, ja arvaaja saa esittää seuraavan. Etsikää arkilta ammattilainen, jonka kaikki tuntevat.',
  '”Mitä hän tekee käsillään koko päivän?” Väline löytyy siitä liikkeestä.');
add('K-723', '”Kartta on kuin kuva linnun silmin. Mennään sormella kävelylle. Mistä lähdetään?”',
  'Rakenna lattialle tie narusta ja sen varrelle kolme palikkaa: koti, puisto, kauppa. Nalle kulkee tietä, ja lapset kertovat, mitä tulee ensin ja mitä sen jälkeen. Arkilla sormi on nalle.',
  'Sormi pysyy tiellä eikä hypi. Jokaisen paikan kohdalla sanotaan sen nimi, ennen kuin matka jatkuu.');
add('K-724', '”Maapallolla on paikkoja, joissa on aina lunta, ja paikkoja, joissa on aina lämmin. Kumpaan tämä sopii?”',
  'Matkustetaan lattialla: jäällä liu’utaan ja hytistään, kuumassa hiekassa nostellaan varpaita, sademetsässä väistetään isoja lehtiä. Lue sen jälkeen arkin ensimmäinen kohta.',
  'Katsokaa ihoa, turkkia tai lehtiä: suojaavatko ne kylmältä vai kuumalta?');
add('K-206', '”Jotkut pääsevät ilmaan ja toiset eivät, vaikka kuinka yrittäisivät. Miten tämä liikkuu?”',
  'Sano kulkuneuvoja ja eläimiä vuorotellen. Jos se lentää, kaikki levittävät siipensä. Jos ei, he polkevat jalkaa. Kokeilkaa: lokki, juna, västäräkki, siili.',
  '”Onko sillä siivet tai potkuri?” Lapsi etsii ne kuvasta sormella.');
add('K-888', '”Leipomossa ostetaan ja maksetaan. Kuuntele tarkasti, mitä asiakas haluaa tai paljonko se maksaa.”',
  'Leikitään kauppaa kolmella lelulla. Yksi myy, toinen ostaa ja maksaa palikoilla tai paperirahalla. Mitä sanotaan, kun tullaan ja kun lähdetään? Katsokaa sitten arkin ensimmäinen kuva.',
  'Lapsi panee jokaisen euron kohdalle yhden palikan ja laskee, riittävätkö ne.');
add('K-725', '”Koulussa on monta aikuista, ja jokaisella on oma työnsä. Kenen luo menisit, jos …?”',
  'Kysy, keitä aikuisia lapset uskovat koulussa olevan. Kerää vastaukset ja lisää niihin yksi, vaikka huoltomies tai koulukuljettaja. Kukaan ei vielä tarvitse tietää kaikkea. Lue sitten ensimmäinen kysymys.',
  'Mieti yhdessä, missä tämä aikuinen on: keittiössä, pihalla, luokassa? Paikka kertoo työstä paljon.');
add('K-812', '”Koulu on iso, mutta jokaisella huoneella on oma tehtävänsä. Mitä täällä tehdään?”',
  'Kuvailkaa esiopetuksen omia tiloja arvoituksina: ”Täällä riisutaan kengät.” ”Täällä nukutaan tai levätään.” Lapset osoittavat suunnan. Samalla tavalla tutkitaan koulun tiloja arkilla.',
  '”Mitä siellä olisi lattialla, seinillä tai pöydillä?”');
add('K-779', '”Eri puolilla maailmaa syödään eri tavoilla, ja jokainen tapa on hyvä. Millä tämä nostetaan suuhun?”',
  'Syökää ilmassa: keittoa lusikalla, sitten leipää käsin, sitten nuudeleita kahdella puikolla, joita kaksi sormea esittää. Mikä oli hankalinta? Katsokaa sitten arkin ruoat.',
  'Kysy, valuuko ruoka, murtuuko se vai voiko siihen tarttua. Monella ruoalla on useampi hyvä tapa.');
module.exports = require(fs.existsSync(path.join(__dirname, 'sub-pool.fi-world-k.js')) ? './sub-pool.fi-world-k.js' : '../lists/sub-pool.fi-world-k.js').texts(T, __filename);
