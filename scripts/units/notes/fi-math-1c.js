'use strict';
/**
 * Opettajan muistiinpanot, matematiikka 1. luokka, jaksot 9–12: kello ja kalenteri, luvut 0–100, mittaaminen ja raha,
 * ohjelmoinnin alkeet (Daily Teaching System, 2026-12-25). Ks. fi-math-1a.js.
 */
module.exports = {
  loc: 'fi',
  points: {
    // ---------- Kello ja kalenteri ----------
    '1:days-months-seasons': {
      title: 'Viikonpäivät: eilen, tänään, huomenna',
      objective: 'Oppilas luettelee viikonpäivät järjestyksessä, kertoo edellisen ja seuraavan päivän ja lukee lyhenteet ma–su.',
      routine: 'Kiinnitä viikonpäivien nimilaput taululle sekaisin, ja luokka järjestää ne. Laput jäävät taululle koko tunniksi kirjoittamisen avuksi. Seitsemän oppilasta ottaa päivän ja asettuu piiriin: sunnuntain vieressä seisoo taas maanantai. Kysy: ”Tänään on torstai. Mikä päivä oli eilen?” Kysytty päivä kyykistyy, seuraava hyppää.',
      note: {
        mistake: 'Oppilas osaa päivät luettelona maanantaista alkaen, mutta ei osaa aloittaa keskeltä eikä kulkea taaksepäin. Lyhenteissä ti ja to vaihtuvat. Viikonpäivä kirjoitetaan suomessa pienellä alkukirjaimella, mutta moni aloittaa sen isolla.',
        words: 'Ankkuroi oikeaan päivään: ”Mikä päivä tänään on? Mitä teimme eilen, ja mikä päivä silloin oli?” Lyhenteistä: ”Vertaa toista kirjainta: tiistai, torstai.”',
        watch: 'Joka aamu yksi oppilas kertoo eilisen, tämän päivän ja huomisen. Viikossa kuulet näin viittä oppilasta ilman erillistä tehtävää. Kysy myös maanantaina, sillä silloin eilinen on edellistä viikkoa.',
      },
    },
    '1:days-months-seasons#vuoden-kuukaudet': {
      title: 'Vuoden kuukaudet',
      objective: 'Oppilas luettelee kuukaudet järjestyksessä ja kertoo, mikä kuukausi on edellinen ja mikä seuraava.',
      routine: 'Tehkää lattialle vuosiympyrä: kaksitoista korttia ja ympärille neljä vuodenaikaa. Jokainen seisoo syntymäkuukautensa kohdalla. Kuljetaan ympyrä yhdessä läpi ja sanotaan kuukaudet ääneen. Seuraavalla tunnilla yksi kortti käännetään nurin, ja luokka päättelee naapureista, mikä kuukausi puuttuu. Kortit jäävät esille kirjoittamisen ajaksi.',
      note: {
        mistake: 'Joulukuun jälkeen luettelo loppuu: tammikuu ei tunnu sen seuraavalta kuukaudelta. Kesäkuu, heinäkuu ja elokuu menevät ristiin, koska silloin ollaan enimmäkseen lomalla.',
        words: 'Kytke kuukausi johonkin: ”Milloin koulu alkoi? Milloin on hiihtoloma?” Vuoden vaihtumisesta: ”Ympyrässä joulukuun vieressä seisoo tammikuu.”',
        watch: 'Kun oppilas numeroi kuukausia, aloittaako hän joka kerta tammikuusta? Se on tässä vaiheessa hyvä keino. Pyydä kuitenkin kertomaan maaliskuun naapurit ilman luetteloa.',
      },
    },
    '1:time-read': {
      title: 'Tasatunnit kellotaulusta',
      objective: 'Oppilas lukee kellotaulusta tasatunnin ja yhdistää sen digitaaliseen aikaan.',
      routine: 'Tehkää kello lattialle: kaksitoista lukua ympyrässä, keskellä lyhyt ja pitkä köysi. Kun pitkä viisari osoittaa kahtatoista, on tasatunti. Oppilas siirtää lyhyen viisarin, ja muut sanovat yhteen ääneen: ”Kello on neljä.” Katsokaa jokaisella tasatunnilla koulupäivän aikana luokan kelloa ja kirjoittakaa, mitä silloin tehtiin.',
      note: {
        mistake: 'Viisarit vaihtuvat: kello kolme luetaan ”kello kaksitoista”, koska pitkä viisari osoittaa sinne. Jotkut lukevat kummankin luvun: ”kaksitoista kolme”.',
        words: 'Anna järjestys: ”Katso ensin lyhyttä viisaria. Se kertoo tunnin. Osoittaako pitkä viisari suoraan ylös? Silloin on tasan.”',
        watch: 'Arkilla aika on kirjoitettu pisteellä, 7.00, niin kuin suomeksi kirjoitetaan. Herätyskellossa samassa kohdassa on kaksoispiste. Näytä molemmat, niin oppilas tietää, että aika on sama, ja kirjoittaa vihkoonsa pisteen.',
      },
    },
    '1:time-read#puolitunnit-puoli-kolme-on-2-30': {
      title: 'Puolitunnit: puoli kolme on 2.30',
      objective: 'Oppilas lukee puolitunnin kellotaulusta ja tietää, että puoli kolme tarkoittaa puolta tuntia ennen kolmea.',
      routine: 'Siirrä opetuskellon viisareita hitaasti kahdesta kolmeen. Pysähdy, kun pitkä viisari on kuutosen kohdalla: missä lyhyt viisari on? Kolmas tunti on puolivälissä, siis puoli kolme. Parit asettavat omista kelloistaan ajat puoli viisi ja puoli kahdeksan. Toisella tunnilla etsitään lukujärjestyksestä tapahtumia, jotka alkavat puolelta.',
      note: {
        mistake: 'Digitaalinen 2.30 luetaan ”puoli kaksi”, koska alussa näkyy kaksi. Kellotaulussa lyhyt viisari on lukujen välissä, ja oppilas valitsee pienemmän.',
        words: 'Sano: ”Lyhyt viisari on matkalla. Mihin lukuun se on menossa?” Sitten: ”Kolmesta on kulunut puolet. Kello on puoli kolme.”',
        watch: 'Pyydä jokaiselta sama aika kolmella tavalla: viisareilla, 2.30 ja puoli kolme. Kuka epäröi digitaalisessa ajassa? Hyvä arjen kysymys: ”Koulu alkaa puoli yhdeksältä. Mitä herätyskello silloin näyttää?”',
      },
    },
    '1:time-set-hands': {
      title: 'Piirrä kellon viisarit',
      objective: 'Oppilas piirtää kellotauluun viisarit tasa- ja puolitunnille: lyhyen tunnille ja pitkän minuuteille.',
      routine: 'Oppilaat näyttävät aikoja käsillään: toinen käsi on koukussa, toinen suorana. ”Näytä kello yhdeksän!” Peilikuvan välttämiseksi seiso itse selkä luokkaan päin. Sen jälkeen askarrellaan pahvilautasesta kello, johon viisarit kiinnitetään haaraniitillä. Toisella tunnilla pari sanoo ajan, ja toinen asettaa viisarit ennen kuin piirtää ne arkille.',
      note: {
        mistake: 'Molemmista viisareista tulee yhtä pitkät, eikä valmiista kellosta voi enää sanoa, onko se kolme vai vartti yli kaksitoista. Puolitunnilla lyhyt viisari piirretään suoraan luvun kohdalle eikä lukujen väliin.',
        words: 'Neuvo järjestys: ”Piirrä ensin pitkä viisari. Tasatunnilla se menee ylös, puolelta alas.” Sitten: ”Onko lyhyt viisari ehtinyt jo perille vai onko se vasta puolimatkassa?”',
        watch: 'Vaihtakaa paperit parin kanssa ja lukekaa toisen piirtämät kellot. Jos pari lukee ajan väärin, piirtäjä näkee itse, mitä viisarista puuttuu.',
      },
    },
    '1:time-read#kellonajat-sanoina': {
      title: 'Kellonajat sanoina',
      objective: 'Oppilas lukee sanoilla kirjoitetun kellonajan ja yhdistää sen kellotauluun.',
      routine: 'Kirjoita lapuille aikoja sanoin: kello yhdeksän, puoli yksitoista, kello neljä. Puolet luokasta saa laput, puolet kellotaulun. Oppilaat etsivät parinsa lukemalla lapun ääneen. Kun pari on löytynyt, he keksivät, mitä siihen aikaan tehdään, ja esittävät sen äänettömästi muille.',
      note: {
        mistake: 'Sana puoli jää lukematta, ja oppilas yhdistää ajan puoli kymmenen kelloon, joka on tasan kymmenen. Joku etsii taulusta luvun kymmenen ja valitsee sen, vaikka viisari on vasta matkalla.',
        words: 'Pyydä vastakysymystä: ”Onko kello jo kymmenen vai vasta tulossa siihen?” Haastavammalla arkilla on myös ”vartti yli”: ”Vartti on neljäsosa tunnista. Pitkä viisari on kolmosen kohdalla.”',
        watch: 'Lue ajat ääneen niille, joille pitkät sanat ovat vielä työläitä. Jos oppilas osaa ajan kuultuna, kellon lukeminen on kunnossa ja harjoiteltavaa on lukemisessa.',
      },
    },
    // ---------- Luvut 0–100 ----------
    'K:count-forward-missing': {
      title: 'Jatka lukujonoa 100:aan',
      objective: 'Oppilas jatkaa lukujonoa mistä tahansa luvusta ja ylittää täyden kymmenen oikein.',
      routine: 'Istukaa piiriin ja laskekaa niin, että jokainen sanoo yhden luvun. Aloita luvusta 26. Aina kun tulee täysi kymmenen, sanoja nousee seisomaan. Seuraavalla kierroksella aloitetaan luvusta 57, ja sen jälkeen takaperin luvusta 32. Kun joku epäröi, naapuri saa kuiskata.',
      note: {
        mistake: 'Kymmenen vaihtuessa jono katkeaa: 38, 39, ”kolmekymmentäkymmenen”. Tai oppilas hyppää väärään kymmeneen: 49:n jälkeen tulee 60. Edellinen luku on vaikeampi kuin seuraava.',
        words: 'Kiinnitä huomio kymmeniin: ”Nyt ollaan neljänkymmenen luvuissa. Mikä kymmenen tulee seuraavaksi?” Edellisestä luvusta: ”Sano kolme lukua ja pysähdy tähän.”',
        watch: 'Merkitse, missä kohdassa oppilas takertelee: lähes aina se on yhdeksään päättyvän luvun jälkeen. Kysy pelkkiä vaihtokohtia: 29, 59 ja 89. Sadan jälkeen ei tarvitse vielä jatkaa.',
      },
    },
    '1:hundreds-chart': {
      title: 'Satataulu',
      objective: 'Oppilas löytää satataulusta puuttuvan luvun rivin ja sarakkeen avulla.',
      routine: 'Jaa luvut 1–100 lapuilla, muutama jokaiselle, ja rakentakaa satataulu seinälle. Kun yksi lappu on paikallaan, sen naapurit tietävät omansa. Toisella tunnilla kymmenen lappua käännetään piiloon. Oppilas osoittaa tyhjää kohtaa, sanoo luvun ja kertoo, mistä sen tiesi: sivulla olevasta vai yläpuolella olevasta.',
      note: {
        mistake: 'Puuttuva luku lasketaan aina rivin alusta alkaen. Alaspäin mentäessä lisätään yksi eikä kymmentä: 34:n alle kirjoitetaan 35. Luvun numerot kääntyvät, ja 43 on 34.',
        words: 'Kysy kahta suuntaa: ”Mikä muuttuu, kun menet askeleen oikealle? Mikä muuttuu, kun menet askeleen alas?”',
        watch: 'Montako keinoa oppilas käyttää? Hän on oivaltanut taulun, kun hän katsoo ensin saraketta ja sanoo: ”Tässä kaikki loppuvat neloseen.”',
      },
    },
    '1:tens-and-ones#taydet-kymmenet-10-90': {
      title: 'Täydet kymmenet 10–90',
      objective: 'Oppilas laskee kymmenen nippuja ja kirjoittaa täydet kymmenet: viisi kymmentä on viisikymmentä.',
      routine: 'Ryhmä saa purkillisen papuja ja muffinivuokia. Ensin arvataan, montako papua on. Sitten vuokiin lasketaan kymmenen papua kuhunkin ja täydet vuoat luetaan: kymmenen, kaksikymmentä, kolmekymmentä. Yli jääneet pavut pannaan sivuun. Mikä ryhmä arvasi lähimmäksi oikeaa määrää?',
      note: {
        mistake: 'Kuusi kymppisauvaa luetaan kuudeksi, koska oppilas laskee sauvat eikä sitä, mitä niissä on. Toinen laskee ykköset yksitellen kuuteenkymmeneen ja sekoaa matkalla.',
        words: 'Sanokaa kaksi lausetta peräkkäin: ”Neljä kymmentä. Neljäkymmentä.” Kysy: ”Montako sauvaa? Montako palaa niissä on yhteensä?”',
        watch: 'Laskeeko oppilas kymmenittäin myös silloin, kun sauvat ovat sekaisin pöydällä? Lisää sauva ja kysy uusi luku: aloittaako hän alusta vai jatkaako siitä, mihin jäätiin?',
      },
    },
    '1:tens-and-ones#kymmenet-ja-ykkoset': {
      title: 'Kymmenet ja ykköset',
      objective: 'Oppilas rakentaa ja lukee kaksinumeroisen luvun kymmeninä ja ykkösinä.',
      routine: 'Piirtäkää paperille kaksi saraketta: kymmenet ja ykköset. Opettaja sanoo luvun 34, ja parit rakentavat sen kymppisauvoista ja ykköspaloista. Vaihtakaa sitten numerot: miltä näyttää 43? Toisella tunnilla pari heittää kahta noppaa, valitsee kumpi noppa on kymmenet, ja rakentaa mahdollisimman suuren luvun.',
      note: {
        mistake: 'Numerot vaihtavat paikkaa: kolme kymmentä ja seitsemän kirjoitetaan 73. Luku, jossa on vain yksi ykkönen, kuten 41, kirjoitetaan joskus 4.',
        words: 'Kysy numerosta: ”Mitä nelonen tarkoittaa tässä luvussa? Neljää palaa vai neljää sauvaa?” Suomen kieli auttaa: ”Neljä-kymmentä-yksi: sana kertoo jo sauvat.”',
        watch: 'Pyydä rakentamaan 52 ja 25 vierekkäin ja kertomaan, kumpi on suurempi ja miksi. Perustelu, jossa mainitaan kymmenet, riittää.',
      },
    },
    '1:skip-counting': {
      title: 'Laske kymmenittäin ja kaksittain',
      objective: 'Oppilas jatkaa lukujonoa, joka kasvaa kymmenellä tai kahdella, ja huomaa, mikä luvussa muuttuu.',
      routine: 'Laskekaa luokan kengät kaksittain ja sormet kymmenittäin niin, että jokainen näyttää vuorollaan omansa. Montako oppilasta tarvitaan sataan sormeen? Sitten sama rytmi luvusta 4 alkaen: 4, 14, 24. Kirjoita luvut allekkain taululle, ja oppilaat kertovat, mikä pysyy samana.',
      note: {
        mistake: 'Kymmenittäin laskiessa jono toimii vain täysistä kymmenistä: 7:n jälkeen tulee 10 eikä 17. Kaksittain laskiessa oppilas lisää yhden, kun hän ylittää kymmenen: 8, 10, 11.',
        words: 'Aseta luvut allekkain ja kysy: ”Mikä numero vaihtuu? Mikä pysyy?” Kaksittain: ”Kuiskaa väliin jäävä luku, sano seuraava ääneen.”',
        watch: 'Tarkistaako oppilas puuttuvan luvun molemmista naapureista? Haastavammalla arkilla kaksittain lasketaan myös parittomia lukuja, ja siellä ulkoa opittu 2, 4, 6 ei enää riitä.',
      },
    },
    '1:compare-order-two-digit#vertaa-ja-jarjesta-lukuja': {
      title: 'Vertaa ja järjestä lukuja 0–100',
      objective: 'Oppilas vertaa kaksinumeroisia lukuja kymmenten ja ykkösten avulla ja järjestää kolme lukua pienimmästä suurimpaan.',
      routine: 'Kolme oppilasta nostaa pussista luvun ja asettuu sanomatta mitään järjestykseen, pienin ikkunan puolelle. Luokka tarkistaa ja sanoo perustelun. Pelatkaa sitten parin kanssa lukujen sotaa korteilla: kumpikin kääntää kaksi numerokorttia ja päättää, kumpi numero tulee kymmeniksi. Suurempi luku saa kortit.',
      note: {
        mistake: 'Lukuja verrataan suurimman numeron mukaan: 39 on oppilaan mielestä suurempi kuin 52, koska siinä on yhdeksän. Järjestystehtävässä ykkönen merkitään suurimmalle luvulle.',
        words: 'Anna järjestys: ”Katso ensin kymmenet. Jos ne ovat yhtä suuret, katso vasta sitten ykköset.” Näytä sauvoilla: ”Kummassa on enemmän kymmeniä?”',
        watch: 'Kysy perustelu parista 47 ja 41. Se, joka sanoo ”kymmeniä on yhtä monta, joten katsoin ykkösiä”, on ymmärtänyt paikan merkityksen.',
      },
    },
    // ---------- Mittaaminen, eurot ja sentit ----------
    '1:measure-length-units': {
      title: 'Mittaa ilman rakoja ja päällekkäisyyksiä',
      objective: 'Oppilas mittaa pituuden samankokoisilla yksiköillä ilman rakoja ja päällekkäisyyksiä ja kertoo tuloksen.',
      routine: 'Parit mittaavat pulpetin pituuden klemmareilla. Osalle on annettu isoja, osalle pieniä klemmareita, mutta siitä ei kerrota. Miksi tulokset ovat erilaiset, vaikka pulpetit ovat samanlaiset? Näytä lopuksi väärä mittaus, jossa klemmarien väliin jää rakoja, ja pyydä luokkaa neuvomaan sinua.',
      note: {
        mistake: 'Klemmarit asetetaan harvaan tai limittäin, ja mittaaminen aloitetaan esineen keskeltä. Oppilas hyväksyy arkilla väärän mittauksen, koska klemmareita on koko nauhan alla, eikä huomaa rakoa tai päällekkäin menevää kohtaa. Arkilla klemmari on nimeltään paperiliitin.',
        words: 'Kysy mittaajalta: ”Mistä mittaaminen alkaa? Koskettavatko klemmarit toisiaan?” Tuloksesta: ”Seitsemän mitä?”',
        watch: 'Osaako oppilas nimetä, mikä mittauksessa meni vikaan: rako, päällekkäin vai väärä alku? Pelkkä sana väärin ei vielä auta häntä mittaamaan itse paremmin.',
      },
    },
    '1:measure-length-units#senttimetri-mittaa-ja-piirra-viivaimella': {
      title: 'Senttimetri: mittaa ja piirrä viivaimella',
      objective: 'Oppilas mittaa janan viivaimella nollasta alkaen ja piirtää annetun pituisen janan.',
      routine: 'Tutkikaa viivainta: missä on nolla? Onko se aivan reunassa? Etsitään omasta kädestä kohta, joka on noin senttimetrin levyinen, usein pikkusormen kynsi. Parit arvioivat ensin kynän, kumin ja liimapuikon pituuden ja mittaavat sitten. Toisella tunnilla piirretään janoja: pari sanoo pituuden, toinen piirtää, ja sitten vaihdetaan.',
      note: {
        mistake: 'Mittaaminen aloitetaan viivaimen reunasta tai ykkösestä, ja tulos heittää sentin. Janaa piirtäessä viivain liukuu, koska sitä pidetään kiinni vain toisesta päästä.',
        words: 'Muistuta: ”Etsi nolla. Aseta nolla janan alkuun.” Piirtämisestä: ”Paina viivainta keskeltä ja vedä kynä nollasta seitsemään yhdellä vedolla.”',
        watch: 'Tulosta arkki 100 prosentin koossa, muuten mitat eivät täsmää. Haastavammalla arkilla mitattava ei ala nollasta: laskeeko oppilas välit vai lukeeko hän vain viimeisen luvun?',
      },
    },
    '1:metre-and-centimetre': {
      title: 'Metri ja senttimetri',
      objective: 'Oppilas valitsee mittaan sopivan yksikön, arvioi pituuden ja tarkistaa sen metrimitalla.',
      routine: 'Leikatkaa jokaiselle parille metrin pituinen naru. Etsikää luokasta kaksi asiaa, jotka ovat pidempiä kuin naru, ja kaksi lyhyempää. Mitatkaa sitten oma syli: onko se yli vai alle metrin? Tulokset kirjoitetaan taululle, ja jokaisesta sanotaan ääneen myös yksikkö.',
      note: {
        mistake: 'Luku tuntuu tärkeämmältä kuin yksikkö: oven leveydeksi kelpaa 90 metriä. Arviot muutetaan mittauksen jälkeen oikeiksi, jotta ne näyttäisivät paremmilta.',
        words: 'Kysy järkevyyttä: ”Jos ovi olisi yhdeksänkymmentä metriä leveä, mahtuisiko se tähän kouluun?” Arviosta: ”Arvio saa olla eri kuin mitta. Jätä se näkyviin.”',
        watch: 'Vertaa ensimmäistä ja viimeistä arviota: tuleeko oppilas lähemmäksi, kun hän on mitannut muutaman kerran? Se on tunnin varsinainen tulos. Metri on sata senttimetriä: pyydä näyttämään molemmat käsillä.',
      },
    },
    '1:compare-weights': {
      title: 'Painavampi vai kevyempi?',
      objective: 'Oppilas päättelee vaa’an asennosta, kumpi esine on painavampi, ja järjestää kolme esinettä painon mukaan.',
      routine: 'Rakenna vaaka vaatehenkarista ja kahdesta muovipussista. Oppilas ottaa ensin esineet käsiinsä ja sanoo, kumpi on painavampi. Sitten vaaka ratkaisee. Valitse mukaan iso mutta kevyt pehmolelu ja pieni mutta painava kivi. Lopuksi ryhmä järjestää kolme esinettä punnitsemalla ne pareittain.',
      note: {
        mistake: 'Isompi esine arvataan aina painavammaksi. Vaa’an kuvassa ylhäällä oleva puoli tulkitaan painavaksi, koska se on ”enemmän” eli korkeammalla.',
        words: 'Anna oppilaan tuntea se: ”Kumpi käsi painuu alas?” Kuvasta: ”Painava painaa oman puolensa alas. Kumpi puoli on alhaalla?”',
        watch: 'Kolmen esineen päättely on vaativa: jos kivi on painavampi kuin omena ja omena painavampi kuin sulka, tarvitaanko kolmatta punnitusta? Anna oppilaan punnita se, jos hän epäilee.',
      },
    },
    '1:coins': {
      title: 'Senttikolikot 5, 10, 20 ja 50',
      objective: 'Oppilas tunnistaa senttikolikot ja laskee niiden yhteisarvon aloittaen suurimmasta kolikosta.',
      routine: 'Jaa pareille leikkirahaa tai oikeita kolikoita. Tutkikaa lukua kolikon pinnassa: mikä on arvokkain, mikä pienin kooltaan? Pari järjestää kolikot arvon mukaan ja laskee 20 + 10 + 5. Sitten yksi oppilas kokoaa kukkaron, toinen laskee sen. Sama summa pitää saada vielä toisillakin kolikoilla.',
      note: {
        mistake: 'Kolikot lasketaan kappaleina: kolme kolikkoa on kolme senttiä. Kukkaroista valitaan se, jossa on enemmän kolikoita, vaikka toisessa on yksi 50 sentin kolikko.',
        words: 'Kysy aina arvoa: ”Mitä luet kolikosta?” Laskemisesta: ”Aloita suurimmasta. Viisikymmentä, kuusikymmentä, kuusikymmentäviisi.”',
        watch: 'Arkeilla on vain senttejä, ja summat jäävät alle sadan. Merkintä snt luetaan sentti tai senttiä. Yhden ja kahden sentin kolikot puuttuvat, koska käteissumma pyöristetään Suomessa viiteen senttiin.',
      },
    },
    '1:change-money': {
      title: 'Eurot: sama summa eri tavoilla',
      objective: 'Oppilas kokoaa saman eurosumman kahdella tavalla kolikoista ja seteleistä.',
      routine: 'Pankkiiri istuu pöydän ääressä, ja muut käyvät vaihtamassa rahaa: viiden euron seteli vaihtuu kolikoiksi, viisi kahden euron kolikkoa kymmenen euron seteliksi. Jokaisesta vaihdosta kysytään, menettikö joku rahaa. Sen jälkeen parit kokoavat yhdeksän euroa niin monella tavalla kuin keksivät.',
      note: {
        mistake: 'Oppilas uskoo, että vaihdossa rahaa tulee lisää, koska kolikoita on enemmän kuin seteleitä. Kahden euron kolikko lasketaan yhdeksi euroksi, koska se on yksi kolikko.',
        words: 'Pyydä vertaamaan: ”Kummalla voit ostaa enemmän?” Vaihtamisesta: ”Annoit viisi euroa. Paljonko sinun pitää saada takaisin, jotta vaihto on reilu?”',
        watch: 'Toiseen tapaan riittää, että yksi seteli tai kolikko vaihdetaan. Oivaltaako oppilas sen, vai aloittaako hän kokonaan alusta? Pyydä lopuksi tapa, jossa on mahdollisimman vähän rahoja.',
      },
    },
    '2:shopping-money': {
      title: 'Kaupassa: paljonko maksaa?',
      objective: 'Oppilas laskee kahden tuotteen hinnan yhteen ja kertoo, paljonko 20 eurosta jää.',
      routine: 'Perustakaa luokkaan kirppis: jokaisella tavaralla on hintalappu, 1–14 euroa. Asiakas valitsee kaksi tavaraa ja sanoo yhteishinnan ennen kassaa. Myyjä tarkistaa ja antaa takaisin laskemalla ääneen hinnasta kahteenkymmeneen. Toisella tunnilla kauppias asettaa tehtävän: osta kaksi tavaraa täsmälleen 20 eurolla.',
      note: {
        mistake: 'Vastaukseksi jätetään yhteishinta, vaikka kysytään, paljonko rahaa jää. Kun lasku on kaksivaiheinen, toinen vaihe unohtuu juuri silloin, kun ensimmäinen onnistui hyvin.',
        words: 'Erota vaiheet: ”Mitä ostokset maksavat yhteensä? Millä maksat? Mitä saat takaisin?” Takaisin annettaessa: ”Laske hinnasta kahteenkymmeneen.”',
        watch: 'Kaksi tuotetta ja vaihtoraha on ensimmäisellä luokalla jo haastavaa. Helpommalla arkilla ostetaan yksi tuote. Anna leikkirahat käteen, jos oppilas katsoo paperia eikä tiedä, mistä aloittaa.',
      },
    },
    // ---------- Ohjelmoinnin alkeet ----------
    '1:step-by-step-instructions': {
      title: 'Anna tarkka ohje, testaa ja korjaa',
      objective: 'Oppilas laatii vaiheittaisen ohjeen, testaa sen kaverin kanssa ja korjaa kohdan, joka ei toimi.',
      routine: 'Opettaja on robotti, joka tekee täsmälleen sen, mitä sanotaan. Luokka ohjaa robottia tekemään voileivän leikkiruoasta. ”Laita voita leivälle” saa robotin nostamaan koko rasian leivän päälle. Ohje korjataan, ja robotti kokeilee uudelleen. Sen jälkeen parit kirjoittavat kolmen vaiheen ohjeen ja testaavat sen toisella parilla.',
      note: {
        mistake: 'Ohjeesta puuttuu vaihe, jota tekijä pitää itsestään selvänä. Kun kokeilu ei onnistu, oppilas neuvoo kaveria suullisesti eikä korjaa kirjoitettua ohjetta.',
        words: 'Pyydä testaamaan hiljaa: ”Anna ohjeen puhua puolestasi.” Virheen jälkeen: ”Mikä rivi meni pieleen? Miten kirjoitat sen niin, ettei voi ymmärtää väärin?”',
        watch: 'Virheen löytäminen on tunnin tavoite, ei epäonnistuminen. Kehu paria, joka muutti yhden rivin ja kokeili uudelleen. Nuorimmat voivat piirtää vaiheet, sillä kirjoittaminen ei ole tässä se, mitä harjoitellaan.',
      },
    },
    '1:code-a-path': {
      title: 'Ohjaa robotti perille',
      objective: 'Oppilas seuraa komentoja eteenpäin, käänny vasemmalle ja käänny oikealle ja kirjoittaa niistä robotille reitin.',
      routine: 'Teippaa lattialle ruudukko. Yksi on robotti, toinen ohjaa korteilla: nuoli eteenpäin, käännös vasemmalle, käännös oikealle. Kääntyessään robotti pysyy samassa ruudussa. Ohjaaja kulkee aluksi robotin takana katse samaan suuntaan. Toisella tunnilla kortit asetetaan jonoon ensin, ja vasta sitten robotti lähtee liikkeelle.',
      note: {
        mistake: 'Käännös ymmärretään siirtymiseksi sivulla olevaan ruutuun. Kun robotti tulee kohti katsojaa, vasen ja oikea vaihtuvat, koska oppilas ohjaa omasta näkökulmastaan.',
        words: 'Käännä paperia robotin mukana: ”Minne robotti katsoo nyt? Kumpi on sen oma vasen käsi?” Käännöksestä: ”Käänny paikallasi. Liikut vasta, kun tulee eteenpäin.”',
        watch: 'Kun reitti ei mene perille, etsiikö oppilas ensimmäisen väärän komennon, vai pyyhkiikö hän kaiken? Neuvo seuraamaan sormella ja pysähtymään siihen, missä suunta muuttuu.',
      },
    },
    '1:map-key': {
      title: 'Aarrejahti ruudukossa',
      objective: 'Oppilas seuraa kartalla ohjeita ylös, alas, vasemmalle ja oikealle ja kertoo itse reitin aarteelle.',
      routine: 'Piilota luokkaan ”aarre” ja piirrä taululle luokan kartta ruudukkona. Yksi oppilas menee käytävään, muut sopivat piilon. Kun hän palaa, luokka antaa ohjeita vain kartan avulla: kaksi ruutua ylös, yksi vasemmalle. Hakija kulkee ensin sormella kartalla ja hakee sitten aarteen oikeasta paikasta.',
      note: {
        mistake: 'Lähtöruutu lasketaan ensimmäiseksi askeleeksi, joten oppilas pysähtyy ruutua liian aikaisin. Omaa reittiä kerrottaessa nuoli on oikein, mutta ruutujen määrä puuttuu.',
        words: 'Muistuta: ”Lipun ruudussa et ole vielä liikkunut. Ensimmäinen askel vie seuraavaan ruutuun.” Reitistä: ”Mihin suuntaan? Montako ruutua?”',
        watch: 'Tässä suunnat ovat paperin suuntia, eikä kukaan käänny. Huomaako oppilas eron robottitehtävään? Samalle aarteelle vie useita reittejä: kysy, löytyykö toinen yhtä pitkä.',
      },
    },
    '1:patterns-missing': {
      title: 'Toistuva jono: mitkä puuttuvat?',
      objective: 'Oppilas löytää jonosta toistuvan osan ja päättelee sen avulla, mitkä kaksi kuvaa puuttuvat.',
      routine: 'Aloita rytmillä: taputus, taputus, polvet. Luokka jatkaa. Mikä osa toistuu? Oppilas keksii seuraavan rytmin. Tehkää sitten samanlainen jono helmistä lankaan tai käpyjä, kiviä ja keppejä pöydälle. Peitä jonosta kaksi kohtaa keskeltä, ja luokka sanoo, mitä niissä on, vaikka niitä ei näy.',
      note: {
        mistake: 'Oppilas katsoo vain edellistä kuvaa ja vuorottelee kahta, vaikka toistuvassa osassa on kolme kuvaa. Kun kaksi kuvaa puuttuu, oikeat kuvat yhdistetään joskus vääriin aukkoihin.',
        words: 'Pyydä sanomaan jono ääneen alusta: ”Mistä kohdasta se alkaa uudestaan?” Ympyröikää yksi toistuva osa. Sitten: ”Mikä osan kohta tästä puuttuu?”',
        watch: 'Kaksi tarjottua kuvaa jää yli. Osaako oppilas sanoa, miksi ne eivät sovi? Yhteys ohjelmointiin: ohjeen voi lyhentää sanomalla ”toista tämä osa neljästi”.',
      },
    },
  },
};
