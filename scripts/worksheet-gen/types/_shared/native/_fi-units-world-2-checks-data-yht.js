/** _fi-units-world-2-checks-data-yht.js: the questions of the kartoitukset of the 2. luokka units of yhteiskunta and katsomusaineet (batch fi-units-world-2, 2026-12-27);
 *  the notation stands in _fi-units-world-2-checks-data.js. Religions: what is told and done; never what a child or its family believes. */
'use strict';
module.exports = ({ V, P, Q }) => {
const T = {}, add = (id, ...items) => { T[id] = items; };

/* 1 Päätämme yhdessä */
add('G2-614',
  Q('Mikä lause on mielipide?', '”Sininen on kaunein.” | ”Tänään on tiistai.” | ”Viikossa on seitsemän päivää.”'),
  Q('Keitä luokan yhteinen sopimus koskee?', 'kaikkia luokassa | nopeimpia | niitä, jotka haluavat'),
  V(true, 'Kaksi kaveria voi olla eri mieltä parhaasta leikistä.'), V(true, 'Lapsenkin mielipidettä pitää kuunnella.'), V(false, 'Mielipide on väärä, jos kaveri ajattelee toisin.'), V(false, 'Yhteisen sopimuksen voi unohtaa, jos oma ehdotus ei päässyt mukaan.'));
add('G2-747',
  Q('Yksi viiva on yksi ääni. Mikä leikki voitti?', 'piilo | hippa | pallo', 'st:Hippa.5,Piilo.8,Pallo.6'),
  Q('Yksi viiva on yksi ääni. Montako lasta äänesti?', 'yhdeksän | neljä | viisi', 'st:Omena.4,Kiivi.5'),
  Q('Luokassa on 20 lasta. Montako ääntä on enemmistö?', 'yksitoista | kymmenen | viisi'),
  Q('Kaksi leikkiä sai yhtä monta ääntä. Mitä luokka voi tehdä?', 'äänestää uudestaan | valita kovaäänisimmän | lopettaa leikkimisen'),
  V(true, 'Äänestyksen hävinneitäkin pitää kuunnella.'), V(true, 'Äänestyksessä jokaisella on yksi ääni.'), V(false, 'Äänestämällä voi päättää, kuka jää leikistä pois.'), V(false, 'Kovimmin huutava on enemmistö.'));
add('G2-615',
  Q('Missä Suomen laeista päätetään?', 'eduskunnassa | poliisiasemalla | koulussa'),
  Q('Mikä on laki eikä koulun oma sääntö?', 'Autossa pidetään turvavyötä. | Sukset viedään telineeseen. | Lelut jäävät kotiin.'),
  Q('Miksi meillä on lakeja?', 'Ne suojelevat meitä. | Poliisi saa työtä. | Aikuiset voittavat.'),
  Q('Minkä ikäisenä lapsen pitää aloittaa koulu?', 'noin 7-vuotiaana | noin 4-vuotiaana | noin 11-vuotiaana'),
  V(true, 'Presidentinkin pitää noudattaa lakia.'), V(true, 'Roskaaminen on Suomessa kielletty lailla.'), V(false, 'Laki koskee lapsia mutta ei aikuisia.'), V(false, 'Pienen karkin saa ottaa kaupasta maksamatta.'));
add('G2-748',
  Q('Kaveri ei näe paikaltaan taululle. Mikä on reilua?', 'Hän saa paikan edestä. | Hän arvaa tekstin. | Hän jää ilman tehtävää.'),
  Q('Lasta ei oteta leikkiin, koska hän puhuu vielä vähän suomea. Mitä teet?', 'pyydän hänet mukaan | jatkan leikkiä | nauran mukana'),
  V(true, 'Joskus on reilua, että joku saa enemmän apua kuin toinen.'), V(true, 'Suomessa on kielletty syrjimästä ketään.'), V(false, 'Nopea oppilas on arvokkaampi kuin hidas.'), V(false, 'Tyttö ei voi pelata jääkiekkoa.'));
add('G2-138',
  Q('Mikä on jokaisen lapsen oikeus?', 'päästä lääkäriin | saada uusi puhelin | valvoa koko yön'),
  Q('Missä kuussa on lapsen oikeuksien päivä?', 'marraskuussa | heinäkuussa | tammikuussa'),
  Q('Lapsen oikeutta rikotaan. Kenelle hän voi kertoa koulussa?', 'kuraattorille | kaverin koiralle | ei kenellekään'),
  Q('Kun lapsi ei halua kertoa nimeään, minne hän voi silti soittaa?', 'lasten puhelimeen | kioskille | uimahalliin'),
  V(true, 'Kaikilla maailman lapsilla on samat oikeudet.'), V(true, 'Lapsella on oikeus leikkiin ja lepoon.'), V(false, 'Oikeudet kuuluvat lapsille, jotka ovat kilttejä.'), V(false, 'Jos aikuinen käskee salata pahan teon, pitää totella.'));
add('G2-757',
  Q('Mitä talkoot ovat?', 'työtä yhdessä | juoksukilpailu | myyjäiset'),
  Q('Talkoissa on kolme tehtävää ja kuusi lasta. Miten työ jaetaan reilusti?', 'kaksi lasta joka tehtävään | yksi tekee kaiken | kaikki samaan tehtävään'),
  V(true, 'Pienikin lapsi voi auttaa talkoissa.'), V(true, 'Talkoiden lopussa on usein tarjoilua.'), V(false, 'Talkoissa saa palkkaa rahana.'), V(false, 'Talkoissa vahvimmat saavat katsella.'));

/* 2 Elämää ennen ja nyt */
add('G2-911',
  Q('Mikä lause kertoo tulevaisuudesta?', '”Ensi vuonna opin uimaan.” | ”Eilen satoi lunta.” | ”Nyt syön iltapalaa.”'),
  Q('Missä maito pidettiin kylmänä, kun jääkaappeja ei ollut?', 'kellarissa | uunissa | mikrossa'),
  Q('Mistä saa tietoa menneestä ajasta?', 'vanhoista esineistä | sääennusteesta | ensi vuoden kalenterista'),
  Q('Mikä lause kertoo menneestä ajasta?', '”Vaari hiihti kouluun.” | ”Vaari lukee lehteä.” | ”Vaari matkustaa huomenna.”'),
  V(true, 'Kukaan ei tiedä varmasti, millaista on sadan vuoden päästä.'), V(true, 'Joillakin mökeillä vesi kannetaan yhä kaivosta.'), V(false, 'Kynttilöitä oli ennen, mutta nyt niitä ei enää ole.'), V(false, 'Mummon lapsuudessa elettiin kivikaudella.'));
add('G2-912',
  Q('Missä kohdassa aikajanaa on vanhin tapahtuma?', 'vasemmalla | oikealla | keskellä'),
  Q('Veera syntyi vuonna 2000. Vuonna 2007 hän aloitti koulun. Minkä ikäinen hän silloin oli?', 'seitsemän vuotta | kolme vuotta | kaksi vuotta'),
  V(true, 'Pitkä väli aikajanalla tarkoittaa monta vuotta.'), V(true, 'Syntymä on aikajanalla ennen koulun alkua.'), V(false, 'Aikajanasta näkee, mitä kello on.'), V(false, 'Vuosi 1990 on aikajanalla vuoden 2010 jälkeen.'));
add('G2-362',
  Q('Mikä sukulainen on äidin veli?', 'eno | setä | vaari'),
  Q('Mikä sukulainen on isän veli?', 'setä | eno | serkku'),
  Q('Kuka on tätisi lapsi?', 'serkku | eno | isoisä'),
  Q('Kuka on äitisi äiti?', 'mummo | täti | sisko'),
  V(true, 'Isän sisko on täti.'), V(true, 'Eno on ollut joskus lapsi.'), V(false, 'Isän isä on setä.'), V(false, 'Serkku tarkoittaa samaa kuin sisko.'));
add('G2-625',
  Q('Kuvassa lapsi istuu kärryssä. Mitä kuvasta ei voi nähdä?', 'mitä hän ajattelee | missä hän istuu | mitä hänellä on päällä'),
  Q('Mistä saat lisää tietoa vanhasta kuvasta?', 'museosta | sääennusteesta | ruokakaupasta'),
  V(true, 'Vanhasta kuvasta voi nähdä, millaisia vaatteita silloin käytettiin.'), V(true, 'Kuvan takana voi lukea, milloin kuva on otettu.'), V(false, 'Maailma oli ennen mustavalkoinen.'), V(false, 'Jos ihminen ei hymyile vanhassa kuvassa, hän oli vihainen.'));
add('G2-139',
  Q('Minkä luo naapurin lapset kerääntyivät 1960-luvulla?', 'television | tabletin | pelikonsolin'),
  Q('Miten mummolle soitettiin 1960-luvulla?', 'lankapuhelimella | kännykällä | tietokoneella'),
  Q('Mistä musiikki tuli 1960-luvun kodissa?', 'levysoittimesta | kännykästä | älykellosta'),
  Q('Miksi moni perhe muutti 1960-luvulla maalta kaupunkiin?', 'työn vuoksi | lumen vuoksi | netin vuoksi'),
  V(true, 'Moni perhe osti ensimmäisen jääkaapin 1960-luvulla.'), V(true, 'Moni 1960-luvun kerrostalo lämpeni ilman puu-uunia.'), V(false, '1960-luvulla lapset pelasivat kännykällä.'), V(false, '1960-luvulla perheet katsoivat elokuvia tabletilla.'));
add('G2-033',
  Q('Millä koulussa kirjoitettiin sata vuotta sitten?', 'mustekynällä | näppäimistöllä | tussilla'),
  Q('Miten moni maalla asuva lapsi tuli talvella kouluun sata vuotta sitten?', 'hiihtämällä | bussilla | autolla'),
  V(true, 'Sata vuotta sitten luokka lämmitettiin puilla.'), V(true, 'Sata vuotta sitten koulun vessa oli usein pihalla.'), V(false, 'Sata vuotta sitten jokaisessa koulussa oli ruokala.'), V(false, 'Sata vuotta sitten tytöt eivät saaneet käydä koulua.'));
add('G2-754',
  Q('Millä rahalla Suomessa maksettiin ennen euroa?', 'markoilla | dollareilla | kruunuilla'),
  Q('Sinulla on kala ja haluat kirveen. Miksi vaihtokauppa voi olla hankala?', 'Toinen ei halua kalaa. | Hintalappu puuttuu. | Kortti on rikki.'),
  Q('Mitä sana raha tarkoitti kauan sitten?', 'oravannahkaa | hopearahaa | paperia'),
  Q('Maksat kaupassa kortilla. Mistä rahat lähtevät?', 'pankkitililtä | kaupan kassasta | kortin sisältä'),
  V(true, 'Euroja käytetään monessa maassa.'), V(true, 'Käteinen tarkoittaa kolikoita ja seteleitä.'), V(false, 'Vanhalla markalla voi yhä maksaa kaupassa.'), V(false, 'Kun maksaa kortilla, ostos ei maksa mitään.'));

/* 3 Juhlat ja pyhät paikat */
add('G2-620',
  Q('Minne moni vie kynttilän pyhäinpäivänä?', 'haudalle | kouluun | metsään'),
  Q('Kuinka monta päivää juutalaiset viettävät hanukkaa?', 'kahdeksan | yhden | kolmekymmentä'),
  V(true, 'Suomessa vuoden pimein aika on joulukuussa.'), V(true, 'Moni laittaa itsenäisyyspäivänä ikkunalle kaksi kynttilää.'), V(false, 'Hanukka on juutalaisten joulu.'), V(false, 'Lucian päivä on pääsiäisen jälkeen.'));
add('G2-751',
  Q('Mikä on muslimien pyhä kirja?', 'Koraani | Raamattu | Toora'),
  Q('Missä juutalaiset kokoontuvat?', 'synagogassa | moskeijassa | kirkossa'),
  Q('Mitä moskeijan ovella tehdään?', 'riisutaan kengät | soitetaan kelloa | ostetaan lippu'),
  Q('Mikä on kristittyjen pyhä kirja?', 'Raamattu | Koraani | Kalevala'),
  V(true, 'Ortodoksinen kirkko on kristillinen kirkko.'), V(true, 'Suomessa on sekä kirkkoja että moskeijoita.'), V(false, 'Synagoga on muslimien rukoustalo.'), V(false, 'Moskeijan tornissa soi kirkonkello.'));
add('G2-142',
  Q('Mitä vieras jättää temppelin ovelle?', 'kengät | sukat | pipon'),
  Q('Mitä Buddha teki elämässään?', 'opetti ihmisiä | rakensi kirkkoja | purjehti merillä'),
  V(true, 'Hindut kunnioittavat monta jumalaa.'), V(true, 'Suomessakin on buddhalainen temppeli.'), V(false, 'Hindu ja buddhalainen tarkoittavat samaa.'), V(false, 'Temppelin patsaalle saa kiivetä.'));
add('G2-144',
  Q('Millä hindut valaisevat kodin diwalina?', 'pienillä lampuilla | kokolla | taskulampuilla'),
  Q('Kuka auttaa Ramaa tarinassa?', 'Hanuman | Ravana | Mooses'),
  V(true, 'Hindut viettävät diwalia syksyllä.'), V(true, 'Kertomuksen lopussa Rama ja Sita palaavat kotiin.'), V(false, 'Diwalina kaikki valot pidetään sammutettuina.'), V(false, 'Kertomuksessa Ravana on Sitan isä.'));
add('G2-030',
  Q('Mitä Abraham katselee kertomuksessa yöllä?', 'tähtiä | laivoja | kelloa'),
  Q('Millä nimellä muslimit kertovat Abrahamista?', 'Ibrahim | Mooses | Buddha'),
  V(true, 'Kolme uskontoa kertoo Abrahamista.'), V(true, 'Abraham lähtee kertomuksessa pitkälle matkalle.'), V(false, 'Kertomuksessa Abraham jää koko elämäksi samaan kylään.'), V(false, 'Juutalaiset eivät tunne kertomusta Abrahamista.'));
add('G1-025',
  Q('Mihin vauva Mooses piilotetaan kertomuksessa?', 'koriin | linnaan | kaivoon'),
  Q('Mistä pesah muistuttaa juutalaisia?', 'vapaudesta | joulusta | kesälomasta'),
  V(true, 'Matsan taikina ei nouse.'), V(true, 'Juutalaiset viettävät pesahia keväällä.'), V(false, 'Kertomuksessa farao päästää kansan lähtemään heti.'), V(false, 'Pesah kestää yhden illan.'));
add('G2-752',
  Q('Miten järven takaa tultiin kesällä kirkkoon kaksisataa vuotta sitten?', 'soutamalla | bussilla | junalla'),
  Q('Mikä on tapuli?', 'kellotorni | iso vene | pitkä penkki'),
  Q('Missä kylän uutiset kuultiin ennen radiota?', 'kirkonmäellä | televisiossa | netissä'),
  Q('Millä kirkkoon tultiin talvella kaksisataa vuotta sitten?', 'hevosen reellä | polkupyörällä | bussilla'),
  V(true, 'Kirkkovenettä souti monta ihmistä.'), V(true, 'Kirkonkellot kertoivat, että on aika tulla kirkkoon.'), V(false, 'Kirkkoveneessä oli moottori.'), V(false, 'Kaksisataa vuotta sitten kirkossa oli sähkövalot.'));

/* 4 Mitä sinä ajattelet? */
add('G2-124',
  Q('Mihin kysymykseen saat vastauksen mittaamalla?', 'Kuinka pitkä pöytä on? | Mikä on onnea? | Kuka on kaunein?'),
  Q('Mikä on hyvä perustelu?', 'koska se auttaa muita | koska minä sanon niin | koska on tiistai'),
  V(true, 'Samaan kysymykseen voi olla monta hyvää vastausta.'), V(true, 'Mielipidettään saa muuttaa, kun kuulee hyvän perustelun.'), V(false, 'Sen, mikä on oikein ja väärin, voi mitata viivaimella.'), V(false, 'Se, joka kysyy paljon, on tyhmä.'));
add('G2-125',
  Q('Et pystykään pitämään lupaustasi. Mitä teet?', 'kerron siitä heti | olen hiljaa | keksin jutun'),
  Q('Lupasit olla hiljaa, mutta asiasta tulee paha olo. Mitä teet?', 'kerron aikuiselle | pidän sen salassa | lupaan uudestaan'),
  V(true, 'Luottamus kasvaa, kun lainattu tavara palautetaan.'), V(true, 'Rikottua lupausta voi pyytää anteeksi.'), V(false, 'Lupauksella ei ole väliä, koska se on pelkkiä sanoja.'), V(false, 'Kun lupaa paljon, kaverit luottavat, vaikka lupaukset unohtuvat.'));
add('G2-032',
  Q('Mitä kultainen sääntö neuvoo?', 'kohtele muita hyvin | kerää kultaa | voita joka peli'),
  Q('Haluat lainata kaverin kynää. Mitä teet kultaisen säännön mukaan?', 'kysyn ensin | otan sen | piilotan sen'),
  Q('Kaveri kaatuu. Mitä teet kultaisen säännön mukaan?', 'autan hänet ylös | nauran | kävelen pois'),
  Q('Missä kultainen sääntö tunnetaan?', 'monessa uskonnossa | yhdessä koulussa | yhdessä pelissä'),
  V(true, 'Moni uskonnoton pitää kultaista sääntöä hyvänä.'), V(true, 'Kultainen sääntö sopii myös pelikentälle.'), V(false, 'Kultainen sääntö sanoo: jos sinua lyödään, lyö takaisin.'), V(false, 'Kultainen sääntö on voimassa vain, kun opettaja katsoo.'));
add('G2-126',
  Q('Kaksi aikuista menee naimisiin. Mitä juhlaa vietetään?', 'häitä | ristiäisiä | rippijuhlaa'),
  Q('Minkä ikäisenä nuori yleensä käy rippikoulun?', '15-vuotiaana | 7-vuotiaana | 30-vuotiaana'),
  V(true, 'Häät voi pitää kirkossa tai ilman kirkkoa.'), V(true, 'Kasteessa käytetään vettä.'), V(false, 'Nimiäiset ovat juhla, jossa mennään naimisiin.'), V(false, 'Jokainen vauva saa nimensä kirkossa.'));
add('G2-086',
  Q('Kaveri uskoo eri tavalla kuin sinä. Mitä teet?', 'leikin hänen kanssaan | nauran hänelle | käsken hänen muuttua'),
  Q('Kuka saa päättää, mihin ihminen uskoo?', 'hän itse | naapuri | luokkakaveri'),
  V(true, 'Suomessa saa kuulua uskontoon tai olla kuulumatta.'), V(true, 'Samassa perheessä voidaan uskoa eri tavoin.'), V(false, 'Suomessa jokaisen pitää käydä kirkossa.'), V(false, 'Koulussa opettaja päättää, mihin oppilas uskoo.'));

/* 5 Raha, ostaminen ja aika */
add('G2-676',
  Q('Sinulla on 12 euroa. Peli maksaa 9 euroa. Paljonko rahaa jää?', 'kolme euroa | kaksi euroa | yksi euro'),
  Q('Säästät 3 euroa viikossa. Montako viikkoa kestää, että sinulla on 12 euroa?', 'neljä | kolme | yhdeksän'),
  V(true, 'Säästäjä jättää osan rahasta odottamaan.'), V(true, 'Kymmenellä eurolla voi ostaa kaksi viiden euron kirjaa.'), V(false, 'Kahdeksan euroa riittää yhdeksän euron peliin.'), V(false, 'Säästäminen tarkoittaa, että lainaa rahaa kaverilta.'));
add('G2-835',
  Q('Kuka tekee kaupan sämpylät?', 'leipuri | asiakas | kassa'),
  Q('Mikä on palvelu?', 'pyörän korjaus | pyörän kello | uusi pyörä'),
  Q('Kuka maksaa kaupassa ostokset?', 'ostaja | myyjä | vartija'),
  Q('Lankakerä maksaa 1 euron. Neuloja myy lapaset 6 eurolla. Paljonko hänelle jää?', 'viisi euroa | seitsemän euroa | yksi euro'),
  V(true, 'Sama ihminen voi olla sekä myyjä että ostaja.'), V(true, 'Maanviljelijä tuottaa ruokaa.'), V(false, 'Kauppias saa kaikki tavarat lahjaksi.'), V(false, 'Hiustenleikkuun voi panna ostoskassiin.'));
add('G2-677',
  Q('Mitä mainoksen tekijä haluaa?', 'että ostat jotakin | että nukut hyvin | että opit lukemaan'),
  Q('Mikä mainoksen lause on tietoa?', '”Pallo maksaa 5 euroa.” | ”Maailman hauskin pallo!” | ”Kaikki haluavat tämän!”'),
  Q('Videon tekijä esittelee lelua ja saa siitä rahaa. Mitä video on?', 'mainos | uutinen | koulutehtävä'),
  Q('Näet mainoksen ja haluat lelun heti. Mitä kannattaa tehdä?', 'odottaa huomiseen | ostaa kaksi | lainata rahaa'),
  V(true, 'Pelissäkin voi olla mainoksia.'), V(true, 'Lelu voi näyttää mainoksessa isommalta kuin oikeasti.'), V(false, 'Mainoksessa kerrotaan, mitä vikaa tavarassa on.'), V(false, 'Hauskalla videolla ei voi olla mainosta.'));
add('G2-906',
  Q('Mitä kirpputorilta voi ostaa?', 'käytetyn lelun | bussimatkan | lounaan'),
  Q('Milloin vaihtokauppa on reilu?', 'kun molemmat haluavat sen | kun toinen pakotetaan | kun toinen jää ilman'),
  V(true, 'Ehjä ja puhdas lelu löytää helposti ostajan.'), V(true, 'Vaihtoehdotukseen saa vastata: ei kiitos.'), V(false, 'Kaverin lelun voi myydä kysymättä häneltä.'), V(false, 'Käytettyä kirjaa ei voi enää lukea.'));
add('G2-413',
  Q('Kerho alkaa kello 16 ja loppuu kello 18. Kuinka kauan se kestää?', 'kaksi tuntia | kuusi tuntia | yhden tunnin'),
  Q('Uimatunti on tiistaina. Huomenna on tiistai. Mikä päivä on tänään?', 'maanantai | keskiviikko | sunnuntai'),
  V(true, 'Vapaa-aikana saa myös levätä.'), V(true, 'Kirjastosta voi lainata muutakin kuin kirjoja.'), V(false, 'Viikossa on viisi päivää.'), V(false, 'Kirjan lainaaminen kirjastosta maksaa joka kerta.'));

/* 6 Suomi ja maailma */
add('G2-749',
  Q('Mikä maa on Suomen länsipuolella?', 'Ruotsi | Venäjä | Viro'),
  Q('Missä päin Suomea Helsinki on?', 'etelässä | pohjoisessa | keskellä'),
  Q('Lähdet Helsingistä laivalla suoraan etelään. Mihin maahan tulet?', 'Viroon | Norjaan | Islantiin'),
  Q('Mikä on Suomen pääkaupunki?', 'Helsinki | Rovaniemi | Tampere'),
  V(true, 'Norja on Suomen naapurimaa.'), V(true, 'Suomen rannikko on Itämeren rannalla.'), V(false, 'Suomi on saari.'), V(false, 'Lappi on Suomen eteläosassa.'));
add('G2-127',
  Q('Mitkä ovat Suomen kansalliskielet?', 'suomi ja ruotsi | suomi ja englanti | ruotsi ja norja'),
  Q('Maitotölkissä lukee: mjölk. Mitä kieltä se on?', 'ruotsia | englantia | viroa'),
  V(true, 'Ahvenanmaan koulussa puhutaan ruotsia.'), V(true, 'Kaksikielisessä kunnassa kyltit ovat suomeksi ja ruotsiksi.'), V(false, 'Jos lapsi puhuu kotona ruotsia, hän ei ole Suomesta.'), V(false, 'Kaksikieliseen kylttiin on kirjoitettu sama sana vahingossa kahdesti.'));
add('G2-028',
  Q('Mikä on Ruotsin pääkaupunki?', 'Tukholma | Oslo | Kööpenhamina'),
  Q('Mikä Pohjoismaa on saari?', 'Islanti | Ruotsi | Norja'),
  Q('Mikä kuvio on Suomen ja Ruotsin lipussa?', 'risti | tähti | kuu'),
  Q('Minkä maan pääkaupunki Oslo on?', 'Norjan | Tanskan | Islannin'),
  V(true, 'Suomi on Pohjoismaa.'), V(true, 'Tanska on etelämpänä kuin Suomi.'), V(false, 'Viro on Pohjoismaa.'), V(false, 'Kööpenhamina on Islannissa.'));
add('G2-753',
  Q('Mikä on ihmisen tekemä?', 'pelto | kallio | lampi'),
  Q('Niittyä ei enää niitetä. Mitä sille tapahtuu ajan kanssa?', 'Se kasvaa umpeen. | Siitä tulee järvi. | Se pysyy samana.'),
  V(true, 'Samassa maisemassa voi olla luontoa ja ihmisen työtä.'), V(true, 'Kylä ja pellot ovat kulttuurimaisemaa.'), V(false, 'Pelto on syntynyt itsestään.'), V(false, 'Kulttuurimaisema on maalaus museossa.'));
add('G2-370',
  Q('Missä maanosassa Suomi on?', 'Euroopassa | Aasiassa | Afrikassa'),
  Q('Mikä maanosa on suurimmaksi osaksi jään peitossa?', 'Etelämanner | Eurooppa | Australia'),
  Q('Montako maanosaa maapallolla on?', 'seitsemän | kolme | kaksikymmentä'),
  Q('Missä maanosassa norsut elävät luonnossa?', 'Afrikassa | Euroopassa | Australiassa'),
  V(true, 'Aasia on suurin maanosa.'), V(true, 'Maapallolla on enemmän merta kuin maata.'), V(false, 'Afrikka on yksi maa.'), V(false, 'Suomi on maanosa.'));
add('G2-777',
  Q('Mikä on kaikille maailman lapsille yhteistä?', 'tarve leikkiä | sama kieli | sama aamupala'),
  Q('Missä maassa Nairobin kaupunki on?', 'Keniassa | Suomessa | Vietnamissa'),
  V(true, 'Saman kaupungin lapset elävät eri tavoin.'), V(true, 'Hanoi on suuri kaupunki.'), V(false, 'Keniassa ei ole kaupunkeja.'), V(false, 'Kun Suomessa on talvi, kaikissa maissa on lunta.'));
return T;
};
