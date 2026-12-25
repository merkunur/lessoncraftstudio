'use strict';
/**
 * Opettajan muistiinpanot, matematiikka 2. luokka: taulukot ja diagrammit, ohjelmointi, kertotaulut 3 ja 4, jakolasku
 * (Daily Teaching System, 2026-12-25). Ks. fi-math-2a.js.
 */
module.exports = {
  loc: 'fi',
  points: {
    // ---------- Taulukot ja pylväsdiagrammit ----------
    '2:bar-graphs#tukkimiehen-kirjanpidosta-pylvasdiagrammiin': {
      title: 'Tukkimiehen kirjanpidosta pylväsdiagrammiin',
      objective: 'Oppilas lukee tukkimiehen kirjanpitoa, piirtää siitä pylväät ja vastaa kysymyksiin diagrammin avulla.',
      routine: 'Avatkaa verhot ja laskekaa viiden minuutin ajan, mitä ikkunasta tai pihalta näkyy: autoja, pyöriä, lintuja, kävelijöitä. Yksi ryhmä merkitsee kutakin viivoilla, ja joka viides viiva vedetään edellisten neljän yli. Rakentakaa tuloksesta pylväät palikoista pöydälle. Mitä nähtiin eniten? Montako yhteensä?',
      note: {
        mistake: 'Viiden viivan nippuun lasketaan vain neljä pystyviivaa. Pylväs väritetään yhden ruudun liian korkeaksi, koska laskeminen alkaa nollaviivasta.',
        words: 'Lue nippu yhtenä: ”Tässä on viisi. Jatka siitä: kuusi, seitsemän.” Pylväästä: ”Mille viivalle sen yläreunan pitää osua?”',
        watch: 'Diagrammiarkilla kysytään kahden pylvään summaa ja erotusta kuvilla. Tarkista, lukeeko oppilas korkeuden asteikolta vai arvioiko hän sen silmällä. Viivain vaakasuoraan pylvään päälle auttaa lukemaan.',
      },
    },
    '2:chart-words-and-own-questions': {
      title: 'Taulukko: rivi, sarake ja oma kysymys',
      objective: 'Oppilas etsii taulukosta tiedon rivin ja sarakkeen avulla ja keksii kysymyksen, johon taulukko vastaa.',
      routine: 'Teippaa lattialle taulukko: riveillä omena, banaani ja päärynä, sarakkeissa 2A, 2B ja 2C. Kirjoita ruutuihin luvut lapuilla. Oppilas kuulee ohjeen ”banaanit, 2C”, kävelee rivin alusta ja sarakkeen yläreunasta ruutuun ja lukee luvun. Sen jälkeen jokainen keksii yhden kysymyksen, ja joku muu käy seisomaan vastauksen kohdalle. Tehkää sitten helpompi arkki kaikki yhdessä: siinä on samanlainen taulukko.',
      note: {
        mistake: 'Rivi ja sarake vaihtuvat keskenään, tai katse putoaa viereiselle riville. Oma kysymys on usein sellainen, johon taulukko ei vastaa: kuka söi omenat?',
        words: 'Kaksi sormea liikkuu yhtä aikaa: ”Toinen kulkee riviä vasemmalta oikealle, toinen saraketta ylhäältä alas. Missä ne kohtaavat?”',
        watch: 'Taulukko on helpommalla ja haastavammalla arkilla; perusarkilla ja lopetusarkilla luetaan pylväsdiagrammia ja keksitään siitä kysymys. Haastavammalla arkilla annetaan vastaus, ja oppilas keksii siihen sopivan kysymyksen: sopivia on monta. Paperin reuna rivin alla estää katsetta hyppimästä.',
      },
    },
    '2:what-the-graph-tells': {
      title: 'Oma kysely: mitä diagrammi kertoo?',
      objective: 'Oppilas tekee pienen kyselyn, piirtää siitä diagrammin ja erottaa, mitä diagrammi kertoo ja mitä se ei kerro.',
      routine: 'Ensimmäisellä tunnilla jokainen pari valitsee kysymyksen ja neljä vastausvaihtoehtoa: mikä välipala, mikä leikki, miten kuljet kouluun. Kiertäkää luokassa niin, että jokainen vastaa kerran, ja merkitkää viivat. Toisella tunnilla vastauksista piirretään pylväät, ja pari kertoo luokalle kaksi asiaa, jotka kuvasta näkee, ja yhden, jota siitä ei näe.',
      note: {
        mistake: 'Oppilas lukee diagrammiin omaa tietoaan: ”Omena sai eniten ääniä, koska se on halvin.” Diagrammi kertoo vain, montako vastausta tuli. Kyselyssä sama kaveri vastaa helposti kahteen kertaan.',
        words: 'Kysy joka väitteestä: ”Mistä kohdasta sen näkee? Näytä.” Jos kohtaa ei löydy, sano: ”Se voi olla totta, mutta tämä kuva ei kerro sitä.”',
        watch: 'Vastausten määrän pitää täsmätä: jos kysyit kymmeneltä, viivoja on kymmenen. Valitkaa aiheita, joista kenenkään ei tarvitse kertoa kotinsa asioita. Haastavampi arkki on pohja omalle kyselylle.',
      },
    },
    '2:scaled-pictograph': {
      title: 'Kuvadiagrammi: yksi kuva on kaksi',
      objective: 'Oppilas lukee kuvadiagrammia, jossa yksi kuva tarkoittaa kahta, ja kertoo todellisen määrän.',
      routine: 'Tehkää seinälle diagrammi kenkäpareista: jokaista kahta kenkää kohti piirretään yksi kuva. Montako kenkää on, jos rivillä on viisi kuvaa? Vaihda sitten sopimusta: nyt sama kuva tarkoittaa kahta omenaa. Pohtikaa, miksi kuka tahansa ei ymmärtäisi seinää, jos selitys puuttuisi sen alta.',
      note: {
        mistake: 'Kuvat lasketaan yksitellen, ja viisi kuvaa on viisi. Toisinaan ensimmäinen rivi tuplataan oikein, ja seuraavat unohtuvat.',
        words: 'Osoita selitystä rivin alla ennen laskemista: ”Mitä yksi kuva tarkoittaa tässä? Laske siis kahden välein.”',
        watch: 'Kahden kertotaulu on juuri opittu: käyttääkö oppilas sitä vai hyppiikö hän kuvia kahden välein? Rivin alussa oleva kuva on otsikko, eikä sitä lasketa mukaan. Näytä se yhdessä ensimmäiseltä riviltä.',
      },
    },
    // ---------- Ohjelmointi ----------
    '2:routes-on-a-plan': {
      title: 'Reitti kartalla: kulje ja kerro',
      objective: 'Oppilas kulkee kartalla ohjeen mukaan ja kertoo reitin ruutuina ja käännöksinä oikealle ja vasemmalle.',
      routine: 'Tehkää luokan lattialle ruudukko teipistä ja merkitkää siihen koulu, kirjasto ja uimahalli. Yksi oppilas on kulkija ja seisoo ruudussa katse eteenpäin. Muut antavat ohjeita: kulje kaksi ruutua, käänny oikealle. Käännös tehdään paikallaan. Lopuksi kaksi ryhmää keksii saman reitin takaisin: mitkä käännökset vaihtuvat?',
      note: {
        mistake: 'Oikea ja vasen päätellään oppilaan omasta kehosta eikä kulkijan katseesta. Kun nuoli osoittaa alaspäin, vastaus menee silloin ristiin. Lähtöruutu lasketaan mukaan askeliin.',
        words: 'Anna paperin kääntyä kulkijan mukana: ”Olet nuoli ja katsot tähän suuntaan. Kumpi kätesi on kirjaston puolella?”',
        watch: 'Laskeeko oppilas siirtymät vai ruudut, joissa hän seisoo? Yhden ruudun ero tulee juuri siitä. Haastavammalla arkilla lyhyimpiä reittejä on useita, joten vertailkaa ruutujen määrää, ei reitin muotoa.',
      },
    },
    '2:program-a-path': {
      title: 'Kirjoita robotille ohjelma',
      objective: 'Oppilas kirjoittaa robotille komennot, ajaa ohjelman askel kerrallaan ja korjaa sen, jos robotti eksyy.',
      routine: 'Kirjoittakaa komentokortteja: liiku 1 ruutu, liiku 2 ruutua, käänny oikealle, käänny vasemmalle. Pari latoo kortit jonoon ja kuljettaa pelinappulaa ruudukolla täsmälleen niin kuin kortit sanovat. Toisella tunnilla ohjelma annetaan toiselle parille ajettavaksi ilman selityksiä. Jos nappula päätyy väärään ruutuun, korjataan kortteja, ei nappulaa.',
      note: {
        mistake: 'Käännöksen ajatellaan vievän robottia samalla yhden ruudun eteenpäin. Oppilas myös ajaa ohjelmaa niin kuin tarkoitti sen eikä niin kuin se on kirjoitettu.',
        words: 'Esittäkää robottia yhdessä: ”Robotti ei arvaa. Se tekee vain sen, mitä tässä lukee. Mihin sen nokka osoittaa tämän rivin jälkeen?”',
        watch: 'Samaan ruutuun pääsee monella ohjelmalla. Älä vertaa vastausta malliin, vaan aja se. Rivejä on viisi, mutta lyhyempikin ohjelma kelpaa, jos robotti löytää perille.',
      },
    },
    '1:map-key#etsi-virhe-ohjelmasta': {
      title: 'Etsi virhe ohjelmasta',
      objective: 'Oppilas seuraa nuoliohjelmaa askel kerrallaan, löytää väärän nuolen ja vaihtaa sen oikeaan.',
      routine: 'Piirrä taululle ruudukko, lippu ja tähti sekä nuolijono, jossa yksi nuoli on tahallaan väärin. Luokka ajaa ohjelman yhdessä: jokaisesta nuolesta piirretään pieni viiva. Mihin päädyttiin, ja mihin piti päästä? Kokeilkaa korjausta ja ajakaa alusta. Sitten parit piilottavat virheen omaan ohjelmaansa ja antavat sen naapurille.',
      note: {
        mistake: 'Oppilas korjaa sen nuolen, jonka kohdalla hän huomaa eksyneensä, yleensä viimeisen. Virhe on kuitenkin voinut tapahtua jo aiemmin. Osa kirjoittaa koko ohjelman uusiksi.',
        words: 'Vertaa maaliin: ”Tähti on kaksi ruutua alempana kuin sinä. Mikä nuoli vei toiseen suuntaan?” Muistuta säännöstä: vain yksi nuoli on väärin.',
        watch: 'Nuolet kertovat tässä suunnan paperilla: ylös, alas, vasemmalle, oikealle. Kulkija ei käänny niin kuin robotti edellisellä tunnilla. Sano ero ääneen ennen aloittamista. Korjattu ohjelma ajetaan aina alusta loppuun.',
      },
    },
    '2:grid-coordinates': {
      title: 'Ruudukon kieli: kirjain ja numero',
      objective: 'Oppilas löytää ruudun kirjaimen ja numeron avulla ja nimeää sen samalla tavalla.',
      routine: 'Pelatkaa aarteenetsintää: pari piirtää kaksi ruudukkoa, joiden yläreunassa ovat kirjaimet A–F ja sivulla numerot 1–6. Kumpikin piilottaa omaansa kolme timanttia. Vuorollaan kysytään: ”Onko aarre ruudussa C4?” Tyhjään ruutuun merkitään piste, löytöön rasti. Miksi kannattaa sopia, kumpi sanotaan ensin?',
      note: {
        mistake: 'Kirjain etsitään riviltä ja numero sarakkeesta, tai vain toinen niistä luetaan. Ruutu B2 löytyy silti oikein, ja virhe huomataan vasta ruudussa B5.',
        words: 'Sormet liikkeelle: ”Etsi ensin kirjain ylhäältä ja tule alas. Etsi sitten numero sivulta ja kulje oikealle. Pysähdy, kun ne kohtaavat.”',
        watch: 'Väritettävästä ruudukosta paljastuu kuva, ja se kertoo itse, osuivatko ruudut kohdalleen. Pyydä vetämään viiva jo väritetyn tunnuksen yli. Seuraava paikka löytyy silloin helposti, vaikka ruutuja on paljon.',
      },
    },
    // ---------- Kertotaulut 3 ja 4 sekä 1–5 ja 10 ----------
    '2:skip-count-3-4': {
      title: 'Lukujonot kolmen ja neljän välein',
      objective: 'Oppilas jatkaa lukujonoa kolmen tai neljän välein ja löytää puuttuvat luvut.',
      routine: 'Kävelkää lukujono: kaksi askelta kuiskaten, kolmas ääneen ja kädet yhteen. Yksi, kaksi, KOLME, neljä, viisi, KUUSI. Merkitkää ääneen sanotut luvut satatauluun rastilla ja tehkää sama neljän rytmissä toisella värillä. Millainen kuvio tauluun syntyy? Mitkä luvut saivat molemmat merkit?',
      note: {
        mistake: 'Väli kasvaa tai kutistuu kesken jonon, usein kymmenen kohdalla: 24, 27, 31. Tyhjä ruutu täytetään edellisen luvun jälkeisellä luvulla.',
        words: 'Käytä kahta naapuria: ”Mitä 9:n ja 12:n väliin jää? Paljonko pitää lisätä?” Korjaa niin, että oppilas laskee välin ääneen askel kerrallaan.',
        watch: 'Jonot eivät ala aina alusta, ja osa jatkuu yli kolmenkymmenen. Se on hyvää harjoitusta, mutta kertotaulun ulkoa oppimiseen tarvitaan luvut 3–30 ja 4–40. Luetelkaa ne joka päivä muutaman kerran.',
      },
    },
    '3:times-tables#kolmen-kertotaulu': {
      title: 'Kolmen kertotaulu',
      objective: 'Oppilas osaa kolmen kertotaulun ja johtaa vaikean laskun kahden taulusta lisäämällä yhden kerran.',
      routine: 'Rakentakaa pöydälle kaksi riviä, joissa on seitsemän nappia. Paljonko? Lisätkää kolmas rivi: 14 ja 7 on 21. Siis 3 · 7. Kokeilkaa samaa kahdeksalla. Toisella tunnilla pelataan parin kanssa: heitä noppaa, kerro silmäluku kolmella ja väritä vastaus ruudukosta. Kummalla on ensin kolme vierekkäistä ruutua?',
      note: {
        mistake: 'Laskut 7 · 3, 8 · 3 ja 9 · 3 sekoittuvat keskenään: vastaukset 21, 24 ja 27 ovat tuttuja, mutta ne menevät vääriin paikkoihin. Joskus vastaus heittää yhdellä kolmosella.',
        words: 'Tuo tuttu lasku viereen: ”Kaksi kertaa kahdeksan on kuusitoista. Entä vielä yksi kahdeksan?” Näytä se rivinä, joka lisätään.',
        watch: 'Onko oppilaalla keino, kun muisti ei auta? Se on tärkeämpää kuin nopeus. Kokeile kolmella laskulla päivässä ja pidä lappua laskuista, jotka jo sujuvat: lista kasvaa, ja sen näkeminen innostaa.',
      },
    },
    '3:times-tables#neljan-kertotaulu': {
      title: 'Neljän kertotaulu',
      objective: 'Oppilas osaa neljän kertotaulun ja laskee sen tuplaamalla kahden taulun tuloksen.',
      routine: 'Ota arkki, jossa on kaksi riviä ja kuusi pistettä kummassakin: 2 · 6 on 12. Taita paperi auki, ja alla on samanlainen puolisko: nyt rivejä on neljä, ja pisteitä 24. Tehkää oma taitettava kortti yhdestä laskusta. Toisella tunnilla kortit kiertävät, ja jokainen sanoo ensin puolikkaan, sitten koko tulon.',
      note: {
        mistake: 'Oppilas tuplaa vain kerran ja tarjoaa kahden taulun vastausta: 4 · 7 = 14. Tai hän tuplaa kolmesti, koska neljä tuntuu isolta luvulta.',
        words: 'Jaa matka kahteen: ”Tupla-seitsemän on neljätoista. Se oli kaksi kertaa. Tarvitset neljä kertaa. Mitä teet vielä?”',
        watch: 'Tuplaaminen voi kompastua yhteenlaskuun: 14 + 14 tai 18 + 18 on monelle vielä työläs. Silloin harjoitellaan sitä. Mitkä neljän taulun laskut oppilas tietää jo toisin päin, kahden ja kolmen tauluista?',
      },
    },
    '2:math-vocabulary': {
      title: 'Kertoja, kerrottava ja tulo: laskujen sanat',
      objective: 'Oppilas käyttää laskujen luvuista nimiä: summa, erotus, tulo, kertoja ja kerrottava.',
      routine: 'Kolme oppilasta seisoo rivissä ja pitää lukukortteja 3, 5 ja 15. Heidän väliinsä tulevat merkit. Muut antavat jokaiselle nimilapun: kertoja, kerrottava, tulo. Vaihda laskuksi 17 − 6 = 11: kuka tarvitsee uuden lapun, ja mikä siinä nyt lukee? Pelatkaa lopuksi muistipeliä, jossa pari on lasku ja sana.',
      note: {
        mistake: 'Summa tarkoittaa oppilaalle mitä tahansa vastausta. Tulon hän yhdistää rahaan tai tulemiseen, ja kertoja on hänestä se, joka kertoo tarinan.',
        words: 'Kertokaa sanoista toisilleen: ”Kertoja kertoo, montako kertaa otetaan.” Käytä sanoja itse joka päivä: ”Mikä on lukujen 5 ja 2 tulo?”',
        watch: 'Sanat ovat työkaluja, eivät lukuläksy. Oppilas saa ensin osoittaa oikean luvun ja sanoa nimen vasta sitten. Yhteenlaskussa molemmat luvut ovat yhteenlaskettavia, joten niiden järjestys taulukossa on vapaa.',
      },
    },
    '2:tables-1-to-5-and-10-mixed': {
      title: 'Kertotaulut 1–5 ja 10 sekaisin',
      objective: 'Oppilas laskee sekaisin kertotaulujen 1–5 ja 10 laskuja ja päättelee vaikean laskun helposta.',
      routine: 'Lajitelkaa laskukortit kolmeen pinoon: tiedän heti, päättelen, en vielä. Pari valitsee keskimmäisestä pinosta kortin ja kertoo, mikä helppo lasku auttaa: 7 · 4 on 5 · 4 ja vielä 2 · 4. Toisella tunnilla pelataan kertotaulubingoa: jokainen valitsee yhdeksän tuloa, opettaja lukee laskun. Millä luvulla on eniten mahdollisuuksia tulla?',
      note: {
        mistake: 'Nollalla ja yhdellä kertominen menee sekaisin: 0 · 3 on ”kolme” ja 8 · 1 on ”yhdeksän”. Kun taulut ovat sekaisin, oppilas käyttää myös edellisen laskun taulua.',
        words: 'Nollasta tarina: ”Nolla laatikkoa, joissa on kolme palloa. Montako palloa sinulla on?” Muista: ”Mikä tätä lähellä oleva lasku sinulla on varmasti muistissa?”',
        watch: 'Kertotaulut 1–5 ja 10 ovat toisen luokan tavoite, mutta kaikki eivät ole siellä samaan aikaan. Älä ota aikaa kellolla. Kirjaa, mitkä laskut jäivät ”en vielä” -pinoon, ja harjoittele niitä muutama kerrallaan.',
      },
    },
    '3:muldiv-word-problems': {
      title: 'Sanallisia kertolaskuja',
      objective: 'Oppilas löytää tarinasta yhtä suuret ryhmät, kirjoittaa kertolaskun ja vastaa kysymykseen.',
      routine: 'Lue tarina ääneen, ja oppilaat rakentavat sen pöydälle: kolme pussia, joka pussissa viisi rusinaa. Napit käyvät rusinoista, paperinpalat pusseista. Kirjoittakaa lasku vasta, kun rakennelma on valmis. Kerro sitten tarina, jossa ryhmät ovat erisuuret: kolme pussia, joissa on kaksi, viisi ja yksi rusina. Sopiiko kertolasku?',
      note: {
        mistake: 'Tarinan kaksi lukua lasketaan yhteen, koska niitä on kaksi. Myös luvut voivat vaihtaa tehtävää: ryhmiä on kaksi ja kaloja kolme kussakin, vaikka tarina sanoo toisin.',
        words: 'Etsikää avainsanat yhdessä: ”Missä kohdassa sanotaan, että jokaisessa on yhtä monta? Alleviivaa sana jokaisessa.”',
        watch: 'Kuva näyttää ryhmät valmiina, joten vastaus löytyy myös laskemalla. Peitä kuva niiltä, jotka osaavat jo, ja anna muiden käyttää sitä. Pyydä vastaukseen sana: 6 kalaa, ei pelkkä 6.',
      },
    },
    // ---------- Jakolasku ----------
    '2:share-and-group': {
      title: 'Jaa tasan: montako kukin saa?',
      objective: 'Oppilas jakaa esineet tasan annettuun määrään osia ja kirjoittaa siitä jakolaskun.',
      routine: 'Anna ryhmälle 18 nappia ja kolme lautasta. Napit jaetaan yksi kerrallaan kiertäen, kunnes kaikki on jaettu. Montako kukin sai? Lukekaa lasku: 18 jaettuna kolmella on kuusi. Jakakaa sama määrä kahdelle ja kuudelle. Toisella tunnilla jakajia on neljä ja nappeja 13: mitä tehdään sille, joka jää yli? Lopuksi jokainen kirjoittaa yhden tasajaon laskuna vihkoon.',
      note: {
        mistake: 'Kasat eivät ole yhtä suuria, koska esineitä kahmaistaan kourallinen kerrallaan. Laskussa 12 : 3 vastaukseksi kirjoitetaan kolme, sillä laatikoita on kolme.',
        words: 'Korosta sanaa kukin: ”Montako tuli yhteen laatikkoon? Entä tähän toiseen? Pitääkö niiden olla yhtä monta?”',
        watch: 'Piirtääkö oppilas yhden pisteen laatikkoon vuorotellen vai osaako hän jo antaa kaksi tai kolme kerralla? Jälkimmäinen on askel kohti kertotaulun käyttöä. Arkilla kaikki jaot menevät tasan.',
      },
    },
    '2:share-and-group#montako-ryhmaa-tulee': {
      title: 'Montako ryhmää tulee?',
      objective: 'Oppilas tekee annetun kokoisia ryhmiä ja kirjoittaa jakolaskun, jonka vastaus on ryhmien määrä.',
      routine: 'Luokka tekee itsestään ryhmiä: opettaja sanoo luvun kolme, ja kaikki etsivät kaksi kaveria. Montako ryhmää syntyi? Entä jos luku on neljä? Jatkakaa pöydällä: 15 nappia ryhmitellään viiden kasoihin. Verratkaa edelliseen tuntiin: silloin tiedettiin kasojen määrä, nyt tiedetään, montako kasassa on. Lopuksi jokainen kirjoittaa yhden ryhmittelyn laskuna vihkoon.',
      note: {
        mistake: 'Oppilas vastaa ryhmän koolla eikä ryhmien määrällä: 12 : 4 on hänestä neljä. Hän ei erota tätä tunnin aiemmasta jakamisesta, koska lasku näyttää samalta.',
        words: 'Lue lasku toisin: ”Montako kertaa nelonen mahtuu kahteentoista?” Osoita renkaita: ”Laske nämä. Älä sitä, mitä niissä on.”',
        watch: 'Samalla laskulla on kaksi tarinaa. Pyydä muutamalta tarina laskuun 6 : 2: saako kaksi lasta kolme karkkia kumpikin, vai tuleeko kolme kahden karkin pussia? Molemmat ovat oikein.',
      },
    },
    '3:mult-div-relationship': {
      title: 'Kerto- ja jakolasku kuuluvat yhteen',
      objective: 'Oppilas kirjoittaa yhdestä ruudukosta kaksi kertolaskua ja kaksi jakolaskua ja löytää puuttuvan luvun.',
      routine: 'Piirrä kolmio, jonka huipussa on 24 ja alhaalla 4 ja 6. Peitä kädellä yksi kulma kerrallaan: mikä lasku kertoo puuttuvan luvun? Oppilaat tekevät itselleen viisi kolmiokorttia omista kertotauluistaan. Toisella tunnilla kortteja vaihdetaan: toinen peittää kulman, toinen sanoo luvun ja laskun, josta sen tiesi.',
      note: {
        mistake: 'Perheeseen eksyy lasku 4 : 20 tai 5 : 20, koska luvut vaihtavat paikkaa kertolaskussakin. Puuttuva luku lasketaan vähentämällä: kun jokin luku kertaa 5 on 10, ruutuun tulee 5.',
        words: 'Kysy jakolasku kertolaskuna: ”20 jaettuna viidellä. Mikä luku kertaa viisi on kaksikymmentä?” Ruudukosta: ”Mikä on kaikkien määrä? Se tulee jakolaskun alkuun.”',
        watch: 'Haastavammalla arkilla on tuloja, jotka eivät kuulu vielä opittuihin tauluihin, kuten 63 ja 42. Niissä oppilas saa laskea ruudukon rivit. Käytä perheitä, kun opittu taulu tarvitsee kertausta.',
      },
    },
    '3:muldiv-word-problems#sanallisia-jakolaskuja': {
      title: 'Sanallisia jakolaskuja',
      objective: 'Oppilas päättelee tarinasta, jaetaanko tasan vai tehdäänkö ryhmiä, ja ratkaisee tehtävän jakolaskulla.',
      routine: 'Kerro kaksi tarinaa samoista 14 keksistä. Ensimmäisessä kaksi kaveria jakaa ne tasan, toisessa joka pussiin tulee kaksi keksiä. Puoli luokkaa rakentaa ensimmäisen, puoli toisen, kaikki samoilla napeilla. Laskut ovat samat: 14 : 2. Mutta mitä seitsemän tarkoittaa kummassakin? Kävelkää katsomaan toisten pöytiä.',
      note: {
        mistake: 'Oppilas jakaa aina laatikkoihin, vaikka tarina kertoo, montako yhteen pussiin mahtuu. Vastauksen yksikkö menee silloin väärin: neljä keksiä, vaikka kysyttiin pusseja.',
        words: 'Pyydä kertomaan, mitä kysytään: ”Haluammeko tietää, montako kukin saa, vai montako pussia tulee?” Vastaus luetaan kysymyksen sanoilla.',
        watch: 'Ensimmäisellä arkilla on valmiit laatikot, toisella ryhmät ympyröidään itse. Tee arkit tässä järjestyksessä. Tarkistakaa vastaus kertolaskulla: neljä pussia ja kaksi helikopteria kussakin on kahdeksan.',
      },
    },
    '2:choose-the-operation': {
      title: 'Plus, miinus, kerto vai jako?',
      objective: 'Oppilas valitsee tarinaan sopivan laskutoimituksen ja perustelee valinnan.',
      routine: 'Merkitse luokan neljään nurkkaan merkit +, −, · ja :. Lue tarina, ja jokainen kävelee sen merkin luo, jolla itse laskisi. Nurkat perustelevat valintansa, ja saa vaihtaa. Toisella tunnilla parit kirjoittavat jokaiseen merkkiin yhden lyhyen tarinan, lukevat ne toiselle parille ja katsovat, valitseeko tämä saman merkin.',
      note: {
        mistake: 'Merkki valitaan yhden sanan perusteella: ”joka” tarkoittaa kertomista, ”yhteensä” plussaa. Kuitenkin myös kertolaskun tarina kysyy usein, montako on yhteensä.',
        words: 'Älä kysy merkkiä heti. Kysy ensin: ”Mitä tarinassa tapahtuu? Tuleeko lisää, lähteekö pois, onko yhtä suuria ryhmiä vai jaetaanko?”',
        watch: 'Kertolaskun voi laskea myös yhteenlaskuna. Se on oikein, ja silloin kysytään, kumpi on lyhyempi. Haastavammalla arkilla yksi tarina vaatii kaksi laskua: huomaako oppilas sen itse, vai jääkö ensimmäinen luku vastaukseksi?',
      },
    },
  },
};
