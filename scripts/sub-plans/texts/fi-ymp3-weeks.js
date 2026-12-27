'use strict';
/**
 * Finnish sub lessons (sijaistunnit), ympäristöoppi 3. luokka: the texts by worksheet type (fi-units-world-3, 2026-12-27). Every text is true of ALL
 * pages of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as sinä, ” … ” is what is said to
 * the class. Third-graders read the sheet themselves. Nothing here asks a child about its home, its body or its family, and nothing needs water,
 * fire, magnets, a scale or a walk. One owner per type: types with a text in another fi-*-weeks.js file are not repeated. Merged by apply-texts.js.
 */
const T = (say, first, stuck) => ({ say, first, stuck });
const P = {};
const add = (point, type, say, first, stuck) => { (P[point] = P[point] || { byType: {} }).byType[type] = T(say, first, stuck); };

// --- metsä
add('3:right-to-roam', 'G3-083',
  '”Suomen metsissä saa liikkua vapaasti, vaikka metsä olisi jonkun toisen. Kaikkea siellä ei silti saa tehdä. Tänään selvitetään, missä raja kulkee.”',
  'Jaa taulu kahtia: ”saa” ja ”kysy ensin luvan”. Anna kolme esimerkkiä, vaikka sammalen kerääminen, eväiden syöminen kannolla ja lintujen katselu. Luokka osoittaa oikeaa puolta. Tilanteet luetaan arkilta kokonaan ennen kuin mitään merkitään.',
  'Kaksi kysymystä riittää: Jääkö metsään jälki? Häiritseekö se jotakuta? Jos kumpaankin vastataan ei, asia on yleensä sallittu.');
add('3:identify-meadow-plants', 'G3-213',
  '”Kasvin nimen saa selville kuin salapoliisi: yksi tuntomerkki kerrallaan. Arvaamalla se menee helposti väärin.”',
  'Leikkikää ensin ihmiskaavaa. Ajattele jotakin luokan tavaraa ja vastaa vain kyllä tai ei. Millä kysymyksellä suurin osa tavaroista putoaa pois heti? Samalla tavalla toimii kasvin määrittäminen arkilla.',
  'Oppilas peittää kasvien nimet ja katsoo ensin vain yhtä tuntomerkkiä, väriä tai lehden muotoa. Vasta sitten hän siirtyy seuraavaan.');
add('3:forest-food-web', 'G3-713',
  '”Metsässä jokainen on jonkun ruokaa tai syö jotakuta. Kun yksi laji vähenee, sen huomaa moni muukin.”',
  'Kolme vapaaehtoista seisoo rivissä: puolukka, hiiri ja kyy. Jokainen osoittaa kädellään sitä, joka hänet syö. Mitä muille tapahtuu, jos hiiri istuutuu? Muistuttakaa toisianne nuolen suunnasta ennen kuin kynä otetaan esiin.',
  'Lue nuolen kohdalla ääneen: ”menee ruoaksi eläimelle…” Silloin suunta selviää.');
add('3:sustainable-harvest', 'G3-084',
  '”Metsästä saa ottaa marjoja ja sieniä, mutta viisas kerääjä ajattelee myös ensi syksyä.”',
  'Kerro kahdesta kerääjästä: toinen vie kaiken ja repii varvut, toinen jättää osan. Miltä metsäpalsta näyttää vuoden päästä? Kun kaksi oppilasta on vastannut, siirtykää arkille: siellä mietitään, riittääkö metsästä muillekin.',
  'Numeroissa auttaa viivoitin rivin alla. Neuvoa kirjoittava voi aloittaa: ”Jätä…”');
add('3:uses-of-the-forest', 'G3-049',
  '”Katsokaa ympärillenne: kuinka moni tavara tässä huoneessa on ollut puu?”',
  'Etsikää minuutin ajan puusta tehtyjä asioita omalta paikalta käsin. Muistaako joku, että paperikin on puuta? Valitse yksi tavara ja kertokaa sen tarina lopusta alkuun, aina kantoon asti. Arkilla kuljetaan sama matka oikein päin.',
  'Mitä ei voi tehdä, ennen kuin puu on kaadettu? Tällainen kysymys auttaa löytämään vaiheiden paikat.');
add('3:camouflage', 'G3-598',
  '”Moni eläin pysyy hengissä siksi, ettei kukaan huomaa sitä. Miten se onnistuu?”',
  'Pidä vihreää kynää ensin vihreän kirjan ja sitten valkoisen paperin edessä. Kumpaan silmä tarttuu nopeammin luokan perältä? Oppilaat etsivät arkista saman ajatuksen: eläin ja paikka, jossa se katoaa näkyvistä.',
  'Oppilas siristää silmiään ja katsoo, sulautuuko eläimen väri taustaan. Mitä vähemmän eroa, sitä parempi piilo.');
// --- eläimet
add('3:five-large-predators', 'G3-021',
  '”Suomessa elää suuria petoja, jotka väistävät ihmistä. Harva on nähnyt niitä, mutta tutkijat tuntevat ne jäljistä ja tavoista.”',
  'Kirjoita taululle neljä nimeä: karhu, susi, ilves, ahma. Kerro yksi vihje, esimerkiksi: se ulvoo, se on neljästä painavin tai sillä on lyhyt häntä ja pitkät jalat. Oppilaat näyttävät sormilla, monesko nimi listalla sopii.',
  'Vihjeessä on aina yksi sana, joka ratkaisee. Oppilas alleviivaa sen ja vertaa sitä vain kahteen eläimeen kerrallaan.');
add('3:saimaa-ringed-seal', 'G3-050',
  '”Saimaannorppaa ei ole missään muualla maailmassa kuin yhdessä Suomen järvessä. Siksi sen määrä lasketaan joka talvi.”',
  'Kysy, mitä tutkija voisi laskea, jos norppa itse on veden alla. Kuunnelkaa kaksi arvausta. Näytä kaaviosta, missä vuodet ovat ja mistä luku luetaan. Sen jälkeen jokainen lukee tekstin hiljaa.',
  'Aseta paperin reuna pylvään yläpäähän ja vie se sivulle asteikkoon asti.');
add('3:species-that-came-back', 'G3-022',
  '”Kaksi suurta lintua oli kadota Suomesta. Nyt ne lentävät taas täällä. Mitä ihmiset tekivät toisin?”',
  'Levittäkää kädet niin leveälle kuin saatte. Merikotkan siivet ovat vielä paljon leveämmät. Arvatkaa, kuinka leveät! Osa löytää vastauksen arkistaan. Lukekaa sitten arkin tarina tai tehtävät puoliääneen parin kanssa, joka toinen virke kummallekin.',
  'Oppilas jakaa asiat kahteen kasaan: mikä teki linnulle pahaa, mikä teki hyvää. Vastaus löytyy jommastakummasta.');
add('3:wolf-and-dog', 'G3-928',
  '”Koira polveutuu sudesta, mutta tuhannet vuodet ihmisen kanssa ovat muuttaneet sitä. Mikä on yhä samaa?”',
  'Piirrä kaksi ympyrää, jotka menevät osittain päällekkäin. Toiseen tulee susi, toiseen koira. Luokka ehdottaa jokaiseen kohtaan yhden asian. Jätä kuva taululle, siitä on apua arkissa.',
  'Sano virke kahdesti, ensin ”susi” ja sitten ”koira” alussa. Kumpi kuulostaa todelta, vai käykö molemmat?');
add('3:migration-hibernation-dormancy', 'G3-924',
  '”Talvesta selviää monella tavalla: voi lähteä pois, voi nukkua tai voi pärjätä pakkasessa.”',
  'Sovi luokan kanssa kolme elettä: siivet, posken alle painettu käsi ja reipas marssi. Sano eläimen nimi, ja jokainen valitsee eleen. Älä kerro vielä, kuka oli oikeassa, koska arkki paljastaa sen.',
  'Mistä eläin saisi ruokaa helmikuussa? Se, joka ei saa mistään, joko lähtee tai nukkuu.');
add('3:animal-welfare', 'G3-085',
  '”Eläin ei osaa sanoa, mitä siltä puuttuu, mutta sen näkee, jos osaa katsoa.”',
  'Kerro koirasta, joka kaivaa sohvaan kuoppaa. Mitä se ehkä yrittää kertoa? Kerätkää taululle eläimen tarpeita: ruoka, vesi, tila, liike, seura, lepo. Lista jää näkyviin työn ajaksi.',
  'Käy taulun lista läpi oppilaan kanssa. Mikä kohta jää eläimeltä tilanteessa täyttämättä?');
add('3:life-cycles-compare', 'G3-393',
  '”Perhonen ja sammakko näyttävät lapsena aivan toisilta kuin aikuisena. Mitä muuta yhteistä niillä on?”',
  'Puolet luokasta esittää perhosta: käperry munaksi, mato käsillä, hiljaa kotelossa, siivet auki. Toinen puoli keksii samat neljä kuvaa sammakosta. Verratkaa, missä kohdassa liikkeet erosivat.',
  'Oppilas sanoo eläimen vaiheet ääneen järjestyksessä ja laskee ne sormilla. Virkettä verrataan sitten yhteen vaiheeseen.');
// --- keho
add('3:skeleton-muscles', 'G3-215',
  '”Ilman luita olisimme kasa lattialla, ja ilman lihaksia emme pääsisi liikkeelle.”',
  'Koukistakaa kättä hitaasti ja asettakaa toinen käsi olkavarren päälle. Mikä siellä liikkuu? Entä kun käsi ojennetaan? Näyttäkää vielä kaksi kohtaa, joista keho ei taivu.',
  'Oppilas tekee arkissa kuvatun liikkeen itse ja kertoo, mikä kohta taipui.');
add('3:way-of-the-food', 'G3-217',
  '”Omena on perillä vasta monen tunnin päästä. Mistä kaikkialta se kulkee?”',
  'Kirjoita taululle viisi nimeä sekaisin: ohutsuoli, suu, mahalaukku, paksusuoli, ruokatorvi. Luokka lukee ne ääneen, joka kierroksella hieman nopeammin. Mihin kohtaan omaa kehoa kukin kuuluu? Osoittakaa. Matkan järjestys mietitään arkilla.',
  'Kysy paikasta yksi asia: ”Tuliko ruoka tänne ennen vatsaa vai sen jälkeen?”');
// --- avaruus
add('3:planets', 'G3-394',
  '”Kahdeksan planeettaa kiertää Aurinkoa, kukin omaa rataansa. Kuka tietää, monesko Maa on?”',
  'Kahdeksan oppilasta asettuu riviin. Ovi on Aurinko. Kuiskaa jokaiselle planeetan nimi, ja luokka auttaa heidät oikeaan järjestykseen. Jos jokin jää epäselväksi, jätä se auki ja katsokaa arkista.',
  'Muistilause auttaa. Oppilas keksii kahdeksan sanaa, jotka alkavat samoilla kirjaimilla kuin planeettojen nimet.');
add('3:planets', 'G3-395',
  '”Osa planeetoista on kivipalloja, osa valtavia kaasupalloja. Tänään tutkitaan, missä ne ovat ja millaisia ne ovat.”',
  'Näytä nyrkkiä ja sano: ”Jos Maa olisi näin iso, Jupiter ei mahtuisi ovesta.” Kysy, miksi avaruuskirjan kuvassa kaikki näyttävät silti lähes yhtä suurilta. Sitten jokainen perehtyy omaan arkkiinsa.',
  'Oppilas laskee kuvasta planeettoja Auringosta poispäin ja pitää sormea paikallaan, kunnes nimi löytyy.');
add('3:models-sun-earth-moon', 'G3-916',
  '”Maa kieppuu itsensä ympäri ja kiertää samalla Aurinkoa. Kuu kiertää Maata. Eikö ketään pyörrytä?”',
  'Kolme oppilasta esittää mallin: Aurinko seisoo, Maa kiertää sitä hitaasti pyörien, Kuu yrittää pysyä Maan vierellä. Seis! Kummalla puolella Maata on nyt yö? Muut osoittavat.',
  'Kaksi nyrkkiä pöydällä riittää malliksi. Oppilas liikuttaa niitä ja sanoo, kuinka kauan yksi kierros kestää.');
add('3:why-the-seasons-change', 'G3-082',
  '”Moni aikuinenkin luulee, että kesällä Maa on lähempänä Aurinkoa. Se ei pidä paikkaansa. Katsotaan, mistä kesä oikeasti tulee.”',
  'Kallista kynää ja kuljeta sitä pöydällä olevan pallon tai penaalin ympäri niin, että kärki osoittaa koko ajan samaan seinään. Milloin kärki on kohti keskustaa, milloin siitä poispäin? Samoja asentoja etsitään arkin kuvasta.',
  'Mihin suuntaan akselin yläpää kallistuu? Aurinkoon päin tarkoittaa meillä kesää.');
add('3:people-in-space-timeline', 'G3-220',
  '”Avaruuteen on lennetty alle sata vuotta. Siinä ajassa on ehtinyt tapahtua paljon.”',
  'Laske luokan kanssa kuorossa: kymmenen, yhdeksän, kahdeksan… Kun raketti on lähtenyt, kirjoita taululle kolme vuosilukua sekaisin. Miten näkee, mikä on vanhin? Vertaa kahta viimeistä numeroa.',
  'Kun lasketaan vuosien väliä, oppilas hyppää ensin seuraavaan täyteen kymmeneen ja jatkaa siitä.');
add('3:compass-and-sun', 'G3-432',
  '”Ennen puhelimia matkaaja katsoi kompassia ja aurinkoa. Osaisimmeko mekin suunnistaa niin?”',
  'Nimetkää seinät: tuo on pohjoinen. Missä silloin on etelä? Entä itä? Kun suunnat ovat selvillä, sano ilmansuunta, ja kaikki kääntyvät sinne. Tee kolme nopeaa käännöstä ja istukaa sitten.',
  'Oppilas kirjoittaa paperin yläreunaan P ja alareunaan E. Kaksi muuta suuntaa löytyvät sen jälkeen helpommin.');
// --- aineet, energia, voimat, laitteet
add('3:states-of-matter-changes', 'G3-919',
  '”Kaikki, mihin voit koskea, on ainetta. Aine voi olla kiinteää, nestettä tai kaasua.”',
  'Luokka on ainetta. Kiinteänä seistään aivan paikallaan lähekkäin, nesteenä huojutaan, kaasuna levitetään kädet ja kierretään ympäri. Sano aineita: tiili, kaakao, lauta. Joku keksii vielä yhden. Jauho on hyvä pulma: mitä yksi jyvä on?',
  'Kysy aineesta: ”Pysyykö sen muoto, jos se siirretään toiseen astiaan?”');
add('3:changes-of-state', 'G3-719',
  '”Sama vesi voi olla jäätä, vettä tai höyryä. Sille riittää, että lämpötila muuttuu.”',
  'Kirjoita taululle neljä verbiä: sulaa, jäätyä, haihtua, tiivistyä. Kerro tapaus, vaikkapa lumi lämpimässä lapasessa tai märkä uimapuku narulla, ja anna oppilaiden valita verbi parin kanssa. Verbit jäävät taululle tueksi.',
  'Lämpeneekö vesi vai jäähtyykö se? Vastaus pudottaa pois kaksi verbiä neljästä.');
add('3:water-cycle', 'G3-385',
  '”Vesi, jota joit aamulla, on voinut sataa lumena vuorille ja uida valaan vieressä. Se ei lopu, se kiertää.”',
  'Tehkää sade sormilla: ensin naputus pulpettiin, sitten hiljaa ylös käsillä niin kuin höyry nousee, lopuksi pilvi pään päälle. Missä kohdassa vettä ei näe? Nimetkää vaiheet arkin sanoilla.',
  'Oppilas valitsee yhden pisaran ja kertoo sen matkan: ”Olin meressä. Sitten…” Puuttuva sana löytyy tarinasta.');
add('3:separate-a-mixture', 'G3-025',
  '”Joskus kaksi ainetta on joutunut sekaisin, ja ne pitäisi saada erilleen. Millä konstilla se onnistuu?”',
  'Kaada pöydälle värikyniä ja pyyhekumeja sekaisin. Miten ne saa eri kasoihin? Käsin! Entä jos osat olisivat niin pieniä, etteivät sormet saisi niistä otetta? Kuuntele arvauksia, älä kerro vastausta. Tänään mitään ei sekoiteta oikeasti, työ tehdään ajatellen ja kirjoittaen.',
  'Mikä ero aineilla on? Tarttuuko toinen magneettiin, liukeneeko toinen veteen? Ero kertoo keinon.');
add('3:water-pollution', 'G3-886',
  '”Kun vedät vessan, vesi ei katoa. Se lähtee puhdistamolle ja lopulta takaisin luontoon.”',
  'Piirrä taululle putki ja sen päähän järvi. Kysy, mitä putkeen kuuluu ja mikä sen tukkii. Kuuntele muutama arvaus ja jätä ne taululle. Lopuksi katsotaan, muuttuiko mieli arkin jälkeen.',
  'Hajoaako se veteen niin kuin vessapaperi? Jos ei hajoa, sen paikka on muualla.');
add('3:electric-circuit', 'G3-723',
  '”Sähkö on tarkka kulkija: yksikin aukko tiessä, ja lamppu pysyy pimeänä.”',
  'Luokka asettuu seisomaan piiriksi niin, että jokainen pitää kiinni naapurin hihasta tai samasta kynästä. Lähetä matkaan nyökkäys. Avaa piiri yhdestä kohdasta: pääseekö nyökkäys perille? Nyt samaa etsitään arkin kuvista ja teksteistä.',
  'Oppilas kulkee sormella pariston yhdestä päästä lampulle ja takaisin toiseen päähän. Missä sormi joutuu hyppäämään?');
add('3:energy-sources', 'G3-725',
  '”Pistorasiasta tulee sähköä, mutta mistä se tulee pistorasiaan?”',
  'Tehkää voimaloita käsillä: tuulimylly pyörii, vesi putoaa koskessa, aurinko paistaa paneeliin. Arvatkaa, millä Suomessa tehdään eniten sähköä. Kirjoita arvaus muistiin ja palatkaa siihen lopuksi. Arkilta löytyy tietoa voimaloista.',
  'Voimala tarvitsee aina jotakin, joka panee sen käyntiin. Oppilas etsii sen kuvasta tai virkkeestä ensimmäiseksi.');
add('3:energy-chains', 'G3-089',
  '”Energia ei synny tyhjästä. Se vain vaihtaa asua matkallaan lamppuun, pyörään tai patteriin.”',
  'Taputa pöytään ja kysy, mistä käden voima tuli. Ruoasta! Entä ruoka? Pellolta! Entä pelto? Kulkekaa taaksepäin, kunnes joku sanoo auringon. Samanlaisia ketjuja rakennetaan nyt arkilla.',
  'Kuvien tai vaiheiden viereen pannaan ensin vain alku ja loppu. Keskikohta selviää sen jälkeen.');
add('3:magnet-poles', 'G3-722',
  '”Magneetilla on kaksi päätä, N ja S. Toiset päät haluavat yhteen, toiset eivät siedä toisiaan.”',
  'Kaksi oppilasta on magneetteja, vasen käsi on N ja oikea S. Mitä tapahtuu, kun samat kirjaimet tulevat vastakkain? Entä eri kirjaimet? Luokka ehdottaa, pari näyttää. Kokeilkaa kolme yhdistelmää ja verratkaa niitä sitten arkkiin.',
  'Kirjoita oppilaan paperin reunaan: sama – hylkii, eri – vetää. Hän katsoo aina vain ne kaksi päätä, jotka ovat vastakkain.');
add('3:friction', 'G3-583',
  '”Toisella pinnalla liu’umme, toisella emme. Kitka on voima, joka jarruttaa, kun kaksi pintaa hankaa toisiaan.”',
  'Hierokaa kämmeniä yhteen kevyesti, sitten lujaa. Milloin ne lämpenivät? Luettele pintoja: vesiliukumäki, nurmikko, karhea kallio, vasta vahattu lattia. Peukku ylös, jos kitka on suuri. Tästä päästään arkin tilanteisiin.',
  'Kuvittele kävelyä sillä pinnalla. Pitääkö kengänpohja vai luistaako se?');
add('3:gravity-falling-balls', 'G3-218',
  '”Miksi mikään ei putoa ylöspäin? Maa vetää kaikkea luokseen, meitäkin.”',
  'Ota kaksi samanlaista paperia. Rutista toinen palloksi. Arvatkaa, kumpi ehtii ensin lattiaan, ja päästä molemmat irti samalta korkeudelta. Paino oli sama, mikä sitten erosi? Ilma. Arkissa jatketaan samalla ajatuksella.',
  'Oppilas miettii kahta asiaa erikseen: maa vetää, ilma jarruttaa. Kumpaa jälkimmäinen haittaa enemmän, leveää vai pientä?');
add('3:fair-test-ramp', 'G3-219',
  '”Hyvä koe on kuin reilu kilpailu: kaikilla on samat säännöt, ja vain yhtä asiaa muutetaan.”',
  'Kerro juoksukilpailusta, jossa toinen lähtee edeltä ja alamäkeen. Kuka voitti? Sitä ei voi tietää! Mitä pitäisi muuttaa, jotta kilpailu olisi reilu? Arkin kokeessa autot rullaavat rampilta, eikä autoja tarvita luokkaan.',
  'Oppilas kirjoittaa sivuun, mikä kokeessa vaihtui. Kaikki muu pysyi samana.');
add('3:balance-devices', 'G3-422',
  '”Keinulaudalla pieni voi nostaa ison, kunhan istuu oikeassa kohdassa.”',
  'Pane viivoitin sormen päälle ja etsi kohta, jossa se pysyy. Aseta sitten kumi toiseen päähän. Mihin sormi pitää siirtää? Kaksi oppilasta saa kokeilla, muut neuvovat. Arkin laudat toimivat samoin.',
  'Laskekaa ensin palikat kummaltakin puolelta. Jos niitä on yhtä monta, katsokaa, kumpi kasa on kauempana keskeltä.');
add('3:how-a-device-works', 'G3-428',
  '”Jokaisessa laitteessa osat tekevät yhteistyötä. Kun yksi osa lakkoilee, koko laite hiljenee.”',
  'Napsauta kuulakärkikynä auki ja kiinni. Mitä osia siinä mahtaa olla, ja mitä jousi tekee? Kolme oppilasta esittää kynän osia. Arkilla avataan pari muuta tuttua laitetta.',
  'Peitä yksi osa sormella ja kysy: ”Mitä tapahtuisi, jos tätä ei olisi?”');
add('3:controlled-by-a-program', 'G3-222',
  '”Moni kone tottelee ohjeita, jotka ihminen on kirjoittanut sille etukäteen. Niitä sanotaan ohjelmaksi.”',
  'Ole robotti. Oppilaat antavat ohjeita, joilla pääset ovelle, ja sinä tottelet kirjaimellisesti. ”Kävele” – törmäät seinään. Miten ohje pitäisi sanoa? Keksikää vielä yksi: ”Jos valo on punainen, niin…”',
  'Huomaako laite itse jotakin, vaikka liikkeen tai lämmön? Silloin ohjelma on melko varmasti mukana.');
add('3:input-processing-output', 'G3-209',
  '”Kone saa jotakin, tekee sille jotakin ja antaa jotakin takaisin. Näille kolmelle on omat nimet.”',
  'Luokka on kone, joka lisää kaksi. Sano ”viisi”, ja kaikki vastaavat ”seitsemän”. Mikä oli syöte, mikä tuloste, ja missä käsittely tapahtui? Vaihda sääntöä kerran. Pullonpalautusautomaatti toimii samalla idealla.',
  'Järjestys on aina sama: sisään, mietintä, ulos. Oppilas sanoo jokaisen kohdalla yhden näistä sanoista.');
// --- sää, kivet, kartta
add('3:weather-forecast-online', 'G3-904',
  '”Sääennustetta tarvitsee moni: lentäjä, viljelijä, retkeläinen ja se, joka miettii sadetakkia.”',
  'Kuka lukisi luokan sään? Yksi oppilas on meteorologi ja ennustaa välitunnille säätä. Kirjoita taululle kolme asiaa, jotka hyvässä ennusteessa kerrotaan: lämpötila, tuuli, sade. Samat asiat etsitään arkin ennusteesta.',
  'Oppilas ympyröi ennusteesta jokaisen luvun ja kertoo, mitä se mittaa. Sen jälkeen valinnat on helpompi perustella.');
add('3:climates-of-the-world', 'G3-865',
  '”Sää vaihtuu päivässä, mutta ilmasto on sitä, millaista jossakin on vuodesta toiseen.”',
  'Pakkaa kuviteltu laukku. Ensimmäinen matka vie aavikolle, toinen sademetsään ja kolmas napaseudulle. Mitä otetaan mukaan ja mikä jää kotiin? Kysy lopuksi, tarvitaanko aavikolla villapaitaa. Vastausta ei vielä kerrota.',
  'Onko siellä kuuma vai kylmä? Sataako siellä paljon vai vähän? Kahdella vastauksella ilmasto löytyy.');
add('3:finnish-rocks', 'G3-164',
  '”Graniitti näyttää kaukaa harmaalta tai punaiselta, mutta läheltä siinä on monta väriä. Jokainen väri on oma mineraalinsa.”',
  'Kuka on nähnyt metsässä jättikiven, joka näyttää kuin joku olisi unohtanut sen sinne? Kuunnelkaa kaksi arvausta siitä, miten se on voinut tulla paikalleen. Ottakaa värikynät esiin ja lukekaa, mitä arkilla niillä tehdään.',
  'Yksi mineraali kerrallaan: oppilas etsii ensin kaikki saman kirjaimen tai merkin kohdat.');
add('3:map-types', 'G3-888',
  '”Väärä kartta on yhtä hyödytön kuin väärä avain. Tänään valitaan tehtävään sopiva.”',
  'Heitä ilmaan tilanteita: eksyin kauppakeskuksessa, haluan tietää, missä Brasilia on, lähden melomaan. Millainen kartta auttaisi? Oppilaat kuvailevat sitä omin sanoin. Pituuksia arkilla laskettaessa kirjoitetaan välivaiheet näkyviin.',
  'Reittitehtävässä oppilas piirtää molemmat reitit eri väreillä ja kirjoittaa luvut niiden viereen.');
add('3:map-scale', 'G3-729',
  '”Lintu näkee koulun katon, ei ovea. Kartta piirretään linnun silmin, ja kaikki on siinä pienempää.”',
  'Pane pöydälle muki tai teippirulla. Miltä se näyttää suoraan ylhäältä? Yksi piirtää sen taululle, muut arvioivat. Kerro sitten, että arkin kartalla pieni mitta tarkoittaa pitkää matkaa.',
  'Oppilas laskee ruudut tai senttimetrit ääneen ja kirjoittaa jokaisen alle, montako metriä se on oikeasti.');
add('3:dutch-provinces', 'G3-071',
  '”Suomessa on 19 maakuntaa. Yhdessä niistä me olemme juuri nyt.”',
  'Jos luokassa on Suomen kartta, etsikää siitä oma maakunta ja sen naapurit. Muuten yksi oppilas piirtää taululle Suomen muodon ja muut sanovat, mihin kohtaan oma paikkakunta merkitään. Arkin numerot luetaan kartalta huolellisesti.',
  'Aloita reunoilta: mikä on aivan pohjoisessa, mikä meren keskellä? Tutut paikat auttavat löytämään naapurit.');
add('3:dutch-capitals-and-waters', 'G3-072',
  '”Suomessa on suuria kaupunkeja, tuhansia järviä ja pitkiä jokia. Mikä niistä on teille tuttu?”',
  'Pelatkaa hetki: sano kaupungin, järven tai joen nimi, ja luokka näyttää eleellä, mikä se on: katto, aallot tai kiemurteleva käsi. Oulu, Saimaa, Kemijoki, Turku, Päijänne. Siitä siirrytään kartalle.',
  'Sininen alue on järvi, sininen viiva joki, piste kaupunki. Oppilas etsii ensin oikeanlaisen merkin ja vasta sitten nimen.');
add('3:landscape-types-of-sweden', 'G3-042',
  '”Suomi ei näytä joka puolella samalta. Jos kulkisit etelästä pohjoiseen, maisema vaihtuisi ikkunan takana monta kertaa.”',
  'Istutaan junassa! Kerro, mitä ikkunasta näkyy: saaria, peltoja, järviä, vaaroja ja lopulta puuttomia lakia. Oppilaat nostavat käden, kun he arvelevat tietävänsä, missä päin Suomea ollaan. Perille päästyä avataan arkki.',
  'Kuvauksessa on aina jokin maiseman tuntomerkki: vesi, pelto, mäki tai puuttomuus. Oppilas alleviivaa sen.');
add('2:landscapes-and-animals', 'G2-029',
  '”Jokaisella eläimellä on paikka, jossa se viihtyy parhaiten. Naali ei muuttaisi saaristoon, eikä hylje tunturiin.”',
  'Neljä nurkkaa: tunturi, metsä, järvi ja saaristo. Sano eläin, ja oppilaat osoittavat nurkkaa istualtaan. Valitse muutama helppo ja yksi, josta voi olla eri mieltä. Perustelu on tärkeämpi kuin nopeus.',
  'Mitä eläin syö, ja mistä se löytää ruokansa? Paikka seuraa vastauksesta.');
add('3:where-people-live-sweden', 'G3-240',
  '”Suomessa on paljon tilaa, mutta ihmiset asuvat lähellä toisiaan. Miksi?”',
  'Kokoa kymmenen kynää pöydälle: ne ovat Suomen ihmiset. Montako kynää menisi etelään, montako pohjoiseen? Oppilaat siirtelevät ja perustelevat. Arkilta selviää, miten asia oikeasti on.',
  'Isoissa luvuissa verrataan ensin numeroiden määrää, sitten ensimmäistä numeroa.');
add('3:neighbours-and-europe', 'G3-073',
  '”Mihin maahan pääset Suomesta kävellen, mihin vain laivalla? Naapureita on ympärillämme monta.”',
  'Pyydä oppilaita kuvittelemaan, että luokka on Suomi. Mikä maa on oven takana lännessä? Entä idässä, pohjoisessa ja meren toisella puolella etelässä? Kirjoita ehdotukset taululle. Kartta kertoo, menivätkö ne oikein.',
  'Etsitään kartalta aina ensin Suomi. Siitä kuljetaan sormella naapuriin ja sanotaan suunta.');
add('3:continents-oceans', 'G3-396',
  '”Maapallosta suurin osa on merta. Maata on sen verran, että se jaetaan seitsemään maanosaan.”',
  'Kopauta pulpettia, kun kuulet maanosan, ja tee aalto, kun kuulet valtameren: Aasia, Atlantti, Afrikka, Tyynimeri, Eurooppa. Luokka tekee samoin. Lukekaa lopuksi arkin sanat läpi yhdessä.',
  'Eurooppa ja Afrikka ovat hyvä lähtöpiste. Mitä niiden vieressä on vasemmalla, mitä oikealla?');
// --- kestävä arki, liikenne, vedet
add('3:food-waste', 'G3-868',
  '”Kaupan paketeissa on kahdenlaisia päiväyksiä. Tänään selviää, mitä ne neuvovat.”',
  'Kirjoita taululle: ”parasta ennen” ja ”viimeinen käyttöpäivä”. Missä paketissa olette nähneet kumman? Mitä ne kertovat ostajalle? Anna parien pohtia puoli minuuttia ja jätä kysymys auki. Ruokaa ei maistella tänään.',
  'Oppilas katsoo, kumpi teksti paketissa on, ja vertaa vasta sen jälkeen päivämääriä.');
add('3:regional-food', 'G3-431',
  '”Osa ruoasta kasvaa omassa maassa, osa tulee laivalla toiselta puolelta maapalloa. Myös vuodenaika vaikuttaa.”',
  'Sano vuorotellen ruoka ja kuukausi: vadelma elokuussa, vadelma helmikuussa, punajuuri syyskuussa. Oppilaat vastaavat ”läheltä” tai ”kaukaa”. Mistä sen voi päätellä? Lämpö ja valo ovat hyviä syitä.',
  'Kestääkö kasvi pakkasta? Jos se tarvitsee lämpöä koko vuoden, Suomen pelto ei sille sovi.');
add('3:sustainable-shopping', 'G3-901',
  '”Halvin ei aina ole edullisin. Joskus kallis tavara kestää niin kauan, että se tulee halvaksi.”',
  'Kerro kahdesta sateenvarjosta: toinen maksaa viisi euroa ja hajoaa syksyssä, toinen maksaa viisitoista ja kestää kymmenen vuotta. Kumman luokka ostaisi, ja miksi? Voisiko varjon myös lainata? Näin punnitaan arkin ostoksia.',
  'Kysy tavarasta kolme asiaa: Kuinka kauan se kestää? Voiko sen korjata? Tarvitaanko sitä oikeasti?');
add('3:mass-production-and-resources', 'G3-202',
  '”Tavallinen T-paita on matkustanut enemmän kuin moni meistä. Seurataan sen reittiä.”',
  'Arvatkaa, mistä paita alkaa. Kaupasta? Tehtaasta? Pellolta? Esittäkää sitten neljä työtä sekaisin: ompelu, langan kehrääminen, kankaan kutominen ja puuvillan poimiminen, yksi liike jokaisesta. Nimet voi jättää taululle. Järjestys mietitään arkilla.',
  'Mitä tarvitaan, ennen kuin voidaan ommella? Oppilas kulkee askel kerrallaan taaksepäin.');
add('3:compare-transport', 'G3-430',
  '”Samaan paikkaan pääsee monella tavalla. Yksi on nopein, toinen halvin, kolmas ystävällisin luonnolle.”',
  'Kirjoita taululle neljä matkaa: kirjastoon, toiseen kaupunkiin, ulkomaille, naapuritaloon. Millä sinne kannattaisi mennä? Oppilaat vastaavat liikkeellä: poljetaan, istutaan bussissa, lennetään tai kävellään. Lue sitten ääneen, mitä arkin luvut mittaavat.',
  'Kaaviosta tai taulukosta katsotaan yhtä kulkuneuvoa kerrallaan. Sormi pysyy sen rivillä.');
add('3:climate-is-changing', 'G3-166',
  '”Sää on tämän päivän asia. Ilmastosta puhutaan, kun säitä on mitattu kymmeniä vuosia.”',
  'Sano virkkeitä: ”Eilen satoi.” ”Suomessa on kylmät talvet.” Käsi ylös, jos kyse on ilmastosta. Puhu asiasta rauhallisesti: moni aikuinen tekee töitä sen eteen, että muutos hidastuu. Lapsen ei tarvitse ratkaista sitä.',
  'Kertooko virke yhdestä päivästä vai monesta vuodesta? Siinä koko ero.');
add('3:cycling-signs-and-rules', 'G3-214',
  '”Pyöräilijä on kuljettaja, ja häntä koskevat liikenteen säännöt. Merkit kertovat, mitä missäkin saa tehdä.”',
  'Piirrä taululle kolmio, joka osoittaa alaspäin, ja kahdeksankulmio. Muistaako joku, mitä ne käskevät? Punainen kehys kieltää tai varoittaa, sininen pohja ohjaa. Lukekaa arkin tilanteet niin, että jokainen kuvittelee istuvansa satulassa.',
  'Oppilas piirtää risteyksen paperin reunaan ja itsensä siihen. Kuka tulee hänen oikealta puoleltaan?');
add('3:anticipate-traffic-dangers', 'G3-732',
  '”Kuorma-auton kuljettaja istuu korkealla, mutta aivan auton lähellä on paikkoja, joita hän ei näe. Niitä sanotaan kuolleiksi kulmiksi.”',
  'Istu tuolille ja katso suoraan eteen. Kaksi oppilasta kulkee hitaasti tuolin ohi takaa eteen. Sano ”nyt”, kun näet heidät. Missä kohdassa he olivat piilossa? Auton ympärillä piilo on paljon isompi.',
  'Jos sinä et näe kuljettajan kasvoja tai peiliä, hän ei näe sinua. Tällä säännöllä moni kohta ratkeaa.');
add('3:life-in-a-lake', 'G3-224',
  '”Järven pinta on kuin ikkuna. Mitä kaikkea sen alla elää, rannassa, keskellä ja pohjassa?”',
  'Kolme syvyyttä: kädet ylhäällä on pinta, kädet edessä keskivesi, kädet lattiaa kohti pohja. Sano ruoko, hauki, vesimittari ja simpukka. Oppilaat näyttävät, missä he uskovat sen viihtyvän. Arkin avulla arvaukset voi tarkistaa.',
  'Tarvitseeko eliö valoa, pohjaa vai avointa vettä? Tästä selviää sen paikka järvessä.');
add('3:animals-in-water', 'G3-412',
  '”Vedessä voi elää monella tavalla: toinen hengittää siellä koko ikänsä, toinen käy pinnalla haukkaamassa ilmaa.”',
  'Näyttäkää kidukset: kädet poskilla auki ja kiinni. Näyttäkää keuhkot: syvä hengitys sisään ja ulos. Sano lohi, saukko, silakka ja sorsa, ja luokka hengittää sen tavalla. Kerro vasta sitten, että jotkut vaihtavat tapaa kasvaessaan.',
  'Oppilas tarkistaa kaksi asiaa: Mikä eläin? Onko se nuori vai aikuinen?');
add('3:life-by-the-sea', 'G3-225',
  '”Itämeri on erikoinen meri. Sen vesi on niin vähän suolaista, että hauki ja turska voivat uida samassa meressä.”',
  'Vertaa: teelusikallinen suolaa litrassa vettä on melkein Itämerta, kuusi teelusikallista on valtamerta. Kuka uskaltaisi arvata, miksi se on useimmille eläimille hankalaa? Vastausta ei tarvitse löytää vielä, se kypsyy arkkia tehdessä.',
  'Onko eläin oikeastaan kotoisin järvestä vai merestä? Sen jälkeen mietitään, haittaako suola vai suolan puute.');
add('3:baltic-sea-care', 'G3-165',
  '”Itämeren pulma on liian ravinteikas vesi. Levät ahmivat ravinteita, ja muut jäävät ilman happea. Moni auttaa jo merta.”',
  'Näytä neljä liikettä sekaisin: pohjalta loppuu happi, levä kasvaa, vesi samenee, ravinteet valuvat mereen. Luokka toistaa jokaisen. Mitä arvelette, mistä kaikki alkaa? Järjestys selviää arkilla.',
  'Oppilas kysyy jokaisesta kohdasta: ”Mistä tämä johtui?” Syy tulee aina ennen seurausta.');
add('3:flower-parts', 'G3-392',
  '”Kukka ei ole vain kaunis. Jokaisella sen osalla on työ, ja lopputuloksena on siemen.”',
  'Muodostakaa kukka: yksi seisoo keskellä eminä, neljä heteinä hänen ympärillään ja uloimpina terälehdet kädet levällään. Joku lentää kimalaisena. Mihin siitepöly tarttuu? Arkista löytyvät osien oikeat nimet.',
  'Lähde ulkoreunasta kohti keskustaa. Uloimpana ovat vihreät lehdet, sisimpänä osa, josta tulee hedelmä.');
module.exports = { loc: 'fi', points: P };
