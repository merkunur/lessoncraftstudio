'use strict';
/** Tuokioiden muistiinpanot, esiopetus, luonto, jaksot syksy, ruoka ja valo (Daily Teaching System, 2026-12-27). Suoraan suomeksi. */
module.exports = {
  loc: 'fi',
  points: {
    // ---------- 1. Syksy metsässä ----------
    'K:right-of-public-access': {
      title: 'Saanko tehdä näin metsässä?',
      objective: 'Lapsi kertoo, mitä metsässä saa tehdä jokaisenoikeudella, mitä ei saa tehdä ja miksi roskat lähtevät mukana kotiin.',
      routine: 'Ensimmäinen metsäretki, noin 40 minuuttia. Pysähdy metsän reunaan ja kysy: kenen metsä tämä on? Saammeko mennä? Kävelkää viisi pysähdystä. Joka kohdassa aikuinen aikoo tehdä jotain, esimerkiksi taittaa nuoren koivun latvan tai istahtaa kannolle, ja lapset pysäyttävät hänet tai antavat luvan. Sisällä arkin kuvista näytetään ensin peukalo ilmassa, vasta sitten ympyröidään.',
      note: {
        mistake: 'Lapsi päättelee, että kaikki kiva on kiellettyä, tai päinvastoin, että metsästä saa ottaa mitä vain, kun kukaan ei näe.',
        words: 'Kysy joka säännöstä: ”Kenestä tämä sääntö pitää huolta?” Linnusta, puusta, viljelijästä vai meistä?',
        watch: 'Avotuli ei kuulu jokaisenoikeuteen: siihen tarvitaan aikuinen ja maanomistajan lupa. Tarkistakaa retken jälkeen iho punkkien varalta ja viestittäkää kotiin, että sama tehdään illalla. Jos lähellä ei ole metsää, puisto riittää, mutta kerro, että puistossa on omat sääntönsä.',
      },
    },
    'K:lost-in-the-forest': {
      title: 'Jos eksyn metsään: jään puun luo',
      objective: 'Lapsi näyttää, mitä hän tekee, jos hän ei näe enää muita metsässä: hän pysähtyy, jää yhden puun luo ja vastaa huutoon.',
      routine: 'Harjoitelkaa ulkona, vaikka pihan puilla. Joka lapsi valitsee ystäväpuun, halaa sitä ja jää siihen. Aikuinen menee kulman taakse, toinen aikuinen jää lasten luo, ja huudetaan: ”Hei, missä te olette?” Lapset vastaavat niin kovaa kuin jaksavat. Pakatkaa sitten yhdessä retkireppu ja miettikää, mihin pilliä, pipoa ja huomioliiviä tarvitaan.',
      note: {
        mistake: 'Moni lähtee juosten etsimään muita ja joutuu vielä kauemmas. Joku jää hiljaa piiloon, koska pelkää, että aikuinen on vihainen.',
        words: 'Opetelkaa lause, jonka pieninkin muistaa: ”Seis, halaa puuta, huuda, kun huudetaan.”',
        watch: 'Kenenkään ei pidä eksyä oikeasti: lapsi näkee harjoituksessa koko ajan yhden aikuisen. Sano selvästi, ettei eksyneelle suututa. Ukkosella ei jäädä yksinäisen korkean puun alle. Jos lapsi oikeasti katoaa, soittakaa 112 heti eikä vasta etsimisen jälkeen.',
      },
    },
    'K:our-tree-through-the-year': {
      title: 'Oma puumme koko vuoden',
      objective: 'Lapsi tutkii ryhmän valitsemaa puuta, kertoo, miltä se näyttää nyt, ja yhdistää puun asun oikeaan vuodenaikaan.',
      routine: 'Valitkaa puu, jonka luo ehtii viidessä minuutissa, mieluiten lehtipuu. Mitatkaa, montako lasta ylettyy rungon ympäri, tunnustelkaa kaarnaa ja etsikää silmut. Ottakaa kuva paikasta, jonka merkitsette kivellä. Sama käynti toistuu tammikuussa, huhtikuussa ja toukokuussa. Arkille mennään, kun jokainen on kertonut puusta yhden asian, jota edellinen ei sanonut.',
      note: {
        mistake: 'Paljas puu on lapsen mielestä kuollut. Vuodenaikojen järjestys katkeaa talveen, koska vuosi alkaa kalenterissa tammikuusta.',
        words: 'Sano: ”Meidän vuotemme alkaa syksystä. Mitä puulle tapahtuu seuraavaksi?” Silmusta: ”Tässä on ensi kesän lehti nukkumassa.”',
        watch: 'Pohjoisessa lehdet putoavat viikkoja aikaisemmin kuin etelässä: seuratkaa omaa puuta, ei kalenteria. Puulle voi antaa nimen, mutta siihen ei kaiverreta eikä naulata mitään.',
      },
    },
    'P:forest-bingo': {
      title: 'Metsäretki: katson, kuuntelen ja etsin',
      objective: 'Lapsi tutkii metsää katsomalla, kuuntelemalla ja tunnustelemalla ja kertoo muille yhdestä omasta löydöstään.',
      routine: 'Arkki kulkee nyt kovalla alustalla metsässä mukana, pareittain, eikä sitä täytetä jälkikäteen. Aloittakaa minuutin hiljaisuudella: silmät kiinni, ja jokaisesta äänestä nousee yksi sormi. Kiertäkää sitten sovittu alue pienissä ryhmissä, aikuinen jokaisessa. Lopuksi istutaan kannoilla ja jokainen näyttää löytönsä tai suunnan, jossa se jäi kasvamaan.',
      note: {
        mistake: 'Bingosta tulee kilpajuoksu: lapsi värittää ympyröitä katsomatta tai kertoo nähneensä hirven, koska kaverikin näki.',
        words: '”Näytä minulle, missä se oli.” Tyhjästä ympyrästä: ”Sitä ei näkynyt tänään. Mikä sinun löytösi ei ole kuvissa lainkaan?”',
        watch: 'Sovi ennen lähtöä raja, jonka yli ei mennä, ja merkki, josta kaikki palaavat. Kuolleeseen lintuun, sieneen ja muurahaispesään ei kosketa. Marjoja ei maisteta ilman aikuista. Retken jälkeen katsotaan, onko iholla punkkeja. Käytä syksyn sivua: muilla arkeilla on talven, kevään ja kesän asioita.',
      },
    },
    'K:autumn-finds-sort': {
      title: 'Syksyn löydöt: lajittelen lehdet, kävyt ja marjat',
      objective: 'Lapsi lajittelee syksyn löytöjä ryhmiin, kertoo ryhmälle nimen ja etsii lehdelle parin samasta puusta.',
      routine: 'Kerätkää pihalta paperipussillinen maahan pudonnutta ja kaatakaa kaikki vanhalle lakanalle. Älä sano, millaisia ryhmiä tehdään. Neljän lapsen ryhmä sopii omat laatikkonsa, ja muut arvaavat, millä perusteella löydöt on jaettu. Lajitelkaa sitten uudelleen toisella tavalla. Nosta yksi lehti: kuka löytää sille parin samasta puusta? Muutama hieno lehti menee kirjan väliin kuivumaan.',
      note: {
        mistake: 'Ryhmä vaihtuu kesken: ensin lajitellaan värin mukaan, sitten isot yhteen. Neulasia ei pidetä lehtinä lainkaan.',
        words: '”Mikä näillä kaikilla on samaa?” ja kun joku jää yli: ”Tarvitaanko sille uusi laatikko?”',
        watch: 'Poimikaa marjoja vain muutama ja tutkikaa ne aikuisen kanssa: mitään ei panna suuhun. Tammi ja pähkinäpensas kasvavat luonnossa vain etelässä, joten niiden lehdet voi näyttää kuvasta. Kädet pestään lopuksi.',
      },
    },
    'P:mushroom-show-an-adult': {
      title: 'Sieni: katson ja näytän aikuiselle',
      objective: 'Lapsi kuvailee sienen lakkia ja jalkaa ja toimii säännön mukaan: katson, kutsun aikuisen enkä maista.',
      routine: 'Etsikää sieniä pihalta tai polun varrelta. Kun joku löytää, hän jää paikalleen ja nostaa käden ilmaan, ja kaikki kokoontuvat kyykkyyn katsomaan. Missä on lakki, missä jalka, mitä on lakin alla? Peilillä näkee alle koskematta. Muovailkaa sisällä oma sieni, jossa on kaikki osat.',
      note: {
        mistake: 'Punainen on lapsesta myrkkysieni ja ruskea turvallinen. Valkokärpässieni on kuitenkin valkoinen ja suippumyrkkyseitikki ruskea, ja molemmat ovat tappavan myrkyllisiä.',
        words: 'Säännölle on rytmi: ”Katson, kutsun, en maista.” Kysy: ”Kuka tietää, mikä sieni tämä on? Aikuinen, joka tuntee sen varmasti.”',
        watch: 'Emme opeta tällä tuokiolla, mitkä sienet ovat syötäviä. Jos lapsi on maistanut sientä, soittakaa heti Myrkytystietokeskukseen, 0800 147 111, ja säilyttäkää sienen palat. Sieniä ei potkita: metsä tarvitsee niitä.',
      },
    },
    'K:animal-food': {
      title: 'Mitä eläimet syövät?',
      objective: 'Lapsi etsii yhdessä muiden kanssa tietoa siitä, mitä valittu eläin syö, ja yhdistää eläimiä niiden ruokaan.',
      routine: 'Kirjastosta on lainattu pino eläinkirjoja. Neljän lapsen ryhmä valitsee eläimen, arvaa ensin ja selaa sitten kuvia: löytyykö kuva syömisestä? Aikuinen lukee kohdan ääneen, tai asiaa kysytään yhdessä laitteelta. Jokainen ryhmä näyttelee tuloksensa: miten eläin liikkuu ja mitä se syö? Muut arvaavat.',
      note: {
        mistake: 'Siilille tarjotaan maitoa ja oravalle keksejä, koska saduissa on niin. Pöllöstä ajatellaan, että se syö siemeniä kuin muutkin linnut.',
        words: '”Mistä tiedämme sen? Mistä voimme katsoa?” Kun arvaus ja kirja ovat eri mieltä: ”Hienoa, nyt opimme jotain uutta.”',
        watch: 'Sano ääneen, että saa tuntua pahalta, kun kettu syö hiiren: niin kettukin elää. Villieläimille ei viedä ruokaa, paitsi linnuille pakkasilla. Jos ryhmässä on lapsia, joiden kodissa ei syödä lihaa, puhukaa eläimistä vertaamatta ihmisiin.',
      },
    },
    'K:animal-groups-homes': {
      title: 'Kuka asuu missäkin? Pesät ja kodit',
      objective: 'Lapsi yhdistää eläimen sen asuinpaikkaan ja kertoo, mitkä eläimet elävät ihmisen luona ja mitkä luonnossa.',
      routine: 'Rakentakaa pehmoeläimille asuntoja: onkalo pahvirullasta, keko neulasista, pesä risuista, navetta laatikosta. Lapsi perustelee, miksi juuri tämä koti sopii tälle eläimelle. Käykää pihalla katsomassa, näkyykö oikeita koteja: linnunpönttö, muurahaiskeko, reikä puussa. Tänään tehdään vain ensimmäinen arkki, jolla vedetään viivat koteihin. Lemmikit ja villieläimet jäävät seuraavaan päivään.',
      note: {
        mistake: 'Lapsi kutsuu lemmikiksi kaikkea söpöä: kettua, oravaa tai pupua metsässä. Kotieläin ja lemmikki menevät sekaisin.',
        words: 'Kysy: ”Kuka antaa tälle eläimelle ruokaa?” Jos se hakee ruokansa itse, se on villieläin.',
        watch: 'Kuvan majavalla on tuuhea häntä, vaikka oikean majavan häntä on litteä kuin lapio: kerro se, kun joku huomaa. Eläinten pesille ei mennä eikä kiviä käännellä turhaan. Kaikilla ei ole lemmikkiä, joten lemmikistä kertoo se, joka haluaa.',
      },
    },
    'K:animals-prepare-for-winter': {
      title: 'Miten eläimet valmistautuvat talveen?',
      objective: 'Lapsi kertoo eläimestä, nukkuuko se talven, muuttaako se pois vai etsiikö se ruokaa lumen keskeltä, ja perustelee ruoalla.',
      routine: 'Liikuntasalissa tai pihalla on kolme paikkaa: pesä peiton alla, etelä ikkunan luona ja talvimetsä keskellä. Sano eläin, ja lapset menevät sinne, missä se viettää talven: siili käpertyy, kurki lentää, hirvi kahlaa. Keskustelkaa niistä, joista ryhmä oli eri mieltä. Kasatkaa lopuksi pihan nurkkaan lehtiä siilille.',
      note: {
        mistake: 'Orava pannaan nukkumaan karhun viereen. Muuttolintujen luullaan lähtevän kylmää pakoon, vaikka ruoka on se, joka loppuu.',
        words: '”Löytääkö tämä eläin ruokaa, kun maa on jäässä?” Se kysymys ratkaisee melkein kaikki.',
        watch: 'Karhu nukkuu kevyesti ja lepakko syvästi, ja lapselle riittää: ne nukkuvat talven. Jos löydätte nukkuvan siilin, peitelkää se takaisin. Lintujen ruokinta aloitetaan vasta pakkasilla.',
      },
    },

    // ---------- 2. Ruokaa pellolta lautaselle ----------
    'K:harvest-festival': {
      title: 'Sadonkorjuu: maasta, puusta ja pellolta',
      objective: 'Lapsi kertoo, kasvaako vihannes, hedelmä tai vilja maan alla, maan päällä vai puussa, ja mitä ruokaa siitä tehdään.',
      routine: 'Tuo kori, jossa on multainen porkkana varsineen, peruna, omena, kaalinlehti ja kourallinen jyviä. Lapsi ottaa yhden silmät kiinni, tunnustelee ja haistaa, ja muut arvaavat, mistä se nostettiin tai poimittiin. Hieroskelkaa jyviä kahden kiven välissä, kunnes näkyy jauhoa. Jos lähellä on kasvimaa tai pelto, menkää sinne.',
      note: {
        mistake: 'Kaikki pyöreä kasvaa puussa, siis perunakin. Leivän ja pellon yhteys jää huomaamatta, kun vilja näyttää heinältä.',
        words: '”Pitikö ihmisen kaivaa, kumartua vai kurottaa?” Kolme liikettä kertoo saman kuin kolme saraketta.',
        watch: 'Kysy allergiat, ennen kuin maistatte mitään. Raaka porkkana leikataan pienelle ohuiksi tikuiksi, ja syödään istuen. Kun joku kertoo, ettei heillä syödä jotakin, vastaus on: hyvä tietää.',
      },
    },
    'K:fruit-vegetable': {
      title: 'Hedelmät ja vihannekset',
      objective: 'Lapsi nimeää tuttuja hedelmiä ja vihanneksia, lajittelee ne kahteen ryhmään ja kuvailee niiden makua ja pintaa.',
      routine: 'Kaksi vannetta lattialla ja kymmenen oikeaa kasvista. Kukin tuo yhden ja sanoo: tämä on makea, rapea, karvainen tai kirpeä. Halkaiskaa aikuisen kanssa yksi kummastakin ryhmästä ja etsikää siemenet. Maistelussa jokainen saa kaksi pientä palaa ja päättää itse, maistaako. Arkilla lapsi vetää viivat samoihin kahteen ryhmään.',
      note: {
        mistake: 'Kurkku ja tomaatti hämmentävät: niissä on siemenet, mutta keittiössä ne ovat vihanneksia. Joku lajittelee sen mukaan, mistä pitää.',
        words: 'Sano: ”Kaupassa ja keittiössä tomaatti on vihannesten joukossa. Tutkija sanoo toisin.” Pidä keittiön jako.',
        watch: 'Tarkista allergiat etukäteen: omena, porkkana ja kiivi kutittavat joidenkin suuta. Viinirypäleet ja kirsikkatomaatit halkaistaan pitkittäin. Kenenkään ei tarvitse maistaa, haistaminenkin on tutkimista.',
      },
    },
    'K:from-the-farm-not-the-factory': {
      title: 'Lehmästä lasiin: mistä maito tulee?',
      objective: 'Lapsi kertoo maidon matkan lehmästä lasiin oikeassa järjestyksessä ja tunnistaa ruokia, jotka on tehty maidosta.',
      routine: 'Kerro matka tarinana ja jaa roolit: lehmä, lypsäjä, säiliöauton kuljettaja, meijerin työntekijä, kauppias ja janoinen lapsi. Sininen huivi on maito, joka kulkee kädestä käteen. Leikkikää kahdesti ja vaihtakaa rooleja. Vatkatkaa lopuksi kermaa purkissa, kunnes siitä tulee voita: jokainen ravistaa vuorollaan kaksikymmentä kertaa.',
      note: {
        mistake: 'Maito tulee kaupasta, ja siihen matka loppuu. Moni ajattelee, että lehmäkin juo maitoa tai että meijeri tekee maidon.',
        words: '”Missä maito oli sitä ennen?” Kysykää niin monta kertaa, että päädytte ruohoon.',
        watch: 'Voi ja maito eivät sovi kaikille: allerginen lapsi saa oman purkin, jossa on vettä ja iso helmi, tai ravistaa muiden hyväksi. Lehmästä puhutaan arvostaen. Moni juo kaura- tai soijajuomaa, ja sekin on hyvä juoma.',
      },
    },
    'K:healthy-food': {
      title: 'Joka päivä vai joskus?',
      objective: 'Lapsi lajittelee ruokia sen mukaan, syödäänkö niitä joka päivä vai silloin tällöin, ja kertoo, mitä keho saa ruoasta.',
      routine: 'Suunnitelkaa nukelle yhden päivän ruoat leikkiruoista tai kuvista: aamupala, lounas, välipala, päivällinen ja iltapala. Mitä nukke jaksaisi tällä? Mikä voisi olla mukana juhlapäivänä? Keittäjä voi käydä kertomassa, miten hän suunnittelee viikon ruoat. Arkilla ruoat jaetaan kahteen ryhmään, ja lapsi saa olla eri mieltä, kunhan hän perustelee.',
      note: {
        mistake: 'Lapsi oppii sanomaan ”paha ruoka” ja alkaa vahtia muiden eväitä. Toinen panee lempiruokansa joka päivän puolelle.',
        words: 'Puhu ajasta, älä arvosta: ”Tätä syömme joka päivä. Tätä syömme joskus, ja silloin nautimme siitä.”',
        watch: 'Ruokaa ei jaeta hyvään ja huonoon eikä kenenkään lautasta tai kehoa kommentoida. Älä kysy, mitä kotona on ruokana: kaikilla ei ole varaa valita. Leipä ja leivänpäälliset ovat eri perheissä erilaisia, ja niin on hyvä.',
      },
    },
    'K:shared-meal': {
      title: 'Katan pöydän ja syömme yhdessä',
      objective: 'Lapsi kattaa pöydän niin, että jokaisella on lautanen, haarukka, veitsi ja lasi, ja osallistuu ruokahetkeen muiden kanssa.',
      routine: 'Tuokio alkaa vartti ennen lounasta. Pienryhmä kattaa oikean pöydän: ensin lasketaan syöjät, sitten viedään lautanen kerrallaan ja sanotaan nimi. Teippi pöydässä näyttää haarukan ja veitsen paikan. Sopikaa jokin aihe, josta pöydässä jutellaan. Seuraavana päivänä kattaa toinen ryhmä.',
      note: {
        mistake: 'Lapsi tuo kourallisen lusikoita laskematta tai kattaa vain omalle kaverille. Haarukka ja veitsi vaihtavat puolta peilikuvana, kun kattaja seisoo pöydän toisella puolella.',
        words: '”Montako meitä on? Montako lautasta on jo?” Kattajalle: ”Käy istumaan tuolille. Kummalla kädellä haarukka otetaan?”',
        watch: 'Kädet pestään ensin. Jos joku syö toisella välineellä tai tarvitsee apua, siitä ei tehdä numeroa. Ruoka-allergiat kerrotaan myös kattajille. Kuumat astiat kantaa aikuinen.',
      },
    },
    'K:food-allergies-keep-friends-safe': {
      title: 'Ruoka-allergia: pidän kaverista huolta',
      objective: 'Lapsi kertoo, että sama ruoka voi tehdä jonkun sairaaksi, eikä vaihda ruokaa kysymättä vaan hakee aikuisen, jos kaveri voi huonosti.',
      routine: 'Kerro nallesta, jonka suuta alkaa kutittaa kakkujuhlassa. Mitä nallen kaverit tekevät? Lapset ehdottavat, ja kohtaus näytellään uudestaan heidän neuvoillaan. Suunnitelkaa sitten juhlapöytä, jossa kaikki voivat syödä samaa: marjoja, popcornia, hedelmätikkuja. Lukekaa yhdessä yhden tyhjän paketin teksti.',
      note: {
        mistake: 'Lapsi luulee, että allergia tarttuu, tai ajattelee, ettei pikkuinen maistiainen haittaa. Joku päättelee, että allerginen ei pidä ruoasta.',
        words: 'Harjoitelkaa kahta lausetta: ”Sopiiko tämä sinulle?” ja ”Tule heti, kaverilla on paha olo!”',
        watch: 'Älä käytä ketään ryhmän lasta esimerkkinä, ellei hän ja huoltaja ole sitä toivoneet. Aikuiset kertaavat hoito-ohjeet samana päivänä: jos vakava reaktio alkaa, ensin adrenaliinikynä reiden ulkosyrjään, sitten 112. Kysy keliakia erikseen: se ei ole allergia, mutta siinä pienikin määrä vehnää, ohraa tai ruista haittaa.',
      },
    },
    'P:baking-steps': {
      title: 'Leivomme sämpylöitä',
      objective: 'Lapsi leipoo aikuisen kanssa sämpylän ja kertoo työvaiheet järjestyksessä: mitataan, vaivataan, kohotetaan ja paistetaan.',
      routine: 'Kuusi lasta kerrallaan, muut ulkona toisen aikuisen kanssa. Ripusta vaiheet kuvina seinälle. Jokainen mittaa jotain ja vaivaa omaa palaansa kaksi laulun mittaa. Piirtäkää kulhon viereen teipillä viiva: mihin taikina ylettyy nyt? Entä puolen tunnin päästä? Kohoamisen ajaksi sopii ulkoilu tai arkki. Lämmin sämpylä syödään yhdessä.',
      note: {
        mistake: 'Kohoaminen unohtuu kertomuksesta, koska silloin ”ei tapahdu mitään”. Taikinaan lisätään jauhoja, kunnes se on kova kuin kivi.',
        words: '”Mitä kulhossa tapahtui, kun kukaan ei koskenut siihen?” Vaiheista: ensin, sitten, sen jälkeen, lopuksi.',
        watch: 'Kädet pestään ja hihat kääritään. Uuni ja kuuma pelti ovat aikuisen, ja lattiaan teipataan raja, jonka taakse lapset jäävät. Raakaa taikinaa ei maisteta. Tarkista vehnä, maito, muna ja siemenet: gluteeniton taikina tehdään omalla kulholla ennen muita.',
      },
    },
    'K:water-and-just-right-portions': {
      title: 'Juon vettä ja kuuntelen vatsaani',
      objective: 'Lapsi huomaa, milloin hänellä on jano ja milloin nälkä, juo janoon vettä ja ottaa ruokaa sopivasti.',
      routine: 'Juoskaa pihalla kolme kierrosta ja pysähtykää: missä jano tuntuu? Suussa, kurkussa? Juokaa lasi vettä. Ennen lounasta käsi vatsan päälle: kurniiko? Sovitaan merkit: nyrkki tarkoittaa nälkää ja avoin käsi täyttä vatsaa. Käyttäkää merkkejä koko viikko ruokapöydässä.',
      note: {
        mistake: 'Jano tulkitaan näläksi tai väsymykseksi. Lautanen täytetään kerralla kukkuralleen siltä varalta, ettei lisää saa.',
        words: '”Ota ensin vähän. Lisää saa hakea.” Kysy syönnin puolivälissä: ”Mitä vatsa sanoo nyt?”',
        watch: 'Ketään ei pakoteta maistamaan eikä syömään lautasta tyhjäksi, eikä annoksia verrata. Älä kehu sitä, joka söi eniten tai vähiten. Jos lapsi syö pitkään hyvin vähän tai hamstraa ruokaa, puhu perheen kanssa kahden kesken. Jos huoli jatkuu, tee lastensuojeluilmoitus.',
      },
    },

    // ---------- 3. Valo, varjo ja pimeä ----------
    'K:day-night': {
      title: 'Päivä ja yö',
      objective: 'Lapsi kertoo, mitä taivaalla näkyy päivällä ja mitä yöllä, ja järjestää päivän tapahtumia aamusta yöhön.',
      routine: 'Pimennä huone ja ota esiin karttapallo tai pallo, johon on teipattu pieni nukke Suomen kohdalle. Taskulamppu on aurinko. Pyöritä palloa hitaasti: milloin nukella on aamu, milloin yö? Lapset leikkivät perässä: he heräävät, kun valo osuu nukkeen. Miettikää, kuka on töissä yöllä.',
      note: {
        mistake: 'Aurinko ”sammuu” tai ”menee nukkumaan”. Kun marraskuussa on pimeää jo iltapäivällä, lapsi luulee, että on yö.',
        words: '”Aurinko paistaa koko ajan. Me käännymme siitä pois.” Kello ja taivas ovat eri asioita: ”On pimeää, mutta ei ole vielä yö.”',
        watch: 'Kesällä yö on valoisa ja kaamoksen aikaan päivä hämärä: kysy, millaista se on teidän paikkakunnallanne. Älä kysy piirissä nukkumaanmenoaikoja. Jonkun vanhempi tekee yötyötä, ja se on hyvä esimerkki.',
      },
    },
    'K:light-helps-us-see': {
      title: 'Valoisa, hämärä ja pimeä',
      objective: 'Lapsi käyttää sanoja valoisa, hämärä ja pimeä ja kertoo, mistä valo tulee ja miksi ilman valoa ei näe.',
      routine: 'Tehkää pöydän ja peittojen alle pimeä luola. Lapsi menee sinne kaverin kanssa ja yrittää sanoa, minkä värinen pallo hänellä on kädessä. Avatkaa verhoa vähän ja sitten kokonaan. Kiertäkää huonetta lamppuretkellä: mikä valaisee itse, mikä vain kiiltää? Peilin ja foliopallon voi testata luolassa. Arkki tehdään, kun sana hämärä on tullut omasta suusta.',
      note: {
        mistake: 'Lapsi uskoo, että silmät tottuvat ja sitten näkee, vaikka valoa ei olisi yhtään. Kiiltävä peili lasketaan lampuksi.',
        words: '”Jos vien tämän aivan pimeään, tuleeko siitä valoa?” Hämärästä: ”Näen, että siellä on jotain, mutta en näe väriä.”',
        watch: 'Kukaan ei mene pimeään pakolla, ja oviaukko jää auki sille, joka haluaa. Kynttilän sytyttää aikuinen. Aurinkoon ei katsota suoraan eikä lamppua osoiteta silmiin.',
      },
    },
    'K:flashlight-shadows': {
      title: 'Varjoteatteri taskulampulla',
      objective: 'Lapsi tekee varjon ja huomaa kokeilemalla, että se tulee lampusta poispäin ja kasvaa, kun esine viedään lähelle lamppua.',
      routine: 'Valkoinen lakana ja yksi lamppu riittävät. Aloita varjohipalla ulkona, jos aurinko näkyy: yritä astua kaverin varjon päälle. Sisällä pienryhmä saa yhden tehtävän: tee nallelle jättivarjo ja sitten hiirenkokoinen varjo. Mitä liikutitte? Lopuksi teatteri: pahvihahmot tikun nenässä kertovat lyhyen sadun.',
      note: {
        mistake: 'Varjo piirretään lampun puolelle tai sille annetaan silmät ja suu. Koko selitetään sillä, että lamppu on ”voimakas”.',
        words: '”Missä lamppu on? Missä varjo on?” Pyydä arvaus ääneen ennen jokaista siirtoa ja vasta sitten kokeilu.',
        watch: 'Kuuma lamppu ei käy: käytä lediä. Johdot teipataan lattiaan. Joku pelkää suuria varjoja, joten hän saa pitää lamppua ja päättää, miten isoja ne ovat.',
      },
    },
    'P:be-seen': {
      title: 'Näyn pimeässä: heijastin',
      objective: 'Lapsi kertoo, miksi heijastin näkyy autoon asti, ja osaa näyttää, mihin kohtaan takkia se kiinnitetään.',
      routine: 'Ajoita tuokio siihen viikkoon, kun kellot siirretään talviaikaan. Pimeässä käytävässä yksi lapsi kävelee mustassa takissa, toinen samanlaisessa takissa heijastin helmassa. Muut istuvat ”autossa” ja sytyttävät lampun: kumman näit ensin? Askarrelkaa heijastinkankaasta koriste reppuun. Käykää sitten naulakolla: onko jokaisessa takissa oikea heijastin, ja roikkuuko se vapaasti?',
      note: {
        mistake: '”Minä näen auton, siis auto näkee minut.” Heijastin on taskussa tai niin ylhäällä, ettei valo osu siihen.',
        words: '”Missä kuljettaja istuu? Mitä hän näkee?” Mittaa kohta polvesta: heijastin roikkuu vapaasti polven korkeudella.',
        watch: 'Itse tehty heijastin on koriste. Takkiin kiinnitetään lisäksi oikea, CE-merkitty heijastin, molemmille puolille, ja se vaihdetaan, kun se on naarmuinen. Pidä varastossa ylimääräisiä, niin kukaan ei jää ilman eikä asiasta tarvitse puhua muiden kuullen. Kotiin lähtee viesti, että heijastimet on nyt tarkistettu.',
      },
    },
    'K:see-through-or-not': {
      title: 'Näkyykö läpi? Lasi, kangas ja pahvi',
      objective: 'Lapsi arvaa, kokeilee ja kertoo, mistä aineesta näkee läpi, mistä vain valo tulee läpi ja mistä ei kumpikaan.',
      routine: 'Kerää laatikkoon talouspaperia, kelmua, voipaperia, huivi, pahvia ja muovitasku. Ripusta seinälle kuva kissasta. Yksi lapsi kerrallaan valitsee aineen, ryhmä äänestää peukalolla, ja sitten aine viedään kuvan eteen. Tehkää kolme pinoa. Rakentakaa majaan ikkuna: millaisen haluamme, jos sisään ei saa nähdä?',
      note: {
        mistake: 'Kaksi vastausta ei riitä voipaperille: joku sanoo kyllä, toinen ei, ja molemmat ovat osaksi oikeassa. Värillinen lasi tuntuu lapsesta läpinäkymättömältä.',
        words: '”Näetkö kissan, vai näetkö vain, että siellä on valoa?” Anna väliin sana: himmeä.',
        watch: 'Kelmu ja muovipussit eivät koskaan mene kasvojen eteen: aikuinen pitää niitä. Lasitavarat tutkitaan pöydän ääressä. Suuri arvaus, joka meni väärin, saa kiitoksen: siitä koe alkoi.',
      },
    },
    'K:sky-objects': {
      title: 'Aurinko, maapallo, kuu ja tähdet',
      objective: 'Lapsi tunnistaa vihjeistä auringon, maapallon, kuun ja tähdet ja etsii muiden kanssa vastauksen yhteen avaruuskysymykseen.',
      routine: 'Kerätkää ensin kysymyksiä: mitä haluaisitte tietää avaruudesta? Aikuinen kirjoittaa ne tähden muotoisille lapuille, ja ryhmä valitsee yhden. Etsikää vastaus tietokirjasta. Pallojono pihalla näyttää koot: rantapallo on aurinko, herne maapallo ja nuppineulan pää kuu. Viekää aurinko niin kauas kuin piha riittää.',
      note: {
        mistake: 'Tähdet ovat lapsen mielestä pieniä ja kuu valaisee itse. Moni kuvittelee, että maapallo on jossain muualla kuin me.',
        words: '”Millä me seisomme juuri nyt?” Tähdestä: ”Se on suuri, mutta hyvin kaukana. Miltä lentokone näyttää taivaalla?”',
        watch: 'Aurinkoon ei katsota edes aurinkolaseilla. Jos joku kysyy kuolemasta tai taivaasta, sano, että siitä ihmiset ajattelevat eri tavoin, ja palaa asiaan rauhassa. Nuppineula pysyy aikuisella.',
      },
    },
    'K:moon-watch': {
      title: 'Kuupäiväkirja: miltä kuu näyttää tänä iltana?',
      objective: 'Lapsi katselee kuuta kahtena tai useampana iltana, piirtää sen valoisan osan ja kertoo, mikä oli muuttunut.',
      routine: 'Katso almanakasta, milloin on uusikuu, ja aloita noin viisi päivää sen jälkeen: ohut sirppi jää syksyllä aivan taivaanrantaan. Esittele arkki piirissä ja harjoitelkaa: aikuinen näyttää foliopalloa lampun valossa, ja lapset piirtävät, mitä näkevät. Sitten arkki lähtee kotiin tai jää teille iltapäivän hämärään. Kahden viikon kuluttua kuut leikataan irti ja pannaan päivien mukaan nauhaan.',
      note: {
        mistake: 'Lapsi piirtää kuun sellaisena kuin kuvakirjoissa, sirppinä jossa on nenä, eikä katso taivaalle. Pilvinen ilta tuntuu epäonnistumiselta.',
        words: '”Piirrä, mitä näit, älä sitä, mitä odotit.” Pilvestä: ”Se on oikea havainto. Piirrä pilvi.”',
        watch: 'Tuokio kestää kaksi viikkoa: varaa sille paikka seinältä. Kaikki perheet eivät pääse iltaisin ulos, joten ryhmä katsoo kuuta myös yhdessä iltapäivällä, kun hämärtää. Nauhan kuville ei panna nimiä näkyviin.',
      },
    },
  },
};
