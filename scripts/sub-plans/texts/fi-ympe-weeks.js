'use strict';
/**
 * Finnish substitute sessions (sijaistuokiot), ympäristö ja luonto, esiopetus (fi-units-world-k, 2026-12-27): the texts by worksheet type; the
 * spare sheets (drawing lines, step by step, looking closely, the time of year) stand here for both subjects of the lane. Every text is true of
 * ALL pages of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as sinä; ” … ” is what is
 * said to the children, who are six: the adult reads, they point, circle, colour and tell. Nothing is tasted, nobody goes out or to the water,
 * nobody is asked about home, body or feelings. A type whose text another Finnish file owns keeps it there; here it stands only for the packs
 * of these subjects (byPack). Merged by apply-texts.js.
 */
const fs = require('fs'), path = require('path');
const T = {}, add = (type, say, first, stuck) => { T[type] = { say, first, stuck }; };

// --- syksy, eläimet ja metsä
add('K-746', '”Metsässä saa kulkea jokainen, vaikka metsällä on omistaja. Siksi siellä on tapoja, joista jokainen pitää kiinni. Katso kuvaa ja mieti: saako näin tehdä?”',
  'Kysy, mitä metsässä saa tehdä. Lapset näyttävät liikkeillä: kävellä, kuunnella, kiivetä kivelle. Lue sitten Aikuiselle-sivulta ensimmäinen lause, ja kaikki näyttävät ensin omalla peukalollaan.',
  'Kysy: ”Mitä metsälle tästä tulee?” Jos jokin kasvi tai eläin kärsii, peukalo kääntyy alas.');
add('K-745', '”Syksyllä maassa on kaikenlaista. Tutki kuvaa: mistä tämä on pudonnut ja mikä se on?”',
  'Pane lattialle kaksi vannetta tai narurengasta ja muutama lehti ja käpy, jos ryhmällä on niitä. Lapset lajittelevat ne. Muuten näytä käsillä: lehti on litteä, käpy on kova ja suomuinen.',
  'Lapsi seuraa kuvan reunaa sormella. ”Onko se litteä? Onko siinä suomuja?”');
add('K-962', '”Sama puu näyttää aina erilaiselta, kun vuosi kuluu. Katso oksia: mitä niissä on nyt?”',
  'Seiskää kaikki puina. Sano ”kevät”, ja kädet avautuvat kuin lehdet. ”Kesä”: oksat leviävät. ”Syksy”: sormet putoilevat. ”Talvi”: oksat ovat paljaat. Avatkaa sitten arkki.',
  'Näytä kahta kuvaa vierekkäin. ”Kummassa puussa on enemmän lehtiä?” Jatkakaa siitä vuodenaika kerrallaan.');
add('K-691', '”Kaikki eläimet eivät syö samaa. Kuka näistä etsii ruokansa puusta, kuka maasta?”',
  'Jokainen näyttää, miten jokin eläin syö: orava pitelee, lintu nokkii, lehmä pureskelee. Sinä arvaat. Sen jälkeen nimetkää arkin eläimet yhdessä.',
  'Kysy eläimen suusta: ”Onko sillä nokka vai hampaat? Mitä sellaisella saa kiinni?”');
add('K-204', '”Osa eläimistä asuu ihmisen luona, osa pitää huolta itsestään. Mieti jokaisesta, kuka antaa sille ruokaa.”',
  'Sano eläimen nimi, niin lapset silittävät ilmaa, jos se on lemmikki, ja hiipivät paikoillaan, jos se elää luonnossa. Kokeilkaa: marsu, hirvi, kanarialintu, kettu. Tehkää sitten arkilta ensimmäinen viiva yhdessä.',
  '”Voisiko tämä nukkua ihmisen kotona korissa tai häkissä?” Vastaus vie oikeaan ryhmään.');
add('K-209', '”Nyt lajitellaan eläimiä. Kenen kotina on navetta tai talli, kuka asuu metsässä tai muualla luonnossa?”',
  'Lapset ovat vuorotellen eläimiä, joilla on ääni: aasi, susi, kalkkuna, pöllö. Toiset kertovat, kuuleeko sellaisen maatilalla. Katsokaa sitten arkin kuvat läpi nimi kerrallaan.',
  '”Kuka vie tälle ruokaa aamulla?” Jos vastaus on ”maanviljelijä”, eläin kuuluu maatilalle.');
add('K-963', '”Talvella on kylmä, ja ruokaa on vähän. Yksi eläin nukkuu, toinen lähtee pois ja kolmas pysyy hereillä. Mitä tämä tekee?”',
  'Sovitaan kolme liikettä: nukkuva käpertyy kerälle, lähtevä räpyttää siipiään, valvova hyppii paikoillaan. Sano karhu, joutsen ja varis. Lue sitten Aikuiselle-sivulta ensimmäinen kohta.',
  'Mieti lapsen kanssa ruokaa: ”Löytääkö se syötävää, kun maassa on lunta?”');
add('K-145', '”Sieniä katsotaan silmillä. Kädet pysyvät selän takana. Millainen lakki tällä on?”',
  'Lapset tekevät sienen: nyrkki on jalka, ja toinen käsi laskeutuu sen päälle lakiksi. Kerro, että tänään sieniä tutkitaan vain kuvista: etsitään väriä ja muotoa. Suuhun sieniä ei panna. Oikeisiin sieniin ei tällä tuokiolla kosketa.',
  'Osoita ensin lakkia, sitten jalkaa. Lapsi kertoo kummankin värin, ennen kuin luet vihjeen uudelleen.');
// --- ruoka
add('K-964', '”Ruoka on kasvanut jossakin, ennen kuin se tuli keittiöön. Missä tämä kasvoi: maan alla vai jossakin ylempänä?”',
  'Näyttäkää kasvupaikat keholla. Maan alla: kyykkyyn. Puussa: kädet ylös. Sano sipuli, tammenterho, nauris ja pihlajanmarja, ja lapset liikkuvat. Arkin ensimmäinen kuva mietitään samalla tavalla.',
  '”Kun tämä otetaan talteen, kaivetaanko vai kurotetaanko?” Lapsi näyttää liikkeen ja löytää vastauksen siitä.');
add('K-094', '”Maito ei synny kaupassa. Mitä kaikkea ehti tapahtua, ennen kuin se oli lasissa?”',
  'Kerro matka lyhyesti ja anna lasten esittää se: lehmä syö, lehmä lypsetään, auto hurisee, maito kaadetaan lasiin. Etsikää sitten kuva, josta kaikki alkaa.',
  'Ota kaksi kuvaa ja kysy vain niistä: ”Kumpi näistä on ensin?” Seuraava kuva löytyy jo helpommin.');
add('K-969', '”Pöytä katetaan ennen kuin syödään. Mitä jokaisella pitää olla edessään?”',
  'Kata lattialle leikisti kahdelle ja unohda yksi asia, vaikka lusikka. Lapset huomaavat, mikä puuttuu, ja näyttävät, miten sitä käytetään. Tutkikaa sitten arkin ensimmäiset kuvat.',
  '”Millä keitto tulee suuhun? Mihin maito kaadetaan?” Yksi kysymys kerrallaan riittää.');
// --- valo ja varjo
add('K-208', '”Osa asioista kuuluu päivään ja osa yöhön. Mitä näet kuvassa, ja milloin sitä on?”',
  'Sano ”päivä”, ja kaikki ovat hereillä ja venyttelevät. Sano ”yö”, ja kaikki painavat posken käsiin. Vaihda muutaman kerran yllättäen. Katsokaa sitten arkin kaksi laatikkoa.',
  '”Onko silloin valoisaa vai pimeää ulkona?” Kesällä voi olla valoisaa yölläkin, joten kysy myös, nukutaanko silloin.');
add('K-898', '”Jotkin asiat valaisevat itse. Toiset näkyvät vain, kun joku muu valaisee niitä. Kumpi tämä on?”',
  'Pyydä lapsia etsimään katseellaan huoneesta kaikki, mistä tulee valoa. Sammuta valo hetkeksi, jos kaikille käy. Mikä näkyi vielä? Sytytä valo ja ottakaa arkki esiin.',
  'Kuvitelkaa yhdessä aivan pimeä kaappi. ”Jos tämä olisi siellä, näkisitkö sen?”');
add('K-967', '”Varjo syntyy, kun jokin on valon tiellä. Katso kuvaa: missä valo on, ja mihin varjo silloin tulee?”',
  'Ota taskulamppu tai seiskää ikkunan edessä. Tee kädellä varjo pöytään ja siirrä kättä. Lapset sanovat, kasvaako varjo vai pieneneekö se. Taskulamppua ei suunnata kenenkään silmiin.',
  'Lapsi kulkee sormella lampusta tavaraan ja jatkaa samaan suuntaan. Siellä varjo on.');
add('K-997', '”Ulkona on pimeää, ja autoilija tulee. Mistä hän huomaa sinut?”',
  'Näytä omaa heijastintasi tai käykää katsomassa, onko eteisen vaatteissa heijastimia. Miettikää, missä kohdassa heijastin näkyy parhaiten: molemmilla puolilla, polven korkeudella. Sitten avataan arkki.',
  'Kysy kahdesta kuvasta kerrallaan: ”Kumman huomaisit pimeässä ensin?”');
add('K-097', '”Taivaalla on paljon katsottavaa. Kuuntele arvoitus silmät kiinni ja avaa ne vasta, kun tiedät.”',
  'Kysy, mitä taivaalla näkyy päivällä ja mitä yöllä. Lapset piirtävät vastaukset sormella ilmaan. Lue sitten Aikuiselle-sivun ensimmäinen arvoitus rauhallisesti kahdesti.',
  'Anna yksi vihje lisää: näkyykö se silloin, kun aurinko paistaa, vai silloin, kun on pimeää?');
// --- keho ja terveys
add('K-001', '”Keho taipuu vain tietyistä kohdista. Etsi yksi sellainen itsestäsi ja sitten sama kohta kuvasta.”',
  'Kävelkää ensin kuin robotit, joiden jalat eivät taivu. Sitten robotti saa polvet, sitten kyynärpäät. Mikä muuttui? Etsikää kuvasta se kohta, jonka robotti sai ensimmäisenä.',
  'Lapsi koskee omaa niveltään, taivuttaa sitä ja vie sormen vasta sen jälkeen kuvaan.');
add('K-096', '”Kehossasi on koko ajan töissä monta kohtaa, myös ne, joita et näe. Mitä tämä tekee?”',
  'Pankaa käsi rinnan päälle ja olkaa hiljaa. Hyppikää sitten kymmenen kertaa ja kokeilkaa uudelleen. ”Mikä muuttui?” Lukekaa arkilta ensimmäinen kohta ja näyttäkää se omasta kehosta.',
  'Tehkää liike, josta kuva kertoo. ”Missä tuntui?” Se kohta on vastaus.');
add('K-901', '”Flunssa kulkee ihmisestä toiseen. Millä tavalla voimme pysäyttää sen matkan?”',
  'Lapset näyttävät, miten aivastetaan hihaan, ja sitten kädet pestään ilmassa: vesi, saippua, hierominen, huuhtelu, kuivaus. Laulakaa samalla tuttu laulu. Avatkaa arkki, kun kädet ovat ”kuivat”.',
  'Kysy: ”Jäikö pöpöjä käsiin tai lensikö niitä toisen päälle?”');
add('K-968', '”Hampaat harjataan kaksi kertaa päivässä. Muistele, mitä siinä tehdään.”',
  'Kaikki harjaavat ilmassa: ulkopuoli, sisäpuoli ja se pinta, jolla pureskellaan. Laskekaa hitaasti kymmeneen joka kohdassa. Nimetkää sen jälkeen arkin kuvat.',
  'Lapsi harjaa sormellaan ilmassa ja kertoo samalla, mitä tarvitsi. Katsokaa, onko se kuvassa.');
add('K-380', '”Kuvien lapset pitävät huolta itsestään. Mitä tämä lapsi siihen tarvitsee?”',
  'Esitä itse ilman sanoja, miten kampaat hiukset. Lapset arvaavat. Kaksi lasta esittää jotakin muuta: pesee kädet, harjaa hampaat. Sen jälkeen etsitään arkin ensimmäinen pari.',
  'Kysy, mihin kohtaan kehoa lapsen kädet kuvassa menevät. Siitä näkee, mikä esine puuttuu.');
// --- talvi ja sää
add('K-322', '”Tässä on koko vuosi. Mihin vuodenaikaan tämä kuva sopii parhaiten?”',
  'Huoneen neljä nurkkaa ovat neljä vuodenaikaa. Sano ”lumiukko”, ”sinivuokko”, ”uimapuku”, ”keltaiset lehdet”, ja lapset osoittavat oikeaa nurkkaa. Katsokaa sitten, missä kunkin vuodenajan laatikko on arkilla.',
  '”Mitä sinulla olisi päälläsi, jos olisit tuossa kuvassa?” Vaatteista vuodenaika löytyy.');
add('K-211', '”Osaan näistä ei voi koskea, koska ne ovat kuumia. Toiset ovat jääkylmiä. Miltä tämä tuntuisi?”',
  'Leikitään lämpötilaa: ”kuuma” – puhalletaan ja vedetään käsi nopeasti pois, ”kylmä” – hytistään. Sano pakastin, kiuas, lumipallo ja keitto. Arkilla tehdään sama viivalla.',
  'Kysy: ”Suojaisitko kätesi kintaalla vai patalapulla?”');
add('K-690', '”Ulkona on tietynlainen sää, ja sen mukaan pukeudutaan. Katso ensin säätä ja vasta sitten vaatteita.”',
  'Katsokaa ikkunasta ulos ja luetelkaa, mitä tänään puettiin. Leikkikää sitten pukemista ilmassa oikeassa järjestyksessä: housut, saappaat, takki, pipo, kintaat. Nimetkää arkin ensimmäinen sää.',
  'Kosketa omaa päätäsi, käsiäsi ja jalkojasi: ”Mikä kohta kastuisi tai palelisi, jos vaatetta ei olisi?”');
add('K-990', '”Joku on kulkenut lumessa ja jättänyt jäljet. Kuka se on ollut?”',
  'Lapset kävelevät huoneessa eri eläiminä: jänis hyppii, karhu astelee raskaasti, lintu tepsuttaa. Millaiset jäljet jäisivät? Etsikää arkilta ensimmäinen jälki ja arvatkaa, oliko kulkija iso vai pieni.',
  'Lapsi laskee jäljestä varpaat tai kynnet ja katsoo sitten eläinten jalkoja.');
add('K-158', '”Osa linnuista viettää talven täällä ja osa etelässä. Kuuntele, mitä tämä lintu syö. Löytyykö sitä talvella?”',
  'Puolet lapsista on joutsenia, jotka lentävät oven luo, ja puolet punatulkkuja, jotka jäävät nokkimaan. Vaihdetaan osia. Lue sen jälkeen Aikuiselle-sivulta, kuka lintu on ensimmäisenä.',
  '”Onko tämän ruoka lumen ja jään alla?” Jos on, linnun täytyy lähteä sinne, missä sitä on.');
// --- tutkijat ja tekniikka
add('K-896', '”Tutkijalla on laukussa monta välinettä. Mitä hän haluaa tietää, ja mikä siinä auttaa?”',
  'Näytä viivain ja kysy, mitä sillä saa selville. Miettikää samaa vaa’asta ja suurennuslasista. Lapset esittävät jokaisen välineen käyttöä. Lue sitten ensimmäinen kohta.',
  'Toista kysymyksen tärkein sana: miten pitkä, miten painava vai miten pieni?');
add('K-694', '”Kun haluat liikuttaa jotakin, sinä joko työnnät tai vedät. Kumpaa tässä tehdään?”',
  'Kaikki työntävät ilmassa raskasta ovea auki ja vetävät sen sitten kiinni. Kokeilkaa oikealla tuolilla. Katsokaa ensimmäisestä kuvasta, menevätkö kädet poispäin vai kohti kehoa.',
  'Lapsi nousee seisomaan, tekee saman liikkeen kuin kuvassa ja kertoo, mihin suuntaan tavara lähti.');
add('K-748', '”Jokaisella esineellä on tehtävä. Mihin työhön tämä on tehty?”',
  'Pitele kynää ja leiki, että se on hammasharja, lusikka tai mikrofoni. Lapset korjaavat sinua ja kertovat, mihin kynää tarvitaan. Nimetkää arkin kuvat ja miettikää ensimmäinen.',
  '”Mitä jäisi tekemättä, jos meillä ei olisi tätä?”');
add('K-975', '”Etsitään sähköä. Mikä toimii vain, kun se saa virtaa, ja mikä toimii ihan itsestään?”',
  'Kävelkää katseella huoneen ympäri: missä näkyy johto, missä voisi olla paristo? Pistorasiaa vain osoitetaan kaukaa, siihen ei kosketa. Mietitään sitten arkin ensimmäinen kuva.',
  '”Jos sähköt katkeavat, toimiiko tämä vielä?”');
add('K-214', '”Osa näistä on kasvanut tai syntynyt luonnossa. Osan on tehnyt ihminen. Kumpi tämä on?”',
  'Pane vierekkäin jotakin luonnosta, vaikka käpy tai lehti, ja palikka. ”Kumpi näistä on tehty tehtaassa tai verstaassa?” Lapset etsivät katseellaan kummastakin vielä yhden esimerkin. Sitten tehdään arkin ensimmäinen kuva.',
  'Kysy: ”Voisitko löytää tämän metsästä, vaikka yksikään ihminen ei olisi käynyt siellä?”');
add('K-366', '”Kaikki tässä on jätettä, ja jokaiselle on oma astiansa. Mistä tämä on tehty?”',
  'Pidä kädessäsi paperi, tyhjä muovirasia tai kartonkipala. Lapset koskettavat ja kertovat, mistä aineesta se on tehty. Katsokaa sitten arkin astioiden kuvat.',
  'Lapsi miettii vain ainetta: pahvia, muovia, lasia vai ruokaa? Astian kuva kertoo loput.');
add('K-976', '”Tavara on mennyt rikki. Ei heitetä sitä vielä pois. Miltä se näyttää, kun joku on korjannut sen?”',
  'Kerro nallesta, jonka korva irtosi. Lapset ehdottavat, mitä voisi tehdä, ja kaikki ehdotukset kokeillaan ilmassa: ommellaan, liimataan, teipataan. Etsikää arkin ensimmäinen rikkinäinen tavara.',
  'Lapsi näyttää sormella kohdan, joka on rikki. ”Mikä pitäisi tätä yhdessä?”');
add('K-778', '”Pienilläkin teoilla on merkitystä. Onko tämä luonnolle hyväksi?”',
  'Käänny hanan suuntaan: ”Vesi valuu, eikä kukaan pese käsiään. Mitä teette?” Sulkekaa hana yhdessä ilmassa. Lue sitten Aikuiselle-sivulta ensimmäinen kohta.',
  'Mieti lapsen kanssa, tuleeko siitä roskaa tai kuluuko jotakin turhaan.');
// --- kevät ja pikkueläimet
add('K-972', '”Siemen on pieni, mutta siitä kasvaa ruokaa. Mitä sille täytyy tehdä?”',
  'Jokainen on siemen kyykyssä. Sinä kastelet, aurinko lämmittää, ja siemenet nousevat hitaasti: varsi, lehdet, kukka. Kertokaa samat vaiheet sormilla ja etsikää sitten kuva, josta kaikki alkaa.',
  '”Voiko kastella, jos siementä ei vielä ole mullassa?” Tällaiset hassut kysymykset paljastavat järjestyksen.');
add('K-996', '”Perhonen ei ole aina ollut perhonen. Mitä se on ollut ennen siipiä?”',
  'Kasvetaan yhdessä: muna on aivan pieni kerä, toukka ryömii ja syö, kotelo on liikkumatta, ja lopuksi siivet avautuvat. Tehkää sama toisen kerran hiljaa. Etsikää sitten arkilta ensimmäinen vaihe.',
  '”Onko sillä jo siivet? Syökö se vielä lehtiä?” Näin kuvat asettuvat jonoon.');
add('K-973', '”Pihalla elää pieniä eläimiä, joilla on eri määrä jalkoja. Laske rauhassa.”',
  'Lapset ovat muurahaisia: kolme peräkkäin pitää toisiaan hartioista, ja yhdessä heillä on kuusi jalkaa. Pienikin ryhmä käy. Laskekaa sitten arkin ensimmäisen eläimen jalat ääneen.',
  'Lapsi panee pisteen jokaisen lasketun jalan viereen, ettei yhtä lasketa kahdesti.');
add('K-971', '”Eläin ei osaa sanoa, mitä se tarvitsee. Sinun pitää katsoa sitä. Mikä sille on hyväksi?”',
  'Ota pehmolelu syliin. Lapset neuvovat sinua: miten sitä silitetään, millä äänellä sille puhutaan, milloin se tahtoo olla rauhassa. Lelu kiertää varovasti kädestä käteen, ennen kuin arkki otetaan esiin.',
  'Kysy: ”Miltä tämä tuntuisi, jos olisit itse niin pieni?”');
// --- turvassa
add('K-803', '”Joissakin puuhissa tarvitaan jotakin, mikä suojaa. Mitä tästä puuttuu, vai onko kaikki kunnossa?”',
  'Pukekaa leikisti kypärä: se menee suoraan otsan päälle, ja hihna kiinnitetään leuan alta. Naps! Mihin muuhun tarvitaan suojaa? Katsokaa sitten ensimmäinen kuva kaikessa rauhassa.',
  'Lapsi etsii kuvasta pään, selän ja vyön kohdan ja kertoo, onko jokainen suojattu.');
add('K-804', '”Kaikki paikat eivät ole leikkipaikkoja. Mitä täällä voisi tapahtua?”',
  'Kysy, missä omalla pihalla on hyvä juosta ja missä ei. Kysy myös, mistä sen tietää: liikkuuko siellä autoja, onko siellä vettä, näkeekö aikuinen? Samat kysymykset kysytään jokaisesta kuvasta.',
  '”Kulkeeko tästä autoja tai koneita?” Yksi kyllä riittää: silloin leikki siirretään muualle.');
add('K-994', '”Kun palaa, palokunta tulee nopeasti. Mitä sen väki tarvitsee mukaansa?”',
  'Pukeutukaa palokuntaan: saappaat, takki, kypärä, naps. Vetäkää letkua yhdessä ja suihkuttakaa. Kerro, että lapsen tehtävä tulipalossa on yksi: mennä heti ulos ja kertoa aikuiselle. Aloittakaa sitten arkki.',
  'Lapsi näyttää, mitä palokunta tekee kuvassa. ”Mikä sinulla olisi silloin käsissä?”');

add('K-829', '”Kivet näyttävät ensin samanlaisilta. Katso tarkemmin: onko tässä raitoja, pilkkuja, teräviä reunoja?”',
  'Jos huoneessa on kiviä, antakaa yhden kiertää kädestä käteen, ja jokainen sanoo siitä yhden sanan. Lue sitten ensimmäinen vihje kaksi kertaa. Kukaan ei vielä tartu kynään.',
  'Käykää kivet läpi yksi kerrallaan: ”Sopiiko vihje tähän? Entä tähän?”');

add('K-054', '”Joidenkin asioiden läpi näkee, toisten ei. Arvaa ensin, kokeile sitten.”',
  'Etsi huoneesta muovitasku, kirja ja ohut paperi. Pidä jokaista vuorotellen käden edessä. ”Näkyykö käsi?” Lapset vastaavat peukalolla. Arkin tavarat voi kokeilla samalla tavalla, jos niitä löytyy.',
  'Lapsi katsoo leluaan tavaran läpi ja kertoo, mitä näkee: koko lelun, vähän siitä vai ei mitään.');

add('K-141', '”Tyhjä pullo tai tölkki ei ole roska. Mihin sen voi viedä, jotta siitä tehdään jotakin uutta?”',
  'Leikitään palautusautomaattia: yksi lapsi on kone ja hurisee, toinen antaa sille leikisti tyhjän pullon. Mitä kone sanoo, jos sille antaa omenan? Nimetkää arkin kuvat.',
  '”Onko tämä juomapullo tai tölkki?” Jos ei ole, katsotaan, mistä se on tehty.');

// --- lisäarkit: viivat ja jäljentäminen
add('K-236', '”Nyt viiva saa kulkea rauhassa. Kiirettä ei ole. Kädelle tulee hyvä olo, kun kynää ei purista.”',
  'Piirtäkää samat viivat ensin isona ilmaan ja sitten sormella pöytään. Näytä, mistä pisteestä lähdetään ja mihin nuoli vie. Halukkaat valitsevat itse rivin, josta aloittavat.',
  'Kulje sormellasi viivaa pitkin samaan aikaan, kun lapsi piirtää. Yksi rivi kunnolla on enemmän kuin koko arkki kiireellä.');
add('K-244', '”Tämä viiva kääntyy terävästi, ihan kuin vuoren huipulla. Mitä muuta siksakki muistuttaa?”',
  'Kävelkää lattialla siksakkia: kolme askelta, käännös, kolme askelta. Kynä tekee saman pienenä ja pysähtyy hetkeksi jokaisessa kulmassa.',
  'Sano rytmi ääneen: ylös, alas, ylös, alas. Lapsi piirtää sen mukaan ja nostaa kynän, kun haluaa levätä.');
add('K-419', '”Kuvan ääriviiva puuttuu vielä. Sinun kynäsi tekee sen, yhtä menoa ympäri.”',
  'Katsokaa, mikä kuva on ja missä lähtöpiste on. Lapset kulkevat ensin sormella koko matkan ja sanovat ”perillä”, kun ovat takaisin alussa.',
  'Matkalla saa pysähtyä. Merkitse pieni piste puoliväliin, niin matka tuntuu lyhyemmältä.');
add('K-420', '”Kehyksessä on malli. Vieressä on sama kuva, joka odottaa viivojaan. Onko jokainen kohta mukana?”',
  'Valitkaa yksi pari ja etsikää kummastakin sama kohta: korva, häntä, jalka. Aloittakaa siitä viivasta, joka on kaikkein pisin.',
  'Lapsi panee vasemman käden sormen mallin päälle ja piirtää toisella kädellä samaa kohtaa. Sormi ja kynä etenevät yhtä matkaa. Vasenkätinen tekee toisin päin.');
add('K-426', '”Kuvat ovat kuin portaat. Lähde ylhäältä, ja kun yksi on valmis, astu seuraavalle.”',
  'Kävelkää leikisti portaita alas ja laskekaa askelmat. Etsikää sitten jokaisesta kuvasta piste, josta viiva lähtee, ja nuoli, joka näyttää suunnan.',
  'Taita arkki niin, että esillä on vain yksi porras. Kun se on valmis, avataan seuraava.');
add('K-427', '”Joku ui täällä, mutta viivat ovat vielä hennot. Vahvista ne ja laske sitten, montako uimaria on.”',
  'Tehkää kädellä aaltoja ilmaan, ensin isoja ja sitten pieniä. Katsokaa, montako kuvaa on, mutta laskemista ei vielä paljasteta. Kynällä aloitetaan siitä, joka on lähinnä omaa kättä.',
  'Kun viivat ovat valmiit, lapsi panee jokaisen kuvan päälle palikan ja laskee palikat.');
add('K-428', '”Hyllyllä on tavaroita, joista puuttuu pala. Mitä tästä on jäänyt pois?”',
  'Piirrä isolle paperille muki ilman korvaa. ”Mitä siihen tarvitaan?” Lapset piirtävät korvan ilmaan. Sitten jokainen etsii arkilta sen kuvan, jonka haluaa täydentää ensin.',
  'Kysy, millä kohdalla tavaraa pidetään kädessä tai millä se liikkuu. Siellä katkoviiva on.');
add('K-432', '”Sama kuva kolme kertaa: iso, keskikokoinen ja pieni. Aloita isosta, siinä käsi saa tilaa.”',
  'Näyttäkää käsillä iso pallo, keskikokoinen pallo ja pieni pallo. Kynän liike pienenee samalla tavalla. Tehkää ensimmäinen iso kuva yhtä aikaa.',
  'Pienin on vaikein. Jos se harmittaa, lapsi voi tehdä kaikki isot ensin ja palata pieniin, kun haluaa.');
add('K-418', '”Kuva on vielä puoliksi näkymätön. Mitä kaikkea täältä tulee esiin?”',
  'Arvatkaa yhdessä, mitä katkoviivoista syntyy. Jokainen valitsee yhden asian, josta aloittaa. Kun viivat ovat paikoillaan, kuvan saa värittää.',
  'Rajaa pieni alue paperin palalla: ”Tee vain tämä.” Kun se on valmis, siirrä paperia.');
add('K-425', '”Tästä tulee kokonainen kuva, kun kynä käy kaikki viivat läpi. Mitä siinä tapahtuu?”',
  'Kertokaa, mitä kuvassa näkyy, ja etsikää pisin viiva. Se tehdään ensin. Värit otetaan esiin vasta, kun viivat ovat valmiit.',
  'Kaksi lasta voi tehdä yhtä arkkia: toinen vasenta ja toinen oikeaa puolta. Kuva tulee valmiiksi yhdessä.');
// --- lisäarkit: piirtäminen
add('K-403', '”Ylhäällä on valmis kuva. Toisesta puuttuu viivoja. Mitkä?”',
  'Verratkaa kahta kuvaa kuin salapoliisit: jokainen osoittaa yhden kohdan, joka puuttuu. Täydentäkää ensin yksi viiva yhdessä. Lopuksi jokainen piirtää oman kuvansa.',
  'Lapsi peittää valmiista kuvasta puolet kädellään ja etsii puuttuvat viivat vain näkyvältä puolelta.');
add('K-404', '”Kuva syntyy vaihe kerrallaan. Katso ensimmäistä vaihetta: mikä muoto siinä on?”',
  'Piirrä isolle paperille sama kuin ensimmäisessä vaiheessa, ja lapset tekevät omansa ruutuun. Vaihe kerrallaan eteenpäin. Sana kuvan alla luetaan yhdessä, ja halukkaat jäljentävät sen.',
  'Pane paperi niiden vaiheiden päälle, jotka eivät ole vielä vuorossa. Vain seuraava viiva on tärkeä.');
add('K-770', '”Tässä on vasta muoto. Mitä siitä voisi tulla? Kukaan muu ei keksi ihan samaa kuin sinä.”',
  'Piirrä isolle paperille ympyrä ja kysy, mikä se voisi olla. Ottakaa vastaan kaikki ehdotukset ja piirrä niistä kaksi. Kääntäkää paperia: näyttääkö se nyt joltakin muulta?',
  'Lapsi kääntää arkin toisin päin ja katsoo muotoa uudelleen. Usein idea tulee siitä.');
// --- lisäarkit: katsominen, laskeminen, sarjat
add('K-395', '”Kaksi kuvaa näyttää samalta, mutta viisi asiaa on muuttunut. Löydätkö ne?”',
  'Vaihda itsestäsi jotakin selän takana, esimerkiksi hihan paikka tai kello toiseen käteen. Mitä lapset huomaavat? Sovitaan, että arkista löydetyt kohdat ympyröidään ja jokaisesta rastitaan yksi ruutu.',
  'Verratkaa kuvia samassa järjestyksessä: ensin ylänurkat, sitten keskikohta, viimeiseksi alareuna. Kolme löytöä on jo hieno saalis.');
add('K-270', '”Missä on alku ja missä maali? Kulje reitti ensin sormella.”',
  'Kävelkää jonossa huoneen ympäri tuolien välistä. Jos tie loppuu, käännytään takaisin. Labyrintissa tehdään täsmälleen samoin.',
  'Anna sormen lähteä maalista taaksepäin. Usein reitti löytyy siitä suunnasta helpommin.');
add('K-271', '”Tässä labyrintissa on monta umpikujaa. Niihin eksyminen kuuluu asiaan.”',
  'Kulkekaa sormella ensimmäiseen risteykseen ja pysähtykää. ”Mihin tästä pääsee?” Kynä otetaan käteen vasta, kun sormi on ollut maalissa. Parin kanssa se on hauskempaa.',
  'Väritä umpikuja kevyesti, niin sinne ei mennä toista kertaa.');
add('K-272', '”Tämä labyrintti on valtavan iso. Mennään sitä pätkissä, ei yhdellä kertaa.”',
  'Pankaa arkki lattialle niin, että kaksi tai kolme lasta näkee sen. Yksi kuljettaa sormea, muut varoittavat umpikujista. Vaihdetaan sormea jokaisessa isossa käännöksessä.',
  'Merkitkää piste siihen, mihin asti päästiin. Loppumatkan voi tehdä joskus toiste.');
add('K-782', '”Kuvat kertovat liikkeistä, ja järjestyksellä on väliä. Mitä tehdään ensin?”',
  'Sano kolme liikettä: taputa, hyppää, istu. Lapset tekevät ne samassa järjestyksessä. Tee sitten sama kuvilla: osoita arkilta yksi kuva, ja kaikki näyttävät liikkeen.',
  'Sanokaa kuvat ääneen kuin loru, sormi mukana. Tehkää liikkeet vasta sen jälkeen.');
add('K-984', '”Pöydällä on syksyn satoa. Montako niitä on? Sormi auttaa laskemaan.”',
  'Pane lattialle muutama palikka, joka on leikisti perunoita. Laskekaa ne niin, että jokaista siirretään vähän. Arkilla kosketaan jokaista kuvaa kerran.',
  'Lapsi panee jokaisen vihanneksen päälle palikan ja siirtää palikat sitten riviin.');
add('K-150', '”Ruokinnalla on vilinää. Montako lintua ehdit laskea, ennen kuin ne lentävät?”',
  'Lapset ovat lintuja ja tulevat yksitellen matolle nokkimaan. Laskekaa mukana. Kun taputat, kaikki lentävät pois. Sitten lasketaan arkin linnut.',
  'Vedä kevyt viiva linnun yli sitä mukaa kuin se on laskettu. Kaikkia renkaita ei aina tarvita.');
add('K-989', '”Jokin on kadottanut parinsa. Katso sekä väriä että kuviota.”',
  'Ota laatikosta kaksi samanlaista ja yksi erilainen kinnas, jos sellaiset löytyvät, tai näytä omia kenkiäsi. ”Mistä tietää, että nämä kuuluvat yhteen?” Etsikää arkin ensimmäinen pari ilman kynää.',
  'Lapsi kertoo kuvan ääneen: minkä värinen, millainen kuvio. Sitten hän etsii toisen, josta voi sanoa aivan samat sanat.');
add('K-986', '”Lyhdyt ovat rivissä, ja värit toistuvat. Kuuntele, miltä rivi kuulostaa.”',
  'Taputtakaa rivi: yksi väri on taputus, toinen tömäys. Kun rytmi löytyy, kysy, mitä tulee sen jälkeen. Vasta sitten otetaan värit.',
  'Lapsi sanoo värit alusta asti ja jatkaa ilman taukoa. Suu tietää usein seuraavan ennen kuin silmä.');
add('K-988', '”Joulukuussa sytytetään kynttilöitä yksi toisensa jälkeen. Montako liekkiä tarvitaan?”',
  'Nostakaa neljä sormea kynttilöiksi. Sytyttäkää ne yksitellen puhaltamalla hiljaa ja laskekaa. Oikeita kynttilöitä ei sytytetä. Katsokaa sitten arkin pisteet tai liekit.',
  'Lapsi koskettaa vuorotellen pistettä ja kynttilää: tämä on tälle, tämä tuolle.');
add('K-143', '”Juhlakulkue kävelee hiljaa ohi. Ketä meidän pitää laskea?”',
  'Kävelkää itse hetki peräkkäin aivan hiljaa. Joku laskee kulkijat. Etsikää arkilta sen jälkeen jonon ensimmäinen ja viimeinen.',
  'Vaatteet ratkaisevat, eivät kasvot. Lapsi pistää pienen merkin jokaisen lasketun kulkijan alle.');
add('K-144', '”Joulu on ohi, ja kuusi riisutaan. Mitkä koristeet ovat jo laatikossa?”',
  'Ripusta lattialle paperin päälle viisi palikkaa koristeiksi ja siirrä niistä kaksi laatikkoon. ”Montako jäi?” Lapset näyttävät luvun sormilla. Arkilla koristeita etsitään samalla tavalla.',
  'Laatikossa oleva koriste kosketetaan, ja sama etsitään kuusesta. Yksi koriste kerrallaan, ei kaikkia yhtä aikaa.');
add('K-992', '”Naamiolla on kaksi puolta, jotka ovat toistensa peilikuvia. Tee toisesta samanlainen.”',
  'Seiskää pareittain kasvokkain. Toinen nostaa kättä hitaasti, ja toinen on peili. Vaihdetaan. Etsikää sitten naamion keskeltä viiva, josta peili alkaa.',
  'Lapsi mittaa sormilla, miten kaukana muoto on keskiviivasta, ja tekee samanlaisen välin toiselle puolelle.');
add('K-995', '”Munassa on raitoja, jotka toistuvat. Lue ne ylhäältä alas kuin loru.”',
  'Pane lattialle jono: palikka, kynä, palikka, kynä. Lapset jatkavat sitä. Lukekaa sen jälkeen arkin ensimmäinen muna ääneen.',
  'Kaksi ensimmäistä raitaa sanotaan yhä uudelleen, kunnes tullaan tyhjään kohtaan. Mitä suu sanoo silloin?');
add('K-147', '”Seppeleessä kukat kiertävät aina samassa järjestyksessä. Mikä jäi pois?”',
  'Istukaa piirissä. Joka toinen lapsi sanoo ”voikukka” ja joka toinen ”apila”. Kun kierros on valmis, kaikki ovat seppele. Etsikää arkilta nuoli, josta aloitetaan.',
  'Lapsi nimeää kukat nuolen suuntaan ja hidastaa, kun tyhjä kohta lähestyy.');
add('K-146', '”Juhannuskokko on iso ja kuuma. Köysi näyttää, mihin asti saa tulla.”',
  'Pane naru lattialle renkaaksi ja sen keskelle palikoita kokoksi. Kaikki asettuvat narun ulkopuolelle. Onko siellä hyvä olla? Sen jälkeen etsitään köysi arkilta.',
  'Lapsi seuraa köyttä sormella koko matkan ympäri. Vasta sitten katsotaan, mitä on sisällä ja mitä ulkona.');
module.exports = require(fs.existsSync(path.join(__dirname, 'sub-pool.fi-world-k.js')) ? './sub-pool.fi-world-k.js' : '../lists/sub-pool.fi-world-k.js').texts(T, __filename);
