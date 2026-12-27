/**
 * _fi-units-world-3-checks-data.js: the questions of the kartoitukset of the 3. luokka units of ympäristöoppi, terveystieto, tunne- ja turvataidot
 * (batch fi-units-world-3, 2026-12-27), read by fi.units-world-3-checks.js; yhteiskunta and katsomusaineet stand in …-data-yht.js. Written for these
 * checks; none stands on a worksheet. The pupils read the questions themselves.
 *   V(true|false, 'Virke.', fig?)            oikein / väärin
 *   Q('Kysymys?', 'right | wrong | …', fig?)  a few words, the right ones first
 * What a pupil feels, how it lives at home and what it believes is never asked. A type of a year check has four questions and six sentences.
 */
'use strict';
const T = {};
const V = (yn, q, f) => ({ q, yn, f });
const Q = (q, s, f, o) => { const [right, ...wrong] = s.split('|').map((x) => x.trim()); return { q, right, wrong, f, ...o }; };
const add = (id, ...items) => { if (T[id]) throw new Error('twice ' + id); T[id] = items; };

/* 1 Jokaisenoikeudet ja metsä */
add('G3-083',
  Q('Olet telttaretkellä. Mihin tarvitset maanomistajan luvan?', 'nuotion tekemiseen | mustikoiden poimimiseen | metsässä kävelyyn'),
  Q('Haluat sammalta askarteluun. Mitä teet?', 'kysyn luvan maanomistajalta | otan vain vähän | otan sen illalla'),
  Q('Kuka saa poimia puolukoita metsästä, jota ei itse omista?', 'jokainen | vain metsän omistaja | vain aikuinen'),
  Q('Missä et saa kulkea ilman lupaa?', 'toisen ihmisen pihalla | metsäpolulla | suon pitkospuilla'),
  V(true, 'Keväällä koira pidetään metsässä aina kytkettynä.'), V(true, 'Tavallisia kukkia saa poimia metsästä ilman lupaa.'), V(true, 'Hiljaa kulkeva retkeläinen häiritsee eläimiä vähemmän kuin meluava.'),
  V(false, 'Maassa makaavan puun saa viedä kotiin ilman lupaa.'), V(false, 'Linnunpesän saa siirtää parempaan paikkaan.'), V(false, 'Samassa paikassa saa telttailla koko kesän.'));
add('G3-872',
  Q('Mistä punkki löytyy usein?', 'polvitaipeesta | kämmenestä | kynnen päältä'),
  Q('Huomaat punkin nilkassasi. Mitä teet?', 'kerron heti aikuiselle | odotan, että se putoaa | hieron siihen voidetta'),
  V(true, 'Punkki odottaa ruohikossa, että joku kulkee ohi.'), V(true, 'Punkki voi olla niin pieni, että sitä on vaikea huomata.'),
  V(false, 'Omalla pihalla ei voi olla punkkeja.'), V(false, 'Kun punkki on poistettu, ihoa ei tarvitse enää seurata.'));
add('G3-713',
  Q('Jänis syö ruohoa, ja ilves syö jäniksen. Ruoho kuivuu. Mitä ilvekselle käy lopulta?', 'sen ruoka vähenee | se alkaa syödä heinää | sen ruoka lisääntyy'),
  Q('Myyriä on tänä vuonna hyvin vähän. Kuka kärsii siitä eniten?', 'pöllö | hirvi | orava'),
  Q('Mistä ravintoketju alkaa?', 'kasvista | pedosta | linnusta'),
  Q('Ketkä tekevät kuolleista lehdistä taas multaa?', 'lierot ja sienet | jänis ja hirvi | tikka ja pöllö'),
  V(true, 'Sama eläin voi kuulua moneen ravintoketjuun.'), V(true, 'Kasvi tekee ravintonsa itse auringon valossa.'), V(true, 'Kun jäniksiä on paljon, ilves saa helpommin ruokaa.'),
  V(false, 'Ravintoketjussa nuoli osoittaa siihen, joka syödään.'), V(false, 'Jos hyönteiset häviävät, metsän linnuille jää enemmän ruokaa.'), V(false, 'Kettu ei syö marjoja.'));
add('G3-084',
  Q('Taulukossa on yhden perheen puolukkasaalis. Minä vuonna puolukkaa tuli eniten?', 'vuonna 2023 | vuonna 2022 | vuonna 2024', 'tk:vuosi,litraa;2022,35;2023,62;2024,48'),
  Q('Löydät paljon kantarelleja. Mitä teet?', 'jätän pienimmät kasvamaan | kerään ihan kaikki | potkin vanhat rikki'),
  V(true, 'Marjat poimitaan niin, ettei varpuja revitä irti.'), V(true, 'Tuntematonta sientä ei syödä.'),
  V(false, 'Jos sieni maistuu hyvältä, se ei ole myrkyllinen.'), V(false, 'Marjapensaan oksia saa katkoa, jotta poimiminen on helpompaa.'));
add('G3-598',
  Q('Miksi metsäjänis on talvella valkoinen?', 'se ei erotu lumesta | se pysyy puhtaana | se on silloin vanha'),
  Q('Nurmikolle heitettiin 20 punaista ja 20 vihreää nauhaa. Minuutissa löytyi 17 yhtä väriä ja 6 toista. Kumpia löytyi 17?', 'punaisia | vihreitä'),
  V(true, 'Kampela muistuttaa väriltään hiekkapohjaa.', 's:~kampela'), V(true, 'Täplät auttavat ilvestä piiloutumaan metsässä.'),
  V(false, 'Iso eläin ei hyödy suojaväristä.'), V(false, 'Punainen leppäkerttu piiloutuu hyvin vihreälle lehdelle.'));
add('G3-213',
  Q('Määrityskaava kysyy: ”Onko kukka keltainen?” Kasvisi kukka on valkoinen. Mitä teet?', 'seuraan ei-nuolta | seuraan kyllä-nuolta | hyppään kysymyksen yli'),
  Q('Mitä määrityskaavan lopussa on?', 'kasvin nimi | kasvin ikä | kasvin hinta'),
  V(true, 'Kahdella eri kasvilla voi olla samanvärinen kukka.'), V(true, 'Myös lehden muoto auttaa löytämään kasvin nimen.'),
  V(false, 'Jos kaksi kukkaa on samanvärisiä, kasvit ovat samaa lajia.'), V(false, 'Määrityskaava toimii, vaikka kasvia ei katso tarkasti.'));

/* 2 Suomen eläimiä */
add('G3-021',
  Q('Mikä suurpeto nukkuu talven pesässään?', 'karhu | susi | ilves'),
  Q('Mikä suurpeto metsästää usein laumassa?', 'susi | ilves | ahma'),
  Q('Mikä suurpeto on kissaeläin?', 'ilves | ahma | karhu'),
  Q('Mikä suurpeto elää meillä eniten pohjoisessa ja syö usein raatoja?', 'ahma | ilves | karhu'),
  V(true, 'Karhu syö paljon marjoja ennen talvea.'), V(true, 'Ilves hiipii hiljaa saaliinsa lähelle.'), V(true, 'Villi suurpeto väistää yleensä ihmistä.'),
  V(false, 'Karhu on petoeläin, joten se ei syö kasveja.'), V(false, 'Susi tulee mielellään ihmisen lähelle.'), V(false, 'Ahma nukkuu talviunta niin kuin karhu.'));
add('G3-050',
  Q('Mihin saimaannorppa kaivaa pesän poikaselleen?', 'lumeen jään päälle | hiekkaan rannalle | puun juurelle metsään'),
  Q('Miksi Saimaalla rajoitetaan keväällä verkkokalastusta?', 'kuutti voi takertua verkkoon | verkko jäätyisi kiinni | kalat nukkuvat keväällä'),
  V(true, 'Norppa nousee pintaan hengittämään.'), V(true, 'Vähäluminen talvi on norpan poikaselle vaikea.'),
  V(false, 'Norppa on kala, koska se elää vedessä.'), V(false, 'Saimaannorppia elää myös Itämeressä.'));
add('G3-022',
  Q('Mikä oli laulujoutsenelle vaarallisinta ennen kuin se rauhoitettiin?', 'metsästys | talven lumi | hauet'),
  Q('Miksi merikotkille vietiin ennen talvella ruokaa?', 'kaloissa oli ympäristömyrkkyjä | kotkat eivät osanneet kalastaa | niistä haluttiin kesyjä'),
  V(true, 'Rauhoitettua lintua ei saa metsästää.'), V(true, 'Laulujoutsen on Suomen kansallislintu.'),
  V(false, 'Melkein kadonnut laji ei voi enää lisääntyä.'), V(false, 'Rauhoitetun linnun pesästä saa ottaa yhden munan.'));
add('G3-924',
  Q('Mikä eläin vaipuu talveksi horrokseen?', 'siili | hirvi | kettu'),
  Q('Mikä eläin on talven kohmeessa?', 'sammakko | orava | jänis'),
  Q('Mikä eläin nukkuu talviunta ja voi herätä kesken talven?', 'karhu | sammakko | hirvi'),
  Q('Mikä lintu muuttaa talveksi etelään?', 'kurki | harakka | talitiainen'),
  V(true, 'Horroksessa siilin sydän lyö hyvin hitaasti.'), V(true, 'Orava syö talvella siemeniä, joita se on piilottanut.'), V(true, 'Moni lintu muuttaa, koska ruoka loppuu talvella.'),
  V(false, 'Talviunessa karhu on yhtä kylmä kuin lumi.'), V(false, 'Kohmeinen sammakko on kuollut.'), V(false, 'Talitiainen muuttaa talveksi etelään.'));
add('G3-393',
  Q('Kumpi on ensin toukka ja sitten kotelo?', 'perhonen | sammakko'),
  Q('Mikä nuijapäällä on, mutta aikuisella sammakolla ei?', 'pyrstö | silmät | suu', 's:su/grodyngel'),
  V(true, 'Sekä perhosen että sammakon elämä alkaa munasta.'), V(true, 'Nuori nuijapää hengittää kiduksilla.'),
  V(false, 'Kotelossa toukka lepää eikä muutu.'), V(false, 'Nuijapää muuttuu kotelossa sammakoksi.'));
add('G3-085',
  Q('Koira on ollut yksin koko päivän ja haukkuu. Mitä siltä puuttuu?', 'seuraa ja liikuntaa | uusi panta | saippuapesu'),
  Q('Kanalassa on korkealla orsi. Mihin kana tarvitsee sitä?', 'nukkumiseen | munimiseen | juomiseen'),
  V(true, 'Poro kaivaa talvella jäkälää lumen alta.'), V(true, 'Kana kuopii maata, koska se etsii ruokaa.'),
  V(false, 'Kun eläin saa ruokaa ja vettä, se ei tarvitse muuta.'), V(false, 'Lehmä viihtyy parhaiten aivan yksin.'));

/* 3 Ihmisen keho ja hyvinvointi */
add('G3-215',
  Q('Mikä luu suojaa aivoja?', 'kallo | kylkiluu | lonkkaluu'),
  Q('Nostat lasin suulle. Mikä nivel taipuu silloin eniten?', 'kyynärpää | polvi | nilkka'),
  Q('Mitkä luut suojaavat sydäntä ja keuhkoja?', 'kylkiluut | sormiluut | reisiluut'),
  Q('Mitä lihas tekee, kun se vetää luuta?', 'se lyhenee | se pitenee | se muuttuu luuksi'),
  V(true, 'Lihas osaa vetää mutta ei työntää.'), V(true, 'Nivel on aina luiden välissä.'), V(true, 'Luut kasvavat lapsen mukana.'),
  V(false, 'Selkäranka on yksi pitkä luu.'), V(false, 'Murtunut luu ei voi enää parantua.'), V(false, 'Vauvalla ei ole vielä luita.'));
add('G3-216',
  Q('Mistä pulssin tuntee helposti?', 'ranteesta | nenästä | polvesta'),
  Q('Laskit 20 sykäystä 15 sekunnissa. Montako sykäystä tulee minuutissa?', '80 sykäystä | 40 sykäystä | 35 sykäystä'),
  V(true, 'Sydän lyö levossa hitaammin kuin juostessa.'), V(true, 'Sydän on lihas, joka pumppaa verta.'),
  V(false, 'Sydän pysähtyy, kun ihminen nukkuu.'), V(false, 'Jos syke nousee juostessa, on sairas.'));
add('G3-023',
  Q('Mitä keho ottaa keuhkoissa ilmasta?', 'happea | hiilidioksidia | pölyä'),
  Q('Mitä tietä ilma kulkee keuhkoihin?', 'henkitorvea pitkin | ruokatorvea pitkin | mahalaukun kautta'),
  V(true, 'Nenä lämmittää ja puhdistaa ilmaa.'), V(true, 'Uloshengitetyssä ilmassa on enemmän hiilidioksidia kuin ulkoilmassa.'),
  V(false, 'Keuhkot ovat kaksi tyhjää ilmapalloa.'), V(false, 'Juostessa keho tarvitsee happea yhtä vähän kuin nukkuessa.'));
add('G3-217',
  Q('Missä ravinto siirtyy vereen?', 'ohutsuolessa | ruokatorvessa | suussa'),
  Q('Minne ruoka menee mahalaukusta?', 'ohutsuoleen | ruokatorveen | henkitorveen'),
  V(true, 'Ruoansulatus alkaa jo suussa.'), V(true, 'Ruokatorven lihakset työntävät ruokaa eteenpäin.'),
  V(false, 'Syöty ruoka katoaa mahalaukussa.'), V(false, 'Ruoka putoaa mahalaukkuun, siksi pää alaspäin ei voi niellä.'));
add('G3-604',
  Q('Lapsi nukahtaa kello 21 ja herää kello 7. Montako tuntia hän nukkuu?', '10 tuntia | 9 tuntia | 14 tuntia'),
  Q('Mikä auttaa nukahtamaan?', 'puhelin pois ajoissa | peli sängyssä | tölkki energiajuomaa'),
  V(true, 'Unen aikana aivot järjestävät päivän asioita.'), V(true, 'Myös kävely kouluun on liikuntaa.'),
  V(false, 'Yhdeksänvuotiaalle riittää yhtä lyhyt uni kuin aikuiselle.'), V(false, 'Väsynyt lapsi oppii yhtä hyvin kuin levännyt.'));
add('G3-087',
  Q('Missä vauva kasvaa ennen syntymää?', 'kohdussa | mahalaukussa | keuhkoissa'),
  Q('Mistä uusi elämä alkaa?', 'munasolusta ja siittiöstä | pelkästä siittiöstä | verestä ja maidosta'),
  V(true, 'Kohdussa vauva saa ravintoa napanuoran kautta.'), V(true, 'Raskaus kestää noin yhdeksän kuukautta.'),
  V(false, 'Vauva hengittää kohdussa ilmaa.'), V(false, 'Vauva kasvaa samassa paikassa, johon ruoka menee.'));

/* 4 Turvataidot ja ensiapu */
add('G3-953',
  Q('Mitä tämä merkki kertoo?', 'aine on myrkyllistä | aine syttyy helposti | aine on vanhaa', 's:n1:g-doodshoofd'),
  Q('Pikkulapsi maistoi pihan marjoja ja voi hyvin. Mihin aikuinen soittaa ensin?', 'Myrkytystietokeskukseen | poliisille | apteekkiin'),
  Q('Ihminen on niellyt ainetta eikä herää. Mihin soitat?', 'numeroon 112 | Myrkytystietokeskukseen | kaverille'),
  Q('Mistä tämä merkki varoittaa?', 'aine syttyy helposti | aine on myrkyllistä | aine on kuumaa', 's:n1:g-vlam'),
  V(true, 'Kielon marjat ovat myrkyllisiä.'), V(true, 'Pesuaine pidetään aina omassa pullossaan.'), V(true, 'Outoa pulloa ei avata, vaan siitä kerrotaan aikuiselle.'),
  V(false, 'Myrkyllisen aineen tunnistaa pahasta hajusta.'), V(false, 'Vitamiineja voi syödä niin monta kuin haluaa.'), V(false, 'Pesuainetta niellyt lapsi pitää saada oksentamaan.'));
add('G3-728',
  Q('Kumpi on hyvä salaisuus?', 'yllätysjuhla, joka paljastuu pian | lahja, josta ei saa kertoa koskaan'),
  Q('Aikuinen sanoo: ”Tästä et kerro kenellekään.” Asia tuntuu pahalta. Mitä teet?', 'kerron toiselle aikuiselle | pidän asian omana tietonani | odotan, että se unohtuu'),
  V(true, 'Pahasta salaisuudesta saa kertoa, vaikka olisi luvannut olla hiljaa.'), V(true, 'Hyvä salaisuus ilahduttaa, kun se paljastuu.'),
  V(false, 'Jos ensimmäinen aikuinen ei kuuntele, asiasta ei kannata enää puhua.'), V(false, 'Pahasta salaisuudesta on syyttäminen lasta itseään.'));
add('G3-876',
  Q('Mikä on painostamista?', '”Et ole kaverini, jos et tule.” | ”Haluatko tulla mukaan?” | ”Sano, jos haluat lopettaa.”'),
  Q('Kaveri haluaa rakennustyömaalle. Miten sanot ei ja ehdotat muuta?', '”En tule. Mennään puistoon.” | ”No, ihan vähän vain.” | ”Mennään kahdestaan.”'),
  V(true, 'Pelkkä ”ei” riittää, syytä ei ole pakko kertoa.'), V(true, 'Saan muuttaa mieltäni, vaikka olen jo sanonut joo.'),
  V(false, 'Hyvä kaveri tekee samoin kuin muut, vaikka ei haluaisi.'), V(false, 'Pyyntö ja painostus ovat sama asia.'));
add('G3-969',
  Q('Mikä on kiusaamista?', 'Samaa lasta haukutaan joka päivä. | Kaksi lasta kinaa pallosta kerran. | Joku töytäisee toista vahingossa.'),
  Q('Luokan viestiryhmään tulee ilkeä kuva luokkakaverista. Mitä teet?', 'näytän sen aikuiselle | lähetän sen eteenpäin | vastaan ilkeästi'),
  V(true, 'Kiusatun viereen voi mennä, vaikkei osaisi sanoa mitään.'), V(true, 'Jatkuva yksin jättäminen on kiusaamista.'),
  V(false, 'Kiusattu on itse syypää kiusaamiseen.'), V(false, 'Netissä tapahtuva kiusaaminen ei kuulu koululle.'));
add('G3-882',
  Q('Mitä et kerro netissä vieraalle?', 'missä käyn koulua | mistä pelistä pidän | mikä on lempivärini'),
  Q('Viestissä lukee: ”Voitit puhelimen! Anna salasana heti.” Mikä viesti on?', 'huijaus | oikea palkinto | koulun tiedote'),
  V(true, 'Huijausviesti yrittää saada toimimaan kiireellä.'), V(true, 'Ennen kuin jaan kuvan kaverista, kysyn aina luvan.'),
  V(false, 'Profiilikuvasta näkee, kuka netissä kirjoittaa.'), V(false, 'Salasanan voi antaa parhaalle kaverille.'));

/* 5 Avaruus ja vuodenajat */
add('G3-394',
  Q('Mikä planeetta on Maan ja Jupiterin välissä?', 'Mars | Venus | Saturnus'),
  Q('Mikä näistä on jättiläisplaneetta?', 'Saturnus | Merkurius | Mars'),
  V(true, 'Merkurius on lähimpänä Aurinkoa.'), V(true, 'Jupiter on aurinkokunnan suurin planeetta.'),
  V(false, 'Aurinko on planeetta.'), V(false, 'Kaukana Auringosta planeetan vuosi on lyhyt.'));
add('G3-916',
  Q('Kuinka kauan Maa kiertää Auringon ympäri?', 'vuoden | kuukauden | vuorokauden'),
  Q('Mistä päivä ja yö tulevat?', 'Maa pyörii itsensä ympäri | Kuu peittää Auringon | Aurinko sammuu illalla'),
  Q('Mikä kiertää Maata?', 'Kuu | Aurinko | Venus'),
  Q('Miksi Kuu loistaa?', 'Aurinko valaisee sen | se hehkuu itse | tähdet valaisevat sen'),
  V(true, 'Kun meillä on yö, jossain muualla on päivä.'), V(true, 'Kuu kiertää Maan noin kuukaudessa.'), V(true, 'Aurinko on yksi tähdistä.'),
  V(false, 'Aurinko kiertää Maan joka päivä.'), V(false, 'Kuuta ei voi nähdä päivällä.'), V(false, 'Maa on suurempi kuin Aurinko.'));
add('G3-082',
  Q('Miksi Suomessa on kesällä lämmintä?', 'pohjoinen puoli kallistuu Aurinkoon päin | Maa on lähempänä Aurinkoa | Aurinko hehkuu silloin kuumempana'),
  Q('Suomessa on joulukuu. Mikä vuodenaika on Australiassa?', 'kesä | talvi | syksy'),
  V(true, 'Maan akseli on vinossa.'), V(true, 'Rovaniemen pohjoispuolella on kesällä öitä, jolloin aurinko ei laske.'),
  V(false, 'Talvella Maa on kauimpana Auringosta.'), V(false, 'Kesä on samaan aikaan joka puolella maailmaa.'));
add('G3-220',
  Q('Laika-koira lensi avaruuteen vuonna 1957 ja ensimmäinen ihminen vuonna 1961. Montako vuotta oli välissä?', '4 vuotta | 6 vuotta | 14 vuotta'),
  Q('Mikä tapahtui ensin?', 'ensimmäinen satelliitti kiersi Maata | ihminen käveli Kuussa | avaruusasema rakennettiin'),
  V(true, 'Kuussa on käynyt ihmisiä.'), V(true, 'Avaruusasemalla asutaan kuukausia kerrallaan.'),
  V(false, 'Ihminen on käynyt Marsissa.'), V(false, 'Avaruudessa voi hengittää ilman avaruuspukua.'));
add('G3-432',
  Q('Mihin suuntaan kompassin neulan merkitty pää osoittaa?', 'pohjoiseen | etelään | kävelijän suuntaan'),
  Q('Kello on 12 keskellä päivää. Missä suunnassa aurinko on Suomessa?', 'etelässä | idässä | pohjoisessa'),
  V(true, 'Aurinko nousee idän puolelta.'), V(true, 'Kun katsot pohjoiseen, itä on oikealla.'),
  V(false, 'Illalla aurinko laskee itään.'), V(false, 'Magneetti kompassin vieressä ei vaikuta neulaan.'));

/* 6 Aineet, seokset ja veden kierto */
add('G3-919',
  Q('Mikä näistä on huoneessa neste?', 'ruokaöljy | sokeri | ilma'),
  Q('Kaadat ainetta kannusta lasiin, ja se ottaa lasin muodon. Pinta jää tasaiseksi. Mikä aine on?', 'neste | kaasu | kiinteä aine'),
  V(true, 'Hiekka on kiinteää ainetta, vaikka sitä voi kaataa.'), V(true, 'Ilma on kaasua, ja se vie tilaa.'),
  V(false, 'Tyhjässä lasissa ei ole yhtään mitään.'), V(false, 'Jauho on neste, koska se valuu.'));
add('G3-719',
  Q('Lätäkkö katoaa aurinkoisena päivänä. Mitä vesi tekee?', 'haihtuu | tiivistyy | jäätyy'),
  Q('Kylmän lasin pintaan tulee pisaroita. Mitä vesihöyry tekee?', 'tiivistyy | haihtuu | sulaa'),
  Q('Missä lämpötilassa vesi alkaa jäätyä?', '0 asteessa | 10 asteessa | 100 asteessa'),
  Q('Jääpala jää lämpimälle pöydälle. Mitä sille tapahtuu ensin?', 'se sulaa | se tiivistyy | se jäätyy'),
  V(true, 'Jää ja vesihöyry ovat samaa ainetta.'), V(true, 'Märkä pyykki kuivuu, koska vesi haihtuu.'), V(true, 'Kylmään ikkunaan voi tiivistyä vettä.'),
  V(false, 'Haihtunut vesi on kadonnut maailmasta.'), V(false, 'Vesi haihtuu vasta, kun se kiehuu.'), V(false, 'Kylmän lasin pisarat ovat vuotaneet lasin läpi.'));
add('G3-385',
  Q('Mikä saa veden haihtumaan järvestä?', 'auringon lämpö | kuun valo | kalojen uinti'),
  Q('Mistä pilvi syntyy?', 'tiivistyneestä vesihöyrystä | tehtaiden savusta | kylmästä tuulesta'),
  Q('Minne puron vesi päätyy lopulta?', 'järveen tai mereen | avaruuteen | pilveen suoraan'),
  Q('Merestä haihtuu vettä. Mitä suolalle tapahtuu?', 'se jää mereen | se nousee pilveen | se muuttuu vedeksi'),
  V(true, 'Juomavesi on voinut joskus olla merivettä.'), V(true, 'Lumisade kuuluu veden kiertokulkuun.'), V(true, 'Osa sadevedestä imeytyy maahan.'),
  V(false, 'Pilvessä ei ole vettä, jos ei sada.'), V(false, 'Sateessa syntyy vettä, jota ei ole ennen ollut.'), V(false, 'Talvella veden kiertokulku pysähtyy.'));
add('G3-024',
  Q('Mikä näistä liukenee veteen?', 'sokeri | hiekka | ruokaöljy'),
  Q('Veteen kaadettiin ruokaöljyä. Mitä tapahtui?', 'öljy jäi pinnalle | öljy liukeni | öljy painui pohjaan', 's:~mix-oljy'),
  V(true, 'Liuennut suola on vedessä, vaikka sitä ei näe.'), V(true, 'Sokeri liukenee lämpimään veteen nopeammin kuin kylmään.'),
  V(false, 'Liuennut sokeri on kadonnut.'), V(false, 'Kaikki valkoiset jauheet liukenevat veteen.'));
add('G3-025',
  Q('Hiekan seassa on rautanauloja. Millä erotat ne helpoimmin?', 'magneetilla | suodattimella | haihduttamalla'),
  Q('Suola on liuennut veteen. Miten saat suolan takaisin?', 'annan veden haihtua | suodatan veden | käytän magneettia'),
  V(true, 'Suodatinpaperi pysäyttää hiekan mutta päästää veden läpi.'), V(true, 'Korkinpalat voi nostaa veden pinnalta, koska ne kelluvat.'),
  V(false, 'Liuennut suola jää suodatinpaperiin.'), V(false, 'Magneetti erottaa hiekasta myös alumiinin.'));
add('G3-886',
  Q('Mitä vessanpönttöön saa laittaa?', 'vessapaperia | vanupuikon | kosteuspyyhkeen'),
  Q('Minne vanhat lääkkeet viedään?', 'apteekkiin | viemäriin | biojätteeseen'),
  V(true, 'Paistinrasva voi tukkia viemärin.'), V(true, 'Jätevesi puhdistetaan ennen kuin se lasketaan vesistöön.'),
  V(false, 'Puhdistamosta tuleva vesi on valmista juomavettä.'), V(false, 'Pönttöön heitetty vanupuikko liukenee veteen.'));

/* 7 Tuli, sähkö ja energia */
add('G3-423',
  Q('Palavan kynttilän päälle pannaan lasipurkki, ja liekki sammuu. Mikä loppui?', 'happi | lämpö | steariini'),
  Q('Metsäpalon edestä kaadetaan puita. Mitä tulelta viedään?', 'palavaa ainetta | happea | lämpöä'),
  V(true, 'Tuli sammuu, kun yksi palamisen ehdoista puuttuu.'), V(true, 'Vesi jäähdyttää palavaa puuta.'),
  V(false, 'Kuumassa paikassa tuli palaa ilman happea.'), V(false, 'Puhaltaminen sammuttaa nuotion hiilet.'));
add('G3-424',
  Q('Paistinpannussa palaa rasva. Miten aikuinen sammuttaa sen?', 'panee kannen päälle | kaataa vettä | puhaltaa liekkiin'),
  Q('Huoneessa palaa. Mitä lapsi tekee ensin?', 'varoittaa muita ja menee ulos | etsii sammuttimen | kerää lelunsa'),
  Q('Kotona palaa. Mistä soitat numeroon 112?', 'ulkoa turvasta | palavasta huoneesta | sängyn alta'),
  Q('Milloin voit sulkea hätäpuhelun?', 'kun saan luvan | kun olen sanonut nimeni | kun kuulen sireenin'),
  V(true, 'Kun omassa kodissa palaa, lähdetään ulos, vaikka tavarat jäävät.'), V(true, 'Savuisessa huoneessa mennään matalana.'), V(true, 'Sammutuspeite estää happea pääsemästä tuleen.'),
  V(false, 'Rasvapalo sammuu parhaiten vedellä.'), V(false, 'Lapsen tehtävä on sammuttaa tulipalo.'), V(false, 'Kun olen ulkona, voin palata hakemaan puhelimen.'));
add('G3-607',
  Q('Rappukäytävässä on savua, mutta omassa kodissa ei pala. Mitä teet?', 'pysyn kotona ja pidän oven kiinni | juoksen portaat alas | menen alas hissillä'),
  Q('Montako reittiä ulos kodista suunnitellaan?', 'ainakin kaksi | yksi | ei yhtään'),
  V(true, 'Kodin väki sopii etukäteen kokoontumispaikan.'), V(true, 'Palovaroitin kuuluu kaikkiin koteihin.'),
  V(false, 'Tulipalossa hissi on nopein ja turvallisin.'), V(false, 'Palovaroitin sammuttaa tulen.'));
add('G3-723',
  Q('Syttyykö lamppu?', 'ei, virtapiirissä on aukko | kyllä, paristo riittää | kyllä, johtoa on tarpeeksi', 's:3:kretsglapp'),
  Q('Virtapiirissä on aukko. Mitä siihen pannaan, että lamppu syttyy?', 'metallinen klemmari | pyyhekumi | puutikku'),
  V(true, 'Virta kulkee vain suljetussa piirissä.'), V(true, 'Tähän virtapiiriin syttyy valo.', 's:3:kretsok'),
  V(false, 'Yksi johto pariston ja lampun välillä riittää.'), V(false, 'Muovi johtaa sähköä yhtä hyvin kuin metalli.'));
add('G3-724',
  Q('Laitteen johdon kuori on rikki. Mitä teet?', 'en koske ja kerron aikuiselle | teippaan sen itse | käytän sitä varovasti'),
  Q('Missä hiustenkuivaajaa ei saa käyttää?', 'kylpyammeessa | peilin edessä | sängyn vieressä'),
  V(true, 'Pistoke irrotetaan pistokkeesta vetämällä, ei johdosta.'), V(true, 'Maahan pudonneesta sähkölinjasta pysytään kaukana.'),
  V(false, 'Märkä käsi ei haittaa, kun kytkee laitteen seinään.'), V(false, 'Laturin päälle voi panna peiton, koska se ei kuumene.'));
add('G3-725',
  Q('Mikä voimala tekee sähköä polttamatta mitään?', 'tuulivoimala | hiilivoimala | puuta käyttävä voimala'),
  Q('Mikä pyörittää vesivoimalan koneita?', 'virtaava vesi | kuuma höyry | tuuli', 's:su/wasserkraftwerk'),
  V(true, 'Aurinkopaneeli tuottaa pimeänä talvipäivänä vain vähän sähköä.'), V(true, 'Tuuli ei lopu, vaikka siitä tehdään sähköä.'),
  V(false, 'Sähkö syntyy pistorasiassa.'), V(false, 'Suomessa sähköä ei tehdä tuulella.'));

/* 8 Voima, magneetit ja rakenteet */
add('G3-585',
  Q('Mikä näistä tarttuu magneettiin?', 'rautanaula | alumiinifolio | hopeasormus'),
  Q('Mikä näistä ei tartu magneettiin?', 'kuparilanka | teräsruuvi | rautainen kattila'),
  Q('Magneetti vetää naulaa paperin läpi. Mitä se osoittaa?', 'veto ulottuu paperin läpi | paperissa on rautaa | naula on magneetti'),
  Q('Kokeilit kymmentä esinettä. Mikä on päätelmä?', 'Rautaesineet tarttuivat. | Koe oli hauska. | Magneetti on hyvä keksintö.'),
  V(true, 'Teräs tarttuu magneettiin, koska siinä on rautaa.'), V(true, 'Jääkaapin oveen tarttuu magneetti, joten ovessa on rautaa.'), V(true, 'Magneetti vetää klemmaria, vaikka ne eivät vielä kosketa.'),
  V(false, 'Magneetti tarttuu kaikkiin metalleihin.'), V(false, 'Tarpeeksi iso magneetti vetää myös puuta.'), V(false, 'Jos esine kiiltää, se tarttuu magneettiin.'));
add('G3-722',
  Q('Mitä nämä magneetit tekevät?', 'hylkivät toisiaan | vetävät toisiaan | eivät mitään', 's:o3:mag-nn'),
  Q('Mitä magneetit tekevät tässä asennossa?', 'vetävät toisiaan | hylkivät toisiaan | eivät mitään', 's:o3:mag-ns'),
  V(true, 'Jokaisessa magneetissa on N-kohtio ja S-kohtio.'), V(true, 'Magneetti vetää voimakkaimmin päistään.'),
  V(false, 'Kaksi samaa kohtiota vetää toisiaan puoleensa.'), V(false, 'Kun magneetin katkaisee, toinen pala on pelkkää N-kohtiota.'));
add('G3-583',
  Q('Liukkaalle pihalle ripotellaan hiekkaa. Mitä kitkalle tapahtuu?', 'se kasvaa | se pienenee | se katoaa'),
  Q('Milloin pienestä kitkasta on hyötyä?', 'kun luistelen | kun jarrutan pyörää | kun kävelen jäisellä pihalla'),
  V(true, 'Kitka hidastaa liikettä.'), V(true, 'Urat kengänpohjassa lisäävät kitkaa.'),
  V(false, 'Ilman kitkaa kävely olisi helpompaa.'), V(false, 'Öljy lisää kitkaa pyörän ketjussa.'));
add('G3-218',
  Q('Pudotat ison ja pienen kivikuulan yhtä aikaa samalta korkeudelta. Mitä tapahtuu?', 'ne osuvat maahan yhtä aikaa | iso osuu selvästi ensin | pieni osuu selvästi ensin'),
  Q('Paperiarkki rutistetaan palloksi. Miten se putoaa nyt?', 'nopeammin kuin sileä arkki | hitaammin kuin sileä arkki | yhtä hitaasti kuin höyhen'),
  V(true, 'Ilma jarruttaa höyhenen putoamista.'), V(true, 'Painovoima vetää palloa, vaikka pallo on ilmassa.'),
  V(false, 'Iso kivi putoaa paljon nopeammin kuin pieni kivi.'), V(false, 'Painovoima lakkaa, kun hyppäät ilmaan.'));
add('G3-422',
  Q('Keinulaudan kummallakin puolella on 2 palikkaa yhtä kaukana keskeltä. Miten lauta asettuu?', 'suoraan | vasen puoli alas | oikea puoli alas'),
  Q('Iso ja pieni lapsi keinuvat laudalla. Minne iso istuu, että lauta on tasapainossa?', 'lähemmäs keskikohtaa | aivan laudan päähän | pienen lapsen viereen'),
  V(true, 'Yksi palikka kaukana keskeltä voi pitää tasapainossa kaksi lähempänä olevaa.'), V(true, 'Kun palikkaa siirtää ulommas, sen puoli laskee.'),
  V(false, 'Kun kummallakin puolella on kaksi palikkaa, niiden paikalla laudalla ei ole väliä.'), V(false, 'Keinulaudassa paikalla ei ole väliä, paino ratkaisee.'));

/* 9 Laitteet, jotka toimivat ohjeilla */
add('G3-428',
  Q('Taskulampusta puuttuu paristo. Mitä tapahtuu?', 'valo ei syty | valo on himmeä | valo vilkkuu'),
  Q('Mitä soittokellon vasara tekee?', 'lyö kelloon | antaa virtaa | painaa nappia'),
  Q('Millä osalla taskulampun valo sytytetään?', 'katkaisimella | linssillä | kuorella'),
  Q('Mikä on taskulampun heijastimen tehtävä?', 'suunnata valo eteenpäin | tehdä sähköä | suojata paristoa vedeltä'),
  V(true, 'Jos yksi tärkeä osa puuttuu, laite ei toimi.'), V(true, 'Paristo antaa laitteelle sähköä.'),
  V(false, 'Pariston voi panna taskulamppuun miten päin tahansa.'), V(false, 'Laite toimii, kun osat ovat samassa laatikossa.'));
add('G3-222',
  Q('Pihavalo syttyy, kun joku kävelee ohi. Mikä osa huomaa kävelijän?', 'liiketunnistin | lamppu | johto'),
  Q('Mikä näistä toimii ilman ohjelmaa?', 'vasara | pesukone | robotti-imuri'),
  Q('Kaupan ovi aukeaa itse. Mikä ohje siihen sopii?', 'Jos joku tulee lähelle, avaa ovi. | Jos kaupassa on tarjous, avaa ovi. | Jos on yö, avaa ovi.'),
  Q('Kuka on tehnyt pesukoneen ohjelman?', 'ihminen | kone itse | pesuaine'),
  V(true, 'Liikennevaloja ohjaa ohjelma.'), V(true, 'Ohjelma tekee sen, mitä sen ohjeissa on.'),
  V(false, 'Ohjelmoitu laite toimii ilman ohjeita.'), V(false, 'Ohjelma löytyy tietokoneesta mutta ei pesukoneesta.'));
add('G3-209',
  Q('Panet tyhjän pullon palautusautomaattiin. Mikä pullo on automaatille?', 'syöte | käsittely | tuloste'),
  Q('Palautusautomaatista tulee kuitti. Mikä kuitti on?', 'tuloste | syöte | käsittely'),
  Q('Palautat 3 pulloa. Yhden pantti on 20 senttiä. Paljonko saat?', '60 senttiä | 23 senttiä | 30 senttiä'),
  Q('Automaatti lukee pullon viivakoodin ja laskee pantin. Mikä vaihe se on?', 'käsittely | syöte | tuloste'),
  V(true, 'Kun painat näppäintä, tietokone saa syötteen.'), V(true, 'Tulostin tarvitsee syötteen ennen kuin se tulostaa.'),
  V(false, 'Valo tai ääni ei voi olla tuloste.'), V(false, 'Laite antaa tulosteen ennen syötettä.'));

/* 10 Sää, ilmasto ja kallioperä */
add('G3-864',
  Q('Taulukossa on kolmen päivän lämpötila. Milloin oli lämpimintä?', 'tiistaina | maanantaina | keskiviikkona', 'tk:päivä,astetta;maanantai,4;tiistai,7;keskiviikko,2'),
  Q('Miksi lämpötila mitataan joka päivä samaan aikaan?', 'tuloksia voi verrata | mittari ei väsy | silloin ei sada'),
  V(true, 'Pylväskaaviosta näkee nopeasti, mikä päivä oli sateisin.'), V(true, 'Ulkolämpömittari ripustetaan varjoon.'),
  V(false, 'Jos ei satanut, taulukkoon ei merkitä mitään.'), V(false, 'Auringossa mittari näyttää oikean ilman lämpötilan.'));
add('G3-904',
  Q('Ennuste: 12 astetta, kova tuuli ja sadetta koko päivän. Mitä puet?', 'sadetakin | hellehatun | uimapuvun'),
  Q('Kuka tarvitsee tuuliennustetta työssään eniten?', 'kalastaja merellä | kaupan myyjä | kirjastonhoitaja'),
  V(true, 'Huomisen ennuste osuu paremmin kuin kahden viikon päähän tehty.'), V(true, 'Ennuste tehdään mittausten avulla.'),
  V(false, 'Sääennuste on lupaus.'), V(false, 'Helsingin sääennuste kertoo myös Rovaniemen sään.'));
add('G3-865',
  Q('Mikä lause kertoo ilmastosta?', 'Täällä on kylmät talvet. | Tänään sataa. | Eilen tuuli kovaa.'),
  Q('Paikassa ei sada juuri koskaan, ja päivät ovat kuumia. Mikä paikka on?', 'aavikko | sademetsä | napaseutu'),
  Q('Missä on lämmintä ja sataa paljon ympäri vuoden?', 'sademetsässä | napaseudulla | aavikolla'),
  Q('Miten ilmasto saadaan selville?', 'säätä mitataan monta vuotta | katsotaan ulos aamulla | luetaan huomisen ennuste'),
  V(true, 'Aavikolla voi olla yöllä kylmä.'), V(true, 'Sää voi muuttua tunnissa, ilmasto ei.'), V(true, 'Kaksi paikkaa voi olla yhtä lämpimiä, vaikka toisessa sataa paljon enemmän.'),
  V(false, 'Yksi helleviikko kertoo, millainen ilmasto on.'), V(false, 'Napaseudulla sataa enemmän kuin sademetsässä.'), V(false, 'Ilmasto ja sää tarkoittavat samaa.'));
add('G1-874',
  Q('Märästä maasta voi muotoilla tahmean pallon. Mitä maa on?', 'savea | hiekkaa | soraa'),
  Q('Minkä läpi vesi valuu nopeimmin?', 'hiekan | saven | mullan'),
  V(true, 'Mullassa on maatuneita kasveja.'), V(true, 'Kasvit saavat maasta ravinteita.'),
  V(false, 'Savi on hiekkaa, joka on toisen väristä.'), V(false, 'Maassa on samaa ainetta joka paikassa.'));
add('G3-164',
  Q('Mistä tunnistat graniitin?', 'siinä on erivärisiä rakeita | se on aivan yksivärinen | se murenee sormissa', 's:~kivi-1'),
  Q('Mikä kivi on Suomen kallioissa hyvin tavallinen?', 'graniitti | hiekkakivi | marmori'),
  V(true, 'Graniitti on syntynyt syvällä maan sisällä.'), V(true, 'Jääkauden jää siirsi isoja kiviä paikasta toiseen.'),
  V(false, 'Kivi on niin kova, ettei vesi voi kuluttaa sitä.'), V(false, 'Kaikki harmaat kivet ovat graniittia.'));

/* 11 Suomi ja maailma kartalla */
add('G3-888',
  Q('Etsit tietä uimahallille. Minkä kartan otat?', 'kaupungin kartan | maailmankartan | merikartan'),
  Q('Reitti A on 3 km + 4 km. Reitti B on 2 km + 6 km. Kumpi on lyhyempi?', 'reitti A | reitti B | ne ovat yhtä pitkät'),
  V(true, 'Kartan reunassa on lista, josta näet, mitä musta neliö tarkoittaa.'), V(true, 'Puhelimen kartta voi näyttää, missä olet.'),
  V(false, 'Sama kartta sopii sekä hiihtoretkelle että lentomatkalle.'), V(false, 'Kartassa pohjoinen on yleensä alhaalla.'));
add('G3-729',
  Q('Kartan yksi senttimetri on oikeasti 100 metriä. Matka on kartalla 4 cm. Kuinka pitkä se on oikeasti?', '400 metriä | 104 metriä | 40 metriä'),
  Q('Kartan yksi senttimetri on oikeasti 2 km. Matka on oikeasti 10 km. Kuinka pitkä se on kartalla?', '5 cm | 20 cm | 12 cm'),
  V(true, 'Kartta näyttää paikat ylhäältä päin.'), V(true, 'Mittakaava kertoo, kuinka paljon kartta on pienennetty.'),
  V(false, 'Jos järvi on kartalla pieni, se on pieni oikeastikin.'), V(false, 'Tuoli näyttää ylhäältä samalta kuin edestä.'));
add('G3-071',
  Q('Mikä on Suomen pohjoisin maakunta?', 'Lappi | Kainuu | Uusimaa'),
  Q('Missä maakunnassa Helsinki on?', 'Uudellamaalla | Pirkanmaalla | Satakunnassa'),
  Q('Mikä maakunta on kokonaan saaristoa?', 'Ahvenanmaa | Keski-Suomi | Kainuu'),
  Q('Missä maakunnassa Tampere on?', 'Pirkanmaalla | Lapissa | Uudellamaalla'),
  V(true, 'Yhdessä maakunnassa on monta kuntaa.'), V(true, 'Lappi on Suomen laajin maakunta.'), V(true, 'Pohjois-Karjala on Itä-Suomessa.'),
  V(false, 'Maakunta on sama asia kuin kaupunki.'), V(false, 'Jokaisessa maakunnassa on merenrantaa.'), V(false, 'Lapissa asuu eniten ihmisiä, koska se on suurin.'));
add('G3-042',
  Q('Missä maisemassa on paljaita, puuttomia lakia?', 'tunturissa | saaristossa | peltomaalla'),
  Q('Mikä näistä on ihmisen tekemä?', 'pelto | tunturi | harju'),
  V(true, 'Järvi-Suomessa on tuhansia järviä.'), V(true, 'Jääkauden jää hioi saariston kallioita sileiksi.'),
  V(false, 'Vaara on maisemassa paikka, jossa on vaarallista.'), V(false, 'Suomen tunturit ovat etelärannikolla.'));
add('G3-073',
  Q('Mikä maa on Suomen naapuri idässä?', 'Venäjä | Ruotsi | Norja'),
  Q('Mikä näistä on Baltian maa?', 'Latvia | Tanska | Islanti'),
  V(true, 'Viro on Suomenlahden toisella puolella.'), V(true, 'Islanti on saari.'),
  V(false, 'Islanti on Suomen rajanaapuri.'), V(false, 'Suomi ei kuulu Eurooppaan, koska se on pohjoisessa.'));
add('G3-396',
  Q('Mihin maanosaan Suomi kuuluu?', 'Eurooppaan | Aasiaan | Pohjois-Amerikkaan'),
  Q('Mikä on maailman suurin valtameri?', 'Tyynimeri | Atlantti | Jäämeri'),
  V(true, 'Etelämanner on maanosa, joka on melkein kokonaan jään alla.'), V(true, 'Meri peittää suurimman osan maapallosta.'),
  V(false, 'Afrikka on maa eikä maanosa.'), V(false, 'Eurooppa on suurin maanosa.'));

/* 12 Kestävä arki ja yhteinen projekti */
add('G3-868',
  Q('Jogurtin parasta ennen -päivä oli eilen. Mitä teet?', 'tutkin, onko se vielä hyvää | heitän sen heti pois | jätän sen pöydälle'),
  Q('Jauhelihan viimeinen käyttöpäivä oli eilen. Mitä teet?', 'en enää syö sitä | paistan sen hyvin ja syön | maistan vähän'),
  Q('Miten kotona syntyy vähemmän ruokahävikkiä?', 'ostetaan se, mitä syödään | ostetaan paljon varalle | ostetaan kaikki tarjoukset'),
  Q('Jääkaapissa on kaksi maitoa. Kumpi avataan ensin?', 'se, joka vanhenee ensin | se, joka ostettiin viimeksi | kumpi vain on edessä'),
  V(true, 'Eilisistä perunoista voi tehdä tänään uuden ruoan.'), V(true, 'Kuivasta leivästä voi tehdä korppujauhoa.'), V(true, 'Viimeinen käyttöpäivä merkitään helposti pilaantuviin ruokiin.'),
  V(false, 'Parasta ennen -päivän jälkeen jogurtti pitää heittää pois.'), V(false, 'Ruoan heittäminen pois ei haittaa, koska se maatuu.'), V(false, 'Homeisesta leivästä voi syödä puhtaan kohdan.'));
add('G3-431',
  Q('Mikä näistä kasvaa Suomessa ulkona?', 'peruna | banaani | appelsiini'),
  Q('Milloin mustikka kypsyy Suomessa?', 'heinä–elokuussa | huhtikuussa | marraskuussa'),
  V(true, 'Porkkana säilyy viileässä talven yli.'), V(true, 'Talvella kasvihuone tarvitsee paljon energiaa.'),
  V(false, 'Banaani on lähiruokaa, jos sen ostaa lähikaupasta.'), V(false, 'Tammikuussa ostettu tomaatti on kasvanut Suomessa pellolla.'));
add('G3-901',
  Q('Reppu A maksaa 20 euroa ja kestää yhden vuoden. Reppu B maksaa 40 euroa ja kestää neljä vuotta. Kumpi on halvempi vuotta kohti?', 'reppu B | reppu A | yhtä kalliit'),
  Q('Mikä on luonnolle paras valinta?', 'käytetty takki, joka kestää | uusi takki joka syksy | kolme halpaa takkia'),
  V(true, 'Jokaisen tavaran tekeminen kuluttaa luonnonvaroja.'), V(true, 'Kun lelu korjataan, uutta ei tarvitse valmistaa.'),
  V(false, 'Halvin tavara kestää yleensä pisimpään.'), V(false, 'Ostettu tavara ei enää kuormita luontoa.'));
add('G3-202',
  Q('Mikä tapahtuu ensin, kun puuvillapaita valmistetaan?', 'puuvilla kasvaa pellolla | kangas ommellaan | lanka kehrätään'),
  Q('Mitä puuvillan viljely kuluttaa erityisen paljon?', 'vettä | hiekkaa | puuta'),
  V(true, 'Paita voi matkustaa monen maan kautta ennen kuin se on kaupassa.'), V(true, 'Pieneksi jääneestä paidasta voi olla iloa jollekin toiselle.'),
  V(false, 'Puuvilla on peräisin lampaasta.'), V(false, 'Kuluneesta paidasta ei ole enää mitään hyötyä.'));
add('G3-430',
  Q('Kirjastoon on kilometri. Mikä kulkutapa ei tuota päästöjä?', 'kävely | mopo | auto'),
  Q('Miksi bussi, jossa on 40 ihmistä, on parempi kuin 40 autoa?', 'päästöt jakautuvat monelle | bussi on isompi | bussi ei saastuta lainkaan'),
  V(true, 'Sähköjunan päästöt ovat pienet.'), V(true, 'Lyhyellä matkalla pyörä voi olla kaupungissa nopeampi kuin auto.'),
  V(false, 'Yksin autossa matkustava saastuttaa vähemmän kuin bussin matkustaja.'), V(false, 'Lentokoneella matkustaminen tuottaa vähiten päästöjä.'));
add('G3-166',
  Q('Mikä kertoo, että ilmasto muuttuu?', 'talvet ovat lämmenneet vuosikymmenten ajan | eilen oli lämmin päivä | viime viikolla satoi'),
  Q('Järvi jäätyy nykyään myöhemmin kuin sata vuotta sitten. Mistä se johtuu?', 'syksyt ovat lämmenneet | järvi on syventynyt | kalat lämmittävät vettä'),
  V(true, 'Suomi lämpenee nopeammin kuin maapallo keskimäärin.'), V(true, 'Kylmiä päiviä tulee, vaikka ilmasto lämpenee.'),
  V(false, 'Yksi kylmä talvi todistaa, ettei ilmasto lämpene.'), V(false, 'Pohjoisessa ilmasto ei voi muuttua.'));

/* 13 Pyörällä ja retkellä */
add('G3-731',
  Q('Mitä väriä pyörän etuvalo on?', 'valkoista | punaista | sinistä'),
  Q('Kokeilet jarrua, mutta pyörä ei hidastu. Mitä teet?', 'en aja ennen korjausta | ajan hitaasti | jarrutan kengillä'),
  Q('Rengas painuu helposti sormella. Mitä se tarvitsee?', 'ilmaa | öljyä | vettä'),
  Q('Mitä väriä pyörän takavalo on?', 'punaista | valkoista | vihreää'),
  V(true, 'Pimeällä pyörässä on aina valot, vaikka katulamput palavat.'), V(true, 'Kovan iskun jälkeen kypärä vaihdetaan uuteen.'),
  V(false, 'Heijastin tekee itse valoa.'), V(false, 'Kypärän hihna saa roikkua löysänä.'));
add('G3-214',
  Q('Mitä tämä merkki käskee?', 'väistämään muita | kääntymään takaisin | ajamaan nopeammin', 's:3:s-vajning'),
  Q('Tulet pyörällä tämän merkin luo. Mitä teet?', 'pysähdyn aina | hidastan, jos auto tulee | soitan kelloa ja jatkan', 's:3:s-stopp'),
  Q('Kenelle tämä väylä on tarkoitettu?', 'pyöräilijöille | autoilijoille | hiihtäjille', 's:3:s-cykelbana'),
  Q('Kaksi pyöräilijää tulee risteykseen, jossa ei ole merkkejä. Kumpi väistää?', 'se, jonka oikealta puolelta toinen tulee | se, joka on hitaampi | se, jolla on pienempi pyörä'),
  V(true, 'Pyörää taluttava on suojatiellä jalankulkija.'), V(true, 'Kääntymisestä näytetään käsimerkki.'), V(true, 'Yhdeksänvuotias saa pyöräillä jalkakäytävällä, jos ei häiritse kävelijöitä.'),
  V(false, 'Pyöräilijän ei tarvitse noudattaa liikennevaloja.'), V(false, 'Lyhyellä matkalla ei tarvita kypärää.'), V(false, 'Tässä pyöräileminen on sallittu.', 's:~s-kielto'));
add('G3-732',
  Q('Miksi kuorma-auton viereen ei pysähdytä risteyksessä?', 'kuljettaja ei ehkä näe minua | auto on likainen | auto lähtee hitaasti'),
  Q('Kuorma-auto kääntyy oikealle. Missä odotat?', 'kaukana auton takana | auton oikealla puolella | aivan auton edessä'),
  Q('Ajat pysäköityjen autojen ohi. Mitä varot?', 'ovi voi aueta eteen | rengas voi tyhjentyä | auto voi olla lukossa'),
  Q('Auto lähestyy suojatietä. Milloin lähdet yli?', 'kun auto on pysähtynyt | kun minä näen auton | kun auton valot palavat'),
  V(true, 'Kun pitkä auto kääntyy, sen takapyörät oikaisevat.'), V(true, 'Lumikasa voi peittää lapsen kuljettajalta.'),
  V(false, 'Kuolleen kulman kuljettaja näkee peilistä.'), V(false, 'Kuulokkeet auttavat huomaamaan liikenteen.'));

/* 14 Järvi, Itämeri ja kasvit */
add('G3-224',
  Q('Missä järven osassa järviruoko kasvaa?', 'matalassa rannassa | syvimmässä kohdassa | keskellä järveä'),
  Q('Vesikirpun syö ahven, ja ahvenen syö hauki. Kuka on ketjun huipulla?', 'hauki | ahven | vesikirppu'),
  V(true, 'Järven pohjassa elää eläimiä, jotka syövät kuolleita kasveja.'), V(true, 'Levät tarvitsevat valoa.'),
  V(false, 'Järvessä kasvaa eniten kasveja syvällä pohjassa.'), V(false, 'Jos ahvenet häviävät, hauki saa enemmän ruokaa.'));
add('G3-412',
  Q('Kuka hengittää kiduksilla koko elämänsä?', 'hauki | sammakko | sudenkorento'),
  Q('Millä aikuinen sammakko hengittää?', 'keuhkoilla ja iholla | vain kiduksilla | pyrstöllä'),
  V(true, 'Sudenkorennon toukka elää vedessä.', 's:su/trollslandelarv'), V(true, 'Nuijapäällä on aluksi kidukset.'),
  V(false, 'Sammakko on kala, koska se ui.'), V(false, 'Hauki nousee pintaan hengittämään.'));
add('G3-225',
  Q('Millaista Itämeren vesi on?', 'vähän suolaista | yhtä suolaista kuin valtameressä | täysin suolatonta'),
  Q('Miksi sinisimpukka jää Itämeressä pieneksi?', 'vedessä on sille liian vähän suolaa | vesi on liian lämmintä | simpukoita on siellä liikaa'),
  V(true, 'Itämeressä elää sekä silakoita että haukia.'), V(true, 'Joet tuovat Itämereen suolatonta vettä.'),
  V(false, 'Itämeressä elää yhtä monta lajia kuin valtameressä.'), V(false, 'Järvistä tuttu kala ei voi elää Itämeressä.'));
add('G3-165',
  Q('Mistä mereen tulee liikaa ravinteita?', 'pelloilta ja jätevesistä | hiekasta ja kivistä | sadevedestä kallioilla'),
  Q('Rannassa on vihreää levälauttaa. Mitä teet?', 'en mene uimaan | uin nopeasti läpi | juon vain vähän'),
  V(true, 'Sinilevä voi olla koiralle myrkyllistä.'), V(true, 'Kun pohjalta loppuu happi, eläimet eivät voi elää siellä.'),
  V(false, 'Mitä enemmän ravinteita, sitä paremmin meri voi.'), V(false, 'Se, mitä kotona tehdään, ei vaikuta Itämereen.'));
add('G3-392',
  Q('Missä kukan osassa on siitepölyä?', 'heteessä | verholehdessä | juuressa'),
  Q('Millä osalla kukka houkuttelee hyönteisiä?', 'terälehdillä | verholehdillä | juurilla'),
  V(true, 'Siemenet kehittyvät emin sisällä.'), V(true, 'Verholehdet suojaavat nuppua.'),
  V(false, 'Omenapuu tekee omenoita ilman pölytystä.'), V(false, 'Kukka on kasville pelkkä koriste.'));
add('G3-031',
  Q('Kaveri on pudonnut laiturilta veteen. Mitä teet ensin?', 'huudan aikuista apuun | hyppään perään | juoksen kotiin'),
  Q('Mitä voit ojentaa vedessä olevalle?', 'pitkän oksan | oman käteni | märän hihan'),
  Q('Ojennat keppiä laiturilta. Missä asennossa olet?', 'makaan mahallani | seison reunalla | istun jalat vedessä'),
  Q('Mitä heität, jos keppi ei yllä?', 'pelastusrenkaan | kiven | repun täynnä kirjoja'),
  V(true, 'Veden varaan joutunut voi olla aivan hiljaa.'), V(true, 'Veneessä pelastusliivit ovat aina päällä.'), V(true, 'Uimaan mennään vain aikuisen kanssa.'),
  V(false, 'Hyvä uimari voi hypätä pelastamaan kaverin.'), V(false, 'Veden varaan joutuneen huomaa siitä, että hän huutaa kovaa.'), V(false, 'Keväällä jää kantaa, koska se on vielä paksua.'));

require('./_fi-units-world-3-checks-data-yht.js')({ V, Q, add });

/** the tasks of the parts the teacher watches: A, B (the grids stand in scripts/assessments/rubrics/fi.json) */
const W = (id, prompt) => ({ id, prompt });
const WRITE = {
  'G3-887': [W('nena', 'Kaverin nenästä vuotaa verta. Näytä parin kanssa, mitä teet, ja kerro samalla.'), W('palovamma', 'Kaveri koski kuumaan kattilaan. Näytä parin kanssa, mitä teet, ja kerro samalla.')],
  'G3-219': [W('korkeus', 'Tutki, vaikuttaako rampin korkeus siihen, kuinka pitkälle auto rullaa.'), W('pinta', 'Tutki, vaikuttaako lattian pinta siihen, kuinka pitkälle auto rullaa.')],
  'G3-029': [W('rasti1', 'Etsi rasti koulun edestä. Suuntaa ensin kartta ja kerro, miten kuljet.'), W('rasti2', 'Etsi rasti koulun takaa. Suuntaa ensin kartta ja kerro, miten kuljet.')],
  'G3-099': [W('auttaminen', 'Pitääkö kaikkia auttaa? Kerro, mitä ajattelet ja miksi. Jatka siitä, mitä toinen sanoi.'), W('reiluus', 'Onko reilua, että kaikki saavat yhtä paljon? Kerro, mitä ajattelet ja miksi. Jatka siitä, mitä toinen sanoi.')],
  'G3-610': [W('keinu', 'Kaksi leikkii riitaa keinusta. Auta heitä sopimaan.'), W('kyna', 'Kaksi leikkii riitaa rikki menneestä kynästä. Auta heitä sopimaan.')],
};
const START = require('./_fi-units-world-3-checks-data-start.js')({ V, Q });   // 2. luokka, for August
module.exports = { T, START, WRITE };
