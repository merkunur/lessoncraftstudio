'use strict';
/**
 * Finnish substitute moments (sijaistuokiot), kieli, esiopetus: the texts by worksheet type (fi-units-lit-k, 2026-12-27). Every text is true of
 * ALL pages of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as sinä; ” … ” is what is said
 * to the children. The children are six: the adult reads, they point, circle, colour and tell. Nobody is asked about home, family or feelings.
 * A type whose text another Finnish file owns (first and second graders: "oppilas", "taulu") keeps that text there; here it stands only for
 * the packs of this subject (byPack), so that an esiopetus sheet speaks of children. One owner per type. Merged by apply-texts.js.
 */
const fs = require('fs'), path = require('path');
const T = {}, add = (point, type, say, first, stuck) => { T[type] = [point, { say, first, stuck }]; };

// --- kuunteleminen
add('K:listening-to-noises', 'K-903',
  '”Nyt tarvitaan korvia. Kuuntele, mitä kuuluu, ja etsi sitten kuva siitä, mikä äänen tekee.”',
  'Äänet ja vihjeet ovat Aikuiselle-sivulla. Nimetkää ensin kuvat. Lapset sulkevat silmänsä, ja teet ensimmäisen äänen kaksi kertaa. Etsikää kuva yhdessä ennen kuin kukaan tarttuu kynään.',
  'Lapsi tekee äänen itse perässäsi. Sitten osoitat kuvia yksi kerrallaan: ”Pitääkö tämä sellaista ääntä?”');
add('K:whole-body-listening', 'K-924',
  '”Kuuntele ensin loppuun asti. Tee sitten koko keholla se, mitä kuulit, tai näytä omasta kehostasi. Sen jälkeen etsitään kuva.”',
  'Lue Aikuiselle-sivulta ensimmäinen kohta ja odota, että lapset ehtivät liikkua tai näyttää. Etsikää kuva yhdessä. Kuunnella saa seisten, istuen tai liikkuen, eikä sinuun tarvitse katsoa.',
  'Sano kohta uudelleen ja näytä itse mukana. Lapsi, jolle liike on hankala, tekee sen käsillä tai näyttää kuvasta.');
add('K:voice-that-fits', 'K-930',
  '”Missä tässä ollaan? Millaisella äänellä täällä puhutaan, jotta toiset kuulevat ja kaikilla on hyvä olla?”',
  'Sanokaa ”Hei, täällä ollaan!” ensin kuiskaten ja sitten tavallisella äänellä. Ulkoääntä kokeillaan huoneessa vain kerran ja lyhyesti. Lue sitten Aikuiselle-sivulta ensimmäinen paikka ja miettikää se yhdessä.',
  'Kysy: ”Kuinka kaukana se on, jonka pitää kuulla?” Lapsi kokeilee ääntä ja värittää vasta sitten.');
add('K:listen-and-follow-directions', 'K-933',
  '”Pane kynä vielä lepäämään. Kuuntele ensin koko ohje, ja väritä vasta sitten.”',
  'Nimetkää kuvien vaatteet ja etsikää esiin tarvittavat värit. Lue Aikuiselle-sivulta ensimmäinen ohje. Lapset sanovat sen sinulle takaisin, ja sitten väritetään.',
  'Lue ohje uudelleen pala kerrallaan. Lapsi ottaa oikean kynän käteensä, ennen kuin kuulee, mikä vaate väritetään.');
add('K:talk-rules', 'K-735',
  '”Miten jutellaan niin, että kaikki kuulevat ja pääsevät mukaan? Kuuntele sääntö ja mieti, mitä kuvassa tapahtuu.”',
  'Kysy lapsilta: ”Mikä teidän ryhmässänne on tapana, kun joku kertoo?” He opettavat sen sinulle. Lue sitten Aikuiselle-sivulta ensimmäinen kohta ja jutelkaa kuvista.',
  'Näytelkää sääntö kahden pehmolelun kanssa: ensin molemmat puhuvat yhtä aikaa, sitten vuorotellen. Kumpi oli mukavampi?');
add('K:describe-and-say-more', 'K-928',
  '”Tämä on arvoitus. Kuuntele kaikki kolme vihjettä. Pidä vastaus suussa niin kauan, että olen lukenut loppuun.”',
  'Kokeilkaa ensin omalla arvoituksella, vaikka näin: ”Se on keittiössä. Siinä on varsi. Sillä syödään keittoa.” Lue sitten Aikuiselle-sivulta ensimmäinen arvoitus ja nimetkää rivin kuvat.',
  'Lue vihjeet yksi kerrallaan. Joka vihjeen jälkeen lapsi peittää sormella kuvan, joka ei enää sovi.');
add('K:follow-steps-in-order', 'K-934',
  '”Monta asiaa peräkkäin! Kuuntele kaikki, tee ne järjestyksessä ja numeroi kuvat vasta sitten.”',
  'Kokeilkaa ensin ilman arkkia: ”Taputa kerran. Sen jälkeen nosta kädet ylös.” Lue sitten Aikuiselle-sivulta ensimmäinen ohje kokonaan, ennen kuin kukaan liikkuu.',
  'Sano ohje yhdessä lapsen kanssa ja nosta sormi jokaisesta asiasta. Hän tekee liikkeen, katsoo kuvaa ja kirjoittaa numeron.');
// --- lorut, riimit, sanat ja tavut
add('K:rhyme', 'K-232',
  '”Riimisanat kuulostavat lopusta samalta: tuuli, huuli. Sano kuvan nimi ja etsi kuva, jonka nimi rimmaa sen kanssa.”',
  'Sano pareja, ja lapset heiluttavat käsiä, kun sanat rimmaavat: ”maja – raja”, ”meri – kivi”, ”katu – satu”. Nimetkää sitten arkin kaikki kuvat ääneen, sillä riimi löytyy vain oikealla nimellä.',
  'Lue yhden kuvan nimi ja vie sormi toisten kuvien kohdalle yksi kerrallaan: ”Rimmaavatko nämä?” Lapsi kuuntelee loppua, ei katso kuvaa.');
add('K:finish-the-rhyme', 'K-187',
  '”Luen runon, mutta viimeinen sana jää puuttumaan. Mikä sana rimmaa ja sopii?”',
  'Kokeilkaa ensin omaa: ”Ulkona puhalsi kylmä tuuli, minulla tärisi …” Lapset keksivät riimejä, hassujakin. Lue sitten Aikuiselle-sivulta ensimmäinen runo ja pysähdy ennen viimeistä sanaa.',
  'Lue runo loppuun joka kuvan nimellä. Lapsi kuuntelee, mikä niistä kuulostaa oikealta.');
add('K:rhyme-and-beat-in-poems', 'K-910',
  '”Sanotaan loru ensin yhdessä. Sitten kuunnellaan, missä kohdassa on riimi ja miltä rytmi tuntuu käsissä.”',
  'Loru on Aikuiselle-sivulla. Lue se kaksi kertaa ja keinukaa samalla. Kolmannella kerralla lapset taputtavat reisiin. Vasta sen jälkeen katsotaan arkin ensimmäinen kohta.',
  'Taputtakaa vain yksi säe yhdessä ja sanokaa se hitaasti. Riimin löytää, kun vertaa vain kahta sanaa kerrallaan.');
add('K:same-or-different-words', 'K-914',
  '”Sanon kaksi sanaa. Ovatko ne aivan samat vai onko niissä jotakin eri tavalla? Kuuntele loppuun asti.”',
  'Kokeilkaa ensin ilman arkkia: ”kivi – kivi”, ”sana – sama”. Jos sanat ovat samat, kämmenet pannaan yhteen. Jos ne ovat eri, kädet viedään kauas toisistaan. Lue sitten sanat Aikuiselle-sivulta selvästi ja samaan tahtiin.',
  'Sano pari uudelleen niin, että lapsi näkee suusi, jos hän haluaa katsoa. Hän sanoo sanat perässä ja kuuntelee itseään.');
add('K:how-many-words', 'K-911',
  '”Sanon lauseen. Montako sanaa siinä on? Nosta sormi jokaisesta sanasta.”',
  'Ottakaa ensin askel jokaisesta sanasta: ”Lapsi – leikkii – pihalla.” Montako askelta tuli? Lue sitten Aikuiselle-sivulta ensimmäinen lause ensin tavallisesti ja sitten pienin tauoin.',
  'Pane pöydälle palikka jokaisesta sanasta. Jos lapsi taputtaa tavuja, sano: ”Nyt lasketaan kokonaisia sanoja.”');
add('K:spoken-written-words', 'K-738',
  '”Jokainen sana saa oman ruutunsa, pienikin sana. Kuuntele lause, osoita ruudut ja väritä ne sitten.”',
  'Kolme lasta on lause: ”Kello – on – seinällä.” Jokainen sanoo yhden sanan. Myös pieni ”on” tarvitsi oman lapsen! Tehkää sitten arkin ensimmäinen kohta yhdessä.',
  'Lapsi työntää palikan ruutuun jokaisen sanan kohdalla. Kun ne ovat paikoillaan, hän värittää samat ruudut.');
add('K:count-syllables', 'K-233',
  '”Sano kuvan nimi ja taputa se. Montako taputusta tuli? Kirjoita numero.”',
  'Taputtakaa ensin sanoja, joita ei ole arkilla: ”tie”, ”ik-ku-na”, ”mat-to”. Nimetkää sitten arkin kuvat. Numerot 1, 2, 3 ja 4 voi piirtää isona paperille malliksi.',
  'Lapsi panee käden leuan alle ja sanoo sanan hitaasti: leuka liikkuu joka tavulla. Numeron sijasta hän voi piirtää pisteitä.');
add('K:long-and-short-words', 'K-904',
  '”Onko sana pitkä vai lyhyt? Taputa se ja kuuntele. Kuvan koko ei kerro mitään.”',
  'Sano ”meri” ja ”hiekanjyvä”. ”Meri on suuri ja hiekanjyvä pieni, mutta kumpi sana on pidempi?” Taputtakaa molemmat. Tehkää sitten arkin ensimmäinen kohta yhdessä.',
  'Lapsi panee pöydälle palikan jokaisesta taputuksesta. Pisin palikkajono on pisin sana.');
add('K:two-words-make-one', 'K-915',
  '”Kaksi sanaa tarttuu toisiinsa, ja syntyy aivan uusi sana. Mikä siitä tulee? Etsi kuva.”',
  'Näytä kaksi nyrkkiä: toinen on ”villa”, toinen on ”sukka”. Vie nyrkit yhteen ja sano: ”villasukka”. Lue sitten Aikuiselle-sivulta ensimmäiset sanat ja etsikää kuva yhdessä.',
  'Sano sanat lähempänä ja lähempänä toisiaan. Kysy sitten jokaisesta kuvasta: ”Onko tämän nimi se?”');
add('K:syllable-blend-take-away-swap', 'K-912',
  '”Sanat menivät palasiksi, ja palaset leikkivät. Kuuntele tarkasti, mikä sana niistä tulee.”',
  'Ota kaksi palikkaa: toinen on ”ka”, toinen ”tu”. Työnnä ne yhteen: ”katu”. Lue sitten arkin ohje Aikuiselle-sivulta ja tehkää ensimmäinen kohta ääneen yhdessä.',
  'Tehkää sama palikoilla: lapsi sanoo palaset, siirtää palikoita ja sanoo, mitä kuulee.');
// --- äänteet
add('K:beginning-sounds', 'K-535',
  '”Sano kahden kuvan nimet. Alkavatko ne samalla äänteellä? Ympyröi O, jos alkavat. Ympyröi V, jos eivät ala.”',
  'Näyttäkää ensin, mitä O ja V tarkoittavat: O niin kuin oikein, V niin kuin väärin. Venytä sanoja: ”mmmaja, mmmopo”, sama alku. ”Mmmaja, sssaari”, eri alku. Nimetkää sitten arkin kuvat.',
  'Lapsi sanoo sanan alkua hitaasti ja tunnustelee, mitä suu tekee. Sitten hän sanoo toisen sanan. Teki suu samaa?');
add('K:onset-rime-blend', 'K-908',
  '”Robotti puhuu paloina. Kuuntele, mitä se sanoo, ja sano sana niin kuin me sanomme sen.”',
  'Tee robotin ääni ja sano: ”ik – ku – na”. Lapset osoittavat, mitä robotti tarkoittaa. Lue sitten Aikuiselle-sivulta ensimmäinen sana samalla äänellä. Sano äänne niin kuin se kuuluu, älä kirjaimen nimeä.',
  'Sano palat uudelleen lyhyemmin tauoin. Lapsi sanoo ne perässä yhä nopeammin, kunnes sana kuuluu.');
// --- sadut, tarinat ja kirjat
add('K:predict-and-find-clues', 'K-940',
  '”Tarina jää kesken. Kuuntele vihjettä: mitä luulet, että seuraavaksi tapahtuu?”',
  'Aloita ilman arkkia: ”Otan villasukat ja kirjan ja istun mukavasti nurkkaan. Mitä luulette, että teen?” Lue sitten Aikuiselle-sivulta ensimmäinen vihje. Lapset kertovat, mistä sen arvasi.',
  'Kysy: ”Mitä juuri kuulit?” ja lue vihje vielä kerran. Jos lapsella on hyvä syy toiseen vastaukseen, kuuntele se.');
add('K:retell-beginning-middle-end', 'K-941',
  '”Ensin kuunnellaan satu. Sitten katsotaan, mikä kuva kuuluu alkuun ja mikä loppuun, ja kerrotaan satu itse.”',
  'Lue satu Aikuiselle-sivulta rauhassa, eikä kukaan vielä kirjoita. Kysy sitten: ”Miten kaikki alkoi?” Etsikää ensimmäinen kuva yhdessä.',
  'Lue satu pätkissä ja pysähdy. Lapsi osoittaa kuvan, josta juuri luit, ja kirjoittaa siihen numeron. Kertoa voi myös osoittamalla kuvia.');
add('K:fairy-tale-fable-rhyme', 'K-939',
  '”Luen pieniä paloja. Kuuntele, onko se satu vai loru. Mistä sen kuulee?”',
  'Sano ensin loru, jonka lapset osaavat, ja sitten: ”Olipa kerran …” Miltä ne tuntuivat? Loru keinuu ja rimmaa, satu kertoo, mitä jollekulle tapahtui. Lue sitten Aikuiselle-sivulta ensimmäinen pala.',
  'Lue pala uudelleen ja taputa mukana. Löytyykö rytmi? Jos ei löydy, kysy: ”Kenelle tässä tapahtui jotakin?”');
add('K:story-who-where', 'K-742',
  '”Kuuntele tarina. Sen jälkeen mietitään kolmea asiaa: kuka, missä ja mitä tapahtui?”',
  'Lue tarina Aikuiselle-sivulta kaksi kertaa. Ensimmäisellä kerralla kynät lepäävät. Toisella kerralla lapset nostavat käden, kun he kuulevat, kenestä kerrotaan.',
  'Lue uudelleen vain se kohta, jossa vastaus on. Sano kysymys heti sen perään.');
add('K:new-word-in-a-story', 'K-926',
  '”Tänään löydetään uusia sanoja. Kuuntele, mitä sana tarkoittaa, ja etsi kuva. Sitten sana on sinun.”',
  'Sanokaa ensimmäinen uusi sana kovalla äänellä, kuiskaten ja hitaasti. Lue selitys Aikuiselle-sivulta ja etsikää kuva yhdessä. Kysy: ”Missä sellaisen voisi nähdä?”',
  'Lue selitys pätkissä ja katsokaa joka pätkän jälkeen kuvia. Lapsi voi näyttää sanan käsillään.');
add('K:problem-and-solution', 'K-942',
  '”Tarinassa on pulma. Kuuntele, mikä on vaikeaa, ja mieti, mikä voisi auttaa.”',
  'Keksi pieni pulma: ”Voi, palikka vieri hyllyn alle, enkä yllä siihen!” Lapset ehdottavat ratkaisuja. Lue sitten Aikuiselle-sivulta ensimmäinen pulma.',
  'Kysy jokaisesta vaihtoehdosta: ”Mitä tapahtuisi, jos kokeilisimme tätä?” Jos lapsi keksii oman, toimivan keinon, sekin on hyvä.');
add('K:characters-in-a-play', 'K-944',
  '”Kuka sadussa puhuu? Kuuntele, mitä hän sanoo ja millaisella äänellä.”',
  'Kerro ensin satu Aikuiselle-sivulta. Lapset tekevät kopinan käsillään lattiaan. Sano sitten ensimmäinen vuorosana. Peikko saa olla hassu, ja lapset päättävät, kuinka äreä se on.',
  'Sano vuorosana uudelleen kahdella eri äänellä. Lapsi kertoo, kumpi sopii, ja kokeilee sitä itse.');
add('K:pictures-and-text', 'K-946',
  '”Tämä kuva selittää. Seuraa viivaa sormella: mihin se vie, ja mikä numero viivan päässä on?”',
  'Kysy ensin: ”Mikä tämä on, ja mitä osia siinä on?” Seuratkaa sitten jokaista viivaa sormella kuvasta numeroon. Lue ensimmäinen kysymys Aikuiselle-sivulta.',
  'Peitä muut viivat paperilla. Lapsi näyttää ensin osan kuvasta ja kulkee vasta sitten viivaa pitkin numeroon.');
add('K:fact-text-key-details', 'K-945',
  '”Tämä ei ole satu, vaan tietoa. Kuuntele, mitä eläimestä kerrotaan. Mikä siinä on sinulle uutta?”',
  'Kysy, mitä lapset tietävät eläimestä jo ennestään. Lue sitten teksti Aikuiselle-sivulta kaksi kertaa ja ensimmäinen kysymys sen perään.',
  'Lue uudelleen se lause, jossa vastaus on, ja sitten kysymys. Lapsi voi ensin näyttää kuvan ja sitten ympyröidä.');
add('K:books-screens-sounds', 'K-948',
  '”Saman tarinan voi lukea, katsoa tai kuunnella. Mistä tässä puhutaan?”',
  'Näytä jokin huoneen kirja: ”Mitä tällä voi tehdä, mitä kuunneltavalla tarinalla ei voi?” Lapset kertovat kosketuksesta, kuvista ja äänistä. Lue sitten Aikuiselle-sivulta ensimmäinen kohta.',
  'Kysy yksi asia kerrallaan: ”Näkyykö siinä kuvia? Kuuluuko siitä ääntä? Käännetäänkö siinä sivua?”');
// --- sanat ja puhuminen
add('K:two-meanings', 'K-909',
  '”Joskus kahdella aivan eri asialla on sama nimi. Kuuntele tarkasti, kumpaa nyt tarkoitetaan.”',
  'Sano: ”Vuorella on lunta. Takissa on pehmeä vuori.” Sama sana, kaksi aivan eri asiaa! Näytä jonkin takin vuorta, jos takki on lähellä. Katsokaa sitten arkin ensimmäinen kuva.',
  'Sano kaikkien kuvien nimet yksi kerrallaan. Lapsi kuuntelee, mikä niistä kuulostaa aivan samalta kuin ensimmäinen sana.');
add('K:place-words', 'K-199',
  '”Missä kissa on? Kuuntele pientä sanaa, joka kertoo paikan.”',
  'Ota pehmolelu ja tuoli. ”Nalle on tuolin alla.” Lapsi vie sen paikalleen. Kokeilkaa samalla tavalla vieressä, takana ja edessä: edessä on se, joka on lähempänä teitä. Lue sitten ensimmäinen lause Aikuiselle-sivulta.',
  'Rakentakaa sama palikasta ja pehmolelusta pöydälle. Lapsi vertaa sitä kuviin.');
add('K:say-it-right', 'K-875',
  '”Onko niitä yksi vai monta? Kuuntele, miltä sana kuulostaa.”',
  'Näytä yhtä kynää ja sitten montaa: ”Yksi kynä, monta kynää.” Lapset etsivät huoneesta lisää: ”Yksi palikka, monta …” Lue sitten ensimmäinen kohta Aikuiselle-sivulta.',
  'Sano sanat uudelleen ja näytä sormilla yksi tai monta. Jos sana taipuu omalla tavalla, sano se itse oikein ja jatka.');
add('K:act-out-verbs', 'K-935',
  '”Voi kävellä, hiipiä ja laukata. Kuuntele sana ja näytä, miltä se näyttää. Etsi vasta sitten vastaus.”',
  'Tehkää lattialle tilaa ja kokeilkaa: ”Tallustele. Sipsuta. Kahlaa syvässä lumessa.” Lue sitten Aikuiselle-sivulta ensimmäinen kohta, ja kaikki liikkuvat ennen kuin etsivät.',
  'Näytä liike sormilla pöydällä. Lapsi tekee sen perässä tai liikuttaa pehmolelua, ja etsii sitten vastauksen.');
add('K:ask-for-help', 'K-932',
  '”Joskus tarvitaan apua, ja sitä saa pyytää. Kuuntele, mitä on tapahtunut. Kuka voi auttaa?”',
  'Pyydä itse apua: ”En löydä kyniä. Voisitko auttaa minua?” Kun lapsi on auttanut, kysy: ”Mistä tiesit, mitä tarvitsin?” Lue sitten Aikuiselle-sivulta ensimmäinen kohta.',
  'Kerro lyhyesti, mitä kukin kuvan ihminen tekee työssään, ja lue tilanne uudelleen. Jos lapsi alkaa kertoa omasta huolestaan, kuuntele heti, älä kuulustele, ja kerro siitä heti ryhmän opettajalle. Lastensuojeluilmoitus tehdään viipymättä, ja väkivallasta ilmoitetaan myös poliisille.');
add('K:real-life-word-connections', 'K-936',
  '”Millainen se on? Kokeile sanaa ja mieti, mihin se sopii.”',
  'Koskettakaa kahta tavaraa huoneessa: ”Tämä on sileä. Tämä on karhea.” Etsikää kaksi lisää. Nimetkää sitten arkin kuvat ja lue ensimmäinen kohta Aikuiselle-sivulta.',
  'Lapsi näyttää, miten kuvan asia toimii tai miltä se tuntuisi kädessä. Kysy sitten: ”Kumpi sana sopii?”');
add('K:print-around-us', 'K-905',
  '”Kyltti kertoo asian ilman, että kukaan puhuu. Kuuntele, mitä tarvitaan. Mikä kyltti auttaa?”',
  'Katsokaa ympärillenne: onko huoneessa jokin merkki tai kyltti? Mitä se kertoo? Käykää sitten läpi arkin kyltit: mitä kuvaa niissä on? Lue ensimmäinen kohta Aikuiselle-sivulta.',
  'Lapsi kuvailee kylttiä: mitä siinä on, ja minkä värinen se on. Lue tarve sitten uudelleen.');
add('K:ways-to-send-a-message', 'K-739',
  '”Viesti voi matkustaa monella tavalla. Kuuntele, mitä tapahtui, ja päättele, miten viesti tuli perille.”',
  'Lähetä viesti ilman sanoja: vilkuta oven luota. ”Mitä sanoin?” Kysy, miten viestin voi lähettää jollekulle, joka on kaukana. Lue sitten Aikuiselle-sivulta ensimmäinen kohta.',
  'Kysy: ”Kuuliko hän, näkikö hän vai lukiko hän?” Käykää kuvat läpi sen mukaan.');
add('K:teach-a-game', 'K-086',
  '”Miten leikki opetetaan jollekulle, joka ei ole koskaan leikkinyt sitä? Mietitään, mitä tehdään ensin ja mitä sitten.”',
  'Kysy: ”Mikä on helpoin leikki, jonka osaatte?” Lapsi selittää sen sinulle kolmella asialla. Katsokaa sitten arkin kuvat ja lue ensimmäinen kohta Aikuiselle-sivulta.',
  'Näytelkää leikin alku yhdessä. Kysy joka vaiheen jälkeen: ”Mitä nyt?” Lapsi etsii sen arkilta.');
add('1:secret-code', 'K-857',
  '”Tässä on salainen viesti. Jokainen kuva on yksi kirjain. Etsi kuva ylhäältä ja kirjoita sen kirjain ruutuun.”',
  'Katsokaa yhdessä ylhäällä olevaa avainta: minkä kirjaimen kohdalla on mikäkin kuva? Tehkää ensimmäinen ruutu yhdessä. Kirjaimia ei tarvitse osata, ne saa piirtää mallista. Lue valmis sana ääneen.',
  'Osoita koodin kuvaa, ja lapsi etsii sormella saman kuvan avaimesta. Jos kirjaimen piirtäminen on hankalaa, piirrä se pistein, ja lapsi vahvistaa sen.');
// --- kynä kädessä
add('K:pre-writing-strokes', 'K-385',
  '”Kynä lähtee matkalle oranssista pisteestä. Seuraa nuolta ja vedä viiva rauhassa loppuun asti.”',
  'Piirtäkää viivat ensin ilmaan isolla liikkeellä. Näytä sitten arkilla yksi viiva: kynä pisteeseen, veto nuolen suuntaan, kynä ylös. Jokainen saa pitää kynää omalla tavallaan.',
  'Lapsi kulkee viivan sormella kaksi kertaa ja tarttuu sitten kynään. Pidä paperia paikallaan, jos se liikkuu.');
add('K:pre-writing-strokes', 'K-386',
  '”Tässä on erilaisia kuvioita. Aloita oranssista pisteestä, seuraa nuolta ja kulje koko kuvion ympäri.”',
  'Etsikää huoneesta jotakin pyöreää ja jotakin, missä on kulmia. Piirtäkää ne ilmaan. Kulmassa pysähdytään, pyöreässä ei. Tehkää arkin ensimmäinen kuvio yhdessä sormella.',
  'Lapsi kulkee kuvion sormella ja sanoo ”seis” joka kulmassa. Puolikin rivi riittää.');
add('K:pre-writing-strokes', 'K-387',
  '”Tie vie kuvasta toiseen. Aloita oranssista pisteestä ja kulje tietä pitkin perille asti.”',
  'Kertokaa ensin, mitä kuvissa on ja kuka voisi olla matkalla minne. Sitten kaikki kulkevat ensimmäisen tien sormella ja vasta sen jälkeen kynällä.',
  'Lapsi pysähtyy matkalla, kun tie kääntyy, ja jatkaa sitten. Keskellä tietä oleva tauko ei haittaa.');
add('K:pre-writing-strokes', 'K-422',
  '”Katso nuolta: mihin suuntaan kynä nyt menee? Tee yksi pystyrivi loppuun ennen seuraavaa.”',
  'Näyttäkää suunnat koko kädellä: alas, sivulle, vinoon. Sano suunta, ja lapset näyttävät sen. Tehkää sitten arkin ensimmäinen viiva yhdessä.',
  'Peitä muut pystyrivit paperilla. Lapsi sanoo suunnan ääneen joka viivan kohdalla.');
add('K:pre-writing-strokes', 'K-423',
  '”Tässä viiva nousee ja laskee terävästi. Pysähdy hetkeksi jokaisessa kärjessä ja jatka sitten.”',
  'Tehkää siksakkia ilmaan ja sanokaa: ”ylös, seis, alas, seis”. Kertokaa, mitä kuvassa on. Näytä sitten arkilla yksi viiva hitaasti.',
  'Lapsi panee sormen seuraavaan kärkeen ja vetää viivan siihen asti. Sitten sormi siirtyy eteenpäin.');
add('K:pre-writing-strokes', 'K-245',
  '”Viiva keinuu kuin aalto. Aloita oranssista pisteestä ja anna kynän keinua loppuun asti.”',
  'Tehkää aaltoja koko käsivarrella, ensin isoja ja sitten pieniä. Kulkekaa arkin ensimmäinen viiva yhdessä sormella.',
  'Lapsi kulkee viivan sormella ja sanoo ”ylös ja alas”. Jos käsi väsyy, ravistetaan se ja jatketaan.');
add('K:pre-writing-strokes', 'K-431',
  '”Tästä syntyy postikortti. Jäljennä ensin pitkät viivat vasemmalta oikealle ja sitten muu kuva.”',
  'Katsokaa kuvaa: mitä kaikkea siinä on? Kuka voisi saada tällaisen kortin? Tehkää yksi pitkä viiva ilmaan vasemmalta oikealle. Kun viivat ovat valmiit, kuvan saa värittää.',
  'Lapsi tekee viivasta pienen pätkän ja pitää tauon. Sormi näyttää, mihin asti seuraava pätkä ulottuu.');
add('K:pre-writing-strokes', 'K-421',
  '”Aloita pisteestä ja mene ympäri, samaan suuntaan kuin o-kirjain kirjoitetaan.”',
  'Piirrä iso o ilmaan, ja lapset piirtävät mukana: ensin vasemmalle, sitten alas, ympäri ja takaisin. Katsokaa arkin piste, josta aloitetaan.',
  'Lapsi piirtää ensin sormella pöytään ison ympyrän samaan suuntaan. Sitten hän tekee yhden arkille ja lepuuttaa kättään.');
add('K:pre-writing-strokes', 'K-424',
  '”Spiraali kiertyy kuin kotilon kuori. Seuraa viivaa niin pitkään, että pääset perille.”',
  'Pyörittäkää sormea ilmassa ensin isosti ja sitten pienemmin ja pienemmin. Mitä kaikkea kiertyvää arkin kuvissa on? Tehkää yksi yhdessä sormella.',
  'Lapsi kulkee spiraalin sormella ja sanoo ”ympäri, ympäri”. Hän voi tehdä sen kynällä ensin isona toiselle puolelle paperia.');
add('K:pre-writing-strokes', 'K-246',
  '”Silmukoita ja spiraaleja! Aloita oranssista pisteestä ja anna kynän liukua eteenpäin.”',
  'Piirtäkää ilmaan ensin silmukka ja sitten spiraali, joka kiertyy sisään päin. Kulkekaa arkin ensimmäinen viiva yhdessä sormella.',
  'Lapsi kulkee viivan sormella kaksi kertaa. Kynä saa pysähtyä matkalla ja jatkaa samasta kohdasta.');
add('K:pre-writing-strokes', 'K-418',
  '”Katkoviivoista syntyy kokonainen kuva. Valitse, mistä aloitat, ja jäljennä viivat yksi kerrallaan.”',
  'Kertokaa, mitä kuvassa on, ja etsikää katkoviivat. Halukkaat värittävät kuvan, kun viivat ovat valmiit.',
  'Lapsi valitsee kuvasta yhden asian ja tekee vain sen viivat. Sitten hän valitsee seuraavan.');
add('K:pre-writing-strokes', 'K-425',
  '”Jäljennä ensin koko kuva. Värit saat valita itse.”',
  'Katsokaa kuvaa: mitä siinä tapahtuu? Lapset kertovat, mistä viivasta he aloittavat. Sitten kynät liikkeelle.',
  'Tehkää yhdessä yksi viiva. Loput lapsi tekee omaan tahtiin, ja osan voi jättää toiseen päivään.');
// --- tarkasti katsoen
add('K:mazes', 'K-406',
  '”Tie on leveä ja mutkainen. Kulje se kynällä alusta loppuun ja pysy reunojen sisällä.”',
  'Katsokaa, kuka lähtee matkaan ja minne hän haluaa. Kulkekaa tie ensin sormella. Kun sormi on perillä, on kynän vuoro. Mitään kiirettä ei ole.',
  'Lapsi pysähtyy ennen joka mutkaa, katsoo, mihin tie kääntyy, ja jatkaa sitten.');
add('K:mazes', 'K-405',
  '”Löydätkö tien perille? Etsi se ensin sormella ja piirrä se sitten kynällä.”',
  'Katsokaa, kuka lähtee ja minne hän haluaa päästä. Kulkekaa ensimmäinen pätkä yhdessä sormella. ”Mitä teemme, jos tie loppuu? Palaamme takaisin ja kokeilemme toista.”',
  'Lapsi aloittaa maalista ja kulkee sormella takaisin alkuun. Sitten hän piirtää saman tien.');
add('K:mazes', 'K-407',
  '”Tällä kertaa matka kulkee vettä pitkin. Piirrä reitti perille niin, että pysyt vedessä.”',
  'Etsikää, mistä lähdetään ja minne ollaan menossa. Kulkekaa reitti ensin sormella. Kynä otetaan vasta, kun sormi on ollut perillä.',
  'Peitä paperilla se osa kuvasta, joka on alusta kauimpana. Lapsi kulkee pätkän kerrallaan.');
add('K:same-different-visual', 'K-058',
  '”Jokaisella kuvalla on kaksonen jossakin. Löydätkö sen? Vedä viiva niiden välille.”',
  'Valitkaa yhdessä yksi kuva ja kertokaa, millainen se on. Etsikää sitten sen kaksonen. Ensimmäisen viivan piirrätte ilmaan sormella.',
  'Lapsi asettaa sormen yhden kuvan päälle ja etsii toisella kädellä samanlaista. Yksi pari kerrallaan riittää.');
add('K:mazes', 'K-242',
  '”Mikä tie vie perille? Tutki ensin sormella, sitten vasta kynällä.”',
  'Katsokaa kuvan alku ja loppu yhdessä. Valitkaa yksi tie ja kulkekaa sitä sormella niin pitkälle kuin pääsee. Jos jää umpikujaan, sanotaan ”hups” ja palataan takaisin.',
  'Lapsi merkitsee umpikujan pienellä rastilla, niin sinne ei tarvitse mennä toista kertaa.');
add('K:mazes', 'K-413',
  '”Etsi tie sormella, piirrä se kynällä ja väritä se. Sitten saat värittää koko kuvan.”',
  'Katsokaa yhdessä, mistä tie alkaa ja minne se vie. Kulkekaa ensimmäinen pätkä sormella. Jos tie loppuu, palataan edelliseen haaraan.',
  'Lapsi aloittaa maalista ja kulkee takaperin. Tien voi värittää yhdessä.');
add('K:how-to-draw', 'K-396',
  '”Piirretään yhdessä vaihe vaiheelta. Katso ensimmäistä kuvaa: mikä viiva siinä on?”',
  'Piirrä itse mukana isolle paperille. Tehkää vaihe yksi yhdessä, ja odota, että kaikki ovat valmiita. Jokainen kuva saa näyttää omalta tekijältään.',
  'Lapsi piirtää vaiheen ensin sormella ruutuun. Jos piirros lähtee omille teilleen, siitä tulee uusi eläin tai esine, ja sekin on hieno.');
add('K:how-to-draw', 'K-401',
  '”Kuva rakentuu helpoista muodoista. Piirrä ensin katkoviivojen päälle ja lisää sitten loput.”',
  'Etsikää kuvasta tuttuja muotoja: missä on ympyrä? Tehkää ensimmäinen vaihe yhdessä, ja piirrä itse mukana isolle paperille.',
  'Lapsi tekee vain katkoviivat ja keksii loput itse. Vaiheita voi tehdä yhden kerrallaan.');
add('K:how-to-draw', 'K-402',
  '”Ensin seurataan harmaita viivoja. Sitten piirrät saman itse viereiseen ruutuun, sellaisena kuin sinä haluat.”',
  'Kulkekaa harmaat viivat ensin sormella. Kertokaa samalla, mitä osaa juuri piirretään. Sitten otetaan kynät.',
  'Lapsi piirtää omaan ruutuun ensin vain ison ääriviivan. Kaikki muu on lisää.');
add('K:spot-the-difference', 'K-397',
  '”Kuvat näyttävät samalta, mutta alemmassa on kolme virhettä. Löydätkö ne?”',
  'Katsokaa ensin yhdessä ylempää kuvaa ja kertokaa, mitä siinä on. Etsikää sitten ensimmäinen virhe yhdessä, ympyröikää se ja rastittakaa yksi ruutu.',
  'Lapsi osoittaa ylemmästä kuvasta yhden asian ja etsii saman alemmasta. Onko se samanlainen?');
add('K:spot-the-difference', 'K-398',
  '”Alemmassa kuvassa on viisi asiaa toisin. Katso muotoja ja värejä. Rastita ruutu jokaisesta, jonka löydät.”',
  'Lapset sulkevat silmänsä, ja muutat itsessäsi jotakin, vaikka käärit hihan. ”Mikä muuttui?” Samalla tavalla katsotaan kuvia.',
  'Lapsi peittää puolet kummastakin kuvasta ja vertaa vain toista puolta. Sen voi tehdä myös parin kanssa.');
add('K:spot-the-difference', 'K-399',
  '”Alemmasta kuvasta puuttuu jotakin. Ympyröi tyhjä kohta ja rastita ruutu, kun löydät puuttuvan asian.”',
  'Pane lattialle neljä tavaraa. Lapset sulkevat silmänsä, ja otat yhden pois. ”Mikä puuttuu?” Katsokaa sitten arkin ylempi kuva ja kertokaa, mitä siinä on.',
  'Lapsi osoittaa ylemmästä kuvasta yhden asian kerrallaan ja etsii sen alemmasta. Jos sitä ei ole, puuttuva kohta on löytynyt.');
add('K:same-different-visual', 'K-039',
  '”Joka rivillä yksi kuva on erilainen kuin toiset. Etsi se ja ympyröi se.”',
  'Pane pöydälle kolme samanlaista palikkaa ja yksi erilainen. ”Mikä näistä ei ole samanlainen?” Tehkää sitten arkin ensimmäinen rivi yhdessä ja nimetkää kuvat.',
  'Peitä muut rivit paperilla. Lapsi osoittaa kuvat yksi kerrallaan ja sanoo niiden nimet.');
add('K:same-different-visual', 'K-044',
  '”Kuvat ovat muuten samanlaisia, mutta yksi on eri kokoinen. Löydätkö sen?”',
  'Vertailkaa ensin kahta palikkaa: ”Kumpi on isompi?” Katsokaa sitten arkin ensimmäinen rivi yhdessä.',
  'Lapsi mittaa kuvat sormillaan: näin iso, ja tämäkin näin iso. Mikä on eri kokoinen?');
add('K:matrix-logic', 'K-068',
  '”Kuvista puuttuu yksi. Mitä joka rivillä on? Päättele, mikä pala sopii aukkoon.”',
  'Lukekaa rivit ääneen kuvien nimillä. ”Mikä täällä on aina samaa?” Kokeilkaa sitten jokaista palaa ajatuksissa aukkoon.',
  'Peitä paperilla muut rivit kuin se, jossa aukko on. Lapsi sanoo rivin nimet ja jatkaa siitä, mihin aukko tulee.');
add('K:grid-copy', 'K-286',
  '”Vasemmalla on malli. Väritä samat ruudut tyhjään ruudukkoon, niin sama kuva syntyy uudelleen.”',
  'Etsikää mallista ylin väritetty ruutu ja laskekaa sormella, monesko se on. Tehkää kaksi ruutua yhdessä.',
  'Lapsi tekee yhden rivin kerrallaan. Peitä mallista muut rivit paperilla. Puolikas kuva riittää mainiosti.');
add('K:mazes', 'K-412',
  '”Sano kuvan nimi. Mikä äänne kuuluu ensin? Reitti kulkee vain niiden kuvien kautta, jotka alkavat samalla äänteellä kuin arkin otsikossa.”',
  'Lue otsikon eläin ja kuunnelkaa yhdessä, millä äänteellä sen nimi alkaa. Nimetkää sitten lähtöpaikan vieressä olevat kuvat ja miettikää, mille niistä voi astua.',
  'Sano peräkkäin eläimen nimi ja yhden kuvan nimi: ”Alkavatko nämä samalla tavalla?” Sormi kulkee reittiä ennen kynää.');
add('K:shadow-closure', 'K-057',
  '”Varjosta näkyy vain reuna, ei värejä. Mikä kuva sopii mihinkin varjoon?”',
  'Pidä kättäsi pöydän yläpuolella ja katsokaa sen varjoa. Mistä sen tunnistaa kädeksi? Etsikää sitten ensimmäiselle kuvalle oma varjo yhdessä.',
  'Lapsi kulkee sormella kuvan reunaa pitkin ja etsii varjoista saman kohdan. Yksi viiva kerrallaan riittää.');
add('K:shadow-closure', 'K-069',
  '”Kuvasta näkyy vain osa. Mistä kokonaisesta kuvasta se on?”',
  'Peitä jokin huoneen tavara liinalla niin, että siitä näkyy vain pala. Lapset arvaavat ja kertovat, mistä päättelivät. Tutkikaa sitten arkin ensimmäinen pala yhdessä.',
  'Kysy: ”Minkä värinen pala on? Onko sen reuna pyöreä vai suora?” Lapsi vertaa palaa yhteen kuvaan kerrallaan.');
add('K:dot-to-dot-sequence', 'K-285',
  '”Pisteissä on lukuja yhdestä kahteenkymmeneen. Kun viiva kulkee järjestyksessä, kuva tulee esiin.”',
  'Laskekaa yhdessä ääneen kahteenkymmeneen. Etsikää sitten oranssi piste, josta lähdetään, ja vetäkää ensimmäinen viiva.',
  'Laske mukana ääneen ja pysähdy seuraavaan lukuun. Lapsi etsii sen ja vetää viivan. Kuvan saa jättää kesken ja jatkaa myöhemmin.');
add('K:dot-to-dot-sequence', 'K-294',
  '”Pisteissä on lukuja yhdestä kymmeneen. Vedä viiva järjestyksessä. Mitä kuvasta tulee?”',
  'Laskekaa sormilla kymmeneen. Etsikää sitten oranssi piste ja arvatkaa, mikä kuva pisteistä syntyy.',
  'Sano seuraava luku ja näytä se myös sormilla. Lapsi etsii luvun ja vetää viivan.');
add('K:dot-to-dot-sequence', 'K-295',
  '”Tässä ei lähdetä ykkösestä vaan yhdestätoista. Kulje luku kerrallaan kahteenkymmeneen.”',
  'Laskekaa yhdessä yhdestätoista kahteenkymmeneen. Etsikää sitten oranssi piste ja vetäkää ensimmäinen viiva.',
  'Kirjoita luvut 11–20 paperille riviin. Lapsi katsoo siitä, mikä luku tulee seuraavaksi, ja etsii sen kuvasta.');

/** the packs of this subject in which a type stands: sub-pool.fi-lit-k.js */
const { T: WEEKS, SPARE, LESSONS } = require(fs.existsSync(path.join(__dirname, 'sub-pool.fi-lit-k.js')) ? './sub-pool.fi-lit-k.js' : '../lists/sub-pool.fi-lit-k.js');
const packs = (type) => WEEKS.filter(([, a, b], i) => [a, b, ...SPARE[i]].includes(type)).map(([w]) => 'aike-viikko-' + w).concat(Object.entries(LESSONS).filter(([, v]) => v.some((x) => x[3] === type)).map(([k]) => 'aike-' + k));
/** the other Finnish text files. A type that a file of the school years owns stays there. A type that only the other esiopetus files name (fi-mate, fi-ympe,
 *  fi-yhte) is owned HERE: those files give way to any file that names it, and with nobody as the owner no session would have its text. */
const read = (ok) => fs.readdirSync(__dirname).filter((f) => /^fi-.*-weeks\.js$/.test(f) && f !== path.basename(__filename) && ok(f)).map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8'));
const ESI = /^fi-(mate|ympe|yhte)-weeks/, school = read((f) => !ESI.test(f)), esi = read((f) => ESI.test(f)), names = (list, type) => list.some((s) => s.includes("'" + type + "'"));
const points = {};
for (const [type, [point, text]] of Object.entries(T)) { const P = (points[point] = points[point] || {}), mine = packs(type), owned = names(school, type);
  if (!owned && (mine.length || names(esi, type))) (P.byType = P.byType || {})[type] = text;
  if (owned || names(esi, type)) for (const p of mine) (P.byPack = P.byPack || {})[p] = text; }
for (const p of Object.keys(points)) if (!Object.keys(points[p]).length) delete points[p];   // a text no week uses today
module.exports = { loc: 'fi', points };
