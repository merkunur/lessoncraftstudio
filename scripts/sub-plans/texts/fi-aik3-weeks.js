'use strict';
/**
 * Finnish sub lessons (sijaistunnit), äidinkieli ja kirjallisuus 3. luokka: the texts by worksheet type (fi-units-lit-3, 2026-12-27). Every
 * text is true of ALL pages of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as sinä,
 * ” … ” is what is said to the class. Types whose text stands in fi-aik1/aik2-weeks.js are not repeated here: one owner per type.
 * Merged by apply-texts.js.
 */
const T = (say, first, stuck) => ({ say, first, stuck });
const P = {};
const add = (point, type, say, first, stuck) => { (P[point] = P[point] || { byType: {} }).byType[type] = T(say, first, stuck); };

// --- sanat ja sanaluokat
add('3:common-and-proper-nouns', 'G3-013',
  '”Sana hevonen sopii moneen, mutta Polle on yhden hevosen oma nimi. Tänään erotetaan yleisnimet erisnimistä ja mietitään, kumpi alkaa isolla.”',
  'Kirjoita taululle ”puisto” ja jonkin lähellä olevan puiston nimi. Kumpi sopii kaikkiin puistoihin? Kerätkää samalla tavalla pari sanoille kirjailija ja kauppa. Lukekaa sitten arkin sääntö.',
  'Kysy: ”Voiko näitä olla monta samanlaista?” Jos voi, sana on yleisnimi. Viikonpäivät ja kuukaudet kirjoitetaan suomessa pienellä.');
add('3:superordinate-words', 'G3-442',
  '”Osa sanoista on kuin laatikoita: niiden sisään mahtuu muita sanoja. Tänään etsitään laatikoille nimiä ja sisältöä.”',
  'Piirrä taululle laatikko ja kirjoita sen päälle ”laite”. Luokka täyttää laatikkoa: puhelin, radio, kamera. Kysy sitten, mitä mahtuu laatikkoon ”puhelin”. Kännykkä on tarkempi kuin puhelin.',
  'Oppilas kokeilee virkettä: ”… on eräs …” Puhelin on eräs laite, mutta laite ei ole eräs puhelin. Näin löytyy laajempi sana.');
add('1:alphabetical-order', 'G1-264',
  '”Kun kaksi sanaa alkaa samalla kirjaimella, katsotaan seuraavaa kirjainta. Numeroi kortit aakkosjärjestykseen.”',
  'Kirjoita taululle Matti, Mira ja Maija. Kaikissa on alussa M, joten katsotaan toista kirjainta. Mira on viimeinen. Matin ja Maijan ratkaisee kolmas kirjain. Nimetkää sitten arkin kuvat ääneen.',
  'Oppilas kirjoittaa sanojen kaksi ensimmäistä kirjainta allekkain paperin reunaan ja vertaa vain niitä. Aakkosnauhaa saa seurata sormella.');
add('2:question-words', 'G2-357',
  '”Katso kuvaa kuin toimittaja. Mitä haluaisit siitä tietää? Arkilla on kysymyssanat, ja sinä jatkat kysymykset loppuun.”',
  'Näytä jokin kuva luokan seinältä tai kirjan kannesta. Tehkää siitä yhdessä yksi miksi-kysymys ja yksi miten-kysymys. Vastausta ei tarvitse tietää. Muistuttakaa toisianne kysymysmerkistä.',
  'Peitä kysymyssanoista kaikki muut kuin yksi. Oppilas sanoo kysymyksen ensin ääneen ja kirjoittaa sen sitten. Missä-kysymys on usein helpoin aloittaa.');
add('1:unscramble-sentence', 'G1-502',
  '”Virkkeet ovat menneet poikki. Etsi jokaiselle alulle loppu, joka sopii siihen, ja lue virke kokonaan ennen kuin yhdistät.”',
  'Kirjoita taululle alku ”Kun kello soi,” ja kaksi loppua: ”menemme sisälle” ja ”koira on ruskea”. Lukekaa molemmat. Kumpi jatkaa ajatusta? Katsokaa sitten, jääkö arkilla jokin loppu yli.',
  'Aloittakaa siitä parista, joka on aivan varma. Käytetty loppu vedetään kevyesti yli, niin vaihtoehtoja on koko ajan vähemmän.');
add('2:word-classes', 'G2-285',
  '”Yhdeksän sanaa, kolme laatikkoa. Mieti, onko sana esine tai olento, tekeminen vai se, millainen jokin on.”',
  'Piirrä taululle kolme saraketta. Sano sanat sakset, kutoa ja ujo, ja luokka kertoo, mihin sarakkeeseen kukin menee ja miksi. Pyydä joka sarakkeeseen vielä yksi oma sana.',
  'Kokeile sanan eteen sanoja: ”yksi …”, ”minä aion …” ja ”tosi …”. Se, joka kuulostaa oikealta, kertoo sanaluokan.');
add('2:verb-forms', 'G2-317',
  '”Verbi vaihtaa loppunsa sen mukaan, kuka tekee. Täydennä taulukko: minä, sinä, hän, me, te, he.”',
  'Valitkaa verbi kiipeillä ja taivuttakaa se yhdessä niin, että osoitatte aina oikeaa tekijää: minä kiipeilen, sinä kiipeilet, hän kiipeilee. Jatkakaa kuorossa loppuun ja kirjoittakaa päätteet näkyviin.',
  'Oppilas sanoo ensin minä-muodon ja vaihtaa vain viimeisen kirjaimen: minä kiipeilen, sinä kiipeilet. Hän-muodossa vokaali usein pitenee.');
add('2:pronouns', 'G2-355',
  '”Jos sanomme saman nimen joka virkkeessä, lukija väsyy. Kirjoita virke uudelleen ja vaihda nimen tilalle pronomini.”',
  'Sano: ”Vilma avaa ikkunan. Vilma ihailee pilviä.” Miltä se kuulostaa? Korjatkaa jälkimmäinen. Kysy sitten: ”Entä jos ikkunan avaavat Vilma ja Niilo?” Yhdestä sanotaan hän, monesta he.',
  'Oppilas laskee sormilla, montako henkilöä virkkeessä on. Verbi pysyy samana, kun nimen tilalle vaihdetaan hän tai he.');
add('2:synonyms~doing-stage', 'G2-374',
  '”Kaikki vain sanovat ja sanovat! Etsi puhekuplasta verbi, joka kertoo, miten kukin puhuu.”',
  'Sano ”Tule tänne” ensin kuiskaten, sitten huutaen ja lopuksi mutisten. Luokka nimeää jokaisen tavan. Kirjoita verbit taululle. Sama virke muuttui joka verbillä.',
  'Oppilas lukee vuorosanan ääneen niin kuin arvelee henkilön puhuvan. Ääni paljastaa, mikä verbi sopii. Hän vetää käytetyn sanan yli.');
add('3:parts-of-speech', 'G3-743',
  '”Tällä kertaa sanat ovat virkkeissä eivätkä laatikoissa. Jokaisella sanaluokalla on oma väri, ja osa sanoista jää ilman väriä.”',
  'Kirjoita taululle: ”Hän löysi kaksi pientä simpukkaa.” Käykää sanat läpi yksitellen ja päättäkää väri. Ota joka sanaluokasta yksi. Varmista, että jokaisella on viisi väriä tai viisi erilaista viivaa.',
  'Edetkää väri kerrallaan: ensin vain tekemisen sanat koko tekstistä, sitten nimet ja esineet. Numerot ja pronominit löytyvät nopeasti lopuksi.');
add('3:parts-of-speech', 'G3-454',
  '”Näitä sanoja ei ole missään sanakirjassa. Silti voit päätellä, mihin sanaluokkaan ne kuuluvat, koska ne käyttäytyvät kuin oikeat sanat.”',
  'Kirjoita taululle: ”Vaari höpläsi kepin seinään.” Mitä höpläsi voi olla? Mistä sen tietää? Se on siinä kohdassa, missä virkkeen tekeminen on. Taivuttakaa: minä höplään, eilen höpläsin.',
  'Oppilas vaihtaa hassun sanan tilalle tutun sanan, joka sopii virkkeeseen. Tuttu sana ja hassu sana ovat samaa sanaluokkaa.');
add('3:numerals', 'G3-015',
  '”Yksi omena, mutta viisi omenaa. Numero määrää, miten seuraava sana taipuu. Kirjoitetaan tänään luvut kirjaimilla.”',
  'Laske luokasta ovet, lamput ja reput ja kirjoita vain numerot taululle. Oppilaat sanovat ne kokonaan: ”kaksi ovea”. Kirjoittakaa yksi yhdessä sanoina ja verratkaa muotoihin ovi ja ovea.',
  'Oppilas laskee asian ääneen: yksi reppu, kaksi reppua, kolme reppua. Hän kirjoittaa sen, minkä kuulee. Yhden jälkeen sana jää perusmuotoon.');
add('3:person-words', 'G3-398',
  '”Kun verbiin lisätään pieni loppu, saadaan ihminen, joka tekee: uida, uimari. Etsitään sanoja tekijöille.”',
  'Kysy, miksi sanotaan ihmistä, joka hoitaa, johtaa tai valokuvaa. Kirjoita verbi ja tekijä vierekkäin ja ympyröi sanan loppu, joka muuttui. Tehkää arkin ensimmäinen kohta yhdessä.',
  'Oppilas aloittaa: ”Hän on ihminen, joka …” ja sanoo verbin. Sitten hän etsii sanan, jonka alussa kuuluu sama verbi.');
add('3:old-and-new-words', 'G3-113',
  '”Kieli muuttuu koko ajan. Osa sanoista tulee, osa menee. Tänään selitetään uusia sanoja ja mietitään vanhoja.”',
  'Kirjoita taululle akku. Miten selittäisit sen isoisoäidille, kun hän oli lapsi? Kokeilkaa ilman sanoja sähkö ja virta. Jos arkilla pitää haastatella vanhempaa ihmistä, luokka haastattelee sinua tai jättää kohdan kotiin.',
  'Oppilas kertoo ensin, mihin asiaa käytetään, ja vasta sitten, miltä se näyttää. Kahdesta lyhyestä virkkeestä tulee hyvä selitys.');
add('3:word-fields', 'G3-397',
  '”Kahteen joukkoon kerätään sanoja, jotka tarkoittavat melkein samaa. Lue jokainen sana ja päätä, kumpaan se kuuluu.”',
  'Kirjoita taululle ”syödä”. Mitä muuta voi sanoa? Ahmia, napostella, maistella. Näytelkää kaksi niistä kädellä ja suulla. Mitä eroa niillä on? Lukekaa sitten arkin sanat kuorossa.',
  'Oppilas näyttää sanan pienellä liikkeellä. Liike kertoo, kumpaan joukkoon sana sopii. Outo sana jätetään viimeiseksi tai kysytään parilta.');
add('3:root-words-in-context', 'G3-399',
  '”Neljällä sanalla on sama kantasana, mutta virkkeeseen sopii niistä vain yksi. Lue virke loppuun ennen kuin valitset.”',
  'Kirjoita taululle ”sade” ja kolme virkettä: Päivä oli ___. Ulkona alkoi ___. Otin ___. Mikä sopii mihinkin: sateinen, sataa vai sateenvarjon? Mistä sen huomasi?',
  'Oppilas miettii, mitä aukossa kysytään: kuka, mitä tekee vai millainen? Sen jälkeen hän kokeilee sanat aukkoon ääneen yksi kerrallaan.');
add('3:prefix-stem-suffix', 'G3-450',
  '”Pitkä sana on koottu palasista. Vartalo on sanan ydin, johdin tekee uuden sanan ja pääte taivuttaa sen virkkeeseen.”',
  'Rakentakaa taululle sana pala palalta: pelaa, pelaaja, pelaajalla. Mikä pala teki siitä ihmisen? Mikä liitti sen virkkeeseen? Vedä palojen väliin viivat. Lue sitten arkin malli ääneen.',
  'Aloita lopusta. Oppilas irrottaa ensin päätteen (-ssa, ”lla”, -sta) ja katsoo, jääkö jäljelle kokonainen sana. Sitten hän etsii siitä tutun alun.');
add('3:dictionary-glossary', 'G3-772',
  '”Sanakirja kertoo sanasta paljon muutakin kuin selityksen. Tutki sivua rauhassa ja etsi sieltä vastaukset.”',
  'Kirjoita taululle hakusana niin kuin sanakirjassa: ”kylki (kyljen, kylkiä) vartalon sivu”. Mitä sulkeissa on? Miksi siellä ei lue kaikkea? Jos luokassa on sanakirja, avatkaa se ja etsikää sama rakenne.',
  'Sanat ovat sanakirjassa perusmuodossa. Oppilas miettii, miten sana sanottaisiin, jos sen eteen pantaisiin ”yksi” tai jos se kertoisi, mitä aion tehdä.');
add('3:abc-order-third-letter', 'G3-972',
  '”Kun sanojen kaksi ensimmäistä kirjainta ovat samat, järjestyksen ratkaisee kolmas. Numeroi sanat aakkosjärjestykseen.”',
  'Kirjoita taululle kello, kettu ja keinu. Vedä viiva kahden ensimmäisen kirjaimen alle: niissä ei ole eroa. Ympyröikää kolmas kirjain ja järjestäkää vain sen mukaan: keinu, kello, kettu.',
  'Oppilas peittää sormella sanojen kaksi ensimmäistä kirjainta ja vertaa niitä, jotka jäävät näkyviin. Å, ä ja ö ovat aakkosten viimeiset.');

// --- muodot ja oikeinkirjoitus
add('3:noun-four-forms', 'G3-151',
  '”Yksi tassu, monta tassua. Mutta mitä tapahtuu, kun jokin on tassun tai tassujen? Täydennä taulukko sana kerrallaan.”',
  'Piirrä taululle kaksi taloa: toisessa asuu yksi hiiri, toisessa kolme. Kirjoittakaa oviin ”hiiren talo” ja ”hiirten talo” ja sanokaa, mistä eron kuulee. Tehkää taulukon ylin rivi yhdessä.',
  'Oppilas sanoo sanan perään esineen: ”… häntä”, ”… koti”. Sitten hän kertoo, onko omistajia yksi vai monta.');
add('3:what-the-ending-tells', 'G3-014',
  '”Olen saunassa, tulen saunasta, menen saunaan. Sana on sama, mutta loppu kertoo, missä mennään. Valitse muoto, joka sopii virkkeeseen.”',
  'Laita kynä pussiin ja ota se pois. Luokka kertoo koko ajan, missä kynä on, mistä se tulee ja mihin se menee. Kirjoita muodot allekkain ja alleviivaa päätteet.',
  'Kysy virkkeestä: ”Missä? Mistä? Mihin?” Vain yksi kysymys sopii, ja sama kysymys löytää oikean päätteen.');
add('3:adjective-suffixes-ig-lich', 'G3-984',
  '”Yhdestä sanasta saa kaksi toisilleen vastakkaista sanaa. Täydennetään taulukko ja käytetään sanoja virkkeissä.”',
  'Sano sana kiire. Millainen on aamu, jona on kova kiire? Entä jos kiirettä ei ole yhtään? Kiireinen ja kiireetön kirjoitetaan taululle vierekkäin. Muistuta, että loppu ”ton” tai ”tön” tarkoittaa ”ilman”.',
  'Oppilas lukee virkkeen ja kysyy, onko asiaa siinä vai puuttuuko se. Sen mukaan hän valitsee sarakkeen, josta sana löytyy.');
add('3:comparing-adjectives-adverbs', 'G3-657',
  '”Pehmeä, pehmeämpi, pehmein. Vertaillaan tänään ja katsotaan, mitä sanan lopulle tapahtuu.”',
  'Ota hyllystä kolme kirjaa. Luokka vertaa niiden selkiä ja sanoo: kapea, kapeampi, kapein. Kirjoita muodot taululle. Kun verrataan kahta, tarvitaan sana ”kuin”.',
  'Oppilas kysyy: ”Verrataanko yhteen toiseen vai kaikkiin muihin?” Kahden vertailussa sanan lopussa on ”mpi”, kaikkien vertailussa ”in”.');
add('3:past-tense-verbs', 'G3-654',
  '”Nyt hypin, eilen hypin. Hups, sama sana! Useimmat verbit kuitenkin muuttuvat, kun aika muuttuu: nyt kiipeän, eilen kiipesin.”',
  'Kävele luokan poikki ja sano: ”Kävelen.” Pysähdy ja sano: ”Äsken kävelin.” Oppilaat keksivät kolme muuta tekemistä ja sanovat molemmat muodot. Etsikää sitten arkin ohjeesta, missä kohdassa kysytään nykyhetkeä.',
  'Oppilas sanoo virkkeen alkuun ”eilen” tai ”juuri nyt” ja kuuntelee, mikä muoto kuulostaa oikealta. Virkkeessä on usein sana, joka paljastaa ajan.');
add('3:spell-common-words', 'G3-770',
  '”Tekstiin on eksynyt tavallisia sanoja väärässä asussa. Etsi ne, korjaa ne ja keksi muistikeino vaikeimmalle.”',
  'Kirjoita taululle ”aijemmin” ja ”jokapäivä”. Luokka miettii parin kanssa, mitä niissä on vikana. Oikein on aiemmin ja joka päivä. Kysy, millä keinolla ne voisi muistaa.',
  'Pyydä oppilasta lukemaan teksti takaperin sana kerrallaan. Silloin katse pysähtyy kirjaimiin eikä tarina vie mukanaan.');
add('3:ia-or-ija', 'G3-016',
  '”Kuuletko j-kirjaimen sanassa asia? Entä sanassa hakija? Korva pettää, mutta merkitys auttaa: tekijä saa j-kirjaimen.”',
  'Kirjoita taululle ”valvoa” ja ”energia”. Mitä sanotaan ihmisestä, joka valvoo? Valvoja. Onko energia joku, joka tekee jotakin? Ei ole, joten j jää pois. Täydentäkää yksi arkin sana yhdessä.',
  'Oppilas kysyy sanasta: ”Voiko tämä tyyppi istua tuolille?” Jos sana tarkoittaa ihmistä, joka tekee jotakin, siihen kirjoitetaan j. Monikon sanat tavutetaan: ta-lo-ja, ki-vi-ä.');
add('3:compound-nouns-and-linking-letters', 'G3-441',
  '”Kaksi sanaa liimataan yhdeksi. Joskus ensimmäinen sana saa väliin n-kirjaimen. Kuuntele, kumpi kuulostaa oikealta.”',
  'Sano ”juna” ja ”rata”. Miten ne liitetään? Junarata. Sano sitten ”koira” ja ”ruoka” sekä ”lapsi” ja ”vaunut”: koiranruoka, lastenvaunut. Kokeilkaa jokaista ääneen sekä n:n kanssa että ilman.',
  'Oppilas sanoo sanan molemmilla tavoilla ja valitsee tutumman. Yhdyssanassa pääpaino on sanan alussa, ja sana kirjoitetaan yhteen.');
add('3:hyphen-in-compounds', 'G3-017',
  '”Kun kaksi samaa vokaalia törmää yhdyssanassa, väliin tulee yhdysmerkki. Tarkista jokaisesta sanasta törmäyskohta.”',
  'Kirjoita taululle ”vara” ja ”avain” sekä ”vara” ja ”rengas”. Alleviivaa kirjaimet, jotka tulevat vierekkäin. Vara-avain tarvitsee viivan, vararengas ei. Lukekaa sitten arkin malli yhdessä.',
  'Oppilas kirjoittaa vain ensimmäisen osan viimeisen kirjaimen ja toisen osan ensimmäisen kirjaimen. Ovatko ne sama vokaali? Vain silloin viiva kuuluu väliin.');
add('3:double-consonant-before-ending', 'G3-154',
  '”Mökki on rannalla, mutta mökin alla asuu siili. Mihin toinen k katosi? Tänään kirjoitetaan sanoja, jotka muuttuvat keskeltä.”',
  'Kirjoita taululle ”mökki, mökin” ja ”lammas, lampaan”. Ympyröikää kohta, joka muuttui. Kysy samoin sanasta tippa. Sanokaa muodot ääneen, ennen kuin kukaan kirjoittaa.',
  'Oppilas sanoo sanan perään ”alla” tai ”vieressä”: mökin alla. Suu löytää muodon, jonka käsi voi kirjoittaa.');
add('2:vowel-harmony', 'G2-006',
  '”Pääte valitsee vokaalinsa sanan mukaan: laukussa mutta pöydässä. Lue sana ja kuuntele, kumpi pääte istuu siihen.”',
  'Piirrä taululle kaksi taloa. Toisessa asuvat a, o ja u, toisessa ä, ö ja y. Sijoittakaa sanat hattu ja kynä taloihin ja lisätkää pääte: hatussa, kynässä. E ja i käyvät kylässä molemmissa.',
  'Oppilas etsii sanasta ensimmäisen vokaalin, joka ei ole e eikä i. Se kertoo talon. Jos sanassa on vain e ja i, pääte on ä-talosta.');
add('2:compound-words', 'G3-449',
  '”Mikä on kalakeitto, mikä keittokala? Yhdyssanan viimeinen osa kertoo, mikä asia on. Alku vain tarkentaa sitä.”',
  'Kirjoita taululle ”kukkapelto” ja ”peltokukka”. Kumpi on pelto? Kumman voi panna maljakkoon? Alleviivatkaa kummastakin viimeinen osa. Se antaa vastauksen.',
  'Oppilas peittää sanan alun ja lukee lopun. ”Se on siis …” Sitten hän paljastaa alun ja kertoo, millainen se on.');

// --- lauseet, pilkut ja vuorosanat
add('3:commas-in-lists', 'G3-768',
  '”Luettelossa pilkku hoitaa ja-sanan työn. Kirjoita virkkeet uudelleen ja lisää pilkut, joita niistä puuttuu.”',
  'Lue yhteen menoon: ”Ostin leipää juustoa hiivaa ja hunajaa.” Lue uudelleen niin, että pidät pienen tauon. Oppilaat näyttävät sormella ilmaan, mihin pilkku tulee. Ennen ja-sanaa sitä ei luettelossa tarvita.',
  'Oppilas ympyröi luettelon asiat yksitellen. Ympyröiden väliin tulee pilkku, paitsi siihen, missä on jo ja, sekä, tai tai vai.');
add('3:comma-before-men', 'G3-156',
  '”Sanat että, koska, jos ja kun aloittavat uuden lauseen. Niiden eteen tulee pilkku. Yhdistä ensin osat, jotka kuuluvat yhteen.”',
  'Sano: ”Nauroin, koska …” Kolme oppilasta jatkaa eri tavoin. Kirjoita yksi virke taululle ilman pilkkua ja anna luokan kertoa, mihin se lisätään.',
  'Oppilas etsii virkkeestä sanan että, koska, jos tai kun ja piirtää sen eteen ensin nuolen. Nuolen kohdalle tulee pilkku.');
add('3:joining-words', 'G3-971',
  '”Pienet sanat pitävät ajatuksia yhdessä. Mieti, kertooko jälkimmäinen lause syyn, seurauksen vai jotakin vastakkaista.”',
  'Kirjoita taululle ”Lasi putosi lattialle” ja ”se ei mennyt rikki”. Kokeilkaa väliin sanoja mutta, joten ja koska. Mikä niistä on järkevä? Miksi kaksi muuta kuulostaa oudolta?',
  'Oppilas kysyy lauseiden välissä: ”Miksi?” Jos vastaus tulee perässä, sana on koska. ”Mitä siitä seurasi?” Silloin se on joten. Muuten kokeillaan sanaa mutta.');
add('3:end-marks-own-texts', 'G3-767',
  '”Teksti on kirjoitettu niin kiireessä, että lopetusmerkit unohtuivat. Lue ja kuuntele, missä ajatus päättyy.”',
  'Kirjoita taululle ilman merkkejä: ”missä kello on se jäi pesuhuoneeseen”. Lukekaa ääneen. Montako virkettä kuulitte? Lisätkää merkit ja isot kirjaimet yhdessä.',
  'Oppilas lukee tekstin parille kuiskaten. Kun ääni laskee ja pysähtyy, parin kynä merkitsee kohdan. Merkin laji mietitään vasta sen jälkeen.');
add('3:dialogue-and-description', 'G3-747',
  '”Kun joku puhuu tarinassa, lukijan pitää nähdä, mistä puhe alkaa ja mihin se loppuu. Merkitse vuorosanat ja kirjoita omia.”',
  'Pyydä kahta oppilasta sanomaan yksi repliikki toisilleen. Kirjoita se taululle molemmilla tavoilla: viivalla uuden rivin alussa ja lainausmerkeillä. Katsokaa, kumpaa arkki käyttää.',
  'Oppilas värittää vain sen, mikä kuuluisi, jos tarina olisi näytelmä. Väritetty osa on vuorosana, muu on kertojan tekstiä.');
add('3:dialogue-and-description', 'G3-664',
  '”Johtolause kertoo, kuka puhuu. Se voi olla ennen puhetta tai sen jälkeen, ja merkit muuttuvat sen mukaan.”',
  'Kirjoita taululle: Roope huusi: ”Varo lätäkköä!” Siirtäkää johtolause loppuun: ”Varo lätäkköä!” huusi Roope. Vertailkaa merkkejä. Kaksoispiste jäi pois.',
  'Oppilas kirjoittaa ensin pelkän puheen lainausmerkkeihin ja lisää johtolauseen vasta sitten. Hän katsoo mallista jokaisen merkin paikan.');
add('3:capital-or-small-letter', 'G3-769',
  '”Milloin sana ansaitsee ison alkukirjaimen? Virkkeen alussa ja silloin, kun se on nimi. Kaikki muu kirjoitetaan pienellä.”',
  'Kirjoita taululle pienillä kirjaimilla: ”marraskuussa leena matkusti ouluun.” Kuinka monta korjausta tarvitaan? Käykää sana kerrallaan. Kuukausi saa ison kirjaimen vain siksi, että se aloittaa virkkeen.',
  'Oppilas kysyy: ”Onko tämä jonkun tai jonkin oma nimi?” Kielet, viikonpäivät, kuukaudet ja juhlat kirjoitetaan pienellä.');
add('3:spoken-and-written', 'G3-707',
  '”Puhumme eri tavalla kuin kirjoitamme, ja molemmat ovat hyvää suomea. Muutetaan puhekielen lauseita kirjakieleksi.”',
  'Sano kaverille puhuen: ”Mä en kerkee, oota vähä.” Oppilaat kertovat, miltä sama näyttäisi kirjassa: En ehdi, odota vähän. Miettikää, missä kumpikin olisi paikallaan.',
  'Oppilas lukee lauseen hitaasti kuin uutisten lukija. Lyhentyneet sanat venyvät silloin itsestään: mä on minä, meijän on meidän.');
add('3:dialect-colloquial-standard', 'G3-262',
  '”Suomea puhutaan eri puolilla maata eri tavoin. Murre ei ole väärää kieltä. Luetaan murrelauseita ja etsitään niille kirjakielen asu.”',
  'Kysy: ”Mitä jotkut sanovat, kun kirjakielessä sanotaan minä?” Kerätkää taululle mie, mää ja mä. Lukekaa arkin lauseet ääneen, hitaasti ja ketään matkimatta. Kyselyn voi tehdä luokkakavereille.',
  'Oppilas etsii lauseesta tutut sanat ja kirjoittaa ne ensin. Loput voi päätellä: mikä sana siihen kohtaan sopisi?');

// --- lukeminen
add('3:characters-actions', 'G3-739',
  '”Kirjoittaja ei aina kerro, miltä jostakusta tuntuu. Se täytyy huomata siitä, mitä hän tekee ja sanoo. Lue kertomus ja pysähdy miettimään.”',
  'Lue alku ääneen, luokka seuraa. Kysy: ”Mitä hän teki? Mitä se kertoo?” Etsikää yhdessä yksi tunnesana, joka sopii alkuun. Yksi sana ei ole ainoa oikea, kunhan se löytää tukea tekstistä.',
  'Oppilas alleviivaa yhden teon ja jatkaa: ”Minä tekisin noin, jos olisin …” Sitten hän valitsee sanan arkin luettelosta tai keksii oman.');
add('3:central-message', 'G3-740',
  '”Aihe on se, mistä tarina kertoo. Teema on se, mitä tarinasta voi oppia. Lue, ja etsi molemmat.”',
  'Kerro lyhyesti: ”Leijona päästi hiiren menemään. Myöhemmin hiiri jyrsi verkon poikki ja vapautti leijonan.” Mistä se kertoo? Leijonasta ja hiirestä. Mitä se sanoo? Pienikin voi auttaa. Nyt luetaan arkin kertomus.',
  'Oppilas miettii, mitä päähenkilö ymmärsi lopussa, vaikka ei ymmärtänyt sitä alussa. Siitä löytyy teema omin sanoin.');
add('3:story-evidence', 'G3-738',
  '”Osa vastauksista lukee suoraan tekstissä, osa pitää päätellä. Kirjoita vastaus ja kerro myös, mistä sen tiedät.”',
  'Sano: ”Milla ravisti sateenvarjoa eteisessä.” Kysy: ”Mitä Millalla oli kädessä? Millainen sää ulkona oli?” Kumpi vastaus sanottiin? Kumpi piti päätellä? Lukekaa sitten kertomus.',
  'Oppilas laittaa sormen siihen riviin, josta vastaus alkaa löytyä. Jos riviä ei ole, hän kertoo, mikä vihje sai hänet ajattelemaan niin.');
add('3:main-idea-key-details', 'G3-672',
  '”Hyvä otsikko kertoo koko kappaleen asian parilla sanalla. Lue kappale ja mieti, mitä kaikki sen virkkeet yhdessä kertovat.”',
  'Lue ensimmäinen kappale ääneen. Oppilaat kuiskaavat parille otsikon, jossa on enintään kolme sanaa. Kerää kaksi ehdotusta ja miettikää, kumpi kattaa enemmän. Pienet yksityiskohdat eivät riitä otsikoksi.',
  'Oppilas laskee, mikä sana tai asia tulee kappaleessa vastaan useimmin. Siitä voi aloittaa otsikon.');
add('3:mark-key-words', 'G3-671',
  '”Avainsana on sana, jonka avulla muistat koko virkkeen. Alleviivaa säästeliäästi, vain tärkeimmät.”',
  'Kirjoita taululle: ”Kellari pysyy viileänä kesälläkin, koska se on kaivettu maahan.” Alleviivaa neljä sanaa ja pyyhi muut pois. Saako virkkeen vielä koottua? Silloin valinta oli hyvä.',
  'Oppilas saa alleviivata enintään neljä sanaa virkkeestä. Pikkusanat kuten ja, on ja se jätetään rauhaan.');
add('3:events-cause-effect', 'G3-501',
  '”Miksi niin tapahtui? Mitä siitä seurasi? Lue teksti ja etsi asioita, jotka johtavat toisiinsa.”',
  'Pudota pyyhekumi ja kysy: ”Mitä tapahtui? Miksi?” Kirjoita taululle syy, nuoli ja seuraus. Lukekaa sitten tekstin ensimmäinen kappale ja etsikää siitä yksi nuolipari.',
  'Oppilas lukee väliin sanan ”siksi”. Jos virke on järkevä, syy on ennen sanaa ja seuraus sen jälkeen.');
add('3:opinion-and-reasons', 'G3-548',
  '”Faktan voi tarkistaa, mielipiteestä voi olla eri mieltä. Lue virkkeet ja mieti jokaisesta, voisiko joku mitata tai laskea sen.”',
  'Sano kaksi virkettä: ”Tässä luokassa on kaksi ovea” ja ”Keltainen on hieno väri.” Kumman voi tarkistaa heti? Pyydä luokalta yksi fakta ja yksi mielipide lisää.',
  'Sanat pitäisi, paras, hauska ja mukava vihjaavat mielipiteestä. Oppilas kysyy: ”Mistä tämän voisi tarkistaa?” Jos keinoa ei ole, se on mielipide.');
add('3:context-clues', 'G3-973',
  '”Oudon sanan voi usein päätellä. Lue virkkeet sen ympäriltä ja etsi vihjeitä, ennen kuin valitset merkityksen.”',
  'Kirjoita taululle: ”Vesi oli niin sameaa, etten nähnyt varpaitani.” Mitä samea tarkoittaa? Mikä kohta paljasti sen? Alleviivatkaa vihje. Samalla tavalla tehdään arkilla.',
  'Oppilas vaihtaa oudon sanan tilalle vaihtoehdon ja lukee virkkeen uudelleen. Jos muu teksti riitelee vastaan, kokeillaan seuraavaa.');
add('3:folk-tale-features', 'G3-751',
  '”Kansansaduilla on tapoja, jotka tulevat vastaan aina uudestaan: tuttu aloitus, luku kolme, taika. Etsi ne tästä sadusta.”',
  'Kysy, miten sadut tavallisesti alkavat ja päättyvät. Kirjoita taululle luokan muistama aloitus ja lopetus. Lue sitten satu ääneen. Oppilaat nostavat kynän, kun he huomaavat jotakin sadulle tyypillistä.',
  'Oppilas ottaa yhden piirteen kerrallaan ja käy sadun läpi vain sen kanssa. Luku kolme löytyy usein henkilöistä tai siitä, montako kertaa yritetään.');
add('3:kinds-of-traditional-tales', 'G3-979',
  '”Taikasatu, eläinsatu vai paikallistarina? Lue pieni kohta ja mieti, mikä siinä antaa vihjeen.”',
  'Kerro kolme aloitusta: ”Sormus muuttui linnuksi.” ”Karhu kysyi ketulta neuvoa.” ”Meidän kylän kivestä kerrotaan, että…” Mihin joukkoon kukin kuuluu? Perustelu on yhtä tärkeä kuin vastaus.',
  'Kolme kysymystä riittää: Tapahtuuko taikaa? Puhuvatko eläimet keskenään? Onko tarinalla tietty paikka? Oppilas kysyy ne samassa järjestyksessä.');
add('3:tales-from-around-the-world', 'G3-752',
  '”Eri maissa kerrotaan eri satuja, ja silti niissä on paljon samaa. Lue kaksi satua ja vertaa niitä.”',
  'Jos luokassa on karttapallo tai kartta, etsikää maat, joista sadut ovat. Lue toinen satu ääneen, toisen parit lukevat toisilleen. Kerätkää sen jälkeen yksi asia, joka on kummassakin.',
  'Oppilas vastaa kummastakin sadusta samoihin kysymyksiin: Kuka? Mikä pulma? Kuka auttoi? Miten päättyi? Vastaukset vierekkäin näyttävät eron.');
add('3:chapters-scenes-stanzas', 'G3-684',
  '”Runon tunnistaa säkeistä ja näytelmän repliikeistä. Tutki, mistä osista tekstit on rakennettu.”',
  'Pyydä yhtä paria lukemaan näytelmäkohta kahdella äänellä. Lue itse runo. Mitä eroa näette paperilla, vaikka ette lukisi sanaakaan? Rivit, tyhjät kohdat ja nimet kertovat paljon.',
  'Oppilas laskee ensin rivit sormellaan. Tyhjä rivi aloittaa uuden säkeistön. Näytelmässä puhujan nimi on puheen edessä.');
add('3:story-endings', 'G3-837',
  '”Hyvä lopetus ratkaisee sen, mikä alussa jäi auki. Etsi ensin pulma ja sitten lopetus, joka vastaa siihen.”',
  'Sano: ”Aamulla kaikki lautaset olivat kadonneet.” Tarjoa kaksi loppua: ”Illalla satoi” ja ”Naapuri oli lainannut ne juhliin ja toi ne takaisin.” Kumpi vastaa kysymykseen? Siitä tietää, että se on loppu.',
  'Oppilas kirjoittaa pulman kysymykseksi: ”Kuka…?” tai ”Miksi…?” Lopetuksesta pitää löytyä siihen vastaus.');
add('3:kalevala-tales', 'G3-018',
  '”Kalevala on suomalaisten kuuluisa runokirja. Sen tarinoita laulettiin ennen ulkoa. Luetaan yksi niistä.”',
  'Kysy, mitä Kalevalan nimiä luokka on kuullut kaduilla, kaupoissa tai lehdissä. Lue arkin tarina ääneen rauhallisesti. Oudon sanan kohdalla pysähdytään ja päätellään.',
  'Oppilas aloittaa henkilöstä, jonka hän tuntee. Tarinan kysymyksissä auttaa, kun hän piirtää tapahtumat kolmeksi pieneksi kuvaksi.');
add('3:literal-nonliteral', 'G3-970',
  '”Sananlasku sanoo yhtä ja tarkoittaa toista. Lue tilanne ja mieti, mikä viisaus siihen sopii.”',
  'Kirjoita taululle ”Hätä ei lue lakia” tai jokin sananlasku, jonka itse tunnet. Mitä siinä sanotaan? Mitä se tarkoittaa? Keksikää tilanne, jossa joku voisi sanoa sen. Tehkää yksi pari yhdessä.',
  'Oppilas kertoo tilanteen omin sanoin yhdellä lauseella. Kannattiko uskaltaa, odottaa vai olla ahkera? Sitten hän etsii sananlaskun, joka sanoo samaa.');
add('3:poem-rhyme-simile-repetition', 'G3-755',
  '”Runo soi, kun sen lukee ääneen. Kuuntele riimejä, toistoa ja vertausta, jossa jokin on kuin jokin muu.”',
  'Lue runo ensin itse, sitten luokka lukee sen säe kerrallaan perässäsi. Mitkä sanat jäivät soimaan? Vertauksen tunnistaa sanasta kuin. Kokeilkaa: hiljainen kuin…',
  'Riimiparia etsitään rivien lopuista. Oppilas lukee vain viimeiset sanat peräkkäin ja kuuntelee, mitkä kuulostavat samalta.');
add('3:song-lyrics', 'G3-158',
  '”Moni kansanlaulu on niin vanha, ettei kukaan tiedä, kuka sen teki. Luetaan sanat kuin runo ja tutkitaan niitä.”',
  'Lue ensimmäinen säkeistö ääneen. Jos osaat sävelen, laulakaa se. Kysy, mitkä sanat kuulostavat vanhoilta. Etsikää riimit rivien lopuista. Laulaa ei ole pakko.',
  'Oppilas ympyröi jokaisen rivin viimeisen sanan. Vanhan sanan merkitystä voi arvata muista riveistä tai kysyä sinulta.');
add('3:wordplay', 'G3-157',
  '”Sanoissa on piiloja ja kaksoismerkityksiä. Tänään saa pähkäillä, ja parin kanssa se on hauskempaa.”',
  'Kirjoita taululle ”älä” ja ”suuruus” ja anna luokan lukea ne lopusta alkuun. Samat sanat! Kirjoita sitten ”kilvessä”. Mikä eläin siinä istuu? Ilves! Piilosana voi olla sanan alussa, keskellä tai lopussa.',
  'Oppilas liu’uttaa sormea sanan yli ja lukee aina kolme tai neljä kirjainta kerrallaan. Vaikean kohdan voi jättää ja palata siihen lopuksi.');
add('3:comics-and-picture-books', 'G3-266',
  '”Sarjakuva ei kerro kaikkea, vaan valitsee tärkeimmät hetket. Lue satu ja päätä, mitkä kohdat ansaitsevat ruudun.”',
  'Lue satu ääneen. Sopikaa yhdessä, mikä hetki on pakko näyttää. Piirrä taululle nopea ruutu tikku-ukoilla ja yksi puhekupla. Näin luokka näkee, että hieno piirtäminen ei ole tärkeintä.',
  'Oppilas sanoo tarinan neljällä virkkeellä. Jokaisesta virkkeestä tulee ruutu. Kuplaan mahtuu muutama sana.');
add('3:comics-and-picture-books', 'G3-758',
  '”Sarjakuvassa ääni näkyy ja ajatus kelluu. Tutki, millä keinoilla ruudut kertovat.”',
  'Piirrä taululle kolme kuplaa: tavallinen, pilvi ja piikikäs. Luokka keksii, mitä kukin voisi kertoa. Kirjoita viereen yksi äänitehoste, vaikka LOISKIS.',
  'Oppilas kysyy: ”Kuuluuko tämä ääneen, ajatteleeko joku sen vai kertooko sen kertoja?” Vastaus johtaa oikeaan keinoon.');
add('3:answer-with-evidence', 'G3-760',
  '”Tietotekstiä luetaan pala kerrallaan. Mieti jokaisen kappaleen jälkeen, mitä juuri siinä kerrottiin.”',
  'Lukekaa ensimmäinen kappale yhdessä. Pyydä paria kertomaan se toiselle ilman paperia. Katsokaa sitten, mikä väliotsikoista kuuluu siihen. Loput oppilaat lukevat itse.',
  'Kysymyksessä on yleensä sana, joka löytyy myös tekstistä. Oppilas etsii sen ja lukee virkkeen ennen ja jälkeen.');
add('3:maps-diagrams-photos', 'G3-765',
  '”Taulukossa tieto on riveillä, pylväskuviossa sen näkee yhdellä silmäyksellä. Lue numerot ja piirrä niistä kuva.”',
  'Kysy: ”Kuinka moni valitsisi omenan, kuinka moni banaanin?” Kirjoita luvut taululle ja piirrä kaksi pylvästä niin, että luokka kertoo korkeuden. Lukekaa sitten arkin otsikko: mistä nämä tiedot ovat?',
  'Oppilas etsii luvun ensin asteikolta ja vie sormen siitä vaakasuoraan pylvään paikalle. Siihen tulee pylvään yläreuna.');
add('3:check-a-claim', 'G3-047',
  '”Väite voi olla totta, väärin tai sellainen, ettei teksti kerro siitä mitään. Vastaa vain sen mukaan, mitä tekstissä lukee.”',
  'Sano: ”Pihalla on kaksi keinua.” Esitä kolme väitettä: keinuja on kaksi, keinuja on viisi, keinut ovat punaisia. Viimeisestä ei tiedetä. Se on vastaus ”ei selviä”.',
  'Oppilas etsii tekstistä väitteen tärkeimmän sanan. Jos siitä ei kerrota mitään, vastaus on ”ei selviä”, vaikka hän muuten tietäisi asian.');
add('3:find-a-book-in-the-library', 'G3-269',
  '”Kirjastossa jokaisella kirjalla on osoite. Kertomukset löytyvät tekijän sukunimellä, tietokirjat numerolla.”',
  'Kirjoita taululle kolme sukunimeä, vaikka Kunnas, Kirkkopelto ja Kurenniemi. Missä järjestyksessä ne ovat hyllyssä? Kun ensimmäinen kirjain on sama, katsotaan seuraavia.',
  'Numerot luetaan osissa: ensin pisteen edessä oleva luku, sitten sen jälkeiset numerot yksi kerrallaan vasemmalta oikealle.');
add('3:ask-permission-and-name-the-maker', 'G3-020',
  '”Kuvalla ja tekstillä on aina joku, joka teki sen. Mieti, pitääkö häneltä kysyä vai riittääkö, että kerrot hänen nimensä.”',
  'Kerro: ”Haluan näyttää luokalle ystäväni ottaman kuvan. En ole vielä puhunut hänelle.” Mitä pitää tehdä? Entä jos ystävä on jo sanonut kyllä? Lupa ja nimi ovat kaksi eri asiaa.',
  'Oppilas etsii tilanteesta, onko lupa jo annettu. Jos ei ole, se kysytään ensin. Jos on, tekijän nimi kirjoitetaan näkyviin.');

// --- kirjoittaminen
add('2:describe-precisely-with-adjectives', 'G2-983',
  '”Kuvaileva sana ottaa saman päätteen kuin sana, jota se kuvailee. Valitse muoto ja tee sitten oma arvoitus.”',
  'Sano ”pehmeä tyyny”. Sijoita se virkkeisiin: ”Nukun pehmeällä tyynyllä. Pidän pehmeästä tyynystä.” Luokka kuuntelee, miten molemmat sanat vaihtavat loppuaan yhtä aikaa.',
  'Oppilas katsoo seuraavan sanan loppua ja etsii vaihtoehdon, joka kuulostaa samalta. Arvoitukseen riittää kolme vihjettä.');
add('2:words-do-something', 'G2-181',
  '”Saman asian voi sanoa niin, että kaveri ilahtuu, tai niin, että hän pahoittaa mielensä. Valitse sanat, jotka auttavat.”',
  'Sano kahdella tavalla, että joku on tiellä: ”Väisty siitä!” ja ”Pääsisinkö tästä ohi?” Mitä kumpikin saa aikaan? Asia pysyi samana, sanat eivät.',
  'Oppilas sanoo ensin, mitä asiaa puhuja tarkoittaa. Sitten hän aloittaa virkkeen sanalla ”voisitko”, ”harmi” tai ”minusta”.');
add('2:describe-a-picture', 'G2-299',
  '”Kuvasta voi kirjoittaa monta virkettä. Arkilla on aloituksia, joista pääset vauhtiin.”',
  'Katsokaa arkin kuvaa minuutti hiljaa. Kerätkää sitten sanoja: mitä näkyy, millaista se on, mitä voisi tapahtua. Tehkää ensimmäinen virke yhdessä niin, että aloitus jatkuu luontevasti.',
  'Oppilas osoittaa kuvasta yhden kohdan ja sanoo siitä virkkeen ääneen. Sen hän kirjoittaa. Sitten sormi siirtyy seuraavaan kohtaan.');
add('2:describe-a-picture', 'G2-300',
  '”Tällä arkilla on kuva ja tyhjiä rivejä. Keksi itse, mistä aloitat. Tarina voi olla totta tai täysin keksitty.”',
  'Valitse arkin sanoista kaksi ja keksikää yhdessä, miten ne voisivat kohdata samassa tarinassa. Kuunnelkaa kolme ideaa. Jokainen kirjoittaa omansa, eikä taululla olevaa tarvitse käyttää.',
  'Kysy: ”Kuka? Missä? Mitä tapahtui yhtäkkiä?” Kolme vastausta on jo kolme virkettä.');
add('3:write-a-fairy-tale', 'G3-753',
  '”Mitä jos Rapunzelilla olisikin lyhyt tukka ja noita pelkäisi korkeita paikkoja? Käännä tuttu satu toisin päin ja kirjoita se uudelleen.”',
  'Lukekaa arkilta, mikä satu käännetään. Muistelkaa yhdessä, miten se oikeasti menee. Kysy sitten: ”Mikä olisi hassuin asia, jonka voisi vaihtaa?” Kerää kolme ehdotusta.',
  'Riittää, että oppilas vaihtaa yhden asian: henkilön luonteen, paikan tai lopun. Muu satu saa pysyä ennallaan.');
add('3:transform-a-text', 'G3-060',
  '”Tarina tapahtuu nyt, mutta sinä kerrot sen eilisenä. Vaihda jokainen verbi menneeseen aikaan.”',
  'Kirjoita taululle: ”Avaan oven. Kissa livahtaa sisään.” Siirtäkää se eiliseen: Avasin oven. Kissa livahti sisään. Vain tekemisen sanat muuttuivat. Alleviivatkaa sitten arkin ensimmäiset verbit yhdessä.',
  'Oppilas alleviivaa ensin kaikki verbit ja kirjoittaa niiden yläpuolelle eilisen muodon. Vasta sen jälkeen hän kirjoittaa tarinan puhtaaksi.');
add('3:describe-the-setting', 'G3-745',
  '”Lukija ei näe paikkaa, ellei hän saa siitä nähdä, kuulla ja haistaa jotakin. Lajittele havainnot ja kuvaa sitten itse.”',
  'Sulkekaa silmät ja kuunnelkaa luokkaa puoli minuuttia. Kysy, mitä kuului ja miltä tuoli tuntui. Kirjoita havainnot taululle aistin mukaan. Jo kolmella saa paikan elämään.',
  'Oppilas valitsee paikan, jonka hän tuntee hyvin, ja kirjoittaa siitä yhden virkkeen aistia kohti. Näköaistin saa jättää viimeiseksi.');
add('3:time-words-in-stories', 'G3-746',
  '”Sitten, sitten ja taas sitten… Se nukuttaa lukijan. Vaihdetaan tilalle sanoja, jotka vievät tarinaa eteenpäin.”',
  'Kerro hassusti: ”Heräsin. Sitten puin. Sitten söin. Sitten lähdin.” Luokka laskee sitten-sanat. Kerätkää taululle muita: aluksi, hetken päästä, samaan aikaan, lopulta.',
  'Oppilas poistaa sitten-sanan ja katsoo, tarvitaanko tilalle mitään. Jos tarvitaan, hän miettii, tapahtuiko asia heti, myöhemmin vai yllättäen.');
add('3:story-opening', 'G3-744',
  '”Ensimmäinen virke päättää, jatkaako lukija. Sen voi aloittaa puheella, tapahtumalla tai paikalla.”',
  'Lue ääneen kahden luokan kirjan ensimmäiset virkkeet. Millä kumpikin alkoi? Sanokaa sitten samasta asiasta kaksi aloitusta: tyttö löytää lompakon kadulta. Aloita kerran puheella ja kerran paikalla.',
  'Oppilas kysyy: ”Mitä joku sanoisi juuri nyt?” Siitä syntyy vuorosana, ja sen voi panna aivan tarinan alkuun.');
add('3:paragraphs', 'G3-004',
  '”Kappale on kuin huone: siellä puhutaan yhdestä asiasta. Kun asia vaihtuu, avataan uusi ovi.”',
  'Lue taululle kirjoittamasi neljä virkettä: kaksi koulumatkasta, kaksi kissasta. Missä kohdassa aihe vaihtui? Piirtäkää siihen kappaleen merkki. Etsikää sama kohta arkin tekstistä.',
  'Oppilas kirjoittaa jokaisen virkkeen viereen reunaan yhden sanan: mistä tässä puhutaan? Kun sana vaihtuu, alkaa uusi kappale.');
add('3:describe-an-object', 'G3-705',
  '”Löytötavaroissa on viisi sinistä pipoa. Vain tarkka kuvaus löytää omasi. Vaihda epämääräiset sanat tarkempiin.”',
  'Pane pöydälle kaksi melkein samanlaista kynää ja kuvaile toista: ”Se on kynä.” Kumpi? Luokka auttaa, kunnes kynästä ei voi erehtyä. Mikä tieto ratkaisi asian?',
  'Oppilas ajattelee esinettä, jonka hän näkee luokassa, ja vastaa järjestyksessä: väri, koko, materiaali ja yksi merkki, jota muilla ei ole.');
add('3:write-instructions', 'G3-706',
  '”Ohje on hyvä, jos joku toinen osaa toimia sen mukaan kysymättä mitään. Etsi epäselvä vaihe ja kirjoita sitten oma ohje.”',
  'Pyydä luokkaa ohjaamaan sinut piirtämään taululle talo. Tee juuri niin kuin sanotaan, älä yhtään enempää. Hassu tulos näyttää, mitä ohjeesta puuttui.',
  'Oppilas näyttelee tekemisen käsillään vaihe kerrallaan ja sanoo ääneen, mitä kädet tekevät. Jokaisesta liikkeestä tulee yksi käsky.');
add('3:write-a-report', 'G3-703',
  '”Uutisessa tärkein kerrotaan ensin. Lukija haluaa heti tietää, mitä tapahtui, missä ja milloin.”',
  'Kerro väärin päin: ”Lopuksi kaikki saivat mehua. Niin, ja koululle tuli palokunta näyttämään autoaan.” Mikä olisi pitänyt sanoa ensin? Tehkää siitä yksi virke, joka vastaa kolmeen kysymykseen.',
  'Oppilas kirjoittaa paperin reunaan mitä, missä ja milloin ja vastaa niihin yhdellä sanalla. Sanoista rakennetaan uutisen ensimmäinen virke.');
add('3:write-for-a-reader', 'G3-704',
  '”Sama asia kirjoitetaan eri tavalla ystävälle ja aikuiselle, jota et tunne. Mieti ensin, kuka tekstin lukee.”',
  'Sano: ”Hei, heitä se pallo tänne!” Miten kirjoittaisit saman kirjastonhoitajalle? Voisitteko, kiitos ja nimi lopussa muuttavat sävyn. Verratkaa kahta versiota taululla.',
  'Oppilas kuvittelee lukijan eteensä ja sanoo viestin ensin hänelle ääneen. Miltä alku ja loppu silloin kuulostavat?');
add('3:check-my-handwriting', 'G3-459',
  '”Tänään olet oman käsialasi tutkija. Kirjoita ensin tavalliseen tahtiin, tarkista ja valitse yksi asia, jota harjoittelet.”',
  'Kirjoita taululle sama sana kahdesti: kerran niin, että kirjaimet hyppivät, ja kerran tasaisesti. Kumpi on helpompi lukea? Miksi? Näytä, että g ja p laskeutuvat viivan alle.',
  'Yksi asia riittää. Oppilas kirjoittaa vain yhden sanan hitaasti ja vertaa sitä edelliseen. Kynän ote saa olla rento.');
// two types whose text stands in fi-aik2-weeks.js: another script for the sheets of 3. luokka only (byPack), the live packs keep theirs
// the packs are read from the built lessons (build-fi-weeks.js runs before apply-texts.js): their numbers move with the neighbour groups
const DEFS = ['../../../', '../sandp/'].map((x) => require('path').join(__dirname, x, 'frontend/content/sub-plans/defs/fi.json')).find((x) => require('fs').existsSync(x));
const packsOf = (point) => { const out = []; const walk = (o, id) => { if (!o || typeof o !== 'object') return; const me = typeof o.id === 'string' ? o.id : id; if (o.point === point && /^aik3-/.test(me)) out.push(me); for (const v of Object.values(o)) walk(v, me); }; if (DEFS) walk(JSON.parse(require('fs').readFileSync(DEFS, 'utf8')), ''); return [...new Set(out)]; };
const inPacks = (point, say, first, stuck) => { const p = (P[point] = P[point] || {}); p.byPack = p.byPack || {}; for (const s of packsOf(point)) p.byPack[s] = T(say, first, stuck); };
inPacks('2:two-meanings-in-sentences',
  '”Joillakin sanoilla on kaksi elämää. Voi on leivän päällä, mutta kissa voi myös hypätä sohvalle. Virkkeen muut sanat paljastavat, kumpaa tarkoitetaan.”',
  'Kirjoita taululle voi ja pyydä kaksi virkettä, joissa se tarkoittaa eri asiaa. Lukekaa arkin ensimmäiset virkkeet ja etsikää vihjesana, joka paljastaa merkityksen.',
  'Oppilas piirtää virkkeestä pienen kuvan. Jos kuvan voi piirtää kahdella tavalla, hän lukee virkkeen uudelleen ja etsii vihjeen.');
inPacks('2:describe-a-character',
  '”Millainen ihminen on, sen näkee siitä, mitä hän tekee. Lue ensin ja mieti sitten, mikä sana hänestä kertoo.”',
  'Kerro: ”Naapurini kantaa usein muiden kauppakassit ylös portaita.” Kysy, millainen hän on. Kirjoita ehdotukset taululle. Lue arkin ensimmäinen tehtävä ääneen. Henkilö on keksitty, ei kukaan luokasta.',
  'Kysy: ”Mitä hän tekee? Mitä hyvä ystävä sanoisi hänestä?” Vaikean sanan voit selittää yhdellä esimerkillä.');
module.exports = { loc: 'fi', points: P };
