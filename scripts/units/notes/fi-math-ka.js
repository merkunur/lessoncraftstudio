'use strict';
/** Opettajan muistiinpanot, matematiikka esiopetuksessa, jaksot 1–4 (Daily Teaching System, 2026-12-27). Suoraan suomeksi. */
module.exports = {
  loc: 'fi',
  points: {
    // ---------- 1. Missä ja minkä kokoinen? ----------
    'K:position-words': {
      title: 'Päällä, alla, vieressä',
      objective: 'Lapsi kertoo ja näyttää, missä jokin on: päällä, alla, vieressä, takana, ylhäällä, keskellä tai alhaalla.',
      routine: 'Aloittakaa pihalla penkin luona. Yksi nalle, yksi lapsi kerrallaan: ”Vie nalle penkin alle. Nyt viereen. Nyt taakse.” Muut sulkevat silmänsä, avaavat ja kertovat, minne nalle meni. Leikkikää sitten Kapteeni käskee koko keholla kiven ja puun ympärillä. Sisällä arkki tehdään pienryhmässä viidessä minuutissa: sinä luet paikan, lapsi ympyröi kuvan.',
      note: {
        mistake: 'Lapsi osoittaa oikeaan suuntaan mutta sanoo vain ”tuolla”. Sanat edessä ja takana vaihtavat paikkaa, kun puhuja itse siirtyy penkin toiselle puolelle.',
        words: 'Jatka lapsen tuolla-sana loppuun: ”Tuolla, siis penkin alla. Sano sinäkin: penkin alla.” Kysy myös toisin päin: ”Mikä on nallen yläpuolella?”',
        watch: 'Arkin laatikko on piirretty edestä, joten sanaa alla vastaa kuva laatikon alapuolella. Paikat on painettu kortteihin sanoina: lue jokainen ääneen. Toisella arkilla ympyröidään keskimmäisen rivin kaikki kuvat, ei vain yhtä.',
      },
    },
    'K:position-words#vasen-ja-oikea-sisalla-ja-ulkona': {
      title: 'Vasen ja oikea, sisällä ja ulkona',
      objective: 'Lapsi löytää oman vasemman ja oikean puolensa merkin avulla ja kertoo, onko jokin rajan sisällä vai ulkona.',
      routine: 'Solmi jokaisen vasempaan ranteeseen villalanka. Piirtäkää hiekkaan iso ympyrä ja musiikin loputtua: ”Vasen jalka sisään, oikea ulos!” Seuraava kierros keksitään lasten ohjeilla. Kun arkki tulee pöytään, laita sen vasempaan reunaan samanvärinen lanka kuin ranteessa: vasen puoli löytyy paperiltakin.',
      note: {
        mistake: 'Vastapäätä seisova lapsi nostaa oikean kätensä, kun näytät vasenta: hän peilaa sinua. Arkilla ympyröidään kuvia viivan kummaltakin puolelta, koska kysymys ehti unohtua.',
        words: 'Sano ”lankakäsi” ja heti perään ”vasen käsi”. Ennen ympyröimistä: ”Missä viiva on? Pane sormi viivan sille puolelle, missä lanka on.”',
        watch: 'Näytä itse selkä lapsiin päin, niin vasen on kaikilla samalla puolella. Harva kuusivuotias muistaa puolet ilman merkkiä, eikä tarvitsekaan. Lanka otetaan pois ennen kiipeilyä.',
      },
    },
    'K:compare-size-extremes': {
      title: 'Iso ja pieni, korkea ja matala',
      objective: 'Lapsi vertaa kolmen tai neljän esineen kokoa ja löytää suurimman, pienimmän, korkeimman ja matalimman.',
      routine: 'Lähettäkää pienryhmä hakemaan pihalta neljä kiveä. Mikä niistä on suurin? Entä jos tuon tämän vielä? Kilpailkaa sitten torneilla: jokainen pari rakentaa viidessä minuutissa oman, ja mattoa vasten katsotaan, kumpi on korkeampi. Kaatuminen kuuluu leikkiin. Arkin rivit ovat palautumista: yksi ympyrä joka riville.',
      note: {
        mistake: 'Iso tarkoittaa lapselle usein ”se, josta pidän”. Korkeaa ja isoa käytetään samasta asiasta, vaikka kapea torni voi olla korkea ja silti pieni.',
        words: '”Suurin näistä neljästä. Entä jos ottaisimme sen pois, mikä olisi sitten suurin?” Tornin luona: ”Korkea kasvaa ylöspäin.”',
        watch: 'Vertailtavat nousevat samalta alustalta, muuten torni pöydällä voittaa aina. Lapsia ei aseteta pituusjärjestykseen: oma pituus on arka asia. Palikoissa ja kivissä riittää vertailtavaa.',
      },
    },
    'K:compare-size-extremes#pitka-ja-lyhyt': {
      title: 'Pitkä ja lyhyt',
      objective: 'Lapsi vertaa pituuksia niin, että esineiden toiset päät ovat samalla viivalla, ja sanoo, kumpi on pidempi.',
      routine: 'Piilota pussiin nauhoja niin, että jokaisesta näkyy vain pää. Pari vetää kaksi: kumpi osui pidempään? Näytä silloin, miten päät asetetaan maton reunaan. Jatkakaa ulkona tikkujahdilla: ”Etsi tikku, joka on lyhyempi kuin kenkäsi.” Lopuksi arkki, jolla pisin haetaan ensin sormella vetäen alusta loppuun.',
      note: {
        mistake: 'Päät jäävät eri kohtiin, ja pidemmältä näyttää se, joka ulottuu kauemmas. Mutkalla oleva naru taas tuntuu lyhyeltä.',
        words: '”Lähtevätkö ne samalta viivalta, niin kuin juoksijat?” Anna kaksi sanaa yhdessä: ”Tämä on pidempi, siis tuo on lyhyempi.”',
        watch: 'Toisella arkilla ympyröidään kaikki isot kuvat ja jätetään pienet: kysymys on eri kuin äsken, joten tee ensimmäinen yhdessä. Metsän tikut jäävät metsään, eikä niiden kanssa juosta.',
      },
    },
    'K:order-by-size': {
      title: 'Pienimmästä suurimpaan',
      objective: 'Lapsi asettaa kolme ja sitten viisi esinettä järjestykseen pienimmästä suurimpaan ja sovittaa uuden väliin.',
      routine: 'Kertokaa kolmen karhun tarina ja etsikää kullekin oikea kulho. Sitten lattialle viisi vaahteranlehteä tai lusikkaa sekaisin. Kaksi lasta järjestää, yksi piilottaa yhden, ja muut sanovat, mistä kohdasta puuttuu. Vasta kun oikeat tavarat ovat jonossa, siirrytään kuviin. Pienin saa luvun 1.',
      note: {
        mistake: 'Suurin saa numeron 1, koska se tuntuu voittajalta. Viiden jonossa kolme keskimmäistä menee ristiin, vaikka päät ovat oikein.',
        words: '”Mikä on kaikkein pienin? Se menee alkuun. Mikä jäljellä olevista on nyt pienin?” Sama kysymys kantaa jonon loppuun asti.',
        watch: 'Kaikki eivät vielä kirjoita numeroita. Yhtä hyvin käy yksi, kaksi ja kolme pistettä, tai kuvat leikataan ja siirrellään. Kolmen kuvan arkki riittää monelle, viiden kuvan arkin voi tehdä parin kanssa.',
      },
    },
    'K:classify-count-kinds': {
      title: 'Lajittele ja laske',
      objective: 'Lapsi lajittelee joukon yhden ominaisuuden mukaan, laskee ryhmät ja kertoo, millä perusteella lajitteli.',
      routine: 'Levitä eteiseen lakana ja kerätkää sille kaikki kengät. Lapset päättävät, miten ne lajitellaan: tarrakengät ja saappaat, ulkokengät ja sisäkengät. Laskekaa ryhmät ja lajitelkaa sama kasa uudella säännöllä. Kun kengät ovat taas omilla paikoillaan, arkilla lasketaan yksi eläin kerrallaan ja laskettu kuva merkitään viivalla.',
      note: {
        mistake: 'Sääntö vaihtuu kesken: ensin väri, sitten koko. Arkilla kaikki eläimet lasketaan samaan syssyyn, tai kala tulee mukaan kahdesti.',
        words: '”Mitä samaa näissä on? Miksi tämä kuuluu tänne?” Laskiessa: ”Etsi ensin kaikki yhdenlaiset ja unohda muut.”',
        watch: 'Käytä kenkien sijasta käpyjä, kiviä ja lehtiä, jos vertailu toisten kengistä alkaa. Luku voi olla viivoja, pisteitä tai numero. Vaikeampi arkki on se, jolla on neljä lajia: jaa se kahdelle lapselle.',
      },
    },
    // ---------- 2. Lukumäärät 0–10 ----------
    'P:how-many-are-we': {
      title: 'Montako meitä on tänään?',
      objective: 'Lapsi laskee ryhmän lapset, kertoo, montako on poissa, ja näyttää määrän tavaroilla.',
      routine: 'Aamupiirin vartti joka aamu tällä viikolla. Jokainen tulija vie oman kivensä lautaselle. Piirissä yksi laskija kulkee ja koskettaa kevyesti jokaista olkapäätä, muut laskevat ääneen. Kivet, jotka jäivät koriin: montako on poissa? Vie luku keittiöön tai pöydän kattajille, niin sillä on tehtävä. Arkki sopii yhteen aamuun.',
      note: {
        mistake: 'Laskija unohtaa itsensä. Viimeinen lukusana ei vielä vastaa kysymykseen montako, vaan lapsi aloittaa laskemisen alusta, kun kysyt uudelleen.',
        words: '”Viimeinen luku kertoo kaikki. Montako meitä siis on?” Poissaolijoista: ”Montako kiveä odottaa korissa?”',
        watch: 'Poissaolon syytä ei kysytä koko piirin kuullen. Arkin tyhjä tyyny tarkoittaa poissa olevaa lasta. Jos teitä on enemmän kuin arkissa hahmoja, laskekaa yhden pöydän lapset.',
      },
    },
    'K:one-to-one': {
      title: 'Yksi jokaiselle',
      objective: 'Lapsi antaa jokaiselle yhden, liikuttaa yhtä asiaa jokaista lukusanaa kohti ja huomaa, riittävätkö ne.',
      routine: 'Kattakaa nalleille kahvit. Kuusi nallea, ja lapsen tehtävä on hakea hyllyltä juuri sen verran kuppeja: yksi matka, ei enempää. Riittikö? Jäikö yli? Seuraava pari kattaa lusikat, kolmas lautasliinat. Ruokailussa sama tehdään oikeasti omassa pöydässä. Arkilla jokainen hirvi saa viivalla oman melonin.',
      note: {
        mistake: 'Sormi ja suu kulkevat eri tahtia: kaksi kuppia yhdelle sanalle tai yksi kuppi kahdelle. Kuppeja haetaan sylillinen ja toivotaan, että ne riittävät.',
        words: '”Yksi sinulle, yksi sinulle. Kuka on vielä ilman?” Ennen hakumatkaa: ”Montako otat, ettei tarvitse palata?”',
        watch: 'Laskeminen ei ole ainoa tapa. Lapsi, joka ottaa nallen mukaan ja sovittaa kupin sille hyllyllä, on ajatellut hyvin. Arkin viivat vedetään yksi kerrallaan alas asti, muuten ne menevät ristiin.',
      },
    },
    'K:count-how-many': {
      title: 'Laske ja etsi luku',
      objective: 'Lapsi laskee enintään kymmenen esinettä koskettaen, sanoo määrän ja löytää sitä vastaavan luvun.',
      routine: 'Ripusta kymmenen lukukorttia pihan aitaan pyykkipojilla. Jokainen pari vetää pussillisen kiviä, laskee ne penkille riviin ja juoksee oikean luvun luo. Vaihtakaa pussia kolme kertaa. Sisällä yksi pienryhmä tekee arkin, muut jatkavat pusseilla lattialla. Arkilla laskettu kuva saa pienen pisteen, ettei se tule kahdesti.',
      note: {
        mistake: 'Kasassa olevat kivet lasketaan kahteen kertaan. Arkilla kuusi ja yhdeksän sekoittuvat, koska ne ovat samannäköiset ylösalaisin.',
        words: '”Siirrä laskettu tälle puolelle.” Sekaannukseen auttaa: ”Yhdeksän seisoo jalallaan ja pää on ylhäällä.”',
        watch: 'Kivet riviin, kun määrä menee yli viiden. Yhdistämisarkilla viivat risteävät, joten värikynä joka viivalle helpottaa. Joka laskee kymmeneen vaivatta, saa pussiin 12 kiveä ja kaverin, joka tarkistaa.',
      },
    },
    'K:move-and-count': {
      title: 'Liiku ja laske',
      objective: 'Lapsi tekee liikkeen niin monta kertaa kuin noppa näyttää ja lopettaa oikeaan lukuun.',
      routine: 'Ulos ison nopan kanssa. Heittäjä huutaa luvun, toinen lapsi keksii liikkeen, ja kaikki tekevät: neljä sammakkohyppyä, kaksi juoksua puun ympäri. Kolmannella kierroksella laskette ilman ääntä. Kirjoitusalusta kulkee mukana, ja paperiin merkitään heti liikkeen jälkeen. Kymmenen minuuttia riittää. Leikki toimii loppuvuoden siirtymissä.',
      note: {
        mistake: 'Laskeminen juoksee kehon edelle: suu ehtii kuuteen, kun hyppyjä on neljä. Toinen lapsi ei osaa lopettaa, koska vauhti on hauskempaa kuin luku.',
        words: '”Yksi hyppy, yksi luku. Pysähdy kuin patsas, kun luku on täynnä.” Hiljaisella kierroksella: ”Laske päässäsi, minä lasken jalkojasi.”',
        watch: 'Jokaisesta liikkeestä on myös istuen tehtävä muoto: taputus, nyökkäys, varpaiden nosto. Liukkaalla ei hypätä. Haastavammassa arkissa on kaksi noppaa, ja se sopii vasta keväällä.',
      },
    },
    'K:subitize': {
      title: 'Montako? Vilkaise nopeasti',
      objective: 'Lapsi näkee yhdellä silmäyksellä, montako pistettä tai esinettä on, ja kertoo, miten näki sen.',
      routine: 'Välähdysleikki: liinan alla on nappeja, liina nousee kahdeksi sekunniksi. Lapset näyttävät määrän sormilla, eivät huuda. Alkakaa kahdesta ja kolmesta, siirtykää nopan kuvioihin. Sitten jokainen tekee kaverille oman piilon. Kun ryhmä on lämmennyt, arkin ruudut paljastetaan yksi kerrallaan paperin alta.',
      note: {
        mistake: 'Lapsi arvaa saman luvun joka kerta tai laskee yksitellen niin kauan kuin liina antaa. Isoissa ryhmissä yksi vaihdetaan toiseen: kahdeksan sanotaan yhdeksäksi.',
        words: '”Miten näit sen? Näitkö kolme ja kolme?” Anna mallia: ”Minä näin ylhäällä neljä ja alhaalla kaksi.”',
        watch: 'Viittä suurempia määriä ei näe kukaan suoraan, vaan ryhminä: viisi ja vähän lisää. Yksitellen laskeminen on sallittu turva. Jos sormilla näyttäminen ei suju, luku osoitetaan nopasta.',
      },
    },
    'K:count-out-n': {
      title: 'Ota juuri niin monta',
      objective: 'Lapsi ottaa isosta kasasta pyydetyn määrän ja pysähtyy, kun määrä on täynnä.',
      routine: 'Leipomo aukeaa: tiskillä on kulhollinen käpyjä eli sämpylöitä. Asiakas näyttää lukukortin, leipuri laskee pussiin juuri sen verran ja asiakas tarkistaa laskemalla. Vaihtakaa osia viiden minuutin välein. Kymppiruudukkoon täytetään sitten sama tilaus ylärivistä alkaen. Lopuksi lyijykynä tai värikynä käteen ja arkin tilaukset.',
      note: {
        mistake: 'Leipuri unohtaa tilauksen ja laskee koko kulhon. Arkilla kaikki kahdeksan kuvaa väritetään, koska värittäminen on mukavaa.',
        words: '”Mitä asiakas tilasi? Sano se ääneen ennen kuin alat.” Kesken laskemisen: ”Montako sinulla on nyt? Montako vielä puuttuu?”',
        watch: 'Muista pitää lukukortti näkyvissä koko ajan. Kymppiruudukossa viisi on täysi rivi, ja siitä näkee nopeasti kahdeksan ja yhdeksän. Laita värittäjälle pieni rasti ensin niihin kuviin, jotka hän aikoo värittää.',
      },
    },
    'K:conservation': {
      title: 'Yhtä monta, vaikka ne siirretään',
      objective: 'Lapsi huomaa, että määrä pysyy samana, kun esineet levitetään tai siirretään, ja perustelee sen laskemalla tai parittamalla.',
      routine: 'Taikatemppu pienryhmässä: kuusi kastanjaa tai palikkaa tiiviissä rivissä. Lapset laskevat. Levitä rivi pitkäksi lasten nähden. ”Onko niitä nyt enemmän?” Anna väitellä rauhassa, sillä mielipiteitä on kaksi. Vasta sitten laskette uudelleen. Jokainen esittää tempun parilleen eri tavaroilla, ja sen jälkeen arkin kysymys tuntuu tutulta.',
      note: {
        mistake: 'Leveämmässä rivissä näyttää olevan enemmän. Moni pitää kiinni tästä vielä laskettuaan molemmat rivit kuudeksi.',
        words: '”Toinko lisää? Otinko pois?” Jos ei, niin ”mitä sitten tein?” Vastaus ”vain siirsit” on tuokion paras lause.',
        watch: 'Älä opettele oikeaa vastausta ulkoa. Ajatus kypsyy eri aikaan, ja temppu on yhtä hauska taas joulukuussa. Arkin sanat kyllä ja ei luetaan ääneen: sovi, että kyllä on vasemmalla ja ei oikealla.',
      },
    },
    'K:zero': {
      title: 'Nolla: ei yhtään',
      objective: 'Lapsi ymmärtää, että nolla kertoo, ettei jäljellä ole yhtään, ja tunnistaa numeron 0.',
      routine: 'Viisi pientä ankkaa -laulu sormilla tai leluilla, kunnes lammella ei ole yhtään. Hiljaisuus. ”Miten tämän voisi kirjoittaa?” Näytä numero 0. Sitten taikapussi: arvaa ravistamalla, onko pussissa jotain vai nolla. Lopuksi keksitte asioita, joita huoneessa on nolla: norsuja, helikoptereita, jäätelökioskeja. Arkin tyhjät lautaset löytyvät nyt helposti.',
      note: {
        mistake: 'Tyhjää ei pidetä vastauksena: ”Siinä ei ole mitään, en voi laskea.” Yksi tavara sanotaan nollaksi, koska se on vähän.',
        words: '”Montako norsua täällä on? Nolla norsua.” Erottele: ”Laskemme aina ykkösestä. Nolla on se, mitä jää, kun ei ole yhtään.”',
        watch: 'Esineitä laskettaessa ei aloiteta nollasta: ensimmäinen kivi on yksi. Kirjoitettava nolla lähtee ylhäältä ja kiertää vasemmalle. Jos ryhmässä puhutaan nollasta haukkumasanana, ota se heti puheeksi.',
      },
    },
    // ---------- 3. Enemmän, vähemmän, yhtä monta ----------
    'K:compare-groups': {
      title: 'Muodosta parit: kummassa on enemmän?',
      objective: 'Lapsi vertaa kahta ryhmää parittamalla ja kertoo, kummassa on enemmän, kummassa vähemmän vai onko niitä yhtä monta.',
      routine: 'Ryhmä puoliksi, puolet saa punaisen nauhan, puolet sinisen. Musiikin loppuessa jokainen etsii parin toisesta väristä. Jäikö joku ilman? Siirrä yksi lapsi toiselle puolelle ja kokeilkaa uudelleen. Istukaa sitten pöytään ja parittakaa palikoita ja nappeja riviin. Viiva kuvasta kuvaan on sama leikki paperilla.',
      note: {
        mistake: 'Pidemmälle ulottuva rivi voittaa, vaikka siinä on suurempia kuvia ja vähemmän. Yhtä monta -tilanteessa lapsi keksii silti voittajan.',
        words: '”Jäikö joku ilman paria? Siinä ryhmässä on enemmän.” Ja toisesta päästä: ”Missä siis vähemmän?”',
        watch: 'Ilman jäänyt on leikissä tärkein, sillä hän kertoo vastauksen: anna hänelle pillin puhallus. Jos lapsia on pariton määrä, aikuinen tulee mukaan joka toisella kierroksella. Tähti väritetään vain, kun jokainen kuva sai parin.',
      },
    },
    'K:compare-groups#enemman-vai-vahemman': {
      title: 'Enemmän vai vähemmän?',
      objective: 'Lapsi vertaa kahta ryhmää laskemalla tai katsomalla ja käyttää sanoja enemmän ja vähemmän oikein.',
      routine: 'Korttisota ilman numeroita: pari kääntää yhtä aikaa kortin, jossa on pisteitä. Lapsi, jolla on enemmän, saa molemmat. Kymmenen minuutin jälkeen sääntö kääntyy, ja vähemmän voittaa. Nauru kuuluu asiaan, kun käsi ehtii väärään pinoon. Kaksi arkkia kysyy samalla tavalla eri asian, joten tehkää ne eri päivinä.',
      note: {
        mistake: 'Vähemmän kuullaan sanana enemmän ja ympyröidään suurempi ryhmä. Kun ero on yksi, lapsi luottaa silmään eikä laske.',
        words: '”Haluatko enemmän vai vähemmän mansikoita? Entä hyttysiä?” Lyhyt pysähdys arkin alussa: ”Mitä tällä sivulla etsitään?”',
        watch: 'Kun toisessa ryhmässä on kymmenen ja toisessa yhdeksän, laskeminen on ainoa varma tapa. Sodan voi pelata myös yhdessä nallea vastaan, jos häviäminen harmittaa. Pakan pelikorteista poistetaan kuvat.',
      },
    },
    'K:compare-groups#yhta-monta-kuvia-ja-nimen-kirjaimia': {
      title: 'Yhtä monta: kuvia ja nimen kirjaimia',
      objective: 'Lapsi etsii kolmesta ryhmästä ne kaksi, joissa on yhtä monta, ja vertaa oman nimensä kirjainten määrää kaverin nimeen.',
      routine: 'Kirjoita jokaisen etunimi ruutupaperin suikaleelle, yksi kirjain ruutuun. Lapset leikkaavat ylimääräiset ruudut pois ja etsivät huoneesta kaverin, jonka nimi on yhtä pitkä. Asettakaa suikaleet lattialle allekkain: missä on eniten samoja? Kuvien arkki tehdään lämmittelyksi, nimiarkki suikale vieressä mallina.',
      note: {
        mistake: 'Nimi, joka kestää kauan sanoa, arvellaan pitkäksi kirjoittaakin. Arkilla kaksi samanväristä ryhmää yhdistetään, vaikka määrä on eri.',
        words: '”Yhtä monta. Ei haittaa, että toiset ovat veneitä ja toiset autoja.” Nimistä: ”Pane suikaleet päällekkäin. Riittävätkö ruudut?”',
        watch: 'Kaksoisnimessä sovitte yhdessä, lasketaanko molemmat osat. Yhdysmerkki ei ole kirjain. Lyhyt nimi ei häviä kenellekään. Kirjainten kirjoittaminen omin käsin on vapaata: osa liimaa leikatut kirjaimet ruutuihin.',
      },
    },
    'K:one-more-one-less': {
      title: 'Yksi lisää, yksi vähemmän',
      objective: 'Lapsi kertoo, montako on, kun yksi tulee lisää tai yksi lähtee, ilman että laskee kaikkia alusta.',
      routine: 'Bussileikki tuoleilla. Kuljettaja pysähtyy, ja yksi nousee kyytiin: ”Montako meitä on nyt?” Seuraavalla pysäkillä yksi jää pois. Sano määrä aina ennen kuin kukaan ehtii laskea. Pysäkkejä on enintään kymmenen, ja kuljettaja vaihtuu puolivälissä. Arkilla matkustajan paikka on tyhjä ruutu, johon piirretään yksi lisää.',
      note: {
        mistake: 'Jokaisella pysäkillä aloitetaan taas ykkösestä. Arkilla kirjoitetaan 1, koska siinä lukee ”1 lisää”, eikä sitä, montako niitä nyt on.',
        words: '”Meitä oli viisi, yksi tuli. Mikä luku tulee viiden jälkeen?” Lähtijän jälkeen: ”Mikä on yhtä pienempi?”',
        watch: 'Yksi lähtee on selvästi vaikeampi kuin yksi tulee, joten pitäkää bussissa aluksi enintään kuusi. Perusarkissa kaikki on yksi lisää. Yksi vähemmän tulee vain haastavampaan arkkiin, mutta bussissa molemmat.',
      },
    },
    'K:find-the-change': {
      title: 'Mikä muuttui? Ennen ja jälkeen',
      objective: 'Lapsi vertaa tilannetta ennen ja jälkeen, sanoo, tuliko lisää vai otettiinko pois, ja kertoo, montako.',
      routine: 'Kuka kävi kylässä? Pöydällä on neljä kirjaa, kaikki kääntyvät selin, yksi lapsi hiipii muuttamaan määrää. Kääntykää takaisin: tuliko lisää vai lähtikö? Montako? Etsivä saa olla seuraava hiipijä. Kahdeksan kierroksen jälkeen näytät arkin nuolen: vasemmalla on ennen, oikealla on jälkeen, ja välissä joku kävi.',
      note: {
        mistake: 'Vastaukseksi annetaan se, montako esineitä on nyt, eikä sitä, montako tuli tai lähti. Nuolen yli luetaan väärään suuntaan.',
        words: '”Oliko niitä ennen enemmän vai vähemmän? Montako siis kävi täällä?” Näytä sormilla ero, älä loppumäärää.',
        watch: 'Muutos on yksi, kaksi tai kolme, ei enempää. Lisäykset huomataan helpommin, joten anna pois ottamiselle oma kierros. Kertominen riittää, eikä miinusmerkkiä tarvita missään kohdassa.',
      },
    },
    'K:estimate': {
      title: 'Arvioi ensin, laske sitten',
      objective: 'Lapsi arvioi lukumäärän ennen laskemista, laskee sitten ja vertaa tulosta arvioonsa.',
      routine: 'Lasipurkkiin tulee kourallinen käpyjä. Jokainen saa tarralapun ja kiinnittää sen seinään: vähemmän kuin kymmenen vai enemmän? Kaada purkki lakanalle ja laskekaa kymppiruudukkoon. Uusi purkki, uusi arvio. Kolmannella kerralla arviot osuvat jo lähemmäs, ja siitä iloitaan. Arkin luvut 10 ja 25 kirjoitetaan taululle kuvien kanssa, ennen kuin kynä otetaan käteen.',
      note: {
        mistake: 'Arviota korjataan salaa laskemisen jälkeen, koska väärässä oleminen hävettää. Toinen lapsi heittää sata joka kerta.',
        words: '”Arvio ei ole väärä, se on ensimmäinen ajatus.” Laskun jälkeen: ”Oliko niitä enemmän vai vähemmän kuin luulit?”',
        watch: 'Anna katsoa vain hetki, sitten liina päälle, muuten arvio muuttuu laskemiseksi. Kirjoita arviot itse tarraan lapsen sanelun mukaan. Arkilla vaihtoehtoja on kaksi, ja vain toinen on lähellä. Lue luvut ääneen, myös lopetusarkin 15 ja 30: niitä ei tarvitse vielä osata.',
      },
    },
    // ---------- 4. Muodot ja rakentelu ----------
    'K:shape-naming': {
      title: 'Ympyrä, neliö, kolmio ja suorakulmio',
      objective: 'Lapsi tunnistaa ja nimeää ympyrän, neliön, kolmion ja suorakulmion myös vinossa ja erikokoisina.',
      routine: 'Teippaa lattiaan neljä suurta muotoa. Kävelkää reunoja pitkin: missä tulee kulma, missä ei tule yhtään? Hidas musiikki, ja sen loppuessa seisotaan siinä muodossa, jonka huudat. Pussista tunnustellaan pahvimuotoja silmät kiinni. Arkin kuvat ovat käännettyjä, joten kääntäkää ensin paperia yhdessä ja miettikää, muuttuiko nimi.',
      note: {
        mistake: 'Kärjellään seisova neliö saa nimen salmiakki. Kapea, vino kolmio ei kelpaa kolmioksi, koska se ei näytä talon katolta.',
        words: '”Laske kulmat. Kolme kulmaa, kolme suoraa sivua: kolmio, seisoipa se miten päin tahansa.” Neliöstä: ”Neljä yhtä pitkää sivua.”',
        watch: 'Neliö on oikeastaan suorakulmio, jonka sivut ovat yhtä pitkät. Jos lapsi sanoo niin, hän on oikeassa. Arkin nimet luetaan ääneen, sillä vaihtoehdot ovat sanoja. Väritysarkilla mukana ovat myös sydän ja tähti.',
      },
    },
    'K:scene-search': {
      title: 'Muotojahti: muodot ympärillämme',
      objective: 'Lapsi löytää huoneesta ja lähiympäristöstä esineitä, joissa on ympyrän tai suorakulmion muoto, ja nimeää muodon.',
      routine: 'Lähtekää jahtiin muotokehys kaulassa: pahvi, johon on leikattu ympyrän tai suorakulmion aukko. Kaivonkansi, ikkuna, liikennemerkki, postilaatikko. Joka parilla on yksi kamera tai kaksi sormea, joilla löytö kuvataan. Ripustakaa saalis kahteen rykelmään seinälle. Kylmänä päivänä sama kiertue kuljetaan käytävässä ja keittiön ovella. Arkki näyttää lisää esineitä, joiden muoto väritetään.',
      note: {
        mistake: 'Lapsi nimeää esineen eikä muotoa: ”Tämä on lautanen.” Pallo sanotaan ympyräksi, vaikka se pyörii joka suuntaan.',
        words: '”Mitä muotoa sen reuna on? Piirrä reuna sormella ilmaan.” Pallosta: ”Sitä voi pyörittää kädessä. Ympyrän voi piirtää paperille.”',
        watch: 'Kävelyllä kaikilla on heijastin tai heijastinliivi. Kadun yli kuljetaan parijonossa, ja aikuinen on ensimmäisenä ja viimeisenä. Kuvissa ei näy muita ihmisiä. Muotojahti-arkilla etsitään vain mallin muotoa, joten kuut ja soikiot jäävät rauhaan.',
      },
    },
    'K:count-sides': {
      title: 'Montako sivua kuviolla on?',
      objective: 'Lapsi laskee kuvion sivut kulkemalla reunaa pitkin ja lajittelee kuviot sivujen määrän mukaan.',
      routine: 'Rakentakaa muotoja jäätelötikuista: montako tikkua kolmioon tarvitaan, montako, jotta siihen mahtuu nalle? Seuraavaksi iso kuminauharengas, jonka sisällä neljä lasta venyttää kulmat. Yksi lähtee pois: mitä muotoa kuminauha on nyt? Arkin kuvioissa lähtöpaikka merkitään rastilla, ja siitä sormi kiertää reunan laskien.',
      note: {
        mistake: 'Kierros jatkuu lähtöpaikan ohi, ja ensimmäinen sivu lasketaan toiseen kertaan. Kulmat ja sivut menevät sekaisin.',
        words: '”Mistä lähdit? Lopeta, kun palaat kotiin.” Sivu on ”se suora, jota pitkin voit kävellä”, kulma on ”se, mistä käännyt”.',
        watch: 'Perusarkissa on kuvioita, joissa on seitsemän tai kahdeksan sivua. Nimiä viisikulmio ja kahdeksankulmio ei opetella: luku riittää. Helpommassa arkissa sivuja on vain kolme tai neljä.',
      },
    },
    'K:compose-shapes': {
      title: 'Tangram: kokoa kuvio paloista',
      objective: 'Lapsi kääntää ja siirtää paloja niin, että niistä syntyy annettu kuvio, ja keksii oman kuvion.',
      routine: 'Leikkaa jokaiselle parille tangramin seitsemän palaa pahvista valmiiksi. Ensin vapaata leikkiä: mitä kahdesta isosta kolmiosta tulee? Vene, talo, neliö? Antakaa kuvioille nimet ja valokuvatkaa ne. Toisella kerralla kootaan arkin kissa ja suorakulmio. Lopuksi muutamalle kiinnostuneelle arkki, jolla palojen rajat piirretään viivoin.',
      note: {
        mistake: 'Palaa siirretään mutta ei käännetä. Vinon neljäkkään kohdalla jumiudutaan, kun se pitäisi kääntää nurin päin.',
        words: '”Käännä sitä hitaasti kuin kellon viisaria. Nyt käännä se selälleen.” Kysy ennen auttamista: ”Mikä kohta kuviosta on jo valmis?”',
        watch: 'Seitsemän palaa on paljon: aloita kahdella tai kolmella. Rajaviivojen piirtäminen on kovempi tehtävä kuin otsikon sana helpot antaa ymmärtää. Palat pussiin ja pussiin nimi heti tuokion jälkeen.',
      },
    },
    '2:solids-in-real-life#pallo-kuutio-lierio-ja-kartio': {
      title: 'Pallo, kuutio, lieriö ja kartio',
      objective: 'Lapsi tunnistaa pallon, kuution, lieriön ja kartion oikeista esineistä ja kertoo, vieriikö vai liukuuko se.',
      routine: 'Rakenna laudasta mäki. Pallo, noppa, säilykepurkki ja juhlahattu odottavat vuoroaan. Ryhmä ennustaa peukalolla, vieriikö vai liukuuko, ja sitten lasketaan matkaan. Kartio yllättää kaikki, sillä se kääntyy kaarteeseen. Tuokaa lisää kokeiltavaa kierrätyskorista. Arkilla kappale yhdistetään esineeseen ja väritetään koodin mukaan, nimi sanotaan samalla ääneen.',
      note: {
        mistake: 'Kuutiota kutsutaan neliöksi ja lieriötä ympyräksi, koska lapsi katsoo vain yhtä puolta. Kyljellään makaava lieriö ei näytä enää samalta.',
        words: 'Sano nimen kanssa esine: ”lieriö kuin purkki, kartio kuin juhlahattu”. Kysy: ”Montako tasaista puolta löydät käsilläsi?”',
        watch: 'Sana lieriö on uusi melkein kaikille, joten purkki käy pitkään sen vierellä. Mäessä lasketaan yksi kerrallaan, ja laskupaikan edessä ei istuta. Haastavammassa arkissa osa kappaleista jää valkoiseksi.',
      },
    },
    'K:faces-of-solids': {
      title: 'Leimaa kappaleella: mikä muoto tulee?',
      objective: 'Lapsi ennustaa, millaisen jäljen kappaleen pohja jättää, ja tarkistaa sen painamalla.',
      routine: 'Sormiväriä lautaselle, iso paperi ja kori täynnä esineitä: noppa, purkki, pahviputki, puupalikoita. Ennen painallusta jokainen piirtää ilmaan, minkä jäljen odottaa. Sitten leimataan ja katsotaan. Kääntäkää sama palikka toiselle kyljelle: tuliko toinen muoto? Vesi ja rätit valmiiksi viereen. Arkin arvoitus ratkeaa seuraavana päivänä, kun kädet ovat puhtaat.',
      note: {
        mistake: 'Kappaleen nimi annetaan jäljen nimeksi. Pyramidin arvellaan painavan kolmion, koska siltä se sivulta näyttää.',
        words: '”Mikä kohta koskee paperiin? Vain se jättää jäljen.” Yllättyneelle: ”Mitä luulit? Mitä tuli?”',
        watch: 'Terävää ei painella, ja juhlahatun kärki osoittaa ylös. Lattia suojataan, ja hihat kääritään. Nyrkki, kanta ja sormenpää ovat hyviä leimasimia. Se, joka ei halua väriä sormiinsa, painaa esineellä.',
      },
    },
    'P:build-like-the-picture': {
      title: 'Talo palikoista: rakenna kuvan mukaan',
      objective: 'Lapsi rakentaa palikoista mallikuvan mukaisen rakennelman, laskee tarvitsemansa palikat ja kertoo, mitä on edessä, takana, alla ja päällä.',
      routine: 'Jokainen pari rakentaa viidellä palikalla talon liinan taakse. Toinen pari saa katsoa kymmenen sekuntia ja rakentaa samanlaisen. Verratkaa kiertämällä talon ympäri: näyttääkö se takaa samalta? Seuraavaksi kävelette ikkunan ääreen katsomaan oikeaa taloa: mikä on alimpana, mikä kannattaa kattoa? Arkin malli rakennetaan ensin, ja luku ympyröidään vasta valmiin rakennelman vierestä.',
      note: {
        mistake: 'Rakennetaan ylhäältä alas ja ihmetellään, miksi se ei pysy. Kuvasta lasketaan vain ne palikat, joiden päällä ei ole mitään.',
        words: '”Mikä palikka on alimpana? Aloita siitä.” Vertailuun: ”Katso minun talosta sinun taloosi. Mikä kohta on toisin?”',
        watch: 'Tarkista ennen tuokiota, löytyykö teiltä mallin palikat: neliö on kuutio ja pitkä suorakulmio pitkä palikka. Väri ei ole tärkeä, muoto on. Tornit rakennetaan lattialla ja kaadetaan vain omat.',
      },
    },
    'K:mirror-image': {
      title: 'Peilikuva',
      objective: 'Lapsi tunnistaa peilikuvan ja tekee sellaisen itse keholla ja paperia taittamalla.',
      routine: 'Peiliparit vastakkain: toinen liikkuu hitaasti, toinen on peili. Vaihto kahden minuutin päästä. Sitten taitetaan paperi, maaliläiskä toiselle puolelle, painetaan ja avataan. Mitä syntyi? Taskupeilin kanssa tutkitte, mikä kirjaimista näyttää peilissä samalta. Arkille viedään sama peili: aseta se katkoviivalle ja katso, kumpaan suuntaan nokka osoittaa.',
      note: {
        mistake: 'Valitaan täsmälleen sama kuva, sillä sama tuntuu oikealta. Myös ylösalaisin oleva kelpaa monelle.',
        words: '”Kumpaan suuntaan eläin katsoo? Peilissä se katsoo takaisin.” Jalat auttavat: ”Peilissäkin seistään jaloillaan.”',
        watch: 'Peiliparissa pienet liikkeet onnistuvat paremmin kuin hypyt. Katsekontaktia ei vaadita, kädet riittävät. Käytä muovista peiliä, sillä lasi rikkoutuu. Väri menee helposti hihaan, joten essut päälle. Lopetusarkin ilmapallossa ero näkyy vain kiillosta: tehkää se rivi yhdessä.',
      },
    },
  },
};
