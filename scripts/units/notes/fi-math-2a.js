'use strict';
/**
 * Opettajan muistiinpanot, matematiikka 2. luokka, jaksot 1–5: kertaus, yhteen- ja vähennyslasku 0–100,
 * sanalliset tehtävät, kappaleet ja kuviot, kertolaskun alku (Daily Teaching System, 2026-12-25).
 */
module.exports = {
  loc: 'fi',
  points: {
    // ---------- 1. Kertaus ja luvut 0–100 ----------
    '1:fluency-within-20#paassalaskut-0-20': {
      title: 'Päässälaskut 0–20',
      objective: 'Oppilas laskee yhteen- ja vähennyslaskuja lukualueella 0–20 päässään ja käyttää kymmentä apuna.',
      routine: 'Aloittakaa vuosi liikkuen: piirrä pihalle tai teippaa käytävään lukusuora 0–20. Oppilas seisoo luvussa 8 ja saa laskun + 5. Hän pysähtyy kymmenessä, sanoo ”vielä kolme” ja jatkaa. Muut seuraavat samaa laskua sormella paperilta. Lopuksi pari antaa toiselle kaksi laskua, toisen eteenpäin ja toisen taaksepäin.',
      note: {
        mistake: 'Kesän jälkeen moni palaa sormiin ja laskee lähtöluvun mukaan: 7 + 5 on ”seitsemän, kahdeksan…”, jolloin vastaus jää yhden liian pieneksi. Laskussa 17 − 12 vähennetään pelkkä kaksi.',
        words: 'Pyydä kuvaamaan matka: ”Missä kohdassa ohitit kymmenen? Montako askelta jäi vielä?” Jos lukusuora on edessä, oppilas näyttää pysähdyksen siitä.',
        watch: 'Tee itsellesi lista laskuista, jotka tulevat heti, ja niistä, joissa oppilas alkaa laskea. Haastavammalla arkilla puuttuu usein laskun keskimmäinen tai ensimmäinen luku: siellä harjoitellaan päättelyä, ei nopeutta.',
      },
    },
    '1:doubles-halves#tuplaa-ja-puolita-tuplakone': {
      title: 'Tuplaa ja puolita: tuplakone',
      objective: 'Oppilas osaa tuplat ja puolikkaat 20:een asti ja päättelee, mikä luku koneeseen meni.',
      routine: 'Rakenna kone pahvilaatikosta: toisesta päästä menee sisään lappu, toisesta tulee ulos vastaus. Koneen sisällä istuva oppilas tuplaa jokaisen luvun. Kun kaikki tietävät, mitä kone tekee, näytä vain ulos tullut lappu 14. Mikä luku meni sisään? Vaihtakaa konetta ja puolittakaa.',
      note: {
        mistake: 'Jos tyhjä ruutu on koneen alkupäässä, oppilas tuplaa silti näkyvän luvun ja kirjoittaa siihen 12, kun ulos tuli kuusi. Puolikas ja tupla vaihtavat paikkaa.',
        words: 'Lukekaa nuoli lauseena: ”Jokin luku meni sisään, tuplaantui, ja ulos tuli kuusi. Mikä se oli?” Käsi nuolen alkupäähän ennen kirjoittamista.',
        watch: 'Tupla tarkistaa puolikkaan: pyydä oppilasta kokeilemaan vastaustaan toisin päin. Haastavammalla arkilla luvut nousevat 96:een, ja siellä tuplataan kymmenet ja ykköset erikseen. Se ei ole vielä kaikkien tavoite.',
      },
    },
    '1:number-walls': {
      title: 'Lukupyramidit',
      objective: 'Oppilas laskee lukupyramidin alhaalta ylös ja selvittää puuttuvan tiilen vähentämällä tai täydentämällä.',
      routine: 'Rakentakaa pyramidi mukeista: alariviin neljä, päälle kolme, sitten kaksi ja yksi. Jokaisen mukin kylkeen tulee lappu, ja ylempi luku on aina kahden alemman summa. Pyydä luokkaa sulkemaan silmät ja käännä yksi alarivin lappu nurin. Kuka keksii luvun ja osaa kertoa, mistä tiesi?',
      note: {
        mistake: 'Oppilas laskee yhteen kaikki rivin luvut tai ottaa vierekkäisten tiilien sijasta reunimmaiset. Kun alarivistä puuttuu luku, hän lisää yläpuolella olevan luvun eikä vähennä.',
        words: 'Näytä kolme tiiltä, joilla on yhteinen kulma: ”Nämä kaksi kannattelevat tätä.” Puuttuvasta luvusta: ”Kolme ja kuinka monta tekee seitsemän?”',
        watch: 'Yksi virhe alhaalla siirtyy ylös asti. Älä pyyhi koko pyramidia, vaan pyydä etsimään tiili, jossa lasku menee ensimmäisen kerran vikaan. Etsiminen on tässä parasta harjoitusta.',
      },
    },
    '2:bundle-ten-ones': {
      title: 'Niputa kymmeniksi',
      objective: 'Oppilas ryhmittelee esineitä kymmenen nippuihin ja kertoo määrän kymmeninä ja ykkösinä.',
      routine: 'Kaada ryhmän eteen kasa jäätelötikkuja. Ryhmä arvioi määrän, niputtaa tikut kuminauhalla kymmeniksi ja kirjoittaa, montako nippua ja montako irtotikkua tuli. Yhdistäkää sitten kahden ryhmän tikut: syntyykö irtotikuista uusi nippu? Näin kymmenylitys on käynyt kädessä jo ennen kuin sitä lasketaan.',
      note: {
        mistake: 'Arkilla ympyröidään suurin piirtein kymmenen, ja nippuun jää yhdeksän tai yksitoista. Osa kirjoittaa nippujen määrän ykkösten paikalle: 3 nippua ja 4 irrallista on ”43”.',
        words: 'Anna laskea nippu ääneen ja merkitä jokainen piste kynällä. Kirjoittamisesta: ”Kummat sanot ensin, kun luet luvun, niput vai irtotikut?”',
        watch: 'Laskeeko oppilas valmiit niput kymmenen välein vai jokaisen tikun uudestaan yhdestä alkaen? Jälkimmäinen kertoo, ettei nippu ole vielä hänelle yksi kymmenen.',
      },
    },
    '1:number-words#lukusanat-sataan-asti': {
      title: 'Lukusanat sataan asti',
      objective: 'Oppilas yhdistää luvun ja lukusanan sataan asti ja lukee pitkän lukusanan osissa.',
      routine: 'Leikkaa lukusanoista paloja: neljä, kymmentä, seitsemän, toista. Pari saa luvun 47 ja rakentaa sen paloista yhteen kirjoitetuksi sanaksi pöydälle. Vaihtakaa yksi pala: mikä luku tuli nyt? Lopuksi opettaja sanoo luvun ja kaikki kirjoittavat sen numeroin lapulle.',
      note: {
        mistake: 'Neljätoista ja neljäkymmentä sekoittuvat, samoin 74 ja 47. Pitkästä sanasta luetaan alku ja arvataan loppu, jolloin seitsemänkymmentäkaksi kelpaa luvuksi 78.',
        words: 'Jaa sana kynällä: ”Seitsemän-kymmentä-kaksi. Montako kymmentä? Mitä on lopussa?” Toista-luvuista: ”Toista tarkoittaa, että ollaan toisella kymmenellä.”',
        watch: 'Lukusanat kirjoitetaan yhteen, vaikka ne ovat pitkiä. Tällä tunnilla riittää, että oppilas tunnistaa ne. Pyydä häntä lukemaan ympyröimänsä sana ääneen eikä vain osoittamaan sitä.',
      },
    },
    '2:hundreds-chart-moves': {
      title: 'Hypyt satataulussa',
      objective: 'Oppilas liikkuu satataulussa nuolten mukaan ja tietää, että alas on kymmenen enemmän ja oikealle yksi enemmän.',
      routine: 'Heijasta satataulu ja peitä siitä kaikki paitsi luku 34. Oppilaat seuraavat mielessään opettajan ohjetta: alas, alas, oikealle. Missä olemme? Paljasta ruutu. Toisella tunnilla parit piirtävät ruutupaperille oman nuolireitin, kirjoittavat vain lähtöluvun ja antavat arvoituksen toiselle parille.',
      note: {
        mistake: 'Nuoli alas ymmärretään vähentämiseksi, koska ”alas” tuntuu pienenevän. Rivin reunalla oppilas jatkaa seinän läpi: 40:stä oikealle on hänestä 50.',
        words: 'Sano suunta ja lukujen muutos yhdessä: ”Alas, kymmenen lisää. Mikä luku on 34:n alapuolella?” Jos taulu on esillä, sormi pysyy siinä koko ajan.',
        watch: 'Lukuarvoituksessa kaksi nuolta vie samaan ruutuun. Riittääkö oppilaalle yksi, ja käyttääkö hän toista tarkistukseen? Anna peiteltyä taulua vasta sitten, kun liikkuminen näkyvällä taululla sujuu.',
      },
    },
    '2:number-line-not-from-zero': {
      title: 'Lukusuora, joka ei ala nollasta',
      objective: 'Oppilas sijoittaa luvun lukusuoralle, joka alkaa muusta luvusta kuin nollasta, ja päättelee välien koon.',
      routine: 'Vedä naru luokan poikki ja ripusta päihin kortit 40 ja 60. Anna oppilaille luvut 50, 45, 58 ja 41, ja jokainen kiinnittää omansa pyykkipojalla. Mistä tiedät paikan? Vaihda sitten päihin 0 ja 100: mitkä kortit pitää siirtää, ja mihin suuntaan ne liikkuvat?',
      note: {
        mistake: 'Oppilas alkaa laskea vasemmasta reunasta yhdestä eikä katso, mikä luku siinä lukee. Täydennettävässä suorassa hän olettaa, että jokainen väli on yksi tai kymmenen.',
        words: 'Ennen kynää: ”Mistä luvusta suora alkaa ja mihin se päättyy? Montako hyppyä on kahden merkityn luvun välissä?”',
        watch: 'Käyttääkö oppilas lähintä merkittyä lukua? Luku 59 löytyy nopeimmin 60:stä taaksepäin. Puuttuvien lukujen arkilla väli on joka suorassa eri: pyydä kertomaan se ennen täyttämistä.',
      },
    },
    '2:odd-even': {
      title: 'Parilliset ja parittomat luvut sataan asti',
      objective: 'Oppilas päättelee luvun viimeisestä numerosta, onko luku parillinen vai pariton, ja osaa perustella sen pareilla.',
      routine: 'Jaa ryhmille 12, 15, 20 ja 27 nappia. Jokainen ryhmä asettaa napit pareittain riviin ja kertoo, jäikö yksi yksin. Kirjatkaa luvut taululle kahteen sarakkeeseen. Lisätkää jokaiseen kasaan kymmenen nappia: vaihtoiko mikään luku saraketta? Siitä syntyy sääntö, että riittää katsoa ykkösiä.',
      note: {
        mistake: 'Oppilas katsoo ensimmäistä numeroa: 36 on hänestä pariton, koska siinä on kolmonen. Nollaan päättyvät luvut 40 ja 70 jäävät arvailun varaan.',
        words: 'Kysy parien kautta: ”Jos 36 oppilasta menee parijonoon, jääkö joku ilman paria?” Kymmenestä: ”Montako paria on yhdessä kymmenessä?”',
        watch: 'Sääntö on helppo oppia ulkoa. Pyydä muutama perustelemaan se napeilla tai piirtämällä. Jahtiarkilla sana PARITON on isolla: tarkista, etsiikö oppilas oikeita lukuja ennen kuin hän aloittaa.',
      },
    },
    // ---------- 2. Yhteen- ja vähennyslasku 0–100 ----------
    '1:mental-math-to-100': {
      title: 'Täysien kymmenten lisääminen ja vähentäminen',
      objective: 'Oppilas lisää ja vähentää täysiä kymmeniä ja huomaa, että ykköset pysyvät samoina.',
      routine: 'Rakenna kymppisauvoista ja ykköskuutioista luku 24. Oppilas lisää kaksi sauvaa, muut kirjoittavat luvun: 44. Sitten vielä yksi: 54. Mikä numeroista ei muuttunut koko aikana? Jatkakaa parin kanssa niin, että toinen lisää tai ottaa sauvoja ja toinen sanoo uuden luvun ennen kuin näkee sen.',
      note: {
        mistake: 'Kymmenet lisätään ykkösiin: 24 + 30 = 27 tai 57. Laskussa 80 − 30 oppilas sanoo 5, koska hän laski sauvat ja unohti, että ne ovat kymppejä.',
        words: 'Lue lasku kymmeninä: ”Kaksi kymppiä ja kolme kymppiä. Entä ne neljä ykköstä, lähtivätkö ne minnekään?”',
        watch: 'Helpompi arkki harjoittelee pelkkää vähentämistä. Tehkää sen kanssa muutama yhteenlasku sauvoilla, niin molemmat laskutavat tulevat tutuiksi. Osaako oppilas kertoa omin sanoin, miksi ykköset eivät muutu?',
      },
    },
    '1:bonds-to-100': {
      title: 'Parit sataan',
      objective: 'Oppilas täydentää luvun sataan täysillä kymmenillä ja nollaan tai viiteen päättyvillä luvuilla.',
      routine: 'Pari ottaa sadan ruudun ruudukon, jossa on kymmenen riviä. Toinen värittää 25 ruutua, toinen laskee valkoiset: ensin vajaan rivin loppuun, sitten täydet rivit. Kirjoittakaa pari 25 ja 75. Kokeilkaa omia lukuja ja kerätkää kaikki parit taululle: huomaatteko, mitä ykkösille käy?',
      note: {
        mistake: 'Luvun 35 pariksi tulee 75: kymmenet täydennetään sataan ja ykköset vielä erikseen kymmeneen, jolloin kokonaisuus on 110. Virhe toistuu lähes joka luokassa.',
        words: 'Ohjaa kaksi askelta: ”Paljonko puuttuu seuraavaan kymmeneen? Entä siitä sataan?” Tarkistus: ”Laske parisi yhteen. Tuliko tasan sata?”',
        watch: 'Vertaa kymppipareihin: 3 ja 7 auttaa lukuihin 30 ja 70. Jos sama virhe toistuu viitosluvuissa, palaa ruudukkoon, sillä siinä ylimääräinen kymmenen näkyy heti.',
      },
    },
    '1:mental-math-to-100#yhteenlasku-seuraavan-kymmenen-yli': {
      title: 'Yhteenlasku seuraavan kymmenen yli',
      objective: 'Oppilas laskee laskun 47 + 6 hyppäämällä ensin seuraavaan täyteen kymmeneen ja sitten loput.',
      routine: 'Teippaa lattiaan lukusuora 20–40. Oppilas seisoo luvussa 28 ja saa laskettavaksi + 6. Ensimmäinen hyppy vie kolmeenkymmeneen, toinen on se, mitä jäi. Luokka kirjoittaa molemmat hypyt vihkoon. Tehkää kolme laskua niin, että hyppyjen pituudet vaihtuvat, ja antakaa sitten parille oma lasku.',
      note: {
        mistake: 'Oppilas hyppää kymmeneen oikein mutta lisää sen jälkeen vielä koko luvun: 28 + 2 + 6. Tai toinen hyppy arvataan, koska kuuden hajotelma ei tule mieleen.',
        words: 'Peitä loput laskusta kädellä: ”28 ja mitä on 30? Sinulla oli kuusi. Käytit kaksi. Paljonko on vielä taskussa?”',
        watch: 'Taito nojaa kahteen vanhaan asiaan, kymmenen täydentämiseen ja luvun hajottamiseen. Kun lasku takkuaa, katso kumpi niistä pettää. Yhdeksän kohdalla joku voi lisätä kymmenen ja ottaa yhden pois: hyvä keino.',
      },
    },
    '1:open-number-line': {
      title: 'Laske tyhjällä lukusuoralla',
      objective: 'Oppilas piirtää tyhjälle lukusuoralle omat hyppynsä ja laskee niiden avulla yhteen- ja vähennyslaskuja.',
      routine: 'Piirrä taululle viiva ilman lukuja ja kirjoita laskuksi 38 + 25. Kolme oppilasta näyttää omat hyppynsä: joku lisää ensin kymmenen, joku yhden täyteen kymmeneen. Kaikki päätyvät samaan lukuun. Mikä reitti oli lyhin? Laskekaa sitten 52 − 27 toiseen suuntaan ja verratkaa hyppyjä parin kanssa.',
      note: {
        mistake: 'Vähennyslaskussa hypyt lähtevät oikealle. Osa yrittää piirtää kaikki välit yhden kokoisina, ja viiva loppuu kesken.',
        words: 'Muistuta, ettei viiva ole viivain: ”Hyppyjen ei tarvitse olla oikean mittaisia. Kirjoita kaaren päälle, montako hyppäsit, ja alle, mihin tulit.”',
        watch: 'Kerää kolme erilaista ratkaisua samasta laskusta ja aseta ne vierekkäin. Tyhjä lukusuora paljastaa ajattelun: jos oppilas hyppää ykkönen kerrallaan, auta häntä yhdistämään hypyt kymmeneksi.',
      },
    },
    '1:mental-math-to-100#kymmenet-ja-ykkoset-erikseen': {
      title: 'Kymmenet ja ykköset erikseen',
      objective: 'Oppilas laskee kaksinumeroiset luvut yhteen niin, että kymmenet ja ykköset lasketaan ensin erikseen.',
      routine: 'Jokainen saa lapun, jossa on kaksinumeroinen luku, ja rakentaa sen kympeistä ja ykkösistä. Kaksi oppilasta yhdistää kasansa: toinen siirtää kaikki kympit yhteen, toinen ykköset. Kirjoittakaa kolme riviä: kymmenet, ykköset ja molemmat yhteensä. Vaihtakaa paria ja laskekaa uusi pari lukuja.',
      note: {
        mistake: 'Kun ykkösistä tulee yli kymmenen, ne kirjoitetaan sellaisenaan perään: 39 + 19 = 418. Toinen virhe on, että viimeinen yhteenlasku jää tekemättä ja vastaukseksi kelpaa kymmenten summa.',
        words: 'Lue osat ääneen: ”Neljäkymmentä ja kahdeksantoista. Paljonko se on yhteensä?” Järkevyydestä: ”Voiko 39 ja 19 olla yli neljäsataa?”',
        watch: 'Tämä tapa sopii yhteenlaskuun mutta johtaa vähennyslaskussa helposti harhaan, sillä ykkösistä ei aina voi ottaa. Siihen palataan jakson lopussa, joten älä vielä neuvo sitä vähennyslaskuun.',
      },
    },
    '2:add-with-blocks': {
      title: 'Kymmenylitys: vaihda kymmenen ykköstä kymmeneksi',
      objective: 'Oppilas laskee yhteen kaksinumeroisia lukuja ja vaihtaa kymmenen ykköstä yhdeksi kymmeneksi.',
      routine: 'Pelatkaa pankkia: parilla on kymppisauvoja ja ykköskuutioita, ja kahdella nopalla heitetään lisää ykkösiä. Heti kun ykkösiä on kymmenen, ne viedään pankkiin ja tilalle saa yhden sauvan. Toisella tunnilla sama piirretään: viiva on kymppi, piste on ykkönen. Kymmenen pistettä ympyröidään ja viereen piirretään uusi viiva.',
      note: {
        mistake: 'Uusi viiva piirretään, mutta ympyröidyt kymmenen pistettä lasketaan silti mukaan. Toinen oppilas ympyröi pisteet ja unohtaa piirtää viivan, jolloin summa on kymmenen liian pieni.',
        words: 'Vaihto on reilu kauppa: ”Annoit kymmenen ykköstä. Mitä sait tilalle? Ovatko ne ykköset vielä sinulla?”',
        watch: 'Palikka-arkin laskuissa ei tule vaihtoa lainkaan, joten se sopii ensimmäisen tunnin alkuun. Piirtoarkilla vaihto tulee joka laskussa. Haastavammalla arkilla kahdessa laskussa ei vaihdeta: huomaako oppilas sen itse?',
      },
    },
    '2:subtract-with-blocks': {
      title: 'Vähennyslasku: riko yksi kymmenen',
      objective: 'Oppilas vähentää kaksinumeroisia lukuja ja vaihtaa yhden kymmenen ykkösiksi, kun ykköset eivät riitä.',
      routine: 'Rakentakaa 32 tikuista: kolme nippua ja kaksi irtotikkua. Kaveri pyytää viisi tikkua. Mistä ne saadaan? Avatkaa yksi nippu ja laskekaa irtotikut uudelleen. Toisella tunnilla kirjoita taululle kuusi laskua, ja luokka päättää käsimerkillä ennen laskemista, pitääkö nippu avata vai riittävätkö ykköset.',
      note: {
        mistake: 'Pienempi numero vähennetään aina suuremmasta: 32 − 15 = 23, koska 5 − 2 on 3. Oppilas kiertää ongelman, eikä vastaus tunnu hänestä oudolta.',
        words: 'Palaa tikkuihin: ”Sinulla on kaksi irtotikkua. Voitko antaa niistä viisi? Mitä teet?” Vaihdon jälkeen: ”Montako nippua on nyt, montako irtotikkua?”',
        watch: 'Arkin kysymys ”Riittävätkö ykköset?” on tunnin ydin, ja vastaus voi olla myös kyllä. Palikka-arkin laskuissa mitään ei tarvitse rikkoa, joten se sopii ensimmäisen tunnin alkuun lämmittelyksi.',
      },
    },
    // ---------- 3. Sanalliset tehtävät 0–100 ----------
    '2:two-step-word-problems': {
      title: 'Palkkimalli auttaa',
      objective: 'Oppilas merkitsee palkkimalliin tehtävän luvut ja kysymysmerkin ja valitsee mallin avulla laskun.',
      routine: 'Leikkaa paperisuikaleesta pitkä palkki ja taita se kahteen osaan. Kerro tarina: korissa on 32 omenaa, joku tuo lisää, ja nyt niitä on 57. Oppilaat laittavat lukulaput ja kysymysmerkin palkin päälle: mikä on kokonaisuus, mitkä ovat osat? Kertokaa sitten uusi tarina samaan palkkiin.',
      note: {
        mistake: 'Oppilas etsii tarinasta sanan ”lisää” ja laskee 32 + 57, vaikka lisätty määrä on juuri se, mitä kysytään. Suurin luku päätyy palkissa osan paikalle.',
        words: 'Ennen laskua: ”Kerro tarina omin sanoin ilman lukuja. Mitä emme vielä tiedä?” Palkista: ”Mihin tulee kaikki yhteensä?”',
        watch: 'Pyydä näyttämään kysymysmerkin paikka ennen kuin mitään lasketaan. Kun se on oikein, laskutapa löytyy yleensä itsestään. Malli kannattaa täyttää myös silloin, kun oppilas sanoo tietävänsä vastauksen jo.',
      },
    },
    '2:two-step-word-problems#vertaa-kuinka-paljon-enemman': {
      title: 'Vertaa: kuinka paljon enemmän?',
      objective: 'Oppilas vertaa kahta määrää kahden palkin avulla ja laskee niiden eron.',
      routine: 'Kaksi oppilasta rakentaa tornit: toisessa on 14 palikkaa, toisessa 9. Asettakaa tornit kyljelleen vierekkäin niin, että päät ovat tasan. Mitkä palikat ovat ylimääräisiä? Ne ovat ero. Piirtäkää torneista kaksi palkkia vihkoon ja merkitkää ero katkoviivalla. Keksikää parille uusi vertailu omista tavaroista.',
      note: {
        mistake: 'Sana ”enemmän” saa oppilaan laskemaan luvut yhteen. Haastavammalla arkilla lause on käännetty: jos punaisessa on 48 vähemmän kuin sinisessä, sinisessä on enemmän, eikä silloin vähennetä.',
        words: 'Kysy aina ensin: ”Kummassa on enemmän?” Vasta sitten: ”Paljonko pitää lisätä pienempään, jotta määrät ovat samat?”',
        watch: 'Kaksi oikeaa kysymystä elää rinnakkain, ”kuinka paljon enemmän” ja ”kuinka paljon vähemmän”, ja ero on sama luku. Huomaako oppilas sen? Pyydä piirtämään pidempi palkki sille, jolla on enemmän.',
      },
    },
    '2:two-step-word-problems#kaksi-vaihetta': {
      title: 'Kaksi vaihetta',
      objective: 'Oppilas ratkaisee sanallisen tehtävän kahdessa vaiheessa ja käyttää ensimmäistä vastausta seuraavassa laskussa.',
      routine: 'Näytelkää tarina bussista: kyydissä on 25 matkustajaa, pysäkillä kyytiin nousee 12 ja seuraavalla jää pois 8. Joka pysäkillä kuljettaja kirjoittaa taululle uuden luvun. Miksi ensimmäinen vastaus tarvitaan toiseen laskuun? Toisella tunnilla parit kirjoittavat oman kahden pysäkin tarinan ja vaihtavat sen toisen parin kanssa.',
      note: {
        mistake: 'Laskeminen loppuu ensimmäiseen vastaukseen, koska paperilla on jo jokin luku. Toinen tapa eksyä on aloittaa jälkimmäinen lasku uudestaan tarinan alkuluvusta.',
        words: 'Jaa tarina kahteen: ”Mitä tapahtuu ensin? Montako niitä on sen jälkeen? Mitä tapahtuu sitten?” Lopuksi: ”Lue kysymys uudelleen. Vastaako lukusi siihen?”',
        watch: 'Helpommalla ja perusarkilla vaiheet a ja b ovat valmiina, haastavammalla oppilas jakaa tarinan itse. Jos kaksi samansuuntaista muutosta yhdistetään yhdeksi laskuksi, se on oikein. Pyydä silloin perustelu.',
      },
    },
    '2:two-step-word-problems#kysymys-lasku-ja-vastaus': {
      title: 'Kysymys, lasku ja vastaus',
      objective: 'Oppilas keksii puuttuvan kysymyksen, kirjoittaa laskun ja vastaa kokonaisella lauseella tai yksikön kanssa.',
      routine: 'Kirjoita taululle vain tilanne: ”Laatikossa on 43 porkkanaa. Toivo tuo vielä 25.” Mitä tästä voi kysyä? Kerää ainakin kolme kysymystä ja merkitkää, mihin niistä tarina antaa vastauksen. Sitten jokainen pari kirjoittaa ruutupaperille kolme otsikkoa: kysymys, lasku ja vastaus, ja täyttää ne omasta tilanteestaan.',
      note: {
        mistake: 'Puuttuvan kysymyksen tilalle kirjoitetaan vastaus tai lasku. Jotkut keksivät kysymyksen, johon tilanteessa ei ole tietoa, esimerkiksi paljonko porkkanat maksoivat.',
        words: 'Anna alku: ”Kuinka monta…” Sitten: ”Löytyykö vastaus näistä luvuista?” Vastauksesta: ”Kuusikymmentäkahdeksan mitä?”',
        watch: 'Pelkkä luku ei vielä vastaa kysymykseen: 68 porkkanaa on vastaus, 68 ei ole. Helpommalla arkilla kysymykset ovat valmiina. Samaan tilanteeseen sopii monta kysymystä, joten lue oppilaan oma kysymys ennen kuin tarkistat laskun.',
      },
    },
    // ---------- 4. Kappaleet ja tasokuviot ----------
    '2:solids-in-real-life': {
      title: 'Kappaleet ympärillämme',
      objective: 'Oppilas tunnistaa kuution, suorakulmaisen särmiön, lieriön, kartion, pallon ja pyramidin arjen esineistä.',
      routine: 'Lähtekää kappalejahtiin: jokaisella ryhmällä on lista kuudesta kappaleesta, ja luokasta, käytävältä ja pihalta etsitään jokaiselle esimerkki. Pakkaukset voi tuoda pöydälle, muut piirretään. Kootkaa löydöt taululle. Mitä kappaletta löytyi eniten, ja miksi maitopurkin muoto on kaupassa kätevä?',
      note: {
        mistake: 'Kappaleesta käytetään tasokuvion nimeä: pallo on ”ympyrä” ja noppa ”neliö”. Kartio ja pyramidi menevät sekaisin, koska molemmissa on huippu.',
        words: 'Anna kappale käteen: ”Voiko tämän nostaa pöydältä? Silloin se on kappale. Millainen pohja sillä on, pyöreä vai kulmikas?”',
        watch: 'Arkilla ovat särmiö, pallo, kuutio ja lieriö; kartiota ja pyramidia harjoitellaan vain kappalejahdissa, joten etsikää niistä kunnon esimerkit. Jäätelötötterö on kartio, vaikka se on kärjellään. Hyväksy löydöt, joissa muoto on lähellä oikeaa, ja keskustelkaa, mikä kohta esineessä poikkeaa kappaleesta.',
      },
    },
    '2:3d-faces-edges-vertices': {
      title: 'Tahkot, särmät ja kärjet',
      objective: 'Oppilas laskee kappaleen tasaiset pinnat, särmät ja kärjet ja käyttää niistä oikeita nimiä.',
      routine: 'Rakentakaa kuutio tikuista ja muovailuvahapalloista: pallot ovat kärkiä, tikut särmiä. Laskekaa ne ennen kuin luettelette pinnat. Toisella tunnilla otetaan pahvilaatikko: merkitkää jokaiseen tahkoon numero, teipatkaa särmät värillisellä teipillä ja liimatkaa kärkiin tarrat. Täyttäkää taulukko kuutiosta, särmiöstä ja pyramidista.',
      note: {
        mistake: 'Kuvasta lasketaan vain se, mikä näkyy, ja kuutioon tulee kolme pintaa. Käsissä pyörivästä kappaleesta sama kärki tulee lasketuksi kahteen kertaan.',
        words: 'Sovi merkintä: ”Laita tarra siihen, minkä olet jo laskenut.” Sanoista: ”Särmässä kaksi tahkoa kohtaa. Kärjessä kohtaavat särmät. Näytä molemmat sormella.”',
        watch: 'Arkeilla lasketaan tasaiset pinnat ja kärjet, särmät vain rakentamalla. Lieriössä on kaksi tasaista pintaa, pallossa ei yhtään, ja nolla on oikea vastaus. Pyramidin pohja unohtuu helposti: kääntäkää se ympäri.',
      },
    },
    '2:cube-buildings-plans': {
      title: 'Rakennussuunnitelma kuutioista',
      objective: 'Oppilas lukee suunnitelmaa, jossa luku kertoo päällekkäisten kuutioiden määrän, ja piirtää suunnitelman rakennuksesta.',
      routine: 'Pari istuu selät vastakkain. Toinen rakentaa ruudukkopaperin päälle talon enintään kymmenestä kuutiosta ja kirjoittaa siitä suunnitelman lukuina. Toinen saa vain lapun ja rakentaa saman. Asettakaa talot vierekkäin: ovatko ne samanlaiset? Jos eivät, kumpi pitää korjata, suunnitelma vai talo?',
      note: {
        mistake: 'Suunnitelman luvut luetaan rakennuksen kuvana edestä, jolloin ylin rivi nousee ylimmäksi kerrokseksi. Takimmaisten kuutioiden alla olevat kuutiot jäävät laskematta.',
        words: 'Seiso kuutioiden yläpuolella: ”Nyt olet lintu. Mitä ruutuja näet, ja montako kuutiota kussakin on päällekkäin?” Edestä-sana osoittaa, mistä suunnasta rakennusta katsotaan.',
        watch: 'Laskeeko oppilas luvut yhteen saadakseen kuutioiden määrän vai rakentaako hän kaiken ensin? Molemmat ovat hyviä. Tyhjään ruutuun kuuluu nolla, ja sen kirjoittaminen on helppo unohtaa.',
      },
    },
    '2:draw-shapes-on-grid': {
      title: 'Piirrä kuviot ruutupaperille',
      objective: 'Oppilas piirtää suorakulmion, neliön ja kolmion ruutupaperille annettujen mittojen mukaan ja nimeää ne tarkasti.',
      routine: 'Jokainen tarvitsee ruutuvihon, viivaimen ja terävän kynän. Opettaja sanelee: ”Suorakulmio, leveys yhdeksän ruutua ja korkeus neljä.” Merkitkää ensin neljä kärkeä pisteinä, vasta sitten sivut viivaimella. Vertailkaa parin kanssa päällekkäin ikkunaa vasten: osuvatko sivut kohdakkain? Lopuksi pari sanelee toiselle oman kuvion.',
      note: {
        mistake: 'Laskeminen alkaa ruudukon viivoista eikä ruuduista, ja sivu jää yhden ruudun liian lyhyeksi. Neliö nimetään suorakulmioksi, vaikka arkki pyytää tarkinta nimeä.',
        words: 'Kuljettakaa sormea sivua pitkin: ”Yksi ruutu, kaksi ruutua.” Nimestä: ”Ovatko kaikki sivut yhtä pitkät? Silloin sillä on oma, tarkempi nimi.”',
        watch: 'Neliö on suorakulmio, jonka sivut ovat yhtä pitkät, joten molemmat nimet pitävät paikkansa. Käyttääkö oppilas viivainta niin, että se pysyy paikallaan? Anna aikaa: siisti piirtäminen on tässä osa taitoa.',
      },
    },
    // ---------- 5. Kertolasku: kertotaulut 2, 5 ja 10 ----------
    '2:equal-groups-times': {
      title: 'Yhteenlaskusta kertolaskuun',
      objective: 'Oppilas näkee yhtä suuret ryhmät, laskee ne toistuvana yhteenlaskuna ja kirjoittaa niistä kertolaskun.',
      routine: 'Pyydä viisi oppilasta eteen: kuinka monta kättä? Kirjoita 2 + 2 + 2 + 2 + 2 ja sen alle 5 · 2, viisi kertaa kaksi. Jatkakaa sormilla ja tuolinjaloilla. Toisella tunnilla ryhmä asettaa lautasille palikoita niin, että joka lautasella on yhtä monta. Muut lukevat lautaset laskuna. Lopuksi yhdeltä lautaselta otetaan palikka pois: voiko tästä vielä kirjoittaa kertolaskun? Jokainen kirjoittaa yhden ryhmittelyn laskuna vihkoon.',
      note: {
        mistake: 'Kertolasku 2 · 4 lasketaan 2 + 4 = 6. Toinen oppilas laskee ryhmät mutta ei sitä, mitä niissä on, ja vastaa kaksi.',
        words: 'Lue piste sanoilla: ”Kaksi kertaa neljä, kaksi nelosta.” Osoita samalla renkaat: ”Montako ryhmää on? Montako on yhdessä?”',
        watch: 'Ensimmäinen luku kertoo ryhmien määrän, toinen ryhmän koon. Pidä kiinni samasta lukutavasta koko jakson ajan. Jos ryhmät ovat erisuuret, kertolasku ei sovi: osaako oppilas sanoa sen itse?',
      },
    },
    '2:arrays': {
      title: 'Rivit ja sarakkeet',
      objective: 'Oppilas lukee ruudukosta rivien määrän ja rivin pituuden ja kirjoittaa siitä kertolaskun.',
      routine: 'Etsikää luokasta rivejä ja sarakkeita: ikkunan ruudut, munakenno, värikynärasia. Sitten jokainen latoo napeista viisi riviä, joissa on kaksi nappia, ja sanoo laskun. Opettaja nostaa kortin 3 · 7, ja kaikki rakentavat sen. Kävelkää kierros: ovatko kaikkien ruudukot samassa asennossa? Lopuksi jokainen kirjoittaa yhden ruudukon laskuna vihkoon.',
      note: {
        mistake: 'Oppilas laskee kulmanapin kahteen kertaan ja saa riviin yhden liian vähän tai liikaa. Ruudukkoa valitessa hän ottaa ensimmäisen kuvan, jossa näkyy jompikumpi luvuista.',
        words: 'Vedä käsi riviä pitkin: ”Tämä on yksi rivi. Montako riviä on?” Sitten: ”Montako on yhdessä rivissä?” Kirjoittakaa luvut tässä järjestyksessä.',
        watch: 'Näillä arkeilla 3 · 5 on kolme riviä, joissa on viisi. Jos joku sanoo, että 5 · 3 on yhtä paljon, hän on oikeassa: siihen palataan heti seuraavalla tunnilla.',
      },
    },
    '3:commutative': {
      title: 'Vaihdannaisuus: 3 · 5 ja 5 · 3',
      objective: 'Oppilas huomaa, että kertolaskun lukujen paikan voi vaihtaa eikä tulo muutu.',
      routine: 'Jokainen värittää ruutupaperille kolme riviä, joissa on viisi ruutua, ja leikkaa kuvion irti. Kirjoittakaa sen taakse 3 · 5. Kääntäkää paperi kyljelleen: nyt rivejä on viisi ja jokaisessa kolme ruutua. Lisättiinkö ruutuja, otettiinko niitä pois? Kokeilkaa parin kanssa kahta omaa suorakulmiota.',
      note: {
        mistake: 'Oppilas laskee käännetyn ruudukon alusta asti uudelleen ja ihmettelee, että vastaus on sama. Jotkut yleistävät säännön myös vähennyslaskuun.',
        words: 'Käännä paperia edestakaisin: ”Mikä muuttui? Mikä pysyi?” Laskusta: ”Jos tiedät, että 3 · 5 on 15, mitä tiedät jo toisesta?”',
        watch: 'Kolme laatikkoa, joissa on neljä omenaa, on eri tilanne kuin neljä laatikkoa, joissa on kolme, vaikka omenoita on yhtä monta. Haastavammalla arkilla on isoja ruudukoita: niissä saa laskea rivin kerrallaan.',
      },
    },
    '3:times-tables': {
      title: 'Kahden kertotaulu',
      objective: 'Oppilas osaa kahden kertotaulun ja käyttää siihen tuplia.',
      routine: 'Seisokaa ringissä ja luetelkaa kahden välein: joka toinen luku kuiskataan, joka toinen sanotaan ääneen. Sitten yksi oppilas pyytää kuusi muuta eteen. Montako jalkaa? Toisella tunnilla tehdään laskukortit: etupuolella 7 · 2, takana 14. Pari harjoittelee ne läpi ja panee syrjään ne, jotka tulevat jo heti.',
      note: {
        mistake: 'Taulu osataan luetella alusta mutta yksittäistä laskua ei: 8 · 2 löytyy vain aloittamalla ykkösestä. Kertomisen tilalla näkyy vielä yhteenlasku, 9 · 2 = 11.',
        words: 'Muistuta tuplista: ”Kaksi kertaa seitsemän on tupla-seitsemän. Tiedät sen jo.” Jos laskut 7 · 2 ja 2 · 7 ovat vierekkäin, kysy, kumpi auttaa.',
        watch: 'Haastavammalla arkilla on myös laskuja, joissa kakkonen on edessä. Ne ratkeavat, kun lukujen paikkaa vaihtaa. Merkitse, mitkä laskut vievät vielä aikaa: usein ne ovat 6 · 2, 7 · 2, 8 · 2 ja 9 · 2.',
      },
    },
    '3:times-tables#kymmenen-ja-viiden-kertotaulu': {
      title: 'Kymmenen ja viiden kertotaulu',
      objective: 'Oppilas osaa kymmenen ja viiden kertotaulut ja huomaa, että 6 · 5 on puolet laskusta 6 · 10.',
      routine: 'Laskekaa ensin kymmenen sentin kolikoita ääneen: 10, 20, 30. Vaihtakaa tilalle viiden sentin kolikot. Montako viitosta tarvitaan, jotta rahaa on yhtä paljon kuin neljässä kympissä? Toisella tunnilla luetaan kellotaulua: minuuttiviisari hyppää viisi minuuttia numerosta toiseen, ja luokka sanoo kertolaskun jokaisesta hypystä.',
      note: {
        mistake: 'Kymmenen taulu opitaan temppuna ”lisää nolla”, eikä oppilas osaa kertoa, mitä 6 · 10 tarkoittaa. Viiden taulussa hypätään yhden luvun yli ja jatketaan siitä.',
        words: 'Kysy merkitystä: ”Kuusi kymppiä. Paljonko se on?” Viitosista: ”Tiedät, että 6 · 10 on 60. Puolet siitä on 6 · 5.”',
        watch: 'Kaikki viiden taulun tulot päättyvät nollaan tai viiteen. Huomaako oppilas, milloin tulee viitonen? Tehkää kymmenen taulu ensimmäisellä ja viiden taulu toisella tunnilla, älkää molempia samaan aikaan.',
      },
    },
  },
};
