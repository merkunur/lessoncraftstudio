'use strict';
/**
 * Opettajan muistiinpanot, matematiikka 3. luokka, jaksot 10–14: desimaaliluvut ja raha, yksikönmuunnokset,
 * geometria, luvut 0–10 000 ja säännöt, ohjelmointi (Daily Teaching System, 2026-12-25).
 */
module.exports = {
  loc: 'fi',
  points: {
    // ---------- 10. Desimaaliluvut ja raha ----------
    '3:tenths-and-decimals': {
      title: 'Kymmenesosat: 3/10 on 0,3',
      objective: 'Oppilas kirjoittaa kymmenesosat murtolukuna ja desimaalilukuna ja löytää saman luvun palkista, lukusuoralta, viivaimesta ja rahasta.',
      routine: 'Taittakaa metrin suikale kymmeneen osaan: yksi osa on desimetri, 1/10 metriä, 0,1 metriä. Kokoa taululle yhteyskartta: keskellä 0,3, ja jokainen ryhmä lisää siihen jotakin aiemmin opittua, murtoluvun 3/10, 3 dm, 30 senttiä, kohdan lukusuoralla. Mikä niitä yhdistää? Toisella tunnilla jatketaan suikaletta yhden metrin yli ja luetaan 1,3.',
      note: {
        mistake: '1,3 on oppilaasta pienempi kuin 0,6, koska kolme on pienempi kuin kuusi. Kymmenen kymmenesosan kohdalla hän kirjoittaa 0,10 eikä 1.',
        words: 'Lue pilkku ääneen ja selitä se: ”Nolla kokonaista, kolme kymmenesosaa.” Vertailussa: ”Katso ensin kokonaisia. Kummassa on enemmän?”',
        watch: 'Yhteyskartta on tunnin ydin: osaako oppilas kertoa omin sanoin, miten murtoluku, raha ja mitta liittyvät samaan lukuun? Pyydä häntä keksimään karttaan yksi haara itse. Puolikas on hyvä silta: 1/2, 5/10 ja 0,5 ovat sama kohta suoralla.',
      },
    },
    '3:comma-notation-money-length': {
      title: 'Desimaalipilkku hinnoissa ja pituuksissa',
      objective: 'Oppilas kirjoittaa hinnan ja pituuden pilkun avulla ja lukee pilkullisen merkinnän euroina ja sentteinä tai metreinä ja senttimetreinä.',
      routine: 'Mitatkaa parin kanssa toistenne pituus ja kirjoittakaa se kahdella tavalla: 1 m 38 cm ja 1,38 m. Käykää sitten hintalapuilla kaupassa: pari lukee hinnan ääneen, toinen kirjoittaa sen kuulemastaan. Ota mukaan myös 1 euro 5 senttiä. Miksi 1,5 ei ole sama asia? Näyttäkää molemmat kolikoilla.',
      note: {
        mistake: '6 € 5 snt kirjoitetaan 6,5 €, jolloin nolla katoaa ja senttejä on yhtäkkiä viisikymmentä. Pituudessa 415 cm:stä tulee 41,5 m.',
        words: 'Kysy sanoen: ”Montako kokonaista euroa? Montako senttiä sen lisäksi? Tarvitaanko nolla pitämään paikkaa?”',
        watch: 'Arkin viimeisessä tehtävässä valitaan järkevä hinta ja pituus. Se on arviointia eikä laskemista, joten kuuntele perusteluja: voiko lapsi olla 13,2 metriä pitkä? Tuo mukaan myös oikeita kuitteja: niistä löytyy hintoja luettavaksi.',
      },
    },
    '3:add-subtract-prices': {
      title: 'Hinnat allekkain: pilkku pilkun alle',
      objective: 'Oppilas laskee hintoja yhteen ja vähentää allekkain niin, että pilkut ovat kohdakkain.',
      routine: 'Perustakaa luokkaan kauppa oikeista pakkauksista ja hintalapuista. Asiakas valitsee kaksi tuotetta, laskee summan allekkain ruutuvihkoon, ja kauppias laskee vaihtorahan kymmenestä eurosta. Pilkku saa oman ruutunsa, sentit omansa. Toisella tunnilla vaihdetaan rooleja ja tutkitaan kuittia: täsmääkö loppusumma, kun sen laskee itse?',
      note: {
        mistake: 'Luvut tasataan vasemmasta reunasta: 16,30 ja 3,25 alkavat samasta ruudusta, ja eurot osuvat kymppien alle. Pilkku jää vastauksesta pois.',
        words: 'Aloita pilkusta: ”Piirrä ensin pilkut allekkain, kirjoita numerot niiden ympärille.” Tulokselle: ”Voiko kaksi alle viiden euron ostosta maksaa 525 euroa?”',
        watch: 'Merkki vaihtuu laskusta toiseen, joten pyydä ympyröimään se ennen laskemista. Muistinumero ja lainaaminen toimivat täsmälleen kuten ennen: pilkku ei muuta mitään. Kun senttejä ei jää, kirjoitetaan silti kaksi nollaa, 8,00 €.',
      },
    },
    '3:estimate-by-rounding#riittaako-raha-arvioi-ostokset': {
      title: 'Riittääkö raha? Arvioi ostokset',
      objective: 'Oppilas pyöristää hinnat täysiin euroihin, arvioi loppusumman ja päättelee, milloin arvio riittää.',
      routine: 'Anna ryhmälle kymmenen euron leikkiseteli ja ostoslista ilman kynää ja paperia. Mitä uskallatte ottaa koriin? Ryhmä pyöristää hinnat ääneen ja päättää. Vasta kassalla lasketaan tarkasti. Kuka pääsi lähimmäksi kymmentä menemättä yli? Keskustelkaa lopuksi, miksi kaupassa kannattaa pyöristää mieluummin ylös- kuin alaspäin.',
      note: {
        mistake: 'Oppilas ottaa vain eurot ja jättää sentit pois: 2,95 € on hänestä kaksi euroa. Kolmen tuotteen jälkeen arvio on jo pari euroa liian pieni.',
        words: 'Kysy lähintä: ”Onko 2,95 lähempänä kahta vai kolmea euroa?” Arviosta: ”Jäitkö selvästi alle vai ihan rajalle?”',
        watch: 'Kun arvio osuu juuri rahamäärään, se ei enää riitä: silloin pitää laskea tarkasti. Haastavamman arkin tehtävät on rakennettu tästä kohdasta. Kuittikaupassa huomaat nopeasti, ketkä luottavat arvioonsa ja ketkä laskevat salaa tarkasti.',
      },
    },
    // ---------- 11. Yksikönmuunnokset ----------
    '2:measure-with-ruler': {
      title: 'Millimetri: mittaa ja piirrä tarkasti',
      objective: 'Oppilas mittaa ja piirtää janoja millimetrin tarkkuudella ja muuntaa senttimetrejä millimetreiksi.',
      routine: 'Etsikää viivaimesta pienin väli. Mikä luokassa on suunnilleen millimetrin paksuinen? Verratkaa paperia, pahvia ja kynttä. Jokainen piirtää janan 6 cm 4 mm ja antaa sen parin mitattavaksi. Kirjoittakaa tulos kahdella tavalla, 6 cm 4 mm ja 64 mm. Kuinka suuri ero parien mittausten välille tuli, ja mistä se johtui?',
      note: {
        mistake: 'Mittaaminen aloitetaan viivaimen reunasta tai ykkösestä eikä nollasta. 9 cm 8 mm muunnetaan laskemalla yhdeksän ja kahdeksan yhteen, 17 mm.',
        words: 'Tarkista ensin alku: ”Missä nolla on sinun viivaimessasi?” Muuntamisessa: ”Yhdessä sentissä on kymmenen milliä. Montako milliä on yhdeksässä sentissä?”',
        watch: 'Terävä kynä ja paikallaan pysyvä viivain ratkaisevat paljon. Millimetrin ero hyväksytään, viiden millimetrin ero ei. Tulosta tämän tunnin arkit todellisessa koossa: jos tulostin pienentää sivua, janat eivät enää täsmää vastauksiin.',
      },
    },
    '3:convert-and-order-quantities': {
      title: 'Metri, desimetri, senttimetri ja millimetri',
      objective: 'Oppilas muuntaa pituuksia yksiköstä toiseen mittaportaiden avulla ja vertaa eri yksiköissä annettuja pituuksia.',
      routine: 'Käytä oikeita portaita tai teippaa portaat käytävän lattiaan: ylimpänä metri, sitten desimetri, senttimetri ja alimpana millimetri. Oppilas seisoo luvun 3 kanssa metrissä. Joka askel alas kertoo kymmenellä: 30, 300, 3 000. Entä ylöspäin? Parit antavat toisilleen lähtöaskelman ja kohteen, kävelijä sanoo luvun jokaisella portaalla.',
      note: {
        mistake: 'Kerrotaan, kun pitäisi jakaa: 90 mm on 900 cm. Yhdistelmissä yksiköt liimataan yhteen, 3 m 5 cm on oppilaasta 35 cm.',
        words: 'Mieti ennen muuntamista: ”Yksikkö pienenee. Tarvitaanko niitä enemmän vai vähemmän?” Yhdistelmästä: ”Montako senttiä on jo metreissä?”',
        watch: 'Desimetriä käytetään arjessa vähän, joten kiinnitä luokan seinään kymmenen sentin malli. Vertailu 7 dm 8 cm ja 78 mm paljastaa, katsooko oppilas pelkkiä numeroita. Muunnos yhteen yksikköön kirjoitetaan näkyviin ennen vertailumerkkiä.',
      },
    },
    '3:kilometres-and-metres': {
      title: 'Kuinka pitkä on kilometri?',
      objective: 'Oppilas tietää, että kilometri on tuhat metriä, arvioi matkoja ja valitsee niille sopivan yksikön.',
      routine: 'Kävelkää kilometri. Ennen lähtöä arvioidaan, mihin asti se riittää ja kauanko menee. Mitatkaa ensin sadan metrin matka ja laskekaa sen askeleet, niin tiedätte, milloin olette perillä. Katsokaa luokassa sama reitti kartalta. Mitkä matkat kerrotaan metreinä ja mitkä kilometreinä: koulumatka, uimahalli, mummola?',
      note: {
        mistake: '4 km 50 m kirjoitetaan 450 m, koska satojen paikalta puuttuu jotakin eikä oppilas huomaa sitä. Matkoja yhteen laskiessa tuhat jää vaihtamatta kilometriksi.',
        words: 'Kerro kilometrit ensin metreinä: ”Neljä kilometriä on neljätuhatta metriä. Ja vielä viisikymmentä.” Lue luku ääneen kokonaan.',
        watch: 'Kartalla kuljetaan pysäkiltä toiselle, joten väliin jäävät matkat lasketaan yhteen. Seuraako oppilas viivaa sormella vai poimiiko hän yhden luvun? Kävelyllä sata askelta on lapsella noin viisikymmentä metriä, ja sitä tietoa tarvitaan haastavammalla arkilla.',
      },
    },
    '3:weights-benchmarks-weighing': {
      title: 'Gramma ja kilogramma: arvioi ja punnitse',
      objective: 'Oppilas arvioi esineen painon vertailuesineen avulla, punnitsee sen ja muuntaa kilogrammoja grammoiksi.',
      routine: 'Kierrättäkää tuttuja painoja: kilon sokeripaketti, puolen kilon voipaketti, sadan gramman suklaalevy ja klemmari, joka painaa noin gramman. Ota esine toiseen käteen, vertaile ja arvioi, punnitse vasta sitten. Kirjoittakaa arvio ja tulos taulukkoon. Toisella tunnilla kootaan omista tavaroista mahdollisimman tarkasti yksi kilogramma: kuka pääsee lähimmäksi tuhatta grammaa?',
      note: {
        mistake: 'Iso esine arvataan aina painavaksi, vaikka se olisi tyynyä. 900 g on oppilaasta enemmän kuin 5 kg, koska luku on suurempi.',
        words: 'Vertaa tuttuun: ”Onko tämä kevyempi vai painavampi kuin voipaketti? Kuinka moni näistä vastaisi yhtä sokeripakettia?” Yksiköstä: ”Kummalla mittaisit kissan, kummalla kynän?”',
        watch: 'Valitseeko oppilas sopivan vaa’an: keittiövaaka omenalle, henkilövaaka repulle? Asteikon lukemisessa on sama pulma kuin diagrammissa, eli yhden välin arvo pitää selvittää. Koululaukun punnitseminen kiinnostaa kaikkia, oppilaita itseään ei punnita.',
      },
    },
    '3:litre-decilitre-centilitre': {
      title: 'Litra ja desilitra',
      objective: 'Oppilas arvioi ja mittaa tilavuuksia, valitsee sopivan mitan ja muuntaa litroja ja desilitroja.',
      routine: 'Tuo pesualtaan viereen erilaisia astioita: muki, kahvikuppi, maitopurkki, ämpäri. Arvatkaa ensin, montako desilitraa kuhunkin mahtuu, ja mitatkaa sitten vedellä. Kaatakaa kymmenen desilitraa litran purkkiin. Tasan täynnä? Lukekaa lopuksi resepti, sämpylät tai pannukakku, ja kirjoittakaa ainesten määrät kaksinkertaisina.',
      note: {
        mistake: '2 l 8 dl + 7 dl on oppilaasta 2 l 15 dl, eikä kymmentä desilitraa vaihdeta litraksi. Korkea ja kapea lasi arvioidaan suuremmaksi kuin matala ja leveä.',
        words: 'Vaihdosta: ”Montako desilitraa sinulla on? Tuleeko niistä kokonainen litra? Paljonko jää?” Astioista: ”Kaada toiseen ja katso.”',
        watch: 'Desilitra on suomalaisessa keittiössä tutuin mitta, joten kysy resepteistä ja pakkauksista. Haastavammalla arkilla mukana ovat senttilitra ja millilitra: lääkemitta, limutölkki 33 cl ja ruokalusikka 15 ml auttavat muistamaan ne. Muille riittää nyt litra ja desilitra.',
      },
    },
    // ---------- 12. Geometria ----------
    '2:lines-parallel-perpendicular': {
      title: 'Piste, jana ja suora',
      objective: 'Oppilas tunnistaa pisteen, janan ja suoran, nimeää janan päätepisteiden kirjaimilla ja mittaa sen.',
      routine: 'Kaksi oppilasta pitää narua kireällä: päätepisteet näkyvät, tämä on jana. Entä jos naru jatkuisi seinien läpi molempiin suuntiin loputtomasti? Silloin se olisi suora. Näytelkää myös piste. Jokainen merkitsee sitten vihkoon viisi pistettä A–E, piirtää parin sanelemat janat ja mittaa ne. Mistä kahdesta kirjaimesta janan nimi tulee?',
      note: {
        mistake: 'Kaikkea suoralta näyttävää sanotaan suoraksi, myös janaa. Suora piirretään päättymään tarkasti pisteisiin, vaikka sen pitäisi jatkua niiden yli.',
        words: 'Kysy päistä: ”Loppuuko viiva tähän vai jatkuuko se?” Nimeämisestä: ”Mistä pisteestä mihin pisteeseen? Kirjoita kirjaimet siinä järjestyksessä tai toisin päin, molemmat käyvät.”',
        watch: 'Haastavammalla arkilla Leo väittää mitanneensa suoran, joka on yhdeksän senttimetriä pitkä. Sen kumoaminen on hyvä keskustelu koko luokalle. Janat tulostetaan todellisessa koossa, muuten mitat eivät täsmää. Jos jotkut etsivät kuvasta kaikki janat, neuvo aloittamaan aina samasta pisteestä.',
      },
    },
    '3:right-angles': {
      title: 'Suora kulma',
      objective: 'Oppilas tunnistaa suoran kulman, tarkistaa sen paperista taitellulla mallilla ja löytää suoria kulmia ympäristöstä.',
      routine: 'Repäise paperista epämääräinen pala ja taita se kahdesti niin, että taitosreunat osuvat päällekkäin. Kädessäsi on suora kulma, jota ei mitattu mistään. Lähtekää mallin kanssa etsimään suoria kulmia luokasta ja pihalta. Kirjatkaa kolme löytöä ja yksi, joka näytti suoralta mutta ei ollut. Jatkakaa arkille saman mallin kanssa.',
      note: {
        mistake: 'Vinossa oleva suora kulma jää tunnistamatta, koska se ei seiso kuin laatikon nurkka. Pitkäsivuista kulmaa pidetään suurempana kuin lyhytsivuista.',
        words: 'Käännä mallia tai paperia: ”Muuttuuko kulma, kun paperi kääntyy? Aseta taitos kärkeen. Peittyvätkö molemmat sivut?”',
        watch: 'Samassa ruudussa voi olla useampi suora kulma kuin yksi, joten pyydä tarkistamaan jokainen eikä vain ensimmäinen löytö. Kulman suuruutta asteina ei vielä tarvita. Riittävät sanat suora, suoraa pienempi ja suoraa suurempi.',
      },
    },
    '3:classify-quadrilaterals': {
      title: 'Nelikulmiot: onko se suorakulmio?',
      objective: 'Oppilas tutkii nelikulmion kulmia, päättelee, onko se suorakulmio, ja tietää, että neliökin on suorakulmio.',
      routine: 'Rakentakaa pilleistä ja piippurasseista nelikulmio ja puristakaa sitä kulmasta: sivut pysyvät, kulmat muuttuvat. Milloin siinä on neljä suoraa kulmaa? Toisella tunnilla ryhmä saa kasan paperikuvioita, lajittelee ne kahteen kasaan ja antaa toisen ryhmän päätellä lajittelusäännön. Tutkikaa lopuksi neliötä: täyttääkö se suorakulmion ehdon?',
      note: {
        mistake: 'Neliö suljetaan pois: ”se on neliö eikä suorakulmio”. Kärjellään seisova neliö muuttuu oppilaan silmissä vinoneliöksi, ja suunnikas kelpaa suorakulmioksi, koska vastakkaiset sivut ovat yhtä pitkät.',
        words: 'Palauta ehtoon: ”Mitä suorakulmiolta vaaditaan? Neljä suoraa kulmaa. Tarkista ne yksi kerrallaan. Mitä muuta vaaditaan? Ei mitään.”',
        watch: 'Jokin kuvio voi olla kallellaan, jotta silmä ei riittäisi. Käyttääkö oppilas taitettua kulmaa vai arvaako hän? Sama ajatus arjesta auttaa: jokainen koira on eläin, mutta jokainen eläin ei ole koira.',
      },
    },
    '3:perimeter': {
      title: 'Piiri: kierrä kuvion ympäri',
      objective: 'Oppilas laskee suorakulmion piirin kulkemalla sen kaikki sivut ja laskemalla pituudet yhteen.',
      routine: 'Mitatkaa narulla pulpetin kannen ympärys. Suoristakaa naru: se on piiri. Toisella tunnilla mitataan pihalla hiekkalaatikko tai pelikentän osa askelin ja metrimitalla. Piirtäkää siitä kuva, jossa jokaisella sivulla on pituus, ja laskekaa yhteen. Löytyykö nopeampi tapa kuin neljän luvun laskeminen peräkkäin?',
      note: {
        mistake: 'Oppilas laskee ruudut reunan sisäpuolelta, jolloin kulmaruudusta tulee yksi eikä kaksi sivua. Kun kuvassa on vain kaksi mittaa, hän laskee yhteen vain ne.',
        words: 'Muurahainen auttaa: ”Se kävelee reunaa pitkin ja palaa lähtöpaikkaan. Montako ruudun sivua se ohittaa?” Puuttuvista mitoista: ”Mitä tiedät vastakkaisesta sivusta?”',
        watch: 'Merkitseekö oppilas lähtökohdan? Ilman sitä kierros jää vajaaksi tai menee yli. Haastavammalla arkilla ruudut ovat poissa. Kysy silloin, miksi 5 + 6 + 5 + 6 ja 2 · 11 antavat saman tuloksen.',
      },
    },
    '3:area-model': {
      title: 'Pinta-ala ruutuina',
      objective: 'Oppilas selvittää suorakulmion pinta-alan ruutuina ja kirjoittaa siitä kertolaskun.',
      routine: 'Peittäkää pulpetti samankokoisilla lapuilla niin, ettei jää rakoja eikä päällekkäisyyksiä. Montako lappua tarvittiin? Oliko pakko laskea jokainen? Toisella tunnilla jokainen piirtää ruutupaperille kaikki suorakulmiot, joissa on 24 ruutua, ja laskee niiden piirin. Sama pinta-ala, mutta miten kävi piirin?',
      note: {
        mistake: 'Ruudut lasketaan yksitellen, ja laskuissa menee sekaisin. Pinta-ala ja piiri vaihtavat paikkaa, varsinkin kun edellisellä tunnilla on kierretty reunaa.',
        words: 'Rivi kerrallaan: ”Montako ruutua on yhdessä rivissä? Montako samanlaista riviä?” Sekaannukseen: ”Peitätkö lattian vai kierrätkö sen?”',
        watch: 'Arkin otsikossa puhutaan neliöistä, ja ne ovat samat pienet ruudut, joilla pinta mitataan. Rivien ja sarakkeiden järjestys laskussa ei vaikuta tulokseen. Neliösenttimetriä voi näyttää yhtenä mallina, mutta yksikön merkintää ei vaadita.',
      },
    },
    '3:symmetry': {
      title: 'Symmetria-akselit',
      objective: 'Oppilas löytää kuvion symmetria-akselit ja tarkistaa ne taittamalla tai peilillä.',
      routine: 'Leikatkaa paperista suorakulmio, neliö, sydän ja tasasivuinen kolmio. Kuinka monella tavalla ne voi taittaa niin, että puolet peittyvät täsmälleen? Avatkaa taitokset ja vahvistakaa ne kynällä. Etsikää sitten kirjaimista ne, joilla on akseli: A, H, O, B. Millä ei ole yhtään?',
      note: {
        mistake: 'Suorakulmion lävistäjä merkitään akseliksi, koska se jakaa kuvion kahteen samanlaiseen osaan. Taitettaessa kulmat eivät kuitenkaan osu päällekkäin.',
        words: 'Usko taitosta, älä silmää: ”Ovatko puolet samanlaiset vai peittävätkö ne toisensa, kun taitat?”',
        watch: 'Oppilas pysähtyy usein yhteen löytöön. Kysy: ”Mistä muualta voisi taittaa? Entä vaakasuoraan? Vinottain?” Säännöllisissä kuvioissa akseleita on yhtä monta kuin sivuja, neliöllä neljä ja kuusikulmiolla kuusi. Antakaa jonkun huomata se itse.',
      },
    },
    '2:symmetry-complete': {
      title: 'Täydennä symmetrinen kuvio',
      objective: 'Oppilas täydentää kuvion symmetriseksi akselin suhteen laskemalla ruutuja.',
      routine: 'Piirtäkää taululle ruudukko ja sen keskelle akseli. Yksi oppilas värittää ruudun vasemmalle, toinen vastaavan ruudun oikealle, yhtä kaukaa viivasta. Vuorotellaan, kunnes kuvio on valmis. Sama toimii ulkona kepeillä ja kävyillä narun kahta puolta. Lopuksi jokainen suunnittelee puolikkaan kuvion, jonka pari täydentää.',
      note: {
        mistake: 'Kuvio kopioidaan sellaisenaan toiselle puolelle, eikä se käänny. Myös etäisyys akselista heittää ruudulla, kun lasketaan paperin reunasta eikä viivasta.',
        words: 'Laske viivasta ulospäin: ”Tämä on kolmannessa ruudussa akselista. Missä on sen pari?” Kopiosta: ”Mihin suuntaan kissan korva osoittaa peilissä?”',
        watch: 'Arkkeja on kaksi samalla tehtävällä, joten toinen voi jäädä nopeille tai kotiin vietäväksi. Rivi kerrallaan eteneminen on varmin tapa. Peili akselin päällä näyttää valmiin kuvan ja on hyvä tarkistus, ei apuväline värittämisen aikana.',
      },
    },
    // ---------- 13. Luvut 0–10 000 ja säännöt ----------
    '3:thousand-bundled#tuhannet-sadat-kymmenet-ja-ykkoset': {
      title: 'Tuhannet, sadat, kymmenet ja ykköset',
      objective: 'Oppilas lukee, kirjoittaa ja jakaa osiin nelinumeroisen luvun ja tietää, mitä nolla paikassaan tekee.',
      routine: 'Etsikää nelinumeroisia lukuja oikeasta elämästä: vuosiluku, askelmittari, tunturin korkeus. Rakentakaa yksi niistä paikka-arvokorteista 3 000, 100, 40 ja 6. Mikä kortti jää pois luvusta 3 046? Toisella tunnilla jokainen heittää noppaa neljästi ja sijoittaa numeron heti johonkin paikkaan. Kenen luku on suurin, ja paljonko siihen vaikutti onni?',
      note: {
        mistake: 'Tyhjä paikka jätetään pois: viisi tuhatta, kolme kymmentä ja viisi on 535. Kun luku kasvaa kymmenellä, 2 392 muuttuu 2 402:n sijasta luvuksi 23 102.',
        words: 'Paikkataulukko esiin: ”Montako sataa sanoit? Et yhtään. Mitä kirjoitat satojen paikalle?” Yhdeksästä: ”Yhdeksän kymmentä ja yksi lisää, mitä niistä tulee?”',
        watch: 'Suomessa tuhansien jälkeen jätetään väli, 3 046. Käytä samaa tapaa taululla ja vihkossa. Haastavamman taulukon luku 9 608 kasvaa tuhannella yli kymmenentuhannen: osaako oppilas jatkaa sen yli, vaikka sitä ei ole vielä opetettu?',
      },
    },
    '3:compare-4-digit': {
      title: 'Vertaa nelinumeroisia lukuja',
      objective: 'Oppilas vertaa nelinumeroisia lukuja suurimmasta paikasta alkaen ja merkitsee tuloksen merkillä <, > tai =.',
      routine: 'Etsikää viiden yli tuhatmetrisen suomalaisen tunturin korkeudet ja järjestäkää ne. Halti on 1 324 metriä. Mikä on seuraava, ja mistä numerosta sen näkee? Toisella tunnilla pelataan parin kanssa: molemmat nostavat neljä numerokorttia ja rakentavat niistä luvun. Ennen paljastamista sovitaan, voittaako suurempi vai pienempi.',
      note: {
        mistake: 'Oppilas vertaa viimeisiä numeroita: 5 741 on hänestä pienempi kuin 3 289, koska yhdeksän on suurempi kuin yksi. Merkin kärki osoittaa väärään suuntaan.',
        words: 'Kulje paikka kerrallaan: ”Tuhannet samat? Siirry satoihin. Missä kohdassa ero syntyy ensimmäisen kerran?”',
        watch: 'Arkin luvuissa ei ole väliä tuhansien jälkeen, 6150. Pyydä lukemaan ensin ääneen, niin luku jäsentyy. Kolmessa parissa luvut ovat yhtä suuret. Tee lisäksi taululle pareja, joissa tuhannet ovat samat, kuten 4 283 ja 4 186: silloin ratkaisevat vasta sadat.',
      },
    },
    '3:arithmetic-patterns': {
      title: 'Lukujonon sääntö',
      objective: 'Oppilas päättelee lukujonon säännön kahdesta tutusta luvusta, täydentää jonon ja sanoo säännön ääneen.',
      routine: 'Lukekaa kuorossa jonoa 425, 475, 525 ja pysähtykää odottamatta: kuka tietää seuraavan, kuka sen, joka on kolmen hypyn päässä? Toisella tunnilla jokainen keksii säännön, kirjoittaa jonosta seitsemän lukua ja peittää neljä. Pari ratkaisee sen. Montako lukua pitää jättää näkyviin, jotta säännön voi löytää?',
      note: {
        mistake: 'Aukon yli hypätään yhdellä säännöllä: 54, _, 66 täydennetään lisäämällä kaksitoista, vaikka hyppyjä on kaksi. Ensimmäisestä parista päätellään sääntö, jota ei kokeilla loppuun jonoon.',
        words: 'Laske hypyt ennen eroa: ”Montako hyppyä on 54:stä 66:een? Ero on kaksitoista. Paljonko yksi hyppy on?”',
        watch: 'Toisella arkilla luvut ovat pienempiä mutta säännöt hankalampia, kuten seitsemän tai kuusi. Kun aukot ovat rivissä peräkkäin, taaksepäin laskeminen on usein helpompaa. Viimeinen valmis luku on tarkistus: jos jono osuu siihen, sääntö on oikea.',
      },
    },
    '3:input-output': {
      title: 'Lukukoneet',
      objective: 'Oppilas käyttää koneen sääntöä lukuihin ja päättelee vastakkaisella laskulla, mikä luku meni sisään.',
      routine: 'Yksi oppilas on kone ja saa salaisen säännön, esimerkiksi kerro viidellä. Muut syöttävät lukuja, kone vastaa, ja tulokset kirjataan kahteen sarakkeeseen. Montako paria tarvitaan, ennen kuin sääntö on varma? Toisella tunnilla koneita on kaksi peräkkäin, ja luokka miettii, saisiko saman tehtyä yhdellä.',
      note: {
        mistake: 'Kun alkuluku puuttuu, sääntöä käytetään silti samaan suuntaan: koneesta tuli 22, joten oppilas laskee 22 + 7. Yhden parin perusteella arvataan sääntö, ja toinen pari unohdetaan.',
        words: 'Kulje nuolta taaksepäin: ”Kone lisäsi seitsemän. Millä laskulla pääset takaisin?”',
        watch: 'Haastavammalla arkilla toinen kone kertoo ja toinen vähentää, joten taaksepäin mennään jakamalla ja lisäämällä. Pyydä oppilasta tarkistamaan jokainen löytämänsä alkuluku syöttämällä se koneeseen. Taulukon tekeminen auttaa näkemään säännön.',
      },
    },
    '3:balance-equations': {
      title: 'Puuttuva luku: molemmat puolet yhtä suuret',
      objective: 'Oppilas ymmärtää yhtäsuuruusmerkin tasapainona ja päättelee puuttuvan luvun.',
      routine: 'Laita vaa’an molempiin kuppeihin samanlaisia palikoita, 8 + 6 toiselle ja 10 toiselle puolelle. Montako lisää, jotta vaaka on suorassa? Kirjoittakaa sama merkein. Toisella tunnilla parit keksivät yhtälöitä isommilla luvuilla ja muilla laskutoimituksilla, 6 · 4 = 20 + _, 350 + 150 = _ + 200, ja vaihtavat niitä keskenään.',
      note: {
        mistake: 'Yhtäsuuruusmerkin jälkeen kirjoitetaan laskun vastaus: 8 + 6 = 10 + _ saa ruutuun luvun 14. Toinen laskee kaikki näkyvät luvut yhteen.',
        words: 'Lue merkki sanoin: ”Tällä puolella on yhtä paljon kuin tuolla. Paljonko vasen painaa? Paljonko oikealla on jo?”',
        watch: 'Arkin luvut ovat tarkoituksella helppoja, jotta huomio on tasapainossa. Löytyykö joku, joka ratkaisee tehtävän laskematta puolia: ”Kymmenen on kaksi enemmän kuin kahdeksan, joten tarvitaan kaksi vähemmän kuin kuusi”? Pyydä häntä selittämään ajatuksensa muille, sillä siinä on algebran alku.',
      },
    },
    // ---------- 14. Ohjelmointi ----------
    '3:program-a-sequence': {
      title: 'Ohjelmoi robotti ruudukossa',
      objective: 'Oppilas kirjoittaa robotille komentosarjan, joka kiertää esteet, ja ajaa sen läpi virheiden löytämiseksi.',
      routine: 'Teippaa lattiaan ruudukko ja aseta tuoleja esteiksi. Yksi oppilas on robotti, joka tottelee vain komentoja liiku, käänny oikealle ja käänny vasemmalle. Ryhmä kirjoittaa ohjelman paperille valmiiksi asti ennen kuin robotti saa liikkua. Törmäsikö se? Etsikää väärä komento ja ajakaa uudestaan alusta. Kokeilkaa sitten, saako reitin lyhyemmällä ohjelmalla.',
      note: {
        mistake: 'Oikea ja vasen määräytyvät oppilaan omasta näkökulmasta eikä robotin. Kääntyminen ymmärretään siirtymisenä viereiseen ruutuun.',
        words: 'Käännä paperi robotin suuntaan: ”Olet robotti ja katsot sinne, minne nokka osoittaa. Kumpi käsi on esteen puolella?”',
        watch: 'Oikeita ohjelmia on monta. Hyväksy jokainen, joka vie perille osumatta esteisiin, ja vertailkaa niiden pituutta. Oppilas, joka korjaa ohjelman keskeltä ja tarkistaa vain lopun, unohtaa, että yksi muutos vaikuttaa kaikkeen sen jälkeen.',
      },
    },
    '3:block-program-repeat': {
      title: 'Lohko-ohjelma ja toisto',
      objective: 'Oppilas laatii graafisessa ohjelmointiympäristössä ohjelman, jossa on toisto, ajaa sen ja korjaa siitä virheen.',
      routine: 'Ensimmäinen tunti laitteilla, yksi kahta kohti: avatkaa koulun graafinen ohjelmointiympäristö, esimerkiksi Scratch. Hahmo liikkuu ja kääntyy, sama uudelleen ja uudelleen. Miten sen saa tehtyä yhdellä toista-lohkolla? Jokainen pari rakentaa hahmolle neliön muotoisen reitin. Toisella tunnilla ratkaistaan arkki ja rakennetaan sen ohjelma laitteella: piirtyykö se, mitä arvattiin?',
      note: {
        mistake: 'Kääntymislohko jää toiston ulkopuolelle, ja hahmo kulkee suoraan eteenpäin. Toistojen määräksi laitetaan lohkojen määrä.',
        words: 'Lue silmukka ääneen: ”Mikä kuuluu yhteen kierrokseen? Tee se kerran sormella. Montako kierrosta neliöön tarvitaan?”',
        watch: 'Jos laitteita ei saa, leikatkaa lohkot paperista ja pyydä yhtä oppilasta tottelemaan ohjelmaa ruudukossa. Tee ohjelma silti laitteella heti, kun se onnistuu, sillä vasta kone näyttää armottomasti, mitä ohjelmaan oikeasti kirjoitettiin. Sovi tallentamisesta etukäteen.',
      },
    },
    '3:construction-program': {
      title: 'Piirrä ohjeen mukaan ja kirjoita oma ohje',
      objective: 'Oppilas piirtää viivaimella kuvion vaiheittaisen ohjeen mukaan ja kirjoittaa ohjeen, jota toinen osaa noudattaa.',
      routine: 'Kuvaile taululle piirtäjälle kuvio, jota hän ei näe, ja ole tahallasi epätarkka: ”Vedä viiva. Käänny.” Miksi tulos on väärä? Listatkaa, mitä hyvä vaihe tarvitsee: alkupisteen, suunnan ja pituuden. Toisella tunnilla parit istuvat selät vastakkain ja sanelevat toisilleen oman kuvionsa. Verratkaa kuvia ja korjatkaa ohjetta, ei piirrosta.',
      note: {
        mistake: 'Ohjeesta puuttuu pituus tai suunta, koska kirjoittaja näkee kuvion edessään. Piirtäjä aloittaa jokaisen janan pisteestä A eikä jatka edellisen päästä.',
        words: 'Lue ohje kuin et tietäisi mitään: ”Jatka vasemmalle. Kuinka pitkälle? Mistä minun pitäisi tietää?” Aloituksesta: ”Missä kynä on nyt?”',
        watch: 'Perusarkin kolmiossa tarvitaan suora kulma, joten pidä taitettu paperikulma tai kolmioviivain käsillä. Ruutuja lasketaan viivaa pitkin eikä pisteitä. Ohje on hyvä, kun kaveri onnistuu ensimmäisellä yrittämällä kysymättä mitään.',
      },
    },
    '3:four-representations': {
      title: 'Näytä sama lasku neljällä tavalla',
      objective: 'Oppilas näyttää saman kertolaskun välineillä, kuvana, sanoina ja laskuna ja selittää, miten ne liittyvät toisiinsa.',
      routine: 'Kirjoita taululle vain 4 · 6. Neljä ryhmää esittää sen kukin eri tavalla: palikoilla, piirroksena, tarinana ja yhteenlaskuna. Kierrelkää katsomassa. Missä nelonen näkyy kussakin, missä kuutonen? Jokainen valitsee lopuksi oman laskunsa ja kuvaa ajattelunsa puhelimella, tabletilla tai vihkoon niin, että kotiväki ymmärtää sen.',
      note: {
        mistake: 'Tarina kertoo yhteenlaskusta, ”neljä omenaa ja kuusi omenaa”, vaikka lasku on kertolasku. Piirroksessa on kuusi ryhmää, joissa on neljä.',
        words: 'Etsi luvut kuvasta: ”Näytä, mikä tässä on ryhmä. Montako niitä on? Sanooko tarinasi samaa?”',
        watch: 'Neljä kertaa kuusi ja kuusi kertaa neljä antavat saman tulon mutta eri kuvan. Kuuntele, perusteleeko oppilas valintansa. Taitava laskija ohittaa piirroksen helposti: pyydä häntä selittämään sen avulla, miksi lukujen järjestystä saa vaihtaa.',
      },
    },
  },
};
