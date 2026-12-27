/**
 * _fi-units-world-2-checks-data.js: the questions of the kartoitukset of the 2. luokka units of ympäristöoppi, terveystieto, tunne- ja turvataidot,
 * yhteiskunta and katsomusaineet (batch fi-units-world-2, 2026-12-27), read by fi.units-world-2-checks.js. Written for these checks; none stands
 * on a worksheet. The child reads the short sentences or hears them read aloud.
 *   V(true|false, 'Virke.', fig?)          oikein / väärin
 *   P('Kysymys?', 'right | wrong …', fig?)  pictures, the right one first
 *   Q('Kysymys?', 'right | wrong | …', fig?) a few words, the right ones first
 * 'figure=sana' prints the word under the picture, '=(sana)' keeps it for the key. Feelings, one's own family, faith and grief are never asked.
 */
'use strict';
const T = {};
const V = (yn, q, f) => ({ q, yn, f });
const P = (q, s, f, o) => ({ q, pics: s.split('|').map((x) => x.trim()), f, ...o });
const Q = (q, s, f, o) => { const [right, ...wrong] = s.split('|').map((x) => x.trim()); return { q, right, wrong, f, ...o }; };
const add = (id, ...items) => { T[id] = items; };

/* 1 Metsä ja suo */
add('G3-712',
  Q('Seisot metsässä. Mikä kerros on korkealla pääsi yläpuolella?', 'puukerros | kenttäkerros | pohjakerros'),
  Q('Mihin metsän kerrokseen mustikanvarpu kuuluu?', 'kenttäkerrokseen | puukerrokseen | pohjakerrokseen'),
  Q('Mikä kasvaa metsässä korkeimmaksi?', 'mänty | mustikanvarpu | sammal'),
  Q('Miksi tiheässä kuusikossa on hämärää?', 'Oksat varjostavat. | Maa on mustaa. | Sammal imee valon.'),
  V(true, 'Mustikanvarpu on metsässä matalampi kuin pensas.'), V(true, 'Moni lintu tekee pesänsä puun oksille.'), V(false, 'Sammal kasvaa metsässä pensasta korkeammaksi.'), V(false, 'Jäkälä on pieni eläin, joka elää kivellä.'));
add('G2-016',
  Q('Löydät marjan, jota et tunne. Mitä teet?', 'En koske siihen. | Maistan vähän. | Annan sen kaverille.'),
  Q('Missä lakka kasvaa?', 'suolla | pellolla | hiekkarannalla'),
  V(true, 'Mustikka ja puolukka kasvavat matalissa varvuissa.'), V(true, 'Sudenmarja on myrkyllinen, vaikka se on kaunis.'), V(false, 'Jos lintu syö marjaa, marja sopii myös ihmiselle.'), V(false, 'Karpalo kasvaa korkeassa puussa.'));
add('G2-017',
  Q('Lumessa on kaksi isoa jälkeä vierekkäin ja kaksi pientä niiden takana. Kuka hyppi ohi?', 'jänis | kettu | hirvi'),
  Q('Puu on kaatunut järven rannalla. Kannossa on hampaan jälkiä. Kuka sen teki?', 'majava | pöllö | jänis'),
  Q('Kävyssä on nokan hakkaamia reikiä. Kuka söi?', 'tikka | orava | hiiri'),
  Q('Mitä uudet jäljet lumessa kertovat?', 'kuka on kulkenut ohi | kuinka vanha metsä on | milloin kesä alkaa'),
  V(true, 'Hirven papana on isompi kuin jäniksen papana.'), V(true, 'Orava repii kävystä suomut irti.'), V(false, 'Tikka nielee kuusen kävyn kokonaisena.'), V(false, 'Lintu ei jätä lumeen jälkiä.'));
add('G2-380',
  Q('Saukolla on räpylät. Mihin se käyttää niitä?', 'uimiseen | kiipeilyyn | pesän lämmittämiseen'),
  Q('Metsäjänis on talvella valkoinen. Mitä hyötyä siitä on?', 'Peto ei huomaa sitä. | Se saa lisää ruokaa. | Se juoksee kovempaa.'),
  V(true, 'Paksu turkki pitää ketun talvella lämpimänä.'), V(true, 'Pöllö kuulee myyrän lumen alta.'), V(false, 'Kala hengittää veden alla keuhkoilla.'), V(false, 'Tikan nokka on pehmeä.'));
add('G2-698',
  Q('Myyrä syö heinää, ja kettu syö myyrän. Kuka on kasvinsyöjä?', 'myyrä | kettu | heinä'),
  Q('Mikä on metsän ravintoketjussa ensimmäisenä?', 'kasvi | peto | hyönteinen'),
  Q('Mikä eläin on peto?', 'ilves | hirvi | jänis'),
  Q('Myyriä on tänä vuonna vähän. Kuka jää nälkäiseksi?', 'pöllö | hirvi | orava'),
  V(true, 'Kasvi tarvitsee auringon valoa.'), V(true, 'Talitiainen syö toukkia.'), V(false, 'Hirvi syö talvella myyriä.'), V(false, 'Ravintoketjun viimeinen on kasvi.'));
add('G2-045',
  Q('Milloin hirven vasa syntyy?', 'alkukesällä | jouluna | myöhään syksyllä'),
  Q('Mitä hirvi syö, kun maassa on paljon lunta?', 'puiden oksia | sieniä | myyriä'),
  V(true, 'Hirvisonnin sarvet kasvavat kesällä uudestaan.'), V(true, 'Poron omistajan tunnistaa merkistä poron korvassa.'), V(false, 'Hirven vasalla on sarvet, kun se syntyy.'), V(false, 'Naarashirvellä on kesällä isommat sarvet kuin sonnilla.'));
add('G2-046',
  Q('Mitä kuolleesta rahkasammalesta tulee hitaasti?', 'turvetta | hiekkaa | jäkälää'),
  Q('Suolle on rakennettu pitkospuut. Miksi?', 'Maa on märkää. | Siellä ajetaan autolla. | Sammal polttaa jalkoja.'),
  V(true, 'Suolla kasvaa karpaloita.'), V(true, 'Rahkasammal imee paljon vettä.'), V(false, 'Suo on kuiva paikka, jossa on hiekkaa.'), V(false, 'Paksu turvekerros syntyy yhdessä kesässä.'));

/* 2 Keho ja terveys */
add('G2-018',
  Q('Mikä elin pumppaa verta?', 'sydän | keuhkot | mahalaukku'),
  Q('Juokset mäen ylös ja hengität kovasti. Minne ilma menee?', 'keuhkoihin | aivoihin | suolistoon'),
  Q('Nielet palan omenaa. Minne se menee ensin?', 'mahalaukkuun | keuhkoihin | sydämeen'),
  Q('Muistat kaverin nimen. Mikä elin tekee silloin työtä?', 'aivot | suolisto | sydän'),
  V(true, 'Sydän lyö myös yöllä, kun ihminen nukkuu.'), V(true, 'Kylkiluut suojaavat keuhkoja.'), V(false, 'Aivot ovat vatsassa lähellä napaa.'), V(false, 'Kun ihminen juoksee, sydän lyö hitaammin.'));
add('G2-064',
  Q('Maitohammas irtosi. Mitä sen tilalle tulee?', 'pysyvä hammas | toinen maitohammas | ei mitään'),
  Q('Kuinka monta kertaa päivässä hampaat harjataan?', 'kaksi | kymmenen | ei yhtään'),
  V(true, 'Poskihampaat jauhavat ruoan.'), V(true, 'Pysyvä etuhammas on leveämpi kuin maitohammas.'), V(false, 'Aikuisella on vähemmän hampaita kuin pienellä lapsella.'), V(false, 'Maitohampaita ei tarvitse harjata, koska ne irtoavat.'));
add('G2-800',
  Q('Kuinka kauan käsiä pestään saippualla?', 'noin 20 sekuntia | noin sekunnin | puoli tuntia'),
  Q('Mitä rokote opettaa keholle?', 'tunnistamaan taudin | nukkumaan pidempään | juoksemaan nopeammin'),
  Q('Kättelit flunssaista kaveria. Mitä teet ennen välipalaa?', 'pesen kädet | puhallan käsiin | pyyhin kädet housuihin'),
  Q('Mistä flunssa tulee?', 'viruksesta | lumipallosta | unesta'),
  V(true, 'Bakteeri on niin pieni, ettei sitä näe paljaalla silmällä.'), V(true, 'Suurin osa bakteereista on ihmiselle vaarattomia.'), V(false, 'Kun kädet näyttävät puhtailta, niissä ei ole viruksia.'), V(false, 'Rokote annetaan vasta, kun tauti on jo ohi.'));
add('G2-133',
  Q('Sinulla on aamulla kuumetta. Missä olet sen päivän?', 'kotona | koulussa | uimahallissa'),
  Q('Vatsatauti loppui juuri. Milloin voit tulla kouluun?', 'kahden päivän päästä | heti iltapäivällä | ensi vuonna'),
  V(true, 'Vesirokossa iholle tulee kutisevia rakkuloita.'), V(true, 'Kuumeinen tarvitsee paljon juotavaa.'), V(false, 'Jos lapsi saa flunssan, se on hänen oma vikansa.'), V(false, 'Kuumeisena voi mennä hiihtokilpailuun.'));
add('G2-884',
  Q('Soittajat harjoittelevat kovalla äänellä. Mikä suojaa kuuloa?', 'kuulosuojaimet | aurinkolasit | kaulahuivi'),
  Q('Kevätaurinko paistaa hangelle. Mitkä suojaavat silmiä?', 'aurinkolasit | korvatulpat | lapaset'),
  Q('Keitto höyryää. Mitä teet, jotta kieli ei pala?', 'puhallan siihen | syön nopeasti | juon sen pillillä'),
  Q('Aikuinen poraa seinää, ja pöly lentää. Mikä hänellä on silmien edessä?', 'suojalasit | kuulokkeet | lukulamppu'),
  V(true, 'Kova melu voi vahingoittaa kuuloa.'), V(true, 'Keväällä lumi heijastaa auringon valoa.'), V(false, 'Aurinkoon voi katsoa suoraan, kun taivas on pilvetön.'), V(false, 'Korva puhdistetaan työntämällä vanupuikko syvälle.'));
add('G2-019',
  Q('Mitä keho tekee, kun nukut?', 'lepää ja kasvaa | syö iltapalaa | oppii uimaan'),
  Q('Kesäilta on valoisa, eikä uni tule. Mikä auttaa?', 'pimennysverho | kirkas lamppu | jännittävä peli'),
  V(true, 'Koululainen tarvitsee enemmän unta kuin aikuinen.'), V(true, 'Aivot järjestävät yöllä päivän asioita.'), V(false, 'Kun valvoo yön, koulussa oppii paremmin.'), V(false, 'Kännykkä sängyssä auttaa nukahtamaan.'));
add('G2-904',
  Q('Kuka tekee koulussa terveystarkastuksen?', 'terveydenhoitaja | rehtori | hammaslääkäri'),
  Q('Lääkäri kysyy, mihin sattuu. Mitä teet?', 'Näytän paikan. | Sanon oman nimeni. | Olen hiljaa.'),
  V(true, 'Terveydenhoitajan luo voi mennä myös juttelemaan.'), V(true, 'Ensihoitaja auttaa, kun joku on hengenvaarassa.'), V(false, 'Terveydenhoitajan luo mennään vasta, kun on kipeä.'), V(false, 'Hammaslääkäri katsoo hampaat, kun hampaaseen jo sattuu, mutta ei muuten.'));

/* 3 Turvallisesti liikenteessä ja kotona */
add('G2-360',
  Q('Minkä muotoinen on varoitusmerkki?', 'kolmio | ympyrä | neliö'),
  Q('Pyöreässä merkissä on pyörä ja punainen reuna. Mitä se tarkoittaa?', 'Tänne ei saa pyöräillä. | Täällä myydään pyöriä. | Pyörätie alkaa tästä.'),
  V(true, 'Pyörätien merkki on pyöreä ja sininen.'), V(true, 'Varoitusmerkki kertoo, että edessä voi olla vaara.'), V(false, 'Keltainen liikennevalo tarkoittaa: juokse nopeasti yli.'), V(false, 'Liikennemerkki, jossa on punainen reuna, antaa luvan ajaa.'));
add('G2-680',
  Q('Jäit pois bussista. Milloin ylität tien?', 'kun bussi on lähtenyt | heti bussin edestä | juosten bussin takaa'),
  Q('Koulukyydissä on turvavyö. Milloin sen pitää olla kiinni?', 'koko matkan | koulun pihalla | isolla tiellä'),
  V(true, 'Liikkuvassa bussissa pidetään kiinni tangosta.'), V(true, 'Bussin kuljettaja ei näe lasta, joka kumartuu aivan bussin eteen.'), V(false, 'Seisovan bussin takaa näkee hyvin, tuleeko auto.'), V(false, 'Kun bussi ajaa ohi, sen perässä voi juosta tiellä.'));
add('G2-684',
  Q('Aikuinen lähtee huoneesta. Mitä hän tekee ensin kynttilälle?', 'sammuttaa sen | siirtää sen verhon luo | peittää sen paperilla'),
  Q('Mitä tuli tarvitsee, jotta se palaa?', 'ilmaa | vettä | hiekkaa'),
  V(true, 'Retkellä nuotion viereen tuodaan ämpärillinen vettä.'), V(true, 'Palovaroitin piippaa, kun huoneessa on savua.'), V(false, 'Metsäpalovaroituksen aikana metsässä saa tehdä pienen nuotion.'), V(false, 'Lapsi voi sytyttää löytämänsä tulitikun, jos hän on ulkona.'));
add('G2-685',
  Q('Palohälytys soi koulussa. Mitä otat mukaan?', 'en mitään | repun | piirustukset'),
  Q('Olette kokoontumispaikalla. Mitä opettaja tarkistaa?', 'puuttuuko joku | kuka tuli ensin | onko läksyt tehty'),
  V(true, 'Poistumistien merkissä on juokseva hahmo.'), V(true, 'Kun koulussa soi palohälytys, hissillä ei ajeta.'), V(false, 'Palohälytyksestä ei tarvitse välittää, jos ei näe savua.'), V(false, 'Kun koulussa soi palohälytys, haetaan ensin takki naulakosta.'));
add('G2-686',
  Q('Soitat hätäkeskukseen, mutta et tiedä osoitetta. Mitä teet?', 'Kerron, mitä näen. | Suljen puhelimen. | Keksin osoitteen.'),
  Q('Mistä kerrot hätäpuhelun alussa?', 'mitä on tapahtunut | kuinka vanha olen | mikä päivä on'),
  Q('Soitit vahingossa hätänumeroon. Mitä teet?', 'Kerron sen heille. | Suljen puhelimen. | Soitan uudestaan.'),
  Q('Koulun pihalla kaverille tulee pieni naarmu polveen. Kuka auttaa?', 'opettaja | hätäkeskus | palokunta'),
  V(true, 'Hätänumeroon voi soittaa keskellä yötä.'), V(true, 'Hätäkeskus voi lähettää paikalle palokunnan.'), V(false, 'Hätäpuhelussa ei tarvitse vastata kysymyksiin.'), V(false, 'Hätäpuhelua harjoitellaan soittamalla oikeaan hätänumeroon.'));
add('G2-611',
  Q('Kaverit yllyttävät sinua hyppäämään katolta. Mitä teet ensin?', 'Pysähdyn. | Hyppään. | Kiipeän ylös.'),
  Q('Pysähdyit. Mitä mietit sen jälkeen?', 'mitä voi tapahtua | kuka on rohkein | kuka katsoo minua'),
  V(true, 'Kolme rauhallista hengitystä antaa aikaa ajatella.'), V(true, 'Kaverin huonoon ideaan voi vastata ei.'), V(false, 'Kun kaveri yllyttää, on pakko tehdä niin kuin hän sanoo.'), V(false, 'Rohkea lapsi ei kysy aikuiselta neuvoa.'));

/* 4 Tunnetaidot ja turvataidot: the form of a message and safety steps, never what a child feels */
add('G2-808',
  Q('Mikä lause on minäviesti?', '”Minua harmittaa.” | ”Sinä olet tyhmä.” | ”Anna tänne heti!”'),
  Q('Haluat kertoa omasta tunteestasi. Millä sanalla aloitat?', 'minusta | sinä | miksi'),
  V(true, 'Minäviestissä voi kertoa, mitä toivoo.'), V(true, 'Minäviestin voi sanoa rauhallisella äänellä.'), V(false, 'Minäviestissä kerrotaan, mitä vikaa toisessa on.'), V(false, 'Minäviesti on tekstiviesti omaan puhelimeen.'));
add('G2-817',
  Q('Pieni oppilas on ylhäällä kiipeilytelineellä eikä pääse alas. Mitä teet?', 'Haen aikuisen. | Kävelen ohi. | Nauran hänelle.'),
  Q('Milloin kerrot heti aikuiselle?', 'kun joku on vaarassa | kun joku voittaa pelin | kun jollakulla on uusi reppu'),
  V(true, 'Kiusaamisesta kerrotaan aikuiselle, vaikka kiusaaja kieltää.'), V(true, 'Kertominen auttaa sitä, jolla on hätä.'), V(false, 'Jos aikuinen ei auttanut, asiasta ei saa kertoa uudestaan.'), V(false, 'Kun oppilas kertoo kiusaamisesta, hän kantelee.'));
add('G2-815',
  Q('Tuttu turvallinen aikuinen on tänään poissa. Kenelle kerrot huolesi?', 'opettajalle | lemmikille | en kenellekään'),
  Q('Mihin numeroon lapsi voi soittaa, kun hän haluaa puhua huolesta?', '116 111 | 200 300 | 123 456'),
  V(true, 'Koulukuraattorille voi puhua kavereista ja kodista.'), V(true, 'Mukavan yllätyksen saa pitää salassa.'), V(false, 'Paha salaisuus pitää säilyttää, jos on luvannut niin.'), V(false, 'Lapsen huoli on niin pieni asia, ettei siitä kerrota aikuiselle.'));
add('G2-816',
  Q('Tuntematon pyytää sinulta netissä kuvaa. Mitä teet?', 'Kerron aikuiselle. | Lähetän vanhan kuvan. | Lähetän kaverin kuvan.'),
  Q('Valitset pelinimen. Mikä on turvallisin?', 'KettuKuu | Venla Virta | Venla Koulukatu'),
  Q('Netissä tavattu pelikaveri haluaa nähdä sinut puistossa. Mitä teet?', 'Kerron kotona. | Menen yksin. | Menen kaverin kanssa.'),
  Q('Luokkakaverista kiertää ilkeä kuva. Mitä teet?', 'Näytän aikuiselle. | Lähetän sen eteenpäin. | Nauran sille.'),
  V(true, 'Outoon viestiin ei tarvitse vastata.'), V(true, 'Netissä voi esiintyä toisen ihmisen nimellä.'), V(false, 'Profiilikuvasta näkee varmasti, kuka viestin kirjoitti.'), V(false, 'Kun lapsi kertoo oudosta viestistä, vika on lapsen.'));

/* 5 Taivas ja talvi */
add('G2-368',
  Q('Mistä päivä ja yö johtuvat?', 'Maapallo pyörii. | Aurinko sammuu. | Kuu peittää auringon.'),
  Q('Meillä on yö. Mitä on maapallon toisella puolella?', 'päivä | yö | ei mitään'),
  Q('Kuinka kauan maapallo pyörii, ennen kuin yksi kierros on täynnä?', 'vuorokauden | tunnin | vuoden'),
  Q('On aamu. Missä suunnassa aurinko nousee?', 'idässä | lännessä | etelässä'),
  V(true, 'Talviyönä Suomi on poispäin auringosta.'), V(true, 'Tähdet ovat taivaalla myös päivällä.'), V(false, 'Aurinko menee illalla meren alle nukkumaan.'), V(false, 'Maapallo pysyy yöllä paikallaan.'));
add('G1-378',
  Q('Mikä kiertää maapalloa?', 'kuu | aurinko | Otava'),
  Q('Kuinka kauan maapallon matka auringon ympäri kestää?', 'vuoden | viikon | yhden yön'),
  V(true, 'Aurinko on tähti.'), V(true, 'Kuu saa valonsa auringosta.'), V(false, 'Kuu on yhtä suuri kuin aurinko.'), V(false, 'Maapallo on suurempi kuin aurinko.'));
add('G3-026',
  Q('Mitä kaamos tarkoittaa?', 'Aurinko ei nouse. | Aurinko ei laske. | Lunta sataa koko ajan.'),
  Q('Missä päin Suomea kesäyöt ovat valoisimpia?', 'pohjoisessa | etelässä | lännessä'),
  V(true, 'Utsjoella on kaamoksen aikana keskipäivällä sinistä hämärää.'), V(true, 'Helsingissä aurinko nousee myös jouluna.'), V(false, 'Utsjoella on yötön yö joulukuussa.'), V(false, 'Kaamos kestää Utsjoella koko vuoden.'));
add('G2-367',
  Q('Kuu näkyy taivaalla täysin pyöreänä. Mikä kuu se on?', 'täysikuu | uusikuu | puolikuu'),
  Q('Taivas on kirkas, mutta kuuta ei näy lainkaan. Mikä kuu silloin on?', 'uusikuu | täysikuu | kuunsirppi'),
  V(true, 'Täydenkuun jälkeen kuu näyttää pienenevän.'), V(true, 'Uudenkuun jälkeen kuu näyttää kasvavan.'), V(false, 'Kun näemme puolikuun, kuusta on irronnut pala.'), V(false, 'Täysikuu on taivaalla joka yö.'));
add('G2-902',
  P('Mikä mittari näyttää pakkasta?', '@t-10=(10 astetta pakkasta) | @t5=(5 astetta lämmintä) | @t20=(20 astetta lämmintä)'),
  P('Mikä mittari näyttää helteistä kesäpäivää?', '@t25=(25 astetta lämmintä) | @t-5=(5 astetta pakkasta) | @t0=(nolla astetta)'),
  Q('Milloin on kylmintä?', 'kun on 20 astetta pakkasta | kun on 5 astetta pakkasta | kun on 3 astetta lämmintä'),
  Q('Aamulla on 3 astetta ja päivällä 8 astetta lämmintä. Montako astetta lämpeni?', 'viisi | kolme | yksitoista'),
  V(true, 'Vesi jäätyy, kun on nolla astetta.'), V(true, 'Kun on 15 astetta pakkasta, puetaan toppavaatteet.'), V(false, 'Kaksi astetta pakkasta on kylmempää kuin 20 astetta pakkasta.'), V(false, 'Luokassa on tavallisesti noin 40 astetta lämmintä.'));

/* 6 Vesi ja ilma */
add('G2-596',
  Q('Vesilasi unohtui pakastimeen. Mitä lasissa on aamulla?', 'jäätä | höyryä | lunta'),
  Q('Suklaa suli taskussa. Missä se taas kovettuu?', 'jääkaapissa | saunassa | patterilla'),
  Q('Mikä muuttuu takaisin, kun se jäähtyy?', 'sulanut voi | palanut paperi | paistettu lettu'),
  Q('Lumiukko muuttui lätäköksi. Mitä sille tapahtui?', 'Se suli. | Se jäätyi. | Se liukeni.'),
  V(true, 'Kynttilän steariini kovettuu, kun liekki sammuu.'), V(true, 'Jääpala sulaa lämpimässä vedessä nopeammin kuin kylmässä.'), V(false, 'Paistettu muna muuttuu pakastimessa taas raa’aksi.'), V(false, 'Jää on eri ainetta kuin vesi.'));
add('G2-744',
  Q('Lätäkkö katosi aurinkoisena päivänä asfaltilta. Minne vesi meni?', 'ilmaan | aurinkoon | avaruuteen'),
  Q('Missä märkä pyyhe kuivuu nopeimmin?', 'tuulessa narulla | uimakassissa | lattialla kasassa'),
  V(true, 'Purkin kansi estää veden haihtumisen.'), V(true, 'Lämmin vesi haihtuu nopeammin kuin kylmä.'), V(false, 'Kun vesi haihtuu, sitä ei ole enää missään.'), V(false, 'Vesi haihtuu vasta, kun se kiehuu.'));
add('G2-745',
  Q('Kaadat järvivettä suodattimeen. Mihin isot lehdet jäävät?', 'soraan | pohjalle lasiin | veteen'),
  Q('Suodatit järvivettä hiekan läpi. Voitko juoda sen?', 'En voi. | Voin heti. | Voin, jos on jano.'),
  V(true, 'Hiekka pysäyttää pieniä roskia.'), V(true, 'Suodatettu järvivesi on kirkkaampaa kuin ennen.'), V(false, 'Kun vesi on kirkasta, siinä ei ole bakteereja.'), V(false, 'Hiekkasuodatin tekee merivedestä makeaa.'));
add('G3-067',
  Q('Mitä vesilaitoksella tehdään?', 'puhdistetaan vettä | lämmitetään saunoja | jäädytetään vettä'),
  Q('Pesit kädet. Minne vesi menee lavuaarista?', 'viemäriin | kaivoon | sadepilveen'),
  V(true, 'Pohjavettä on maan alla.'), V(true, 'Maalla vesi voi tulla omasta kaivosta.'), V(false, 'Suomessa vessan vesi lasketaan järveen puhdistamatta.'), V(false, 'Hanavesi syntyy hanan sisällä.'));
add('G2-682',
  Q('Painat tyhjän lasin suorassa veden alle. Miksi vesi ei täytä lasia?', 'Lasissa on ilmaa. | Vesi on kylmää. | Lasi on kovaa.'),
  Q('Kallistat tyhjää lasia veden alla. Mitä nousee pintaan?', 'kuplia | savua | hiekkaa'),
  V(true, 'Jalkapallon sisällä on ilmaa.'), V(true, 'Suljetussa kaapissakin on ilmaa.'), V(false, 'Tyhjässä pullossa ei ole mitään.'), V(false, 'Ilma ei tarvitse tilaa.'));
add('G2-071',
  Q('Mitä tuuli on?', 'liikkuvaa ilmaa | kylmää vettä | näkymätöntä lunta'),
  Q('Katsot ikkunasta. Mistä näet, että tuulee?', 'Lippu liehuu. | Aurinko paistaa. | Lamppu palaa.'),
  V(true, 'Etelätuuli tulee etelästä.'), V(true, 'Tuulivoimala tekee tuulesta sähköä.'), V(false, 'Länsituuli puhaltaa länteen päin.'), V(false, 'Tiheässä metsässä tuulee kovemmin kuin avoimella jäällä.'));
add('G2-382',
  Q('Miksi iso teräslaiva kelluu?', 'Siinä on paljon ilmaa. | Se on kevyt. | Meri on kovaa.'),
  Q('Muovailuvahapallo uppoaa. Miten saat vahan kellumaan?', 'teen siitä veneen | teen siitä pienemmän pallon | maalaan sen siniseksi'),
  V(true, 'Iso puunrunko kelluu vedessä.'), V(true, 'Pieni kivi uppoaa veteen.'), V(false, 'Painava tukki uppoaa järven pohjaan heti.'), V(false, 'Jääpala uppoaa vesilasin pohjaan.'));

/* 7 Rakentaminen ja keksiminen */
add('G2-858',
  Q('Pallo vierii sinua kohti. Miten pysäytät sen?', 'painan sitä jalalla | katson sitä | puhun sille'),
  Q('Avaat pöydän laatikon. Mitä kätesi tekee?', 'vetää | työntää | nostaa'),
  V(true, 'Kova potku vie pallon kauemmas kuin kevyt.'), V(true, 'Muovailuvaha muuttaa muotoaan, kun sitä painaa.'), V(false, 'Pallo vierii paksulla matolla pidemmälle kuin sileällä lattialla.'), V(false, 'Pienen lapsen työntö ei ole voima.'));
add('G2-584',
  Q('Lusikka on esine. Mikä on materiaali?', 'puu | haarukka | keitto'),
  Q('Mikä materiaali on läpinäkyvää?', 'lasi | villa | kivi'),
  V(true, 'Kumi on taipuisaa.'), V(true, 'Tuoli voi olla puuta tai muovia.'), V(false, 'Puu on materiaalina pehmeämpää kuin villa.'), V(false, 'Materiaali tarkoittaa esineen väriä.'));
add('G2-585',
  Q('Jokainen kangas saa kokeessa yhtä monta pisaraa. Miksi?', 'Koe on reilu. | Vesi loppuu. | Kangas kaunistuu.'),
  Q('Sadetakin pinnassa on ohut kerros, joka pysäyttää veden. Mitä se on?', 'muovia | villaa | paperia'),
  V(true, 'Puuvillapaita kastuu sateessa läpi.'), V(true, 'Sateenvarjon kangas ei päästä vettä läpi.'), V(false, 'Paksu villahuivi pitää vettä paremmin kuin sadetakki.'), V(false, 'Vedenpitävä kangas imee vettä.'));
add('G2-699',
  Q('Vuolet puuta. Mihin suuntaan puukon terä liikkuu?', 'poispäin minusta | minua kohti | kaveria kohti'),
  Q('Lopetat vuolemisen. Minne puukko menee?', 'tuppeen | taskuun | pöydän reunalle'),
  V(true, 'Kun lautaa sahataan, se on tiukasti kiinni.'), V(true, 'Lapsi vuolee puukolla aikuisen kanssa.'), V(false, 'Puukko ojennetaan kaverille terä edellä.'), V(false, 'Sahaaja voi katsella muualle työn aikana.'));
add('G2-746',
  Q('Painava laatikko pitää saada autoon. Mikä auttaa?', 'luiska | peili | tyyny'),
  Q('Avaat maalipurkin kannen ruuvimeisselillä. Mikä yksinkertainen kone se silloin on?', 'vipu | pyörä | kalteva taso'),
  Q('Rullalauta liikkuu kevyesti. Mikä yksinkertainen kone siinä on?', 'pyörä | vipu | kalteva taso'),
  Q('Haluat nostaa ison kaverin keinulaudalla. Missä kohdassa istut?', 'aivan päässä | aivan keskellä | hänen vieressään'),
  V(true, 'Loivaa mäkeä on kevyempi kävellä ylös kuin jyrkkää.'), V(true, 'Vipu kääntyy tukipisteen ympäri.'), V(false, 'Kalteva taso on suora lattia.'), V(false, 'Vipu tarvitsee sähköä, jotta se toimii.'));
add('G2-701',
  Q('Mikä on akseli?', 'pyörien välinen tikku | auton etuikkuna | pyörän kumi'),
  Q('Itse tehty auto kääntyy sivulle. Mitä tarkistat?', 'ovatko pyörät suorassa | onko väri kuivunut | onko auto painava'),
  V(true, 'Auton akselin pitää päästä pyörimään.'), V(true, 'Kun koe epäonnistuu, autoa voi parantaa.'), V(false, 'Auto kulkee paremmin, kun pyörät on liimattu kiinni koriin.'), V(true, 'Insinööri parantaa suunnitelmaansa monta kertaa.'));
add('G2-586',
  Q('Aikuinen ja sinä puratte vanhan kaukosäätimen. Mikä otetaan pois ensin?', 'paristo | nappi | tarra'),
  Q('Leivänpaahdin meni rikki. Minne se viedään?', 'sähkölaitteiden keräykseen | paperinkeräykseen | biojätteeseen'),
  V(true, 'Ennen kuin laite puretaan, johto on irti seinästä.'), V(true, 'Vanhan laitteen osasta voi rakentaa jotakin uutta.'), V(false, 'Rikkinäisessä laitteessa ei ole yhtään ehjää osaa.'), V(false, 'Pariston saa avata vasaralla.'));

/* 8 Ruoka */
add('G3-718',
  Q('Mikä hedelmä ei kasva Suomen puutarhoissa?', 'appelsiini | omena | luumu'),
  Q('Miten syömme talvella perunoita, vaikka maa on jäässä?', 'Ne säilyvät varastossa. | Ne kasvavat lumessa. | Ne tehdään jauhoista.'),
  V(true, 'Suomalaisella pellolla kasvaa ruista.'), V(true, 'Kaakaopuu kasvaa lämpimässä maassa.'), V(false, 'Riisiä viljellään Lapissa.'), V(false, 'Banaanit poimitaan Suomessa syksyllä.'));
add('G2-363',
  P('Mistä kasviksesta syömme lehdet?', 'vegetables/cabbage=(kaali) | vegetables/carrot=(porkkana) | vegetables/cucumber=(kurkku)'),
  P('Mistä kasviksesta syömme juuren?', 'vegetables/carrot=(porkkana) | vegetables/tomato=(tomaatti) | vegetables/broccoli=(parsakaali)'),
  Q('Avaat herneen palon. Mitä herneet ovat?', 'siemeniä | juuria | lehtiä'),
  P('Mistä kasviksesta syömme kukan nuput?', 'vegetables/broccoli=(parsakaali) | vegetables/potato=(peruna) | vegetables/tomato=(tomaatti)'),
  V(true, 'Omenan sisällä on siemeniä.'), V(true, 'Kurkku kasvaa kukasta.'), V(false, 'Porkkana kasvaa puun oksalla.'), V(false, 'Tomaatti kasvaa mullan alla.'));
add('G2-123',
  Q('Maito tuli meijeriin. Mitä sille tehdään ensin?', 'Se kuumennetaan. | Se jäädytetään. | Se värjätään.'),
  Q('Mistä voi tehdään?', 'kermasta | jauhoista | munasta'),
  V(true, 'Jogurttiin tarvitaan hyviä bakteereja.'), V(true, 'Leipäjuuston pinnassa on ruskeita paistopilkkuja.'), V(false, 'Kaupan maito on tullut tölkkiin suoraan lehmästä.'), V(false, 'Juusto tehdään kananmunasta.'));
add('G2-047',
  Q('Millä kala hengittää?', 'kiduksilla | keuhkoilla | evillä'),
  Q('Toit järvestä kalan kotiin. Mitä sille tehdään ennen paistamista?', 'Se perataan. | Se syötetään. | Se kuivataan pyyhkeellä.'),
  V(true, 'Muikku ui isossa parvessa.'), V(true, 'Ahvenen selkäevä on piikikäs.'), V(false, 'Hauki syö rannan kasveja.'), V(false, 'Kala nousee pinnalle hengittämään niin kuin ihminen.'));
add('G2-803',
  Q('Mistä luut saavat kalsiumia?', 'maidosta | sokerista | kurkusta'),
  Q('Mitä keho tarvitsee, jotta jaksat leikkiä?', 'energiaa | suolaa | väriä'),
  V(true, 'Kala ja pavut antavat keholle rakennusaineita.'), V(true, 'Marjoissa on vitamiineja.'), V(false, 'Yksi ruoka riittää, jos sitä syö paljon.'), V(false, 'Keho ei tarvitse talvella vettä.'));

/* 9 Kestävä arki */
add('G2-348',
  Q('Mistä materiaalista säilykepurkki on tehty?', 'metallista | puusta | villasta'),
  Q('Mitä vanhoista sanomalehdistä voidaan tehdä?', 'uutta paperia | uusia pulloja | uusia nauloja'),
  Q('Söit banaanin kotona. Minne kuori menee?', 'biojätteeseen | paperinkeräykseen | metallinkeräykseen'),
  Q('Mikä on tehty muovista?', 'shampoopullo | hiekkakakku | villasukka'),
  V(true, 'Lasipurkista voidaan tehdä uutta lasia.'), V(true, 'Paperi tehdään puusta.'), V(false, 'Metsään heitetty muovipussi muuttuu mullaksi talven aikana.'), V(false, 'Rikkinäinen lasi kuuluu biojätteeseen.'));
add('G2-693',
  Q('Mihin panet voileivän, jotta ei tule roskaa?', 'kannelliseen rasiaan | muovipussiin | paperiin'),
  Q('Retkellä jäi leipää yli. Mitä teet?', 'syön sen myöhemmin | heitän sen metsään | heitän sen roskiin'),
  V(true, 'Sama vesipullo kestää monta vuotta.'), V(true, 'Omenankarakin viedään metsästä pois.'), V(false, 'Purukumi katoaa metsästä yhdessä yössä.'), V(false, 'Retken roskat voi haudata sammalen alle.'));
add('G2-885',
  Q('Paidasta irtosi nappi. Mikä säästää luontoa eniten?', 'nappi ommellaan | ostetaan uusi paita | paita heitetään pois'),
  Q('Mikä on uudelleenkäyttöä?', 'Serkku saa paidan. | Paita viedään roskiin. | Paita unohtuu kaappiin.'),
  V(true, 'Tölkin pantin saa kaupasta takaisin.'), V(true, 'Kirjan lainaaminen säästää luontoa.'), V(false, 'Uusi lelu säästää luontoa enemmän kuin vanha.'), V(false, 'Vanhasta paperista ei voi tehdä mitään.'));
add('G2-023',
  Q('Mikä hajottaa pudonneen lehden mullaksi?', 'lierot ja sienet | kivet ja hiekka | linnut ja ketut'),
  Q('Avaatte keväällä kuopan, johon hautasitte roskia. Mikä on ennallaan?', 'muovikorkki | salaatinlehti | leivänpala'),
  V(true, 'Lehti maatuu lämpimässä nopeammin kuin kylmässä.'), V(true, 'Uudet kasvit käyttävät mullan ravinteita.'), V(false, 'Lasinsiru maatuu maassa vuodessa.'), V(false, 'Lehti maatuu nopeimmin, kun maa on jäässä.'));
add('G2-694',
  Q('Lähdet huoneesta viimeisenä. Mitä teet?', 'sammutan valot | avaan ikkunan | kytken television'),
  Q('Harjaat hampaita. Miten säästät vettä?', 'suljen hanan | jätän hanan auki | harjaan suihkussa'),
  V(true, 'Lämmin suihkuvesi vie energiaa.'), V(true, 'Pyykkikone kannattaa täyttää ennen pesua.'), V(false, 'Suomessa on niin paljon järviä, ettei vettä tarvitse säästää.'), V(false, 'Pitkä suihku vie vettä yhtä vähän kuin lyhyt.'));

/* 10 Kevät herää */
add('G2-903',
  Q('Krassi kasvoi pimeässä kaapissa. Millainen siitä tuli?', 'keltainen ja pitkä | vihreä ja vahva | punainen ja lyhyt'),
  Q('Tutkitte, tarvitseeko krassi vettä. Mikä on molemmilla purkeilla sama?', 'valo | vesi | ei mikään'),
  V(true, 'Siemen voi itää pimeässä mullassa.'), V(true, 'Taimi kuivuu, jos se ei saa vettä.'), V(false, 'Kokeessa kannattaa muuttaa monta asiaa kerralla.'), V(false, 'Siemen on kuollut, koska se on kuiva.'));
add('G2-364',
  Q('Tuulee kovasti, mutta kukka ei lennä pois. Mikä osa pitää siitä kiinni?', 'juuri | terälehti | siemen'),
  Q('Minkä osan sisällä vesi nousee mullasta kukkaan?', 'varren | siemenen | terälehden'),
  Q('Mikä osa ottaa vastaan auringon valoa?', 'lehti | juuri | siemen'),
  Q('Mikä osa houkuttelee kimalaisen luokseen?', 'kukka | juuri | varsi'),
  V(true, 'Kasvi tekee lehdissään itselleen ravintoa.'), V(true, 'Siemenestä voi kasvaa uusi kasvi.'), V(false, 'Juuret kasvavat valoa kohti.'), V(false, 'Kasvi pärjää koko kesän ilman valoa.'));
add('G2-365',
  Q('Perhosen muna kuoriutuu. Kuka sieltä tulee?', 'toukka | perhonen | kotelo'),
  Q('Sammakon poikanen elää aluksi vedessä. Mikä sen nimi on?', 'nuijapää | toukka | vasa'),
  V(true, 'Nuijapäälle kasvavat takajalat ennen etujalkoja.'), V(true, 'Perhonen munii kasvin lehdelle.'), V(false, 'Perhosen kotelosta kuoriutuu toukka.'), V(false, 'Sammakon kutua saa ottaa purkissa kotiin.'));
add('G2-601',
  Q('Mitä kimalaisen karvoihin tarttuu kukasta?', 'siitepölyä | hiekkaa | siemeniä'),
  Q('Mustikan kukka pölyttyi. Mitä siitä tulee?', 'marja | lehti | juuri'),
  V(true, 'Moni omenapuu tarvitsee pölyttäjiä.'), V(true, 'Perhonenkin voi kuljettaa siitepölyä.'), V(false, 'Kimalaiset kannattaa ajaa pois puutarhasta.'), V(false, 'Siitepöly on kukan likaa.'));
add('G2-743',
  Q('Löydät ruohikosta eläimen, jolla on kahdeksan jalkaa. Mikä se voi olla?', 'hämähäkki | muurahainen | leppäkerttu'),
  Q('Olet katsonut muurahaista luupilla. Mitä teet lopuksi?', 'päästän sen pois | vien sen kotiin | annan sen linnulle'),
  V(true, 'Kimalaisella on kuusi jalkaa.'), V(true, 'Kastemadolla ei ole jalkoja.'), V(false, 'Hämähäkki on hyönteinen, koska se on pieni.'), V(false, 'Hyönteisellä on neljä jalkaa niin kuin kissalla.'));
add('G2-696',
  Q('Mikä niityn kukka on ensin keltainen ja sitten valkoinen pallo?', 'voikukka | kissankello | apila'),
  Q('Miksi kimalaiset tarvitsevat niityn kukkia?', 'ruoaksi | varjoksi | leluiksi'),
  V(true, 'Keltaista niittyleinikkiä ei saa syödä.'), V(true, 'Valkovuokko on kaunis mutta myrkyllinen.'), V(false, 'Rauhoitetun kasvin saa poimia, jos ottaa yhden.'), V(false, 'Suomessa on nyt enemmän niittyjä kuin sata vuotta sitten.'));
add('G2-600',
  Q('Miten voikukan siemen pääsee uuteen paikkaan?', 'Se lentää. | Se ui. | Se kävelee.'),
  Q('Takiainen tarttuu koiran turkkiin. Mitä hyötyä siitä on kasville?', 'Siemen pääsee kauas. | Koira kastelee sen. | Siemen kasvaa turkissa.'),
  V(true, 'Terhosta voi kasvaa tammi.'), V(true, 'Lintu voi viedä siemenen marjan mukana uuteen paikkaan.'), V(false, 'Siemen kasvaa parhaiten aivan ison kasvin varjossa.'), V(false, 'Vaahteran siemen putoaa maahan suoraan kuin kivi.'));

/* 11 Kartta */
add('G2-369',
  Q('Mikä ilmansuunta on kartalla ylhäällä?', 'pohjoinen | etelä | länsi'),
  Q('Katsot pohjoiseen. Mikä ilmansuunta on selkäsi takana?', 'etelä | itä | länsi'),
  Q('Katsot pohjoiseen. Mikä ilmansuunta on oikealla puolellasi?', 'itä | länsi | etelä'),
  Q('Missä ilmansuunnassa aurinko laskee?', 'lännessä | idässä | pohjoisessa'),
  Q('Mikä väline näyttää, missä pohjoinen on?', 'kompassi | kello | lämpömittari'),
  Q('Lähdet Rovaniemeltä Helsinkiin. Mihin suuntaan matkustat?', 'etelään | pohjoiseen | länteen'),
  V(true, 'Etelä on kartalla alhaalla.'), V(true, 'Itä ja länsi ovat vastakkaisia suuntia.'), V(true, 'Suomessa aurinko on keskipäivällä etelässä.'), V(false, 'Kun käännyt, pohjoinen kääntyy mukanasi.'), V(false, 'Länsi on kartalla oikealla.'), V(false, 'Kun käännyt ympäri, pohjoinen vaihtaa paikkaa.'));
add('G2-588',
  Q('Maata, jonka ympärillä on vettä joka puolella. Mikä se on?', 'saari | niemi | lahti'),
  Q('Vesi työntyy syvälle maan sisään. Mikä paikka se on?', 'lahti | niemi | mäki'),
  Q('Mihin suuntaan joki virtaa?', 'alamäkeen | ylämäkeen | ympyrää'),
  Q('Rakennatte hiekasta mäen ja järven. Mikä se on?', 'pienoismalli | oikea maisema | valokuva'),
  V(true, 'Niemen kärjestä näkee vettä monessa suunnassa.'), V(true, 'Järvi on kartalla yleensä sininen.'), V(false, 'Niemi on vettä.'), V(false, 'Joki alkaa merestä ja päättyy mäelle.'));
add('G2-034',
  Q('Mistä suunnasta kartta on piirretty?', 'ylhäältä | sivulta | takaa'),
  Q('Piirrät kartan muistista ja unohdat kioskin. Mitä teet?', 'lisään sen karttaan | heitän kartan pois | väitän, ettei kioskia ole'),
  V(true, 'Kaksi lasta voi piirtää samasta kylästä erilaiset kartat.'), V(true, 'Tutun reitin voi osata ulkoa.'), V(false, 'Muistista piirretty kartta on pilalla, jos talo on liian iso.'), V(false, 'Talo on kartalla yhtä suuri kuin oikeasti.'));

/* 12 Turvallinen kesä */
add('G2-118',
  Q('Haluat uimaan. Mitä teet ensin?', 'pyydän aikuisen mukaan | hyppään laiturilta | sukellan pohjaan'),
  Q('Milloin pelastusliivit puetaan?', 'rannalla | kun vene keinuu | kun ollaan jo vedessä'),
  Q('Kaveri on hädässä vedessä. Mitä heität hänelle?', 'pelastusrenkaan | kiven | eväsrepun'),
  Q('Joku on hädässä vedessä, eikä aikuista näy. Mihin soitat?', 'hätänumeroon | uimahalliin | kaverille'),
  V(true, 'Hukkuva voi vajota aivan hiljaa.'), V(true, 'Järvessä uidaan rannan suuntaisesti.'), V(false, 'Lapsi, joka osaa uida, saa mennä järveen yksin.'), V(false, 'Tuntemattomaan veteen voi hypätä pää edellä.'));
add('G2-025',
  Q('Mitä uimahallissa tehdään ennen altaaseen menoa?', 'peseydytään | juostaan | syödään'),
  Q('Vedät keuhkot täyteen ilmaa ja olet selälläsi vedessä. Mitä tapahtuu?', 'Kellun paremmin. | Vesi lämpenee. | Vajoan heti.'),
  V(true, 'Selällään voi kellua ja hengittää rauhassa.'), V(true, 'Uimaan opitaan vähän kerrallaan.'), V(false, 'Kun lapsella on kellukkeet, aikuista ei tarvita.'), V(false, 'Uimahallin altaan reunalla juostaan.'));
add('G2-117',
  Q('Kypärä on oikein päässä. Minkä se peittää?', 'otsan | silmät | leuan'),
  Q('Minkä värinen on pyörän takavalo?', 'punainen | valkoinen | vihreä'),
  V(true, 'Kahdeksanvuotias saa pyöräillä jalkakäytävällä.'), V(true, 'Pimeällä pyörässä palaa valo edessä ja takana.'), V(false, 'Lyhyellä pyörämatkalla kypärää ei tarvita.'), V(false, 'Pyörän soittokello on koriste.'));
add('G2-681',
  Q('Ajat potkulaudalla, ja kävelijä tulee vastaan. Mitä teet?', 'hidastan | ajan kovempaa | suljen silmät'),
  Q('Milloin kokeilet potkulaudan jarrua?', 'ennen lähtöä | alamäen keskellä | matkan jälkeen'),
  V(true, 'Potkulaudalla ajetaan kypärä päässä.'), V(true, 'Kun potkulautailija katsoo taakse, kädet pysyvät tangossa.'), V(false, 'Samalla potkulaudalla saa ajaa kaksi yhtä aikaa.'), V(false, 'Potkulauta pysähtyy märällä tiellä nopeammin kuin kuivalla.'));
add('G2-612',
  Q('Olet uimassa, ja alkaa jyristä. Mitä teet?', 'nousen heti vedestä | sukellan pohjaan | menen puun alle'),
  Q('Milloin aurinko polttaa kesällä eniten?', 'keskipäivällä | aamulla | illalla'),
  V(true, 'Helteellä juodaan enemmän kuin tavallisesti.'), V(true, 'Autossa ollaan turvassa ukkoselta.'), V(false, 'Pilvisenä kesäpäivänä iho ei voi palaa.'), V(false, 'Yksinäinen puu suojaa hyvin ukkoselta.'));

/* the parts the teacher watches: rubrics/fi.json */
const WRITE = {
  'G2-742': [{ id: 'maa', prompt: 'Tutki metsässä maata: neulasia, sammalta, käpyjä.' }, { id: 'puu', prompt: 'Tutki yhtä puuta: runkoa, oksia, kuorta.' }],
  'G2-691': [{ id: 'suola', prompt: 'Liukeneeko suola veteen?' }, { id: 'jauho', prompt: 'Liukeneeko jauho veteen?' }],
  'G2-700': [{ id: 'mukit', prompt: 'Tee torni mukeista.' }, { id: 'palikat', prompt: 'Tee torni palikoista.' }],
  'G2-134': [{ id: 'porkkana', prompt: 'Pese porkkana, kuori se ja paloittele se.' }, { id: 'kurkku', prompt: 'Pese kurkku, leikkaa päät pois ja viipaloi se.' }],
  'G2-833': [{ id: 'kolme', prompt: 'Kulje lähdöstä kolmelle rastille.' }, { id: 'paluu', prompt: 'Kulje kahdelle rastille ja takaisin lähtöön.' }],
  'G2-979': [{ id: 'lemmikki', prompt: 'Pitäisikö luokassa olla akvaario?' }, { id: 'kengat', prompt: 'Pitäisikö koulussa olla sukkasillaan?' }],
};
Object.assign(T, require('./_fi-units-world-2-checks-data-yht.js')({ V, P, Q }));
const START = require('./_fi-units-world-2-checks-data-start.js')({ V, P, Q });
module.exports = { T, START, WRITE };
