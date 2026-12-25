'use strict';
/**
 * Opettajan muistiinpanot, matematiikka 3. luokka, jaksot 1–4: luvut 0–1 000 ja pyöristäminen, yhteenlasku ja
 * vähennyslasku allekkain, kertotaulut 6–9 (Daily Teaching System, 2026-12-25).
 */
module.exports = {
  loc: 'fi',
  points: {
    // ---------- 1. Luvut 0–1 000 ja pyöristäminen ----------
    '3:thousand-bundled': {
      title: 'Tuhat: 10 sataa, 100 kymmentä',
      objective: 'Oppilas tietää, että tuhat on kymmenen sataa ja sata kymmentä, ja täydentää luvun tuhanteen.',
      routine: 'Kerätkää tuhat: jokainen pari niputtaa kymmenen kymmenen tikun nippua sadaksi, ja sadat kasataan luokan eteen, kunnes niitä on kymmenen. Montako pientä nippua kasassa on? Jos tikut eivät riitä, leikatkaa sadan ruudun levyjä ruutupaperista. Toisella tunnilla piilotetaan osa kasasta liinan alle: 300 näkyy, paljonko puuttuu tuhannesta?',
      note: {
        mistake: 'Kun kysytään, montako kymmentä on luvussa 730, oppilas vastaa kolme: hän lukee kymmenten numeron eikä mieti, että sadoissakin on kymmeniä. Tuhanteen täydennettäessä luvun 320 pariksi tarjotaan 780: kymmenet täydennetään sataan, mutta sadatkin vielä kymmeneen.',
        words: 'Kysy sadasta ylöspäin: ”Montako kymmentä on yhdessä sadassa? Entä seitsemässä? Ja vielä nämä kolme.” Täydennyksessä: ”Mennään ensin seuraavaan sataan. Montako sataa siitä on tuhanteen?”',
        watch: 'Vertailussa on vastakkain 8 sataa ja 83 kymmentä. Näetkö, muuttaako oppilas ne samaan yksikköön vai valitseeko hän suuremman numeron? Haastavammalla arkilla kysytään, onko tuhat 99 kymmentä ja 10 ykköstä. On se, ja perusteluksi kelpaa piirros.',
      },
    },
    '3:represent-numbers-to-1000': {
      title: 'Lue, kirjoita ja näytä lukuja tuhanteen asti',
      objective: 'Oppilas lukee ja kirjoittaa luvun tuhanteen asti numeroin ja lukusanana, jakaa sen osiin ja löytää sen lukusuoralta.',
      routine: 'Yksi luku, neljä asua: ryhmä saa luvun 407 ja näyttää sen satalevyillä ja kuutioilla, kirjoittaa sen lukusanana, jakaa osiin ja kiinnittää pyykkipojalla narulle, jonka päissä ovat 0 ja 1 000. Vertailkaa naruja. Toisella tunnilla arvotaan kolme numerokorttia: kuka saa niistä suurimman ja kuka pienimmän kolminumeroisen luvun?',
      note: {
        mistake: 'Kahdeksansataakaksi kirjoitetaan 82 tai 8002, koska kymmeniä ei mainita. Osiin jakaessa oppilas kirjoittaa 407 = 4 + 0 + 7.',
        words: 'Pyydä lukemaan luku paikka kerrallaan: ”Kahdeksan sataa, montako kymmentä, montako ykköstä?” Lukusuoralla: ”Mikä luku on puolivälissä? Kummalla puolella nuoli on?”',
        watch: 'Lukusuoran pienet välit ovat perusarkilla viisikymmentä, eivät kymmenen. Laskeeko oppilas viivat nollasta alkaen vai käyttääkö hän merkittyä 500:aa? Pitkän lukusanan oikeinkirjoitusta ei tarvitse vaatia vielä kaikilta, mutta sana kirjoitetaan yhteen.',
      },
    },
    '3:mental-math-hundreds-tens': {
      title: 'Sadat ja kymmenet päässä',
      objective: 'Oppilas laskee päässään yhteen- ja vähennyslaskuja täysillä sadoilla ja kymmenillä ja kertoo, miten laski.',
      routine: 'Kirjoita taululle 370 ja heitä ilmoille muutoksia: ”plus kaksikymmentä”, ”miinus kaksisataa”. Oppilaat näyttävät käsimerkillä, muuttuvatko sadat vai kymmenet, ja vasta sitten sanotaan vastaus. Toisella tunnilla koko luokka ratkaisee laskun 480 + 230 omalla tavallaan. Kerätkää taululle kaikki erilaiset tavat ja antakaa niille keksijän nimi.',
      note: {
        mistake: '430 + 20 on oppilaasta 630, koska kaksi lisätään ensimmäiseen numeroon. Sadan ylityksessä 260 + 70 jää muotoon 2 130.',
        words: 'Anna luvuille nimet: ”Lisätäänkö kaksi sataa vai kaksi kymmentä?” Ylityksessä: ”Paljonko puuttuu kolmestasadasta? Paljonko seitsemästäkymmenestä jää sen jälkeen?”',
        watch: 'Haastavammalla arkilla Mikael siirtää kymmenen luvusta toiseen, jolloin 390 + 260 on 400 + 250. Pyydä oppilasta kertomaan, miksi summa ei muutu. Laskuun 820 − 390 on monta hyvää reittiä: kuuntele selitystä äläkä vaadi yhtä tapaa.',
      },
    },
    '2:round-to-ten': {
      title: 'Pyöristä lähimpään kymmeneen',
      objective: 'Oppilas pyöristää luvun lähimpään kymmeneen ja näyttää lukusuoralla, miksi.',
      routine: 'Teippaa lattiaan suora luvusta 340 lukuun 350 ja merkitse puoliväli. Oppilas saa lapun, esimerkiksi 347, asettuu paikalleen ja kävelee lähempään päähän. Mitä tekee 345? Sopikaa yhteinen sääntö: puolivälistä mennään ylöspäin. Toisella tunnilla kerätään lehdistä lukuja ja sanotaan ne pyöristettyinä: ”noin 350 katsojaa”.',
      note: {
        mistake: 'Oppilas pyöristää 53 lukuun 60, koska pyöristäminen kuulostaa kasvattamiselta. Luvusta 268 tulee 70 tai 300, kun muutetaan väärää numeroa.',
        words: 'Kysy naapureita: ”Minkä kahden kymmenen välissä 268 on? Kumpi on lähempänä?” Säännöstä: ”Mikä numero ratkaisee? Osoita sitä.”',
        watch: 'Ensimmäisellä arkilla ratkaisee ykkösnumero, toisella pisteen paikka lukusuoralla. Jos oppilas osaa säännön mutta ei löydä lukua suoralta, palatkaa lattialle. Luvut 45 ja 85 kertovat, muistetaanko sopimus puolivälistä.',
      },
    },
    '3:rounding': {
      title: 'Pyöristä lähimpään sataan',
      objective: 'Oppilas pyöristää kolminumeroisen luvun lähimpään sataan kymmenten numeron avulla.',
      routine: 'Kolme luokan kulmaa saa nimet 300, 400 ja 500. Sano luku, ja kaikki siirtyvät lähimpään kulmaan. Aloittakaa helposta, 312, ja lisätkää pulmia: 389, 449, 450. Perustele kaverille ennen kuin liikut. Toisella tunnilla pari arvioi, montako askelta on ruokalaan, laskee ne ja pyöristää tuloksen sekä kymmeneen että sataan.',
      note: {
        mistake: 'Oppilas katsoo ykkösiä: 348 pyöristyy hänestä 400:aan, koska kahdeksan on suuri. Toinen harha on ketju, jossa 449 pyöristetään ensin 450:een ja sitten viiteensataan.',
        words: 'Peitä ykköset sormella: ”Montako kymmentä tässä on? Onko se yli puolen sadan?” Ketjusta: ”Pyöristetään yhdellä hypyllä alkuperäisestä luvusta.”',
        watch: 'Alle sadan luvut ovat vaikeimmat: lukusuoralla piste voi olla lähempänä nollaa. Haastavammalla arkilla 945 ja 949 jäävät yhdeksäänsataan, koska neljä kymmentä ei riitä. Kysy, milloin arjessa riittää lähin sata ja milloin tarvitaan tarkka luku.',
      },
    },
    // ---------- 2. Yhteenlasku allekkain ----------
    '2:column-method': {
      title: 'Allekkain ilman muistinumeroa',
      objective: 'Oppilas kirjoittaa kaksi lukua oikein allekkain ja laskee ne yhteen ykkösistä alkaen.',
      routine: 'Rakentakaa pulpetille paperista kolme saraketta: sadat, kymmenet, ykköset. Toinen parista rakentaa välineillä luvun 251, toinen luvun 426, ja sarakkeet yhdistetään yksi kerrallaan. Jokaisen sarakkeen jälkeen sama kirjataan ruutuvihkoon, yksi numero ruutuun. Väline ja merkintä kulkevat rinnakkain koko ajan.',
      note: {
        mistake: 'Kun toisessa luvussa on vähemmän numeroita, luvut kirjoitetaan vasemmasta reunasta alkaen, ja ykköset osuvat kymmenten alle. Osa aloittaa sadoista, eikä se vielä kostaudu, koska kymmenylityksiä ei ole.',
        words: 'Osoita saraketta: ”Mitä näissä ruuduissa asuu, ykköset vai kymmenet?” Laskusuunnasta: ”Aloitetaan ykkösistä. Kohta näet, miksi siitä on hyötyä.”',
        watch: 'Sarakkeiden värit auttavat alussa, mutta vihkossa niitä ei ole. Tarkista, että oppilas osaa kopioida laskun ruutuihin niin, että paikat osuvat kohdalleen. Kokonaisuus lausutaan lopuksi: kuusisataaseitsemänkymmentäseitsemän, ei kuusi, seitsemän, seitsemän.',
      },
    },
    '3:column-regrouping': {
      title: 'Muistinumero',
      objective: 'Oppilas vaihtaa kymmenen ykköstä kymmeneksi ja merkitsee sen muistinumerolla.',
      routine: 'Leikkikää pankkia. Pöydällä on kymmensauvoja ja kuutioita, ja säännön mukaan yhdessä sarakkeessa saa olla enintään yhdeksän. Pari yhdistää luvut 47 ja 26, huomaa kolmetoista kuutiota ja vaihtaa kymmenen niistä sauvaan. Sauva siirretään seuraavaan sarakkeeseen, ja samaan paikkaan kirjoitetaan pieni ykkönen. Toisella tunnilla vaihdetaan myös kymmenen sauvaa sadaksi.',
      note: {
        mistake: 'Kolmetoista kirjoitetaan kokonaan ykkösten ruutuun, ja vastaus on 613. Tai muistinumero merkitään mutta unohdetaan laskea mukaan.',
        words: 'Pysäytä vaihdon kohdalla: ”Saako kolmetoista kuutiota jäädä tähän? Mitä teet kymmenelle niistä, ja minne se menee?”',
        watch: 'Perusarkin useimmissa laskuissa ylittyvät kymmenet eivätkä ykköset, joten vastaus on yli sata: 62 + 87 = 149. Merkitseekö oppilas muistinumeron vain silloin, kun sitä tarvitaan? Rutiinina kirjoitettu ykkönen kertoo, että vaihto ei ole vielä ymmärretty.',
      },
    },
    '3:column-regrouping#kolminumeroiset-luvut-allekkain': {
      title: 'Kolminumeroiset luvut allekkain',
      objective: 'Oppilas laskee yhteen kolminumeroisia lukuja allekkain ja käyttää muistinumeroa missä tahansa sarakkeessa.',
      routine: 'Kirjoita taululle kolme laskua, joita ei vielä lasketa: 273 + 254, 358 + 264, 317 + 268. Ryhmät ennustavat, missä sarakkeessa vaihdetaan ja montako kertaa. Sen jälkeen laskut lasketaan vihkoon ja ennusteet tarkistetaan. Jokainen keksii vielä laskun, jossa vaihdetaan tasan kaksi kertaa, ja antaa sen parille.',
      note: {
        mistake: 'Kahden vaihdon laskussa ensimmäinen muistinumero muistetaan ja toinen putoaa pois: 358 + 264 on oppilaasta 522. Joskus muistinumero kirjoitetaan väärän sarakkeen ylle.',
        words: 'Laita sormi sarakkeelle: ”Kaksitoista kymmentä. Paljonko siitä jää tähän ja mitä siirtyy satoihin?” Pyydä sanomaan sana muistinumero aina, kun se kirjoitetaan.',
        watch: 'Välillä sarakkeen summa on tasan kymmenen, ja silloin ruutuun tulee nolla: tuleeko se vai jääkö ruutu tyhjäksi? Ennuste ennen laskua säästää monta virhettä, joten jatka sen kysymistä myös arkin äärellä.',
      },
    },
    '3:explain-written-addition': {
      title: 'Selitä vaiheet ja etsi virhe',
      objective: 'Oppilas selittää suullisesti ja kirjallisesti, miten allekkain lasketaan, ja löytää virheen toisen laskusta.',
      routine: 'Opettaja laskee taululla väärin, ja luokka on tarkastajana: kädet ylös heti, kun jokin menee pieleen. Tehkää eri virheitä, unohtunut muistinumero, vino sarake ja huolimaton ykkösten lasku. Sitten parit ohjaavat toisiaan selät vastakkain: toinen sanelee vaiheet, toinen kirjoittaa vain sen, mitä kuulee. Verratkaa, tuliko oikea vastaus.',
      note: {
        mistake: 'Oppilas toteaa, että lasku on väärin, mutta ei löydä syytä vaan laskee kaiken uudestaan. Selitykseksi tulee ”se unohti jotain”.',
        words: 'Rajaa etsintää: ”Mikä sarake on kunnossa? Entä seuraava?” Kirjoittamiseen: ”Aloita sanoilla ensin, sitten ja lopuksi.”',
        watch: 'Toisen tekemä virhe on turvallinen paikka oppia: puhukaa laskusta, ei laskijasta. Laskussa 444 + 33 luvut ovat vinossa, ja muistinumeron etsiminen vie harhaan. Haastavammalla arkilla oppilas kirjoittaa oman ohjeen: riittääkö se kaverille, joka ei ole osannut laskea allekkain?',
      },
    },
    '3:estimate-by-rounding': {
      title: 'Arvioi summa pyöristämällä',
      objective: 'Oppilas arvioi summan pyöristämällä yhteenlaskettavat ja päättelee arvion avulla, onko tarkka vastaus järkevä.',
      routine: 'Näytä lasku kolmen sekunnin ajan: 47 + 32. Kukaan ei ehdi laskea tarkasti, joten kaikki kirjoittavat arvion minitaululle. Miten sinä pyöristit? Laske vasta sitten tarkka vastaus ja verratkaa. Näytä lopuksi kolme valmista vastausta, joista yksi on mahdoton, 374 + 218 = 1 092. Arvio paljastaa sen ilman laskemista.',
      note: {
        mistake: 'Oppilas laskee ensin tarkan summan ja pyöristää sen, tai hän pyöristää vain toisen luvun. Arvio tuntuu hänestä väärältä vastaukselta.',
        words: 'Kerro, mihin arviota tarvitaan: ”Haluamme tietää nopeasti, onko vastaus lähempänä kahdeksaakymmentä vai kahdeksaasataa.” Pyydä sanomaan ”noin”.',
        watch: 'Helpomman arkin laskussa 35 + 45 molemmat pyöristetään ylöspäin ja arvio on 90, vaikka tarkka summa on 80. Keskustelkaa siitä: arvio on hyvä, kun tiedetään, kumpaan suuntaan se erehtyy. Jatkossa oppilas voi arvioida jokaisen allekkain laskettavan laskun ennen kynään tarttumista.',
      },
    },
    // ---------- 3. Vähennyslasku allekkain ----------
    '2:column-method#allekkain-ilman-lainaamista': {
      title: 'Allekkain ilman lainaamista',
      objective: 'Oppilas vähentää allekkain sarake kerrallaan ja kirjoittaa suuremman luvun ylös.',
      routine: 'Rakenna parin kanssa vain ylempi luku, 57. Alempi luku kertoo, mitä otetaan pois: ensin neljä kuutiota, sitten kaksi sauvaa. Näin nähdään, että vähennyslaskussa pöydällä on yksi luku eikä kahta. Kirjatkaa vaihe kerrallaan vihkoon. Lopuksi lisätkää poistetut takaisin ja katsokaa, palaako 57.',
      note: {
        mistake: 'Edellisen jakson jälkeen sormi laskee yhteen, vaikka merkki on miinus. Kun ykkösistä jää nolla, oppilas jättää ruudun tyhjäksi: 41 − 11 on hänestä 3.',
        words: 'Aloita merkistä: ”Mitä miinus käskee tekemään näille kuutioille?” Nollasta: ”Yhtään ykköstä ei jäänyt. Miten merkitset sen?”',
        watch: 'Kymmenten kohdalle tuleva nolla jätetään luvun alusta pois: 19 − 14 on 5 eikä 05. Tämä tunti on lämmittely, joten jos sarakkeet ja suunta ovat hallussa, siirry pian lainaamiseen.',
      },
    },
    '3:column-regrouping#lainaaminen': {
      title: 'Lainaaminen',
      objective: 'Oppilas lainaa kymmenen, kun ylemmän luvun ykköset eivät riitä, ja merkitsee lainan laskuun.',
      routine: 'Pari rakentaa luvun 62 kuudesta sauvasta ja kahdesta kuutiosta. Tehtävä: anna minulle viisi kuutiota. Ei onnistu, ennen kuin yksi sauva on vaihdettu kymmeneen kuutioon. Tehkää vaihto käsin, laskekaa kuutiot, 12, ja ottakaa viisi pois. Vasta sitten näytetään merkintä: vedetään viiva kuuden yli ja kirjoitetaan kymmenen ykkösten yläpuolelle.',
      note: {
        mistake: 'Laskussa 62 − 15 kahdesta ei voi ottaa viittä, joten oppilas kääntää luvut ja laskee 5 − 2. Vastaus 53 näyttää hyvältä, eikä hän huomaa mitään. Toinen unohtaa, että lainatusta sarakkeesta puuttuu nyt yksi.',
        words: 'Kysy ylhäältä alas: ”Sinulla on kaksi. Voitko antaa viisi? Mistä saat lisää?” Lainan jälkeen: ”Montako kymmentä jäi?”',
        watch: 'Arkin jokaisessa laskussa pitää lainata. Kirjoita siksi taululle väliin lasku 78 − 25: lainaako oppilas silti, tottumuksesta? Helpomman arkin 60 − 15 alkaa nollasta, ja siihen kannattaa pysähtyä yhdessä.',
      },
    },
    '3:column-regrouping#lainaaminen-nollan-yli': {
      title: 'Lainaaminen nollan yli',
      objective: 'Oppilas lainaa sadoista, kun kymmenten paikalla on nolla, ja laskee vaiheittain loppuun.',
      routine: 'Näytelkää lasku 704 − 268. Kolme oppilasta on sadat, kymmenet ja ykköset. Ykkönen pyytää kymmentä lainaksi, mutta kymmenillä ei ole mitään antaa, joten pyyntö kulkee sadoille asti. Sata vaihdetaan kymmeneksi sauvaksi, ja niistä yksi jatkaa ykkösille. Toisella tunnilla kerrotaan sama tarina laskusta 400 − 152 kynän kanssa, vaihe kerrallaan.',
      note: {
        mistake: 'Oppilas hyppää nollan yli ja antaa ykkösille kymmenen suoraan sadoista. Kymmenten paikalle jää silloin nolla tai kymmenen, vaikka siellä pitäisi olla yhdeksän.',
        words: 'Seuraa rahaa: ”Sata vaihdettiin kymmeneksi kympiksi. Yksi niistä annettiin ykkösille. Montako kymppiä jäi?”',
        watch: 'Kaikissa laskuissa ei lainata yhtä monta kertaa: laskussa 704 − 261 yhden kerran, laskussa 704 − 268 kaksi kertaa. Pyydä oppilasta sanomaan ennen laskemista, kumpi on kyseessä. Laskuun 400 − 152 voi verrata toista tapaa: laske 399 − 151, niin ei tarvitse lainata lainkaan.',
      },
    },
    '3:check-results': {
      title: 'Tarkista vastakkaisella laskutoimituksella',
      objective: 'Oppilas tarkistaa vähennyslaskun yhteenlaskulla ja yhteenlaskun vähennyslaskulla ja selittää, miksi tarkistus toimii.',
      routine: 'Piirtäkää palkki, jossa koko on 640 ja osat 250 ja 390. Peittäkää yksi osa kerrallaan ja kirjoittakaa jokaisesta peitosta lasku: samoista kolmesta luvusta syntyy neljä laskua. Mikä niistä tarkistaa minkä? Sitten parit vaihtavat vihkoja ja tarkistavat toistensa eiliset laskut käyttämättä samaa laskua uudestaan.',
      note: {
        mistake: 'Tarkistus tehdään lisäämällä väärä luku: laskun 640 − 250 tarkistukseen kirjoitetaan 640 + 250. Tai vastaus todetaan oikeaksi, vaikka tarkistus antoi eri luvun.',
        words: 'Näytä palkista: ”Nämä ovat osat. Mitä niistä pitäisi tulla yhteen laskettuna?” Tuloksesta: ”Saitko takaisin luvun, josta lähdit?”',
        watch: 'Perusarkin toisessa tehtävässä jakolasku tarkistetaan kertolaskulla. Kertotaulut 6–9 opetellaan vasta seuraavaksi, joten tehkää nyt laskut 36 : 9 ja 15 : 3 yhdessä ja säästäkää muut jakolaskun jaksoon. Tarkistusarkin loppuosan voi jättää samalla tavalla odottamaan, samoin haastavamman arkin tehtävän 72 : 9.',
      },
    },
    '3:two-step-word-problems': {
      title: 'Kaksivaiheisia tehtäviä lukualueella 0–1 000',
      objective: 'Oppilas jakaa sanallisen tehtävän kahteen vaiheeseen, laskee ne järjestyksessä ja arvioi, onko vastaus mahdollinen.',
      routine: 'Kerro tarina kirjastosta, josta lainataan kirjoja kahtena päivänä, mutta jätä luvut pois. Mitä tapahtuu ensin, mitä sitten? Ryhmä piirtää tapahtumat kuvasarjaksi ja sopii laskumerkit. Vasta sen jälkeen annat luvut 534, 126 ja 151, ja kirjoja jää 257. Voiko kirjastoon jäädä enemmän kirjoja kuin alussa oli? Kysy näin joka vastauksesta.',
      note: {
        mistake: 'Oppilas pysähtyy ensimmäisen vaiheen vastaukseen. Osa poimii luvut tekstistä ja laskee kaiken yhteen, vaikka tarinassa viedään pois.',
        words: 'Palauta kysymykseen: ”Lue viimeinen lause. Vastaako tämä luku siihen?” Vaiheista: ”Mitä sait selville? Mitä et vielä tiedä?”',
        watch: 'Perusarkki näyttää vaiheet a ja b, haastavammalla ne pitää löytää itse. Laske rinnalla allekkain vihkoon, sillä luvut ovat jo isoja. Arkin autoon jäävät pallot voi laskea kahdella tavalla: vähentää kauppa kerrallaan tai laskea ensin, paljonko vietiin yhteensä.',
      },
    },
    // ---------- 4. Kertotaulut 6–9 ----------
    '3:times-tables#kuuden-kertotaulu': {
      title: 'Kuuden kertotaulu',
      objective: 'Oppilas laskee kuuden kertotaulun viiden kertotaulun avulla: viisi kertaa ja vielä yksi kerta lisää.',
      routine: 'Asetelkaa munakennon koloihin nappeja: joka kennossa kuusi. Yksi, kaksi, kolme kennoa: montako nappia? Sitten näytä kortit, joissa on viisi pistettä sinisellä ja yksi punaisella. Neljä tällaista korttia on 4 · 5 ja 4 lisää. Kirjoittakaa lasku kahdessa osassa taululle ja kokeilkaa samaa laskuun 7 · 6.',
      note: {
        mistake: 'Viitosen kikassa lisätään lopuksi aina kuusi eikä kertojaa: 4 · 6 on 20 + 6. Taulun puolivälissä oppilas luettelee edelleen kaikki luvut alusta asti.',
        words: 'Osoita korttien punaisia pisteitä: ”Montako korttia sinulla on? Montako yksittäistä pistettä niistä jää laskematta?” Muistuta, että 5 · 6 on jo tuttu.',
        watch: 'Toisen arkin rivit näyttävät kikan vaihe vaiheelta. Laskut 6 · 6, 7 · 6, 8 · 6 ja 9 · 6 ovat uusia: muut oppilas osaa jo muista kertotauluista, kun hän vaihtaa lukujen järjestyksen. Merkitse taulukkoon, mitkä niistä tulevat heti.',
      },
    },
    '3:times-tables#seitseman-kertotaulu': {
      title: 'Seitsemän kertotaulu',
      objective: 'Oppilas laskee seitsemän kertotaulun jakamalla seitsemän viiteen ja kahteen.',
      routine: 'Ottakaa seinäkalenteri: viikossa on seitsemän päivää, viisi koulupäivää ja kaksi vapaata. Montako päivää on kolmessa viikossa? Laskekaa ensin koulupäivät, sitten vapaat, ja yhdistäkää: 15 + 6. Jatkakaa kahdeksaan viikkoon. Parit piirtävät ruutupaperille suorakulmion 6 · 7 ja vetävät viivan viidennen sarakkeen jälkeen.',
      note: {
        mistake: 'Viitosen osa lasketaan oikein, mutta toinen osa on aina 2 eikä 6 · 2. Laskut 6 · 7 ja 7 · 8 menevät sekaisin: vastauksiksi tarjotaan 42, 48, 54 ja 56 vuorotellen.',
        words: 'Palaa viikkoihin: ”Montako viikonloppua on kuudessa viikossa? Montako vapaapäivää niissä on?” Osista: ”Kumpi on helpompi, 6 · 5 vai 6 · 2? Aloita siitä.”',
        watch: 'Kikka-arkilla näkyvät molemmat osat, tavallisella arkilla pelkkä lasku. Käyttääkö oppilas kikkaa siirtyessään arkilta toiselle? Neliöluku 7 · 7 = 49 jää usein ensimmäisenä mieleen, ja siitä pääsee naapureihin yhdellä seitsemällä.',
      },
    },
    '3:times-tables#kahdeksan-kertotaulu': {
      title: 'Kahdeksan kertotaulu',
      objective: 'Oppilas laskee kahdeksan kertotaulun tuplaamalla kolme kertaa tai neljän kertotaulun avulla.',
      routine: 'Taittakaa paperi: yksi taitos tekee kaksi osaa, toinen neljä, kolmas kahdeksan. Kirjoittakaa jokaiseen osaan luku 6 ja laskekaa taitos kerrallaan, 12, 24, 48. Kokeilkaa toisella luvulla. Sitten vierekkäin seisovat oppilaat muodostavat ketjun, jossa jokainen tuplaa edellisen sanoman luvun kolme kertaa.',
      note: {
        mistake: 'Tuplataan vain kaksi kertaa, jolloin saadaan neljän kertotaulu. Lukujonossa 8, 16, 24 kymmenylitys menee ohi, ja 48:n jälkeen tulee 54.',
        words: 'Pyydä laskemaan taitokset sormilla: ”Tupla, tuplan tupla, ja vielä kerran.” Jonosta: ”Lisää kymmenen ja ota kaksi pois.”',
        watch: 'Laskut 7 · 8 ja 8 · 7 ovat sama asia, ja 56 kannattaa oppia lauseena viisi, kuusi, seitsemän, kahdeksan. Jos tuplaaminen on vielä työlästä, harjoitelkaa hetki pelkkiä tuplia luvuista 12, 14, 24 ja 28 ennen arkkia.',
      },
    },
    '3:times-tables#yhdeksan-kertotaulu': {
      title: 'Yhdeksän kertotaulu',
      objective: 'Oppilas laskee yhdeksän kertotaulun kymmenen kertotaulusta vähentämällä ja tarkistaa tuloksen numeroiden summasta.',
      routine: 'Kymmenen sormea ylös. Lasku 4 · 9: taivuta neljäs sormi alas. Vasemmalla on kolme sormea, oikealla kuusi, eli 36. Miksi tämä toimii? Kirjoittakaa vastaukset allekkain ja tutkikaa numeroita: kymmenet kasvavat, ykköset pienenevät, ja summa on aina yhdeksän. Verratkaa sitten tapaan 4 · 10 − 4.',
      note: {
        mistake: 'Kymmenestä vähennetään aina yhdeksän: 4 · 9 on hänestä 40 − 9. Vastauksista 63 ja 36 jompikumpi kääntyy ympäri.',
        words: 'Puhu ryhmistä: ”Neljä ryhmää, joissa kaikissa on yksi liikaa. Montako otat pois?” Tarkistus: ”Laske numerot yhteen. Tuleeko yhdeksän?”',
        watch: 'Sormitemppu antaa vastauksen mutta ei selitä sitä. Hyväksy se apuna ja kysy silti, miksi 7 · 9 on vähän vähemmän kuin 70. Haastavammalla arkilla puuttuva luku voi olla kertoja, ja silloin sormista ei ole samaa iloa.',
      },
    },
    '3:commutative#kertotaulun-kikkoja': {
      title: 'Kertotaulun kikkoja',
      objective: 'Oppilas valitsee vaikeaan kertolaskuun sopivan kikan: kymmenestä pois, kahteen kertaan neljä tai puolet kymmenestä.',
      routine: 'Tehkää luokkaan kikkanäyttely. Jokainen ryhmä saa yhden kikan ja rakentaa siitä julisteen, jossa on piirros, esimerkki ja lasku, johon kikka sopii huonosti. Näyttelyä kierretään, ja jokainen kirjoittaa muistilappuun suosikkinsa. Toisella tunnilla arvotaan laskuja, ja pari sanoo ennen laskemista, millä kikalla aikoo ratkaista ne.',
      note: {
        mistake: 'Kikka valitaan mutta kesken jätetään: 9 · 8 = 9 · 4 · 2 pysähtyy lukuun 36. Yhdeksän kikassa vähennetään kerrottava eikä kertojaa: 8 · 9 on hänestä 80 − 9.',
        words: 'Vie loppuun: ”Laskit neljän kertaa. Tarvittiin kahdeksan. Paljonko puuttuu?” Valinnasta: ”Mikä luku näistä on lähellä kymmentä?”',
        watch: 'Muistuta, että lukujen paikkaa saa vaihtaa: 9 · 8 lasketaan yhtä hyvin kahdeksana yhdeksikkönä. Jokaisen ei tarvitse oppia kaikkia kikkoja. Tavoite on, että oppilaalla on yksi luotettava tapa jokaiseen laskuun, jota hän ei vielä muista. Helpommalla ja haastavammalla arkilla on sulkeita: kerro, että niiden sisällä oleva lasketaan ensin.',
      },
    },
    '3:times-tables#pilko-vaikea-lasku-ja-tayta-koko': {
      title: 'Pilko vaikea lasku ja täytä koko kertotaulu',
      objective: 'Oppilas jakaa vaikean kertolaskun kahteen helppoon ja täydentää koko kertotaulun.',
      routine: 'Jokainen leikkaa ruutupaperista suorakulmion 9 · 6 ja saa leikata sen kahdeksi osaksi mistä tahansa rivien välistä. Laskekaa molemmat osat ja yhdistäkää. Saivatko kaikki 54? Toisella tunnilla täytetään suurta kertotaulua: väritä ensin laskut, jotka osaat ulkoa, ja katsokaa, kuinka vähän tyhjiä ruutuja jää.',
      note: {
        mistake: 'Pilkotaan molemmat luvut yhtä aikaa, 9 · 6 on hänestä 5 · 5 + 4 · 1. Rivien määrä lasketaan viivan jälkeen väärin, ja osat eivät yhteensä anna yhdeksää riviä.',
        words: 'Laske rivit: ”Viivan yläpuolella on viisi riviä, alapuolella neljä. Paljonko jokaisessa rivissä on?” Tarkista: ”Tuleeko riveistä yhteensä yhdeksän?”',
        watch: 'Viiva saa olla missä vain, ja eri oppilaiden laskut näyttävät erilaisilta. Kaikki oikein pilkotut kelpaavat. Kertotaulua täyttäessä moni kulkee rivejä yhteen laskien: ohjaa hänet käyttämään sarakkeen puolelta jo valmista vastausta.',
      },
    },
    '3:muldiv-word-problems#kerro-vai-jaa-sanallisia-tehtavia': {
      title: 'Kerro vai jaa? Sanallisia tehtäviä',
      objective: 'Oppilas päättää tarinan perusteella, tarvitaanko kerto- vai jakolasku, ja perustelee valintansa piirroksella.',
      routine: 'Pilko luokka tarinapareiksi. Toinen saa kortin ”3 rasiaa, joka rasiassa 8 kynää”, toinen kortin ”24 omenaa, 3 joka pussiin”. Molemmat piirtävät tarinansa ja huomaavat, että luvut ovat samat. Mitä kummassakin tiedetään ja mitä kysytään? Toisella tunnilla parit vaihtavat arkin tarinoihin isommat luvut kuuden, seitsemän ja kahdeksan kertotauluista ja ratkaisevat toistensa tehtävät.',
      note: {
        mistake: 'Sana kaikki tai yhteensä laukaisee kertolaskun, vaikka koko määrä on jo annettu. Toinen jakaa aina suuremman luvun pienemmällä lukematta tarinaa.',
        words: 'Kysy kolme asiaa: ”Montako ryhmää? Montako joka ryhmässä? Montako kaikkiaan? Mikä näistä puuttuu?”',
        watch: 'Arkin luvut ovat pieniä, jotta huomio pysyy tarinassa. Haaste syntyy lukujen vaihtamisesta: kelpaako mikä tahansa luku, jos tavarat pitää jakaa tasan? Kuvat paperilla voi laskea, mutta pyydä silti lasku ja vastaus sanoin.',
      },
    },
  },
};
