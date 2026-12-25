'use strict';
/**
 * Opettajan muistiinpanot, matematiikka 1. luokka, jaksot 1–4 (Daily Teaching System, 2026-12-25). Kirjoitettu siitä,
 * mitä kunkin tunnin arkeilla LUKEE, ja suomalaisen luokan välineille: helmitaulu, kymppikehys, lukusuora lattialla,
 * kymmenjärjestelmävälineet. Ei käännetty.
 */
module.exports = {
  loc: 'fi',
  points: {
    // ---------- 1. Luvut 0–10 ja hajotelmat ----------
    '1:write-digits-clearly': {
      title: 'Numerot 0–9 selvästi',
      objective: 'Oppilas kirjoittaa numerot 0–9 oikeasta kohdasta aloittaen ja oikein päin sekä huomaa peilikuvana kirjoitetun numeron.',
      routine: 'Kirjoita numero isona taululle ja sano reitti ääneen. Oppilaat piirtävät sen ensin ilmaan, sitten sormella pöytään ja viimeksi parin selkään: pari arvaa, mikä numero se oli. Ota samalla tunnilla vain kolme tai neljä numeroa, joiden reitti alkaa samalla tavalla, ja jätä loput toiseen tuntiin.',
      note: {
        mistake: 'Numerot 3, 7 ja 9 kääntyvät peilikuviksi, ja 6 ja 9 vaihtuvat keskenään. Moni aloittaa numeron alhaalta. Silloin numero näyttää valmiina oikealta, mutta käsi oppii reitin, joka on myöhemmin hidas.',
        words: 'Kysy: ”Mistä kohdasta aloitat? Mihin suuntaan kynä lähtee?” Kun numero on väärin päin, älä kumita sitä heti, vaan sano: ”Vertaa omaa kolmostasi mallinumeroon. Mihin suuntaan mallin vatsat osoittavat?”',
        watch: 'Seuraa kättä, älä valmista riviä: aloituskohdan näkee vain kirjoitushetkellä. Rivien laskeminen eteen- ja taaksepäin 0–9 kertoo samalla, kuka osaa lukujonon myös toiseen suuntaan.',
      },
    },
    '1:numbers-in-play-nature-music': {
      title: 'Lukuja luonnossa, leikissä ja musiikissa',
      objective: 'Oppilas etsii lukuja ympäristöstä, leikeistä ja musiikista, laskee ne ja kertoo, mitä luku tarkoittaa.',
      routine: 'Lähtekää lyhyelle lukuretkelle koulun pihalle. Jokainen pari etsii asian, joita on kaksi, asian, joita on neljä, ja asian, joita on enemmän kuin viisi. Luokassa parit kertovat löytönsä, ja luokka taputtaa jokaisen luvun yhteen ääneen. Lue sitten arkin kysymykset ääneen rivi kerrallaan: rivin löytää sen alussa olevasta kuvasta.',
      note: {
        mistake: 'Oppilas laskee kuvan sen sijaan, että miettisi, mitä kysytään: kahdella vuohella on kahdeksan jalkaa, mutta kuvassa on kaksi eläintä, ja vastaukseksi tulee helposti 2. Taputuksia laskiessa kädet ja luvut kulkevat eri tahtia, ja luku kasvaa liian suureksi.',
        words: 'Toista kysymys ja vie huomio asiaan: ”Mitä me nyt laskemme, vuohia vai jalkoja?” Pyydä sitten: ”Näytä sormella jokainen jalka, kun lasket sen.”',
        watch: 'Kuuntele, sanooko oppilas luvun yhdessä asian kanssa: ”viisi kieltä” eikä vain ”viisi”. Kuka laskee vuohien jalat neljä ja neljä, laskee jo ryhmiä.',
      },
    },
    '1:compare-order-two-digit': {
      title: 'Enemmän, vähemmän vai yhtä monta?',
      objective: 'Oppilas vertaa kahta kuvajoukkoa ja ympyröi niiden väliin oikean merkin: >, < tai =.',
      routine: 'Kaksi oppilasta tulee eteen, ja kumpikin ottaa kourallisen nappeja. Napit asetetaan pöydälle pareittain vastakkain, jolloin näkyy, kummalle jää nappeja ilman paria. Luokka muodostaa käsivarsilla merkin niin, että avoin puoli on suurempaan päin. Vaihtakaa parit ja ottakaa yksi kierros, jossa nappeja on yhtä monta.',
      note: {
        mistake: 'Leveälle levitetty kuvajoukko näyttää suuremmalta kuin tiivis, vaikka kuvia olisi vähemmän. Merkit > ja < menevät sekaisin, koska niitä muistellaan kuvana eikä lueta. Yhtäsuuruusmerkkiä ei tule mieleen valita.',
        words: 'Pyydä ensin sanat, sitten merkki: ”Kummalla puolella on enemmän? Avoin puoli on aina suurempaan lukuun päin.” Lukekaa valmis rivi yhdessä: ”Viisi on suurempi kuin kolme.”',
        watch: 'Katso, laskeeko oppilas joukot vai arvaako hän kuvan leveydestä. Pyydä lukemaan yksi rivi myös oikealta vasemmalle: ”Kolme on pienempi kuin viisi.” Silloin kuulet, onko merkki luettu vai arvattu.',
      },
    },
    'K:number-bonds-k': {
      title: 'Lukujen 5 ja 6 hajotelmat',
      objective: 'Oppilas jakaa luvut 5 ja 6 kahteen osaan eri tavoilla ja sanoo puuttuvan osan, kun toinen osa näkyy.',
      routine: 'Jokaisella parilla on viisi nappia ja kuppi. Toinen piilottaa osan napeista kupin alle, toinen näkee loput ja sanoo, montako on piilossa. Kuppi nostetaan ja vastaus tarkistetaan. Kun luvun 5 kaikki parit ovat löytyneet, lisätkää kuudes nappi ja kootkaa löydetyt parit taululle järjestykseen.',
      note: {
        mistake: 'Kun kokonaisuus on 5 ja toinen osa 2, oppilas kirjoittaa puuttuvaan ympyrään 5 tai 7: hän toistaa kokonaisuuden tai laskee luvut yhteen. Pareista 5 ja 0 sekä 0 ja 5 puuttuu usein toinen, koska nolla ei tunnu osalta.',
        words: 'Kysy: ”Mikä luku on kokonaisuus? Kaksi näkyy. Montako on piilossa?” Kun pari on löytynyt, kysy vielä: ”Miten saat samasta parista toisen parin?”',
        watch: 'Kuka vastaa heti ja kuka laskee sormilla kokonaisuuden alusta? Luvun 5 parit pitäisi pian nähdä ilman laskemista. Palatkaa kuppileikkiin tuntien alussa, kunnes näin on.',
      },
    },
    'K:number-bonds-k#lukujen-7-ja-8-hajotelmat': {
      title: 'Lukujen 7 ja 8 hajotelmat',
      objective: 'Oppilas löytää lukujen 7 ja 8 hajotelmat ja käyttää apuna luvun 5 rakennetta.',
      routine: 'Näytä helmitaululla ylärivistä viisi helmeä ja alarivistä kaksi: ”Viisi ja kaksi on seitsemän.” Siirrä yksi helmi rivistä toiseen, ja luokka sanoo uuden parin: neljä ja kolme. Jatkakaa, kunnes parit alkavat toistua käännettyinä. Sitten oppilaat tekevät saman luvulla 8 omilla napeillaan ja kirjoittavat parit vihkoon.',
      note: {
        mistake: 'Oppilas osaa parit 5 ja 2 sekä 4 ja 4 mutta arvaa parit 6 ja 1 sekä 5 ja 3. Usein vastaus on yhden verran pielessä, koska hän laskee puuttuvan osan luettelemalla ja ottaa ensimmäisen luvun mukaan.',
        words: 'Ohjaa rakenteeseen: ”Näytä seitsemän sormilla. Montako sormea on toisessa kädessä?” Sen jälkeen: ”Jos toinen osa kasvaa yhdellä, mitä toiselle osalle tapahtuu?”',
        watch: 'Merkitse muistiin, mitkä parit ovat vielä epävarmoja. Lukujen 7 ja 8 parit ovat myöhemmin kymmenylityksen työkalu: 9 + 7 lasketaan jakamalla 7 osiin 1 ja 6.',
      },
    },
    'K:number-bonds-k#luvun-9-hajotelmat-ja-lukutalot': {
      title: 'Luvun 9 hajotelmat ja lukutalot',
      objective: 'Oppilas löytää luvun 9 hajotelmat ja täyttää lukutalon, jonka jokaisessa kerroksessa on sama summa.',
      routine: 'Rakentakaa luokan lattialle teipistä lukutalo ja kirjoittakaa kattoon 9. Yhdeksän oppilasta astuu taloon ja jakautuu kahteen huoneeseen. Luokka sanoo parin ääneen, ja se kirjoitetaan talon ylimpään kerrokseen. Sitten yksi oppilas siirtyy huoneesta toiseen, ja syntyy seuraava kerros. Jatkakaa, kunnes toinen huone on tyhjä.',
      note: {
        mistake: 'Lukutalossa oppilas jatkaa vasenta saraketta ylöspäin 1, 2, 3 ja kirjoittaa oikeallekin puolelle saman jonon katsomatta kattoa. Arkin talossa ei ole paria, jossa toinen luku on 0, vaikka sekin on oikea hajotelma.',
        words: 'Pyydä tarkistamaan jokainen kerros katosta: ”Katossa on kahdeksan. Onko neljä ja neljä yhteensä kahdeksan?” Kysy lopuksi arkin talosta 8: ”Mikä pari puuttuu tästä talosta?” Vastaus on 0 ja 8.',
        watch: 'Huomaako oppilas, että toinen sarake kasvaa ja toinen pienenee? Se, joka täyttää talon tällä säännöllä, tarkistakoon silti yhden kerroksen keskeltä laskemalla.',
      },
    },
    '1:make-10': {
      title: 'Kymppiparit',
      objective: 'Oppilas sanoo jokaiselle luvulle 0–10 parin, jonka kanssa siitä tulee kymmenen.',
      routine: 'Jaa oppilaille lukukortit 0–10. Musiikin soidessa kävellään, ja kun se loppuu, jokainen etsii kymppiparinsa ja istuu tämän viereen. Parit luetaan ääneen. Koko luokalle tarvitaan kaksi sarjaa, ja vitosia on oltava jokaisessa sarjassa kaksi. Seuraavalla tunnilla näytä kymppikehystä vilaukselta: oppilaat näyttävät sormilla, montako ruutua jäi tyhjäksi.',
      note: {
        mistake: 'Parit 7 ja 3 sekä 6 ja 4 sekoittuvat, ja vastaukseksi tulee pari, jonka summa on 9 tai 11. Sokkelossa oppilas astuu kivelle, jonka summa on lähellä kymmentä: arkin harhareiteillä summa on 9 tai 11.',
        words: 'Palaa kuvaan: ”Kymppikehyksessä on seitsemän. Montako ruutua on tyhjänä?” Sokkelossa: ”Sano summa ääneen, ennen kuin astut kivelle.”',
        watch: 'Kymppiparien pitää tulla ilman laskemista ennen kymmenylitystä. Kysy pareja viikoittain ovella tai ruokajonossa ja kirjaa, kuka vielä laskee sormilla.',
      },
    },
    // ---------- 2. Yhteen- ja vähennyslasku 0–10 ----------
    '1:add-within-10-models': {
      title: 'Kaksi ryhmää yhteen',
      objective: 'Oppilas laskee kaksi kuvaryhmää tai dominon puolta yhteen ja kirjoittaa summan lukualueella 0–10.',
      routine: 'Kolme oppilasta seisoo taulun edessä, ja kaksi tulee ovesta sisään. Luokka kertoo tapahtuman: ensin kolme, sitten kaksi lisää. Kirjoita taululle 3 + 2 = 5 ja näytä jokaisesta luvusta, keitä se tarkoittaa. Sen jälkeen parit nostavat pussista dominon, sanovat puolten luvut ja laskevat ne yhteen.',
      note: {
        mistake: 'Toinen ryhmä aloitetaan taas ykkösestä, ja summaksi kirjoitetaan toisen ryhmän koko. Moni laskee varmuuden vuoksi kaikki alusta, vaikka ensimmäinen luku on jo kirjoitettu laskuun.',
        words: 'Ohjaa jatkamaan: ”Tässä on kuusi. Pidä kuusi mielessä ja laske siitä eteenpäin: seitsemän, kahdeksan, yhdeksän.”',
        watch: 'Kuuntele, millä luvulla laskeminen alkaa. Kun oppilas alkaa laskea suuremmasta luvusta, vaikka se olisi laskussa jälkimmäisenä, hän on löytänyt tärkeän keinon. Pyydä häntä näyttämään se muille.',
      },
    },
    '1:subtract-cross-out': {
      title: 'Yliviivaa ja vähennä',
      objective: 'Oppilas näkee kuvasta, montako otetaan pois, ja kirjoittaa, montako jää jäljelle.',
      routine: 'Aseta dokumenttikameran alle kahdeksan käpyä ja peitä kolme kädellä. Oppilaat kirjoittavat pienelle taululle, montako jäi. Nosta käsi ja tarkistakaa. Parit jatkavat samaa omilla kävyillä tai napeilla: toinen kertoo, montako otetaan pois, toinen sanoo koko laskun ääneen.',
      note: {
        mistake: 'Kuvassa on yhä kaikki esineet, myös yliviivatut. Siksi oppilas laskee kaikki tai kirjoittaa vastaukseksi yliviivattujen määrän. Laskussa 10 − 1 vastaus 1 tarkoittaa juuri tätä.',
        words: 'Kysy kolme asiaa järjestyksessä: ”Montako oli alussa? Montako lähti? Montako jäi?” Vastausruutuun kirjoitetaan vain viimeinen.',
        watch: 'Pyydä lukemaan yksi lasku kuvasta ääneen. Osaako oppilas näyttää kuvasta jokaisen laskun luvun? Vähennyslaskussa alkuperäinen määrä ei näy erikseen, vaan se pitää osata nähdä kokonaisuutena.',
      },
    },
    '1:write-the-equation': {
      title: 'Kuvasta laskuksi',
      objective: 'Oppilas kirjoittaa kuvasta kokonaisen laskun ja valitsee tarvittaessa itse merkin + tai −.',
      routine: 'Kerro lyhyt tapahtuma ja näytä se leluilla: ”Parkkipaikalla oli kuusi autoa. Kaksi ajoi pois.” Parit laittavat saman pöydälle ja kirjoittavat laskun lapulle. Verratkaa laput. Seuraavaksi kirjoita taululle lasku 4 + 3, ja parit keksivät tapahtuman, joka sopii siihen.',
      note: {
        mistake: 'Oppilas kirjoittaa luvut siinä järjestyksessä kuin hän löytää ne kuvasta: 2 − 6 = 4. Haastavammalla arkilla merkki kirjoitetaan itse, ja siihen tulee helposti plus, vaikka osa kuvista on yliviivattu.',
        words: 'Pyydä kertomaan ennen kirjoittamista: ”Mitä kuvassa oli ensin? Mitä sitten tapahtui?” Vasta sen jälkeen: ”Mikä merkki kertoo, että osa lähti pois?”',
        watch: 'Pyydä oppilasta lukemaan valmis lasku ja näyttämään jokainen luku kuvasta. Perusarkin kaikki laskut ovat vähennyslaskuja ja helpomman arkin yhteenlaskuja. Vasta haastavammalla arkilla näet, lukeeko hän kuvasta myös merkin.',
      },
    },
    '1:add-within-10-models#nolla-laskussa': {
      title: 'Nolla laskussa',
      objective: 'Oppilas selittää, miksi luku ei muutu, kun siihen lisätään nolla tai siitä vähennetään nolla.',
      routine: 'Laita purkkiin viisi nappia niin, että kaikki näkevät. Tee iso ele ja lisää purkkiin ”ei mitään”. Montako purkissa on? Ota sitten pois ”ei mitään” ja lopuksi kaikki viisi. Oppilaat kirjoittavat jokaisen vaiheen laskuna: 5 + 0, 5 − 0 ja 5 − 5.',
      note: {
        mistake: 'Nollan ajatellaan tekevän jotakin: 4 + 0 = 0, koska nolla ”vie kaiken”, tai 4 + 0 = 5, koska plussassa luku ”aina kasvaa”. Laskut 6 − 0 ja 6 − 6 menevät keskenään sekaisin.',
        words: 'Pyydä tarina: ”Kerro, mitä purkille tapahtui, kun lisäsimme nolla nappia.” Vertaa: ”Kuusi miinus nolla ja kuusi miinus kuusi: kummassa purkki jää tyhjäksi?”',
        watch: 'Kun oppilas valitsee arkilla tarinaan sopivan laskun, kysy, miksi toiset eivät sovi. Perustelu ”mitään ei tullut lisää” riittää: sääntöä ei tarvitse opetella ulkoa.',
      },
    },
    '1:count-on-back-hops': {
      title: 'Hyppää lukusuoralla 0–10',
      objective: 'Oppilas hyppää lukusuoralla 0–10 eteen- ja taaksepäin ja sanoo, mihin lukuun hyppy päättyy.',
      routine: 'Teippaa lattialle lukusuora 0–10. Yksi oppilas seisoo luvulla 4, ja luokka antaa ohjeen: ”Hyppää kolme eteenpäin.” Ennen hyppyä kaikki näyttävät sormilla, mihin hän päätyy. Vaihtakaa hyppääjää ja suuntaa. Muistakaa sanoa yhdessä: ensimmäinen hyppy on luvusta neljä lukuun viisi.',
      note: {
        mistake: 'Aloituspiste lasketaan ensimmäiseksi hypyksi, ja vastaus jää yhtä liian pieneksi: 5, ja kaksi hyppyä eteenpäin on oppilaan mielestä 6. Taaksepäin hypättäessä sama virhe tekee vastauksesta yhtä liian suuren.',
        words: 'Sano: ”Laske hyppyjä, älä viivoja. Sormi pisteelle, ja nyt vasta hyppää: yksi, kaksi.”',
        watch: 'Seuraa sormea aloituspisteessä. Kun hyppääminen sujuu, pyydä sanomaan vastaus ennen kuin kaaret lasketaan. Se kertoo, kuka laskee jo mielessään eteenpäin.',
      },
    },
    '1:fact-families': {
      title: 'Laskuperheet 0–10',
      objective: 'Oppilas muodostaa kolmesta luvusta kaksi yhteenlaskua ja kaksi vähennyslaskua.',
      routine: 'Tee paperista talo, jonka katolle tulee kolme lukua, esimerkiksi 3, 5 ja 8. Parilla on kolme punaista ja viisi sinistä palikkaa. He siirtävät palikoita ja kirjoittavat jokaisesta liikkeestä laskun: punaiset ja siniset yhteen, siniset ja punaiset yhteen, punaiset pois, siniset pois. Toisella tunnilla pari keksii perheen toiselle parille.',
      note: {
        mistake: 'Vähennyslaskut aloitetaan pienellä luvulla: 3 − 8 = 5. Toinen tavallinen virhe on keksiä perheeseen neljäs luku, esimerkiksi 8 + 5 = 13, vaikka laskuissa saa olla vain katon kolme lukua.',
        words: 'Kysy: ”Mikä näistä luvuista on koko joukko?” Kun suurin on löytynyt: ”Vähennyslasku alkaa aina siitä, mitä on yhteensä.”',
        watch: 'Käyttääkö oppilas yhteenlaskua apuna, kun hän kirjoittaa vähennyslaskun, vai laskeeko hän jokaisen erikseen? Jälkimmäinen ei ole vielä nähnyt perhettä. Silloin palataan palikoihin.',
      },
    },
    '1:missing-number-equations': {
      title: 'Puuttuva luku 0–10',
      objective: 'Oppilas päättelee puuttuvan luvun laskussa, jossa tyhjä ruutu voi olla missä kohdassa tahansa.',
      routine: 'Piilota kannen alle nappeja ja laita kolme viereen: ”Yhteensä niitä on kahdeksan. Montako on kannen alla?” Oppilaat kirjoittavat laskun 3 + _ = 8, ja kansi nostetaan. Parit jatkavat vuorotellen omalla kupilla. Toisella tunnilla kannen alla on koko alkumäärä: siitä otetaan kaksi, ja jäljelle jää viisi.',
      note: {
        mistake: 'Oppilas laskee kaikki näkyvät luvut yhteen: 3 + _ = 8, ja ruutuun tulee 11. Hän lukee laskun vasemmalta oikealle eikä huomaa, että yhtäsuuruusmerkin takana on jo valmis summa.',
        words: 'Lue lasku tarinaksi: ”Minulla on kolme. Tarvitsen kahdeksan. Montako puuttuu?” Kun ruutu on alussa: ”Jotakin oli, kaksi lähti, viisi jäi. Mitä oli alussa?”',
        watch: 'Pyydä sijoittamaan vastaus ruutuun ja lukemaan koko lasku ääneen. Arkilla on mukana myös tavallisia laskuja ja molempia merkkejä, joten näet, katsooko oppilas merkkiä joka kerta.',
      },
    },
    // ---------- 3. Laskutarinat ja pylväsdiagrammi ----------
    '1:word-problems': {
      title: 'Laskutarinoita kuvien avulla',
      objective: 'Oppilas kertoo laskutarinan omin sanoin, kirjoittaa siitä laskun ja vastaa siihen, mitä kysytään.',
      routine: 'Lue tarina kahdesti. Ensimmäisellä kerralla kynät ovat pöydällä ja oppilaat sulkevat silmänsä. Toisella kerralla parit näyttelevät tapahtuman napeilla. Sitten he kertovat toisilleen, mitä alussa oli, mitä tapahtui ja mitä kysytään. Vasta sitten kirjoitetaan lasku. Lopuksi pari keksii samoista luvuista tarinan, jossa jotakin lähtee pois.',
      note: {
        mistake: 'Oppilas poimii tekstistä luvut ja laskee ne yhteen lukematta kysymystä. Haastavammalla arkilla puuttuu se, montako tuli lisää: tarina ”oli 7, nyt on 9” saa vastauksen 16.',
        words: 'Pyydä kertomaan ilman lukuja: ”Mitä tässä tarinassa tapahtuu?” Kun lasku on valmis, kysy: ”Mitä yhdeksän tarkoittaa? Yhdeksän mitä?”',
        watch: 'Lue tekstit ääneen niille, jotka vasta opettelevat lukemaan: nyt harjoitellaan matematiikkaa. Perusarkin kuvatehtävissä summa nousee kahteentoista, joten anna napit tai kymppikehys käyttöön.',
      },
    },
    '1:sort-three-groups': {
      title: 'Lajittele kolmeen ryhmään',
      objective: 'Oppilas lajittelee esineet tai kuviot kolmeen ryhmään ja kertoo, millä perusteella ne kuuluvat yhteen.',
      routine: 'Tyhjennä pöydälle laatikollinen luokan tavaroita: kyniä, kumeja, palikoita ja nappeja. Ryhmä jakaa ne kolmeen hyppyrenkaaseen sopimallaan tavalla eikä kerro perustetta. Muut kiertävät ja päättelevät, miten on lajiteltu. Sen jälkeen ryhmät lajittelevat samat tavarat toisella perusteella.',
      note: {
        mistake: 'Kesken lajittelun peruste vaihtuu: ensin katsotaan muotoa, sitten väriä. Kuvioarkilla kartio ja pyramidi menevät samaan ryhmään, koska kummassakin on terävä huippu.',
        words: 'Kysy jokaisesta ryhmästä: ”Mikä näissä kaikissa on samaa?” Jos yksi ei sovi, sano: ”Tarkista säännölläsi tämä yksi.”',
        watch: 'Viivat risteävät arkilla helposti. Tarkistakaa siksi laskemalla: laatikoiden viivojen pitää olla yhteensä yhtä monta kuin kuvia. Kuulet perustelusta, lajitteleeko oppilas ominaisuuden vai pelkän ulkonäön mukaan.',
      },
    },
    '1:picture-graphs-sort-count': {
      title: 'Lajittele, laske ja lue kuvadiagrammi',
      objective: 'Oppilas laskee sekaisin olevat kuvat lajeittain, kirjaa luvut taulukkoon ja lukee kuvadiagrammia.',
      routine: 'Jokainen hakee eteisestä toisen ulkokenkänsä. Kengät asetetaan paperille riveihin: nauhat, tarrat ja muut. Jokainen kenkä saa yhtä leveän paikan, joten rivien pituuksia voi verrata. Luokka kertoo, mitä riveistä näkee, ennen kuin yhtään kenkää lasketaan. Laskekaa sitten ja kirjoittakaa taulukko.',
      note: {
        mistake: 'Sekaisin olevasta joukosta sama kuva lasketaan kahdesti tai yksi jää väliin. Kuvadiagrammissa oppilas laskee mukaan myös rivin alussa olevan kuvan, joka kertoo vain, mikä rivi on kyseessä.',
        words: 'Neuvo tapa: ”Vedä pieni viiva jokaisen ankanpojan yli, kun olet laskenut sen.” Diagrammista: ”Tämä ensimmäinen kuva on rivin nimi. Mistä laskeminen alkaa?”',
        watch: 'Kysy lopuksi yksi vertailu: kumpia on enemmän ja kuinka monta. Osa lukee diagrammista kyllä luvut, mutta ei vielä vertaa rivejä toisiinsa.',
      },
    },
    '1:bar-graphs': {
      title: 'Lue ja tee pylväsdiagrammi',
      objective: 'Oppilas lukee pylvään korkeuden asteikolta ja tekee itse pylväsdiagrammin värittämällä yhtä monta ruutua kuin luku kertoo.',
      routine: 'Rakentakaa pylväsdiagrammi oikeilla palikoilla. Jokainen oppilas laittaa yhden palikan lempivuodenaikansa kohdalle, ja palikat pinotaan torneiksi. Piirrä sama taululle: yksi palikka on yksi ruutu, ja viereen tulevat luvut. Oppilaat näyttävät tornin ja pylvään, jotka vastaavat toisiaan.',
      note: {
        mistake: 'Pylvään korkeus arvioidaan silmällä, ja luku luetaan viereisestä viivasta, usein yhtä liian suurena. Omassa diagrammissa väritys alkaa keskeltä riviä tai väliin jää tyhjä ruutu.',
        words: 'Ohjaa sormi: ”Mene pylvään yläreunaan ja siitä suoraan sivulle lukuun asti.” Väritettäessä: ”Yksi ruutu, yksi luku eteenpäin, ja aloitamme aina vasemmasta reunasta.” Kerro, että tällä arkilla pylväät makaavat: diagrammi on sama, vaikka se on käännetty kyljelleen.',
        watch: 'Pyydä jokaiselta yksi lause, joka alkaa: ”Tästä diagrammista näen, että…” Lause kertoo enemmän kuin oikein luetut luvut.',
      },
    },
    '2:bar-graphs': {
      title: 'Luokkamme diagrammi: kysy kymmeneltä',
      objective: 'Oppilas kysyy kymmeneltä luokkakaverilta, merkitsee vastaukset viivoilla ja värittää tuloksesta pylväsdiagrammin.',
      routine: 'Harjoitelkaa ensin haastattelu: ”Mikä näistä maistuu sinulle parhaiten?” Oppilaat kulkevat luokassa arkki alustan päällä ja kysyvät kymmeneltä kaverilta. Jokaisesta vastauksesta tulee viiva, ja viides viiva vedetään neljän yli. Paikoilla lasketaan viivat ja väritetään ruudut. Lopuksi verrataan parin tulosta: miksi ne eivät ole samanlaiset?',
      note: {
        mistake: 'Sama kaveri vastaa kahdesti, tai viivoja tulee enemmän kuin kymmenen. Diagrammiin siirretään oma suosikki eikä se, mitä muut vastasivat.',
        words: 'Neuvo tarkistus: ”Laske kaikki viivat yhteen. Paljonko niitä pitää olla?” Tuloksesta: ”Mikä sai eniten ääniä? Kuinka monta enemmän kuin toiseksi suosituin?”',
        watch: 'Tuki on tässä järjestäminen, ei laskeminen: anna tarvittaessa nimilista, johon merkitään, keneltä on jo kysytty. Eri tulokset eri ryhmissä ovat oikein, koska on kysytty eri kavereilta. Helpommalla arkilla kysytään kahdeksalta ja haastavammalla kahdeltatoista kaverilta.',
      },
    },
    // ---------- 4. Luvut 0–20 ----------
    '1:tens-and-ones': {
      title: 'Luvut 11–19: kymmenen ja ykköset',
      objective: 'Oppilas näkee luvut 11–19 yhtenä kymmenenä ja ykkösinä ja kirjoittaa ne numeroin.',
      routine: 'Jokainen pari saa neljätoista tikkua ja kuminauhan. Kymmenen tikkua niputetaan, ja viereen jää neljä. Sanokaa yhdessä: ”Kymmenen ja neljä on neljätoista.” Vaihtakaa määrää: nippu pysyy, vain irtotikut vaihtuvat. Toisella tunnilla sama tehdään kymppisauvalla ja ykköspaloilla, ja parit antavat toisilleen lukuja rakennettaviksi.',
      note: {
        mistake: 'Oppilas kirjoittaa neljätoista niin kuin sen kuulee: 104 tai 41. Numeron 1 merkitys jää hämäräksi: kysyttäessä hän näyttää luvun 14 ykköselle yhden tikun eikä koko nippua.',
        words: 'Osoita lukua: ”Mitä tämä ykkönen tarkoittaa? Näytä se tikuista.” Sanoista voi kertoa, että toista tarkoittaa ’toista kymmentä’: neljätoista on neljä toisesta kymmenestä.',
        watch: 'Laskeeko oppilas kymppisauvan palat yksitellen? Jos laskee, niputtakaa uudelleen itse. Kun hän aloittaa suoraan ”kymmenen, yksitoista”, nippu on hänelle yksi kokonaisuus.',
      },
    },
    '1:number-words': {
      title: 'Lukusanat nollasta kahteenkymmeneen',
      objective: 'Oppilas yhdistää luvun ja lukusanan ja kirjoittaa lukusanoja sanapankin avulla.',
      routine: 'Levittäkää lattialle lukukortit 0–20 ja toiseen paikkaan samat lukusanat. Oppilas poimii sanan, taputtaa sen tavut ja vie sen oikean luvun viereen: kol-me-tois-ta. Lukekaa valmis rivi yhdessä. Pyytäkää sitten yksi vaihtamaan kahden kortin paikkaa muiden katsoessa muualle, ja luokka etsii virheen.',
      note: {
        mistake: 'Sanat kaksi, kaksitoista ja kaksikymmentä alkavat samalla tavalla, ja oppilas valitsee alun perusteella. Kirjoitettaessa pitkä vokaali lyhenee (visi), ja pitkästä sanasta seitsemän putoaa kokonainen tavu.',
        words: 'Pyydä lukemaan sana loppuun asti: ”Miten sana päättyy? Kuuletko lopussa toista?” Kirjoitettaessa: ”Taputa tavut ja kirjoita yksi tavu kerrallaan.”',
        watch: 'Arkki on yhtä paljon lukemista kuin matematiikkaa. Jos oppilas tietää luvun mutta ei löydä sanaa, kirjaa se lukemisen harjoituksena, ei matematiikan puutteena.',
      },
    },
    '1:number-line-placement': {
      title: 'Lukusuora 0–20: vähän merkintöjä',
      objective: 'Oppilas päättelee luvun paikan lukusuoralla, johon on merkitty vain 0, 10 ja 20.',
      routine: 'Pingota luokan poikki naru, jonka päissä ovat luvut 0 ja 20 ja keskellä 10. Anna oppilaalle pyykkipoika ja luku 9. Hän asettaa sen narulle ja perustelee: ”Yhdeksän on juuri ennen kymmentä.” Muut neuvovat: enemmän vasemmalle vai oikealle? Jatkakaa luvuilla 15, 2 ja 18.',
      note: {
        mistake: 'Oppilas laskee viivat aina nollasta alkaen ja eksyy matkalla. Osa laskee luvun 10 viivan kahdesti, ja kaikki sitä suuremmat luvut siirtyvät yhden verran.',
        words: 'Kysy: ”Kumpi on lähempänä, kymmenen vai kaksikymmentä? Aloita siitä.” Luvusta 18: ”Montako askelta on kahdestakymmenestä taaksepäin?”',
        watch: 'Mistä oppilas lähtee liikkeelle? Se, joka löytää luvun 15 kymmenen ja kahdenkymmenen puolivälistä, käyttää lukusuoraa eikä vain laske viivoja.',
      },
    },
    '1:fluency-within-20': {
      title: 'Pieni lasku, iso lasku',
      objective: 'Oppilas laskee laskun 17 − 3 laskun 7 − 3 avulla ja huomaa, että kymmenen pysyy paikallaan.',
      routine: 'Laita helmitaululle ylös kymmenen helmeä ja alas seitsemän. Peitä ylärivi: paljonko on 7 − 3? Paljasta ylärivi: paljonko on 17 − 3? Oppilaat kertovat, mikä muuttui ja mikä ei. Parit kirjoittavat pienen laskun lapulle ja vaihtavat lappuja: toinen keksii siihen kuuluvan ison laskun.',
      note: {
        mistake: 'Pieni ja iso lasku lasketaan kumpikin alusta sormilla, eikä yhteyttä huomata. Joskus kymmenen unohtuu vastauksesta: 17 − 3 = 4.',
        words: 'Aseta laskut allekkain ja kysy: ”Mikä näissä on samaa? Mitä kymmenelle tapahtui?” Odota, että oppilas sanoo itse: ”Ei mitään.”',
        watch: 'Peitä iso lasku ja anna uusi pieni: 6 − 2. Osaako oppilas keksiä sille ison laskun? Tehtävissä kymppi ei ylity eikä alitu, joten kuka tahansa voi luottaa sääntöön.',
      },
    },
    '1:count-on-back-hops#laske-lukusuoralla-0-20': {
      title: 'Laske lukusuoralla 0–20',
      objective: 'Oppilas laskee yhteen- ja vähennyslaskuja hyppäämällä lukusuoralla 0–20.',
      routine: 'Jatkakaa lattian lukusuora kahteenkymmeneen. Oppilas heittää noppaa ja hyppää luvusta 12 nopan osoittaman määrän eteenpäin, seuraava samasta luvusta taaksepäin. Luokka kirjoittaa jokaisesta hypystä laskun. Toisella tunnilla peittäkää parittomat luvut paperilla: viivat jäävät, mutta luvut pitää nyt itse tietää.',
      note: {
        mistake: 'Perusarkin lukusuoralla näkyvät vain parilliset luvut. Oppilas hyppää luvusta toiseen eikä viivalta viivalle, ja hyppy on kaksi kertaa liian pitkä.',
        words: 'Näytä kaksi vierekkäistä viivaa: ”Tässä on kaksitoista ja tuossa neljätoista. Mikä luku on niiden välissä oleva viiva?” Hypätessä: ”Yksi hyppy, yksi viiva.”',
        watch: 'Tarkista laskun merkki: vasemmalle hypätään, kun luku pienenee. Haastavammalla arkilla näkyvät vain 0, 5, 10, 15 ja 20, ja hypyt ylittävät kymmenen: anna se vain niille, jotka laskevat jo varmasti.',
      },
    },
    '1:odd-even-pairs': {
      title: 'Parillinen vai pariton?',
      objective: 'Oppilas ryhmittelee kuvat pareiksi ja kertoo, onko luku parillinen vai pariton.',
      routine: 'Pyydä yhdeksän oppilasta eteen ja kehota ottamaan pari kädestä. Jääkö joku ilman paria? Kokeilkaa luvuilla 8, 11 ja 12, ja kirjoittakaa taululle kaksi saraketta: kaikki saivat parin, yksi jäi yksin. Oppilaat ennustavat sitten luvun 14 ennen kuin se kokeillaan.',
      note: {
        mistake: 'Parillisuutta kysyttäessä oppilas laskee parit ja päättelee parien määrästä: seitsemän paria, siis pariton. Tasan jakamisessa yli jäävä annetaan toiselle, jolloin kaverit saavat eri määrät.',
        words: 'Kysy: ”Jäikö yksi ilman paria?” Jakamisesta: ”Saivatko molemmat yhtä monta? Mitä teet sille, joka jäi yli?”',
        watch: 'Ympyröikö oppilas kaksi vierekkäistä kuvaa kerrallaan, vai kiertääkö viiva kolme? Kun parit ovat selvät, pyydä ennustamaan seuraava luku: ”Kolmetoista oli pariton. Entä neljätoista?”',
      },
    },
    '1:ordinal-numbers': {
      title: 'Järjestysluvut: monesko jonossa?',
      objective: 'Oppilas sanoo ja lukee järjestysluvut ensimmäisestä kahdeksanteen ja löytää jonosta oikean paikan.',
      routine: 'Kahdeksan oppilasta asettuu jonoon ovelle, jossa on lippu. Kysy: ”Kuka on kolmas? Monesko Aino on?” Siirrä sitten lippu jonon toiseen päähän, ja kaikki kääntyvät: kuka on nyt kolmas? Lopuksi luokka lähtee välitunnille järjestyksessä, ja jokainen sanoo oman järjestyslukunsa.',
      note: {
        mistake: 'Oppilas laskee aina vasemmalta, vaikka lippu on oikealla. Sanat toinen ja kaksi eivät kuulosta samalta luvulta, joten toinen jää helposti yhdistämättä. Merkintä 3. luetaan ”kolme”.',
        words: 'Aloita lipusta: ”Mistä jono alkaa?” Pisteestä: ”Piste luvun perässä kertoo järjestyksen. Merkintä 3. ei tarkoita kolmea oravaa, vaan kolmatta oravaa.”',
        watch: 'Kysy sama kahdella tavalla: ”Kuka on viides?” ja ”Monesko ankka on?” Jälkimmäinen on vaikeampi, koska oppilaan pitää itse muodostaa järjestysluku.',
      },
    },
  },
};
