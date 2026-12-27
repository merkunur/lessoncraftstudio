'use strict';
/**
 * Finnish substitute sessions (sijaistuokiot), matematiikka esiopetus (fi-units-math-k, 2026-12-27): the texts by worksheet type. Every text
 * is true of ALL pages of its type (easier, basic, harder); no answer and no picture of one page. The substitute is spoken to as sinä,
 * ” … ” is what is said to the children. A start needs only things every group has.
 *
 * Several of these types also stand in substitute lessons of 1. luokka or of another area of esiopetus, whose files own the type's own
 * script. So these texts are given to MY sessions (byPack, over everything else), and as the type's script only where no other Finnish file has one.
 */
const fs = require('fs');
const path = require('path');
const T = {};
const add = (point, type, say, first, stuck) => { T[point + ' ' + type] = { point, type, text: { say, first, stuck } }; };

// --- paikka, koko, lajittelu
add('K:position-words', 'K-066',
  '”Kuvat ovat riveissä päällekkäin. Kuuntele, mikä rivi pitää etsiä, ja koske siihen sormella ennen kuin otat kynän.”',
  'Pinotkaa kolme kirjaa. Kysy, mikä on ylhäällä, mikä alhaalla ja mikä niiden välissä. Sitten lapset koskevat omaa päätään, vatsaansa ja varpaitaan, kun sanot ”ylhäällä”, ”keskellä” tai ”alhaalla”.',
  'Peitä muut rivit paperilla niin, että vain yksi rivi kerrallaan näkyy. Lapsi kertoo, onko se ylhäällä, keskellä vai alhaalla.');
add('K:position-words', 'K-067',
  '”Tällä arkilla on iso kuvio, ja kuvia on sen sisällä ja ulkona. Kulje ensin sormella kuvion reunaa pitkin koko matka ympäri.”',
  'Tee narusta tai teipistä lattialle iso rengas. Pane nalle sen sisäpuolelle ja kenkä ulkopuolelle. Lapset hyppäävät renkaaseen ja sieltä pois sen mukaan, mitä sanot.',
  'Lapsi panee sormen kuvan päälle ja lähtee siitä kohti paperin reunaa. Jos sormi törmää viivaan, kuva on sisäpuolella.');
add('K:compare-size-extremes', 'K-035',
  '”Katso rivin kuvia niin kuin mittaisit niitä: mikä kuva ulottuu ylimmäksi? Kerro se ensin kaverille ja ympyröi vasta sitten.”',
  'Rakentakaa pöydälle kolme palikkatornia, joista yksi on selvästi muita korkeampi. ”Mistä näet sen?” Pane viivoitin tornien päälle vaakasuoraan, niin ero näkyy.',
  'Pane paperin reuna rivin yläpuolelle ja laske sitä hitaasti alaspäin. Se kuva, joka jää ensimmäisenä paperin alle, on korkein.');
add('K:compare-size-extremes', 'K-040',
  '”Sama kuva on tässä monta kertaa, isona ja pienenä. Etsi vain isot. Pienet saavat jäädä ilman ympyrää.”',
  'Ota esille iso ja pieni pallo tai kirja. Lapset näyttävät käsillään, kumman nostat: kädet leveälle tai lähelle toisiaan. Etsikää arkilta yhdessä ensimmäinen iso kuva.',
  'Lapsi valitsee yhden ison kuvan malliksi. Joka kuvasta hän kysyy: ”Oletko yhtä iso kuin tämä?”');
add('K:compare-size-extremes', 'K-079',
  '”Joka rivillä sama muoto on monen kokoisena. Etsi suurin. Se ei aina ole samassa kohdassa.”',
  'Leikkaa paperista kolme erikokoista ympyrää ja pane ne lattialle sekaisin. Lapset kertovat, mikä on suurin. Pane pienemmät sen päälle, niin kaikki näkevät, että ne mahtuvat siihen.',
  'Peitä kädellä yksi muoto ja vertaa kahta muuta. Suurempi niistä jää mukaan seuraavaan vertailuun.');
add('K:order-by-size', 'K-036',
  '”Nämä kuvat haluavat jonoon. Mikä on matalin? Se saa ykkösen. Sitten etsit aina seuraavaksi korkeamman.”',
  'Pyydä lapsia asettamaan neljä pulloa tai palikkatornia järjestykseen matalimmasta alkaen. Kulkekaa jono läpi ja sanokaa: ”Tämä on korkeampi kuin edellinen.” Kirjoittakaa sitten arkin ensimmäinen luku yhdessä.',
  'Lapsi numeroi vain matalimman ja korkeimman. Kaksi kuvaa on vielä jäljellä: kumpi niistä on matalampi?');
add('K:classify-count-kinds', 'K-060',
  '”Kuvassa on monta lajia sekaisin. Valitse yksi laji ja etsi se joka puolelta. Laske vasta, kun olet löytänyt kaikki.”',
  'Sekoita pöydälle kyniä ja palikoita. ”Montako kynää?” Yksi lapsi siirtää kynät sivuun, ja muut laskevat mukana. Kirjoita luku. Sen jälkeen lasketaan palikat.',
  'Lapsi panee pienen pisteen jokaiseen kuvaan, jonka on jo laskenut. Yhdellä kertaa etsitään vain yhtä lajia.');
add('K:scene-search', 'K-059',
  '”Ruudussa on kuva. Sen kaltaisia on piilossa muiden joukossa. Etsi rauhassa, rivi kerrallaan, niin yksikään ei jää huomaamatta.”',
  'Levitä lattialle leluja ja näytä yhtä niistä. ”Onko täällä toinen samanlainen?” Kulkekaa katseella vasemmalta oikealle ja vasta sitten seuraavalle riville. Näin etsitään arkillakin.',
  'Pane viivoitin sen rivin alle, jota lapsi katsoo. Kun rivi on tutkittu, viivoitin siirtyy alaspäin.');
add('K:scene-search', 'K-371',
  '”Tavallisissa tavaroissa on muotoja. Katso kuvaa ja mieti, onko siinä pyöreä reuna vai suorat sivut ja kulmat.”',
  'Kävelkää huoneessa ja koskekaa kahta tavaraa: jotakin pyöreää ja jotakin, jossa on neljä kulmaa. Piirtäkää kummankin reuna ilmaan. Kumpi muoto löytyy arkin ensimmäisestä kuvasta?',
  'Lapsi kulkee sormella kuvan reunaa. Tuleeko vastaan kulma? Jos ei tule, muoto on pyöreä.');

// --- lukumäärät
add('P:how-many-are-we', 'K-157',
  '”Tänään lasketaan lapsia. Kun joku puuttuu, sekin on laskemista. Kuuntele, kun luen ohjeen, ja vastaa yhdelle riville kerrallaan.”',
  'Laskekaa ensin tämän pöydän lapset: jokainen sanoo yhden luvun ja istuu alas. Kysy vain, montako meitä on, ei sitä, miksi joku on poissa. Rivien kysymykset luet opettajan sivulta.',
  'Pane pöydälle palikka jokaista kuvan lasta kohti. Palikoita voi siirtää ja laskea niin monta kertaa kuin tarvitaan.');
add('K:count-how-many', 'K-007',
  '”Laske kuvat ja etsi luku, joka kertoo saman. Vedä niiden välille viiva. Viivat saavat mennä ristiin.”',
  'Pane lattialle kolme kasaa palikoita ja niiden toiselle puolelle luvut lapuilla, eri järjestykseen. Lapset vetävät narun kasasta oikean lapun luo. Tehkää arkilla ensimmäinen viiva yhdessä.',
  'Lapsi koskee kuvaa ja sanoo luvun, koskee seuraavaa ja sanoo seuraavan. Viimeinen luku kertoo, montako niitä on.');
add('K:count-how-many', 'K-006',
  '”Joka ruudussa on eri määrä kuvia. Laske ne ja kirjoita luku. Jos et muista, miltä numero näyttää, kysy tai katso mallia.”',
  'Kirjoita taululle luvut nollasta kymmeneen malliksi. Pudottakaa sitten palikoita koriin: lapset laskevat, ja yksi näyttää mallista oikean luvun.',
  'Merkitse kuva, josta laskeminen alkaa, pienellä pisteellä. Lapsi yliviivaa kevyesti jokaisen lasketun kuvan.');
add('K:count-how-many', 'K-004',
  '”Kymppiruudukossa on kymmenen ruutua, viisi kummallakin rivillä. Katso, ovatko rivit täynnä, ja kirjoita sitten, montako kuvaa on.”',
  'Piirrä isolle paperille kymppiruudukko. Täyttäkää ylärivi napeilla: viisi. Lisää alariville neljä. ”Pitääkö viisi laskea uudelleen?” Jatkakaa viidestä: kuusi, seitsemän, kahdeksan, yhdeksän.',
  'Kysy: ”Onko ylärivi täynnä?” Jos on, siinä on viisi. Lapsi laskee vain ne, jotka ovat alarivillä.');
add('K:count-how-many', 'K-027',
  '”Tässä on paljon laskettavaa, ja kuvat ovat riveissä. Laske rivi kerrallaan äläkä hyppää. Kirjoita luku, kun olet varma.”',
  'Laskekaa yhdessä lattialaattoja, ikkunoita tai naulakon koukkuja niin, että yksi osoittaa ja muut sanovat luvut. Mistä tietää, mistä aloitettiin? Sopikaa sama tapa arkille.',
  'Lapsi panee paperin niiden rivien päälle, joita ei ole vielä laskettu, ja siirtää sitä alaspäin rivi kerrallaan.');
add('K:zero', 'K-129',
  '”Joskus lautasella on jotakin ja joskus ei yhtään mitään. Silloin luku on nolla. Kuuntele, mitä riviltä kysytään.”',
  'Pane lautaselle viisi palikkaa ja kaada ne kaikki koriin. ”Montako lautasella on nyt? Ei yhtään. Se on nolla.” Lapset tekevät sormista ison nollan. Lue rivien kysymykset opettajan sivulta.',
  'Lapsi panee palikan jokaisen kuvan ruoan päälle. Jos yhtään palikkaa ei tarvita, vastaus on nolla.');
add('K:conservation', 'K-445',
  '”Välillä kuvat ovat lähekkäin, välillä kaukana toisistaan. Näyttääkö ryhmä isolta? Laske, niin tiedät, onko niitä yhtä monta.”',
  'Pane pöydälle kaksi riviä, kummassakin neljä nappia. Levitä toinen rivi pitkäksi. ”Tuliko nappeja lisää?” Laskekaa molemmat. Lapset kertovat, mikä muuttui ja mikä ei. Etsikää sitten arkilta sanat ”kyllä” ja ”ei”: ”ei” on se lyhyt.',
  'Lapsi panee palikan jokaisen kuvan päälle ja siirtää palikat kahteen riviin, pareittain. Jäikö jompaankumpaan ylimääräinen?');
add('K:compare-groups', 'K-641',
  '”Kuvat etsivät paria toisesta rivistä. Vedä viiva kuvasta kuvaan. Jos jokin kuva jää ilman paria, siinä rivissä on enemmän.”',
  'Pane riviin neljä mukia ja niiden alle kolme lusikkaa. Lapset yhdistävät ne sormella: yksi lusikka, yksi muki. Mikä jäi yksin? Miten rivit saisi yhtä pitkiksi?',
  'Lapsi aloittaa rivin alusta ja vetää yhden viivan kerrallaan. Kuva, jossa on jo viiva, ei saa toista.');
add('K:compare-groups', 'K-009',
  '”Nyt etsitään sitä ryhmää, jossa on vähemmän. Tarkkana: ympyrä ei tule sille ryhmälle, jossa on enemmän.”',
  'Kaksi lasta nostaa sormiaan: toinen kaksi, toinen viisi. ”Kummalla on vähemmän sormia pystyssä?” Kokeilkaa muutama pari. Tehkää sitten arkin ensimmäinen kohta yhdessä.',
  'Pane kummankin ryhmän päälle palikoita, yksi joka kuvalle. Rakentakaa niistä kaksi tornia: matalammassa on vähemmän.');
add('K:compare-groups', 'K-606',
  '”Jokaisessa laatikossa on kaksi lukua. Kumpi on suurempi? Väritä vain se.”',
  'Laske kaksi lukulappua lattialle, vaikkapa 3 ja 8. Lapset hyppäävät niin monta kertaa kuin luvut sanovat. Kummasta tuli enemmän hyppyjä? Katsokaa sitten arkin ensimmäistä laatikkoa.',
  'Lapsi etsii molemmat luvut lukujonosta. Se, joka tulee jonossa myöhemmin, on suurempi.');
add('K:one-more-one-less', 'K-443',
  '”Kuvien vieressä on merkki, joka kertoo, mitä tehdään. Luetaan se ensin yhdessä, ja sitten sinä teet niin.”',
  'Pane pöydälle kolme palikkaa. Sano ”yksi lisää”, ja lapsi tuo yhden. Sano ”yksi vähemmän”, ja lapsi vie yhden. Ennen laskemista muut arvaavat, montako niitä on. Käykää sitten läpi arkin merkit.',
  'Lapsi tekee kohdan ensin palikoilla: rakentaa määrän, lisää tai ottaa yhden ja katsoo, montako on nyt.');
add('K:find-the-change', 'K-161',
  '”Ensin näet, mitä oli ennen, ja sitten, mitä on nyt. Tuliko jotakin lisää vai lähtikö jotakin pois? Montako?”',
  'Pane lattialle neljä kenkää. Lapset sulkevat silmänsä, ja sinä viet yhden pois. ”Mitä tapahtui?” Tehkää toinen kierros niin, että tavaroita tulee lisää. Lue rivien ohjeet opettajan sivulta.',
  'Peitä se osa, joka on molemmissa kuvissa samanlainen. Lapsi laskee vain ne, jotka tulivat tai lähtivät.');

// --- muodot, jonot, reitit
add('K:count-sides', 'K-076',
  '”Kuvioilla on suoria sivuja. Laske sivut ja vedä viiva siihen lukuun, joka kertoo, montako niitä on.”',
  'Tehkää pöydälle kuvio jäätelötikuista tai kynistä: yksi tikku on yksi sivu. Lisätkää tikku ja sulkekaa kuvio uudelleen. ”Montako sivua nyt?” Lapset koskevat jokaista sivua.',
  'Merkitse sivu, josta lapsi aloittaa, pienellä viivalla. Kun hän on taas sen kohdalla, kaikki on laskettu.');
add('K:count-sides', 'K-075',
  '”Kulje sormella kuvion ympäri ja laske, montako suoraa sivua tulee vastaan. Kirjoita luku.”',
  'Kulkekaa käsi pöydän reunalla kerran ympäri. Joka kulmassa alkaa uusi sivu, ja lapset sanovat seuraavan luvun. Mistä tietää, että ollaan taas alussa?',
  'Lapsi vetää jokaisen lasketun sivun päälle värillisen viivan. Ilman väriä oleva sivu on vielä laskematta.');
add('K:faces-of-solids', 'K-822',
  '”Kun tavaran painaa maaliin ja sitten paperille, siitä jää jälki. Katso tavaran pohjaa: millaisen jäljen se tekee?”',
  'Hae muki, palikka ja kirja. Piirtäkää jokaisen pohjan ympäri paperille. Mikä muoto tuli mukista, mikä kirjasta? Rivien ohjeet ovat opettajan sivulla; lue ne ääneen.',
  'Anna lapselle samanlainen oikea tavara. Hän koskee sen pohjaa kädellään: onko siinä kulmia vai pyöreä reuna?');
add('K:patterns', 'K-047',
  '”Kuvat tulevat järjestyksessä, ja sama järjestys alkaa aina alusta. Sano jono ääneen, niin kuulet, mitä puuttuu lopusta.”',
  'Pane lattialle kynä, kenkä, palikka, kynä, kenkä. ”Mitä seuraavaksi?” Lapset jatkavat jonoa vielä kuudella tavaralla. Lukekaa sitten arkin ensimmäinen jono yhteen ääneen.',
  'Vedä pystyviiva aina siihen, mistä järjestys alkaa alusta. Lapsi vertaa viimeistä osaa ensimmäiseen.');
add('K:patterns', 'K-049',
  '”Jonossa on tyhjä kohta. Katso, mitä on sen molemmin puolin, ja keksi, mikä sieltä puuttuu.”',
  'Pyydä kuusi lasta riviin: kädet ylhäällä, kädet alhaalla, kädet ylhäällä ja niin edelleen. Yksi menee kyykkyyn. Miten hänen kätensä olivat? Mistä muut tietävät sen?',
  'Lue jonoa alusta alkaen rytmissä ja jatka tyhjän kohdan yli. Lapsi sanoo puuttuvan sanan.');
add('K:patterns', 'K-052',
  '”Tässä jonossa kuvat kääntyvät ylös ja alas. Tee sama kädellä, kun sanot jonoa, niin tiedät, miten viimeinen menee.”',
  'Nouskaa ja menkää kyykkyyn sen mukaan, mitä sanot: ylös, alas, ylös, alas. Jätä sitten viimeinen sana sanomatta. Mitä lapset tekevät? Se on jonon sääntö.',
  'Lapsi näyttää jokaisen kuvan kohdalla peukalolla ylös tai alas ja jatkaa samalla rytmillä tyhjään ruutuun.');
add('P:nature-pattern-mat', 'K-154',
  '”Käpyjä, kiviä, lehtiä: niistä voi tehdä jonon, jossa on sääntö. Kuuntele, kun luen jonon, ja jatka siitä.”',
  'Jos ryhmällä on luonnon tavaroita, tehkää jono niistä, muuten kahdenlaisista palikoista: kaksi punaista, yksi keltainen, kaksi punaista, yksi keltainen. Lapset jatkavat ja kertovat säännön. Lue jonot opettajan sivulta.',
  'Lapsi panee sormen ensimmäisen kuvan päälle ja etsii, missä sama kohta tulee uudelleen. Siitä jono alkaa alusta.');
add('K:arrow-code-paths', 'K-958',
  '”Nuolet ovat ohjeita: yksi nuoli, yksi askel. Kulje sormella ruudusta ruutuun ja katso, mihin päädyt.”',
  'Pane lattialle yhdeksän paperia, kolme riviä. Piirrä kolme nuolta lapuille. Yksi lapsi kulkee papereilla, muut lukevat nuolia. Tuliko hän sinne, minne piti? Lue arkin ohjeet opettajan sivulta.',
  'Pane pieni nappula eläimen paikalle ja siirrä sitä yksi ruutu jokaisen nuolen kohdalla. Sanokaa suunta ääneen.');
add('K:numbers-around-us', 'K-955',
  '”Numeroita on kaikkialla, ja ne kertovat eri asioita. Mikä numero kertoo hinnan? Mikä kertoo, missä joku asuu? Kuuntele tarkasti.”',
  'Etsikää tästä huoneesta kaksi numeroa. Mitä tapahtuisi, jos kellossa ei olisi numeroita? Nimetkää sitten arkin kuvat yhdessä, ja lue rivien kysymykset opettajan sivulta.',
  'Peitä muut kuvat ja kysy yhdestä kerrallaan: ”Mihin tätä numeroa tarvitaan?”');

// --- numerot, lukujono, järjestys
add('K:numeral-formation', 'K-237',
  '”Numeroilla on oma reittinsä. Aloita oranssista pisteestä ja kulje nuolten mukaan. Ei ole kiire.”',
  'Kirjoittakaa numero ensin isona ilmaan ja sitten sormella pöytään. Kun käsi muistaa reitin, otetaan kynä.',
  'Kirjoita numero isona paperille. Lapsi ajaa sen läpi pikkuautolla tai sormella kolme kertaa.');
add('K:numeral-formation', 'K-467',
  '”Tällä arkilla tehdään kaksi asiaa: ensin lasketaan, sitten kirjoitetaan luku katkoviivoja pitkin.”',
  'Taputa kolme kertaa. ”Mikä luku?” Kirjoita 3 taululle hitaasti ja kerro, mihin kynä kulkee. Lapset kirjoittavat sen ilmaan. Laskekaa sitten arkin ensimmäinen rivi yhdessä.',
  'Laskekaa rivi yhdessä ääneen. Lapsi kulkee katkoviivan ensin sormella ja vasta sitten kynällä.');
add('K:ordinal-position', 'K-336',
  '”Jonossa on lippu. Siitä laskeminen alkaa, oli se kummassa päässä tahansa. Etsi siis lippu ennen kuin lasket.”',
  'Neljä lasta menee jonoon. Anna nalle sille, joka on toisessa päässä: siitä aloitetaan. ”Kuka on toinen?” Siirrä nalle toiseen päähän. Kuka on toinen nyt?',
  'Lapsi panee sormen lipun päälle, liikkuu siitä kuva kerrallaan ja sanoo: ensimmäinen, toinen, kolmas.');
add('K:ordinal-position', 'K-320',
  '”Kuvat ovat jonossa. Laske lipusta alkaen, monesko kuva saa merkin, ja piirrä merkki siihen.”',
  'Pankaa viisi lelua jonoon ja sen alkuun lappu, johon on piirretty lippu. ”Kosketa kolmatta.” Kysy muutama paikka lisää.',
  'Laskekaa yhdessä järjestysluvuilla ja koskekaa jokaista kuvaa. Pysähtykää, kun oikea luku tulee.');
add('K:ordinal-position', 'K-031',
  '”Jono alkaa nuolesta. Osa kuvista on merkitty. Monesko merkitty kuva on? Kirjoita se.”',
  'Pankaa kuusi kenkää jonoon ja teipinpala yhden päälle. ”Monesko kenkä sai teipin?” Laskekaa jonon alusta. Näytä, miten järjestysluku merkitään: luku ja piste.',
  'Lapsi laskee aina nuolesta alkaen, vaikka edellinen merkitty kuva olisi ihan vieressä.');
add('K:count-forward-missing', 'K-019',
  '”Lukujonosta on pudonnut lukuja. Luettele luvut alusta, niin huomaat, mikä puuttuu.”',
  'Laskekaa yhdessä kymmeneen niin, että jokainen lapsi sanoo vuorollaan yhden luvun. Yksi on hiljaa omalla kohdallaan. Mikä luku jäi kuulumatta?',
  'Lapsi aloittaa rivin ensimmäisestä luvusta ja koskee joka ruutua. Tyhjän ruudun kohdalla suu tietää, mikä luku tulee.');
add('K:count-forward-missing', 'K-020',
  '”Nyt jono jatkuu kymmenen yli. Sano luvut järjestyksessä ja kirjoita ne, jotka puuttuvat.”',
  'Marssikaa paikallaan ja laskekaa kahteenkymmeneen, askel jokaiselle luvulle. Pysähtykää 12:een ja kirjoittakaa se taululle. Kumpi numero tulee ensin?',
  'Laita näkyviin lukujono 1–20. Lapsi etsii siitä luvun, joka on ennen tyhjää ruutua, ja katsoo, mikä on sen vieressä.');
add('K:before-after-back', 'K-022',
  '”Kahden luvun välistä puuttuu yksi. Mikä mahtuu väliin?”',
  'Kolme lasta seisoo rivissä. Kuka on keskellä, ketkä ovat hänen naapureitaan? Luvuilla on samanlaiset paikat. Laskekaa yhdessä kymmeneen ja tehkää sitten arkin ensimmäinen kohta yhdessä.',
  'Lapsi sanoo pienemmän luvun ja laskee siitä yhden eteenpäin. Tuleeko sen jälkeen se toinen luku?');
add('K:before-after-back', 'K-023',
  '”Raketti lähtee, kun lasketaan alaspäin. Lue luvut suuremmasta pienempään ja kirjoita ne, jotka puuttuvat.”',
  'Nostakaa kymmenen sormea ja laskekaa yksi kerrallaan alas. Sanokaa joka kerran, montako on vielä pystyssä. Aloittakaa sitten arkin ensimmäinen rivi yhdessä.',
  'Käännä asia toisin päin: lapsi lukee rivin lopusta alkuun, siis eteenpäin. Silloin puuttuva luku löytyy helpommin.');
add('K:before-after-back', 'K-021',
  '”Keskellä on luku. Mikä tulee juuri ennen sitä ja mikä heti sen jälkeen? Naapurit asuvat sen kummallakin puolella.”',
  'Sano ”kahdeksan”. Lapset kuiskaavat ensin luvun, joka on ennen sitä, ja huutavat sen, joka tulee jälkeen. Kokeilkaa kolmella luvulla.',
  'Näytä lukujonoa. Lapsi peittää sormella keskimmäisen luvun ja lukee sen naapurit.');
add('K:before-after-back', 'K-308',
  '”Aloita isoimmasta luvusta ja kulje alaspäin: kymmenen, yhdeksän. Lopuksi näet, mitä pisteistä tuli.”',
  'Laskekaa yhdessä kymmenestä yhteen niin, että ääni hiljenee koko ajan.',
  'Lapsi etsii seuraavan pisteen sormella ennen kuin kynä lähtee liikkeelle.');
add('K:dot-to-dot-sequence', 'K-294',
  '”Pisteissä on lukuja. Vedä viiva yhdestä kahteen, kahdesta kolmeen ja niin edelleen. Mikä kuva sieltä tulee?”',
  'Arvatkaa ennen aloittamista, mikä kuva on kyseessä. Etsikää yhdessä oranssi piste.',
  'Sano seuraava luku ääneen. Lapsi etsii sen ja vetää viivan vasta sitten.');
add('K:dot-to-dot-sequence', 'K-285',
  '”Pisteitä on kahteenkymmeneen asti. Kulje järjestyksessä, niin kuva valmistuu.”',
  'Laskekaa yhdessä kahteenkymmeneen ja etsikää piste, josta lähdetään.',
  'Lapsi sanoo luvun, etsii sen katseella ja vetää viivan. Pitkässä välissä apuna on viivoitin.');
add('K:dot-to-dot-sequence', 'K-295',
  '”Tämä kuva alkaa yhdestätoista. Etsi oranssi piste ja jatka siitä luku kerrallaan.”',
  'Laskekaa kymmenestä kahteenkymmeneen. Miltä kuulostavat luvut, joiden lopussa on ”toista”?',
  'Näytä lukujonoa 11–20. Lapsi katsoo siitä, mikä luku tulee seuraavaksi.');

// --- hajotelmat, lisääminen, ottaminen, jakaminen
add('K:number-bonds-k', 'K-635',
  '”Näet osan kuvista. Loput ovat mukin alla. Ympyrän luku kertoo, montako niitä on kaikkiaan. Montako on siis piilossa?”',
  'Laskekaa pöydälle yhdessä muutama pieni palikka. Lapset sulkevat silmänsä, ja sinä panet osan mukin alle. He katsovat, montako näkyy, ja näyttävät sormilla, montako arvelevat piilossa olevan. Nosta muki.',
  'Lapsi ottaa yhtä monta palikkaa kuin ympyrän luku kertoo ja siirtää sivuun ne, jotka näkyvät kuvassa. Jäljelle jäävät piilossa olevat.');
add('K:number-bonds-k', 'K-276',
  '”Kaksi pienempää lukua kuuluu yhteen, ja yhdessä ne tekevät yhden isomman. Kuinka iso siitä tulee?”',
  'Ota toiseen käteen yksi palikka ja toiseen kolme. Yhdistä kädet. ”Montako nyt?” Piirrä sama taululle: kaksi ympyrää alas, yksi ylös, viivat väliin. Lapset kertovat, mihin mikin luku tulee.',
  'Lapsi rakentaa kummankin osan palikoista, työntää ne yhteen ja laskee kaikki.');
add('K:number-bonds-k', 'K-274',
  '”Koko luku on ylhäällä, ja se on jaettu kahtia. Toinen osa näkyy. Mikä on toinen?”',
  'Nosta viisi sormea ja taita niistä yksi alas. Mitkä kaksi osaa näette?',
  'Lapsi ottaa palikoita koko luvun verran ja siirtää tunnetun osan sivuun.');
add('K:take-away', 'K-451',
  '”Kymppiruudukossa on pisteitä. Osan päällä on viiva: ne otetaan pois. Montako jää?”',
  'Pane isoon kymppiruudukkoon kuusi nappia ja vie niistä kaksi pois. Kertokaa siitä tarina: ”Kuusi lasta oli hiekkalaatikolla. Kaksi lähti keinumaan.” Montako jäi leikkimään?',
  'Peitä yliviivatut pisteet paperilla. Lapsi laskee ne, jotka näkyvät.');
add('K:whole-and-half', 'K-087',
  '”Puolikkaat ovat aina yhtä suuret. Kun jotakin jaetaan kahdelle, kumpikin saa saman verran.”',
  'Taita paperi niin, että reunat osuvat yhteen, ja avaa se: kaksi puolikasta. Taita toinen paperi miten sattuu. Kumpi on reilu? Lue arkin rivit ääneen, jos mukana on opettajan sivu.',
  'Leikkaa samanlainen muoto paperista. Lapsi taittaa sen viivaa pitkin ja katsoo, peittävätkö palat toisensa.');
add('K:explain-how-i-solved', 'K-821',
  '”Luen pienen tarinan. Tee se napeilla tai piirrä se. Lopuksi kerrot, miten sait sen selville. Tapoja on monta.”',
  'Kerro lyhyt tarina: ”Pihalla on neljä lintua. Yksi lentää pois.” Joku näyttää sen sormilla, joku napeilla, joku piirtää. Vertailkaa tapoja. Lue arkin tarinat opettajan sivulta kahteen kertaan.',
  'Lue tarina uudelleen pätkissä. Jokaisen pätkän jälkeen lapsi tekee sen, mitä siinä tapahtui.');

// --- mittaaminen, aika, kerätty tieto
add('K:measure-fair', 'K-956',
  '”Palikat ovat mitta. Niiden pitää alkaa samasta kohdasta kuin tavara, eikä väliin saa jäädä rakoja. Laske, montako palikkaa pitkä se on.”',
  'Mittaa kirjan pitkä reuna palikoilla ensin väärin, isoin raoin. Lapset huomaavat, mikä on vialla, ja auttavat korjaamaan. Montako palikkaa siihen meni oikeasti?',
  'Lapsi panee sormen palikan päälle ja laskee jokaisen kerran. Aloituskohdan voi merkitä pienellä viivalla.');
add('K:heavy-light', 'K-038',
  '”Iso ei ole aina painava. Mieti, miltä kuvan asia tuntuisi kädessä. Kuuntele tarkasti, kysytäänkö painavampaa vai kevyempää.”',
  'Anna lapsen nostaa samaan aikaan tyhjä pahvilaatikko ja kirja. Kumpi oli isompi, kumpi painavampi? Lue arkin ohje ääneen ja toista vielä se sana, jota etsitään: painavampi vai kevyempi.',
  'Lapsi esittää, että yrittää nostaa kumpaakin. Kummassa hän joutuu ponnistelemaan enemmän?');
add('K:weigh-with-a-balance', 'K-135',
  '”Vaaka kallistuu siihen suuntaan, jossa on painavampi tavara. Kuuntele, mitä joka riviltä kysytään.”',
  'Ripustakaa kaksi samanlaista kassia vaatepuun päihin tai pitäkää niitä käsissä. Pane toiseen kirja. Mitä tapahtuu? Kummalla puolella on painavampi? Lue rivit opettajan sivulta.',
  'Lapsi levittää kätensä vaa’aksi ja miettii, kumpi käsi painuu alas. Sitten hän etsii kuvan, jossa on samoin.');
add('K:my-day', 'K-886',
  '”Päivä menee aina samassa järjestyksessä: aamu, päivä, ilta, yö. Mieti, missä kohdassa päivää kuva tapahtuu.”',
  'Esittäkää kolme asiaa: haukotellaan ja venytellään, syödään lounasta, pestään iltapesu. Missä järjestyksessä ne menevät? Älä kysy, mitä kenenkin kotona tehdään. Lue ohjeet opettajan sivulta.',
  'Kysy kahdesta kuvasta kerrallaan: ”Kumpi tapahtuu ensin?” Kolmas kuva löytää paikkansa niiden jälkeen.');
add('K:how-long-does-it-take', 'K-138',
  '”Jokin on ohi hetkessä, jokin vie kauan. Kuuntele kysymys tarkasti: kysytäänkö pitkää vai lyhyttä aikaa?”',
  'Kokeilkaa: yksi lapsi hyppää kerran, toinen kävelee huoneen ympäri. Kumpi oli ensin valmis? Kumpi kesti kauemmin? Nimetkää arkin kuvat ja lue sitten kysymykset opettajan sivulta.',
  'Näytelkää kuvat lyhyesti. Lapsi huomaa, kumman kohdalla joutuu odottamaan.');
add('K:tally-marks', 'K-025',
  '”Tukkimiehen viivoilla lasketaan yksi viiva kerrallaan. Viides viiva menee neljän yli. Etsi jokaiselle luvulle oikeat viivat.”',
  'Laskekaa huoneen tuolit: yksi osoittaa, ja sinä vedät viivan jokaisesta. Mitä tehdään viidennelle? Lukekaa lopuksi viivat: viisi ja siitä eteenpäin.',
  'Lapsi panee sormen nipun päälle ja sanoo ”viisi”. Irralliset viivat hän laskee siihen lisää.');
add('K:make-a-picture-graph', 'K-823',
  '”Metsästä löytyi monenlaista. Kun löydöt ovat pylväinä, näkee heti, mitä oli eniten. Kuuntele kysymykset.”',
  'Pinotkaa kolmesta väristä palikoita niin, että jokainen väri on omana torninaan. Mitä on eniten, mitä vähiten? Mistä sen näkee laskematta? Lue arkin ohjeet opettajan sivulta.',
  'Pane viivoitin pylvään yläreunan tasalle. Mikä muista yltää sen yli, mikä jää alle?');

// --- luvut 11–20, pelit ja kauppa
add('K:teen-numbers', 'K-627',
  '”Etsi kuvista kymmenen ja tee niiden ympärille lenkki. Laske sitten, montako jäi ulkopuolelle. Kymmenen ja vähän lisää!”',
  'Kaatakaa pöydälle yhdeksäntoista palikkaa. Laskekaa kymmenen ja pankaa ne laatikkoon. Montako jäi pöydälle? Kirjoita taululle 19 ja näytä, mikä numero kertoo kymmenen ja mikä loput.',
  'Lapsi yliviivaa kuvia yksi kerrallaan kymmeneen asti. Vedä silloin lenkki yhdessä hänen kanssaan.');
add('K:teen-numbers', 'K-448',
  '”Tässä on kaksi kymppiruudukkoa. Jos ensimmäinen on täynnä, siinä on kymmenen. Laske vain, montako toisessa on.”',
  'Piirrä kaksi isoa kymppiruudukkoa. Täyttäkää ensimmäinen napeilla ja pankaa toiseen yksi. ”Kymmenen ja yksi on yksitoista.” Mitä jos yksi lisätään?',
  'Peitä täysi ruudukko ja kirjoita sen päälle 10. Lapsi jatkaa siitä laskemista toisen ruudukon pisteillä.');
add('K:teen-numbers', 'K-637',
  '”Lue luku ja piirrä niin monta pistettä. Täytä ensimmäinen ruudukko kokonaan ennen kuin piirrät mitään toiseen.”',
  'Sano ”kaksitoista”, ja lapset kertovat, miten täytät ison ruudukon napeilla. Montako tulee ensimmäiseen, montako toiseen?',
  'Lapsi piirtää yhden rivin kerrallaan: viisi, kymmenen. Pysähtykää siihen ja laskekaa, montako vielä tarvitaan.');
add('K:count-on', 'K-444',
  '”Laatikossa on jo kuvia, ja luku kertoo, montako. Niitä ei tarvitse laskea uudelleen. Aloita siitä luvusta ja laske loput.”',
  'Pudottakaa pussiin neljä palikkaa ja sulkekaa se. Pane pussin viereen kolme lisää. ”Neljä on pussissa. Viisi, kuusi, seitsemän.” Toistakaa niin, että pussissa on yhdeksän.',
  'Lapsi koskee laatikkoa ja sanoo sen luvun ääneen. Sitten sormi siirtyy ensimmäiseen kuvaan: seuraava luku.');
add('K:dice-tally-which-more-often', 'K-181',
  '”Kun noppaa heittää monta kertaa, viivoista näkee, mikä luku tuli usein ja mikä harvoin.”',
  'Heittäkää noppaa kuusi kertaa ja vetäkää jokaisesta heitosta viiva oikean silmäluvun kohdalle. Mikä tuli useimmin? Tuleekohan sama myös seuraavalla kierroksella? Lue arkin ohjeet opettajan sivulta.',
  'Sano heitto ääneen ja etsikää yhdessä samannäköinen noppa. Siihen kohtaan tulee yksi viiva.');
add('K:pay-with-whole-euros', 'K-139',
  '”Kaupassa maksetaan tasan. Katso hinta ja etsi rahat, jotka yhdessä tekevät saman verran.”',
  'Piirrä lapuille kolikoita, yhden ja kahden euron. Montako yhden euron kolikkoa on yhtä paljon kuin yksi kahden euron kolikko? Entä montako niitä tarvitaan viiden euron seteliin? Lue rivien ohjeet opettajan sivulta.',
  'Lapsi panee kahden euron kolikon kohdalle kaksi palikkaa ja viiden euron setelin kohdalle viisi. Sitten hän laskee palikat.');

// --- katso, vertaa ja päättele
add('K:grid-copy', 'K-286',
  '”Vasemmalla on kuva ruuduissa. Tee oikealle samanlainen: katso, mitkä ruudut on väritetty, ja väritä samat.”',
  'Levitä lattialle kaksi neljän paperin ruudukkoa. Pane ensimmäiseen kaksi palikkaa. Lapset tekevät toiseen aivan samanlaisen. Mistä he tietävät oikean paikan?',
  'Peitä kaikki muut rivit. Lapsi laskee, monesko ruutu rivillä on väritetty, ja panee samaan paikkaan ensin pisteen.');
add('K:grid-copy', 'K-502',
  '”Pieni kuva kasvaa isoksi. Ruudut ovat samassa järjestyksessä, ne ovat vain suurempia.”',
  'Näytä pikkuista ja isoa palikkaa. Etsikää pienestä kuvasta ensimmäinen väritetty ruutu ja sama ruutu isosta.',
  'Tehkää yksi rivi kerrallaan. Lapsi panee pisteen niihin ruutuihin, jotka aikoo värittää.');
add('K:same-different-visual', 'K-039',
  '”Rivillä yksi kuva on erilainen kuin muut. Vertaa kuvia yksi kerrallaan. Kun löydät sen, osaatko kertoa, mikä siinä on toisin?”',
  'Pane riviin neljä lusikkaa tai kynää, yksi niistä toisin päin. Lapset kertovat, mikä poikkeaa ja miten. Etsikää sitten arkin ensimmäisen rivin erilainen.',
  'Lapsi panee vasemman sormen ensimmäisen kuvan päälle ja siirtää oikeaa sormea kuvasta kuvaan: ”Sama, sama, eri.”');
add('K:same-different-visual', 'K-044',
  '”Rivin kuvat ovat muuten samanlaisia, mutta yksi on eri kokoa. Onko se isompi vai pienempi kuin muut?”',
  'Pinoa neljä samanlaista kirjaa tai palikkaa ja yksi pienempi. Mistä sen huomaa? Katsokaa arkin ensimmäistä riviä ensin kaukaa, sitten läheltä.',
  'Pane paperin reuna kuvien yläreunan tasalle. Yksi kuva jää sen alle tai nousee sen yli.');
add('K:same-different-visual', 'K-062',
  '”Kahdella kuvalla on aivan samat yksityiskohdat. Ne ovat kaksoset. Muut vain näyttävät melkein samoilta.”',
  'Etsikää huoneesta kaksi aivan samanlaista tavaraa. Mistä tietää, että ne ovat samanlaiset?',
  'Valitkaa yksi yksityiskohta ja tarkistakaa se jokaisesta kuvasta. Vääränlaiset voi peittää.');
add('K:same-different-visual', 'K-058',
  '”Joka kuvalla on kaksonen jossakin muualla arkilla. Etsi se ja vedä viiva.”',
  'Levittäkää lattialle kolmen parin kengät sekaisin ja etsikää parit.',
  'Aloittakaa kuvasta, joka on lapselle tuttu. Sormi etsii kaksosen, kynä seuraa perässä.');
add('K:same-different-visual', 'K-078',
  '”Muodot ovat hukanneet parinsa. Etsi kaksi samanlaista ja yhdistä ne viivalla.”',
  'Sano muoto, ja lapset tekevät sen sormillaan. Kenen muoto näyttää samalta?',
  'Laskekaa kulmat ensimmäisestä muodosta ja etsikää toinen, jossa niitä on yhtä monta.');
add('K:same-different-visual', 'K-080',
  '”Rivillä on muotoja. Yksi ei sovi joukkoon. Mikä se on, ja miksi?”',
  'Pane riviin kolme pyöreää tavaraa ja yksi kulmikas. Mikä niistä lähtisi pois?',
  'Lapsi sanoo jokaisen muodon ääneen. Se, joka kuulostaa eriltä, on etsitty.');
add('K:shadow-closure', 'K-057',
  '”Varjossa ei näy värejä, vain reuna. Katso, millaiset korvat, jalat tai nurkat kuvassa on, ja etsi sama reuna varjoista.”',
  'Pidä lelua ikkunan tai lampun edessä niin, että siitä näkyy tumma hahmo. Mistä lapset tuntevat sen? Käännä lelua: miten varjo muuttuu?',
  'Lapsi kulkee sormella kuvan reunaa ja sanoo, missä on uloke tai kolo. Samaa kohtaa etsitään varjoista.');
add('K:shadow-closure', 'K-069',
  '”Kuvasta näkyy vain pala. Mikä se voisi olla? Etsi kokonainen kuva, johon pala kuuluu.”',
  'Pidä kirjaa jonkin tavaran edessä niin, että siitä näkyy vain reuna. Lapset arvaavat ja perustelevat. Siirrä kirjaa vähän kerrallaan. Kokeilkaa toisella tavaralla.',
  'Kysy palan väristä ja yhdestä yksityiskohdasta. Lapsi sulkee pois sen kuvan, johon se ei ainakaan kuulu.');
add('K:what-is-missing', 'K-768',
  '”Tavarat ovat ensin kaikki paikalla. Sitten ne vaihtavat paikkaa, ja jotakin on poissa. Mitä?”',
  'Pane tarjottimelle kolme tavaraa. Lapset nimeävät ne ja sulkevat silmänsä. Siirtele tavaroita ja ota yksi pois. Mikä katosi? Lisää tavara jokaisella kierroksella.',
  'Lapsi panee sormen yhden tavaran päälle ja etsii saman toisesta kuvasta. Se, jolle ei löydy paria, on kadonnut.');
add('K:matrix-logic', 'K-068',
  '”Kuvat ovat ruuduissa, ja yksi ruutu on tyhjä. Katso, mitä sen rivillä on, ja valitse pala, joka sopii siihen.”',
  'Pankaa lattialle kaksi kynää vierekkäin ja niiden alle kaksi palikkaa. Peitä yksi. Mitä käden alla on? Mistä sen tietää, vaikka sitä ei näe?',
  'Peitä muut rivit. Lapsi nimeää rivin kuvat ja jatkaa sanomalla, mikä tyhjään kuuluu.');
add('K:spot-the-difference', 'K-061',
  '”Kuvat ovat melkein samanlaiset. Oikeanpuoleisessa jokin on muuttunut. Etsi se ja ympyröi.”',
  'Seiso lasten edessä, käänny selin ja muuta yksi asia, esimerkiksi hihan pituus. Mikä muuttui?',
  'Jakakaa kuva osiin: ensin yläosa kummastakin, sitten alaosa.');
add('K:spot-the-difference', 'K-398',
  '”Kuvat näyttävät samoilta, mutta alemmassa on virheitä. Katso myös värejä. Rastita ruutu, kun löydät yhden.”',
  'Valitkaa yksi kohta ylemmästä kuvasta ja etsikää sama kohta alemmasta. Onko siinä kaikki?',
  'Lapsi osoittaa yhtä asiaa ylhäällä ja samaa alhaalla. Peitä muu kuva paperilla.');
add('K:spot-the-difference', 'K-399',
  '”Alemmasta kuvasta puuttuu asioita. Kun näet tyhjän kohdan, ympyröi se ja rastita yksi ruutu.”',
  'Nimetkää ylemmästä kuvasta viisi asiaa. Ovatko ne kaikki alempanakin?',
  'Kysy yhdestä asiasta kerrallaan: ”Tässä se on. Onko se tuollakin?”');
add('K:spot-the-difference', 'K-400',
  '”Joka rivillä on sama pieni kuva kaksi kertaa. Oikeanpuoleisessa on yksi virhe. Löydätkö sen?”',
  'Tehkää ensimmäinen rivi yhdessä. Kertokaa vuorotellen, mitä vasemmassa kuvassa on.',
  'Lapsi peittää molemmista kuvista alaosan ja vertaa ensin yläosat, sitten toisin päin.');
add('K:pre-writing-strokes', 'K-430',
  '”Tämä kuva on tehty muodoista. Seuraa viivoja, niin muodot tulevat näkyviin. Ei haittaa, jos kynä välillä eksyy.”',
  'Mitä muotoja kuvassa on? Osoittakaa yksi ympyrä ja yksi kolmio. Piirtäkää ne ilmaan ennen kynää.',
  'Lapsi kulkee muodon ensin sormella ympäri ja piirtää sitten yhden sivun kerrallaan.');
add('K:pre-writing-strokes', 'K-432',
  '”Sama kuva on tässä kolmessa koossa. Lähde isosta, jatka keskikokoiseen ja päätä pieneen.”',
  'Etsikää huoneesta sama esine kolmessa koossa, vaikka kirja. Pankaa ne järjestykseen ja sanokaa: iso, keskikokoinen, pieni.',
  'Kun käsi väsyy, lapsi tekee ensin kaikki isot kuvat. Pienten vuoro tulee, kun kynä taas jaksaa.');
add('K:pre-writing-strokes', 'K-236',
  '”Joka rivillä kynä oppii uuden liikkeen. Aloita pisteestä ja kulje nuolen suuntaan.”',
  'Piirtäkää ensimmäinen viiva ilmaan isona. Kuulostaako se korkealta vai matalalta, nopealta vai hitaalta? Antakaa viivalle ääni.',
  'Lapsi valitsee yhden rivin ja kulkee sen ensin sormella. Muut rivit saavat odottaa.');
add('K:pre-writing-strokes', 'K-247',
  '”Nämä viivat ovat mutkikkaita. Ota yksi rivi kerrallaan ja anna kynän kulkea hitaasti.”',
  'Lapset valitsevat rivin, joka näyttää hauskimmalta. Piirtäkää se yhdessä sormella pöytään kolme kertaa.',
  'Kynä saa levätä jokaisen kuvion välissä. Yksi rivi riittää hyvin.');
add('K:pre-writing-strokes', 'K-248',
  '”Näillä riveillä on viivoja, joita kynä jo osaa. Mikä niistä on sinulle helpoin? Aloita siitä.”',
  'Kysy, missä huoneessa näkyy suora viiva ja missä mutka. Etsikää sitten samat viivat arkilta.',
  'Sano liike ääneen samalla, kun lapsi piirtää: ”ylös, alas” tai ”suoraan, suoraan”.');
add('K:fruit-vegetable', 'K-202',
  '”Kaupan hyllyllä kaikki on mennyt sekaisin. Vie jokainen ruoka viivalla omaan ryhmäänsä.”',
  'Jokainen ajattelee yhtä hedelmää tai vihannesta ja sanoo sen ääneen. Hedelmästä muut nostavat kädet ylös, vihanneksesta he koskevat lattiaan. Näytä sitten arkilta, kummassa laatikossa lukee ”Hedelmät” ja kummassa ”Vihannekset”.',
  'Nimetkää kuva yhdessä ja kysy: ”Syödäänkö tämä useammin jälkiruokana vai lounaan kanssa?” Hedelmä on makea, vihannes useimmiten ei.');
add('K:animal-groups-homes', 'K-204',
  '”Kaksi ryhmää: lemmikit ja villieläimet. Kumpaan tämä eläin kuuluu? Vie se sinne viivalla.”',
  'Tee lattialle narusta kaksi rengasta, toinen lemmikeille, toinen villieläimille. Jokainen valitsee arkilta yhden eläimen, sanoo sen nimen ja menee sen renkaan viereen, johon eläin kuuluu.',
  '”Kuka antaa tälle eläimelle ruokaa? Ihminen, vai hakeeko se ruokansa itse?” Vastaus kertoo ryhmän.');
const maze = (type, say, first, stuck) => add('K:mazes', type, say, first, stuck);
maze('K-405', '”Kuvassa on kulkija, joka haluaa perille. Kulje tie ensin sormella ja piirrä viiva vasta sitten.”', 'Kuka lähtee matkaan, ja minne hän on menossa? Kun tie loppuu kesken, palataan takaisin.', 'Merkitkää umpikuja pienellä rastilla. Lapsi palaa viimeiseen risteykseen ja valitsee toisen tien.');
maze('K-406', '”Tie on leveä, mutta reunoihin ei saa osua. Vie kynä rauhassa alusta loppuun.”', 'Lue ohje ja etsikää kuvasta, kuka lähtee ja mitä hän etsii. Kulkekaa tie sormella: missä se kääntyy?', 'Lapsi pysähtyy ennen mutkaa, katsoo, mihin tie jatkuu, ja jatkaa siitä.');
maze('K-407', '”Tällä kertaa kuljetaan vedessä. Etsi reitti perille ja pysy koko ajan veden puolella.”', 'Näyttäkää ensin sormella, missä on vettä ja missä maata.', 'Kääntäkää paperia niin, että lapsi piirtää aina itsestään poispäin.');
maze('K-408', '”Jokainen poikanen etsii emoaan. Mieti ensin, kuka kuuluu kenellekin, ja piirrä sitten tie.”', 'Nimetkää eläimet. Ketkä kuuluvat yhteen?', 'Lapsi kulkee yhden tien sormella alusta loppuun ennen kuin aloittaa seuraavan.');
maze('K-242', '”Aloita ylhäältä ja etsi tie maaliin. Seinien läpi ei pääse.”', 'Kulkekaa ensimmäiset mutkat yhdessä sormella.', 'Lapsi kokeilee lähteä maalista alkuun päin. Joskus tie löytyy niin helpommin.');
maze('K-411', '”Juna kulkee luvusta lukuun, yhdestä alkaen. Etsi risteyksessä aina seuraava luku.”', 'Laskekaa yhdessä viiteen ja seuratkaa junaa sormella siihen asti.', 'Lapsi sanoo seuraavan luvun ääneen ennen kuin katsoo, missä se on.');
maze('K-413', '”Ensin etsitään tie ja väritetään se. Sen jälkeen koko kuva saa värit, juuri sellaiset kuin haluat.”', 'Lue ohje ja etsikää lähtöpaikka ja maali. Mistä kohdasta tie alkaa?', 'Kulkekaa tie sormella yhdessä puoleenväliin. Siitä lapsi jatkaa itse.');

// --- which of my sessions takes which text
const LISTS = path.join(__dirname, '..', 'lists');
const here = path.basename(__filename);
// the owner of a type gives its text for every group. A file of the school years or of literacy that names the type keeps it; the two files about the
// world (fi-ympe, fi-yhte) give way to any other file, so a type only they and this file name is owned HERE, or no session would have its text.
const others = new Set();
for (const f of fs.readdirSync(__dirname).filter((x) => /^fi-[a-z0-9]+(?:-weeks)?\.js$/.test(x) && x !== here && !/^fi-(ympe|yhte)-weeks/.test(x))) {
  const src = fs.readFileSync(path.join(__dirname, f), 'utf8');
  for (const m of src.matchAll(/'(K-\d{3})'/g)) others.add(m[1]);
}
const points = {};
const P = (id) => (points[id] = points[id] || {});
const defs = JSON.parse(fs.readFileSync(path.join(LISTS, '..', '..', '..', 'frontend', 'content', 'sub-plans', 'defs', 'fi.json'), 'utf8')).packs;
for (const d of defs) {
  if (String(d.grade) !== 'K' || d.subject !== 'math') continue;
  for (const b of d.blocks) {
    const t = T[b.point + ' ' + b.type];
    if (!t) throw new Error(here + ': no text for ' + b.point + ' ' + b.type + ' (' + d.id + ')');
    (P(b.point).byPack = P(b.point).byPack || {})[d.id] = t.text;
    if (!others.has(b.type)) (P(b.point).byType = P(b.point).byType || {})[b.type] = t.text;
  }
}
for (const [p, t] of [['K:pre-writing-strokes', 'K-236'], ['K:numeral-formation', 'K-237'], ['K:ordinal-position', 'K-320']]) if (!others.has(t)) (P(p).byType = P(p).byType || {})[t] = T[p + ' ' + t].text;   // the last resort of _lesson-weeks.js, for any subject of the group
module.exports = { loc: 'fi', points };
module.exports.T = T;
