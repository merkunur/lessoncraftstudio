'use strict';
/**
 * Opettajan muistiinpanot, matematiikka 3. luokka, jaksot 5–9: jakolasku, tilastot ja todennäköisyys, aika ja
 * lämpötila, kertolasku allekkain, murtoluvut (Daily Teaching System, 2026-12-25).
 */
module.exports = {
  loc: 'fi',
  points: {
    // ---------- 5. Jakolasku ----------
    '3:muldiv-word-problems#jaa-tasan-tai-tee-ryhmia-kaksi': {
      title: 'Jaa tasan tai tee ryhmiä: kaksi tapaa',
      objective: 'Oppilas erottaa kaksi jakotilannetta: montako jokainen saa ja montako ryhmää tulee.',
      routine: 'Anna ryhmälle 24 nappia ja kaksi tehtävää. Ensin napit jaetaan neljälle: yksi kerrallaan kierretään, kunnes kasa loppuu. Sitten samat napit laitetaan neljän pusseihin: montako pussia tarvitaan? Molemmista tuli 24 : 4 = 6. Mitä kuutonen tarkoittaa ensimmäisessä, mitä toisessa? Kirjoittakaa laskun alle eri lause.',
      note: {
        mistake: 'Laskun oppilas osaa mutta vastaa väärällä sanalla: kuusi lasta, vaikka kysyttiin pusseja. Kun tarinassa kootaan ryhmiä, hän jakaa silti yksitellen ryhmille, joiden määrää ei tiedä.',
        words: 'Ennen laskemista: ”Tiedätkö ryhmien määrän vai ryhmän koon?” Laskun jälkeen: ”Kuusi mitä?”',
        watch: 'Arkin kuvasta voi laskea vastauksen, joten jakolasku jää helposti kirjoittamatta. Pyydä se aina. Oppilas, joka jo osaa kertotaulut, sanoo: ”Kuusi kertaa neljä on 24.” Se on juuri se silta, jota seuraavalla tunnilla rakennetaan.',
      },
    },
    '3:mult-div-relationship#kerto-ja-jakolaskuperheet': {
      title: 'Kerto- ja jakolaskuperheet',
      objective: 'Oppilas muodostaa kolmesta luvusta kaksi kertolaskua ja kaksi jakolaskua ja käyttää kertolaskua jakolaskun ratkaisemiseen.',
      routine: 'Piirrä taululle talo, jonka katolla on 24 ja sen alla 3 ja 8. Neljä oppilasta kirjoittaa ikkunoihin neljä laskua. Peitä sitten yksi luku käsin: katto puuttuu, tai toinen pienistä. Millä laskulla löydät sen? Parit tekevät kertotaulusta omia taloja ja pyytävät naapuria arvaamaan peitetyn luvun.',
      note: {
        mistake: 'Jakolaskuun kirjoitetaan 3 : 24 = 8, koska kertolaskussa lukujen paikkaa saa vaihtaa. Perheeseen lipsahtaa vieras luku, kun kertotaulu ei ole varma.',
        words: 'Aloita katolta: ”Mikä luku on koko joukko? Jakolasku alkaa siitä.” Jaettaessa: ”Montako kertaa kahdeksan on kaksikymmentäneljä?”',
        watch: 'Neliöluvusta, vaikkapa 36 = 6 · 6, syntyy vain kaksi eri laskua. Löytääkö oppilas syyn? Haastavammalla arkilla ruutu voi olla laskun alussa, ja silloin kysytään jaettavaa: se on aina katon luku.',
      },
    },
    '3:division-remainder': {
      title: 'Jakojäännös: mitä jää yli?',
      objective: 'Oppilas jakaa joukon tasan ja kertoo, montako jää yli ja miksi sitä ei voi enää jakaa.',
      routine: 'Seitsemäntoista oppilasta juoksee pihalla, ja opettaja huutaa luvun: viisi! Kaikki etsiytyvät viiden ryhmiin, ja ylijääneet pääsevät kirjaajiksi. Kirjoittakaa 17 : 5 = 3, jää 2. Toistakaa eri luvuilla. Toisella tunnilla jaetaan nappeja munakennon koloihin yksi kerrallaan ja tutkitaan, mikä on suurin mahdollinen jakojäännös, kun jaetaan kolmella.',
      note: {
        mistake: 'Jakojäännös jätetään mainitsematta tai lisätään vastaukseen: 9 : 2 on oppilaasta 5. Ryhmiä ympyröidessä viimeinen vajaa ryhmä lasketaan täytenä.',
        words: 'Kysy kaksi asiaa erikseen: ”Montako jokainen sai? Montako jäi pöydälle, eikä riitä kaikille?” Vajaasta ryhmästä: ”Onko tässä viisi?”',
        watch: 'Arkeilla jaetaan kahdella tavalla: ensin laatikoihin yksi kerrallaan, sitten ympyröimällä ryhmiä. Lasku on sama. Jos kuvia on paljon, kuten laskussa 29 : 3, siirtyykö oppilas jo kertotauluun vai ympyröikö hän loppuun asti?',
      },
    },
    '3:division-remainder#meneeko-jako-tasan': {
      title: 'Meneekö jako tasan?',
      objective: 'Oppilas päättelee kertotaulun avulla, meneekö jako tasan, ja tietää, että jakojäännös on jakajaa pienempi.',
      routine: 'Pidä kädessäsi laskukortteja ja jaa luokka kahteen kulmaan: tasan ja ei tasan. Kun näytät laskun 33 : 4, jokainen kävelee valitsemaansa kulmaan, ja kulmat perustelevat: ”Neljä kertaa kahdeksan on 32, joten yksi jää.” Näytä lopuksi väärä lasku 47 : 5 = 8, jää 7. Mitä sanotte sen laskijalle?',
      note: {
        mistake: 'Oppilas pysähtyy liian pieneen tuloon, eikä huomaa, että jäännöksestä syntyisi vielä yksi ryhmä: 26 : 4 = 5, jää 6. Kun jako menee tasan, jakojäännöksen ruutu jää tyhjäksi, vaikka siihen kuuluu nolla.',
        words: 'Kysy jäännöksestä: ”Jäi kuusi. Riittäisikö siitä vielä yksi neljän ryhmä?” Tasajaosta: ”Montako jäi yli? Kirjoita se.”',
        watch: 'Toisella arkilla jokainen lasku on tahallaan väärin, sano se ääneen heti aluksi. Kuuntele, keksiikö luokka itse säännön: jakojäännös on aina pienempi kuin jakaja. Viidellä jaettaessa viimeinen numero kertoo vastauksen nopeimmin.',
      },
    },
    '3:operation-words': {
      title: 'Summa, erotus, tulo ja osamäärä',
      objective: 'Oppilas käyttää laskujen ja niiden osien nimiä ja kirjoittaa laskun sanallisen ohjeen perusteella.',
      routine: 'Kiinnitä taululle neljä laskua suurella ja jaa sanalaput: jaettava, jakaja, osamäärä, kertoja, kerrottava, tulo, vähennettävä, vähentäjä, erotus, yhteenlaskettava, summa. Oppilaat vievät laput oikean luvun alle. Sitten leikitään radiokuuluttajaa: ”Lukujen 40 ja 8 osamäärä on…” Muut kirjoittavat laskun ja vastauksen vihkoon.',
      note: {
        mistake: 'Tulo ja summa sekoittuvat, samoin jakaja ja jaettava. Lukujen 40 ja 8 osamääräksi oppilas laskee 32, koska sana erotus tuli mieleen ensin.',
        words: 'Kytke sana tekemiseen: ”Jaettavaa jaetaan, jakaja jakaa.” Tulosta: ”Mitä teit, kun sait tulon: kerroit vai lisäsit?”',
        watch: 'Sanat vakiintuvat vain käytössä. Käytä niitä itse koko loppuvuosi: ”Paljonko on erotus?” Haastavamman arkin vihjeissä haetaan kahta lukua, joiden summa on 7 ja tulo 10. Oppilas saa kokeilla, kunnes molemmat ehdot pitävät paikkansa.',
      },
    },
    // ---------- 6. Tilastot ja todennäköisyys ----------
    '3:scaled-graphs': {
      title: 'Pylväsdiagrammin asteikko',
      objective: 'Oppilas selvittää, montako yksi väli diagrammissa on, lukee pylväät ja laatii taulukosta oman pylväsdiagrammin.',
      routine: 'Rakentakaa palikoista kaksi tornia samoista tiedoista: toisessa palikka on yksi lapsi, toisessa viisi lasta. Miltä kaksikymmentä näyttää kummassakin? Piirtäkää sitten taululle pelkkä akseli, jossa on luvut 0, 5, 10, ja merkitkää yhdessä paikat luvuille 15, 7 ja 12. Kumpi luku on hankala, ja miksi?',
      note: {
        mistake: 'Oppilas laskee viivat eikä lue lukuja: pylväs, joka yltää neljännelle viivalle, on hänestä neljä. Omaa diagrammia piirtäessä pylväs alkaa ykkösestä eikä nollasta.',
        words: 'Ensimmäinen kysymys aina: ”Mitä akselilla lukee? Paljonko yhdestä viivasta seuraavaan on?” Piirtämisessä: ”Laita sormi nollaan ja nouse.”',
        watch: 'Ensimmäisellä arkilla välit ovat viisi, toisella yksi. Huomaako oppilas vaihdoksen? Pyydä lopuksi yksi lause, jonka diagrammi kertoo ja jota taulukosta ei heti nähnyt, esimerkiksi kuinka paljon korkein eroaa matalimmasta.',
      },
    },
    '3:scaled-graphs#oma-tutkimus-kysymyksesta-diagrammiin': {
      title: 'Oma tutkimus: kysymyksestä diagrammiin',
      objective: 'Oppilas esittää tutkimuskysymyksen, kerää vastaukset, valitsee akselille sopivan välin ja kertoo tuloksen.',
      routine: 'Sopikaa kysymys, johon voi vastata neljällä vaihtoehdolla: miten tulit kouluun, mitä leikit välitunnilla? Jokainen ryhmä kysyy eri luokalta ja kirjaa vastaukset tukkimiehen kirjanpitona. Toisella tunnilla valitaan akselin väli, piirretään pylväät ja esitellään tulos: vastasiko se omaa ennustetta? Kysykää lupa toisen luokan opettajalta etukäteen.',
      note: {
        mistake: 'Kysymys on liian laaja, ”mistä tykkäät”, ja jokainen vastaa eri asian. Akselille kirjoitetaan taulukon luvut sellaisinaan, 15, 30, 40, 20, eikä tasavälistä asteikkoa.',
        words: 'Tarkenna kysymys: ”Millaisia vastauksia odotat? Mahtuvatko ne neljään sarakkeeseen?” Akselista: ”Suurin luku on 40, välejä on kymmenen. Riittääkö, jos väli on kaksi?”',
        watch: 'Asteikolla on kaksi ehtoa: suurimman luvun pitää mahtua ja erojen pitää näkyä. Moni valitsee välin yksi varmuuden vuoksi. Haastavammalla arkilla koko tutkimus tehdään itse, ja johtopäätös saa olla myös se, että ennuste meni pieleen.',
      },
    },
    '3:two-way-table': {
      title: 'Lue ja täydennä taulukko',
      objective: 'Oppilas lukee tietoa rivin ja sarakkeen risteyksestä, täydentää puuttuvan luvun ja laskee summat.',
      routine: 'Teippaa lattialle taulukko: riveinä alkuvuoden ja loppuvuoden syntymäpäivät, sarakkeina kyllä ja ei kysymykseen ”Onko sinulla lemmikki?” Oppilaat asettuvat omaan ruutuunsa. Laskekaa rivit, sarakkeet ja lopuksi kaikki. Sulje silmät, ja yksi ruutu tyhjenee: montako siellä oli? Taulukon summat kertovat sen.',
      note: {
        mistake: 'Oppilas lukee luvun viereisestä sarakkeesta, kun katse liukuu riviltä. Puuttuvaa lukua etsiessään hän laskee yhteen myös rivin summan.',
        words: 'Käytä kahta viivainta: ”Toinen pitää riviä, toinen saraketta. Mitä risteyksessä on?” Puuttuvasta: ”Kuinka monta pitäisi olla yhteensä? Montako näistä jo tiedät?”',
        watch: 'Taulukon oikean alakulman luvun saa kahta tietä, riveistä ja sarakkeista. Jos tulokset eroavat, jossakin on virhe: anna oppilaan etsiä se itse. Haastavammalla arkilla taulukko täytetään tekstistä, ja silloin vaikeinta on löytää oikea ruutu.',
      },
    },
    '2:chance-certain-possible': {
      title: 'Varmaa, mahdollista vai mahdotonta?',
      objective: 'Oppilas päättelee, onko tapahtuma varma, mahdollinen vai mahdoton, ja kokeilee arvauksensa satunnaiskokeella.',
      routine: 'Laita läpinäkymättömään pussiin kahdeksan punaista ja kaksi sinistä palikkaa luokan nähden. Onko varmaa, että saat punaisen? Entä vihreän? Toisella tunnilla parit tekevät arkin kuvan mukaisen pussin, arvaavat ja nostavat kaksikymmentä kertaa. Pala palautetaan joka kerta. Kootkaa kaikkien parien tulokset samaan taulukkoon: miltä kokonaisuus näyttää?',
      note: {
        mistake: 'Todennäköistä pidetään varmana: jos punaisia on paljon, punainen tulee ”varmasti”. Nostosarjan jälkeen oppilas uskoo, että nyt on toisen värin vuoro.',
        words: 'Kysy poikkeusta: ”Voiko edes yhden kerran käydä toisin? Silloin se ei ole varmaa.” Vuoroista: ”Muistaako pussi, mitä äsken nostit?”',
        watch: 'Yksi pari voi saada tuloksen, joka ei vastaa pussin sisältöä. Se ei ole virhe vaan sattumaa, ja koko luokan taulukko näyttää asian selvemmin. Muistuttakaa toisianne sekoittamaan pussi ennen jokaista nostoa. Haastavammalla arkilla pussin tilalla on noppa ja heittoja on 24.',
      },
    },
    // ---------- 7. Aika ja lämpötila ----------
    '3:time-to-minute': {
      title: 'Kello minuutin tarkkuudella',
      objective: 'Oppilas lukee kellotaulun ajan minuutin tarkkuudella ja kirjoittaa sen numeroin.',
      routine: 'Seisokaa piirissä kellotauluna: kaksitoista oppilasta pitää lukuja 5, 10, 15 ja niin edelleen. Yksi oppilas on minuuttiviisari, kävelee ja pysähtyy vaikka kahden luvun väliin. Laskekaa viiden välein ja loput yksitellen: 16, 17. Toisella tunnilla jokainen kirjaa omasta päivästään viisi tarkkaa aikaa ja piirtää ne kellotaululle parille luettavaksi.',
      note: {
        mistake: 'Tuntiviisari luetaan eteenpäin: 6.50 on oppilaasta 7.50, koska viisari on jo melkein seitsemän kohdalla. Pienet viivat jätetään laskematta ja aika pyöristetään lähimpään viiteen minuuttiin.',
        words: 'Tunneista: ”Onko tuntiviisari jo ohittanut seitsemän?” Minuuteista: ”Mihin viiden kohtaan pääset varmasti? Laske siitä yksitellen.”',
        watch: 'Helpommalla arkilla ajat osuvat viiden minuutin kohdalle, muilla arkeilla lasketaan myös yksittäisiä minuutteja. Pyydä sanomaan ajat myös puhekielellä: 9.40 on kaksikymmentä vaille kymmenen.',
      },
    },
    '3:add-subtract-time': {
      title: 'Lisää ja vähennä aikaa',
      objective: 'Oppilas siirtyy annetusta kellonajasta eteen- tai taaksepäin tunteina ja minuutteina ja kirjoittaa uuden ajan.',
      routine: 'Kerro oikeita tilanteita: kello on 14.30, ja peli kestää kaksi ja puoli tuntia. Milloin se loppuu? Oppilaat kääntävät pahvikelloa, ensin tunnit, sitten puolikas. Vaihda suuntaa: elokuva alkaa 18.00, ja lähdettävä on 45 minuuttia aikaisemmin. Piirtäkää sama hyppyinä janalle ja verratkaa.',
      note: {
        mistake: 'Miinusmerkki jää huomaamatta, ja aika kulkee väärään suuntaan. Kun vähennetään 1 h 45 min, oppilas käsittelee luvun tavallisena lukuna ja vähentää 145.',
        words: 'Merkistä: ”Onko uusi aika aikaisempi vai myöhäisempi kuin tämä?” Pitkästä hypystä: ”Tehdään tunti ensin. Paljonko jää vielä?”',
        watch: 'Perusarkilla siirrytään tunteja ja puolituntisia, haastavammalla vartteja. Tasatunnin yli taaksepäin meneminen on hankalinta: 15 minuuttia ennen kello 12.10. Kun aika laskee kahdentoista ohi, pitää muistaa vaihtaa aamu iltaan tai toisin päin.',
      },
    },
    '3:elapsed-duration#kuinka-paljon-aikaa-kului': {
      title: 'Kuinka paljon aikaa kului?',
      objective: 'Oppilas laskee kahden kellonajan välisen ajan ja käyttää apuna janaa, jolla hypätään tasatunteihin.',
      routine: 'Ottakaa aikaa jostakin, mikä oikeasti kestää: kukan kastelu, välitunti, koko koulupäivä. Kirjoittakaa alku ja loppu, piirtäkää jana ja hypätkää: ensin tasatuntiin, sitten tunteja, lopuksi minuutit. Toisella tunnilla parit laativat toisilleen tehtäviä omasta lukujärjestyksestä, esimerkiksi 9.45–11.15, ja vastaavat tunteina ja minuutteina.',
      note: {
        mistake: 'Oppilas laskee kellotaulun lukuja lähtöluku mukaan lukien ja saa tunnin liikaa. Minuuteissa hän unohtaa, että tunti vaihtuu kuudenkymmenen eikä sadan kohdalla.',
        words: 'Laske välit: ”Kolmesta neljään on yksi tunti. Neljästä viiteen on toinen.” Minuuteista: ”Paljonko on tasatuntiin?”',
        watch: 'Arkin kellot kysyvät täysiä tunteja, vaikka viisari on usein puolen kohdalla. Minuutit harjoitellaan janalla vihkoon, joten varaa siihen kunnolla aikaa. Kuka kääntää mielessään viisaria, kuka laskee lukuja vähentämällä? Molemmat käyvät, kunhan tulos perustellaan.',
      },
    },
    '3:timetables': {
      title: 'Bussin aikataulu',
      objective: 'Oppilas etsii aikataulusta lähtö- ja saapumisajan, laskee matkan keston ja valitsee sopivan vuoron.',
      routine: 'Tuo näytille oman paikkakunnan bussin tai junan aikataulu. Missä ovat pysäkit, missä vuorot? Annetaan pulma: pitää olla uimahallilla kello 14.30, millä bussilla lähdet? Toisella tunnilla luokasta tehdään reitti: viisi pistettä on pysäkkejä, ja bussi kulkee aikataulun mukaan. Matkustajat tarkistavat, saapuuko se ajallaan.',
      note: {
        mistake: 'Luetaan väärä sarake: lähtö otetaan bussista 2 ja saapuminen bussista 3. Kestoksi annetaan saapumisaika, koska kysymystä ei lueta loppuun.',
        words: 'Ohjaa käsi sarakkeeseen: ”Nouset bussiin 3. Pysy tässä sarakkeessa. Mihin aikaan olet kirjastolla, mihin aikaan satamassa?” Kestosta: ”Montako minuuttia siinä välissä on?”',
        watch: 'Kun matka ylittää tasatunnin, kuten 13.58–14.09, vähennyslasku ei suoraan auta: laskekaa ensin kello kahteen. Aikataulussa ajat ovat 24 tunnin muodossa. Haastavammalla arkilla lasketaan myös taaksepäin, milloin kotoa pitää lähteä.',
      },
    },
    '3:thermometer': {
      title: 'Lue lämpömittari',
      objective: 'Oppilas lukee lämpömittarin asteikon ja kirjoittaa lämpötilan celsiusasteina.',
      routine: 'Ennen mittausta kaikki arvaavat luokan lämpötilan ja lämpötilan ikkunan ulkopuolella. Lukekaa oikea mittari: missä nestepatsaan pää on, paljonko yksi viiva on? Mitatkaa haaleaa ja jääkylmää vettä. Kirjatkaa arvio ja tulos vierekkäin ja sopikaa, kuka lukee ulkomittarin joka aamu tämän jakson ajan.',
      note: {
        mistake: 'Oppilas lukee lähimmän luvun ja jättää pienet viivat huomaamatta: 28 on hänestä 25. Toinen laskee viivat ylhäältä alaspäin, ja 28:sta tulee 32.',
        words: 'Selvitä asteikko: ”Kahdestakymmenestä kolmeenkymmeneen on kymmenen astetta. Montako väliä siinä on? Paljonko yksi on?”',
        watch: 'Perusarkilla ja helpommalla arkilla jokaisen viivan vieressä on luku, haastavammalla yksi viiva on yksi aste. Kartoituksessa mittari luetaan asteen tarkkuudella, joten piirtäkää taululle väli 15–20, jakakaa se viiteen osaan ja lukekaa yhdessä 16, 17, 18 ja 19. Kysy myös järkevyyttä: voiko luokassa olla 45 astetta? Elohopeamittaria ei käytetä koulussa, digitaalinen ja nestemittari sopivat hyvin rinnakkain.',
      },
    },
    '3:temperatures-below-zero': {
      title: 'Pakkasta vai lämmintä? Nollan alapuolella',
      objective: 'Oppilas lukee ja vertaa lämpötiloja nollan molemmin puolin ja järjestää ne kylmimmästä lämpimimpään.',
      routine: 'Tee käytävään tai portaisiin jättimittari: nolla keskelle, plusasteet ylös ja miinusasteet alas. Oppilas saa kortin −13 tai −6 ja menee paikalleen. Kumpi seisoo alempana, kummalla on kylmempi? Toisella tunnilla käytetään viikon omia aamulämpötiloja tai säätiedotusta: montako astetta ilma lämpeni tiistaista keskiviikkoon? Kävelkää muutos mittaria pitkin.',
      note: {
        mistake: '−13 on oppilaasta lämpimämpi kuin −6, koska kolmetoista on suurempi kuin kuusi. Kun lämpötila nousee pakkaselta plussalle, nollan ylitys unohtuu ja −4 ja 9 asteen nousu on 13.',
        words: 'Puhu säästä: ”Kumpana aamuna laitat lämpimämmät vaatteet?” Mittarista: ”Alempana on kylmempää. Lue miinus kolme, kolme astetta pakkasta.”',
        watch: 'Miinusluvuilla ei tarvitse vielä laskea säännöillä. Riittää, että oppilas liikkuu mittaria pitkin asteen kerrallaan. Osaako hän sijoittaa nollan pakkasen ja lämpimän väliin, kun neljä lämpötilaa järjestetään? Leudon talven alueella käytä säätiedotusta pohjoisesta.',
      },
    },
    // ---------- 8. Kertolasku allekkain ----------
    '3:times-tables#kerro-taysilla-kymmenilla': {
      title: 'Kerro täysillä kymmenillä',
      objective: 'Oppilas laskee laskuja kuten 4 · 30 ajattelemalla 4 · 3 kymppiä.',
      routine: 'Laita pöydälle kuusi pinoa, joissa on kolme kymmenen euron leikkiseteliä. Montako seteliä? Montako euroa? Kirjoittakaa allekkain 6 · 3 = 18, 6 · 3 kymppiä = 18 kymppiä, 6 · 30 = 180. Kokeilkaa samaa 5 · 40:llä: miksi vastaukseen tulee kaksi nollaa, vaikka laskussa on vain yksi?',
      note: {
        mistake: 'Nolla ”lisätään” säännön mukaan ajattelematta, ja 5 · 40 on 20, koska nolla on oppilaan mielestä jo paikallaan. Toinen kertoo oikein mutta sanoo kymppien määrän euroina.',
        words: 'Pidä yksikkö mukana: ”Kaksikymmentä mitä? Kymppiä. Paljonko on kaksikymmentä kymppiä?”',
        watch: 'Haastavammalla arkilla kymmenluku voi olla ensin, 80 · 5. Kääntääkö oppilas laskun itselleen helpommaksi? Jos kertotaulu takkuaa, anna taulukko viereen: tämän tunnin asia on kymmenillä kertominen eikä ulkoa muistaminen.',
      },
    },
    '3:multiply-in-steps': {
      title: 'Kerro osissa: 4 · 37',
      objective: 'Oppilas jakaa kaksinumeroisen luvun kymmeniin ja ykkösiin, kertoo osat ja laskee ne yhteen.',
      routine: 'Rakentakaa neljä kertaa 37 sauvoilla ja kuutioilla neljään riviin. Vetäkää kaikki sauvat vasemmalle ja kuutiot oikealle: 4 · 30 ja 4 · 7. Kumpi osa on suurempi? Kirjoittakaa 120 + 28. Kokeilkaa sitten toista reittiä: 4 · 40 on helppo, paljonko siitä pitää ottaa pois?',
      note: {
        mistake: 'Ykköset jäävät kertomatta: 5 · 47 on oppilaasta 200 + 7. Tai osatulot kirjoitetaan peräkkäin, 12028.',
        words: 'Palaa riveihin: ”Seitsemän kuutiota on joka rivissä. Montako riviä?” Yhdistämisestä: ”Sinulla on kaksi osaa. Miten niistä tulee koko määrä?”',
        watch: 'Helmin virhe haastavammalla arkilla on sama, jonka näet myös omassa luokassa, joten käsitelkää se yhteisesti. Seuraavan täyden kymmenen kautta laskeminen, 3 · 48 = 3 · 50 − 3 · 2, sopii oppilaalle, joka jo hallitsee perustavan tavan.',
      },
    },
    '3:written-multiplication': {
      title: 'Kertolasku allekkain',
      objective: 'Oppilas kertoo kaksi- ja kolminumeroisen luvun yksinumeroisella luvulla allekkain ja käyttää muistinumeroa.',
      routine: 'Laskekaa 3 · 47 kahdella tavalla rinnakkain. Vasemmalle osissa: 120 ja 21. Oikealle allekkain: ykköset ensin, 3 · 7 = 21, yksi kirjoitetaan, kaksi muistiin. Missä 21 ja 120 näkyvät lyhyessä laskussa? Toisella tunnilla jokainen arvioi ensin satojen tarkkuudella, laskee sitten kolminumeroisen luvun ja vertaa.',
      note: {
        mistake: 'Muistinumero lisätään ennen kertomista: 3 · (4 + 2) = 18, ja vastaus on 181. Osa laskee kymmenet yhteen kertomisen sijasta, koska asettelu näyttää yhteenlaskulta.',
        words: 'Rytmitä vaiheet: ”Kerro ensin. Lisää muistinumero vasta sitten.” Pyydä sanomaan ääneen: ”Kolme kertaa neljä on kaksitoista, plus kaksi.”',
        watch: 'Kun muistinumeroita on kaksi, kuten laskussa 3 · 188, vanha kannattaa vetää yli käytön jälkeen. Arvio paljastaa suurimmat virheet: 3 · 188 on vähän alle 600. Haastavamman arkin puuttuvat numerot ratkaistaan ykkösistä alkaen kertotaulua lukemalla.',
      },
    },
    '3:order-of-operations': {
      title: 'Laskujärjestys: ensin kerto- ja jakolasku',
      objective: 'Oppilas laskee kerto- ja jakolaskun ennen yhteen- ja vähennyslaskua ja sulkeissa olevan laskun ensimmäisenä.',
      routine: 'Kerro ostoksista: kahden euron jäätelö ja neljä kolmen euron pizzapalaa, 2 + 4 · 3. Osa luokasta saa kahdeksantoista, osa neljätoista. Kumpi vastaa sitä, mitä kassalla maksetaan? Piirtäkää ostokset. Jokainen keksii sen jälkeen oman tarinan laskuun 7 + 3 · 4 ja kirjoittaa, mikä osa lasketaan ensin.',
      note: {
        mistake: 'Lasketaan vasemmalta oikealle niin kuin luetaan: 9 + 6 · 3 on 45. Sulkeiden jälkeen osa luulee, että niitä on joka laskussa, vaikkei niitä näy.',
        words: 'Alleviivaus ennen laskemista: ”Näkyykö tässä kertolasku tai jakolasku? Laske se ja kirjoita tulos sen alle.”',
        watch: 'Joissakin laskuissa kertolasku on jo alussa, 3 · 5 + 4, ja väärä tapa antaa oikean tuloksen. Katso siksi laskuja, joissa kertolasku on lopussa. Arkeista sulkeita on vain haastavammalla, mutta kartoituksessa ne ovat kaikille. Ratkaiskaa siksi yhdessä taululla (2 + 5) · 3 ja 2 + 5 · 3: vastaukset ovat 21 ja 17. Laskimet laskevat eri tavoin: kokeilkaa samaa laskua kahdella laitteella.',
      },
    },
    '3:two-step-word-problems#kaksivaiheisia-tehtavia-kerto-ja-jakolasku': {
      title: 'Kaksivaiheisia tehtäviä: kerto- ja jakolasku',
      objective: 'Oppilas ratkaisee tehtävän, jossa kerto- tai jakolaskun lisäksi tarvitaan yhteen- tai vähennyslasku.',
      routine: 'Jaa ryhmälle tarina neljänä paperisuikaleena sekaisin. Suikaleet järjestetään, ja kysymys tulee viimeiseksi. Sitten ryhmä kirjoittaa kahden laskun väliin sen, mitä ensimmäinen vastaus tarkoittaa: ”56 on kynien määrä alussa.” Vaihtakaa ryhmien kesken yksi luku tarinassa. Mitä kaikkea pitää laskea uudelleen?',
      note: {
        mistake: 'Oppilas valitsee molempiin vaiheisiin saman laskutoimituksen. Välituloksen merkitys katoaa, ja siihen lisätään väärä luku.',
        words: 'Pysähdy vaiheiden väliin: ”Mitä tämä luku nyt kertoo tarinasta? Mitä sille tapahtuu seuraavaksi?”',
        watch: 'Yksi tarina kysyy vain ensimmäisestä korista, johon lisättiin kaksi. Lukeeko oppilas sen loppuun asti? Kahden laskun voi kirjoittaa myös yhdeksi lausekkeeksi, 9 · 8 − 40, ja silloin edellisen tunnin laskujärjestys tulee käyttöön.',
      },
    },
    // ---------- 9. Murtoluvut ----------
    '3:fraction-unit-build': {
      title: 'Nimeä ja väritä murtoluku',
      objective: 'Oppilas nimeää murtoluvun kuviosta ja tietää, mitä nimittäjä ja osoittaja kertovat.',
      routine: 'Leikatkaa samanpituisia paperisuikaleita ja taittakaa ne kahteen, neljään ja kahdeksaan osaan, toinen sarja kolmeen ja kuuteen. Kirjoittakaa jokaiseen osaan sen nimi. Rakentakaa sitten kolme neljäsosaa yksi pala kerrallaan ja laskekaa ääneen: yksi neljäsosa, kaksi neljäsosaa. Toisella tunnilla etsitään luokasta esineitä, joista voi näyttää jonkin osan.',
      note: {
        mistake: 'Oppilas vertaa väritettyjä osia värittömiin: kaksi väritettyä ja neljä tyhjää on ”kaksi neljäsosaa”. Osoittaja ja nimittäjä vaihtavat paikkaa.',
        words: 'Aloita alhaalta: ”Moneenko yhtä suureen osaan koko kuvio on jaettu? Se on nimittäjä. Montako niistä on väritetty? Se on osoittaja.”',
        watch: 'Väritettyjen osien ei tarvitse olla vierekkäin, ja luku on silti sama. Kokeile: pyydä paria värittämään kolme kuudesosaa eri kohdista. Käytä sanoja nimittäjä ja osoittaja itse alusta asti, vaikka niiden muistamista ei vielä kysytä.',
      },
    },
    '3:compare-fractions': {
      title: 'Kumpi murtoluku on suurempi?',
      objective: 'Oppilas vertaa kahta murtolukua yhtä pitkien palkkien avulla ja perustelee, kumpi on suurempi.',
      routine: 'Jaa kaksi yhtä pitkää suklaalevyä paperista: toinen kahteen, toinen kahdeksaan osaan. Kumman palan otat, puolikkaan vai kahdeksasosan? Mitä useampaan osaan jaetaan, sitä pienempiä osat ovat. Toisella tunnilla pelataan parin kanssa korttipeliä: kumpikin kääntää murtolukukortin, isompi voittaa, ja voittajan pitää perustella palkeilla.',
      note: {
        mistake: 'Kahdeksasosaa pidetään puolta suurempana, koska 8 on suurempi kuin 2. Eripituisia palkkeja verrattaessa katsotaan väritetyn alueen kokoa eikä osuutta.',
        words: 'Anna konkreettinen valinta: ”Kumman palan söisit, jos sinulla olisi nälkä?” Kun nimittäjä on sama: ”Osat ovat samankokoisia. Kummassa niitä on enemmän?”',
        watch: 'Arkeilla on kolmenlaisia pareja: sama nimittäjä, sama osoittaja ja täysin eri luvut. Kahteen ensimmäiseen löytyy sääntö, kolmanteen tarvitaan kuva. Puoli on hyvä vertailukohta: onko tämä enemmän vai vähemmän kuin puolet?',
      },
    },
    '3:fraction-number-line': {
      title: 'Murtoluvut lukusuoralla',
      objective: 'Oppilas sijoittaa murtoluvun lukusuoralle nollan ja yhden väliin ja lukee pisteen näyttämän murtoluvun.',
      routine: 'Pingottakaa naru nollasta ykköseen. Miten löydät kohdan kolme neljäsosaa? Taittakaa naru, merkitkää neljäsosat pyykkipojilla ja kävelkää osat laskien. Toisella tunnilla naru jatkuu kakkoseen: mitä tulee neljän neljäsosan jälkeen? Jokainen ripustaa oman murtolukunsa paikalleen, ja muut näyttävät peukulla, onko kohta oikea.',
      note: {
        mistake: 'Oppilas laskee viivat eikä välejä: nolla lasketaan ensimmäiseksi, ja piste osuu osan liian vasemmalle. Nimittäjäksi tulee viivojen määrä, 5, vaikka välejä on neljä.',
        words: 'Hyppikää sormella: ”Yksi hyppy on yksi neljäsosa. Montako hyppyä nollasta ykköseen? Montako pisteeseen?”',
        watch: 'Toisella arkilla murtoluku kirjoitetaan itse, ja silloin nimittäjä pitää laskea väleistä. Haastavammalla suora ulottuu kakkoseen, ja 7/4 on yli yhden kokonaisen. Moni hämmästyy siitä: murtoluku voi olla isompi kuin yksi.',
      },
    },
    '3:equivalent-fractions': {
      title: 'Yhtä suuret murtoluvut',
      objective: 'Oppilas löytää kuvan ja välineiden avulla eri murtolukuja, jotka ovat yhtä suuria.',
      routine: 'Etsikää murtokakuista tai taitetuista suikaleista kaikki tavat peittää puolikas: kaksi neljäsosaa, kolme kuudesosaa, neljä kahdeksasosaa. Kirjatkaa löydöt listaksi. Toisella tunnilla taitetaan paperi kolmeen osaan, väritetään kaksi ja taitetaan vielä kerran keskeltä toiseen suuntaan. Mikä muuttui, mikä pysyi samana?',
      note: {
        mistake: 'Oppilas yhdistää kuvan lukuun, jossa on sama numero: kaksi väritettyä osaa kuuluu hänestä lukuun 2/8. Osa uskoo, että 4/8 on suurempi kuin 1/2, koska luvut ovat isompia.',
        words: 'Aseta palat päällekkäin: ”Peittävätkö ne yhtä paljon? Silloin luvut ovat yhtä suuret, vaikka niillä on eri nimi.”',
        watch: 'Toisella arkilla kuvassa on usein enemmän osia kuin luvussa, joten osia pitää yhdistää eikä pilkkoa. Kumpi on oppilaalle helpompaa? Laventamisen ja supistamisen sääntöä ei tarvita: se tulee myöhemmillä luokilla tämän havainnon päälle.',
      },
    },
    '2:fractions-same-denominator': {
      title: 'Samannimisten murtolukujen yhteen- ja vähennyslasku',
      objective: 'Oppilas laskee yhteen ja vähentää samannimisiä murtolukuja ja täydentää murtoluvun yhdeksi kokonaiseksi.',
      routine: 'Sanokaa laskuja sanoilla ennen kuin kirjoitatte mitään: kolme omenaa ja kaksi omenaa on viisi omenaa, kolme yhdeksäsosaa ja kaksi yhdeksäsosaa on… Vasta sitten näytetään merkintä. Laskekaa paperisen suklaalevyn kymmenesosilla: kahdeksasta kymmenesosasta syödään viisi. Paljonko puuttuu, jotta levy olisi taas kokonainen?',
      note: {
        mistake: 'Myös nimittäjät lasketaan yhteen: 3/9 + 2/9 = 5/18. Täydennyksessä kokonaiseksi ruutuun kirjoitetaan 1.',
        words: 'Muistuta osien nimestä: ”Yhdeksäsosat pysyvät yhdeksäsosina. Vain määrä muuttuu.” Kokonaisesta: ”Montako kymmenesosaa on koko levyssä?”',
        watch: 'Onnin virhe haastavammalla arkilla on yleisin mahdollinen, ja sen voi osoittaa vääräksi palkilla: 3/14 olisi vähemmän kuin 2/7, vaikka lisättiin. Vastausta ei tarvitse supistaa, 5/10 kelpaa. Se voi silti olla hyvä kysymys: tuttu luku toisella nimellä?',
      },
    },
    '3:fraction-of-set': {
      title: 'Murto-osa joukosta',
      objective: 'Oppilas ottaa joukosta murto-osan jakamalla joukon yhtä suuriin osiin.',
      routine: 'Kahdeksan oppilasta tulee eteen. Neljäsosalla heistä on pipo: montako se on? Joukko jakautuu ensin neljään yhtä suureen ryhmään. Jatkakaa eri joukoilla ja osilla. Sitten jokainen ottaa kaksitoista nappia ja näyttää puolet, kolmasosan, neljäsosan ja lopuksi kaksi kolmasosaa. Kirjoittakaa viereen, mikä jakolasku auttoi.',
      note: {
        mistake: 'Neljäsosa tarkoittaa oppilaalle neljää kappaletta, olipa joukko kuinka suuri tahansa. Kahden kolmasosan kohdalla hän ottaa vain yhden ryhmän.',
        words: 'Kaksi vaihetta: ”Jaa ensin kolmeen yhtä suureen ryhmään. Montako ryhmää otat?”',
        watch: 'Osat voi ympyröidä kuvaan mistä kohdasta tahansa, kunhan määrä on oikea. Huomaa, että neljäsosa kahdeksasta ja neljäsosa kahdestatoista ovat eri määriä. Se, että sama murto-osa voi olla eri määrä, on tämän tunnin varsinainen oivallus.',
      },
    },
  },
};
