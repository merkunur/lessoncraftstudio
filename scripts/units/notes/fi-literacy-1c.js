'use strict';
/** Opettajan muistiinpanot, äidinkieli ja kirjallisuus 1. luokka, jaksot 6–8 (Daily Teaching System, 2026-12-25). Suoraan suomeksi. */
module.exports = {
  loc: 'fi',
  points: {
    // ---------- 6. Tavut ja tavutus ----------
    '1:word-families-syllable-reading#tavutaulukko-lue-tavuja': {
      title: 'Tavutaulukko: luen tavuja ääneen',
      objective: 'Oppilas lukee kahden kirjaimen tavuja sujuvasti ja löytää taulukosta kuvan ensimmäisen tavun.',
      routine: 'Heijasta tai piirrä taulukko, jossa vasemmalla on k ja p, ylhäällä kahdeksan vokaalia. Luokka lukee rivin kuorossa, sitten takaperin, sitten robotin äänellä. Anna yhdelle osoitinkeppi: hän valitsee tavun, muut lukevat sen. Parit jatkavat omalla taulukollaan ja tekevät sen jälkeen arkin. Kaksi minuuttia taulukkoa joka aamu auttaa enemmän kuin yksi pitkä tunti.',
      note: {
        mistake: 'Oppilas luettelee rivin ulkoa rytmissä ka, ke, ki, eikä huomaa, jos sormi on eri tavun kohdalla. Tavut ky ja ku sekä kö ja ko vaihtuvat.',
        words: 'Hypi rivin sisällä: ”Entä tämä? Ja tämä?” Jos tavu ei synny heti, palauta mieleen keino: ”Pidä suu k:n asennossa ja ajattele jo vokaalia.”',
        watch: 'Tavujen nopeus on yksi varmimmista merkeistä siitä, miten lukeminen etenee. Kirjaa kerran viikossa, lukeeko oppilas rivin epäröimättä, vaihtelevasti vai kirjain kerrallaan. Aikaa ei oteta kellolla oppilaan nähden.',
      },
    },
    '1:word-families-syllable-reading#yhdista-tavut-sanaksi': {
      title: 'Yhdistän tavut sanaksi',
      objective: 'Oppilas lukee kaksi tavua peräkkäin, sanoo ne yhteen ja kirjoittaa sanan ilman tavuviivaa.',
      routine: 'Leikkaa tavukortit: kar, hu, tal, vi, sor ja mi. Jokainen saa yhden ja lähtee etsimään paria. Kun kaksi korttia muodostaa sanan, parit jäävät seisomaan vierekkäin ja lukevat sen luokalle. Vaihtakaa paikkoja: mitä syntyy, jos tavut ovat väärin päin? Arkilla ensin kirjoitetaan sana kahdesta tavusta, sitten etsitään luetulle sanalle kuva.',
      note: {
        mistake: 'Oppilas lukee ensimmäisen tavun, miettii toista niin kauan, että ensimmäinen unohtuu, ja aloittaa alusta. Kirjoittaessa väliin jää aukko tai plusmerkki.',
        words: 'Neuvo: ”Lue ensimmäinen tavu ja pidä se mielessä. Lue toinen. Nyt molemmat yhteen hengenvetoon.” Sitten: ”Onko se sana, jonka tunnet?”',
        watch: 'Oppilas voi lukea sanan oikein mutta ei ymmärrä sitä, jos sana on vieras: lisko tai toukka. Kerro sana ja kuva yhdessä. Kuka jo lukee sanan kerralla, siirtyy haastavampaan arkkiin.',
      },
    },
    '1:syllables-split': {
      title: 'Tavutan sanoja: taputa ja merkitse tavut',
      objective: 'Oppilas taputtaa sanan tavut ja merkitsee tavuviivan oikeaan kohtaan.',
      routine: 'Aloittakaa nimistä: jokainen taputtaa oman nimensä, ja muut toistavat. Pane sitten käsi leuan alle ja sanokaa sana hitaasti: leuka laskee joka tavulla. Näytä keino taululla: etsi konsonantti, jonka jäljessä on vokaali, ja vedä viiva sen eteen. Kis-sa, sam-mak-ko. Ensimmäisellä tunnilla merkitään tavut valmiisiin sanoihin, toisella kirjoitetaan sanat tavuviivoineen.',
      note: {
        mistake: 'Kaksoiskonsonantti jätetään kokonaan toiseen tavuun: ”ki-ssa”. Vokaalipari katkaistaan keskeltä: ”haa-la-ri” onnistuu, mutta ”le-i-pä” ei.',
        words: 'Sano: ”Tavuviiva kulkee aina yhden konsonantin edestä.” Kokeilkaa ääneen: ”Voiko tavu alkaa kahdella s:llä?”',
        watch: 'Taputus ja viiva ovat kaksi eri taitoa. Jos taputus on oikein mutta viiva väärin, pyydä kirjoittamaan tavut eri väreillä. Tavutus auttaa sekä lukemista että oikeinkirjoitusta, joten siihen palataan joka jaksossa.',
      },
    },
    '1:syllable-vowel': {
      title: 'Jokaisessa tavussa on vokaali',
      objective: 'Oppilas löytää jokaisesta tavusta vokaalin ja tarkistaa sen avulla tavutuksen.',
      routine: 'Anna kahdeksan oppilaan pitää vokaalikortteja. Muut ovat konsonantteja. Sano tavu, ja konsonantit hakevat vokaalin kaveriksi. Yrittäkää muodostaa tavu ilman vokaalia: s, k, r. Kukaan ei pysty laulamaan sitä! Ottakaa sen jälkeen arkki, jossa kaaret ovat valmiina, ja piirtäkää piste vokaalin kohdalle.',
      note: {
        mistake: 'Kaksi vokaalia samassa tavussa saa kaksi pistettä, ja lapsi luulee tavuja olevan kolme. Sanan tyttö y jää merkitsemättä.',
        words: 'Kysy: ”Mikä tässä tavussa soi?” Jos vokaaleja on kaksi: ”Ne asuvat samassa kaaressa, yksi piste riittää.”',
        watch: 'Kun oppilas myöhemmin jättää sanasta vokaalin pois, muistuta tästä tunnista: ”Lue tavu. Mikä siinä soi?” Vokaalirivi seinällä on edelleen tarpeen, eikä siihen katsominen ole huijaamista.',
      },
    },
    'K:read-decodable-text#minikirjat-tavuviivoin-ja-ilman': {
      title: 'Sama kirja tavuviivoin ja ilman',
      objective: 'Oppilas lukee kirjan ensin tavutettuna ja sitten saman tekstin ilman tavuviivoja.',
      routine: 'Hyvää yötä, Eevi! -kirjassa sanat on jaettu tavuviivoilla. Lue ja juttele -arkilla on sama teksti ilman niitä. Oppilas lukee ensin kirjan, sitten arkin ja vetää kevyesti kynällä kaaren vain sellaisen sanan alle, jossa jäi jumiin. Sanokaa lopuksi hyvää yötä kuulle, ovelle ja penaalille, niin kuin Eevi.',
      note: {
        mistake: 'Ilman viivoja oppilas arvaa sanan alusta: ”nukkuu”, kun kirjassa lukee nuku. Joku lukee edelleen ääneen tavutauot, vaikka viivoja ei enää ole.',
        words: 'Kysy lukijalta itseltään: ”Kummasta oli helpompi lukea?” Molemmat vastaukset ovat hyviä. Jumiin jääneelle: ”Piirrä kaari ensimmäisen tavun alle ja jatka.”',
        watch: 'Muut vaiheen 8 kirjat tällä tunnilla ovat Täysi syli ja Pöytä on tyhjä. Pane merkille, kenelle teksti ilman viivoja on jo yhtä helppo: hän ei tarvitse viivoja lyhyissä sanoissa. Muille ne jäävät vielä avuksi, eikä niitä oteta pois.',
      },
    },
    '1:syllables-split#puuttuva-tavu-ja-tavusekoitus': {
      title: 'Puuttuva tavu ja tavusekoitus',
      objective: 'Oppilas järjestää sekaisin olevat tavut sanaksi ja kirjoittaa sanasta puuttuvan tavun.',
      routine: 'Kolme oppilasta pitää tavukortteja väärässä järjestyksessä: ko, mak, sam. Luokka lukee, mitä siinä lukee, ja nauraa. Yksi oppilas siirtää kaverit oikeille paikoille, ja sana luetaan uudelleen. Seuraavaksi yksi kortti käännetään nurin: mikä tavu puuttuu? Arkeilla jatketaan samalla tavalla kuvan avulla.',
      note: {
        mistake: 'Tavut kirjoitetaan siinä järjestyksessä kuin ne on painettu, koska kuvaa ei katsota. Puuttuvasta tavusta kirjoitetaan vain ensimmäinen kirjain.',
        words: 'Pyydä: ”Sano kuvan sana ja taputa. Millä tavulla se alkaa?” Lopuksi: ”Peitä kuva ja lue, mitä kirjoitit.”',
        watch: 'Kolmitavuisissa sanoissa keskimmäinen tavu on vaikein kuulla. Jos se puuttuu useasta sanasta, harjoitelkaa sanoja hyppien: kolme hyppyä, ja keskimmäisellä huudetaan. Tavukortit voi myös leikata ja liimata.',
      },
    },
    '1:word-families-syllable-reading#umpitavut-tavu-paattyy-konsonanttiin': {
      title: 'Tavu päättyy konsonanttiin',
      objective: 'Oppilas lukee ja kirjoittaa kolmikirjaimisia tavuja, joiden lopussa on konsonantti.',
      routine: 'Rakenna oven kuva taululle. Tavu ka on auki oleva ovi: ääni karkaa ulos. Kun loppuun tulee s, ovi sulkeutuu: kas. Oppilaat sulkevat kädet kuin oven aina, kun tavu päättyy konsonanttiin. Lukekaa taulukon rivit ensin ovea leikkien, sitten ilman. Toisella tunnilla väritetään tavutaulukosta kuvien ensimmäiset tavut.',
      note: {
        mistake: 'Viimeinen konsonantti jää lukematta: ”ki”, kun taulukossa lukee kis. Osa vaihtaa kahden viimeisen kirjaimen paikkaa: ”kra” tavun kar sijasta.',
        words: 'Muistuta: ”Ovi on kiinni. Kuka seisoo oven edessä?” Lukiessa: ”Pysähdy viimeiseen kirjaimeen ja pidä siitä kiinni.”',
        watch: 'Umpitavut ovat kynnys, jolla moni hidastuu hetkeksi. Se kuuluu asiaan. Kun ne sujuvat, melkein kaikki suomen sanat ovat luettavissa. Anna tarvittaessa vain yksi rivi kerrallaan ja peitä muut.',
      },
    },
    '1:syllables-split#kaksi-vai-kolme-tavua': {
      title: 'Kaksi vai kolme tavua?',
      objective: 'Oppilas laskee sanan tavut ja kirjoittaa jokaisen tavun äänteet omiin laatikoihinsa.',
      routine: 'Merkitse kaksi luokan nurkkaa: kaksi tavua ja kolme tavua. Oppilas nostaa pussista kuvan, sanoo ja taputtaa sanan ja vie sen oikeaan nurkkaan. Tarkistakaa yhdessä taputtamalla. Arkilla on kaksi tehtävää: ensin tavujen äänteet laatikoihin kaarien alle, sitten sanat tavuviivoineen kahteen sarakkeeseen.',
      note: {
        mistake: 'Sanassa kello neljä äännettä riittää lapselle: hän kirjoittaa ”kelo” ja jättää yhden laatikon tyhjäksi. Pitkä sana arvataan kolmitavuiseksi, koska siinä on paljon kirjaimia.',
        words: 'Sano: ”Joka laatikko täyttyy, kun äänteitä on tarpeeksi. Mikä ääni kestää kaksi laatikkoa?” Laskemisesta: ”Käsi kertoo tavut, ei silmä.”',
        watch: 'Jokaisen kaaren alla on oma tavunsa, ja siitä näkee, mihin kaksoiskonsonantti jakautuu. Tavujen määrän voi tarkistaa myös vokaaleista. Kuka laskee varmasti, keksii itse sanoja, joissa on neljä tavua.',
      },
    },
    'K:read-picture-book#kuvalliset-minikirjat-taso-a': {
      title: 'Kuvallinen minikirja, taso A',
      objective: 'Oppilas lukee kuvallisen kirjan sanat sormella seuraten ja käyttää kuvaa apuna, kun sana on vieras.',
      routine: 'Tähän asti oppilaat ovat piirtäneet kuvat itse. Nyt kuvat ovat valmiina, joten nimetkää ne ensin yhdessä: silmä, suu ja lapsi. Lukekaa sitten Silmä, suu ja minä ja osoittakaa omia kasvoja aina, kun sana tulee. Lapsi pitää kirjaa peilin vieressä ja keksii vielä yhden sivun: Tämä on nenä.',
      note: {
        mistake: 'Kun kuva on vieressä, teksti jää lukematta. Lapsi sanoo ”silmä”, vaikka sivulla lukee kokonainen virke: Tämä on silmä.',
        words: 'Pyydä sormi mukaan: ”Montako sanaa sivulla on? Näytä jokainen.” Kun virke toistuu: ”Mikä sana vaihtui?”',
        watch: 'Samalla tasolla ovat myös Kuka on iso? ja Missä ruoka on? Sivuilla on toistuva virke, joka tuo sujuvuutta sille, jolle tavut ovat vielä työtä. Jo lukevalle kirja on nopea, ja hän voi kirjoittaa omaan kirjaansa uuden sivun.',
      },
    },
    '1:add-change-take-away-a-sound': {
      title: 'Vaihda yksi äänne: kala ja kana',
      objective: 'Oppilas vaihtaa, lisää tai poistaa yhden äänteen ja lukee syntyneen uuden sanan.',
      routine: 'Rakenna taululle sana kala isoilla kirjainkorteilla. Vaihda vain yksi kortti: kana. Taas yksi: sana. Oppilaat tulevat vuorollaan vaihtamaan yhden kortin, ja luokka lukee tuloksen. Hassusanat ovat sallittuja, mutta niistä sanotaan ”ei tarkoita mitään”. Kokeilkaa lopuksi raita: mitä jää, kun r lähtee pois?',
      note: {
        mistake: 'Oppilas vaihtaa kerralla kaksi kirjainta tai kirjoittaa uuden kirjaimen vanhan perään. Plus- ja miinusmerkki tuovat mieleen matematiikan eivätkä äänteen.',
        words: 'Sano: ”Kaikki muut pysyvät paikoillaan, vain yksi vaihtuu.” Merkeistä: ”Plus tarkoittaa, että äänne tuli lisää. Miinus: yksi lähti.”',
        watch: 'Se, joka pystyy tekemään vaihdon korvalla ilman kortteja, on äänteiden kanssa pitkällä. Muut saavat pitää kortteja kädessä koko tunnin. Haastavammalla arkilla syntyy sanaketju, josta tulee hyvä luokan yhteinen juliste.',
      },
    },
    // ---------- 7. Riimit, lorut ja arvoitukset ----------
    '1:rhyming': {
      title: 'Riimisanat: rimmaa ja kirjoita',
      objective: 'Oppilas kuulee, mitkä sanat loppuvat samalla tavalla, ja kirjoittaa riimisanan.',
      routine: 'Heitä pehmeä pallo ja sano sana: ”talo”. Kiinniottaja sanoo sanan, joka rimmaa: ”palo”, tai minkä tahansa hassusanan, joka loppuu samoin, ja heittää pallon takaisin. Kun riimejä ei enää tule, vaihdetaan sanaa. Arkeilla sanotaan ensin kuvien nimet ääneen, valitaan riimi ja kirjoitetaan se tai lajitellaan sanat isojen kuvien alle.',
      note: {
        mistake: 'Oppilas valitsee sanan, joka alkaa samalla äänteellä tai liittyy samaan asiaan. Kanan pariksi tulee muna, koska kana munii.',
        words: 'Peitä sanan alku: ”Kuuntele vain loppua: …alo. Missä muussa kuulet sen?” Riimi tarkistetaan korvalla, ei kuvasta.',
        watch: 'Sanat sovitaan yhdessä ennen työtä, sillä riimi riippuu siitä, millä nimellä kuvaa kutsutaan. Riimittely on vaikeaa, jos suomea on kuullut vasta vähän aikaa. Silloin auttaa, että kaikki kolme vaihtoehtoa sanotaan ääneen peräkkäin. Sanoissa sammakko, kalkkuna ja tulppaani on kaksoiskonsonantti, jota ei ole vielä opetettu: kirjoittakaa ne yhdessä taululta.',
      },
    },
    '1:rhyming#riimiketjut-ja-lorun-viimeinen-sana': {
      title: 'Riimiketjut ja lorun viimeinen sana',
      objective: 'Oppilas täydentää lorun sanalla, joka sekä rimmaa että sopii lorun ajatukseen.',
      routine: 'Lue kaksirivinen loru ja jätä viimeinen sana sanomatta. Oppilaat pidättävät hengitystä ja huutavat sen yhdessä. Tarjoa välillä sana, joka rimmaa mutta on järjetön: ”Taivaalla loistaa keltainen kuu, pihalla kasvaa korkea suu.” Miksi se ei käy? Sen jälkeen täydennetään lorut arkilta ja kerätään taululle pitkiä riimiketjuja.',
      note: {
        mistake: 'Riimi löytyy, mutta lause ei enää tarkoita mitään. Toinen tavallinen: sana sopii ajatukseen mutta ei rimmaa, esimerkiksi ”kenkä”, kun etsitään riimiä kukalle.',
        words: 'Kaksi kysymystä riittää: ”Loppuuko se samoin? Onko lorussa järkeä?” Molempiin pitää voida vastata kyllä.',
        watch: 'Loruissa on pitkiä ja uusia sanoja, kuten hammaslääkäri tai tepastelee. Lue rivit ääneen kaikille tai laita parit lukemaan vuororivit. Tehtävän ydin on viimeinen sana, ei se, jaksaako jokaisen rivin lukea yksin.',
      },
    },
    '1:rhyming#loruja-ja-pienia-runoja': {
      title: 'Loruja ja pieniä runoja',
      objective: 'Oppilas osaa pienen lorun ulkoa, taputtaa sen rytmin ja kertoo, mitä lorussa tapahtui.',
      routine: 'Sano loru sukasta ja kukasta rivi kerrallaan, ja luokka toistaa. Sanokaa se kuiskaten, karhun äänellä ja hiiren äänellä. Lisää liikkeet: etsi sukkaa, haista kukkaa, kastele, astele. Toisella tunnilla rytmi taputetaan reisiin ja pöytiin. Arkilla yhdistetään riimiparit ja piirretään vastaus kysymykseen, jonka luet ääneen.',
      note: {
        mistake: 'Taputetaan joka kirjaimella tai yksi taputus sanaa kohti, eikä rytmi löydy. Osa yhdistää kuvat sen mukaan, mitkä kuuluvat yhteen, ei sen mukaan, mitkä rimmaavat.',
        words: 'Anna rytmi keholla: ”Kävellään loru. Askel joka taputuksella.” Riimeistä: ”Sano molemmat sanat peräkkäin. Kuulitko saman lopun?”',
        watch: 'Loru opitaan parhaiten pieninä paloina monena päivänä: ruokajonossa, takkia pukiessa, ovella. Arka puhuja uskaltaa kuorossa. Kysy lapsilta, mitä loruja he osaavat muilla kielillä, ja opetelkaa yksi.',
      },
    },
    '1:counting-out-rhymes': {
      title: 'Entten tentten: lorut leikissä',
      objective: 'Oppilas sanoo laskuloruja ja osoittaa yhden leikkijän jokaista taputusta kohti.',
      routine: 'Ringissä kuusi oppilasta, yksi osoittaa. Sanokaa Entten tentten hitaasti, ja osoittaja siirtyy yhden leikkijän joka taputuksella. Se, johon loru päättyy, saa aloittaa seuraavan leikin. Kokeilkaa samaa lorua eri aloittajalla: kehen se nyt päättyy? Vasta sitten arkki, jossa lasketaan eläinrinkiä tähdestä nuolen suuntaan.',
      note: {
        mistake: 'Osoittaja kiihdyttää ja siirtyy joka tavulla. Arkilla tähden vieressä oleva eläin hypätään yli, ja laskeminen alkaa seuraavasta.',
        words: 'Sano: ”Sormi liikkuu vain silloin, kun taputan.” ja ”Tähti on ensimmäinen, ei nollas.”',
        watch: 'Lorun sanoilla ei ole merkitystä, ja joka paikassa se sanotaan vähän eri tavalla. Kirjoita taululle muunnelmat, joita oppilaat tuovat kotoa ja mummolasta. Muistuta, että loru ratkaisee vuoron, eikä kenenkään tarvitse pudota pois leikistä.',
      },
    },
    '1:riddles': {
      title: 'Mikä se on? Arvoituksia',
      objective: 'Oppilas ratkaisee arvoituksen vihjeiden avulla ja keksii oman arvoituksen, jossa on kaksi vihjettä.',
      routine: 'Pane pussiin hammasharja, pallo ja käpy. Yksi oppilas tunnustelee esinettä ja antaa vihjeen: ”Sillä pestään.” Muut arvaavat vasta toisen vihjeen jälkeen. Kirjoita taululle kaikki, mitä ensimmäinen vihje voisi tarkoittaa, ja pyyhi pois ne, jotka eivät sovi toiseen. Toisella tunnilla jokainen tekee oman arvoituksensa ja esittää sen kolmelle.',
      note: {
        mistake: 'Vastaus huudetaan ensimmäisen vihjeen jälkeen. Omassa arvoituksessa vihjeeksi annetaan vastaus: ”Se on kello ja se tikittää.”',
        words: 'Jarruta: ”Mitä kaikkea se voisi vielä olla?” Omaan arvoitukseen: ”Mitä sillä tehdään? Missä se on? Älä sano nimeä.”',
        watch: 'Jos oppilas keksii toisen vastauksen, johon kaikki vihjeet sopivat, se on oikein. Tutkikaa vihjeet yhdessä. Lukemista harjoittelevalle lue arvoitus, niin hänkin pääsee päättelemään eikä juutu sanoihin.',
      },
    },
    '1:write-in-the-style-of': {
      title: 'Oma loru mallin mukaan',
      objective: 'Oppilas kirjoittaa mallin avulla oman lorun, jonka rivien loput rimmaavat.',
      routine: 'Lukekaa Hassu juttu puussa ja etsikää, mitkä sanat pysyvät samoina. Tehkää taululle luokan yhteinen loru: kuka on puussa, mitä on suussa, kuka on kuussa? Mitä hassumpi, sen parempi. Oppilaat valitsevat omat hahmonsa, kirjoittavat ja piirtävät. Toisella tunnilla lorut luetaan ääneen kaverille ja ripustetaan oravan puuhun.',
      note: {
        mistake: 'Oppilas alkaa kertoa pitkää tarinaa, ja riimit katoavat. Joku jumittuu, koska ”kissa ei oikeasti voi olla kuussa”.',
        words: 'Vakuuta: ”Lorussa kaikki on mahdollista.” Kirjoittamiseen: ”Sinun tarvitsee keksiä vain, kuka. Loppu on mallissa valmiina.”',
        watch: 'Ensimmäinen oma teksti on iso asia. Älä korjaa kirjoitusvirheitä lorun viereen, vaan pyydä kirjoittajaa lukemaan se sinulle. Piirretty sana käy myös. Pidemmälle ehtinyt valitsee riimit itse ja antaa lorulle nimen.',
      },
    },
    'K:read-picture-book#minikirja-joulu-tulee': {
      title: 'Joulun minikirja',
      objective: 'Oppilas lukee kirjan, jossa on kaksi virkettä sivulla, ja kertoo, mitä kirjassa odotetaan.',
      routine: 'Sytytä pöydälle paristokynttilä ja himmennä valot. Kirjoita taululle uusi sana joulua ja lukekaa se yhdessä. Nimetkää kuvat: kynttilä, pipari ja joulupukki. Lue Joulu tulee ensin itse, sitten oppilaat lukevat sivun kerrallaan parin kanssa. Lopuksi kukin kertoo jotakin, mitä hän odottaa: loma, lumi, mummo, vieraat tai pitkä uni.',
      note: {
        mistake: 'Kahden virkkeen välissä ei pysähdytä: ”ulkona on jo ilta kynttilä loistaa”. Sana kynttilä on pitkä ja muuttuu arvaukseksi ”kynä”.',
        words: 'Näytä piste: ”Piste on pieni tauko. Hengitä.” Pitkään sanaan: ”Lue se paloina: kynt-ti-lä.”',
        watch: 'Kaikissa perheissä ei vietetä joulua. Silloin oppilas voi valita kirjan Siilin talvi tai Ulos lumeen!, joissa luetaan talvesta. Kirja sopii annettavaksi mukaan lomalle, jotta lukeminen ei katkea kahdeksi viikoksi.',
      },
    },
    '1:recite-poem': {
      title: 'Opettelen runon ulkoa',
      objective: 'Oppilas opettelee neljän rivin runon, muistaa rivien lopputavut ja esittää runon valitsemallaan tavalla.',
      routine: 'Kirjoita runo Hiiren reppu taululle. Lukekaa se yhdessä, pyyhi yksi sana pois, ja lukekaa taas. Jatkakaa, kunnes taululla on tyhjää ja luokka osaa runon. Jokainen piirtää arkille neljä pientä kuvaa muistin avuksi. Toisella tunnilla esitetään: parille, ryhmälle, luokalle tai opettajalle. Kaveri saa kuiskata, jos sana unohtuu.',
      note: {
        mistake: 'Runo hoetaan niin nopeasti, ettei kukaan saa selvää. Kaksi viimeistä riviä vaihtavat paikkaa, koska molemmissa on repun tavaroita.',
        words: 'Ohjaa: ”Katso ensin yleisöä, sitten aloita.” Unohduksen hetkellä: ”Mikä kuva sinulla on seuraavana?”',
        watch: 'Esitystapa on lapsen oma valinta, eikä kukaan ole pakotettu koko luokan eteen. Harjoitelkaa muutama minuutti päivässä viikon ajan. Rivin lisääminen joka päivä alusta alkaen toimii paremmin kuin koko runo yhdellä kertaa.',
      },
    },
    // ---------- 8. Lyhyt ja pitkä äänne ----------
    '1:long-or-short-vowel': {
      title: 'Pitkä vai lyhyt vokaali?',
      objective: 'Oppilas kuulee, onko vokaali pitkä vai lyhyt, ja kirjoittaa pitkän vokaalin kahdella kirjaimella.',
      routine: 'Jokaisella on kuminauha tai pätkä hattukuminauhaa. Sano pata: kuminauha pysyy rentona. Sano muuri: kuminauha venyy ensimmäisellä tavulla. Vuorotelkaa, ja välillä yksi oppilas sanoo sanan. Kirjoita sanat taululle kahteen sarakkeeseen ja etsikää, mikä kirjoituksessa muuttuu. Arkilla viiva tarkoittaa pitkää ja piste lyhyttä.',
      note: {
        mistake: 'Oppilas kuulee pitkän vokaalin mutta kirjoittaa sen yhdellä kirjaimella: ”juna” on oikein, mutta juusto on ”justo”. Joku ajattelee, että pitkä sana tarkoittaa pitkää vokaalia.',
        words: 'Sano: ”Pitkä äänne, kaksi kirjainta.” Älä anna sääntöä muuten. Kun hän epäröi, pyydä sanomaan sana ja venyttämään: ”Venyykö se luonnostaan vai pakotatko sinä sitä?”',
        watch: 'Sanelun sanat ovat luumu, rima, piiri ja kala. Sano ne tavallisella äänellä, älä liioittele. Suomea vasta opettelevalle kesto voi olla uusi asia, sillä monessa kielessä pituus ei vaihda sanaa.',
      },
    },
    '1:digraphs': {
      title: 'Mikä pitkä vokaali kuuluu sanassa?',
      objective: 'Oppilas erottaa, mikä pitkä vokaali sanassa kuuluu, ja kirjoittaa sen puuttuvaan kohtaan.',
      routine: 'Kiinnitä seinille lappuja: aa, ii, uu ja ää. Sano sana, esimerkiksi sitruuna, siili, naama tai jäätelö. Oppilaat kävelevät oikean lapun luo ja venyttävät äännettä niin kauan, että kaikki ovat perillä. Arkilla ympyröidään ensin kuultu vokaali. Toisella arkilla sama vokaali kirjoitetaan kahdella kirjaimella sanaan.',
      note: {
        mistake: 'Aa ja ää vaihtuvat, etenkin kun sanassa on muitakin vokaaleja. Puuttuvaan kohtaan kirjoitetaan vain yksi kirjain.',
        words: 'Pyydä: ”Pysähdy siihen kohtaan, joka venyy. Jää siihen.” Sitten: ”Missä lapussa se on?”',
        watch: 'Kuvat ovat nyt vaikeampia ja sanat pidempiä, joten nimetkää ne yhdessä. Sanat voivat olla vieraita: meduusa, luuranko, valokuvaaja. Tässä tehtävässä harjoitellaan kuulemista, joten sanan saa kertoa oppilaalle heti.',
      },
    },
    '1:digraphs#missa-kohdassa-pitka-vokaali-kuuluu': {
      title: 'Missä kohdassa pitkä vokaali kuuluu?',
      objective: 'Oppilas lukee sanoja, joissa on pitkä vokaali, ja sanoo, onko se sanan alussa, keskellä vai lopussa.',
      routine: 'Vedä lattialle kolme narurengasta: alku, keskikohta, loppu. Sano aamu, ja oppilas hyppää ensimmäiseen renkaaseen. Sano juusto ja puu. Kun hyppy on tehty, luokka sanoo sanan yhdessä ja tarkistaa. Ensimmäisellä arkilla luetaan sanat ja yhdistetään ne kuviin; pitkä vokaali on merkitty. Toisella arkilla väritetään kohta, jossa se kuuluu.',
      note: {
        mistake: 'Alku ja keskikohta sekoittuvat sanassa saari: vokaali kuuluu heti alussa, mutta s on sitä ennen. Oppilas merkitsee silloin alun.',
        words: 'Tarkenna: ”Alku tarkoittaa, että sana alkaa vokaalilla. Onko sen edessä joku?”',
        watch: 'Kuvat luetaan vasemmalta oikealle nuolen suuntaan. Jos kohta on väärin mutta vokaali oikein, harjoittele hyppien lisää, älä arkilla. Kuka jo kirjoittaa pitkät vokaalit oikein, voi keksiä jokaiseen renkaaseen kaksi uutta sanaa.',
      },
    },
    '1:first-double-consonants': {
      title: 'Kukka, pallo ja kissa: kaksi samaa konsonanttia',
      objective: 'Oppilas kuulee, milloin konsonantti on pitkä, ja kirjoittaa sen kahdella kirjaimella.',
      routine: 'Kävelkää sanoja. Kana: kaksi askelta ilman pysähdystä. Kukka: askel, pysähdys, askel: kuk – ka. Tehkää samoin pallo, vaikka siinä ääni jatkuu pysähdyksen yli. Oppilaat keksivät sanoja ja näyttävät kävellen, onko niissä pysähdys. Toisella tunnilla valitaan arkilta oikein kirjoitettu sana ja kirjoitetaan se.',
      note: {
        mistake: 'Toinen konsonantti jää pois: ”kuka” ja ”mato”, kun piti olla kukka ja matto. Kun sääntö löytyy, sitä käytetään kaikkialle: ”pippo” ja ”pessä”.',
        words: 'Taputtakaa ja kysykää: ”Mihin tavuun ensimmäinen k jäi? Mistä toinen alkaa?” Vastaus: kuk-ka.',
        watch: 'Joskus väärä vaihtoehto on toinen oikea sana, ja silloin kuva ratkaisee. Käytä kävelyä jatkossakin: kun oppilas kysyy, tuleeko yksi vai kaksi, sano vain: ”Kävele se.” Näin hän oppii tarkistamaan itse.',
      },
    },
    '1:digraphs#viikon-kaksoiskonsonantti': {
      title: 'Viikon kaksoiskonsonantti: kk ja tt',
      objective: 'Oppilas kirjoittaa kaksoiskonsonantin ja tunnistaa kuvista sanat, joissa se kuuluu.',
      routine: 'Tehkää ovelle viikon sanaseinä otsikolla kk. Joka kerta, kun joku kuulee koulupäivän aikana sanan, jossa on kk, hän kirjoittaa tai piirtää sen seinälle: takki, lakki, keksikakku. Aloittakaa etsimällä luokasta viisi. Arkilla kirjoitetaan rivi ja ympyröidään kuvat, joiden nimessä pitkä k kuuluu. Seuraavalla viikolla vuorossa on tt.',
      note: {
        mistake: 'Ympyröidään kuvat, joissa on vain yksi k: koira ja kirkko näyttävät samanlaisilta, kun korva etsii mitä tahansa k:ta. Sanan kirkko keskellä niitä onkin kaksi.',
        words: 'Vertaa ääneen: ”Laki. Pysähtyikö ääni? Lakki. Entä nyt?” Pysähdys kuuluu selvemmin, kun kuiskaa.',
        watch: 'Kaksoiskonsonantit ovat suomen oikeinkirjoituksen vaikein asia pitkään, joten yksi tunti ei riitä. Vaihda sanaseinän otsikkoa viikoittain: pp, ll, ss, mm. Pane merkille, kuka alkaa huomata niitä itse lukiessaan.',
      },
    },
    'K:read-decodable-text#minikirjat-vaihe-9': {
      title: 'Minikirjat, vaihe 9: ll, mm, nn, rr ja ss',
      objective: 'Oppilas lukee kirjan, jossa on kaksoiskonsonantteja, ja päättelee, mitä tapahtui.',
      routine: 'Pane pöydälle viisi muovailtua pullaa. Kun oppilaat sulkevat silmänsä, yksi katoaa: kuka söi sen? Lukekaa Mummon pulla ja etsikää syyllinen tekstistä. Pysähtykää sanaan pulla ja taputtakaa: pul-la. Kirjoita taululle pula ja pulla: mikä muuttuu? Lopuksi oppilas piirtää viimeiselle sivulle kasvot, joista syyllisen tunnistaa.',
      note: {
        mistake: 'Kaksoiskonsonantti luetaan lyhyenä: ”puula” tai ”pula”. Vastaus kysymykseen, kuka söi, jää huomaamatta, koska se sanotaan vain vihjeellä: suu on täynnä.',
        words: 'Kysy: ”Kirjassa ei sanota suoraan, kuka söi. Mistä sen tietää?” Lukemisesta: ”Jää hetkeksi l:n päälle.”',
        watch: 'Muut kirjat ovat Kissa ja hissi ja Hassu kello. Vihjeestä päätteleminen on jo luetun ymmärtämistä. Jos teksti sujuu mutta vastaus ei löydy, lue sama sivu ääneen ja pyydä kuuntelemaan silmät kiinni.',
      },
    },
    '1:tuli-tuuli-tulli': {
      title: 'Tuli, tuuli ja tulli: kuuntele kestoa',
      objective: 'Oppilas erottaa sanaparit, joissa vain äänteen pituus muuttaa merkityksen, ja kirjoittaa oikean sanan.',
      routine: 'Kolme oppilasta esittää: yksi on tuli ja räiskyy, toinen tuuli ja puhaltaa, kolmas tulli ja pysäyttää auton. Sano sanat sekaisin, ja oikean pitää liikkua. Jatkakaa pareilla kylä ja kyllä, kasa ja kassa. Toisella tunnilla kuunnellaan vihje, valitaan sana ja kirjoitetaan se. Parit keksivät virkkeen, jossa molemmat sanat ovat mukana.',
      note: {
        mistake: 'Oppilas sanoo sanan oikein mutta kirjoittaa parin toisen sanan. Hän ei huomaa, että kirjoitus tarkoittaa nyt aivan muuta.',
        words: 'Lue hänen sanansa niin kuin se on kirjoitettu: ”Kissa nukkuu madolla? Hyi!” Huumori jää mieleen paremmin kuin sääntö.',
        watch: 'Tässä kohdassa näkyy, onko jakson asia ymmärretty: pituus ei ole koriste vaan vaihtaa sanan. Suomea opettelevalle tee pareista kuvakortit, joissa molemmat sanat ovat näkyvissä, ja pelatkaa niillä muistipeliä.',
      },
    },
    'K:read-decodable-text#minikirjat-vaihe-10': {
      title: 'Minikirjat, vaihe 10: kk, pp ja tt',
      objective: 'Oppilas lukee kirjan, jossa on kaksoiskonsonantit kk, pp ja tt, ja kertoo sen alusta loppuun.',
      routine: 'Lämmitelkää sanoilla kukka, takki, hattu, lakki ja tyttö: luokka lukee ja nostaa kädet pystyyn pysähdyksen kohdalla. Lukekaa Kissa ja pallo ensin yksin. Sitten kolme oppilasta esittää tekstin pehmopallolla: Emma potkii, kissa hyppää ja lopulta istuu. Muut lukevat ääneen samassa tahdissa kuin näyttelijät liikkuvat.',
      note: {
        mistake: 'Sana ”hyppää” kompastuttaa: siinä on kaksoiskonsonantti ja pitkä vokaali vierekkäin. Siitä tulee ”hypää” tai ”hyppä”.',
        words: 'Hajota ja kokoa: ”hyp – pää. Nyt yhteen.” Sitten tekemällä: ”Hyppää niin kuin luit.”',
        watch: 'Muut kirjat ovat Kuka söi kakun? ja Hattu lentää. Vaihe 10 on viimeinen, jossa kaikki sanat on tavutettu. Seuraavissa kirjoissa tavuviivat ovat enää pitkissä sanoissa. Kenelle se on liian aikaista, jatkaa vaiheiden 6–10 kirjoilla.',
      },
    },
    '1:letter-sound-intro#kaksi-vokaalia-samassa-tavussa-ai-oi': {
      title: 'Kaksi vokaalia samassa tavussa',
      objective: 'Oppilas lukee ja kirjoittaa tavuja, joissa kaksi eri vokaalia liukuu yhteen, kuten ai, uo ja yö.',
      routine: 'Kaksi oppilasta pitää isoja vokaalikortteja, a ja i. He seisovat kaukana toisistaan, ja luokka sanoo a … i. He astuvat lähemmäs ja lähemmäs, kunnes kuuluu ai. Vaihtakaa paikkoja: ia, ja sana paita muuttuu oudoksi. Kokeilkaa samoin uo, yö ja oi. Toisella tunnilla kirjoitetaan puuttuvat vokaaliparit ja lyhyt sanelu.',
      note: {
        mistake: 'Vokaalit vaihtavat paikkaa: ”miato”, ”touli”, ”seini”. Korva kuulee molemmat mutta ei sitä, kumpi tulee ensin.',
        words: 'Pyydä: ”Sano sana hitaasti ja pysähdy, kun suu lähtee liikkeelle. Mistä se lähti?” Kirjoitettu sana luetaan aina takaisin.',
        watch: 'Vokaaliparit tulivat vastaan jo kirjainten yhteydessä, nyt ne kerätään yhteen. Puu ja kuu eivät kuulu joukkoon: niissä sama vokaali on pitkä. Sanelun sanat ovat suo, laulu, tie ja syö.',
      },
    },
    '1:ng-and-nk': {
      title: 'Äng-äänne: kenkä ja kengät',
      objective: 'Oppilas kuulee äng-äänteen ja kirjoittaa sen kirjaimilla nk tai ng sen mukaan, onko asioita yksi vai monta.',
      routine: 'Nosta yksi kenkä: kenkä. Nosta kaksi: kengät. Mikä muuttui? Sanokaa sanat nenä kiinni puristettuna, niin äng-äänne tukkeutuu, ja kaikki huomaavat, missä se syntyy. Leikkikää: yksi sormi pystyssä oppilaat sanovat kaupunki, kymmenen sormea pystyssä kaupungit. Toisella tunnilla täydennetään arkin sanaparit ja kuunnellaan, kumpi sana sanottiin.',
      note: {
        mistake: 'Sana kirjoitetaan niin kuin se kuuluu: ”kenät” tai ”kennät”. Kun ng on opittu, sitä käytetään myös yhdestä: ”kengä”.',
        words: 'Muistuta: ”Yksi kenkä, siinä kuuluu k. Pari: kengät, k on poissa ja ääni soi pitkään.” Vaihda sanan kenkä tilalle tuttu sana: sänky, lanka.',
        watch: 'Äng-äänteellä ei ole omaa kirjainta, ja g tulee tässä vastaan ensi kerran kirjoitettuna. Kirjoittamaan opettelemiseen palataan toisella luokalla, joten tässä riittää, että pari kenkä ja kengät jää mieleen.',
      },
    },
  },
};
