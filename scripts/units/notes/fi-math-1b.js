'use strict';
/**
 * Opettajan muistiinpanot, matematiikka 1. luokka, jaksot 5–8: kuviot ja kappaleet, kymmenylitys, kymmenalitus,
 * sanalliset tehtävät (Daily Teaching System, 2026-12-25). Ks. fi-math-1a.js.
 */
module.exports = {
  loc: 'fi',
  points: {
    // ---------- 5. Kuviot, kappaleet ja sijainti ----------
    '1:position-words-in-pictures': {
      title: 'Missä se on? Edessä, takana, vasemmalla, oikealla',
      objective: 'Oppilas kertoo sijaintisanoilla, missä esine on, ja löytää paikan sanallisen vihjeen avulla.',
      routine: 'Leikkikää kapteeni käskee -leikkiä: ”Mene tuolin taakse. Nosta oikea käsi. Laita penaali pulpetin vasempaan reunaan.” Seiso itse selkä luokkaan päin, jotta oikea ja vasen ovat samalla puolella kaikilla. Seuraavaksi pari rakentaa kolmesta esineestä asetelman kirjan takana ja neuvoo toisen rakentamaan samanlaisen.',
      note: {
        mistake: 'Oikea ja vasen vaihtuvat, varsinkin kun oppilas ajattelee kuvan hahmon puolta eikä omaansa. Hyllytehtävässä hän katsoo vain toista suuntaa: esine on kyllä yläpuolella, mutta väärässä sarakkeessa.',
        words: 'Lukekaa vihjeet yksi kerrallaan ja kysy: ”Mitkä paikat jäävät vielä jäljelle?” Vasemmasta ja oikeasta: ”Kumpi on kirjoituskätesi? Minkä puolen seinää se osoittaa?”',
        watch: 'Anna oppilaan kertoa sijainti itse, älä vain valitse sanaa. Käyttääkö hän vertailukohtaa: ”auto on omenan vasemmalla puolella”? Pelkkä ”tuolla” ei auta sitä, joka ei näe hyllyä.',
      },
    },
    '1:shape-attributes': {
      title: 'Onko se kolmio? Tasokuvioiden ominaisuudet',
      objective: 'Oppilas tunnistaa kolmion, neliön ja suorakulmion sivuista ja kulmista ja perustelee, miksi kuvio ei kelpaa.',
      routine: 'Rakentakaa kuvioita tikuista ja muovailuvahapalloista: tikku on sivu, pallo on kärki. Pyydä kolmio, sitten toinen, joka näyttää erilaiselta, ja vielä yksi, joka seisoo kärjellään. Kaikki ovat kolmioita, mutta miksi? Toisella tunnilla etsitään luokasta suorakulmioita, ja kulmat tarkistetaan kirjan kulmalla.',
      note: {
        mistake: 'Vinossa tai kärjellään olevaa kuviota ei kelpuuteta kolmioksi tai neliöksi. Toisaalta avoin tai pyöreäkulmainen kuvio ympyröidään, koska se näyttää melkein oikealta.',
        words: 'Kysy aina samat asiat: ”Onko kuvio suljettu? Ovatko sivut suoria? Montako kulmaa siinä on?” Suorasta kulmasta: ”Sovita kirjan kulma tähän.”',
        watch: 'Pyydä perustelu yhdestä kuviosta, joka jäi ympyröimättä. ”Se ei ole kolmio, koska tämä sivu on kaareva” on oikea vastaus. Neliö on myös suorakulmio: hyväksy se, jos joku sen huomaa.',
      },
    },
    '1:tangram-compose': {
      title: 'Tangram: rakenna kuvio seitsemästä palasta',
      objective: 'Oppilas kokoaa mallikuvion tangramin seitsemästä palasta ja päättelee, mikä pala puuttuu.',
      routine: 'Jokainen saa pahvisen tangramin, jossa on seitsemän palaa. Aloittakaa kahdella pienellä kolmiolla: mitä kaikkea niistä saa? Neliön, isomman kolmion ja suunnikkaan. Vasta sitten kokeillaan ensimmäistä varjokuvaa. Pari vertailee ratkaisujaan ja neuvoo toista sanoin, ei siirtämällä paloja.',
      note: {
        mistake: 'Oppilas käyttää vain osan paloista tai jättää väliin raon ja pitää kuviota valmiina. Suunnikas jää yli, koska sitä ei tule mieleen kääntää ympäri.',
        words: 'Neuvo aloitus: ”Mihin iso kolmio voi mahtua? Aloita isoimmasta.” Jos pala ei mahdu, sano: ”Kierrä sitä. Entä jos käännät sen toisin päin?”',
        watch: 'Kuka kiertää palaa mielessään ennen kuin tarttuu siihen? Jos koko varjokuva on liikaa, anna yksi pala valmiiksi oikealle paikalle. Rakentaminen vie aikaa, ja yksi valmis kuvio riittää tunniksi.',
      },
    },
    '1:solids-and-their-faces': {
      title: 'Kappaleet: kuutio, pallo, lieriö, kartio',
      objective: 'Oppilas nimeää kappaleita ja kertoo, mitkä niistä vierivät, mitkä pinoutuvat ja minkä muotoisia pintoja niissä on.',
      routine: 'Kerää viikon ajan pakkauksia: maitotölkkejä, purkkeja, pallo ja jäätelötötterön muotoinen kartio. Ryhmä kokeilee jokaista kaltevalla laudalla ja arvaa ensin, vieriikö se. Toisella tunnilla kappaleet painetaan muovailuvahaan ja katsotaan, millainen jälki jää. Jokainen piirtää yhden jäljen ja arvuuttaa kappaletta parilta.',
      note: {
        mistake: 'Kappale nimetään pinnan mukaan: kuutio on ”neliö” ja pallo ”ympyrä”. Lieriöstä väitetään, ettei se vieri, koska se seisoo pöydällä pohjallaan.',
        words: 'Anna oppilaan pitää kappaletta kädessä ja sano: ”Tämä on kuutio. Näytä siitä yksi neliö.” Lieriöstä: ”Kokeile sekä pystyssä että kyljellään. Mitä huomaat?”',
        watch: 'Tehtävät on tarkoitus kokeilla oikeilla kappaleilla, ei ratkaista kuvasta. Haastavammalla arkilla lasketaan tahkoja ja kärkiä. Siinä auttaa tarra: merkitse jo laskettu kohta, sillä käännellessä alku unohtuu.',
      },
    },
    '1:build-from-a-model': {
      title: 'Rakenna kuutioista mallin mukaan',
      objective: 'Oppilas rakentaa kuutioista mallikuvan tai pohjapiirroksen mukaan ja laskee, montako kuutiota tarvitaan.',
      routine: 'Rakenna itse pieni rakennelma, jossa yksi kuutio jää muiden taakse piiloon. Näytä sitä vain edestä, ja oppilaat rakentavat samanlaisen. Käännä malli ympäri: puuttuiko joltakulta kuutio? Toisella tunnilla kirjoita ruudukkoon luvut 2, 1 ja 3: jokainen luku kertoo, montako kuutiota ruutuun pinotaan.',
      note: {
        mistake: 'Kuvasta lasketaan vain näkyvät kuutiot, ja alla tai takana oleva jää pois. Pohjapiirroksessa luku 3 ymmärretään kolmeksi kuutioksi vierekkäin eikä päällekkäin.',
        words: 'Kysy ylimmästä kuutiosta: ”Minkä päällä tämä seisoo? Voiko se leijua?” Pohjapiirroksesta: ”Tämä on talo ylhäältä katsottuna. Kolme tarkoittaa kolmea kerrosta.”',
        watch: 'Pyydä arvio ennen rakentamista ja tarkistus sen jälkeen. Se, joka laskee kerroksittain, alin kerros ensin, ei unohda piilossa olevia kuutioita.',
      },
    },
    // ---------- 6. Kymmenylitys ----------
    '1:doubles-halves': {
      title: 'Tuplat 20:een asti',
      objective: 'Oppilas osaa tuplat 1 + 1:stä 10 + 10:een ja näkee tuplassa kaksi yhtä suurta ryhmää.',
      routine: 'Pari istuu vastakkain ja nostaa yhtä aikaa saman määrän sormia: neljä ja neljä on kahdeksan. Kiertäkää tuplat yhdestä viiteen ja sitten kuudesta kymmeneen, jolloin sormissa näkyy aina kaksi täyttä kättä. Toisella tunnilla taitellaan paperi, tehdään toiselle puolelle maalitäpliä ja painetaan ne kaksinkertaisiksi.',
      note: {
        mistake: 'Tupla sekoittuu yhden lisäämiseen: ”tupla-kuusi on seitsemän”. Suurissa tuplissa 7 + 7 ja 8 + 8 vaihtavat vastauksia tai heittävät yhdellä.',
        words: 'Käytä sormia: ”Kuusi on viisi ja yksi. Kaksi viitosta on kymmenen. Mitä jää vielä?” Näin 6 + 6 on kymmenen ja kaksi.',
        watch: 'Mitkä tuplat tulevat heti? Kirjaa ne. Tuplan summa on aina parillinen: jos joku saa 15, kysy, voiko niin olla.',
      },
    },
    '1:near-doubles': {
      title: 'Melkein tuplat',
      objective: 'Oppilas laskee laskun 6 + 7 tuplan 6 + 6 avulla ja lisää yhden.',
      routine: 'Pyydä kuusi paria eteen. Paljonko on 6 + 6? Yksi oppilas tulee vielä toisen rivin päähän. Paljonko on nyt 6 + 7? Oppilaat näkevät tuplan ja yhden ylimääräisen. Toisella tunnilla parit saavat laskukortteja ja lajittelevat ne: tupla, melkein tupla tai ei kumpaakaan. Laskekaa vain melkein tuplat ja sanokaa aputupla ääneen.',
      note: {
        mistake: 'Oppilas osaa tuplan mutta lisää yhden väärään suuntaan: 7 + 6 = 15, koska hän tuplaa seitsemän ja lisää, vaikka pitäisi vähentää.',
        words: 'Pyydä nimeämään tupla ennen vastausta: ”Mikä tupla on tässä lähellä? Onko laskussa yksi enemmän vai yksi vähemmän?”',
        watch: 'Sama lasku onnistuu ylhäältä ja alhaalta: 7 + 8 on 7 + 7 ja yksi lisää tai 8 + 8 ja yksi pois. Anna oppilaan valita. Tärkeää on, että hän osaa kertoa, mitä tuplaa käytti.',
      },
    },
    '1:fluency-within-20#kymmenylitys-laske-ensin-kymmeneen': {
      title: 'Kymmenylitys: ensin kymmeneen',
      objective: 'Oppilas laskee laskun 8 + 5 kahdessa osassa: ensin kymmeneen, sitten loput.',
      routine: 'Parilla on kaksi kymppikehystä. Toiseen laitetaan yhdeksän nappia, toiseen neljä. Yksi nappi siirtyy täydentämään ensimmäisen kehyksen, ja lopputulos näkyy: kymmenen ja kolme. Tehkää sama luvuilla 8 ja 7. Toisella tunnilla kehykset vaihtuvat lukusuoraan lattialla: kaksi hyppyä, joista ensimmäinen pysähtyy aina kymmeneen.',
      note: {
        mistake: 'Oppilas lisää ensin täydennyksen ja sitten koko alkuperäisen luvun: 8 + 5 on 8 + 2 + 5 = 15. Toinen osa pitää hajottaa, ei keksiä uudestaan.',
        words: 'Kysy kaksi kysymystä: ”Montako puuttuu kymmenestä? Montako viidestä jää vielä?” Kirjoita osat 2 ja 3 vitosen alle.',
        watch: 'Jos ketju katkeaa, tarkista kumpi osa: kymppipari vai toisen luvun hajotelma. Harjoitelkaa juuri sitä, ei koko laskua. Arkin ensimmäinen lasku on valmis malli: lukekaa se yhdessä ääneen.',
      },
    },
    '1:fluency-within-20#miten-sina-laskit-7-8-vertaa': {
      title: 'Miten sinä laskit 7 + 8?',
      objective: 'Oppilas kertoo oman laskutapansa, ymmärtää kaverin tavan ja valitsee laskuun kätevän tavan.',
      routine: 'Kirjoita taululle 7 + 8. Kaikki miettivät hiljaa ja näyttävät peukalon, kun heillä on vastaus. Kerää taululle eri tapoja, mutta älä arvioi: kymppi täyteen, tupla ja yksi, hypyt lukusuoralla. Jokainen tapa saa keksijänsä nimen. Seuraavalla tunnilla parit laskevat 6 + 9 toisen nimen tavalla.',
      note: {
        mistake: 'Oppilas uskoo, että on vain yksi oikea tapa, ja pyyhkii omansa pois. Osa kertoo pelkän vastauksen: ”Minä vain tiesin sen.” Haastavamman arkin virhetehtävässä 6 + 6 = 12 ja sitten yksi pois antaa väärän tuloksen.',
        words: 'Pyydä kertomaan askel kerrallaan: ”Mitä teit ensimmäiseksi?” Vertaa tapoja: ”Missä kohdassa nämä kaksi tapaa ovat samanlaisia?”',
        watch: 'Laskuun 15 + 1 ei tarvita kymppiparia. Osaako oppilas valita tavan luvuille sopivaksi vai käyttääkö hän kaikkeen samaa? Kaikki oikeaan vastaukseen johtavat perustellut tavat hyväksytään.',
      },
    },
    '1:fact-families#vaihda-lukujen-paikkaa-summa-pysyy-samana': {
      title: 'Vaihda lukujen paikkaa: summa pysyy samana',
      objective: 'Oppilas huomaa, että yhteenlaskettavat voi vaihtaa, ja aloittaa laskemisen suuremmasta luvusta.',
      routine: 'Pari rakentaa kahdesta väristä palikkatornin: kolme keltaista ja yhdeksän vihreää. Torni luetaan ylhäältä alas: 3 + 9. Sitten se käännetään ylösalaisin: 9 + 3. Muuttuiko tornin korkeus? Toisella tunnilla kokeillaan: kumpi on mukavampi laskea, 2 + 9 vai 9 + 2, ja miksi?',
      note: {
        mistake: 'Toinen lasku lasketaan alusta, vaikka summa on jo tiedossa. Kun sääntö on opittu, osa käyttää sitä myös vähennyslaskuun ja kirjoittaa 3 − 9 = 6.',
        words: 'Kysy ennen laskemista: ”Mitä tiedät jo ensimmäisen laskun perusteella?” Vähennyslaskusta: ”Jos sinulla on kolme karkkia, voitko antaa pois yhdeksän?”',
        watch: 'Kun annat uuden laskun 4 + 8, katso, aloittaako oppilas kahdeksasta. Silloin vaihtaminen on hänelle laskukeino eikä vain havainto arkilta.',
      },
    },
    '1:add-three-addends': {
      title: 'Kolme lukua yhteen',
      objective: 'Oppilas laskee kolme lukua yhteen ja etsii ensin parin, jonka summa on kymmenen.',
      routine: 'Heittäkää kolmea noppaa. Ennen laskemista katsotaan: löytyykö kymppipari tai tupla? Pari siirtää sopivat nopat vierekkäin ja sanoo laskun uudessa järjestyksessä. Toisella tunnilla jaa lukukortit 1–9: kolme oppilasta seisoo rivissä, ja luokka ohjaa heidät järjestykseen, jossa on helpointa laskea.',
      note: {
        mistake: 'Kolmas luku unohtuu, kun kahden ensimmäisen summa on saatu. Tai oppilas etsii kymppiparia silloinkin, kun sitä ei ole, ja muuttaa lukua saadakseen sen.',
        words: 'Ennen laskemista: ”Lue kaikki kolme lukua. Mitkä kaksi haluat yhdistää ensin?” Lopuksi: ”Näytä, että käytit jokaisen luvun kerran.”',
        watch: 'Vaihtaako oppilas järjestystä itse? Kuva-arkilla luvut ovat pieniä, ja siellä harjoitellaan vain, että kaikki kolme ryhmää tulevat mukaan. Haastavammalla arkilla kymppiparia ei aina ole.',
      },
    },
    // ---------- 7. Vähennyslasku ja kymmenalitus ----------
    '1:fluency-within-20#kymmenalitus-ensin-takaisin-kymmeneen': {
      title: 'Kymmenalitus: ensin takaisin kymmeneen',
      objective: 'Oppilas laskee laskun 14 − 6 kahdessa osassa: ensin kymmeneen, sitten loput.',
      routine: 'Täyttäkää kaksi kymppikehystä niin, että nappeja on neljätoista. Ota pois kuusi: ensin ne neljä, jotka ovat toisessa kehyksessä, sitten kaksi täydestä kehyksestä. Jäljelle jää kahdeksan. Parit tekevät saman luvuilla 13 − 5 ja 12 − 4. Toisella tunnilla sama kuljetaan lattian lukusuoralla taaksepäin, ja kymmenessä pysähdytään.',
      note: {
        mistake: 'Ensimmäinen hyppy vie kymmeneen, ja sitten vähennetään vielä koko luku: 14 − 4 − 6 = 4. Toinen oppilas vähentää ykköset toisin päin: 14 − 6 lasketaan 6 − 4, ja vastaukseksi tulee 12.',
        words: 'Jaa vähennettävä: ”Vähennät yhteensä kuusi. Neljä meni jo. Montako on vielä jäljellä vähennettävänä?”',
        watch: 'Kymmenalitus on ensimmäisen luokan vaikeimpia asioita, eikä sen tarvitse onnistua kaikilta heti. Pidä kymppikehys pöydällä niin kauan kuin oppilas tarttuu siihen itse.',
      },
    },
    '1:fact-families#vahenna-yhteenlaskun-avulla': {
      title: 'Vähennä yhteenlaskun avulla',
      objective: 'Oppilas ratkaisee vähennyslaskun miettimällä, mitä pienempään lukuun pitää lisätä.',
      routine: 'Kirjoita korttiin 9 + 7 = 16 ja peitä seitsemän tarralapulla. Luokka sanoo peitetyn luvun. Käännä kortti: takana on 16 − 9. Mikä on vastaus nyt? Parit tekevät kolme omaa korttia ja kokeilevat niitä toisen parin kanssa: aina ensin yhteenlasku, sitten sen vähennyslasku.',
      note: {
        mistake: 'Yhteenlasku täydennetään oikein, mutta vähennyslasku lasketaan silti sormilla alusta, ja vastaukset voivat olla erisuuret. Oppilas ei huomaa, että hän vastasi samaan kysymykseen kahdesti.',
        words: 'Muuta kysymys: ”Kuusitoista miinus seitsemän. Seitsemän ja mitä on kuusitoista?” Aseta laskut vierekkäin: ”Mitkä kolme lukua niissä on?”',
        watch: 'Kun vastaukset eroavat, älä kerro, kumpi on oikein. Anna oppilaan etsiä se kolmen luvun kuvasta: kokonaisuus on ylhäällä, osat alhaalla.',
      },
    },
    '1:count-on-back-hops#erotus-laske-ylospain': {
      title: 'Erotus: laske eteenpäin',
      objective: 'Oppilas laskee lukujen erotuksen hyppäämällä pienemmästä suurempaan, kun luvut ovat lähellä toisiaan.',
      routine: 'Kaksi oppilasta seisoo lattian lukusuoralla luvuilla 9 ja 13. Kuinka kaukana he ovat toisistaan? Kolmas kävelee välin: ensin yksi askel kymmeneen, sitten kolme. Kirjoita 13 − 9 = 4. Toisella tunnilla parit saavat laskuja, joista he valitsevat: hypätäänkö eteenpäin vai otetaanko pois? Laskut 14 − 12 ja 14 − 2 kannattaa laskea eri tavalla.',
      note: {
        mistake: 'Hyppyjen sijaan lasketaan luvut, ja erotukseen 9:stä 13:een tulee viisi. Toinen virhe on kirjoittaa vastaukseksi luku, johon päädyttiin: 13.',
        words: 'Kysy: ”Mitä vastaus kertoo? Paikan vai matkan?” Kahdesta hypystä: ”Yksi kymmeneen, kolme lisää. Miten pitkä matka oli yhteensä?”',
        watch: 'Miinusmerkki tarkoittaa monelle vain pois ottamista. Jos oppilas ihmettelee, miksi eteenpäin saa laskea, näytä kaksi tornia vierekkäin ja mittaa niiden ero.',
      },
    },
    '1:doubles-halves#puolittaminen-20-een-asti': {
      title: 'Puolittaminen 20:een asti',
      objective: 'Oppilas jakaa parillisen määrän kahteen yhtä suureen osaan ja käyttää apuna tuplaa.',
      routine: 'Ryhmällä on kuusitoista nappia ja kaksi lautasta. Napit jaetaan vuorotellen yksi kummallekin, kunnes ne loppuvat. Montako on lautasella? Sanokaa kaksi lausetta: ”Puolet kuudestatoista on kahdeksan. Kahdeksan ja kahdeksan on kuusitoista.” Kokeilkaa lopuksi viittätoista: mitä yhdelle napille tehdään?',
      note: {
        mistake: 'Oppilas jakaa kahteen osaan mutta ei yhtä suureen: puolet kymmenestä on hänestä 6 ja 4. Arkikielessähän puhutaan ”isommasta puolikkaasta”. Joku vastaa tuplalla: puolet kahdeksasta on 16.',
        words: 'Tarkista yhdessä: ”Onko kummallakin yhtä monta?” Käänteisesti: ”Minkä luvun tupla on neljätoista?”',
        watch: 'Haastavammalla arkilla puolikkaat on annettu ja kysytään kokonaisuutta. Huomaako oppilas suunnan vaihtuneen, vai puolittaako hän vielä kerran?',
      },
    },
    '1:fact-families#laskuperheet-0-20': {
      title: 'Laskuperheet 0–20',
      objective: 'Oppilas kirjoittaa kolmesta luvusta neljä laskua lukualueella 0–20 ja täydentää laskusta puuttuvan luvun.',
      routine: 'Kirjoita luvut 6, 8 ja 14 kolmelle isolle kortille ja merkit +, − ja = pienille. Viisi oppilasta ottaa kortit ja järjestyy laskuksi. Muut kirjoittavat laskun ja pyytävät uutta järjestystä, kunnes neljä laskua on löytynyt. Pyydä lopuksi lukuja 5, 5 ja 10: miksi laskuja on nyt vain kaksi?',
      note: {
        mistake: 'Kun laskusta puuttuu luku, oppilas laskee näkyvät luvut yhteen: luvuista 15 ja 9 tulee 24. Hän ei katso kattoa, jossa kaikki perheen kolme lukua ovat valmiina.',
        words: 'Ohjaa katse kattoon: ”Mitkä kaksi katon lukua ovat jo laskussa? Mikä jää yli?” Sitten: ”Onko puuttuva luku koko joukko vai toinen osa?”',
        watch: 'Neljä laskua ei saa muuttua jäljentämiseksi. Pyydä oppilasta peittämään kolme ja päättelemään ne uudelleen yhdestä. Jos se onnistuu, vähennyslaskut lepäävät yhteenlaskujen varassa.',
      },
    },
    '1:true-false-equations': {
      title: 'Totta vai tarua? Yhtäsuuruusmerkki',
      objective: 'Oppilas päättelee, onko lasku totta, vertaamalla yhtäsuuruusmerkin molempia puolia.',
      routine: 'Tarvitset vaa’an tai vaatehenkarin, jonka päissä on kaksi kuppia. Laita vasempaan 7 ja 3 palikkaa ja oikeaan 10. Pysyykö se vaakasuorassa? Kirjoita 7 + 3 = 10. Siirrä kupit toisin päin: 10 = 7 + 3. Oppilaat keksivät väärän laskun, ja vaaka näyttää, kummalle puolelle se kallistuu.',
      note: {
        mistake: 'Yhtäsuuruusmerkki luetaan käskyksi ”laske”, ja siksi 16 = 13 + 3 merkitään vääräksi: lasku on oppilaasta väärin päin. Laskussa 5 + 4 = 9 + 1 hän katsoo vain ensimmäistä lukua merkin jälkeen.',
        words: 'Lue merkki sanoilla ”on yhtä suuri kuin”. Muistuta kirjaimista: ”O on oikein, V on väärin. Laske ensin merkin molemmat puolet ja ympyröi vasta sitten.”',
        watch: 'Laskeeko oppilas kummankin puolen vai ympyröikö hän O:n heti, kun lasku näyttää tutulta? Pyydä korjaamaan yksi väärä lasku niin, että siitä tulee totta.',
      },
    },
    '1:missing-number-equations#puuttuva-luku-0-20': {
      title: 'Puuttuva luku 0–20',
      objective: 'Oppilas ratkaisee puuttuvan luvun yhteen- ja vähennyslaskuissa lukualueella 0–20 ja tarkistaa vastauksensa.',
      routine: 'Pelatkaa salaista lukua. Oppilas kirjoittaa luvun selkänsä taakse ja antaa vihjeen: ”Kun lisään lukuuni viisi, saan kolmetoista.” Muut kirjoittavat laskun _ + 5 = 13, ratkaisevat sen ja kokeilevat vastaustaan. Seuraava vihje on vähennyslasku. Vastauksen saa sanoa vasta, kun on itse tarkistanut sen laskuun sijoittamalla.',
      note: {
        mistake: 'Laskussa _ − 4 = 9 oppilas vähentää, koska näkee miinuksen, ja kirjoittaa 5. Kun puuttuu ensimmäinen luku, tarina pitää kulkea takaperin.',
        words: 'Lue lasku tarinana: ”Jotakin oli. Neljä lähti, ja yhdeksän jäi. Oliko alussa enemmän vai vähemmän kuin yhdeksän?”',
        watch: 'Kirjoittaako oppilas ruutuun luvun ja lukee koko laskun uudelleen? Tarkistaminen on tämän tunnin varsinainen taito, koska laskut ovat jo tuttuja.',
      },
    },
    // ---------- 8. Sanalliset tehtävät 0–20 ----------
    '1:word-problems#mika-osa-puuttuu': {
      title: 'Palkkimalli: mikä osa puuttuu?',
      objective: 'Oppilas ratkaisee palkkimallin avulla tehtävän, jossa kokonaisuus ja toinen osa tiedetään.',
      routine: 'Leikkaa paperisuikale, jonka pituus on 14 palikkaa. Aseta sen alle kahdeksan sinistä palikkaa. Montako punaista mahtuu vielä, jotta alarivi on yhtä pitkä? Piirrä sama taululle: ylhäällä kokonaisuus, alhaalla tunnettu osa ja kysymysmerkki. Parit piirtävät palkin omasta tehtävästään ja vaihtavat paperit.',
      note: {
        mistake: 'Oppilas laskee molemmat näkyvät luvut yhteen, koska hän ei katso, kumpi luku on koko palkki. Palkin osan pituus ei ole tarkka mitta, vaikka se siltä näyttää.',
        words: 'Lue tehtävä ja osoita palkkia: ”Mikä luku kertoo kaikki? Mikä luku on vain osa?” Vasta sitten: ”Mitä kysymysmerkin kohdalla on?”',
        watch: 'Vastaukseen kuuluu myös asia: viisi lentokonetta. Pyydä lukemaan kysymys uudelleen ja vastaamaan kokonaisella lauseella ennen kuin luku kirjoitetaan.',
      },
    },
    '1:word-problems#mita-valissa-tapahtui': {
      title: 'Mitä välissä tapahtui?',
      objective: 'Oppilas päättelee alku- ja lopputilanteesta, tuliko lisää vai lähtikö pois ja kuinka monta.',
      routine: 'Näytä kori, jossa on kaksitoista käpyä. Oppilaat sulkevat silmänsä, ja sinä otat osan pois. Nyt käpyjä on viisi. Mitä välissä tapahtui? Pari kertoo sen kahdella lauseella ja kirjoittaa laskun. Tehkää sama niin, että käpyjä tulee lisää. Sitten oppilaat jatkavat pareittain omilla napeillaan.',
      note: {
        mistake: 'Vastaukseksi kirjoitetaan lopputilanteen luku, koska se on tehtävän viimeinen. Oppilas ei myöskään katso, kasvoiko määrä vai pieneni, ja valitsee aina miinuksen.',
        words: 'Kysy ensin suuntaa: ”Onko lopussa enemmän vai vähemmän kuin alussa?” Sitten: ”Mitä on siis täytynyt tapahtua?”',
        watch: 'Laskuja voi olla kaksi: 11 − _ = 4 ja 11 − 4 = 7. Molemmat ovat oikein. Kysy, missä kohdassa laskua muutos näkyy.',
      },
    },
    '1:word-problems#kuinka-monta-enemman-kuinka-monta-vahemman': {
      title: 'Kuinka monta enemmän, kuinka monta vähemmän?',
      objective: 'Oppilas vertaa kahta joukkoa ja kertoo, montako toisessa on enemmän.',
      routine: 'Kaksi oppilasta rakentaa palikkajunat, joissa on kaksitoista ja kahdeksan vaunua. Junat asetetaan vierekkäin samasta viivasta alkaen. Peitä paperilla se osa, joka on molemmilla: mitä jää näkyviin? Luokka sanoo erotuksen kahdella tavalla: ”Neljä enemmän. Neljä vähemmän.” Parit toistavat omilla junillaan.',
      note: {
        mistake: 'Kysymykseen ”kuinka monta enemmän” vastataan suuremmalla joukolla: kaksitoista. Sana enemmän saa toiset laskemaan luvut yhteen.',
        words: 'Aseta kuvat vastakkain: ”Joka pipolla on pari. Montako jää ilman?” Anna lauseen alku: ”Pipoja on … enemmän kuin …”',
        watch: 'Kysy samasta kuvasta myös toisin päin: ”Kuinka monta vähemmän?” Jos oppilas alkaa laskea uudelleen, hän ei vielä tiedä, että ero on sama kummastakin suunnasta.',
      },
    },
    '1:word-problems#keksi-kysymys-piirra-ja-laske': {
      title: 'Keksi kysymys, piirrä ja laske',
      objective: 'Oppilas keksii tarinaan sopivan matemaattisen kysymyksen, piirtää tilanteen ja ratkaisee sen.',
      routine: 'Näytä kuva tai asetelma ilman kysymystä: neljätoista vihkoa ja viisi kynää. Mitä voisi kysyä? Kerää taululle kaikki ehdotukset ja jakakaa ne: mihin saa vastauksen laskemalla, mihin ei? Sitten pari valitsee yhden kysymyksen, piirtää siihen nopean kuvan ympyröistä ja viivoista ja laskee vastauksen.',
      note: {
        mistake: 'Kysymykseksi tulee lause, johon ei tarvita laskua: ”Minkä värinen vihko on?” Tai oppilas kirjoittaa pelkän laskun ilman kysymystä. Piirtämiseen kuluu koko tunti, jos jokainen porkkana saa naatit.',
        words: 'Anna kysymyksen alut: ”Montako on yhteensä? Montako jää? Kuinka monta enemmän?” Piirtämisestä: ”Ympyrä riittää. Matematiikan kuvassa ei tarvitse näkyä lehtiä.”',
        watch: 'Oikeita vastauksia on monta. Tarkista, että kysymys, lasku ja vastaus kuuluvat yhteen. Lue muutama kysymys luokalle: osaavatko muut ratkaista sen?',
      },
    },
    '1:check-answers': {
      title: 'Etsi virheet: onko vastaus järkevä?',
      objective: 'Oppilas tarkistaa valmiit laskut, merkitsee väärän vastauksen ja korjaa sen.',
      routine: 'Kirjoita taululle viisi laskua, joista kaksi on väärin, ja kerro, että pehmolelu on laskenut ne. Parit tarkistavat jokaisen eri tavalla kuin tavallisesti: käänteisellä laskulla, lukusuoralla tai arviolla. Jokaisesta virheestä mietitään, mitä pehmolelu ajatteli väärin. Lopuksi pari kirjoittaa sille yhden neuvon.',
      note: {
        mistake: 'Oppilas kirjoittaa V:n jokaiseen laskuun, jonka hän on tarkistanut, tai uskoo valmiin vastauksen, koska se on painettu paperille. Oikeisiin vastauksiin ei tällä arkilla kirjoiteta mitään.',
        words: 'Kysy ennen laskemista: ”Voiko vastaus olla suurempi kuin luku, josta otetaan pois?” Tarkistamisesta: ”Miten voit laskea saman toisin päin?”',
        watch: 'Käyttääkö oppilas järkeä ensin? Lasku 18 − 1 = 16 paljastuu heti, kun miettii edellistä lukua. Pyydä häntä katsomaan samalla tavalla yhtä omaa vanhaa laskuaan.',
      },
    },
  },
};
