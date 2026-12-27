'use strict';
/**
 * Finnish sub lessons (sijaistunnit), ympäristöoppi 1. luokka: the texts by worksheet type (fi-units-world-1, 2026-12-26). Every text is true of ALL
 * pages of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as sinä, ” … ” is what is said to
 * the class. Nothing here asks a child about its home, its body or its family, and nothing needs water, ice, tasting or a walk. Types whose text
 * stands in fi-aik1-weeks.js, fi-aik2-weeks.js or fi-mat1/2/3-weeks.js are not repeated here: one owner per type. Merged by apply-texts.js.
 */
const T = (say, first, stuck) => ({ say, first, stuck });
const P = {};
const add = (point, type, say, first, stuck) => { (P[point] = P[point] || { byType: {} }).byType[type] = T(say, first, stuck); };

// --- syksy metsässä ja pihalla
add('1:tree-parts', 'G1-754',
  '”Puussa on monta osaa, ja jokaisella on oma tehtävänsä. Lue ensin, mitä kysytään, ja katso sitten puuta.”',
  'Piirrä taululle puu ja sen alle maanpinta. Osoita kohtia ja anna luokan nimetä ne: runko, oksa, latvus, juuret. Pyyhi sanat pois ja lue arkin ohje ääneen.',
  'Oppilas esittää puuta: jalat ovat juuret, vartalo on runko ja käsivarret ovat oksat. Sitten hän etsii saman kohdan kuvasta.');
add('1:tree-leaves-fruits', 'G1-764',
  '”Puun tunnistaa monesta asiasta: lehdestä, siemenestä ja rungosta. Lue vihje kokonaan, ennen kuin vastaat.”',
  'Jos ikkunasta näkyy puu, katsokaa sitä yhdessä. Onko lehti iso vai pieni? Onko reuna sileä vai hampainen? Jos puu on jo paljas, katsokaa sen runkoa: onko kuori valkoinen vai ruskea? Lue sitten arkin tehtävät ääneen yksi kerrallaan. Lehden voi piirtää, jos sitä ei ole liimattavaksi.',
  'Peitä muut rivit paperilla. Oppilas kuvailee yhden lehden omin sanoin ja vertaa sitä vaihtoehtoihin.');
add('1:conifers', 'G1-951',
  '”Kuusi, mänty ja kataja ovat havupuita. Ne erottaa toisistaan, kun katsoo neulasia ja käpyjä tarkasti.”',
  'Pyydä luokkaa näyttämään sormilla pitkää ja lyhyttä neulasta. Lue sitten arkin ohje ja ensimmäinen kohta ääneen. Oppilaat perustelevat valintansa: ”Mistä sen näkee?”',
  'Kysy yksi asia kerrallaan. Ovatko neulaset pitkät vai lyhyet? Montako niitä on yhdessä?');
add('1:mushrooms-look-never-taste', 'G1-769',
  '”Sieniä saa katsoa, piirtää ja ihailla. Suuhun niitä ei panna. Ruokasienet valitsee ja valmistaa aikuinen.”',
  'Piirrä taululle sieni ja nimetkää yhdessä lakki ja jalka. Kysy: ”Kenelle näytät sienen, jota et tunne?” Lue arkin tehtävät ääneen.',
  'Oppilas nimeää ensin kuvan sienen osat ääneen, vasta sitten hän kirjoittaa. Tekoja miettiessä auttaa kysymys: ”Voisiko tästä tulla jollekin paha olo?”');
add('1:migrating-birds', 'G1-952',
  '”Osa linnuista lähtee syksyllä pitkälle matkalle, osa jää tänne talveksi. Mieti jokaisen linnun kohdalla, mitä se syö ja löytyykö sitä talvella.”',
  'Oikea seinä on etelä, vasen seinä on Suomi. Sano ”varis” ja ”kurki”. Oppilaat osoittavat, minne lintu heidän mielestään kuuluu talvella. Varis on hyvä pulma: osa lähtee ja osa jää. Lue sitten arkin linnut ääneen.',
  'Kysy: ”Syökö lintu hyönteisiä?” Hyönteiset katoavat talveksi, siemeniä löytyy lumenkin aikaan.');
add('K:seasons', 'G1-753',
  '”Metsän eläimillä on erilaisia keinoja selvitä talvesta. Yksi nukkuu, toinen kerää varastoja, kolmas etsii ruokaa lumen alta.”',
  'Leikkikää minuutti: kun sanot ”pesä”, kaikki käpertyvät pulpetin ääreen, ja kun sanot ”lumi”, he kahlaavat paikallaan. Lue sitten arkin ohje ja eläinten nimet ääneen.',
  'Oppilas kertoo ensin, missä eläin voisi olla tammikuussa. Vastaus löytyy usein siitä.');
add('K:autumn-finds-sort', 'K-745',
  '”Arkille on kerätty syksyn löytöjä. Katso jokaista tarkasti: mistä puusta tai varvusta se on voinut tulla?”',
  'Kysy, mitä oppilaat ovat nähneet maassa koulumatkalla syksyllä. Nimetkää sitten arkin yläreunan kuvat yhdessä. Yksi rivi, yksi vastaus.',
  'Oppilas kuvailee löytöä: onko se ohut, pyöreä vai kova? Hän vertaa sitä yläreunan kuviin.');
add('K:seasons', 'K-207',
  '”Vaatekaapissa on kesän ja talven vaatteet sekaisin. Mihin aikaan vuodesta tätä vaatetta tarvitaan?”',
  'Esitä ilman ääntä, että palelet, ja sitten, että sinulla on kuuma. Luokka sanoo, mitä voisit pukea tai riisua. Vetäkää arkin ensimmäinen viiva yhdessä.',
  'Kysy: ”Pärjäisitkö tällä lumihangessa?” Vastaus kertoo, kumpaan laatikkoon viiva vie.');
add('K:seasons', 'K-322',
  '”Vuodessa on neljä vuodenaikaa, ja jokaisella on oma laatikkonsa. Katso kuvasta, mitä siinä tapahtuu.”',
  'Luetelkaa vuodenajat kuorossa niin, että aloitatte tästä päivästä. Pyydä jokaisesta yksi asia, jonka silloin näkee ulkona. Lukekaa laatikoiden nimet arkista.',
  'Oppilas etsii kuvasta vihjeen: lunta, lehtiä, kukkia tai uimareita. Hän sanoo vihjeen ääneen ennen kuin vetää viivan.');

// --- keho ja aistit
add('1:body-parts', 'G1-356',
  '”Hahmossa on numeroita. Etsi numero, sano kehon osan nimi ja kirjoita se ruutuihin, yksi kirjain ruutuun.”',
  'Leikkikää hetki: ”Kosketa otsaa. Kosketa varpaita. Kosketa kyynärpäätä.” Näytä sitten taululla, miten sana kirjoitetaan ruutuihin.',
  'Oppilas laskee ensin ruudut. Hän sanoo sanan hitaasti ja kirjoittaa yhden kirjaimen jokaista äännettä kohti.');
add('K:human-body', 'K-354',
  '”Sanat ovat valmiina sanapankissa. Viiva kertoo, mihin kohtaan kehoa sana kuuluu.”',
  'Lukekaa sanapankki yhteen ääneen ja näyttäkää jokainen osa omasta kehosta. Vie sitten sormi pitkin ensimmäistä viivaa, jotta kaikki näkevät, mihin se osoittaa.',
  'Oppilas vetää yli ne sanat, jotka hän on jo käyttänyt. Jäljellä olevista on helpompi valita.');
add('1:joints-and-bones', 'G1-065',
  '”Keho taipuu vain niistä kohdista, joissa on nivel. Kokeile ensin omalla kädelläsi ja jalallasi, sitten katso kuvaa.”',
  'Kaikki seisovat ja taivuttavat vuorotellen rannetta, kyynärpäätä, polvea ja nilkkaa. Kysy: ”Miltä kävely näyttäisi, jos polvi ei taipuisi?” Lue arkin ohje ääneen.',
  'Oppilas koskettaa omaa niveltään ja sanoo sen nimen. Sitten hän etsii saman kohdan kuvasta.');
add('K:five-senses', 'K-355',
  '”Me tutkimme maailmaa silmillä, korvilla, nenällä, kielellä ja iholla. Millä niistä saat tästä asiasta eniten selville?”',
  'Pyydä kaikkia sulkemaan silmät ja kuuntelemaan puoli minuuttia. ”Mitä kuulit?” Katsokaa sitten, mitkä kehon osat arkin toisella puolella on.',
  'Oppilas esittää, mitä asialla tehdään: haistaa, maistaa, kuuntelee, katsoo tai koskee. Liike kertoo vastauksen.');
add('1:five-senses', 'G1-357',
  '”Jokaisella aistilla on oma laatikko. Usein asiaa voi tutkia monella aistilla, mutta yksi niistä kertoo eniten.”',
  'Kopauta pulpettia niin, etteivät oppilaat näe kättäsi. ”Millä aistilla sait tämän selville?” Lukekaa sitten laatikoiden sanat yhdessä.',
  'Kysy: ”Jos silmäsi olisivat kiinni, saisitko sen silti selville?” Näin yksi vaihtoehto kerrallaan jää pois.');
add('1:five-senses', 'G1-358',
  '”Jokaisella rivillä on yksi kuva ja kehon osia. Ympyröi se, jolla tutkit asiaa parhaiten.”',
  'Käykää yhdessä läpi, mitä silmä, korva, nenä, kieli ja käsi tekevät. Tehkää ensimmäinen rivi niin, että luokka näyttää vastauksen koskettamalla omaa kehon osaansa.',
  'Oppilas peittää muut rivit ja miettii, missä hän kohtaa kuvan asian. Mitä hän silloin tekee ensimmäiseksi?');
add('1:healthy-habits', 'G1-404',
  '”Pöpöt ovat niin pieniä, ettei niitä näe. Joka rivillä on kuva, jossa ne eivät pääse eteenpäin. Etsi se.”',
  'Näytä, miten aivastat kyynärtaipeeseen. ”Minne pöpöt jäivät?” Kerratkaa, milloin kädet pestään. Tehkää arkin ensimmäinen rivi yhdessä.',
  'Oppilas kertoo, mitä lapsi kuvassa tekee. Kysy: ”Pääsevätkö pöpöt nyt toisen luo vai jäävätkö ne tähän?”');
add('1:food-groups', 'G1-207',
  '”Monen koulun ruokalassa on kuva lautasesta, jolla on monenlaista ruokaa. Tänään ruoat lajitellaan samalla tavalla. Mikään ruoka ei ole väärä.”',
  'Piirrä taululle iso ympyrä lautaseksi. Kysy, mitä ruokalassa oli viimeksi ja mihin kohtaan lautasta se pantiin. Lukekaa arkin ryhmien nimet.',
  'Kysy: ”Onko tämä peräisin puutarhasta, viljapellolta vai eläimeltä?” Se auttaa useimmissa kuvissa.');
add('K:fruit-vegetable', 'K-202',
  '”Kaupassa hedelmät ja vihannekset ovat usein omissa laatikoissaan. Mihin laatikkoon tämä kuuluu?”',
  'Sano ”päärynä” ja ”lanttu” ja kysy, kumpi on hedelmä. Nimetkää arkin kuvat yhdessä, niin kaikki tietävät, mistä on kyse.',
  'Kysy, miten sitä yleensä syödään: jälkiruokana ja välipalana vai salaatissa ja keitossa? Kaupan hylly auttaa enemmän kuin sääntö.');
add('1:animal-products', 'G1-751',
  '”Moni tuttu asia on peräisin maatilalta. Mieti, miltä eläimeltä se saadaan ja mitä siitä tehdään.”',
  'Kysy, onko jollakin päällä jotain villaista. Mistä villa tulee? Lue arkin tehtävät ääneen. Jos joku sanoo, että eläimistä saadaan myös lihaa, vastaa rauhallisesti kyllä ja jatka.',
  'Oppilas kertoo ensin, mitä eläin tekee: munii, lypsetään, keritään tai kerää mettä. Siitä löytyy pari.');

// --- sää, talvi ja taivas
add('1:weather', 'G1-363',
  '”Tässä on viikon sää. Lue kysymys, etsi oikea kuva ja ympyröi päivä.”',
  'Luetelkaa viikonpäivät ja niiden lyhenteet ma, ti, ke, to ja pe. Lue ensimmäinen kysymys ääneen. Luokka etsii taulukosta kuvan ja kertoo päivän sormella osoittaen.',
  'Oppilas etsii ensin kuvan ja kulkee sormella siitä suoraan päivän nimeen. Vasta sitten hän katsoo vastausrivin.');
add('K:weather-temperature', 'K-211',
  '”Jotkin asiat ovat kuumia ja jotkin kylmiä. Mieti, miltä tämä tuntuisi, vaikka et saisi koskea siihen.”',
  'Hierokaa käsiä yhteen, kunnes ne lämpenevät. ”Mikä on kuumempi kuin kätesi? Mikä kylmempi?” Vetäkää arkin ensimmäinen viiva yhdessä.',
  'Oppilas miettii, missä asia yleensä on: uunissa ja auringossa vai jääkaapissa ja lumessa.');
add('1:dress-in-layers', 'G1-042',
  '”Pakkasella vaatteet puetaan kerroksittain. Lue ensin lämpömittari, sitten päätät, mitä tarvitaan.”',
  'Katsokaa, paljonko koulun mittari näyttää tänään, tai sano lukema itse. Kysy: ”Mikä vaate puetaan aivan ensimmäiseksi?” Älä kysy, mitä keneltäkin puuttuu. Lue arkin tehtävät ääneen.',
  'Oppilas pukee mielessään hahmon alkaen ihosta. Joka vaatteen kohdalla hän kysyy: ”Mahtuuko tämän päälle vielä jotain?”');
add('1:winter-birds', 'G1-957',
  '”Ruokintapaikalla on vilskettä. Laske rauhassa: jokainen lintu lasketaan yhden kerran.”',
  'Kysy, mistä väristä tai koosta lintu on helppo tunnistaa. Sovitaan yhdessä, miten lasketaan: kosketa kuvaa ja sano luku. Lue arkin tehtävät ääneen.',
  'Oppilas panee pienen pisteen jokaisen lasketun linnun viereen. Hän laskee yhden lajin kerrallaan.');
add('1:animal-tracks', 'G1-772',
  '”Lumeen jää jälki jokaisesta kulkijasta. Katso jäljen kokoa, muotoa ja sitä, missä järjestyksessä jäljet ovat.”',
  'Piirrä taululle kaksi jälkeä, iso ja pieni. ”Kumman jätti painavampi eläin?” Hypätkää sitten paikoillanne ja miettikää, millaiset jäljet siitä jäisivät lumeen. Lue arkin ohje ääneen.',
  'Kysy kolme asiaa: onko jälki iso vai pieni, onko siinä varpaita vai sorkka, ja onko eläin kävellyt vai hypännyt?');
add('1:day-night-sky', 'G1-636',
  '”Taivas on aina yläpuolellamme, mutta se näyttää päivällä erilaiselta kuin yöllä. Mieti, milloin asian näkee parhaiten.”',
  'Kysy, millainen taivas oli, kun oppilaat tulivat kouluun. Muistuta, ettei aurinkoon katsota suoraan. Lue arkin tehtävät ääneen yksi kerrallaan.',
  'Oppilas sulkee silmät ja kuvittelee pihan ensin päivällä ja sitten myöhään illalla. Kummassa hetkessä asia näkyy?');
add('K:day-night', 'K-208',
  '”Osa kuvista kuuluu päivään, osa yöhön. Katso, mitä kuvassa tehdään tai mitä taivaalla näkyy.”',
  'Leikkikää: kun sanot ”yö”, kaikki nojaavat pulpettiin, ja kun sanot ”päivä”, he suoristautuvat. Vetäkää arkin ensimmäinen viiva yhdessä.',
  'Kysy: ”Tarvitaanko tähän valoa vai pimeää?” Oppilas selittää vastauksensa ennen kuin vetää viivan.');
add('1:daylight-hours', 'G1-637',
  '”Yksi ruutu on yksi tunti. Lue rivin alusta, montako tuntia aurinko on ylhäällä, ja väritä yhtä monta ruutua. Jos rivit ovat valmiiksi väritetyt, siirry suoraan kysymyksiin.”',
  'Kysy: ”Oliko aamulla valoisaa, kun tulit kouluun?” Näytä sitten taululla, miten rivi väritetään vasemmasta reunasta alkaen. Tehkää yksi rivi yhdessä.',
  'Oppilas laskee ruudut kynän kärjellä ja merkitsee viimeisen pisteellä. Sitten hän värittää pisteeseen asti.');
add('1:weather-through-the-seasons', 'G1-162',
  '”Sää muuttuu vuoden mittaan. Mieti, millaista ulkona on kunakin vuodenaikana ja mitä silloin puetaan.”',
  'Kysy, millainen sää tänään on ja mihin vuodenaikaan se sopii. Lue arkin tehtävät ääneen. Jos arkilla on lämpötiloja, kertaa: miinusmerkki tarkoittaa pakkasta.',
  'Oppilas valitsee ensin helpoimman vuodenajan. Kun yksi pari on löytynyt, vaihtoehtoja on vähemmän.');

// --- materiaalit, vesi ja tekniikka
add('1:sort-by-property', 'G1-898',
  '”Esine voi olla kova tai pehmeä, sileä tai karhea. Kuvittele, että pidät sitä kädessäsi.”',
  'Kosketelkaa pulpetin kantta, hihaa ja pyyhekumia. Millainen kukin on? Etsikää sanoja yhdessä: kova, pehmeä, sileä, karhea. Lue sitten arkin ohje.',
  'Etsi luokasta jotakin samanlaista ja anna oppilaan koskea sitä. Sana löytyy sormista.');
add('K:living-nonliving', 'K-201',
  '”Elävä kasvaa, tarvitsee ravintoa ja muuttuu. Eloton ei tee mitään näistä. Kumpi tämä on?”',
  'Vertaa itseäsi ja tuolia: ”Kumpi meistä syö lounasta? Kumpi kasvaa?” Muistuta, että kasvitkin ovat eläviä, vaikka ne pysyvät paikallaan.',
  'Kysy kolme kertaa: kasvaako se, tarvitseeko se vettä tai ruokaa, voiko siitä syntyä uusia? Yksikin kyllä auttaa eteenpäin.');
add('K:natural-made', 'K-214',
  '”Osa asioista kasvaa tai syntyy luonnossa, osan ihminen on valmistanut. Mistä tämä on tullut?”',
  'Kysy: ”Kasvaako tuoli puussa?” Puhukaa siitä, että puu on luonnosta mutta tuoli on tehty. Vetäkää ensimmäinen viiva yhdessä.',
  'Oppilas miettii, voisiko asian löytää metsästä sellaisena kuin se on kuvassa.');
add('1:materials-recycling', 'G1-364',
  '”Jokainen esine on tehty jostakin. Lue sanapankki ja mieti, mitä ainetta kuvan esine on.”',
  'Kopauttakaa pöytää, ikkunaa ja kynäpurkkia. Kuuleeko eron? Lukekaa sanapankki yhteen ääneen ja sanokaa jokaisesta sanasta yksi esine.',
  'Kysy: ”Meneekö se rikki pudotessaan? Voiko sen repiä? Taipuuko se?” Aine löytyy usein näin.');
add('K:recycling', 'K-357',
  '”Kaikki kuvien tavarat ovat jätettä, ja pakkaukset ovat tyhjiä. Mieti, mihin astiaan ne viedään, jotta aine saadaan uudelleen käyttöön.”',
  'Kysy, mitä astioita luokassa tai koulun pihalla on. Lukekaa arkin astioiden nimet ääneen. Vetäkää ensimmäinen viiva yhdessä.',
  'Oppilas sanoo ensin, mistä aineesta tavara on tehty. Aineen nimi ja astian nimi kuuluvat usein yhteen.');
add('K:recycling', 'K-366',
  '”Joka rivillä on yksi jäte ja viisi astiaa. Ympyröi astia, johon se kuuluu.”',
  'Lukekaa astioiden nimet rivin yläpuolelta: biojäte, kartonki, lasi, metalli, muovi. Näytä jokin roska luokasta ja kysy, mihin se menisi. Tehkää rivi 1 yhdessä.',
  'Kysy: ”Mätäneekö se? Särkyykö se? Voiko sen rutistaa?” Näin väärät astiat jäävät pois yksi kerrallaan.');
add('1:deposit-return', 'G1-012',
  '”Tyhjä pullo tai tölkki lähtee kaupasta uudelle matkalle. Lue vaiheet ja mieti, mitä tapahtuu ensin.”',
  'Kysy, kuka on nähnyt panttikoneen ja mitä siinä tehdään. Näytä sormilla, miten pullo pannaan koneeseen. Lue arkin tehtävät ääneen. Jos arkilla lasketaan, tehkää ensimmäinen lasku yhdessä.',
  'Oppilas etsii ensin sen, mikä tapahtuu aivan alussa, ja sen, mikä tulee viimeisenä. Väliin jäävät löytyvät sitten helpommin.');
add('1:hinge-lock-zipper', 'G1-013',
  '”Avaamme ja suljemme tavaroita koko päivän. Mieti, mikä pieni osa tekee sen mahdolliseksi.”',
  'Avaa ja sulje luokan ovi hitaasti. ”Mikä osa kääntyy?” Pyydä sitten oppilaita kokeilemaan jotakin omasta repustaan tai takistaan. Muistuta: sormet pois oven välistä.',
  'Oppilas näyttää käsillään, miten tavara avataan: kiertää, vetää, painaa vai kääntää. Liike vie oikean sanan luo.');
add('1:sink-float', 'G1-204',
  '”Kuvittele iso vesiastia. Pysyykö esine pinnalla vai painuuko se pohjaan? Saat arvata, kunhan perustelet.”',
  'Kysy: ”Uppoaako korkki? Entä avain?” Muistuta, että iso ei aina uppoa eikä pieni aina kellu. Vettä ei tarvita, tänään ajatellaan.',
  'Kysy, mistä aineesta esine on ja onko sen sisällä ilmaa. Oppilas kertoo arvauksensa ennen kuin vetää viivan.');
add('1:puddle-to-ocean', 'G1-899',
  '”Vesiä on monenkokoisia, lätäköstä mereen asti. Katso, seisooko vesi paikallaan vai virtaako se.”',
  'Näyttäkää käsillä: lätäkkö on pieni ympyrä edessä, meri on niin leveä kuin kädet yltävät. Virtaava vesi on aaltoileva käsi. Lue sitten arkin ohje ääneen.',
  'Oppilas vertaa aina kahta vettä kerrallaan: kumpi on isompi? Näin järjestys rakentuu pala palalta.');

// --- eläimet
add('K:animal-groups-homes', 'K-204',
  '”Osa eläimistä asuu ihmisen luona, osa elää luonnossa omillaan. Missä tämä eläin asuu?”',
  'Kuiskaa eläimen nimi yhdelle oppilaalle, joka esittää sen. Luokka arvaa ja sanoo, voisiko sen kanssa asua kotona. Vetäkää ensimmäinen viiva yhdessä.',
  'Kysy: ”Kuka antaa sille ruokaa?” Lemmikin ruokkii ihminen, villieläin etsii ruokansa itse.');
add('K:animal-groups-homes', 'K-209',
  '”Maatilalla ihminen hoitaa eläimiä. Villieläin pitää huolta itsestään. Kumpi tämä on?”',
  'Äännelkää yhdessä kuin maatilalla: kuka määkii, kuka röhkii? Nimetkää sitten arkin eläimet.',
  'Oppilas miettii, nukkuuko eläin navetassa ja tallissa vai metsässä ja savannilla.');
add('K:animal-babies', 'K-205',
  '”Jokaisella aikuisella eläimellä on tällä arkilla poikanen. Katso nokkaa, korvia ja jalkoja, niin löydät sen.”',
  'Kysy, mikä on koiran poikasen nimi. Entä lampaan? Etsikää yhdessä arkin ensimmäinen pari ja vetäkää viiva.',
  'Oppilas valitsee yhden asian, esimerkiksi jalat, ja vertaa sitä kaikkiin poikasiin.');
add('1:like-parents', 'G1-640',
  '”Poikanen muistuttaa vanhempaansa, mutta ei ole aivan samanlainen. Etsi, mikä on samaa ja mikä erilaista.”',
  'Kerratkaa tuttuja poikasten nimiä: mikä on koiran poikanen? Entä vuohen? Lue sitten arkin tehtävät ääneen.',
  'Oppilas katsoo ensin jalkoja, sitten päätä ja viimeiseksi väriä. Jokaisesta hän sanoo: samaa vai erilaista?');
add('1:farm-animal-families', 'G1-014',
  '”Maatilan eläinperheessä on emo, isä ja poikanen, ja jokaisella on oma nimi. Lue tai kuuntele tarkasti, ketä kysytään.”',
  'Lue arkin ensimmäinen kohta ääneen. Jos jokin sana on outo, sano se kaksi kertaa ja anna luokan toistaa. Lue arvoitukset niin, että kaikki ehtivät miettiä.',
  'Oppilas etsii ensin perheen, jonka nimet hän tuntee varmasti, ja jättää oudot sanat viimeiseksi.');
add('1:habitats-needs', 'G1-202',
  '”Jotkut eläimet elävät maalla, toiset vedessä. Katso, millä eläin liikkuu: jaloilla, siivillä vai evillä.”',
  'Kävelkää paikoillanne ja tehkää sitten käsillä uintiliikkeitä. Kysy, kuka eläimistä tarvitsee eviä. Nimetkää arkin eläimet yhdessä.',
  'Kysy: ”Mistä se löytää ruokansa ja missä se nukkuu?” Vastaus kertoo, kumpaan ryhmään eläin kuuluu.');
add('1:habitats-needs', 'G1-206',
  '”Yksi eläin syö kasveja, toinen syö muita eläimiä. Katso hampaita, kynsiä ja nokkaa.”',
  'Näyttäkää käsillä terävät kynnet ja sitten ruohoa jauhavat leuat. ”Kumpi pyydystää, kumpi laiduntaa?” Lukekaa arkin ryhmien nimet.',
  'Oppilas kertoo, miten eläin saa ruokansa. Jos sen pitää ottaa saalis kiinni, se on lihansyöjä.');
add('1:animal-classes-coverings', 'G1-201',
  '”Nisäkäs, lintu vai matelija? Jokaisella ryhmällä on omat tuntomerkkinsä, ja etsimme niitä tänään.”',
  'Kerratkaa yhdessä: nisäkäs imettää poikasiaan, linnulla on höyhenet ja nokka, matelijalla on suomuinen iho. Tehkää ensimmäinen eläin yhdessä.',
  'Kysy ensin höyhenistä, sitten karvoista ja lopuksi suomuista. Vastaukseksi jää yksi ryhmä.');
add('1:animal-classes-coverings', 'G1-205',
  '”Turkki, höyhenet vai suomut? Mieti, miltä eläin tuntuisi, jos sitä saisi silittää.”',
  'Kysy: ”Mitä hyötyä turkista on talvella? Entä höyhenistä?” Lukekaa ryhmien nimet arkista ja tehkää ensimmäinen eläin yhdessä.',
  'Oppilas katsoo eläimen selkää. Näkyykö siinä karvoja, sulkia vai pieniä levyjä?');
add('1:pet-care', 'G1-761',
  '”Lemmikki tarvitsee joka päivä hoitoa, ja aikuinen on siitä vastuussa. Mikä tälle eläimelle on hyväksi?”',
  'Kysy, mitä eläin tarvitsee ollakseen tyytyväinen. Oppilaan ei tarvitse kertoa omasta kodistaan: eläin voi olla tuttu, naapurin tai kirjasta. Lue arkin tehtävät ääneen.',
  'Oppilas vertaa: mitä itse tarvitsen joka päivä? Ruokaa, juomaa, lepoa ja rauhaa tarvitsee eläinkin.');
add('1:dog-cat-body-language', 'G1-768',
  '”Koira ja kissa eivät puhu, mutta niiden häntä, korvat ja ääni kertovat paljon. Katso, mitä eläin yrittää sanoa.”',
  'Esitä koiraa, joka jäykistyy ja murisee. ”Tulisitko lähemmäs?” Sovitaan: vieraan eläimen luo ei mennä, ennen kuin omistaja antaa luvan. Lue arkin kohdat ääneen.',
  'Oppilas käy läpi kolme paikkaa: suu, korvat, häntä. Sitten hän sanoo, haluaako eläin seuraa vai rauhaa.');

// --- kevät ja kasvit
add('1:spring-flowers', 'G1-765',
  '”Kevään tunnistaa monesta merkistä. Katso kuvat rauhassa ja muista: luonnon kukkia ei maisteta.”',
  'Kysy, mitä kevään merkkejä oppilaat ovat huomanneet matkalla kouluun: ääniä, värejä, tuoksuja. Lue sitten arkin tehtävät ääneen.',
  'Oppilas nimeää ensin ne, jotka hän tuntee varmasti. Muita hän vertaa väriin ja muotoon.');
add('1:plant-parts', 'G1-376',
  '”Kasvin osat on numeroitu. Seuraa numeroa kasviin ja kirjoita osan nimi viivalle, jolla on sama numero.”',
  'Piirrä taululle kukka ja numeroi kaksi kohtaa. Kirjoita toisen nimi oikealle viivalle, niin kaikki näkevät tavan. Lukekaa sanapankki yhteen ääneen.',
  'Oppilas pitää toista sormea numerossa ja vie toisen kasvin osaan. Käytetyn sanan hän vetää yli.');
add('1:sow-and-plant', 'G1-955',
  '”Kun jotakin kylvetään, järjestyksellä on väliä. Lue kaikki vaiheet ennen kuin numeroit.”',
  'Esittäkää kylväminen ilman tavaroita: tehkää sormella kuoppa, pudottakaa siemen, peittäkää ja kastelkaa. Lue sitten arkin tehtävät ääneen.',
  'Oppilas tekee vaiheet käsillään ja sanoo samalla ensin, sitten ja lopuksi. Numerot tulevat vasta sen jälkeen.');
add('1:life-cycles', 'G1-377',
  '”Perhonen ei aina ole näyttänyt perhoselta. Katso kuvat ja mieti, mikä tulee minkäkin jälkeen.”',
  'Käpertykää pieniksi, ryömikää sormilla pöydällä, olkaa hetki aivan paikallanne ja levittäkää lopuksi siivet. ”Montako eri vaihetta esitimme?” Lue arkin ohje ääneen.',
  'Oppilas etsii ensin alun ja lopun. Sitten hän kysyy keskelle jäävistä kuvista: kumpi syö ja kumpi lepää?');

module.exports = { loc: 'fi', points: P };
