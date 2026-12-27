/**
 * The two moments without a sheet of the Finnish substitute lessons ympäristöoppi and yhteiskunta of 3. luokka (2026-12-27, batch
 * fi-units-world-3): the lesson opens with a riddle, a game or a talk of ten minutes, one for every week and none twice (nor as in 1. and 2.
 * luokka), and ends with a calm moment; the sheets of these two moments stay in the pack as spare ones (lisäarkit). Nothing here asks what a
 * family has, eats, earns or believes; nobody goes out or climbs, nobody has to speak or be touched. A stranger can hold it with what stands in
 * the classroom.
 * oral(grade, subject, week or time of year, key) → the text of `together`, or null.
 */
'use strict';
const OPEN = {
  science: {
    1: 'Kaksikymmentä kysymystä: Ajattele metsän eläintä tai kasvia. Luokka kysyy, sinä vastaat kyllä tai ei. Merkitse jokainen kysymys viivalla. Mikä kysymys karsi eniten vaihtoehtoja? Seuraavaksi oppilas ajattelee ja muut kysyvät.',
    2: 'Sanamuuri: Kirjoita taululle METSÄKÄVELY. Mitä sanoja löytyy sen kirjaimista? Kaksi minuuttia parin kanssa, sitten jokainen pari kertoo yhden. Mikä sana kuuluu metsään? Lopuksi keksitään sana, jota kukaan muu ei huomannut.',
    3: 'Latvasta juuriin: Kerro omenasta, joka putoaa. Kuka sen löytää? Madot, hiiri, homeet. Jokainen oppilas jatkaa yhdellä virkkeellä, kunnes omenasta on tullut multaa ja mullasta uusi puu. Montako virkettä tarvittiin?',
    4: 'Jäljen salaisuus: Piirrä taululle rivi tassunjälkiä, jotka välillä harvenevat ja lopuksi katoavat. Mitä eläimelle tapahtui? Juoksiko se, hyppäsikö, lensikö? Jokaisella on oikeus omaan selitykseen, kunhan sen perustelee kuvalla.',
    5: 'Kaksi totta, yksi tarua: ”Karhu munii. Hirvi osaa uida. Mäyrä nukkuu talvella.” Mikä ei pitänyt paikkaansa? Parit rakentavat eläimistä oman kolmikon ja testaavat sen toisella parilla. Paras kolmikko esitetään kaikille.',
    6: 'Kuka lähtee, kuka jää? Oppilaat ovat järven rannalla syksyllä. Kuiskaa neljälle eläimen nimi: kurki, siili, orava, sammakko. He esittävät ilman ääntä, mitä tekevät talvella, ja muut päättelevät eläimen siitä.',
    7: 'Peili ja viive: Parit seisovat vastakkain. Toinen liikkuu hitaasti, toinen matkii kuin peili. Vaihtakaa osia. Kokeilkaa sitten niin, että peili on kaksi sekuntia myöhässä. Mitkä nivelet joutuivat töihin?',
    8: 'Mikä ei kuulu joukkoon? Kirjoita taululle: polvi, kyynärpää, korva, nilkka. Korva ei ole nivel. Mutta voisiko jokin muu olla väärä jostakin toisesta syystä? Parit keksivät samanlaisen nelikon, johon löytyy ainakin kaksi vastausta.',
    9: 'Hiljainen viesti: Luokka asettuu jonoon niin, että kaikki katsovat eteenpäin. Viimeinen piirtää ilmaan kuvion edellä olevalle, joka kääntyy hetkeksi katsomaan. Viesti kulkee eteen. Mitä kuviolle tapahtui matkalla? Kokeilkaa hitaammin.',
    10: 'Neuvonantajat: Kerro, että avaruusolento tulee Suomeen lokakuussa eikä tunne sadetta, pimeää eikä liukasta tietä. Mitä kolmea asiaa sen pitää tietää ennen ulos lähtöä? Ryhmät valitsevat ja perustelevat. Näyttäkää yksi neuvo ilman sanoja.',
    11: 'Hyvä kysymys, parempi kysymys: Pane pöydälle kivi tai kynä. Jokainen miettii siitä kysymyksen, johon ei voi vastata kyllä tai ei. Kerätkää kahdeksan kysymystä. Mihin saisi vastauksen mittaamalla, mihin kysymällä asiantuntijalta?',
    12: 'Rohkaiseva luokka: Sano hankala tilanne kirjasta tai elokuvasta: ritari pelkää pimeää, robotti unohti nimensä. Mitä kaveri voisi sanoa? Luokka kerää taululle viisi lausetta, jotka auttavat. Lukekaa ne yhteen ääneen.',
    13: 'Taivaan sanasto: Kirjoita TÄHTIKUVIO pystyyn. Jokaiselle kirjaimelle etsitään sana, joka liittyy avaruuteen tai yöhön. T on Tellus, Ä voi olla äänettömyys. Jos sana ei löydy, saa keksiä uuden ja selittää, mitä se tarkoittaa.',
    14: 'Kello ja maapallo: Olkaa maapallo. Seisokaa ja kääntykää hitaasti itsenne ympäri. Kun ikkuna on edessä, on päivä, kun selkä on ikkunaan päin, on yö. Pysäytä käsimerkillä: mikä vuorokaudenaika sinulla on nyt? Kuka on eri ajassa kuin sinä?',
    15: 'Luokan ainetutkijat: Mitä kaikkea tässä huoneessa on, mikä ei ole kiinteää? Vesipullo, ilma, käsisaippua. Kahden minuutin jälkeen verrataan listoja. Entä jos huoneessa olisi sata astetta pakkasta? Mikä muuttuisi listalla?',
    16: 'Kuuma tuoli: Yksi istuu selin tauluun. Kirjoita sana, esimerkiksi höyry, räntä tai jääpuikko. Muut selittävät sen käyttämättä itse sanaa. Kun arvaus osuu, tuoliin istuu seuraava. Neljä sanaa riittää.',
    17: 'Lumipallo sanoista: Aloita: ”Talvella…” Oppilas lisää sanan, seuraava lisää toisen, kunnes virke on niin pitkä, ettei kukaan muista sitä. Aloittakaa uusi. Kuinka pitkä oli luokan ennätys, ja mikä auttoi muistamaan?',
    18: 'Valoa pimeään: Miettikää kaikki asiat, jotka antavat valoa: kuu heijastaa, kynttilä palaa, lamppu tarvitsee sähköä. Jakakaa ne taululla kahteen ryhmään: luonto ja ihminen. Mihin panisitte salaman? Entä kiiltomadon?',
    19: 'Uuden vuoden keksijät: Tarvitaan kone, joka auttaa aamulla. Pari saa kolme minuuttia aikaa suunnitella ja kaksi lausetta aikaa esitellä. Sähköä ei saa käyttää! Mistä kone saa voimansa? Luokka kysyy jokaiselta yhden kysymyksen.',
    20: 'Sähköttä: Eräänä iltana valot sammuvat koko kaupungista. Mikä lakkaa toimimasta heti, mikä vasta myöhemmin, mikä jatkaa niin kuin ennenkin? Kolme saraketta taululle. Kirjahylly on helppo, mutta mihin kuuluu vesihana?',
    21: 'Tasapainotaiturit: Nouskaa seisomaan yhdelle jalalle. Kumpi on helpompaa, katsoa yhteen pisteeseen vai liikkuvaan käteen? Kokeilkaa vielä kädet sivuilla ja kädet kiinni kyljissä. Miksi nuorallatanssijalla on pitkä keppi?',
    22: 'Arvioi ja tarkista: Montako kynän mittaa on pulpetin reuna? Montako askelta luokan pituus? Jokainen kirjoittaa ensin arvionsa. Sitten yksi mittaa. Kuka oli lähimpänä, ja miten hän päätteli?',
    23: 'Rakentajien sanaton haaste: Neljän ryhmä saa kaksi paperia ja kaksi minuuttia. Tehtävänä on nostaa pyyhekumi mahdollisimman korkealle pöydästä, eikä puhua saa. Mikä muoto kantoi? Kertokaa vasta lopuksi, mitä ajattelitte.',
    24: 'Ohjelmoi opettaja: Tavoitteena on talo, jonka sinä piirrät taululle. Luokka antaa ohjeita yksi kerrallaan, ja tottelet täsmälleen. ”Piirrä viiva.” Minne? Kuinka pitkä? Kun talo on valmis tai hassu, miettikää, mikä ohje toimi parhaiten.',
    25: 'Jos ja niin: Sano: ”Jos taputan, niin istutte. Jos napsautan, niin nousette.” Kokeilkaa. Lisää kolmas ohje, joka hämää. Oppilas laatii luokalle uuden ohjelman, jossa on kaksi sääntöä. Löytyikö ohjelmasta virhe?',
    26: 'Mistä sen näkee? Mistä tietää katsomatta mittariin, että ulkona on pakkasta, että tuulee tai että kohta sataa? Kerätkää merkkejä: savu, oksat, pilvet, linnut. Kuka luokasta osaisi ennustaa huomisen? Kirjoita arvaukset muistiin omalle opettajalle.',
    27: 'Kiven elämä: Kerro alku: ”Olen kivi. Makasin tuhat vuotta tunturilla, kunnes jää…” Oppilaat jatkavat vuorotellen. Kivi voi päätyä jokeen, muuriin, taskuun. Missä se on tänään? Entä sadan vuoden kuluttua?',
    28: 'Suomi sormilla: Piirtäkää kädellä pulpettiin Suomen ääriviiva muistista. Merkitkää nyrkillä, missä on Helsinki, ja sormella, missä on Lappi. Sano kolme muuta paikkaa. Lopuksi avataan kartta, jos sellainen on, ja katsotaan, kuka osui oikeaan.',
    29: 'Paikannimien takana: Mitä voisi päätellä nimistä Kivijärvi, Haapavesi, Hanko tai Sodankylä? Osa on helppoja, osa arvoituksia. Jokainen keksii paikkakunnan, jota ei ole, ja kaveri arvaa, millaista siellä on.',
    30: 'Missä olen? Kuvaile paikkaa vihje kerrallaan: ”Täällä on kuuma. Hiekkaa riittää. Vesi on kallista.” Luokka nostaa käden, kun uskoo tietävänsä. Kolme oppilasta kuvaa oman paikkansa. Kuinka vähällä joku tunnisti sen?',
    31: 'Tavaran viisi elämää: Valitse tyhjä purkki tai rikkinäinen sukka. Montako uutta käyttöä sille löytyy viidessä minuutissa? Ryhmät keräävät ideoita, ja jokainen ryhmä esittelee yhden. Mikä niistä kestäisi pisimpään?',
    32: 'Nousee vai laskee: Sano väite, esimerkiksi ”jos kaikki pyöräilisivät, autojen määrä…” Luokka näyttää kädellä suunnan ja jatkaa virkkeen. Keksikää viisi muuta. Missä väitteessä käsiä oli sekä ylhäällä että alhaalla?',
    33: 'Maapallon toivomuskaivo: Jokainen kirjoittaa lapulle yhden asian, jonka haluaisi säilyvän luonnossa. Laput kerätään ilman nimiä ja luetaan ääneen. Mitä toivottiin useimmin? Ripustakaa laput oman opettajan luvalla seinälle.',
    34: 'Ajattelen eteenpäin: Kerro liikenteestä kuin katselisitte elokuvaa ja sano välillä seis: ”Pallo vierii kadulle. Seis!” Mitä tapahtuu seuraavaksi? Luokka ennustaa. Keksikää kaksi muuta kohtausta, joissa ennakointi auttaa.',
    35: 'Reittiohje takaperin: Kirjoita taululle ohje: vasemmalle, suoraan, oikealle, perillä. Miten palataan samaa tietä? Luokka kääntää ohjeen. Kokeilkaa sen jälkeen pidemmällä, jossa on kuusi vaihetta. Kuka huomasi säännön?',
    36: 'Pinnan alla: Kaikki ovat järven eläimiä, ja huone on vettä. Hauki väijyy liikkumatta, särkiparvi kääntyy yhtä aikaa, simpukka ei kiirehdi. Vaihda eläintä, kun nostat käden. Kuka muutti liikettään eniten?',
    37: 'Kukkakimppu sanoista: Luetelkaa kasveja aakkosjärjestyksessä: apila, begonia, daalia. Vaikean kirjaimen saa ohittaa kolme kertaa. Mitkä kirjaimet jäivät ilman kasvia? Oppilas saa keksiä niille kuvitteellisen kukan nimen ja kuvailla sen.',
    38: 'Kesän tutkija: Mitä voisi tutkia ilman välineitä kesällä? Muurahaisten reittiä, pilviä, laiturin varjoa? Parit suunnittelevat yhden tutkimuksen: mitä katson, kuinka usein, miten merkitsen. Halukkaat esittelevät. Kenenkään ei tarvitse kertoa lomastaan.',
    early: 'Tutkijan viisi sanaa: Anna kaikille sama esine katsottavaksi kaukaa, vaikka avainnippu. Jokainen kirjoittaa siitä viisi sanaa. Verratkaa: mikä sana oli kaikilla, mikä vain yhdellä? Kuka huomasi jotakin, mitä muut eivät nähneet?',
    middle: 'Syyt esiin: Sano tapahtuma: ”Ikkuna on huurussa.” Mistä se voi johtua? Luokka etsii kolme syytä. Seuraavaksi: ”Lintulauta on tyhjä.” Mikä syy on todennäköisin? Oppilas keksii kolmannen tapahtuman.',
    late: 'Vihjeketju: Yksi menee hetkeksi oven viereen selin luokkaan. Muut valitsevat luonnosta ilmiön, vaikka sateenkaaren. Jokainen antaa vain yhden sanan vihjeeksi. Montako sanaa tarvittiin? Vaihtakaa arvaajaa kaksi kertaa.',
  },
  social: {
    1: 'Esine kertoo: Ota laukustasi tai luokasta jokin tavallinen tavara. Mitä siitä voi päätellä omistajasta, mitä ei? Luokka tekee kolme päätelmää, ja sinä kerrot, mitkä menivät oikein. Vaihtakaa esinettä. Mikä oli varmaa, mikä arvausta?',
    2: 'Ilman sanoja: Eletään aikaa ennen kirjoitusta. Kerro parille käsimerkeillä: näin hirven järven takana, tule mukaan. Pari sanoo, mitä ymmärsi. Vaihtakaa osia ja viestiä. Mikä asia oli lähes mahdotonta näyttää?',
    3: 'Viisi tavaraa saarelle: Ryhmä lähtee saarelle, jolla ei ole taloja eikä kauppaa. Mukaan saa viisi tavaraa luokasta. Kolme minuuttia aikaa sopia. Mistä oltiin heti samaa mieltä, mistä neuvoteltiin? Jokainen ryhmä puolustaa yhtä valintaansa.',
    4: 'Aikajana jaloilla: Lattialla kulkee näkymätön viiva: vasemmalla vanha, oikealla uusi. Jaa kuudelle oppilaalle lappu: tuli, pyörä, linna, juna, televisio, robotti. Luokka neuvoo heidät järjestykseen. Mistä kohdasta tuli kinaa?',
    5: 'Kivikauden uutiset: Olet uutistenlukija: ”Tänään rannalta löytyi paras kivi tähän asti!” Parit keksivät kivikauden leirille yhden otsikon, joka voisi olla totta. Lukekaa otsikot kuin radiossa. Mikä niistä paljasti, mitä silloin arvostettiin?',
    6: 'Samaa mieltä, eri mieltä: Väitä: ”Koulupäivän pitäisi alkaa kymmeneltä.” Samaa mieltä olevat siirtyvät ikkunan puolelle, muut oven puolelle. Kumpikin puoli kertoo kaksi syytä. Sen jälkeen saa vaihtaa paikkaa. Mikä syy sai jonkun liikkeelle?',
    7: 'Kehun rakentaja: Tavallinen kehu on ”hyvä”. Mikä olisi parempi? Ottakaa esimerkiksi piirros, laulu ja tornin rakentaminen. Luokka muuttaa kehun niin, että siitä kuulee, mikä onnistui. Kirjoita taululle kolme parasta.',
    8: 'Pulma laatikossa: Kaksi lasta löysi yhden sateenvarjon, ja molempien pitää mennä kotiin. Ulkona kaataa vettä. Montako ratkaisua löytyy, jos molemmat haluavat pysyä kuivina? Kerätkää niitä taululle, ja valitkaa reiluin.',
    9: 'Mitä kuulit? Lue ääneen jokin pätkä luokan kirjasta. Pari kertoo toisilleen kolme asiaa siitä. Kuulivatko molemmat samat? Lue pätkä uudelleen. Mitä huomasitte vasta toisella kerralla?',
    10: 'Toinen näkökulma: Kerro satu Punahilkasta suden suulla: ”Olin nälissäni, ja joku tallasi kukkiani.” Luokka jatkaa. Millaiselta Punahilkka nyt vaikuttaa? Ottakaa toinen tuttu satu ja kertokaa siitä kaksi virkettä toisen hahmon silmin.',
    11: 'Kolme sanaa sopimukseen: Kirjoita taululle kuka, mitä, milloin. Sano tilanne: luokka lainaa toiselta luokalta palloja. Jokaiseen kohtaan etsitään vastaus. Mitä jäi vielä sopimatta? Keksikää neljäs sana, joka puuttuu.',
    12: 'Kylä taululle: Piirrä taululle joki ja kolme taloa. Oppilas lisää sen, mitä kylässä tarvitaan seuraavaksi, ja sanoo syyn. Kaivo, silta, koulu? Kahdeksan lisäyksen jälkeen katsokaa: mikä puuttuu yhä? Kuka maksaisi sen?',
    13: 'Äänestyspulma: Kolme vaihtoehtoa saa 9, 8 ja 6 ääntä. Voittaja on selvä, mutta kuinka moni halusi jotakin muuta? Laskekaa. Miten äänestyksen voisi järjestää niin, että useampi olisi tyytyväinen? Kokeilkaa yhtä ideaa oikeasti.',
    14: 'Presidentin päivä: Kuvitelkaa, että olette presidentin avustajia. Päivään mahtuu neljä asiaa. Mitä hän tekee? Ryhmät laativat aikataulun, jossa on yksi puhe, yksi matka ja yksi yllätys. Verratkaa, mikä toistui kaikilla.',
    15: 'Salainen kirjain: Valitse kirjain, vaikka K. Mitä kaikkea kunnasta löytyy, joka alkaa sillä? Kirjasto, koulu, katu, kioski. Kaksi minuuttia parin kanssa. Pisteen saa sanasta, jota muilla ei ole. Toinen kierros uudella kirjaimella.',
    16: 'Lipun päivä: Suomen lippu nostetaan monena päivänä vuodessa. Mitä päiviä muistatte? Piirtäkää ilmaan sininen risti. Miettikää parin kanssa, millaisen lipun koulu voisi saada, ja kertokaa, mitä värit siinä tarkoittavat.',
    17: 'Kiitoskortti ilman nimeä: Kuka pitää huolta siitä, että joulukuussa tiet on aurattu ja kirjasto on auki? Luetelkaa ammatteja. Jokainen suunnittelee mielessään yhden lauseen, jonka haluaisi sanoa jollekin heistä. Kuusi lausetta ääneen.',
    18: 'Vanhat sanat: Kirjoita taululle rukki, kirnu, lyhty ja reki. Mitkä tunnette? Oppilaat arvaavat merkityksen ja piirtävät sen ilmaan. Mikä nykysana voisi olla outo sadan vuoden päästä? Kerätkää kolme ehdokasta.',
    19: 'Uusi vuosi, sama luokka: Mitä luokassa on hyvää juuri nyt? Jokainen miettii yhden asian, joka ei ole tavara. Kerro omasi ensin, vaikka vasta tulit: ”Täällä tervehdittiin minua.” Kahdeksan halukasta jatkaa. Kirjoita sanat aurinkona taululle.',
    20: 'Kuvittele rakennus: Sulkekaa silmät. Olette suuressa vanhassa rakennuksessa. Askeleet kaikuvat, valo tulee värillisestä lasista. Mitä muuta näette? Avatkaa silmät ja piirtäkää yksi yksityiskohta. Verratkaa kolmen oppilaan kuvaa.',
    21: 'Sana kiertää maailmaa: Kahvi, sauna, pizza, robotti. Mistä kielestä sana on lähtöisin? Sauna on meidän oma lahjamme maailmalle. Arvatkaa muut: turkki tai arabia, italia, tšekki. Mitä muita lainasanoja luokka tuntee?',
    22: 'Tapoja on monta: Miten voi tervehtiä? Kättely, kumarrus, vilkutus, nyökkäys, hei. Jokainen valitsee tänään omansa, ja luokka vastaa samalla tavalla. Kenenkään ei tarvitse kosketella toista. Mikä oli hiljaisin tervehdys?',
    23: 'Museoesine tulevaisuudesta: On vuosi 2125. Näytä tavallista pyyhekumia ja kerro museo-oppaana, mitä ennen vanhaan sillä tehtiin. Oppilaat ovat vieraita ja kysyvät hassuja kysymyksiä. Kolme oppilasta esittelee seuraavan esineen.',
    24: 'Yhteinen kuvio: Vedä taululle pystyviiva. Kun piirrät vasemmalle jotakin, oppilas piirtää oikealle saman peilikuvana. Rakentakaa vuorotellen koristeellinen kuvio. Missä luokan esineissä on samanlainen symmetria?',
    25: 'Tarve vai toive: Sano sana, ja luokka näyttää: nyrkki on tarve, avoin käsi on toive. Vesi, karkki, uni, koulu, polkupyörä. Kun kädet eivät ole samaa mieltä, pysähtykää. Miksi joku asia on vaikea?',
    26: 'Ystävällinen nurkka: Uusi oppilas tulee luokkaan maanantaina eikä osaa vielä suomea. Mitä kaikkea voi näyttää ilman sanoja? Suunnitelkaa ensimmäiset kymmenen minuuttia. Kaksi paria esittää ideansa. Mikä oli helpoin aloittaa?',
    27: 'Lause loppuun: Aloita: ”Reilu peli on sellainen, että…” Viisi oppilasta jatkaa. Sitten: ”Hyvä porukka tunnistetaan siitä, että…” Kirjoita taululle vain yksi sana jokaisesta vastauksesta. Mikä sana tuli kahdesti?',
    28: 'Rauhanneuvottelu: Kaksi keksittyä saarta haluaa saman kalastuspaikan. Puolet luokasta edustaa kumpaakin. Kumpikin puoli kertoo ensin, mihin se tarvitsee kalaa. Löytyykö ratkaisu, josta molemmat hyötyvät? Sinä kirjaat ehdotukset.',
    29: 'Mitä kartta ei kerro? Luettele asioita: koulun paikka, koulun tuoksu, tien pituus, tien melu. Näkyykö se kartalta? Luokka keksii kolme asiaa, jotka tietää vain se, joka on ollut paikalla. Kuka auttaisi kaukaa tulevaa löytämään ne?',
    30: 'Nimi kadulle: Koulun eteen rakennetaan uusi katu. Ehdottakaa nimeä niin, että siitä voi päätellä jotakin paikasta. Kuusi ehdotusta taululle, sitten äänestys. Mitä nimi kertoisi kävelijälle viidenkymmenen vuoden päästä?',
    31: 'Kuka asui tässä talossa? Piirrä taululle vanha talo, jossa on kolme ikkunaa. Jokaisesta ikkunasta näkyy huone vuodelta 1925. Mitä huoneissa tehdään? Kolme ryhmää, kolme ikkunaa. Kertokaa vuorotellen. Mitä ei voinut vielä olla?',
    32: 'Keksintö katoaa: Yhtenä aamuna maailmasta puuttuu vetoketju. Mitä siitä seuraa? Kerätkää viisi seurausta ja yksi ratkaisu. Kokeilkaa samaa toisella pienellä keksinnöllä, esimerkiksi teipillä. Kumpaa kaipasitte enemmän?',
    33: 'Haastattelu: Pari on toimittaja ja vanha puu koulun pihalla. Mitä puu on nähnyt sadassa vuodessa? Toimittaja kysyy kolme kysymystä, jotka alkavat eri sanoilla. Vaihtakaa osia. Yksi pari esittää haastattelun muille.',
    34: 'Muistinkätkijä: Katsokaa luokan taulua ja seiniä minuutti. Sulkekaa silmät. Kysy viisi kysymystä: Minkä värinen oli kello? Montako julistetta? Avatkaa silmät ja tarkistakaa. Miksi kaksi ihmistä muistaa saman huoneen eri tavalla?',
    35: 'Otsikon voima: Tapahtuma on tylsä: ”Kissa istui aidalla.” Kirjoittakaa siitä parin kanssa otsikko, joka saa pysähtymään, mutta pysyy totena. Mikä muuttuu, jos otsikko liioittelee? Lukekaa neljä otsikkoa ja päättäkää, mihin luotatte.',
    36: 'Tottako? Näytä peukkua: ylös, alas tai sivulle, jos pitää tarkistaa. ”Valas on nisäkäs. Kultakala muistaa vain kolme sekuntia. Etana on nopeampi kuin kilpikonna.” Miten kunkin voisi tarkistaa? Lisätkää yksi väite itse. Kultakala muistaa muuten pitkään.',
    37: 'Sadan euron luokka: Luokka saa sata euroa yhteiseen käyttöön. Kerätkää viisi ehdotusta ja arvioikaa hinnat yhdessä. Mitkä kaksi mahtuvat? Kenen etu unohtui? Omista rahoista ei puhuta, raha on kuviteltua.',
    38: 'Lukuvuoden sanapilvi: Mikä sana kuvaa tätä kouluvuotta? Jokainen miettii yhden ja kuiskaa sen parille. Halukkaat sanovat ääneen, ja sinä kirjoitat sanan sitä isommaksi, mitä useammin se tulee. Jättäkää pilvi oman opettajan nähtäväksi.',
    early: 'Haastattelen sijaista: Oppilaat saavat kysyä sinulta viisi kysymystä koulusta silloin, kun olit yhdeksänvuotias. Sen jälkeen he arvaavat, mitä samaa ja mitä eri oli. Kirjoita taululle kaksi listaa. Ne ovat pieni lähde menneestä.',
    middle: 'Yksi, kaksi, neljä: Mitkä kolme asiaa saavat luokan toimimaan hyvin? Kirjoita ensin itse, vertaa parin kanssa, sitten neljän ryhmässä. Montako eri asiaa jäi jäljelle? Kirjoita ne taululle.',
    late: 'Taulun arvoitus: Piirrä viiva jokaiselle kirjaimelle sanasta KOTISEUTU. Luokka ehdottaa kirjaimia ja saa arvata sanan kahdesti. Väärästä kirjaimesta piirtyy taululle talon osa. Oppilas valitsee seuraavan sanan ja johtaa peliä.',
  },
};
// [from this week on, text]: calm moments, used again only when all others have had their turn
const CLOSE = {
  science: [
    [1, 'Sormenpäät: Painakaa sormenpäät yhteen, lujasti viisi sekuntia, ja päästäkää irti. Toistakaa kolme kertaa ja hengittäkää samaan tahtiin. Kerätkää pöydät lopuksi hiljaisuudessa.'],
    [1, 'Opin tänään: Jokainen kirjoittaa paperin kulmaan yhden sanan, joka jäi mieleen. Sana luetaan parille, joka arvaa, mihin se liittyi. Kaksi yllättävintä sanaa kuullaan ääneen.'],
    [2, 'Hiljainen aakkosjono: Joku kuiskaa A. Seuraava kuiskaa kasvin tai eläimen, joka alkaa sillä. Jatketaan aakkosissa niin pitkälle kuin ehditään, mutta vain kuiskaten. Mihin kirjaimeen pääsitte?'],
    [3, 'Pilvet kulkevat: Nojatkaa taaksepäin ja katsokaa kattoa kuin se olisi taivas. Kerro hitaasti, millaisia pilviä menee ohi. Puolen minuutin hiljaisuus. Mitä muotoa sinun pilvesi oli?'],
    [4, 'Yhden hengityksen siivous: Kun hengitätte sisään, nouskaa. Kun hengitätte ulos, pankaa yksi tavara paikalleen. Jatkakaa samaan rytmiin, kunnes pöydät ovat tyhjät. Kukaan ei pidä kiirettä.'],
    [5, 'Kaksi tähteä ja toive: Mieti, missä onnistuit kaksi kertaa tänään, ja yksi asia, jota haluat harjoitella lisää. Näitä ei tarvitse sanoa ääneen. Kuka haluaa, voi kertoa toisen tähtensä.'],
    [8, 'Tauon venytys: Kurottakaa vuorotellen kumpaankin kattonurkkaan, pyöräyttäkää hartiat ja katsokaa hitaasti olan yli. Ravistelkaa kädet pehmeiksi. Lopuksi kaikki istuvat yhtä hiljaa kuin lumi sataa.'],
    [10, 'Kysymys taskuun: Mikä asia tästä tunnista jäi auki? Kirjoittakaa se lapulle ja pankaa se vihkon väliin. Sen voi kysyä omalta opettajalta tai etsiä kirjastosta.'],
    [13, 'Lasken alas: Laske kymmenestä nollaan hidastaen. Jokaisella luvulla luokka tekee kaiken hieman hiljempaa: puhuu, liikkuu, hengittää. Nollassa kuullaan vain huoneen omat äänet. Mikä ääni se oli?'],
    [16, 'Paras kohta: Selatkaa tämän tunnin paperit läpi ja piirtäkää pieni tähti siihen kohtaan, josta olette ylpeitä. Näyttäkää tähti vieruskaverille. Hän sanoo, mitä huomasi.'],
    [24, 'Hitain kädennosto: Kuka nostaa kätensä niin hitaasti, ettei liikettä näe? Matkaan lähdetään yhtä aikaa, ja perillä ollaan vasta minuutin kuluttua. Laskekaa kädet samaan tahtiin.'],
  ],
  social: [
    [1, 'Kolmen sanan tunti: Miten kuvaisit tätä tuntia kolmella sanalla? Miettikää hiljaa, kertokaa sitten parille. Viisi halukasta kertoo omansa kaikille, ja sinä sanot lopuksi omasi.'],
    [1, 'Järjestys palaa: Katsokaa luokkaa oven kohdalta: mikä kaipaa apua? Jokainen valitsee yhden asian ja hoitaa sen itse, ilman että kukaan käskee. Kun olette istuutuneet, ihailkaa tulosta hetki.'],
    [2, 'Naapurin apu: Kerro jotakin, missä vieruskaverisi auttoi tai onnistui tänään. Jos et keksi, kiitä häntä seurasta. Kolme paria saa sanoa kiitoksensa ääneen, muut nyökkäävät toisilleen.'],
    [3, 'Rytmi vaimenee: Taputa helppo rytmi, ja luokka vastaa. Toista se hiljempaa, sitten kahdella sormella, sitten vain päätä nyökäten. Kuka kuuli viimeisen kierroksen, jota ei kuulunut?'],
    [4, 'Mitä kertoisit tästä illalla? Jokainen valitsee tunnilta yhden asian, joka oli uusi tai hauska, ja harjoittelee sen kertomista parille yhdellä virkkeellä. Muutama virke kuullaan yhdessä.'],
    [5, 'Kirjan sivu: Ota luokan hyllystä kirja, avaa se satunnaisesta kohdasta ja lue puoli sivua rauhallisesti. Oppilaat laskevat päänsä käsien päälle. Mitä mahtoi tapahtua ennen tätä sivua?'],
    [7, 'Terveiset opettajalle: Mitä oman opettajan pitäisi tietää tästä päivästä? Kerätkää kaksi hyvää uutista ja yksi asia, joka jäi kesken. Kirjoita ne muistiin niin kuin luokka sanelee.'],
    [9, 'Yhtä aikaa: Yrittäkää nousta seisomaan kaikki samalla hetkellä ilman sovittua merkkiä. Katsokaa toisianne ja odottakaa. Onnistuuko se kolmannella kerralla? Istuutukaa sitten yhtä hiljaa.'],
    [12, 'Lämmin valo: Kuvitelkaa, että jokaisella on kämmenellä pieni lyhty. Siirtäkää valo kädestä toiseen, nostakaa se silmien korkeudelle ja puhaltakaa se lopuksi hitaasti sammuksiin.'],
    [15, 'Viimeinen sana: Yksi sanoo sanan, joka kuuluu tähän tuntiin. Seuraava sanoo toisen. Kun kahteen hengenvetoon ei kuulu mitään, tunti on valmis. Kuka sanoi viimeisen sanan?'],
    [22, 'Tuuma kerrallaan: Pakatkaa penaali niin hitaasti kuin se olisi täynnä lasia. Yhtään ääntä ei saa kuulua. Kun kaikki ovat valmiita, napsauttakaa penaalit kiinni samalla hetkellä.'],
  ],
};
// the text that rested longest, a new one first; so no closing comes back within a few weeks
const plan = (list) => { const last = list.map(() => -99), at = {};
  const take = (w) => { let b = -1; list.forEach(([from], i) => { if (from <= w && (b < 0 || last[i] < last[b])) b = i; }); return b; };
  for (let w = 1; w <= 38; w++) { const i = take(w); last[i] = w; at[w] = list[i][1]; }
  for (const [p, w] of [['early', 5], ['middle', 18], ['late', 34]]) at[p] = at[w];
  return at; };
const PLAN = { science: plan(CLOSE.science), social: plan(CLOSE.social) };
module.exports = (grade, subject, at, key) => (grade !== '3' || !OPEN[subject] ? null : key === 'morning' ? OPEN[subject][at] || null : key === 'closing' ? PLAN[subject][at] || null : null);
module.exports.OPEN = OPEN; module.exports.CLOSE = CLOSE;
