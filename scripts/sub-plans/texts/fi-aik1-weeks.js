'use strict';
/**
 * Finnish sub lessons (sijaistunnit), äidinkieli ja kirjallisuus 1. luokka: the texts by worksheet type (fi-units-lit-1, 2026-12-25). Every
 * text is true of ALL pages of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as sinä,
 * ” … ” is what is said to the class. Types whose text stands in fi-mat1-weeks.js (grids, mazes, differences, sudoku, dots by number) are not
 * repeated here: one owner per type. Merged by apply-texts.js.
 */
const T = (say, first, stuck) => ({ say, first, stuck });
const P = {};
const add = (point, type, say, first, stuck) => { (P[point] = P[point] || { byType: {} }).byType[type] = T(say, first, stuck); };

// --- kynä ja käsi
add('K:pre-writing-strokes', 'K-385',
  '”Nyt lämmitellään käsi kirjoittamista varten. Aloita oranssista pisteestä, seuraa nuolta ja vedä viiva rauhassa loppuun asti.”',
  'Piirtäkää ensin samat viivat ilmaan isolla liikkeellä. Näytä taululla yksi viiva: kynä alas pisteeseen, veto nuolen suuntaan, kynä ylös.',
  'Oppilas kulkee viivan ensin sormella kaksi kertaa. Sitten hän vetää sen kynällä ja sanoo ääneen, milloin kynä pysähtyy.');
add('K:pre-writing-strokes', 'G1-433',
  '”Kuvassa on viisi eläintä piilossa. Etsi ne ja vahvista jokaisen eläimen ääriviivat kynällä.”',
  'Lue otsikon kysymys ääneen ja kysy, mitä eläimiä sellaisesta paikasta voisi löytyä. Etsikää ensimmäinen eläin yhdessä. Oppilas näyttää, mihin kohtaan se on piiloutunut.',
  'Peitä puolet kuvasta paperilla. Oppilas etsii ensin yhdestä puoliskosta ja sitten toisesta.');
add('K:pre-writing-strokes', 'G1-431',
  '”Vahvista ensin koko kuvan viivat. Lue tai kuuntele sitten kysymys ja piirrä vastaus kuvaan. Saat itse keksiä, mitä piirrät.”',
  'Lue arkin kysymys ääneen kahteen kertaan. Kerää luokalta kolme erilaista vastausta. Kaikki käyvät, kunhan ne sopivat paikkaan.',
  'Kysy: ”Mitä kertoisit tästä kuvasta kaverille?” Oppilas piirtää sen, minkä sanoi.');
add('K:pre-writing-strokes', 'G1-429',
  '”Piirrä kuva pisteviivoja pitkin. Tee ensin isot muodot ja vasta sitten pienet yksityiskohdat.”',
  'Lue kuvan nimi ja kysykää yhdessä, mitä kaikkea kuvassa tapahtuu. Näytä, että paperia saa kääntää, jotta käsi ei peitä viivaa.',
  'Oppilas valitsee kuvasta yhden ison esineen ja tekee sen valmiiksi. Muut kohdat tulevat vuorollaan.');

// --- kuunnellaan: tavut, riimit, äänteet
add('K:count-syllables', 'K-541',
  '”Sano kuvan sana ja taputa sen tavut. Väritä yksi ympyrä jokaista taputusta kohti ja kirjoita taputusten määrä.”',
  'Taputtakaa yhdessä omia nimiä: Ai-no, Mu-ham-mad, Leo. ”Montako taputusta?” Nimetkää sitten arkin kuvat ääneen ja tehkää ensimmäinen kohta yhdessä.',
  'Oppilas pitää kättä leuan alla ja sanoo sanan hitaasti. Leuka laskee jokaisella tavulla. Hän siirtää yhden napin jokaista tavua kohti.');
add('K:rhyme', 'K-352',
  '”Sano molempien kuvien nimet. Kuulostavatko sanojen loput samalta? Jos kuulostavat, ympyröi O, oikein. Jos eivät, ympyröi V, väärin.”',
  'Kirjoita taululle O ja V ja sano, mitä ne tarkoittavat. Sano sanaparit kivi – rivi ja kivi – melu. Oppilaat nostavat peukalon, kun sanat rimmaavat. Nimetkää arkin kuvat yhdessä ennen kuin kukaan aloittaa.',
  'Sano sanat oppilaalle venyttäen loppua: ”Kuuntele vain sanan loppu.” Hän toistaa sanat itse ja päättää sitten.');
add('K:beginning-sounds', 'K-535',
  '”Sano kahden kuvan nimet. Alkavatko sanat samalla äänteellä? Jos alkavat, ympyröi O, oikein. Jos eivät, ympyröi V, väärin.”',
  'Kirjoita taululle O ja V ja sano, mitä ne tarkoittavat. Venytä yhdessä sanoja: mmmato, mmmuna. ”Sama alku!” Sitten mmmato, sssilta. ”Eri alku.” Nimetkää arkin kuvat.',
  'Oppilas sanoo vain sanan ensimmäisen äänteen ja katsoo, missä asennossa suu on. Sitten hän tekee saman toiselle sanalle.');
add('K:beginning-sounds', 'K-221',
  '”Sano kuvan nimi. Mikä äänne kuuluu ihan ensimmäisenä? Kirjoita sen kirjain.”',
  'Nimetkää kaikki kuvat yhdessä. Sano yksi sana venyttäen alkua ja pyydä luokkaa sanomaan pelkkä alkuäänne. Joku kirjoittaa sen kirjaimen taululle.',
  'Oppilas etsii kirjaimen luokan aakkostaululta. Kysy: ”Mikä muu sana alkaa samalla äänteellä?”');
add('K:long-and-short-words', 'K-904',
  '”Osa sanoista on lyhyitä ja osa pitkiä. Taputa jokainen sana ja vertaa, montako taputusta tuli.”',
  'Sano sanat meri ja hiekanjyvä. ”Meri on suuri ja hiekanjyvä pieni, mutta kumpi sana on pidempi?” Taputtakaa molemmat. Lue arkin ohje ääneen ja tehkää ensimmäinen kohta yhdessä.',
  'Oppilas piirtää viivan jokaisesta taputuksesta. Pisin viivarivi on pisin sana. Kuvan koolla ei ole merkitystä.');
add('K:segment-phonemes', 'K-329',
  '”Sano sana hyvin hitaasti. Piirrä yksi piste jokaisesta äänteestä, jonka kuulet. Laske pisteet ja kirjoita määrä.”',
  'Venyttäkää yhdessä sana melu: m – e – l – u. Nosta yksi sormi jokaisesta äänteestä. ”Neljä sormea, neljä pistettä.” Nimetkää arkin kuvat.',
  'Oppilas siirtää napin jokaisesta äänteestä samalla, kun hän sanoo sanan. Pitkä äänne kuulostaa pitkältä, ja se saa kaksi pistettä.');
add('K:segment-phonemes', 'K-330',
  '”Sanan ensimmäinen kirjain on jo paikallaan. Sano sana hitaasti ja kirjoita jokaiseen tyhjään ruutuun yksi kirjain.”',
  'Piirrä taululle neljä ruutua ja kirjoita ensimmäiseen t. ”Sana on talo. Mitä kuulet t:n jälkeen?” Täyttäkää ruudut yhdessä vasemmalta oikealle. Jos arkin sanassa on kaksoiskonsonantti, niin kuin sanassa mutta, sama kirjain tulee kahteen ruutuun peräkkäin: kirjoittakaa se sana yhdessä.',
  'Oppilas osoittaa ruutuja sormella ja sanoo jokaisen kohdalla yhden äänteen. Vasta sitten hän kirjoittaa.');
add('1:front-or-back-vowel', 'G1-001',
  '”Tänään tarkkaillaan, kuuluuko sanassa a vai ä, o vai ö, u vai y. Sano sana ensin ääneen ja kirjoita vasta sitten.”',
  'Sano parit talli – tälli ja vaara – väärä. Oppilaat kuuntelevat ja katsovat suun asentoa. Nimetkää arkin kuvat ja lue jokaisen tehtävän ohje ääneen. Lue sana itse ääneen, jos siinä on kaksoiskonsonantti: oppilas kirjoittaa vain vokaalin.',
  'Kirjoita kaksi vokaalia oppilaan eteen. Hän sanoo sanan kummallakin ja kuuntelee, kumpi on oikea sana.');
add('1:rhyming', 'G1-309',
  '”Rivin ensimmäinen kuva kertoo sanan. Etsi kuva, jonka nimi rimmaa sen kanssa, ja kirjoita sana viivalle.”',
  'Nimetkää kaikki kuvat yhdessä. Sano yksi sana ja kysy, mikä muu sana loppuu samalla tavalla. Kirjoita pari taululle allekkain ja ympyröi yhteinen loppu. Jos sanassa on kaksoiskonsonantti, kirjoita se taululle malliksi.',
  'Oppilas sanoo ensimmäisen sanan jokaisen kuvan sanan vieressä: rimmaako? Kirjoittaessaan hän sanoo sanan tavu kerrallaan.');
add('1:rhyming', 'G1-343',
  '”Isoilla kuvilla on riimiparinsa sanapankissa. Etsi, mitkä sanat rimmaavat keskenään, ja kirjoita ne ison kuvan alle.”',
  'Nimetkää isot kuvat ja sanapankin kuvat. Sanokaa iso kuva ja jokin sanapankin sana peräkkäin ja kuunnelkaa sanojen loput.',
  'Oppilas ottaa yhden ison kuvan kerrallaan ja kokeilee siihen jokaista sanapankin sanaa ääneen.');

// --- tavuista sanoiksi
add('1:word-families-syllable-reading', 'G1-330',
  '”Lue ensin taulukon tavut ääneen. Sano sitten kuvan sana ja ympyröi se tavu, jolla sana alkaa.”',
  'Lukekaa taulukko yhdessä riveittäin. Hyppää sitten: osoita tavuja sekaisin ja luokka lukee. Sano yksi sana ja kysy sen ensimmäinen tavu.',
  'Oppilas taputtaa sanan ja sanoo vain ensimmäisen taputuksen. Sitten hän lukee kuvan alla olevat tavut ja etsii saman.');
add('1:syllable-vowel', 'G1-329',
  '”Jokaisessa tavussa on ainakin yksi vokaali. Lue sana ja piirrä piste jokaisen vokaalin kohdalle tavukaaren sisään.”',
  'Lukekaa vokaalit ääneen: a, e, i, o, u, y, ä, ö. Kirjoita taululle ka-la ja piirrä kummankin tavun alle kaari. ”Missä vokaali on?” Katsokaa myös arkin malli. Lue sanat ensin luokan kanssa ääneen, sillä kaksoiskonsonantteja ei ole vielä opetettu.',
  'Oppilas peittää sanan niin, että vain yksi tavu näkyy. Hän kysyy itseltään: ”Mikä kirjaimista on vokaali?”');
add('1:syllables-split', 'G1-326',
  '”Sanasta puuttuu yksi tavu. Sano kuvan sana, kuuntele, mikä tavu puuttuu, ja kirjoita se.”',
  'Kirjoita taululle ki__ ja piirrä viereen kivi. ”Sano sana kahdessa osassa. Mikä osa puuttuu?” Nimetkää arkin kuvat ja lue ohje ääneen.',
  'Oppilas taputtaa sanan ja etsii tavun, jonka kohdalla on tyhjä laatikko.');
add('1:syllables-split', 'G1-325',
  '”Lue sana kuvan vierestä. Kirjoita se viivalle ja laita jokaisen tavun väliin tavuviiva.”',
  'Kirjoita taululle tarina. Taputtakaa sana ja kirjoita sitten ta-ri-na. ”Tavuviiva tulee siihen, missä kädet ovat erillään.”',
  'Oppilas lukee sanan ääneen ja vetää kynällä kevyet kaaret tavujen alle. Sitten hän kirjoittaa sanan viivoineen.');
add('1:vowels-in-two-syllables', 'G1-008',
  '”Joskus kaksi vokaalia on vierekkäin, mutta ne kuuluvat eri tavuihin, niin kuin sanassa lu-ke-a. Taputa sana ja kuuntele, mistä se katkeaa.”',
  'Taputtakaa sanat lei-pä ja lu-ke-a. ”Kummassa vokaalit pysyvät yhdessä? Kummassa ne eroavat?” Lue tehtävien ohjeet ääneen yksi kerrallaan.',
  'Oppilas sanoo sanan hyvin hitaasti ja kuuntelee, tuleeko vokaalien väliin tauko. Jos tulee, siihen kuuluu tavuviiva.');
add('K:cvc-build', 'K-231',
  '”Kirjaimet ovat sekaisin. Sano kuvan sana, kuuntele äänteet järjestyksessä ja kirjoita sana oikein.”',
  'Nimetkää kuvat. Kirjoita taululle kirjaimet l, a, t, o sekaisin: o, t, a, l. Piirrä viereen talo. ”Mitä kuulet ensin? Mitä sitten?” Kirjoittakaa sana yhdessä äänne kerrallaan.',
  'Oppilas vetää viivan kirjaimen yli heti, kun on käyttänyt sen. Ensimmäinen kirjain löytyy sanomalla sanan alku venyttäen.');
add('K:cvc-build', 'K-224',
  '”Jokaisesta sanasta puuttuu yksi kirjain. Sano kuvan sana ja kuuntele, mikä äänne on tyhjässä kohdassa.”',
  'Nimetkää kuvat. Kirjoita taululle k_vi, piirrä viereen kivi ja sano sana ääneen. ”Mitä kuuluu k:n jälkeen?” Lukekaa valmis sana yhdessä.',
  'Oppilas liu’uttaa sormea kirjainten alla ja sanoo sanaa samalla. Sormi pysähtyy tyhjään kohtaan, ja hän kuuntelee, mitä suu sanoo.');

// --- pitkät ja lyhyet äänteet, vokaaliparit
add('1:long-or-short-vowel', 'G1-495',
  '”Kuuntele, onko sanan vokaali pitkä vai lyhyt. Pitkä vokaali kirjoitetaan kahdella kirjaimella ja lyhyt yhdellä.”',
  'Sano tuli ja tuuli. Oppilaat vetävät kädellä ilmaan pitkän viivan, kun vokaali on pitkä, ja näpäyttävät sormella, kun se on lyhyt. Jos tehtävässä kuunnellaan, lue sanat arkin opettajan sivulta.',
  'Oppilas sanoo sanan kahdella tavalla, lyhyesti ja venyttäen. Kumpi kuulostaa oikealta sanalta?');
add('1:first-double-consonants', 'G1-806',
  '”Joskus sanan keskellä on kaksi samaa konsonanttia, niin kuin sanassa mutta. Suu odottaa siinä hetken. Kuuntele, missä sanoissa niin käy.”',
  'Sano muta ja mutta. Taputtakaa mut-ta: ensimmäinen t päättää tavun, toinen aloittaa seuraavan. Lue tehtävien ohjeet ääneen. Jos tehtävässä kuunnellaan, lue sanat arkin opettajan sivulta.',
  'Oppilas taputtaa sanan ja sanoo jokaisen tavun lopun selvästi. Jos sama äänne kuuluu lopussa ja alussa, kirjaimia on kaksi.');
add('1:tuli-tuuli-tulli', 'G1-005',
  '”Yksi pitkä äänne voi muuttaa koko sanan: tuli, tuuli, tulli. Kuuntele tarkasti, mikä sana sopii.”',
  'Näyttäkää yhdessä eleillä: tuli lämmittää, tuuli puhaltaa, tulli tutkii laukun. Sano sanat sekaisin, ja luokka näyttää oikean eleen. Kuunneltavat vihjeet löydät arkin opettajan sivulta.',
  'Oppilas lukee kumpaakin sanaa ääneen ja näyttää, mitä se tarkoittaa. Merkitys kertoo, kumpi sopii.');
add('1:letter-sound-intro', 'G1-702',
  '”Joissakin tavuissa on kaksi eri vokaalia vierekkäin, niin kuin sanoissa auto ja yö. Ne luetaan yhteen, samaan henkäykseen.”',
  'Lukekaa taululta au, oi, uo, yö. Liu’uta sormea kirjainten alla, ja luokka lukee yhtä aikaa. Jos tehtävässä kuunnellaan, lue sanat arkin opettajan sivulta.',
  'Oppilas sanoo sanan ja kuuntelee, kumpi vokaali tulee ensin. Hän kirjoittaa ne samassa järjestyksessä.');
add('1:digraphs', 'G1-392',
  '”Sanasta puuttuu pitkä vokaali. Sano kuvan sana ja valitse yläreunasta oikea vokaalipari.”',
  'Nimetkää kaikki kuvat ja lukekaa yläreunan vokaaliparit. Tehkää ensimmäinen kohta yhdessä ja lukekaa valmis sana ääneen.',
  'Oppilas kokeilee sanaan vuorotellen jokaista vokaaliparia ja kuuntelee, milloin siitä tulee kuvan sana.');

// --- sanat
add('K:word-picture-match', 'K-225',
  '”Lue sana loppuun asti, tavu kerrallaan. Vedä sitten viiva kuvaan, joka on sama kuin sana.”',
  'Peitä kuvat ja lukekaa ensimmäinen sana yhdessä. Vasta sitten katsotaan kuvia. Muistuta, että pelkkä alkukirjain ei riitä.',
  'Kirjoita sana taululle tavuviivoin. Oppilas lukee tavut, sanoo koko sanan ja etsii kuvan.');
add('1:spell-picture-words', 'G1-301',
  '”Sanapankissa ovat kaikki sanat. Etsi kuvaan sopiva sana ja kirjoita se ruutuihin, yksi kirjain jokaiseen.”',
  'Lukekaa sanapankki yhdessä ääneen. Laskekaa yhden kuvan ruudut: ”Missä sanassa on yhtä monta kirjainta?”',
  'Oppilas vetää sanapankista yli sanat, jotka on jo käytetty. Jäljelle jäävistä on helpompi valita.');
add('1:rhyming', 'G1-344',
  '”Lue vihje. Vastaus on kuvassa ja se rimmaa vihjeen sanan kanssa. Kirjoita se.”',
  'Lue yksi vihje ääneen kahteen kertaan ja etsikää yhdessä sana, joka rimmaa. Nimetkää arkin kuvat.',
  'Oppilas ympyröi vihjeestä sanan, jonka kanssa pitää rimmata, ja sanoo sen jokaisen kuvan nimen vieressä.');

// --- lauseet ja virkkeet
add('1:read-and-follow', 'G1-338',
  '”Jokaisessa kohdassa on ohje. Lue se loppuun asti ja tee juuri niin kuin siinä pyydetään.”',
  'Kirjoita taululle ohje ”Nosta käsi.” ja odota hiljaa, kunnes kaikki ovat lukeneet sen ja tekevät niin. Huomatkaa ero: yksi vai kaikki?',
  'Oppilas alleviivaa ohjeesta sanan, joka kertoo, mitä etsitään, ja lukee sen tavuittain.');
add('1:read-and-follow', 'G1-409',
  '”Jokaisessa ruudussa on kaksi lausetta. Lue molemmat ennen kuin tartut kynään. Väritä vain se, mitä lauseissa pyydetään.”',
  'Lukekaa yläreunan värien nimet. Lukekaa ensimmäinen ruutu yhdessä ja kysykää: ”Kuinka monta? Mitä? Minkä väriseksi?”',
  'Oppilas laittaa pienen merkin kuviin, jotka pitää värittää, ja tarkistaa määrän lauseesta. Vasta sitten hän värittää.');
add('1:question-words', 'G1-353',
  '”Kuka kysyy ihmistä, mitä kysyy asiaa, missä kysyy paikkaa. Lue lause ja ympyröi kysymyssana, jolla korostettua kohtaa kysytään.”',
  'Kirjoita taululle ”Oona laulaa bussissa.” Alleviivaa bussissa. ”Millä sanalla kysyn tätä?” Tehkää sama sanalle Oona.',
  'Oppilas sanoo lauseen kysymyksenä: ”Missä Oona laulaa?” Jos vastaus on korostettu kohta, kysymyssana on oikea.');
add('1:question-words', 'G1-375',
  '”Lue sanalapun sana. Mihin kysymykseen se vastaa? Kirjoita sana sen kysymyksen laatikkoon.”',
  'Lukekaa laatikoiden kysymyssanat. Sano sanoja, ja luokka huutaa kysymyssanan: Leo – kuka, kivi – mikä, koulussa – missä.',
  'Oppilas lukee sanan ja kysyy jokaisella kysymyssanalla: ”Kuka? Mikä? Missä?” Hän kirjoittaa sanan siihen, mihin se vastaa.');
add('1:cloze', 'G1-350',
  '”Virkkeestä puuttuu sana. Katso kuvaa, lue virke ja etsi puuttuva sana sanapankista.”',
  'Lukekaa sanapankki yhdessä. Lue ensimmäinen virke niin, että tyhjän kohdalla napautat pöytää. Luokka ehdottaa sanaa.',
  'Oppilas lukee virkkeen ensin loppuun ilman puuttuvaa sanaa. Sitten hän kokeilee sanaa paikalleen ja kuuntelee, onko virkkeessä järkeä.');
add('1:cloze', 'G1-368',
  '”Jokaisesta virkkeestä puuttuu yksi sana, ja sen kuva on arkilla. Lue virke ja yhdistä se oikeaan kuvaan.”',
  'Nimetkää kuvat yhdessä. Lue ensimmäinen virke ääneen niin, että tyhjän kohdalla napautat pöytää. Luokka sanoo, mikä kuva siihen sopii.',
  'Oppilas lukee virkkeen ja kysyy itseltään: ”Kuka tai mikä tekee niin?” Sitten hän etsii vastauksen kuvista.');
add('1:unscramble-sentence', 'G1-282',
  '”Virkkeen sanat ovat sekaisin. Iso alkukirjain näyttää alun ja piste lopun. Kirjoita virke oikeassa järjestyksessä.”',
  'Kirjoita taululle sanat pallon. – Leo – heittää. ”Mikä on ensin? Mistä tiedät? Mikä on viimeinen?” Lukekaa valmis virke.',
  'Oppilas ympyröi ison alkukirjaimen ja pisteen. Keskelle jäävät sanat hän kokeilee paikoilleen ääneen lukien.');
add('1:unscramble-sentence', 'G1-302',
  '”Sanat ovat sekaisin. Viimeisessä sanassa on piste. Etsi aloittava sana ja kirjoita koko virke isolla alkukirjaimella.”',
  'Kirjoita taululle kolme sanaa sekaisin, viimeinen pisteen kanssa. Kysy ensin, kuka virkkeessä tekee jotain: siitä virke usein alkaa.',
  'Oppilas kirjoittaa sanat pienille lapuille ja siirtelee niitä, kunnes virke kuulostaa oikealta.');
add('K:spaces-between-words', 'G1-730',
  '”Kun kirjoitamme, sanojen väliin jää tyhjää. Ilman välejä virkettä on vaikea lukea. Etsi sanat ja välit.”',
  'Kirjoita taululle Leosyöomenan. ja anna luokan yrittää lukea. Vetäkää yhdessä viivat sanojen väliin. Jos tehtävässä kuunnellaan virkettä, lue se arkin opettajan sivulta.',
  'Oppilas sanoo virkkeen ja nostaa yhden sormen jokaisesta sanasta. Sormien määrä kertoo, montako sanaa pitää löytyä.');
add('K:capital-letter', 'G1-718',
  '”Virke alkaa isolla alkukirjaimella ja loppuu pisteeseen tai kysymysmerkkiin. Tarkista jokaisesta virkkeestä alku ja loppu.”',
  'Kirjoita taululle ”vauva nukkuu” ilman isoa kirjainta ja pistettä. ”Mitä korjaan?” Lue tehtävien ohjeet ääneen. Jos tehtävässä kuunnellaan, lue virkkeet arkin opettajan sivulta.',
  'Oppilas osoittaa virkkeen ensimmäistä kirjainta ja viimeistä merkkiä ja kysyy: ”Iso? Piste?”');

// --- aakkoset
add('K:vowels-consonants', 'K-230',
  '”Vokaaleja voi laulaa pitkään: aaa, ooo. Muut kirjaimet ovat konsonantteja. Lajittele kirjaimet kahteen ryhmään.”',
  'Luetelkaa vokaalit yhdessä ja laulakaa ne: a, e, i, o, u, y, ä, ö ja å. Näytä yksi arkin kirjain ja kysy, kumpaan ryhmään se menee.',
  'Oppilas sanoo kirjaimen äänteen ja kokeilee, voiko sitä laulaa suu auki.');
add('K:alphabet-order', 'K-309',
  '”Yhdistä pisteet aakkosjärjestyksessä. Aloita oranssista pisteestä. Kun olet valmis, näet, mikä kuva syntyi.”',
  'Sanokaa aakkoset yhdessä ääneen luokan aakkostaulusta osoittaen. Pysähdy kerran ja kysy, mikä kirjain tulee seuraavaksi.',
  'Oppilas pitää sormea aakkosrivillä ja siirtää sitä yhden kirjaimen joka viivan jälkeen.');
add('K:mazes', 'K-410',
  '”Kulje perille aakkosten järjestyksessä. Valitse jokaisessa risteyksessä kivi, jossa on seuraava kirjain.”',
  'Lue otsikko ja kysy, mihin eläin on menossa. Sanokaa aakkoset ääneen ja etsikää kolme ensimmäistä kiveä yhdessä.',
  'Oppilas katsoo aakkostaulua ja vetää viivan yli niistä kirjaimista, joissa on jo käyty.');
add('K:mazes', 'K-409',
  '”Kulje perille aakkosten järjestyksessä. Etsi risteyksessä aina se kirjain, joka tulee seuraavaksi.”',
  'Sanokaa aakkoset ääneen ja etsikää reitin alku yhdessä. Kysy: ”Mikä kirjain tulee tämän jälkeen?”',
  'Oppilas pitää sormea luokan aakkostaululla ja siirtää sitä yhden kirjaimen joka kivellä.');
add('1:alphabetical-order', 'G1-426',
  '”Aakkosilla on aina sama järjestys. Käytä sitä tässä tehtävässä apuna ja etene kirjain kerrallaan.”',
  'Lue arkin ohje ääneen. Sanokaa aakkoset yhdessä alusta loppuun ja katsokaa, mistä arkin tehtävä alkaa.',
  'Oppilas etsii luokan aakkostaululta edellisen kirjaimen ja lukee siitä eteenpäin.');
add('1:alphabetical-order', 'G1-262',
  '”Laita sanat aakkosjärjestykseen. Katso jokaisen sanan ensimmäistä kirjainta ja etsi se arkin yläreunan aakkosista.”',
  'Pyydä neljä oppilasta eteen ja laittakaa heidän etunimensä aakkosjärjestykseen. ”Kenen alkukirjain tulee ensin?”',
  'Oppilas ympyröi aakkosriviltä kaikkien neljän sanan alkukirjaimet. Järjestys näkyy silloin suoraan rivistä.');
add('K:letter-identification', 'G1-726',
  '”B, d ja p näyttävät melkein samalta. Katso, mihin suuntaan kirjaimen maha osoittaa ja mihin viiva menee.”',
  'Kirjoita kirjaimet taululle isoina ja piirtäkää ne ilmaan. ”Mistä kynä aloittaa?” Jos tehtävässä kuunnellaan, lue sanat arkin opettajan sivulta.',
  'Kirjoita malliksi yksi b, d ja p oppilaan arkin reunaan. Hän vertaa jokaista kirjainta malliin ja sanoo äänteen ääneen.');
add('K:word-sentence-tracing', 'K-289',
  '”Lue sana, kirjoita se katkoviivoja pitkin ja lopuksi kokonaan itse. Lue sana vielä kerran, kun olet valmis.”',
  'Näytä taululla yhdestä arkin sanasta, mistä jokainen kirjain alkaa. Oppilaat kirjoittavat sanan sormella pulpettiin.',
  'Oppilas kirjoittaa yhden kirjaimen kerrallaan ja sanoo sen äänteen. Kolme siistiä sanaa riittää.');
add('K:word-sentence-tracing', 'G1-430',
  '”Piirrä kuva viivoja pitkin, sano, mikä se on, ja kirjoita sana kuvan alle viivoja pitkin.”',
  'Lukekaa arkin sanat yhdessä ja etsikää niiden kuvat. Näytä, miten kynä pysyy viivalla, kun käsi liikkuu rauhassa.',
  'Oppilas valitsee kolme kuvaa ja tekee ne huolella. Hän lukee sanan ääneen joka kerta, kun se on valmis.');

// --- katsotaan ja päätellään
add('K:story-sequencing', 'K-379',
  '”Kuvat kertovat tarinan, mutta ne ovat sekaisin. Katso, mikä muuttuu kuvasta kuvaan, ja numeroi kuvat oikeaan järjestykseen.”',
  'Kerro oma aamusi väärässä järjestyksessä: ”Lähdin kouluun, sitten heräsin.” Luokka korjaa. Katsokaa arkin ensimmäinen tarina ja kysykää, mitä tapahtuu aivan ensin.',
  'Oppilas kertoo tarinan ääneen sanoilla ensin, sitten ja lopuksi. Numerot tulevat vasta sen jälkeen.');
add('K:category-sort', 'K-235',
  '”Jokainen kuva kuuluu johonkin ryhmään. Sano, mikä kuvassa on, ja vedä viiva oikeaan ryhmään.”',
  'Lue ryhmien nimet ääneen ja nimetkää kuvat. Kysy yhdestä kuvasta: ”Mihin ryhmään se kuuluu? Miksi?”',
  'Oppilas käsittelee yhden ryhmän kerrallaan ja etsii siihen kaikki kuvat. Sitten tulee seuraava ryhmä.');
add('K:opposites', 'K-351',
  '”Etsi kuville vastakohdat. Vedä viiva kuvasta siihen kuvaan, joka on aivan päinvastainen.”',
  'Leikkikää vastakohtia: sano iso, ja luokka näyttää pientä; sano ylös, ja luokka menee kyykkyyn. Nimetkää arkin kuvat ja lue sanat ääneen.',
  'Kysy: ”Millainen tämä on? Millainen on ihan toisenlainen?” Oppilas sanoo lauseen: ”Kivi on painava, mutta höyhen on kevyt.”');
add('K:shadow-closure', 'K-057',
  '”Jokaisella kuvalla on oma varjo. Katso muotoja tarkasti ja yhdistä kuva sen varjoon.”',
  'Kysy yhdestä varjosta: ”Mistä näet, kenen se on?” Oppilaat osoittavat kohdan, joka paljastaa sen.',
  'Oppilas kulkee kuvan reunaa sormella ja etsii varjosta saman mutkan tai kulman.');
add('K:shadow-closure', 'K-069',
  '”Näet kuvasta vain pienen osan. Päättele, mikä se on, ja ympyröi koko kuva.”',
  'Peitä jokin luokan esine kirjalla niin, että siitä näkyy vain kulma. ”Mikä tämä on? Mistä tiedät?” Tehkää arkin ensimmäinen kohta yhdessä.',
  'Oppilas katsoo osan väriä ja muotoa ja vie sormen jokaisen vaihtoehdon samaan kohtaan.');
add('K:same-different-visual', 'K-058',
  '”Jokaisella kuvalla on kaksonen. Etsi kaksi aivan samanlaista ja yhdistä ne viivalla.”',
  'Nosta esiin kaksi samanlaista kynää ja yksi erilainen. ”Mitkä ovat kaksoset?” Etsikää arkin ensimmäinen pari yhdessä.',
  'Oppilas pitää sormea yhden kuvan päällä ja käy muut läpi järjestyksessä. Valmiin parin hän merkitsee pienellä rastilla.');
add('K:category-odd-one-out', 'K-043',
  '”Joka rivillä on neljä samanlaista kuvaa ja yksi erilainen. Ympyröi se, joka ei kuulu joukkoon, ja kerro, mikä se on.”',
  'Nosta esiin neljä kynää ja yksi pyyhekumi. ”Mikä ei kuulu joukkoon? Mistä tiedät?” Nimetkää sitten arkin ensimmäisen rivin kuvat.',
  'Oppilas osoittaa rivin ensimmäistä kuvaa ja vertaa siihen muita yksi kerrallaan: ”Onko tämä samanlainen?”');
add('K:matrix-logic', 'K-068',
  '”Ruudukosta puuttuu yksi pala. Joka rivillä on samanlaisia kuvia. Päättele, mikä pala sopii aukkoon.”',
  'Lukekaa ensimmäinen rivi yhdessä ääneen ja kysykää: ”Mikä täällä pysyy samana?” Tehkää sama toiselle riville.',
  'Oppilas peittää muut rivit ja katsoo vain sitä riviä, jossa aukko on.');
add('K:mazes', 'K-411',
  '”Kulje perille laskemalla yhdestä kahteenkymmeneen. Mene jokaisessa risteyksessä ympyrään, jossa on seuraava luku.”',
  'Laskekaa yhdessä ääneen yhdestä kahteenkymmeneen. Etsikää sitten arkilta sormella luvut 1, 2 ja 3.',
  'Oppilas sanoo luvun ääneen ja etsii sen vierestä seuraavan. Jos reitti katkeaa, hän palaa viimeiseen varmaan lukuun.');
add('K:pre-writing-strokes', 'K-430',
  '”Kuva on tehty muodoista. Piirrä jokainen muoto katkoviivaa pitkin ja väritä lopuksi kaikki ympyrät.”',
  'Etsikää yhdessä kuvasta ympyrä ja jokin muoto, jossa on kulmia. Näytä taululla, miten viiva kulkee kulmaan asti ja pysähtyy siihen.',
  'Oppilas kulkee muodon ensin sormella. Kulmassa kynä pysähtyy ja lähtee sitten uuteen suuntaan.');
add('1:repeated-reading', 'G1-786',
  '”Luemme saman tekstin kolme kertaa. Joka kerta se sujuu paremmin, ja voit miettiä, miltä henkilön ääni kuulostaa.”',
  'Lue teksti ensin itse ääneen eläytyen. Toisella kerralla luokka lukee mukana. Kolmannella kerralla parit lukevat toisilleen.',
  'Oppilas lukee yhden virkkeen sinun jälkeesi, sitten saman itse. Kolme virkettä riittää.');
add('1:story-key-details', 'G1-739',
  '”Lue tarina rauhassa. Vastaus löytyy aina tekstistä, joten palaa katsomaan, jos et muista.”',
  'Lue tarinan otsikko, ja luokka arvaa, mitä tapahtuu. Lue tarina kerran ääneen. Oppilaat seuraavat sormella ja lukevat sen sitten itse.',
  'Oppilas lukee kysymyksen ja etsii tekstistä virkkeen, jossa samasta asiasta puhutaan. Hän alleviivaa sen.');
add('1:retell-and-lesson', 'G1-581',
  '”Kuuntele satu eläimistä. Satu myös opettaa jotakin. Mieti, mitä.”',
  'Lue arkin opettajan sivulla oleva satu ääneen kaksi kertaa. Ensimmäisellä kerralla vain kuunnellaan. Kysy sitten: ”Mitä tapahtui ensin? Mitä lopuksi?”',
  'Kertokaa satu yhdessä kolmella virkkeellä: alussa, keskellä, lopussa. Kysy: ”Mitä sinä olisit tehnyt?”');
add('1:story-sequencing', 'G1-400',
  '”Tarinasta puuttuu kuva kysymysmerkin kohdalta. Katso muut kuvat ja päättele, mikä kuva kuuluu siihen.”',
  'Kerro ensimmäinen tarina yhdessä luokan kanssa kuva kerrallaan. Pysähdy kysymysmerkkiin: ”Mitä nyt tapahtuu?”',
  'Oppilas kokeilee jokaista vaihtoehtoa ja kertoo tarinan sen kanssa. Vain yhdessä tarina jatkuu järkevästi.');
add('1:info-text-key-details', 'G1-745',
  '”Tämä on tietoteksti. Siinä kerrotaan, millainen eläin oikeasti on. Lue teksti ja etsi vastaukset siitä.”',
  'Lue eläimen nimi ja kysy, mitä luokka jo tietää siitä. Jos arkin alussa on pitkiä sanoja tavutettuna, lukekaa ne yhdessä. Lue sitten teksti kerran ääneen.',
  'Oppilas lukee yhden virkkeen ja kertoo sen omin sanoin. Sitten hän katsoo, vastaako virke kysymykseen.');
add('1:text-features', 'G1-746',
  '”Tietokirjan sivulla on otsikko, teksti, kuva ja kuvateksti. Otsikko kertoo, mistä teksti kertoo, ja kuvateksti, mitä kuvassa on.”',
  'Ota luokasta tietokirja ja etsikää siitä yhdessä otsikko ja kuvateksti. Lue arkin tehtävien ohjeet ääneen.',
  'Kysy: ”Jos kertoisit tästä tekstistä yhdellä tai kahdella sanalla, mitä sanoisit?” Mikä kolmesta otsikosta on lähinnä sitä?');

// --- kirjoitetaan itse
add('1:write-a-sentence', 'G1-708',
  '”Katso kuvaa ja kerro ensin ääneen, kuka siinä on ja mitä hän tekee. Kirjoita sitten virke.”',
  'Lue tehtävien ohjeet ääneen. Sanokaa yhdessä yksi virke arkin kuvasta ja kirjoita se taululle: iso alkukirjain, välit, piste.',
  'Oppilas sanoo virkkeen sinulle, laskee sen sanat sormilla ja kirjoittaa yhden sanan kerrallaan.');
add('1:list-and-note', 'G1-741',
  '”Lista auttaa muistamaan, ja lappu kertoo toiselle jotakin tärkeää. Tänään kirjoitat molemmat.”',
  'Lukekaa arkin alussa olevat pitkät sanat yhdessä. Tehkää taululle lyhyt lista: mitä luokka tarvitsee retkelle? Yksi asia riviä kohti.',
  'Oppilas sanoo ääneen, mitä haluaa kirjoittaa. Hän kirjoittaa sanat tavu kerrallaan, eikä pieni kirjoitusvirhe haittaa.');
add('1:revise-and-edit-checklist', 'G1-742',
  '”Hyväkin kirjoittaja lukee tekstinsä uudelleen ja korjaa sitä. Lue teksti ääneen ja etsi, mitä puuttuu.”',
  'Kirjoita taululle virke, josta puuttuu piste ja yksi sanaväli. Luokka korjaa sen. Lue tehtävien ohjeet ääneen.',
  'Oppilas tarkistaa yhden asian kerrallaan: ensin isot alkukirjaimet, sitten välit, viimeiseksi pisteet.');

// --- sanojen merkitys
add('1:opposites', 'G1-336',
  '”Sanat ovat sekaisin. Etsi kaksi sanaa, jotka ovat toistensa vastakohtia, ja kirjoita ne pariksi.”',
  'Lukekaa kaikki sanat yhdessä. Sano yksi niistä lauseessa ja pyydä luokkaa sanomaan lause päinvastoin.',
  'Oppilas valitsee yhden sanan, sanoo sen lauseessa ja etsii sanan, joka tekee lauseesta päinvastaisen. Käytetyt sanat hän vetää yli.');
add('1:synonyms', 'G1-395',
  '”Kaksi eri sanaa voi tarkoittaa melkein samaa, niin kuin hauska ja mukava. Etsi kuvaan sopivat kaksi sanaa.”',
  'Kerää luokalta sanoja, joilla voi sanoa hyvä toisella tavalla. Lukekaa ensimmäisen kuvan sanat yhdessä.',
  'Oppilas sanoo jokaisen sanan lauseessa kuvasta: ”Hän on…” Kaksi sopii, muut eivät.');
add('K:singular-plural', 'K-314',
  '”Yksi sana, monta sanaa: sanat. Kun niitä on monta, sanan loppuun tulee t. Kirjoita monikko viivalle.”',
  'Sano yksi, ja luokka sanoo monta: loma – lomat, melu – melut, tarina – tarinat. Nimetkää arkin kuvat.',
  'Oppilas sanoo ”yksi…” ja ”monta, ne ovat…” ja kuuntelee, mitä sanan loppuun tulee.');
add('1:words-by-category', 'G2-651',
  '”Monella asialla voi olla yhteinen nimi: ruusu ja tulppaani ovat kukkia. Mieti, mitkä kuuluvat yhteen ja mikä on niiden yhteinen nimi.”',
  'Sano tammi, koivu ja kuusi. ”Millä yhdellä sanalla voin kutsua niitä kaikkia?” Lue tehtävien ohjeet ääneen.',
  'Oppilas kysyy jokaisesta: ”Onko tämä eläin? Onko tämä huonekalu?” Se, mihin vastaus on eri, ei kuulu joukkoon.');

add('K:spot-the-difference', 'K-399',
  '”Kaksi kuvaa näyttää samalta, mutta alemmasta puuttuu jotakin. Etsi puuttuvat kohdat ja ympyröi ne. Rastita ruutu jokaisesta, jonka löydät.”',
  'Laita pöydälle neljä tavaraa. Oppilaat sulkevat silmänsä, ja otat yhden pois. ”Mikä puuttuu?” Katsokaa sitten arkin ylempi kuva ja kertokaa, mitä siinä on.',
  'Oppilas osoittaa ylemmästä kuvasta yhden asian kerrallaan ja etsii saman alemmasta. Jos sitä ei ole, puuttuva kohta on löytynyt.');
add('K:pre-writing-strokes', 'K-246',
  '”Tässä viiva kiertää silmukoita ja spiraaleja. Aloita oranssista pisteestä ja anna kynän liukua pysähtymättä loppuun asti.”',
  'Piirtäkää ilmaan ensin iso silmukka ja sitten spiraali, joka kiertää sisään päin. Näytä taululla, että kynä ei nouse kesken matkan.',
  'Oppilas kulkee kuvion sormella ja sanoo ”ympäri, ympäri”. Sitten hän tekee saman kynällä, ensin isona paperin kääntöpuolelle.');

add('K:beginning-sounds', 'K-228',
  '”Sano kuvan nimi. Mikä äänne kuuluu ensimmäisenä? Vedä viiva kuvasta sen kirjaimen laatikkoon.”',
  'Lukekaa laatikoiden kirjaimet ja sanokaa niiden äänteet. Sano sana, joka alkaa yhdellä niistä, ja luokka näyttää oikeaa laatikkoa. Nimetkää sitten arkin kuvat.',
  'Oppilas ottaa yhden kirjaimen kerrallaan ja etsii siihen kaikki sopivat kuvat. Sitten tulee seuraava kirjain.');

add('K:pre-writing-strokes', 'K-247',
  '”Näillä riveillä käsi saa tehdä töitä: kulmia, kaaria ja kierteitä. Aloita aina oranssista pisteestä ja etene nuolen suuntaan.”',
  'Piirtäkää jokainen rivin kuvio ensin sormella ilmaan. Kysy: ”Missä kohdassa kynä kääntyy? Missä se liukuu?”',
  'Oppilas tekee rivistä vain alkuosan, mutta rauhassa ja tarkasti. Vaikeimman kuvion hän harjoittelee ensin isona paperin kääntöpuolelle.');
add('1:read-and-follow', 'G1-308',
  '”Kuvat ovat rivissä, ja laskeminen alkaa lipun kohdalta. Lue ohje, tee juuri niin ja rastita lopuksi pieni ruutu.”',
  'Laita eteen riviin neljä tavaraa ja sovi, kummasta päästä laskeminen alkaa. Sano: ”Osoita toista. Osoita viimeistä.” Kertaa taululla, mitä tarkoittavat alleviivaa, yliviivaa ja ympyröi.',
  'Oppilas lukee ohjeesta ensin tekosanan ja näyttää liikkeen ilmaan. Sitten hän lukee, mihin kuvaan se tehdään.');

module.exports = { loc: 'fi', points: P };
