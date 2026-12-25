'use strict';
/**
 * Opettajan muistiinpanot, matematiikka 2. luokka: murto-osat, kello ja aika, luvut 0–1 000, mittaaminen, raha
 * (Daily Teaching System, 2026-12-25). Ks. fi-math-2a.js.
 */
module.exports = {
  loc: 'fi',
  points: {
    // ---------- Puolikas, kolmasosa ja neljäsosa ----------
    '2:equal-shares-shapes': {
      title: 'Yhtä suuret osat ja puolikas',
      objective: 'Oppilas erottaa yhtä suuret osat erisuurista ja värittää kuviosta puolikkaan.',
      routine: 'Jokainen saa kolme samanlaista paperia ja taittaa ne kahtia, joka kerta eri tavalla: pitkittäin, poikittain ja kulmasta kulmaan. Leikatkaa yksi osa irti jokaisesta. Ovatko nämä kaikki puolikkaita, vaikka ne ovat erinäköisiä? Taittakaa sitten yksi paperi vinoon niin, että osat ovat erisuuret: miksi tämä ei kelpaa?',
      note: {
        mistake: 'Kaksi osaa riittää oppilaalle puolikkaaksi, vaikka toinen on suurempi. Arkin ympyröissä kaikki viivat lähtevät keskeltä, ja silti osat voivat olla erisuuria.',
        words: 'Sovita osat päällekkäin: ”Peittääkö toinen toisen kokonaan?” Kun kuviota ei voi leikata, kysy: ”Kumman palan ottaisit, jos tämä olisi pitsa? Onko väliä?”',
        watch: 'Samalla rivillä voi olla useita oikeita kuvioita. Tarkista, jatkaako oppilas etsimistä ensimmäisen jälkeen. Puolikas on puolikas myös silloin, kun väritetty puoli on oikealla tai alhaalla.',
      },
    },
    '2:equal-shares-shapes#kolmasosat-ja-neljasosat': {
      title: 'Kolmasosat ja neljäsosat',
      objective: 'Oppilas värittää kuviosta kolmasosia ja neljäsosia ja yhdistää kuvan murtolukuun.',
      routine: 'Taittakaa paperinauha neljään yhtä suureen osaan: ensin kahtia, sitten vielä kerran. Kirjoittakaa jokaiseen osaan 1/4. Kolmasosan taittaminen on vaikeampaa: rullatkaa nauha löyhästi ja litistäkää. Toisella tunnilla nauhoista tehdään arvoituksia: pari värittää kolme neljästä osasta, ja toinen kirjoittaa murtoluvun.',
      note: {
        mistake: 'Murtoluku luetaan väritettyinä ja värittämättöminä osina: kun kolme osaa neljästä on väritetty, oppilas kirjoittaa 3/1. Kolmasosaksi kelpaa hänelle mikä tahansa yksi pala.',
        words: 'Lue alhaalta ylös: ”Alempi luku kertoo, moneenko osaan kokonainen on jaettu. Ylempi luku kertoo, montako osaa on väritetty.”',
        watch: 'Laskeeko oppilas kaikki osat vai vain valkoiset? Kun kaksi neljästä on väritetty, joku sanoo, että se on puolet. Se on hieno huomio: anna hänen näyttää se muille taitetulla nauhalla.',
      },
    },
    '2:more-parts-smaller-parts': {
      title: 'Enemmän osia, pienemmät osat',
      objective: 'Oppilas vertaa murto-osia, kun ylempi luku on yksi, ja selittää, miksi kahdeksasosa on pienempi kuin neljäsosa.',
      routine: 'Leikatkaa neljä yhtä pitkää nauhaa. Yksi jää kokonaiseksi, muut taitetaan kahteen, neljään ja kahdeksaan osaan. Asettakaa ne allekkain ja etsikää yhden osan pituus jokaisesta. Kerro sitten: ”Saat yhden palan samaa mustikkapiirakkaa. Otatko kahdeksasosan vai neljäsosan?” Jokainen näyttää valintansa nauhasta.',
      note: {
        mistake: 'Kahdeksasosa tuntuu suuremmalta, koska kahdeksan on enemmän kuin neljä. Juuri tätä virhettä haastavampi arkki pyytää selittämään, eikä pelkkä oikea merkki siis vielä riitä.',
        words: 'Vie lukujen maailmasta piirakkaan: ”Mitä useampi syö, sitä pienempi pala. Onko kahdeksalla syöjällä suuremmat palat kuin neljällä?”',
        watch: 'Vertailu toimii vain, kun kokonaiset ovat yhtä suuret. Kokeile kysyä, voiko pienen pitsan puolikas olla pienempi kuin ison neljäsosa. Kaikki eivät ole valmiita tähän, mutta moni haluaa väitellä siitä.',
      },
    },
    '2:fraction-of-a-set': {
      title: 'Osa joukosta',
      objective: 'Oppilas jakaa joukon yhtä suuriin osiin ja kertoo, montako on puolet, kolmasosa tai neljäsosa.',
      routine: 'Kaksitoista oppilasta tulee eteen. Pyydä heistä puolet istumaan: montako jäi? Kokeilkaa samaa neljäsosalla: rivi jakautuu neljään yhtä suureen ryhmään, ja yksi ryhmä nostaa kätensä. Jatkakaa pöydillä napeilla: ota kolmasosa kuudesta, yhdeksästä ja viidestätoista.',
      note: {
        mistake: 'Neljäsosa ymmärretään neljäksi: kahdeksasta kuvasta ympyröidään neljä. Jotkut ympyröivät aina yhden kuvan, koska murtoluvun ylempi luku on yksi.',
        words: 'Muuta se jakamiseksi: ”Jaa kahdeksan kuvaa neljälle. Montako yksi saa? Se on neljäsosa.” Kynä piirtää rajat ryhmien väliin.',
        watch: 'Kuka huomaa itse, että neljäsosa kahdestatoista on 12 : 4? Haastavammalla arkilla ylempi luku on myös kaksi tai kolme: jaa ensin ryhmiin, ota sitten niin monta ryhmää. Oikeat ympyröinnit voivat näyttää erilaisilta, kunhan määrä täsmää.',
      },
    },
    // ---------- Kello ja ajan kuluminen ----------
    '1:time-set-hands#viisarit-vartit-ja-viiden-minuutin-valit': {
      title: 'Viisarit: vartit ja viiden minuutin välit',
      objective: 'Oppilas piirtää kellotauluun tunti- ja minuuttiviisarin viiden minuutin tarkkuudella.',
      routine: 'Asettukaa pihalla kellotauluksi: kaksitoista oppilasta seisoo ringissä ja pitää numerokortteja. Pitkä hyppynaru on minuuttiviisari, lyhyt tuntiviisari. Opettaja sanoo ajan, ja kaksi oppilasta vie narut paikoilleen. Kiertäkää koko rinki minuuttiviisarin perässä ja laskekaa viiden välein. Missä tuntiviisari on, kun kello on 2.45?',
      note: {
        mistake: 'Tuntiviisari piirretään täsmälleen numeron kohdalle, vaikka kello on varttia vaille. Viisarit vaihtavat pituutta, ja 8.15 muuttuu aivan toiseksi ajaksi.',
        words: 'Kuljeta minuuttiviisaria hitaasti opetuskellossa: ”Seuraa samalla tuntiviisaria. Liikkuuko se? Onko se 45 minuutin kohdalla jo lähellä seuraavaa numeroa?”',
        watch: 'Kellonaika kirjoitetaan suomeksi pisteellä, 7.45. Digitaalisessa kellossa samassa kohdassa on kaksoispiste: kerro, että aika on sama. Viiden minuutin arkin haastavammasta versiosta puuttuvat kellotaulun numerot, joten aloittakaa kahdestatoista ja kolmesta.',
      },
    },
    '2:time-5-min-quarter': {
      title: 'Varttia vaille, vartti yli ja muut ajat',
      objective: 'Oppilas lukee kellotaululta ajan viiden minuutin tarkkuudella ja sanoo sen myös sanoilla vartti yli ja varttia vaille.',
      routine: 'Taita paperilautanen neljään osaan ja leikkaa se kelloksi. Jokainen neljännes on vartti. Sanokaa aikoja kahdella tavalla: 4.45 ja varttia vaille viisi. Toisella tunnilla tehdään aikaparit korteista: toisessa on kellotaulu, toisessa lause ”kymmentä yli viisi”. Parit etsivät toisensa liikkumalla ja asettuvat riviin aamusta iltaan.',
      note: {
        mistake: 'Varttia vaille yhdeksän luetaan ajaksi 9.45, koska yhdeksän kuuluu lauseeseen. Numero, jota minuuttiviisari osoittaa, luetaan minuutteina: neljän kohdalla on hänestä neljä yli.',
        words: 'Kysy, mitä kohti ollaan menossa: ”Onko kello jo yhdeksän? Paljonko siihen puuttuu?” Minuuteista: ”Laske viiden välein kahdestatoista tähän asti.”',
        watch: 'Suomessa puoli kolme on 2.30, ei 3.30. Pyydä oppilasta sanomaan arkin ajat myös puhekielellä. Arkin ”Paljonko kello on?” haastavammalla kellotaululla ei ole numeroita, ja silloin näkyy, lukeeko oppilas viisarien asentoa vai pelkkiä numeroita.',
      },
    },
    '3:time-12-24': {
      title: 'Kello 8 vai 20? Aamun ja illan ajat',
      objective: 'Oppilas muuttaa iltapäivän ja illan kellonajat 24 tunnin muotoon ja takaisin.',
      routine: 'Piirtäkää taululle vuorokausi pitkänä janana, jossa on luvut 0–24. Jokainen kiinnittää siihen lapun: herään, syön koulussa, harrastan, menen nukkumaan. Mitä kaikkea tapahtuu kello 8 ja mitä kello 20? Etsikää sitten bussiaikataulusta kolme aikaa ja sanokaa ne niin kuin arjessa puhutaan. Muuttakaa yhdessä vielä kolme aikaa: 3 iltapäivällä, 6 illalla ja puoli yhdeksän illalla.',
      note: {
        mistake: 'Oppilas lisää kaksitoista myös aamun aikoihin, tai hän vähentää kymmenen: 16.30 on hänestä puoli seitsemän illalla. Kello 7.30 illalla jää muotoon 7.30.',
        words: 'Aloita vuorokaudenajasta: ”Onko se ennen puoltapäivää vai sen jälkeen? Jos jälkeen, mitä tapahtuu kellolle kahdentoista jälkeen: kolmetoista, neljätoista…”',
        watch: 'Osa ajoista voi olla oppilaille vieraita, sillä arjessa puhutaan kolmesta eikä viidestätoista. Kysy, missä he näkevät ajan 15.00. Merkitkää omaan lukujärjestykseen koulupäivän päättyminen molemmilla tavoilla.',
      },
    },
    '2:calendar': {
      title: 'Kalenterin lukeminen',
      objective: 'Oppilas etsii kalenterista viikonpäivän ja päivämäärän ja laskee, mikä päivä on viikon päästä.',
      routine: 'Ottakaa esiin luokan oikea kalenteri ja tämä kuukausi. Merkitkää syntymäpäivät, retki ja kirjastopäivä. Kysy: montako yötä retkeen on, mikä viikonpäivä on kuukauden viimeinen päivä? Pari kirjoittaa kaksi omaa kysymystä lapuille, ja laput kiertävät luokassa kalenterin kanssa.',
      note: {
        mistake: 'Viikon päästä oleva päivä haetaan seitsemän ruutua oikealle, ja laskeminen katkeaa rivin loppuun. Lähtöpäivä lasketaan mukaan, jolloin tulos on päivän pielessä.',
        words: 'Näytä sarake: ”Kaikki nämä ovat torstaita. Mitä tapahtuu, kun menet yhden rivin alaspäin?” Lukekaa päivämäärät ääneen: 8, 15, 22.',
        watch: 'Ensimmäisellä perusarkilla kuukausi alkaa maanantaina, toisella vasta lauantaina. Useimmat kuukaudet alkavat kesken viikon, ja silloin tyhjät ruudut alussa hämmentävät. Käyttääkö oppilas sarakkeita vai laskeeko hän päiviä yksitellen? Sarakkeessa luku kasvaa aina seitsemällä.',
      },
    },
    '3:elapsed-duration': {
      title: 'Kuinka kauan se kestää?',
      objective: 'Oppilas laskee ajan kulumisen kahden kellonajan välillä hyppäämällä ensin seuraavaan tasatuntiin.',
      routine: 'Mitatkaa päivän aikana kolme asiaa: välitunti, ruokailu ja yksi oppitunti. Kirjoittakaa taululle alkamisaika ja päättymisaika. Piirtäkää jokaisesta jana ja kaksi hyppyä: ensin tasatuntiin, sitten loppuun. Mikä kesti pisimpään, ja vastasiko se sitä, miltä tuntui?',
      note: {
        mistake: 'Kellonajat vähennetään toisistaan niin kuin tavalliset luvut: 9.40–10.25 on ”85”. Oppilas unohtaa, että tunnissa on kuusikymmentä minuuttia eikä sata.',
        words: 'Pysähdy tasatuntiin: ”Paljonko on 9.40:stä kymmeneen? Entä kymmenestä eteenpäin?” Kirjoita minuutit hyppyjen päälle ja laske ne yhteen.',
        watch: 'Helpommalla arkilla lasketaan minuuttiviisarin hyppyjä kellotaululta. Haastavammalla kuljetaan taaksepäin ja yli tunnin. Se sopii oppilaalle, jolle eteenpäin laskeminen on jo helppoa. Anna oman jananpiirtämisen jatkua.',
      },
    },
    // ---------- Luvut 0–1 000 ----------
    '2:read-build-3-digit': {
      title: 'Sadat, kymmenet ja ykköset',
      objective: 'Oppilas rakentaa ja lukee kolminumeroisen luvun satoina, kymmeninä ja ykkösinä.',
      routine: 'Tehkää sata yhdessä: kymmenen kymmenen tikun nippua sidotaan yhdeksi isoksi. Montako tikkua se on? Rakentakaa sadan ruudun levyistä, sauvoista ja kuutioista luku 235. Toisella tunnilla parit heittävät noppaa kolme kertaa ja sijoittavat numerot satojen, kymmenten ja ykkösten paikalle. Kumpi saa suuremman luvun, ja mihin kuutonen kannatti panna?',
      note: {
        mistake: 'Luku kirjoitetaan niin kuin se kuullaan: kaksisataakolmekymmentäviisi on 200305. Tyhjä paikka jätetään pois, jolloin 407 on 47.',
        words: 'Paikka kerrallaan: ”Montako sataa? Montako kymmentä niiden lisäksi? Montako ykköstä?” Tyhjästä: ”Mitä kirjoitat, jos kymmeniä ei ole yhtään?”',
        watch: 'Kaikki saavat saman arkin, koska tämä on ensimmäinen kurkistus sataa suurempiin lukuihin. Kuka tarvitsee palikat, rakentaa ensin. Lukua luettaessa sadat, kymmenet ja ykköset sanotaan yhteen: kaksisataakolmekymmentäviisi.',
      },
    },
    '2:expanded-form-digit-value': {
      title: 'Hajota ja kokoa luku',
      objective: 'Oppilas hajottaa luvun satoihin, kymmeniin ja ykkösiin ja kokoaa sen takaisin.',
      routine: 'Tee paperista kolmen levyisiä kortteja: 600, 70 ja 2. Kun ne asetetaan päällekkäin oikeat reunat tasan, näkyy 672. Vetäkää kortit erilleen: missä nollat olivat piilossa? Parit rakentavat luvun kaverin sanelemista osista, myös silloin, kun osat sanotaan väärässä järjestyksessä.',
      note: {
        mistake: 'Numeron arvo jää huomaamatta: 672 on oppilaasta 6 + 7 + 2. Haastavammalla arkilla osat ovat sekaisin, ja 7 + 500 + 80 kirjoitetaan 758.',
        words: 'Osoita numeroa: ”Onko tämä seitsemän vai seitsemänkymmentä?” Kokoamisesta: ”Mikä osa kertoo sadat? Kirjoita se ensin paikalleen.”',
        watch: 'Helpompi arkki tekee saman kaksinumeroisilla luvuilla, ja se on hyvä paikka tarkistaa perusta. Jos jokin osa puuttuu, kuten haastavamman arkin laskussa 50 + 600, kirjoittaako oppilas ykkösten paikalle nollan?',
      },
    },
    '2:compare-order-3-digit': {
      title: 'Vertaa ja järjestä lukuja tuhanteen asti',
      objective: 'Oppilas vertaa kolminumeroisia lukuja satojen, kymmenten ja ykkösten mukaan ja järjestää neljä lukua.',
      routine: 'Neljä oppilasta saa luvut 386, 652, 217 ja 843 ja asettuu riviin pienimmästä suurimpaan puhumatta. Luokka tarkistaa. Vaihda sitten lukuihin 450, 405, 540 ja 504: nyt sadat eivät riitä. Mitä katsotaan seuraavaksi? Lopuksi jokainen keksii luvun, joka mahtuu kahden kaverin väliin.',
      note: {
        mistake: 'Vertailu alkaa väärästä päästä: 269 on oppilaasta suurempi kuin 371, koska lopussa on yhdeksän. Järjestettäessä unohtuu, että ykkönen tarkoittaa pienintä.',
        words: 'Ohjaa vasemmalta oikealle: ”Vertaa ensin satoja. Ovatko ne yhtä suuret? Silloin katsotaan kymmeniä.” Merkistä: ”Kärki osoittaa pienempään.”',
        watch: 'Yhdessä parissa luvut ovat samat, ja oikea merkki on =. Moni valitsee sen vasta viimeisenä. Parit 157 ja 188 sekä 880 ja 854 vaativat jo kymmenten vertailua: pyydä perustelu juuri niistä.',
      },
    },
    '2:hundred-more-less': {
      title: 'Sata enemmän, sata vähemmän',
      objective: 'Oppilas sanoo luvun, joka on sata enemmän tai sata vähemmän, ja huomaa, mikä numero muuttuu.',
      routine: 'Rakentakaa satalevyistä, sauvoista ja kuutioista luku 358. Yksi oppilas lisää levyn, toinen ottaa kaksi pois, ja muut kirjoittavat joka kerta uuden luvun allekkain vihkoon. Ympyröikää numero, joka vaihtui. Ennustakaa: mitä tapahtuu, jos levyn sijasta lisätään sauva? Kokeilkaa ja verratkaa.',
      note: {
        mistake: 'Sadan sijasta lisätään kymmenen: 358 + 100 on 368. Haastavammalla arkilla vaikeimpia ovat luvut 107 ja 198, koska sadan vähentäminen vie sadat kokonaan pois.',
        words: 'Peitä kymmenet ja ykköset kahdella sormella: ”Montako sataa tässä on? Montako niitä on, kun saat yhden lisää? Nosta sormet pois ja lue luku.”',
        watch: 'Kun haastavammalla arkilla 107:stä otetaan sata, jäljelle jää 7, ei 007. Miettikää yhdessä, miksi nollat jäävät kirjoittamatta. Lopuksi voi kysyä luvusta 900: mikä on sata enemmän? Siitä tulee tuhat.',
      },
    },
    // ---------- Pituus, massa ja tilavuus ----------
    '2:estimate-lengths': {
      title: 'Metri ja senttimetri: arvioi ja mittaa',
      objective: 'Oppilas arvioi pituuden ennen mittaamista, mittaa sen senttimetreinä ja tietää, että metri on sata senttimetriä.',
      routine: 'Leikatkaa narusta metrin pätkä jokaiselle parille. Etsikää luokasta kolme asiaa, jotka ovat naruun verrattuna yhtä pitkiä, lyhyempiä ja pidempiä. Toisella tunnilla tehdään mittaustaulukko: esine, arvio, mitta. Aloittakaa pulpetin leveydestä ja omasta kyynärvarresta. Osuivatko viimeiset arviot lähemmäs kuin ensimmäiset?',
      note: {
        mistake: 'Mittaaminen aloitetaan viivaimen reunasta tai ykkösestä eikä nollasta. Muunnoksessa 1 m 5 cm kirjoitetaan 15 cm, koska luvut liitetään peräkkäin.',
        words: 'Ennen mittaamista: ”Mihin kohtaan esineen alku tulee? Näytä nolla.” Muunnoksesta: ”Yksi metri on sata senttiä. Sata ja viisi, paljonko se on?”',
        watch: 'Arvio saa mennä pieleen, eikä sitä korjata jälkikäteen. Tulosta arkki täydessä koossa, muuten nauhojen mitat eivät täsmää. Viivaimessa voi olla tyhjää ennen nollaa: tarkistakaa omat viivaimet.',
      },
    },
    '2:compare-lengths': {
      title: 'Sanallisia tehtäviä pituuksista',
      objective: 'Oppilas ratkaisee pituuksiin liittyviä sanallisia tehtäviä palkkimallin avulla ja merkitsee vastaukseen yksikön.',
      routine: 'Pari ottaa kaksi kaulahuivia tai narua ja levittää ne vierekkäin lattialle, päät tasan. Mitatkaa molemmat ja laskekaa ero, sitten mitatkaa ero suoraan. Saatteko saman? Piirtäkää sama kahtena palkkina ja kirjoittakaa mitat niihin. Mikä muuttuu, jos narut solmitaan peräkkäin?',
      note: {
        mistake: 'Pidemmän pituus ja ero vaihtuvat. Haastavammalla arkilla ”13 cm pidempi” luetaan huivin koko pituudeksi. Vastauksesta jää yksikkö pois, vaikka tehtävissä on sekä metrejä että senttimetrejä.',
        words: 'Piirtäkää ennen laskua: ”Kumpi on pidempi, vihreä vai keltainen? Mihin kohtaan mallia kysymysmerkki tulee?” Lopuksi: ”30 mitä?”',
        watch: 'Järki mukaan: voiko kaulahuivi olla 99 metriä? Pyydä oppilasta sanomaan vastaus kokonaisena lauseena, jolloin mahdottomat pituudet paljastuvat hänelle itselleen.',
      },
    },
    '2:mass-grams': {
      title: 'Kilogramma: punnitse ja vertaa',
      objective: 'Oppilas vertaa esineiden painoa, lukee vaa’asta kilogrammat ja arvioi, painaako esine alle vai yli kilon.',
      routine: 'Tuo luokkaan litran maitotölkki tai kilon sokeripaketti: siinä on noin yksi kilo. Jokainen pitää sitä toisessa kädessä ja reppuaan, kirjaa tai kenkää toisessa. Kumpi on painavampi? Lajitelkaa esineet kolmeen kasaan: alle kilon, noin kilon, yli kilon. Tarkistakaa vaa’alla ne, joista ette olleet yhtä mieltä.',
      note: {
        mistake: 'Iso esine arvioidaan aina painavammaksi: ilmapallo voittaa kiven. Helpomman arkin vaakakuvassa ylempi kuppi näyttää oppilaasta voittajalta, koska se on korkealla.',
        words: 'Anna käsien olla vaaka: ”Kumpi käsi painuu alas? Siinä on painavampi.” Punnuksista: ”Molemmilla puolilla on yhtä paljon. Laske tämän puolen punnukset.”',
        watch: 'Arjessa puhutaan painosta, ja kilogrammasta sanotaan kilo. Mainitse molemmat sanat. Haastavamman arkin päättelytehtävässä koiran ja kanin paino lasketaan kissasta: lukeeko oppilas vihjeen loppuun asti?',
      },
    },
    '2:mass-grams#gramma-lue-vaaka': {
      title: 'Gramma: lue vaaka',
      objective: 'Oppilas laskee punnuksista, montako grammaa esine painaa, ja tietää, että kilo on tuhat grammaa.',
      routine: 'Kokeilkaa keittiövaakaa. Mikä painaa noin 10 grammaa, mikä 100, mikä 500? Ryhmä punnitsee kynän, omenan ja penaalin ja kirjoittaa ensin arvionsa. Laskekaa sadan gramman punnuksia: 100, 200, 300… Kymmenen niitä on tuhat grammaa eli yksi kilo. Rakentakaa sitten muovailuvahasta pallo, jonka pitäisi painaa tasan 100 grammaa, ja korjatkaa sitä, kunnes vaaka on samaa mieltä.',
      note: {
        mistake: 'Punnuksista lasketaan kappaleet: kaksi punnusta on ”2 g”. Kun mukana on 50, summa 200 + 50 muuttuu luvuksi 700, koska viitonen lisätään satoihin.',
        words: 'Aloita suurimmasta: ”Kaksisataa. Entä tämä mukaan? Ja vielä viisikymmentä?” Merkitse laskettu punnus viivalla.',
        watch: 'Haastavammalla arkilla punnuksia on useita, ja summa nousee yli kahdeksansadan. Kuvien painot ovat keksittyjä: jos joku huomaa, ettei päärynä oikeasti paina niin paljon, punnitkaa oikea.',
      },
    },
    '2:read-jugs': {
      title: 'Desilitra: lue mitta-astia',
      objective: 'Oppilas lukee mitta-astiasta desilitrat, myös silloin, kun kaikkia lukuja ei ole merkitty.',
      routine: 'Ottakaa läpinäkyvä litran mitta, desilitran mitta ja vettä. Kaadetaan desilitra kerrallaan, ja luokka lukee joka kerta, mihin vesi yltää. Kokeilkaa myös niin, että silmä on veden pinnan yläpuolella: näyttääkö luku samalta? Yksi pari kaataa piilossa jonkin määrän, ja muut lukevat sen.',
      note: {
        mistake: 'Merkitsemätön viiva luetaan lähimmäksi luvuksi: vesi on 6:n ja 8:n välissä, ja oppilas vastaa kuusi. Hän olettaa myös, että jokainen viiva on yksi, vaikka asteikko vaihtuu.',
        words: 'Tutkikaa asteikko ennen vettä: ”Tästä tähän on kaksi desilitraa. Välissä on yksi viiva. Mikä luku siinä on?”',
        watch: 'Haastavammalla arkilla asteikko on 5, 10, 15 ja 20: välejä on enemmän, ja ne pitää laskea. Pyydä näyttämään sormella veden pinta ja vasta sitten luku. Lukusuoran taito siirtyy tässä pystyasentoon.',
      },
    },
    '2:litre-and-decilitre': {
      title: 'Litra ja desilitra keittiössä',
      objective: 'Oppilas tietää, että litrassa on kymmenen desilitraa, ja muuntaa, vertaa ja laskee määriä.',
      routine: 'Leikkikää keittiötä: resepti sanoo 6 dl maitoa ja 3 dl jauhoja, ja mittana on vain desilitran mitta. Käyttäkää vettä ja riisiä. Kuinka monta kertaa kaadetaan? Toisella tunnilla ryhmä tekee reseptin kaksinkertaisena paperilla ja miettii, riittääkö yksi litran tölkki. Pyyhi pöydät, vesi on liukasta.',
      note: {
        mistake: 'Muunnoksessa 38 dl oppilas kirjoittaa 38 litraa tai jakaa numerot väärin päin, 8 l 3 dl. Vertailussa hän katsoo vain lukua: 13 dl on enemmän kuin 1 l, siis 4 dl on enemmän kuin 3 l.',
        words: 'Kaada ajatuksissa: ”Kymmenen desilitraa täyttää yhden litran. Montako täyttä litraa saat 38 desilitrasta? Mitä jää yli?”',
        watch: 'Muunnos on tuttua kymmeniin jakamista: 38 on kolme kymmentä ja kahdeksan. Yhdistääkö oppilas nämä? Haastavamman arkin pannukakkulista on lyhennetty laskutehtävää varten, eikä sillä vielä leivota.',
      },
    },
    '2:choose-units': {
      title: 'Mikä yksikkö sopii?',
      objective: 'Oppilas valitsee mitattavaan asiaan järkevän yksikön: cm tai m, g tai kg, dl tai l.',
      routine: 'Teippaa lattialle kuusi ympyrää ja merkitse ne lapuilla: cm, m, g, kg, dl ja l. Opettaja näyttää tai nimeää asian, kuten oven korkeuden, appelsiinin painon tai lusikan pituuden, ja oppilaat kävelevät sopivaan ympyrään. Aina ei ole yhtä mieltä: kumpi puoli keksii paremman perustelun? Lopuksi jokainen keksii ympyräänsä yhden asian lisää.',
      note: {
        mistake: 'Valinta tehdään sanan eikä asian mukaan: hiiri on eläin, joten kilo kelpaa. Oppilas ei myöskään huomaa, mitataanko pituutta vai painoa, vaan ympyröi tutumman lyhenteen.',
        words: 'Lue vaihtoehdot ensin: ”Mitataanko tässä pituutta, painoa vai sitä, paljonko mahtuu?” Sitten vertailu: ”Onko se raskaampi kuin maitolitra?”',
        watch: 'Yksiköt opitaan tutuista malleista: pikkusormi on noin sentin levyinen, ovi noin kaksi metriä korkea, maitolitra noin kilon. Kysy, mihin malliin oppilas vertasi. Perustelu ratkaisee enemmän kuin ympyrä. Desilitra ja litra ovat vain haastavammalla arkilla; helpommalla valitaan senttimetrin ja metrin väliltä.',
      },
    },
    // ---------- Eurot, sentit ja vaihtoraha ----------
    '2:shopping-money#maksa-tasarahalla-ja-laske-ostokset': {
      title: 'Maksa tasarahalla ja laske ostokset',
      objective: 'Oppilas maksaa hinnan tasan kolikoilla ja laskee kahden ostoksen yhteishinnan.',
      routine: 'Perustakaa pöydälle kirpputori: hintalaput 15, 20, 25 ja 45 senttiä. Leikkirahassa on 5, 10, 20 ja 50 sentin kolikoita. Ostaja valitsee kaksi tavaraa, laskee hinnan ja maksaa tasan. Voiko saman maksaa toisella tavalla? Kirjatkaa vihkoon kaikki tavat, joilla 35 senttiä saa kokoon.',
      note: {
        mistake: 'Kolikot lasketaan kappaleina: neljä kolikkoa on neljä senttiä. Koko hämää, sillä oppilas pitää suurempaa kolikkoa arvokkaampana. Osa ympyröi kaikki kolikot, vaikka hinta tuli jo täyteen.',
        words: 'Aloittakaa suurimmasta: ”Viisikymmentä. Mitä tarvitset vielä?” Kun summa on koossa, sano: ”Pysähdy. Mitkä kolikot jäävät kukkaroon?”',
        watch: 'Oikeita tapoja on monta, joten laske oppilaan omat kolikot äläkä vertaa malliin. Euro ja viisi senttiä on 105 senttiä: huomaako hän, että kaksi viidenkymmenen sentin kolikkoa on tasan euro?',
      },
    },
    '2:shopping-money#riittaako-raha-paljonko-saa-takaisin': {
      title: 'Riittääkö raha? Paljonko saa takaisin?',
      objective: 'Oppilas päättää, riittääkö raha ostoksiin, ja laskee, paljonko rahaa saa takaisin.',
      routine: 'Jatkakaa kirpputoria, mutta nyt jokaisella on vain yksi 50 sentin kolikko. Ennen kassaa pitää sanoa ääneen, riittääkö raha. Myyjä antaa vaihtorahan laskemalla hinnasta eteenpäin: ”kaksikymmentäviisi, kolmekymmentä, viisikymmentä”. Vaihtakaa osia, kun kolme asiakasta on palveltu.',
      note: {
        mistake: 'Vaihtoraha ja hinta sekoittuvat: tavara maksaa 40, joten oppilas vastaa, että takaisin saa 40. Kysymykseen riittääkö raha vastataan arvaamalla, ja yhteishinta jää laskematta.',
        words: 'Käy kauppa läpi: ”Annoit viisikymmentä. Tavara maksoi kaksikymmentäviisi. Saako kassa pitää loput?” Riittämisestä: ”Laske ensin, mitä nämä maksavat yhdessä.”',
        watch: 'Laskeeko oppilas eteenpäin hinnasta maksettuun rahaan vai vähentääkö hän? Molemmat vievät perille. Hinnat ovat leikkiä: jos joku huomaa, ettei kukaan myy hevosta kahdellakymmenellä sentillä, hän on oikeassa.',
      },
    },
    '2:shopping-money#setelit-ja-vaihtoraha': {
      title: 'Setelit ja vaihtoraha',
      objective: 'Oppilas laskee seteleiden ja kolikoiden summan ja vaihtorahan kokonaisilla euroilla 50 euroon asti.',
      routine: 'Tehkää paperista setelit 5, 10, 20 ja 50 euroa. Myyjällä on kuva potkulaudasta, hinta 25 €. Ostaja maksaa viidelläkymmenellä, ja vaihtoraha lasketaan pöytään ääneen: ”viisi tekee kolmekymmentä, kaksikymmentä tekee viisikymmentä”. Toisella tunnilla ostetaan kaksi tavaraa samalla setelillä. Mitä kannattaa laskea ensin?',
      note: {
        mistake: 'Laskussa 50 − 38 saadaan 22, koska kymmenet täydennetään viiteenkymmeneen ja ykköset vielä erikseen kymmeneen. Kahden tavaran tehtävässä vähennetään vain toinen hinta.',
        words: 'Kulje hinnasta ylöspäin: ”Kolmekymmentäkahdeksan ja kaksi on neljäkymmentä. Paljonko vielä viiteenkymmeneen?” Tarkistus: ”Hinta ja vaihtoraha yhteensä. Paljonko?”',
        watch: 'Tuttu taito kahdessa paikassa: täydentäminen kymmeneen ja kymmenestä eteenpäin. Haastavammalla arkilla maksetaan mahdollisimman harvalla setelillä. Useampi seteli ei ole virhe summassa, joten kysy, voiko niitä vaihtaa isompaan.',
      },
    },
    '2:convert-money-time-units': {
      title: 'Eurot ja sentit, tunnit ja minuutit',
      objective: 'Oppilas muuntaa eurot senteiksi ja tunnit minuuteiksi ja muistaa, että vaihtoluvut ovat sata ja kuusikymmentä.',
      routine: 'Tee kaksi purkkia: toiseen kerätään sata senttiä, toiseen kuusikymmentä minuuttia merkkaavaa helmeä. Kun purkki on täynnä, siitä saa yhden euron tai yhden tunnin lapun. Vetäkää kortteja, kuten 360 snt ja 100 min: montako täyttä purkkia, paljonko jää yli? Miettikää, kumpi muunnos muistuttaa metrejä ja senttimetrejä.',
      note: {
        mistake: 'Sata tulee myös aikaan: 3 h 20 min on oppilaasta 320 minuuttia. Rahassa puuttuva nolla katoaa, ja 3 € 5 snt muuttuu 35 sentiksi.',
        words: 'Kysy joka tehtävän alussa: ”Onko tämä rahaa vai aikaa? Montako pientä on yhdessä isossa?” Tunneista: ”60, ja toinen tunti lisää, 120.”',
        watch: 'Tehkää raha ja aika erikseen, ja vasta lopuksi sekaisin. Kertokaa ennen arkkia, että vuorokaudessa on 24 tuntia: arkeilla on myös vuorokausi. Neljä tuntia minuutteina vaatii jo laskua 60 + 60 + 60 + 60: anna käyttää paperia.',
      },
    },
  },
};
