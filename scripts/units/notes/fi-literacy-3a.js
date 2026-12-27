'use strict';
/** Opettajan muistiinpanot, äidinkieli ja kirjallisuus 3. luokka, jaksot 1–3 (Daily Teaching System, 2026-12-26). Suoraan suomeksi. */
module.exports = {
  loc: 'fi',
  points: {
    // ---------- 1. Luen kokonaisen kirjan ----------
    '3:choose-a-book': {
      title: 'Valitse sinulle sopiva kirja',
      objective: 'Oppilas päättelee kirjan nimestä ja takakannesta, millainen kirja on, ja perustelee valintansa kahdella syyllä.',
      routine: 'Kaada pöydälle parikymmentä kirjaa kirjaston laatikosta ja peitä muutaman kansi paperilla. Lue yhden takakansi ääneen: naurattiko, pelottiko, opettiko? Vasta sitten paperi pois. Sen jälkeen oppilaat kiertävät pöydän ja kokeilevat viiden sormen sääntöä yhdellä sivulla. Arkin kolme lasta hakevat kukin omanlaistaan kirjaa, ja neljäs kirja jää hyllyyn: kenelle se sopisi?',
      note: {
        mistake: 'Kirja valitaan paksuuden tai kaverin mukaan, ja se jää kesken sivulla kahdeksan. Takakannen loppukysymys luetaan ohi, vaikka juuri se kertoo, onko luvassa jännitystä vai tietoa.',
        words: 'Kysy hyllyn luona: ”Mikä lause takakannessa sai sinut ottamaan tämän?” Jos vastausta ei tule, luetaan ensimmäinen sivu yhdessä.',
        watch: 'Äänikirja, selkokirja ja sarjakuva ovat täysiä valintoja. Pane muistiin, kuka ei löydä mitään: hänelle etsitään kirja kahden kesken ennen viikonloppua. Jakson lopussa jokaisella pitää olla kesken kirja, jonka hän itse valitsi.',
      },
    },
    '3:find-a-book-in-the-library': {
      title: 'Löydä kirja kirjaston hyllystä',
      objective: 'Oppilas löytää kertomuksen kirjailijan sukunimen ja tietokirjan luokan numeron avulla.',
      routine: 'Tehkää luokasta kirjasto: jokainen kirjoittaa tarralapulle sukunimensä kolme ensimmäistä kirjainta, liimaa sen selkäänsä ja menee jonoon kuin kirja hyllyyn. Kuka on väärässä kohdassa? Kaksi samalla kirjaimella alkavaa ratkaisee järjestyksen toisella kirjaimella. Tietokirjat tulevat numerojonoon. Toisella tunnilla kävellään kirjastoon, ja pari hakee hyllystä yhden kertomuksen ja yhden tietokirjan.',
      note: {
        mistake: 'Kertomusta haetaan kirjan nimen tai kirjailijan etunimen mukaan. Tietokirjoissa 58.2 pannaan ennen lukua 58.14, koska kaksi on pienempi kuin neljätoista.',
        words: 'Numeroissa auttaa kysymys: ”Mikä on ensimmäinen numero pisteen jälkeen?” Nimissä: ”Mikä on sukunimi?”',
        watch: 'Å, Ä ja Ö ovat rivin viimeiset. Jos koululla ei ole kirjastoa, sama onnistuu kirjastoautossa tai verkkokirjaston haussa. Kirjastokortin hakemiseen tarvitaan huoltaja: lähetä lomake kotiin jo edellisellä viikolla.',
      },
    },
    '3:prepare-reading-aloud': {
      title: 'Lue sujuvasti ja eläytyen',
      objective: 'Oppilas merkitsee tekstiin tauot ja lukee sen parille kolme kertaa niin, että ääni muuttuu tarinan mukana.',
      routine: 'Sano ”Hyvää huomenta” kolmena ihmisenä: unisena, kiireisenä ja säikähtäneenä. Luokka arvaa. Sama virke, mikä vaihtui? Tänään tauot piirretään näkyviin: yksi viiva lyhyt, kaksi viivaa pitkä. Arkilla kaksi ihmistä istuu pysähtyneessä hississä, ja äänen pitää väristä, rätistä ja lopulta huutaa riemusta. Pari kuuntelee ja värittää ympyrän jokaisen lukukerran jälkeen.',
      note: {
        mistake: 'Nopeaa luullaan hyväksi: pisteiden yli mennään hengittämättä. Toinen lukee eläytyen vain repliikit ja kertojan osuudet tasaisella robottiäänellä.',
        words: 'Pyydä lukemaan virke uudestaan ja kysy: ”Kuka puhuu, ja mitä hänelle juuri tapahtui?”',
        watch: 'Kaksi paria yhtä aikaa samassa nurkassa on liikaa: lähetä osa käytävään ja naulakoille. Se, joka jännittää ääneen lukemista, lukee ensin yhdessä sinun kanssasi kuiskaten. Tauoista saa olla eri mieltä, kunhan ajatus ei katkea.',
      },
    },
    'K:read-picture-book#minikirjat-kolme-pulmaa': {
      title: 'Minikirjat: kolme pulmaa ja kolme ratkaisua',
      objective: 'Oppilas lukee kokonaisen minikirjan yksin ja kertoo parilleen sen pulman ja ratkaisun.',
      routine: 'Vedä repusta esiin laastaroitu nalle ja ihmettele: tämä ei ole minun reppuni! Mitä nyt pitäisi tehdä? Taitelkaa kirja Nalle väärässä repussa ja lukekaa se hiljaa. Sen jälkeen pari kertoo toisilleen vain kaksi asiaa: mikä meni pieleen, ja kuka keksi mitä. Kahdessa muussa kirjassa pappa on sumussa merellä ja mummin laatikossa on vieras avain.',
      note: {
        mistake: 'Kaikki tapahtumat luetellaan alusta loppuun, ja pulma hukkuu joukkoon. Joku sanoo pulmaksi sen, mikä häntä itseään harmitti.',
        words: 'Rajaa kerrontaa: ”Kerro kahdella virkkeellä. Toinen alkaa: Pulma oli…, toinen: Se ratkesi, kun…”',
        watch: 'Seuraa äänettäkin huulia: vielä kuiskaten lukeva on syksyllä aivan tavallinen näky. Jos kahdeksan sivua vie koko tunnin, kirjaa jatketaan huomenna eikä ketään hoputeta. Luetut kirjat jäävät luokan koriin lainattaviksi.',
      },
    },
    '3:story-evidence': {
      title: 'Vastaus tekstistä tai rivien välistä',
      objective: 'Oppilas vastaa kertomusta koskeviin kysymyksiin ja näyttää kohdan, josta vastaus löytyi tai jonka hän päätteli.',
      routine: 'Astu ovesta sisään, ravista takkia ja puhalla käsiisi. Et sano mitään. Mitä luokka tietää säästä, ja mistä? Kirjoita taululle kaksi virkettä: ”Ulkona oli kylmä.” ”Hän puhalsi sormiinsa.” Kumpi sanoo asian suoraan? Arkin leipurille käy vahinko, jota kertoja ei selitä heti. Ratkaisut alleviivataan tekstiin kahdella värillä: suorat vastaukset yhdellä, päätellyt toisella.',
      note: {
        mistake: 'Kysymykseen vastataan omasta kokemuksesta: äiti joi vettä, koska oli jano. Toinen etsii päättelykysymykseen valmista virkettä eikä löydä sitä.',
        words: '”Pane sormi siihen kohtaan, joka antoi vihjeen.” Tyhjän sormen päälle ei voi rakentaa vastausta, joten luetaan kappale vielä kerran.',
        watch: 'Eri päätelmä kelpaa, jos teksti tukee sitä. Helpommalla arkilla vihjeet ovat lähempänä kysymyksiä. Pidä luokassa hetki hiljaisuus jokaisen miksi-kysymyksen jälkeen: ensimmäinen viittaaja ei ole ainoa, joka ajattelee.',
      },
    },
    '3:characters-actions': {
      title: 'Miltä päähenkilöstä tuntuu?',
      objective: 'Oppilas nimeää päähenkilön tunteen alussa, keskellä ja lopussa ja lainaa tekstistä kohdan, joka paljastaa sen.',
      routine: 'Jaa pareille lapuilla tunnesanoja: ärtynyt, toiveikas, nolo, kyllästynyt, ylpeä. Pari esittää sanansa pelkillä hartioilla ja käsillä, ja muut arvaavat. Samalla tavalla kirjailija näyttää tunteen teoissa. Kun ikkuna särkyy ja tyttö piilottaa pallon, mitä hänen vatsassaan tapahtuu? Taululle piirretään kolmen pisteen viiva, joka laskee ja nousee kertomuksen mukana.',
      note: {
        mistake: 'Kaikki tunteet ovat iloisia tai surullisia. Kohdaksi kirjoitetaan koko kappale, vaikka riittäisi yksi virke.',
        words: 'Tarkenna: ”Surullinen vai pettynyt? Mitä hän olisi toivonut?” Sen jälkeen: ”Mikä sana tekstissä sen näyttää?”',
        watch: 'Oma tunne saa jäädä omaksi: kysytään, miltä Sannista tuntui, ei sitä, milloin itse valehtelit. Kaksi sanaa jää listasta yli, joten poissulkeminen auttaa. Sana ”helpottunut” kannattaa avata yhdessä ennen lukemista, sillä sitä kuulee harvoin.',
      },
    },
    '3:central-message': {
      title: 'Aihe ja teema: mitä tarina haluaa sanoa?',
      objective: 'Oppilas erottaa kertomuksen aiheen sen teemasta ja lainaa virkkeen, josta teema näkyy.',
      routine: 'Kerro lyhyesti sadusta Jänis ja kilpikonna. Mistä se kertoo? Kilpajuoksusta: se on aihe, ja sen näkisi kuvastakin. Mitä se haluaa sanoa? Siihen tarvitaan miettimistä. Oppilaat ehdottavat, ja kaikki ehdotukset kirjoitetaan. Arkin tyttö pitää esitelmän korpista, mutta onko korppi se, mitä tarinasta jää mieleen? Kolmesta teemasta etsitään se, jonka teksti todistaa.',
      note: {
        mistake: 'Teemaksi annetaan aihe: ”Se kertoo linnusta.” Tai opetukseksi keksitään yleinen neuvo, jota kertomuksessa ei ole: ole aina kiltti.',
        words: 'Vie ajatus eteenpäin: ”Mitä päähenkilö tietää lopussa, mitä hän ei tiennyt alussa?”',
        watch: 'Teeman voi sanoa monin sanoin, ja kahden oppilaan versiot voivat olla yhtä hyviä. Tehtävän viimeinen kohta pyytää esimerkkiä omasta tai muiden elämästä: ”muiden” on oikea vastaus sille, joka ei halua kertoa itsestään.',
      },
    },
    '3:story-discussion': {
      title: 'Kirjakeskustelu: mistä pidin, mitä jäin miettimään',
      objective: 'Oppilas kirjoittaa kertomuksesta kolme omaa ajatusta ja tuo niistä yhden mukaan keskusteluun.',
      routine: 'Neljä tuolia keskelle, muut ympärille. Luetaan ääneen Rummut seinän takana, ja jokainen kirjoittaa ajatuksensa ennen kuin kukaan sanoo mitään. Sitten neljä oppilasta keskustelee kolme minuuttia, ulkokehä kuuntelee ja merkitsee yhden asian, jonka haluaisi kysyä. Vaihto. Ulkokehällä huomataan pian, että hyvä keskustelu ei ole jono valmiita vastauksia.',
      note: {
        mistake: 'Jokainen lukee paperistaan ja istuu alas, eikä kukaan tartu toisen ajatukseen. ”Se oli kiva” riittää joillekin koko mielipiteeksi.',
        words: 'Jatkajalle: ”Olen samaa mieltä Emilin kanssa, ja lisäksi…” Kivalle kysymys: ”Mikä kohta siinä oli kiva?”',
        watch: 'Laske mielessäsi viiteen ennen kuin täytät hiljaisuuden. Naapurin melusta puhuttaessa pidetään kiinni tarinasta: oikeita naapureita ei nimetä. Haastavammalla arkilla kertomus on sama, mutta omille kysymyksille on enemmän tilaa.',
      },
    },
    '3:chapter-book-log': {
      title: 'Luen kokonaisen kirjan: lukupäiväkirja',
      objective: 'Oppilas lukee kirjansa loppuun, kirjoittaa luvuista kaksi virkettä kerrallaan ja jakaa ajatuksensa neljän hengen lukupiirissä.',
      routine: 'Lue pätkä luvusta Kirje ilman nimeä ja lopeta kesken. Kuka laittoi kirjeen naulakon taakse? Jaa neljän hengen ryhmille tehtävät: tiivistäjä, kysyjä, sananselittäjä ja ennustaja. Seuraavilla kerroilla roolit kiertävät ja lukupiiri puhuu jäsentensä omista kirjoista. Lukemista varten varataan sama vartti joka päivä, vaikka heti ruokailun jälkeen.',
      note: {
        mistake: 'Merkintä paisuu juonen selostukseksi, joka vie enemmän aikaa kuin lukeminen. Oma ajatus unohtuu, tai se on aina sama: tykkäsin.',
        words: 'Lyhennä: ”Yksi virke siitä, mitä tapahtui, yksi siitä, mitä sinä ajattelit.” Ennustajalta: ”Mihin arvauksesi perustuu?”',
        watch: 'Kirja saa vaihtua kerran, jos se on väärä. Sen jälkeen etsitään lyhyempi kirja, ei uutta lupausta. Kopioi päiväkirjan sivua valmiiksi pino. Lukemisen määrää ei kilpailuteta: jokainen kertoo kirjastaan, ei sivumäärästään.',
      },
    },
    // ---------- 2. Luen oppiakseni ----------
    '3:prior-knowledge': {
      title: 'Ennen lukemista: mitä jo tiedän?',
      objective: 'Oppilas kirjoittaa ennen lukemista, mitä tietää ja haluaa tietää, ja täydentää lukemisen jälkeen, mitä oppi.',
      routine: 'Nosta purkki, jossa on soraa ja pyöreitä kiviä. Mistä kivet ovat saaneet muotonsa? Kaikki arvaukset kelpaavat taululle, myös villit. Vasta sen jälkeen arkin teksti paljastetaan paperin alta. Harjusta moni tietää vain lenkkipolun. Lukemisen jälkeen palataan arvauksiin: mikä piti paikkansa, mikä muuttui, ja mihin kysymykseen teksti ei vastannut lainkaan?',
      note: {
        mistake: 'Tiedän-sarakkeeseen kirjoitetaan jälkikäteen se, mikä juuri luettiin. Joku jättää sen tyhjäksi, koska pelkää olevansa väärässä.',
        words: 'Rohkaise: ”Kirjoita eteen sana ehkä. Ehkä on hyvä alku.” Lopuksi: ”Minkä arvauksen vaihtaisit nyt?”',
        watch: 'Peitä teksti toden teolla, esimerkiksi kirjalla. Vastaamatta jäänyt kysymys on aarre: kirjoita se seinälle, ja palataan siihen tiedonhaun jaksossa keväällä. Jos lähellä on harju, käykää kävelemässä sen päällä.',
      },
    },
    '3:mark-key-words': {
      title: 'Lukiessa: alleviivaa avainsanat',
      objective: 'Oppilas valitsee kappaleesta kaksi tai kolme avainsanaa ja vastaa niiden avulla kysymykseen.',
      routine: 'Lähetä luokalle ”tekstiviesti”, jossa saa olla vain kolme sanaa: huomenna, metsään, saappaat. Ymmärsivätkö kaikki? Mitä sanoja jäi pois, eikä kukaan kaivannut niitä? Sama temppu tehdään kappaleelle keltaisista lehdistä. Jokainen alleviivaa ensin lyijykynällä, vertaa parin kanssa ja saa sitten pyyhkiä, kunnes jäljellä on enintään kolme.',
      note: {
        mistake: 'Koko kappale muuttuu keltaiseksi, koska kaikki tuntuu tärkeältä. Toinen valitsee pisimmät sanat.',
        words: 'Pyyhkimiskoe: ”Jos tämä sana katoaa, ymmärtääkö kukaan enää, mistä puhutaan?”',
        watch: 'Yliviivauskynä houkuttelee väritykseen, joten aloittakaa lyijykynällä. Parilla saa olla eri sanat, kun kumpikin osaa sanoa miksi. Tarkista tunnin lopuksi, onnistuuko vastaus pelkkien sanojen varassa, teksti ylösalaisin pulpetilla.',
      },
    },
    '3:main-idea-key-details': {
      title: 'Lukemisen jälkeen: mikä on kappaleen ydinasia?',
      objective: 'Oppilas löytää kappaleelle otsikon, joka sopii siihen kokonaan, ja erottaa siitä yksityiskohdan.',
      routine: 'Pane kattilaan kynä, kumi, viivain ja sakset. Mikä nimi sopii kanteen: Kynä vai Koulutarvikkeita? Kansi on ydinasia, tavarat ovat yksityiskohtia. Arkin kolme kappaletta ovat kolme kattilaa, ja kansia on neljä, joten yksi ei sovi mihinkään. Pari sanoo ääneen, mikä kappaleen virke ei mahtuisi väärän kannen alle.',
      note: {
        mistake: 'Otsikko valitaan kappaleen ensimmäisen sanan perusteella. Yksityiskohdaksi kirjoitetaan sama asia kuin otsikossa.',
        words: 'Kokeile yhdessä: ”Kertooko jokainen virke tästä? Lue kolmas virke ja tarkista.”',
        watch: 'Haastavammalla arkilla ydinasia kirjoitetaan itse, ja silloin virkkeet ovat jokaisella erilaisia. Lohen vaellus kiinnostaa: varaa kartta, josta Tornionjoki ja Tenojoki löytyvät. Kattilaa kannattaa säilyttää, sillä se palaa kappalejaossa.',
      },
    },
    '3:mind-map': {
      title: 'Miellekartta: kokoa, ryhmittele ja muista',
      objective: 'Oppilas kokoaa tekstin sanat miellekartan haaroihin ja kertoo aiheesta kartan avulla ilman tekstiä.',
      routine: 'Piirrä taululle ympyrä ja sen sisään KOULUPÄIVÄ. Luokka huutelee sanoja, sinä kirjoitat ne sikin sokin. Kamala sotku! Mitkä kuuluvat yhteen? Haarat syntyvät siitä: tunnit, välitunnit, ruoka. Nyt sama tekstistä, joka kertoo hirvestä. Lopuksi teksti käännetään nurin, ja pari kertoo hirvestä minuutin pelkkää karttaa seuraten.',
      note: {
        mistake: 'Haaroihin kopioidaan kokonaisia virkkeitä, eikä mitään mahdu. Sama sana ilmestyy kahteen haaraan.',
        words: 'Muistuta mitasta: ”Yksi tai kaksi sanaa oksaa kohti. Loput kerrot suullasi.”',
        watch: 'Kartta on hyvä, jos se auttaa muistamaan, ei silloin, kun se on kaunis. Haastavammalla arkilla oppilas tekee kartan harrastuksestaan: myös lukeminen, pihapelit ja pikkusiskon kanssa leikkiminen ovat harrastuksia. Säilyttäkää kartat, niitä tarvitaan tietotekstissä.',
      },
    },
    '3:context-clues': {
      title: 'Vieras sana: päättele merkitys tekstistä',
      objective: 'Oppilas päättelee vieraan sanan merkityksen ympäröivistä virkkeistä ja alleviivaa kohdan, joka auttoi.',
      routine: 'Lue: ”Matti veti jalkaansa hurpoot, sillä lattia oli jääkylmä.” Kukaan ei tunne sanaa, koska se on keksitty. Silti kaikki tietävät, mitä hurpoot ovat! Mistä? Sen jälkeen oikeisiin sanoihin: arkilla vieras sana on virkkeen keskellä ja apu sen vieressä. Toisella tunnilla jokainen keksii oman sanan ja kirjoittaa sille kaksi vihjevirkettä luokan arvattavaksi.',
      note: {
        mistake: 'Sana ohitetaan, tai selitykseksi otetaan jokin samalta kuulostava. Vihjettä etsitään vain ennen sanaa, vaikka se tulee usein vasta seuraavassa virkkeessä.',
        words: 'Ohjaa eteenpäin: ”Lue vielä yksi virke. Mitä se paljasti?”',
        watch: 'Luonto- ja lumisanat ovat kaupungin lapselle yhtä outoja kuin suomea opettelevalle, joten piirroksia tarvitaan kaikille. Kun päättely ei riitä, avataan sanakirja: sitä taitoa harjoitellaan huhtikuussa. Kerätkää löydöt purkkiin.',
      },
    },
    '3:events-cause-effect': {
      title: 'Syy ja seuraus tietotekstissä',
      objective: 'Oppilas erottaa syyn seurauksesta ja yhdistää ne sanoilla koska ja siksi.',
      routine: 'Rakenna pöydälle dominorivi ja työnnä ensimmäinen kumoon. Mikä oli syy, mikä seuraus? Voiko viimeinen kaataa ensimmäisen? Kirjoita sitten: ”Vene vuotaa. Kengät kastuvat.” Pari yhdistää virkkeet kahdella tavalla, kerran sanalla koska, kerran sanalla siksi. Lepakkoteksti luetaan syitä metsästäen: miksi se löytää hyttysen pimeässä?',
      note: {
        mistake: 'Syy ja seuraus vaihtavat paikkaa: ”Talvella ei ole hyönteisiä, koska lepakko nukkuu.” Siksi-virkkeestä unohtuu, että se alkaa isolla kirjaimella.',
        words: 'Kysy aikaa: ”Kumpi oli ensin?” Se on yleensä syy.',
        watch: 'Kaikki perättäiset asiat eivät ole syy ja seuraus: kello soi, ja sitten satoi. Sano pari tällaista väärää esimerkkiä, niin ero jää mieleen. Pilkku ennen koska-sanaa opetetaan kunnolla vasta tammikuussa, nyt riittää, että se nähdään.',
      },
    },
    'K:read-picture-book#minikirjat-miten-se-toimii': {
      title: 'Minikirjat: miten se toimii?',
      objective: 'Oppilas lukee tietokirjan, kirjoittaa siitä kolme avainsanaa ja selittää parille yhden syyn ja seurauksen.',
      routine: 'Sammuta valot ja vedä verhot kiinni. Yksi oppilas heiluttaa heijastinta ovella, ja sinä sytytät taskulampun. Kuka huomasi sen ensin? Kirjassa Tähti polven korkeudella kerrotaan, kenen keksintö se on ja mitä hän näki pimeällä tiellä. Lukemisen jälkeen pari selittää syyn ja seurauksen. Kaksi muuta kirjaa vie silmän sisään ja hissillä maan alle.',
      note: {
        mistake: 'Luetaan kuin tarinaa: loppuun päästään, mutta mikään tieto ei jää käteen. Avainsanoiksi otetaan kansikuvan sanat.',
        words: 'Pysäytä sivulla neljä: ”Kerro minulle yksi asia, jota et tiennyt aamulla.”',
        watch: 'Tarkistakaa samalla omat heijastimet: jokaiselle ulkotakkiin polven korkeudelle, ja reppuun toinen. Pidä luokassa muutama ylimääräinen. Lusikkakokeen (Kuva ylösalaisin) voi tehdä heti ruokalassa.',
      },
    },
    '3:superordinate-words': {
      title: 'Yläkäsite ja alakäsitteet',
      objective: 'Oppilas järjestää sanat laajasta tarkkaan ja nimeää ryhmälle yhteisen yläkäsitteen.',
      routine: 'Pelatkaa Mitä ajattelen? Saat vastata vain kyllä tai ei. Kannattaako ensin kysyä ”Onko se leikkuri?” vai ”Onko se kone?” Laaja sana säästää kysymyksiä. Kirjoita portaat taululle: laite, puhelin, kännykkä. Oppilaat nousevat ja laskeutuvat portaita omilla sanoillaan. Arkin riveillä kolme sanaa on sekaisin, ja numero yksi annetaan laajimmalle.',
      note: {
        mistake: 'Laajin ja tarkin menevät ristiin, koska tuttu sana tuntuu tärkeimmältä. Yläkäsitteeksi kirjoitetaan liittyvä paikka: metsä, vaikka ryhmässä on lintuja.',
        words: 'Kokeile: ”Jokainen kissa on eläin. Onko jokainen eläin kissa?” Vaihda sitten eläin ja kissa rivin sanoihin.',
        watch: 'Sama sana voi olla välissä: yhdelle ylä-, toiselle alakäsite. Se saa hämmentää hetken. Hyvä selitys alkaa yläkäsitteellä. Sanakirjan jaksossa palataan tähän.',
      },
    },
    '3:opinion-and-reasons': {
      title: 'Fakta vai mielipide?',
      objective: 'Oppilas erottaa faktan, jonka voi tarkistaa, mielipiteestä ja löytää sanan, joka paljastaa mielipiteen.',
      routine: 'Vedä lattiaan viiva. Toinen puoli on FAKTA, toinen MIELIPIDE. ”Luokassamme on 22 oppilasta.” ”Hernekeitto on herkkua.” Oppilaat hyppäävät puolelleen ja sanovat, miten faktan voisi tarkistaa. ”Norsu painaa kymmenen grammaa” on kiperä: se on väärin, mutta sen voi mitata. Arkilla joku toivoo pidempää välituntia. Mitkä virkkeistä ovat mittaamista, mitkä toivomista?',
      note: {
        mistake: 'Fakta on se, mistä olen samaa mieltä. Mielipide taas luullaan vääräksi tiedoksi.',
        words: 'Aina sama testi: ”Voisiko tämän punnita, laskea tai katsoa kirjasta?” Paljastussanoja ovat herkku, kamala, kannattaisi.',
        watch: 'Väärä väite näyttää faktalta, kunnes joku tarkistaa sen. Keväällä tarkistetaan verkon väitteitä, joten kerätkää nyt muutama epäilyttävä. Mielipiteistä ei äänestetä: tarkoitus on tunnistaa, ei voittaa.',
      },
    },
    // ---------- 3. Substantiivi ja adjektiivi ----------
    '1:word-classes': {
      title: 'Substantiivi, verbi vai adjektiivi: muista testit',
      objective: 'Oppilas testaa sanan kysymyksellä ja päättelee, onko se substantiivi, verbi vai adjektiivi.',
      routine: 'Kaikki pöydälle: reppu, harja, hernepussi. Ota yksi käteen: ”Mikä tämä on? Millainen se on? Mitä sillä tehdään?” Kolme kysymystä, kolme sanaluokkaa. Oppilas nostaa vuorollaan esineen, ja luokka antaa jokaisesta kolme sanaa: harja, piikikäs, lakaista. Sanat kirjoitetaan taululle kolmeen sarakkeeseen, joiden otsikoiksi jäävät pelkät kysymykset. Vasta arkilla ne saavat nimensä.',
      note: {
        mistake: '”Punainen” viedään substantiiveihin, koska värin voi nähdä. Laulua ja laulamista ei eroteta: laulu on asia, laulaa on tekemistä.',
        words: 'Testi menee näin: ”Voiko sen eteen panna sanan yksi tai monta? Voiko sanoa: minä …n?”',
        watch: 'Toisen luokan kertausta, joten älä viivy. Merkitse nimilistaan ne kaksi tai kolme, joilla lajittelu on vielä arvaamista: he istuvat jakson ajan lähelläsi.',
      },
    },
    '3:common-and-proper-nouns': {
      title: 'Yleisnimi vai erisnimi?',
      objective: 'Oppilas erottaa yleisnimen erisnimestä ja kirjoittaa vain erisnimen isolla alkukirjaimella.',
      routine: 'Tyhjennä taulu ja kirjoita keskelle sana koulu. Kuinka monta sellaista Suomessa on? Entä montako on juuri tämän nimistä? Kirjoita oman koulun nimi viereen. Sen jälkeen käydään lähiseutu läpi karttaa sormella seuraten: katu, puisto, lampi, lähin kaupunki. Jokaiselle yleisnimelle haetaan erisnimi omalta paikkakunnalta, ja oppilas kirjoittaa sen itse karttalapulle.',
      note: {
        mistake: 'Viikonpäivä, kieli ja kansalaisuus saavat ison kirjaimen: Tiistai, Espanja kielenä, Virolainen. Monessa muussa kielessä niin tehdäänkin, ja se on hyvä sanoa ääneen.',
        words: 'Maan ja kielen ero lauseena: ”Asun Virossa ja puhun viroa.” Sama sana, kaksi alkukirjainta.',
        watch: 'Nimiä kysytään paikoista ja lemmikeistä, ei perheenjäsenistä. Jos joku kertoo, että hänen kielessään kuukaudet alkavat isolla, kirjoittakaa esimerkki näkyviin: molemmat kielet ovat oikeassa.',
      },
    },
    '3:noun-four-forms': {
      title: 'Yksikkö ja monikko: kenen, minkä?',
      objective: 'Oppilas taivuttaa substantiivin yksikössä ja monikossa ja vastaa kysymykseen kenen tai minkä.',
      routine: 'Kävele luokassa ja koske tavaroihin: ”Kenen penaali? Kenen lasit?” Omistaja vastaa kokonaisella virkkeellä. Seuraavaksi kahden kädet ylös: ”Näiden oppilaiden kengät ovat eteisessä.” Mitä nimen loppuun tuli, kun omistajia olikin monta? Kootaan taululle neljä ruutua sanasta naapuri: naapuri, naapurit, naapurin, naapurien. Arkin taulukko on samanlainen, mutta sanat vaihtavat vartalonsa.',
      note: {
        mistake: 'Vartalo unohtuu: lammen sijasta lampin, sängyn sijasta sänkyn. Monikossa pysähdytään yksikköön: ”monien naapurin pihat”.',
        words: 'Anna korvalle kehys: ”Tuo on yhden … talo. Nuo ovat kaikkien … talot.”',
        watch: 'Naapurien ja naapureiden ovat kumpikin oikein. Suomea vasta opetteleva saa sanat ensin kuultuina ja vastaa ympyröimällä. Harvinaisia rinnakkaismuotoja ei kysellä.',
      },
    },
    '3:what-the-ending-tells': {
      title: 'Talossa, talosta, taloon: mitä pääte kertoo?',
      objective: 'Oppilas valitsee paikkaa ilmaisevan päätteen sen mukaan, missä ollaan, mistä tullaan ja mihin mennään.',
      routine: 'Ovelle, naulakolle, ikkunan luo: liikutaan komennoilla. ”Mene kaappiin!” ei onnistu, ”mene kaapille!” onnistuu. Mikä muuttui? Luokka komentaa sinua vuorollaan, ja tottelet päätettä kirjaimellisesti: jos joku sanoo ”istu pöytään”, kysyt, sopiiko niin sanoa, vaikka kukaan ei mahdu pöydän sisään. Kuusi muotoa sanasta kaappi asettuu taululle nuolien viereen.',
      note: {
        mistake: 'Sisällä ja päällä sekoittuvat: ”kirja on hyllyssä” ja ”kirja on hyllyllä” ovat eri paikkoja. Verbi unohtuu: ”tulen koulussa”.',
        words: '”Näytä sormella: oletko siellä, tulossa sieltä vai menossa sinne?” Vasta sen jälkeen pääte.',
        watch: 'Muuta kieltä kotona puhuva oppilas voi opettaa muille, miten ”kaapissa” hänen kielellään sanotaan, jos haluaa. Paikannimissä pääte on opeteltava: Helsingissä mutta Tampereella.',
      },
    },
    '3:adjective-suffixes-ig-lich': {
      title: 'Adjektiiveja johtimilla: sateinen, sateeton',
      objective: 'Oppilas johtaa substantiivista adjektiivin, joka kertoo, mitä jossakin on tai mitä siitä puuttuu.',
      routine: 'Avaa ikkuna ja kysy säästä. Ei saa sanoa ”siellä sataa”, vaan yhdellä sanalla: sateinen. Entä jos ei sada ollenkaan? Kaksi lappua, INEN ja TON/TÖN, nousee ilmaan sen mukaan, onko asiaa vai puuttuuko sitä: kupla, home, läksy, loppu. Home herättää riitaa: homeinen kyllä, mutta sanotaanko homeeton vai hometon?',
      note: {
        mistake: 'Johdin lisätään perusmuotoon: kotiton. Oikea vartalo löytyy, kun sanoo ensin ”kodin”: koditon.',
        words: 'Selitys toisinpäin: ”Pohjaton on kaivo, jolla ei ole pohjaa.” Oppilas jatkaa: ”Loputon on matka, jolla …”',
        watch: 'Oppilaat keksivät omia: karkiton lauantai, läksytön viikko. Hyväksy ne kaikki, sillä juuri niin kieli toimii. Homeeton on oikein. Kahta saman kannan muotoa ei aina ole; siksi taulukossa kaikki sarakkeet eivät täyty jokaisesta sanasta.',
      },
    },
    '2:word-classes': {
      title: 'Adjektiivi taipuu substantiivin mukana',
      objective: 'Oppilas panee adjektiivin samaan muotoon kuin sen substantiivin, jota se kuvaa.',
      routine: 'Kaksi oppilasta kävelee luokan poikki käsikynkkää. Toinen on pörröinen, toinen koira. Aina kun koira saa päätteen, myös pörröinen vaihtaa asua: ”pörröisellä koiralla”, ”pörröiset koirat”. Mitä tapahtuu, jos vain toinen vaihtaa? Sanokaa ääneen ”pörröinen koiralla” ja nauttikaa siitä, miten pahalta se kuulostaa. Sen jälkeen parit ottavat uudet sanat ja kävelevät taululta seinälle.',
      note: {
        mistake: 'Kirjoitettaessa adjektiivi jää perusmuotoon, vaikka puheessa se taipuisi oikein. Kahden konsonantin vaihtelu yllättää: ”paksu” ei muutu (paksun), ”tarkka” muuttuu: tarkan.',
        words: 'Lue pari ääneen ja jätä jälkimmäinen kesken: ”kipeällä pol…?” Korva täydentää loput.',
        watch: 'Kaikki eivät taivu: ”koko”, ”eri” ja ”viime” pysyvät samoina. Jos joku huomaa sen itse, hän on ansainnut aploditkin, mutta tehtäviin poikkeuksia ei oteta.',
      },
    },
    '3:comparing-adjectives-adverbs': {
      title: 'Adjektiivin vertailu: pehmeämpi, pehmein',
      objective: 'Oppilas muodostaa adjektiivin vertailumuodot ja vertaa niillä kahta ja useampaa asiaa.',
      routine: 'Tarvitset kolme kiveä, kolme kynää ja vaa’an. Kaksi kiveä kädessä: ”Tämä on painavampi kuin tuo.” Kolmas mukaan: ”Tuo on painavin.” Ryhmät saavat viisi minuuttia ja mittanauhan ja kirjoittavat luokan esineistä kaksi vertausta, jotka joku muu voi tarkistaa. Lopuksi pari vaihtaa laput ja mittaa: pitikö vertaus paikkansa? Vasta sen jälkeen taulukko.',
      note: {
        mistake: '”Enemmän painava” ja ”hyvempi” ovat ajattelun kannalta oikeita, muodoltaan vääriä. Kuin ja kun menevät sekaisin.',
        words: 'Kuin-sana kulkee vertauksen kanssa: ”painavampi kuin”. Kun-sana vastaa kysymykseen milloin.',
        watch: 'Ihmisiä ei verrata: ei pituuksia, ei juoksuaikoja, ei kauneutta. Kivet, repun hihnat ja kirjojen sivumäärät riittävät. Pidempi ja pitempi saavat elää rinnakkain samassa vihossa.',
      },
    },
    '2:word-classes#substantiivi-verbi-vai-adjektiivi': {
      title: 'Kolme sanaluokkaa: lajittele ja perustele',
      objective: 'Oppilas lajittelee kaksitoista sanaa kolmeen sanaluokkaan ja perustelee yhden valintansa testin avulla.',
      routine: 'Kuka saa jäädä seisomaan? Sano sana, ja luokka toimii: substantiivista istutaan, verbistä hypätään, adjektiivista kädet ylös. Vaikeimmat viimeiseksi: kiire, kiireinen, kiirehtiä. Sen jälkeen kaksi arkkia. Ensimmäisessä kuva auttaa, toisessa kuvia ei enää ole, joten testit on tehtävä omassa päässä. Pari vertaa lopuksi vain eroavia sanoja, ei koko listaa.',
      note: {
        mistake: 'Sana luokitellaan merkityksen mukaan: ”kiire” verbiksi, koska silloin juostaan. Sama kanta kolmessa sanassa on tämän jakson hankalin paikka.',
        words: 'Jos parit kiistelevät, kumpikin sanoo testinsä ääneen: ”yksi kiire, monta kiirettä”.',
        watch: 'Tästä näet, kuka on valmis jakson kartoitukseen. Yli kolme väärässä laatikossa tarkoittaa viiden minuutin pienryhmää esineiden kanssa jo seuraavana aamuna.',
      },
    },
  },
};
